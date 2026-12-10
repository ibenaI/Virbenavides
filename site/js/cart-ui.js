/* ==========================================================================
   Interfaz del carrito y botones de WhatsApp. Punto de entrada del sitio.
   Lee el catálogo de las tarjetas del HTML, dibuja el panel y el contador,
   y conecta los CTA directos. Ganchos de JS: atributos data-*.
   ========================================================================== */

import {
  WHATSAPP_MESSAGES,
  CART_MESSAGE_INTRO,
  CART_STORAGE_KEY,
  CART_MAX_QTY,
  CART_NOTE_MAX,
  whatsappLink,
} from './config.js';
import { trackEvent } from './track.js';
import { createCart } from './cart.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const ADDED_FEEDBACK_MS = 2000;
const TOAST_MS = 8000; // tiempo de lectura holgado; se pausa mientras el aviso tiene foco o puntero

/* --------------------------------------------------------------------------
   Catálogo: productos y aromas válidos, leídos de las tarjetas
   -------------------------------------------------------------------------- */
function readCatalog() {
  const catalog = new Map();
  for (const card of $$('[data-id]')) {
    const select = $('select[name="aroma"]', card);
    const aromas = new Set(select ? [...select.options].map((o) => o.value).filter(Boolean) : []);
    catalog.set(card.dataset.id, { name: card.dataset.name, type: card.dataset.type, aromas });
  }
  return catalog;
}

const cart = createCart({
  storageKey: CART_STORAGE_KEY,
  maxQty: CART_MAX_QTY,
  noteMax: CART_NOTE_MAX,
  intro: CART_MESSAGE_INTRO,
  catalog: readCatalog(),
});

/* --------------------------------------------------------------------------
   Elementos
   -------------------------------------------------------------------------- */
const dialog = $('#consulta');
const lineTemplate = $('#cart-line-template');
const linesList = $('[data-cart-lines]', dialog);
const emptyState = $('[data-cart-empty]', dialog);
const filledParts = $$('[data-cart-filled]', dialog);
const noteField = $('#aclaraciones');
const sendLink = $('[data-cart-send]', dialog);
const clearButton = $('[data-cart-clear]', dialog);
const clearConfirm = $('[data-cart-clear-confirm]', dialog);
const preview = $('[data-cart-preview]', dialog);
const sentNotice = $('[data-cart-sent]', dialog);
const counters = $$('[data-cart-count]');
const countWords = $$('[data-cart-count-word]');
const cartButtons = $$('[data-cart-open]');
const pageStatus = $('[data-cart-status]');
const panelStatus = $('[data-cart-status-panel]', dialog);
const toast = $('[data-toast]');

const plural = (n) => (n === 1 ? 'producto' : 'productos');

/* --------------------------------------------------------------------------
   Anuncios para lectores de pantalla
   -------------------------------------------------------------------------- */
let announceTimer;
function announce(message) {
  // Con el panel abierto, lo de afuera queda inerte: se anuncia adentro.
  const region = dialog.open ? panelStatus : pageStatus;
  pageStatus.textContent = '';
  panelStatus.textContent = '';
  clearTimeout(announceTimer);
  // Pequeña espera para que se anuncie aunque el texto se repita.
  announceTimer = setTimeout(() => { region.textContent = message; }, 50);
}

/* --------------------------------------------------------------------------
   Render
   -------------------------------------------------------------------------- */
function renderCount() {
  const total = cart.count();
  counters.forEach((el) => { el.textContent = String(total); });
  countWords.forEach((el) => { el.textContent = plural(total); });
  cartButtons.forEach((button) => { button.dataset.empty = String(total === 0); });
}

function bumpCounter() {
  cartButtons.forEach((button) => {
    button.classList.remove('is-bumped');
    // Reinicia la animación
    void button.offsetWidth;
    button.classList.add('is-bumped');
  });
}

function renderLine(line) {
  const node = lineTemplate.content.firstElementChild.cloneNode(true);
  const label = `${line.name}, ${line.aroma}`;
  node.dataset.key = line.key;
  $('[data-line-name]', node).textContent = line.name;
  $('[data-line-aroma]', node).textContent = line.aroma;
  $('[data-line-qty]', node).textContent = String(line.qty);
  $('[data-line-group]', node).setAttribute('aria-label', `Cantidad de ${label}`);
  $('[data-line-dec-label]', node).textContent = `Restar uno: ${label}`;
  $('[data-line-inc-label]', node).textContent = `Sumar uno: ${label}`;
  $('[data-line-remove-label]', node).textContent = ` ${label}`;
  $('[data-line-dec]', node).disabled = line.qty <= 1;
  $('[data-line-inc]', node).disabled = line.qty >= cart.maxQty;
  return node;
}

