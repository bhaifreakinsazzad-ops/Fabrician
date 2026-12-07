/**
 * Native Shopify cart integration. No synthetic order or product data.
 * Horizon expects cart:update.detail = { resource, sourceId, data }.
 */
(function () {
  'use strict';
  const initialized = new WeakSet();
  const rootUrl = () => {
    const root = window.Shopify?.routes?.root || '/';
    return root.endsWith('/') ? root : root + '/';
  };
  const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const sectionIds = () => Array.from(new Set(Array.from(document.querySelectorAll('cart-items-component[data-section-id]'), el => el.dataset.sectionId).filter(Boolean))).slice(0, 5);
  async function addItems(items) {
    const ids = sectionIds();
    const payload = { items };
    if (ids.length) {
      payload.sections = ids.join(',');
      payload.sections_url = window.location.pathname;
    }
    const response = await fetch(rootUrl() + 'cart/add.js', {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok || data.status >= 400) throw new Error(data.description || data.message || 'Unable to add to bag.');
    return data;
  }
  async function syncCart(response) {
    const result = await fetch(rootUrl() + 'cart.js', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } });
    if (!result.ok) throw new Error('Unable to refresh the bag.');
    const cart = await result.json();
    if (!Number.isInteger(cart.item_count)) throw new Error('Invalid cart response.');
    document.dispatchEvent(new CustomEvent('cart:update', {
      bubbles: true,
      detail: {
        resource: cart, sourceId: 'fabrician-gallery',
        data: { source: 'fabrician-gallery', itemCount: cart.item_count, sections: response.sections || {} }
      }
    }));
  }
  function status(el, message, error = false) {
    if (!el) return;
    el.textContent = message;
    el.className = 'fab-status-msg ' + (error ? 'fab-status-msg--error' : 'fab-status-msg--success');
    el.hidden = false;
  }
  async function submit(items, button, statusEl, message) {
    if (button.disabled || !items.length) return;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    try {
      let response;
      try {
        response = await addItems(items);
      } catch (error) {
        // Shopify can reject a requested quantity after changing the cart.
        // Never retry a mutation automatically or claim success.
        status(statusEl, error.message || 'Unable to add to bag.', true);
        try { await syncCart({}); } catch (_) { /* native cart remains accessible */ }
        return;
      }
      try {
        await syncCart(response);
      } catch (_) {
        // The add succeeded; redirect to the authoritative cart rather than
        // encourage another add if section refresh fails.
        window.location.assign(rootUrl() + 'cart');
        return;
      }
      status(statusEl, message);
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  }
  function initGallery(section) {
    if (initialized.has(section)) return;
    initialized.add(section);
    const tabs = Array.from(section.querySelectorAll('[data-living-tab]'));
    const panels = Array.from(section.querySelectorAll('[data-living-panel]'));
    const tabList = section.querySelector('[role="tablist"]');
    const controls = section.querySelector('.fab-gallery-controls');
    function activate(tab, focus = false) {
      if (!tab) return;
      tabs.forEach(t => {
        t.setAttribute('aria-selected', String(t === tab));
        t.tabIndex = t === tab ? 0 : -1;
      });
      panels.forEach(panel => panel.hidden = panel.dataset.livingPanel !== tab.dataset.livingTab);
      if (focus) tab.focus();
    }
    if (tabs.length) {
      activate(tabs[0]);
      if (tabList) tabList.hidden = tabs.length < 2;
      if (controls) controls.hidden = false;
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[next], true);
      });
    });
    for (const [selector, direction] of [['[data-living-prev]', -1], ['[data-living-next]', 1]]) {
      section.querySelector(selector)?.addEventListener('click', () => {
        const track = section.querySelector('[data-living-panel]:not([hidden]) [data-living-track]');
        if (track) track.scrollBy({ left: Math.max(220, track.clientWidth * 0.75) * direction, behavior: reduceMotion() ? 'auto' : 'smooth' });
      });
    }
    section.querySelectorAll('[data-fab-product-form]').forEach(form => {
      const button = form.querySelector('[data-fab-quick-add]');
      const select = form.querySelector('[data-variant-select]');
      const card = form.closest('[data-living-card]');
      const statusEl = form.querySelector('[data-card-status]');
      if (!button) return;
      select?.addEventListener('change', () => {
        const option = select.selectedOptions[0];
        const price = card?.querySelector('[data-current-price]');
        const compare = card?.querySelector('[data-compare-price]');
        if (price && option) price.textContent = option.dataset.price;
        if (compare) {
          compare.textContent = option?.dataset.comparePrice || '';
          compare.hidden = !compare.textContent;
        }
        button.disabled = !option || option.disabled;
        if (statusEl) statusEl.textContent = '';
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        const variant = String(new FormData(form).get('id') || '');
        if (!/^\d+$/.test(variant) || select?.selectedOptions[0]?.disabled) return;
        submit([{ id: variant, quantity: 1 }], button, statusEl, button.dataset.addedLabel || 'Added to bag');
      });
    });
  }
  function initLook(section) {
    if (initialized.has(section)) return;
    initialized.add(section);
    const button = section.querySelector('[data-look-add-all]');
    const statusEl = section.querySelector('[data-look-status]');
    if (!button) return;
    button.hidden = false;
    button.addEventListener('click', () => {
      const quantities = new Map();
      for (const cb of section.querySelectorAll('[data-look-include]:checked:not(:disabled)')) {
        const select = cb.closest('[data-look-item]')?.querySelector('[data-variant-select]');
        const option = select?.selectedOptions[0];
        const id = String(select ? select.value : cb.dataset.variantId || '');
        if (option?.disabled || !/^\d+$/.test(id) || (!select && cb.dataset.available !== 'true')) {
          status(statusEl, button.dataset.unavailableLabel || 'A selected piece is unavailable. Please update your selection.', true);
          return;
        }
        quantities.set(id, (quantities.get(id) || 0) + 1);
      }
      if (!quantities.size) {
        status(statusEl, button.dataset.emptyLabel || 'Select at least one available piece.', true);
        return;
      }
      submit(Array.from(quantities, ([id, quantity]) => ({ id, quantity })), button, statusEl, button.dataset.addedLabel || 'Selected pieces added to bag');
    });
  }
  function boot(root) {
    if (!root || typeof root.querySelectorAll !== 'function') return;
    for (const [selector, init] of [['[data-fabrician-living-gallery]', initGallery], ['[data-fabrician-complete-look]', initLook]]) {
      if (typeof root.matches === 'function' && root.matches(selector)) init(root);
      root.querySelectorAll(selector).forEach(init);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => boot(document), { once: true });
  else boot(document);
  document.addEventListener('shopify:section:load', event => boot(event.target));
})();
