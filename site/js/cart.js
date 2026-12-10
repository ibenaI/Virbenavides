/* ==========================================================================
   Carrito de consulta: estado, validación y persistencia.
   No toca el DOM. La interfaz se suscribe a los cambios (ver cart-ui.js).

   Formato guardado en localStorage:
   { v: 1, items: [{ id, aroma, qty, name, type }], nota: "" }
   ========================================================================== */

const VERSION = 1;

/** Clave de una línea: producto + aroma = línea distinta. */
export const lineKey = (id, aroma) => `${id}::${aroma}`;

/** localStorage si está disponible; si no (modo privado, bloqueado), null. */
function getStorage() {
  try {
    const probe = '__vb_probe__';
    window.localStorage.setItem(probe, probe);
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';

/**
 * @param {object} options
 * @param {string} options.storageKey
 * @param {number} options.maxQty
 * @param {number} options.noteMax
 * @param {string} options.intro  Primera línea del mensaje.
 * @param {Map<string, {name: string, type: string, aromas: Set<string>}>} [options.catalog]
 *   Productos y aromas válidos. Si se pasa, se descartan líneas que ya no existen.
 */
export function createCart({ storageKey, maxQty, noteMax, intro, catalog }) {
  const storage = getStorage();
  const listeners = new Set();

  /** Valida una línea cruda; devuelve la línea limpia o null si está corrupta. */
  function sanitizeLine(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const { id, aroma } = raw;
    const qty = Number(raw.qty);
    if (!isNonEmptyString(id) || !isNonEmptyString(aroma)) return null;
    if (!Number.isInteger(qty) || qty < 1) return null;

    let { name, type } = raw;
    if (catalog) {
      const product = catalog.get(id);
      if (!product || !product.aromas.has(aroma)) return null;
      // El nombre y el tipo siempre salen de la página: si cambian en el HTML, se actualizan.
      ({ name, type } = product);
    } else if (!isNonEmptyString(name)) {
      return null;
    }

    return { id, aroma, qty: Math.min(qty, maxQty), name, type: typeof type === 'string' ? type : '' };
  }

  /** Valida el contenido completo; nunca lanza error. */
  function sanitize(raw) {
    const empty = { items: [], nota: '' };
    if (!raw || typeof raw !== 'object' || raw.v !== VERSION || !Array.isArray(raw.items)) return empty;

    // Si hay líneas repetidas (mismo producto y aroma), se suman.
    const byKey = new Map();
    for (const candidate of raw.items) {
      const line = sanitizeLine(candidate);
      if (!line) continue;
      const key = lineKey(line.id, line.aroma);
      const existing = byKey.get(key);
      if (existing) existing.qty = Math.min(existing.qty + line.qty, maxQty);
      else byKey.set(key, line);
    }

    const nota = typeof raw.nota === 'string' ? raw.nota.slice(0, noteMax) : '';
    return { items: [...byKey.values()], nota };
  }

  function read() {
    if (!storage) return { items: [], nota: '' };
    try {
      return sanitize(JSON.parse(storage.getItem(storageKey)));
    } catch {
      return { items: [], nota: '' };
    }
  }

  function write() {
    if (!storage) return;
    try {
      storage.setItem(storageKey, JSON.stringify({ v: VERSION, items: state.items, nota: state.nota }));
    } catch {
      // Cuota llena o acceso revocado: seguimos en memoria.
    }
  }

  let state = read();
  // Reescribe lo validado para que no quede basura guardada.
  write();

  function emit(reason) {
    for (const listener of listeners) listener(reason);
  }

  function commit(reason) {
    write();
    emit(reason);
  }

  const find = (key) => state.items.find((line) => lineKey(line.id, line.aroma) === key);

  // Sincronización entre pestañas
  window.addEventListener('storage', (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    state = read();
    emit('sync');
  });

  return {
    /** @returns {{line: object, capped: boolean}|null} */
    add({ id, name, type, aroma }) {
      const key = lineKey(id, aroma);
      const existing = find(key);
      if (existing) {
        const capped = existing.qty >= maxQty;
        existing.qty = Math.min(existing.qty + 1, maxQty);
        commit('add');
        return { line: { ...existing }, capped };
      }
      const line = sanitizeLine({ id, name, type, aroma, qty: 1 });
      if (!line) return null;
      state.items.push(line);
      commit('add');
      return { line: { ...line }, capped: false };
    },

    increment(key) {
      const line = find(key);
      if (!line || line.qty >= maxQty) return;
      line.qty += 1;
      commit('qty');
    },

    decrement(key) {
      const line = find(key);
      if (!line || line.qty <= 1) return;
      line.qty -= 1;
      commit('qty');
    },

    remove(key) {
      const before = state.items.length;
      state.items = state.items.filter((line) => lineKey(line.id, line.aroma) !== key);
      if (state.items.length !== before) commit('remove');
    },

    clear() {
      state = { items: [], nota: '' };
      commit('clear');
    },

    setNota(text) {
      state.nota = String(text).slice(0, noteMax);
      commit('nota');
    },

    getItems: () => state.items.map((line) => ({ ...line, key: lineKey(line.id, line.aroma) })),
    getNota: () => state.nota,
    /** Total de unidades. */
    count: () => state.items.reduce((total, line) => total + line.qty, 0),
    maxQty,

    /** Mensaje para WhatsApp, sin precios ni total. */
    buildMessage() {
      const lines = state.items.map((line, index) => `${index + 1}. ${line.qty} x ${line.name} – ${line.aroma}`);
      const nota = state.nota.trim();
      return [intro, ...lines, ...(nota ? [`Aclaraciones: ${nota}`] : [])].join('\n');
    },

    /** @param {(reason: string) => void} listener */
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