/** Qué control tenía el foco dentro de la lista, para recuperarlo después de redibujar. */
function focusedLineControl() {
  const active = document.activeElement;
  const row = active?.closest?.('[data-key]');
  if (!row || !linesList.contains(row)) return null;
  const action = ['data-line-dec', 'data-line-inc', 'data-line-remove'].find((attr) => active.hasAttribute(attr));
  const index = [...linesList.children].indexOf(row);
  return action ? { key: row.dataset.key, action, index } : null;
}

function restoreFocus(previous) {
  if (!previous) return;
  const row = linesList.querySelector(`[data-key="${CSS.escape(previous.key)}"]`);
  if (row) {
    let target = $(`[${previous.action}]`, row);
    // Si el botón quedó deshabilitado (cantidad 1 o máxima), el foco pasa al otro.
    if (target.disabled) target = $(previous.action === 'data-line-dec' ? '[data-line-inc]' : '[data-line-dec]', row);
    target.focus();
    return;
  }
  // La línea se quitó: foco en la siguiente (o la anterior); si no quedan, en "Ver productos".
  const rows = [...linesList.children];
  const next = rows[Math.min(previous.index, rows.length - 1)];
  if (next) $('[data-line-remove]', next).focus();
  else $('a', emptyState).focus();
}

function renderPanel() {
  const items = cart.getItems();
  const previous = focusedLineControl();

  linesList.replaceChildren(...items.map(renderLine));
  emptyState.hidden = items.length > 0;
  filledParts.forEach((el) => { el.hidden = items.length === 0; });
  if (items.length === 0) hideClearConfirm(false);

  restoreFocus(previous);
}

function renderNote() {
  // No pisar lo que se está escribiendo
  if (document.activeElement !== noteField) noteField.value = cart.getNota();
}

function renderMessage() {
  const message = cart.buildMessage();
  sendLink.href = whatsappLink(message);
  preview.textContent = message;
}

function render(reason) {
  renderCount();
  renderMessage();
  // Si la consulta cambia después de enviarla, el aviso de "enviada" ya no corresponde.
  sentNotice.hidden = true;
  if (reason === 'nota') return;
  renderPanel();
  renderNote();
}

cart.subscribe(render);
render('init');

/* --------------------------------------------------------------------------
   Aviso "Agregado a tu consulta"
   Visible y con acción directa: el contador solo no alcanza para que todas
   las personas noten que el producto se agregó.
   -------------------------------------------------------------------------- */
let toastTimer;
let toastReturnFocus = null;

function startToastTimer() {
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => hideToast(false), TOAST_MS);
}

function showToast({ title, text, returnFocus }) {
  $('[data-toast-title]', toast).textContent = title;
  $('[data-toast-text]', toast).textContent = text;
  toastReturnFocus = returnFocus;
  // Reinicia la animación de entrada si ya estaba visible
  toast.hidden = true;
  void toast.offsetWidth;
  toast.hidden = false;
  startToastTimer();
}

function hideToast(restoreFocus) {
  clearTimeout(toastTimer);
  const hadFocus = toast.contains(document.activeElement);
  toast.hidden = true;
  if (restoreFocus || hadFocus) toastReturnFocus?.focus();
}

// Mientras se lee o se toca, el aviso no se va.
toast.addEventListener('pointerenter', () => clearTimeout(toastTimer));
toast.addEventListener('pointerleave', () => { if (!toast.contains(document.activeElement)) startToastTimer(); });
toast.addEventListener('focusin', () => clearTimeout(toastTimer));
toast.addEventListener('focusout', (event) => { if (!toast.contains(event.relatedTarget)) startToastTimer(); });
toast.addEventListener('keydown', (event) => { if (event.key === 'Escape') hideToast(true); });
$('[data-toast-close]', toast).addEventListener('click', () => hideToast(true));

/* --------------------------------------------------------------------------
   Tarjetas de producto: "Agregar a la consulta"
   -------------------------------------------------------------------------- */
function setFieldError(select, error, message) {
  select.setAttribute('aria-invalid', message ? 'true' : 'false');
  error.hidden = !message;
}

for (const card of $$('[data-id]')) {
  const form = $('form', card);
  const select = $('select[name="aroma"]', form);
  const error = $('.field-error', form);
  const submit = $('[type="submit"]', form);
  const idleLabel = submit.textContent;
  let feedbackTimer;

  select.addEventListener('change', () => {
    if (select.value) setFieldError(select, error, false);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const aroma = select.value;
    if (!aroma) {
      setFieldError(select, error, true);
      select.focus();
      return;
    }

    const { id, name, type } = card.dataset;
    const result = cart.add({ id, name, type, aroma });
    if (!result) return;

    trackEvent('producto_agregado', { id, aroma });
    bumpCounter();

    const total = cart.count();
    const summary = `Tu consulta tiene ${total} ${plural(total)}.`;
    announce(result.capped
      ? `Llegaste al máximo de ${cart.maxQty} unidades de ${name}, ${aroma}.`
      : `Agregaste ${name}, ${aroma}. ${summary}`);
    showToast({
      title: result.capped ? 'Ya tenés el máximo' : 'Agregado a tu consulta',
      text: result.capped
        ? `Podés pedir hasta ${cart.maxQty} unidades de ${name} – ${aroma}.`
        : `${name} – ${aroma}. ${summary}`,
      returnFocus: submit,
    });

    submit.textContent = 'Agregado';
    submit.classList.add('is-added');
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      submit.textContent = idleLabel;
      submit.classList.remove('is-added');
    }, ADDED_FEEDBACK_MS);
  });
}

/* --------------------------------------------------------------------------
   Panel: abrir, cerrar, foco y bloqueo del scroll
   -------------------------------------------------------------------------- */
let opener = null;

function openPanel(trigger) {
  opener = trigger;
  hideToast(false);
  hideClearConfirm(false);
  dialog.showModal();
  document.documentElement.classList.add('is-locked');
}

dialog.addEventListener('close', () => {
  document.documentElement.classList.remove('is-locked');
  opener?.focus();
});

cartButtons.forEach((button) => button.addEventListener('click', () => openPanel(button)));

// "Ver mi consulta" del aviso: al cerrar el panel, el foco vuelve al botón del
// carrito (el aviso ya no está visible).
$('[data-toast-open]', toast).addEventListener('click', () => openPanel(cartButtons[0]));

// Cerrar: botón ✕ y "Ver productos" del estado vacío (el enlace sigue su ancla).
$$('[data-cart-close]', dialog).forEach((el) => el.addEventListener('click', () => {
  if (el.matches('a')) opener = null; // el foco va al destino del ancla, no al botón
  dialog.close();
}));

// Cerrar tocando el fondo (fuera del panel)
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  const inside = event.clientX >= box.left && event.clientX <= box.right
    && event.clientY >= box.top && event.clientY <= box.bottom;
  if (!inside) dialog.close();
});

/* --------------------------------------------------------------------------
   Panel: cantidades, quitar, aclaraciones, enviar y vaciar
   -------------------------------------------------------------------------- */
linesList.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  const row = button?.closest('[data-key]');
  if (!row || button.disabled) return;
  const { key } = row.dataset;
  const name = $('[data-line-name]', row).textContent;
  const aroma = $('[data-line-aroma]', row).textContent;

  if (button.hasAttribute('data-line-remove')) {
    cart.remove(key);
    announce(`Quitaste ${name}, ${aroma}.`);
    return;
  }
  if (button.hasAttribute('data-line-inc')) cart.increment(key);
  else if (button.hasAttribute('data-line-dec')) cart.decrement(key);
  const line = cart.getItems().find((item) => item.key === key);
  if (line) announce(`Cantidad de ${name}, ${aroma}: ${line.qty}.`);
});

noteField.addEventListener('input', () => cart.setNota(noteField.value));

sendLink.addEventListener('click', (event) => {
  const items = cart.getItems();
  if (items.length === 0) {
    event.preventDefault();
    return;
  }
  trackEvent('consulta_enviada', {
    lineas: items.length,
    productos: cart.count(),
    detalle: items.map((line) => `${line.id}|${line.aroma}|${line.qty}`).join(', '),
  });
  // Recordatorio: en WhatsApp todavía falta tocar Enviar.
  sentNotice.hidden = false;
  announce('Se abrió WhatsApp con tu consulta. Tocá Enviar ahí para que le llegue a Vir.');
});

function showClearConfirm() {
  clearButton.hidden = true;
  clearConfirm.hidden = false;
  $('[data-cart-clear-yes]', clearConfirm).focus();
}

function hideClearConfirm(returnFocus = true) {
  clearConfirm.hidden = true;
  clearButton.hidden = false;
  if (returnFocus) clearButton.focus();
}

clearButton.addEventListener('click', showClearConfirm);
$('[data-cart-clear-no]', clearConfirm).addEventListener('click', () => hideClearConfirm());
$('[data-cart-clear-yes]', clearConfirm).addEventListener('click', () => {
  cart.clear();
  announce('Vaciaste tu consulta.');
  $('a', emptyState).focus();
});

/* --------------------------------------------------------------------------
   Botones de WhatsApp sin carrito (refill, empresas, general)
   -------------------------------------------------------------------------- */
for (const link of $$('[data-wa]')) {
  const kind = link.dataset.wa;
  const message = WHATSAPP_MESSAGES[kind];
  if (!message) continue;
  link.href = whatsappLink(message);
  link.addEventListener('click', () => trackEvent(`whatsapp_${kind}`));
}

/* --------------------------------------------------------------------------
   Menú de navegación en celular
   -------------------------------------------------------------------------- */
const navToggle = $('.site-nav__toggle');
const navList = $('#menu-principal');

function setMenu(open) {
  navToggle.setAttribute('aria-expanded', String(open));
}

navToggle.addEventListener('click', () => setMenu(navToggle.getAttribute('aria-expanded') !== 'true'));
navList.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    navToggle.focus();
  }
});
