/**
 * Fabrician — Progressive Enhancement Storefront Controls
 * Handles Living Fashion Gallery navigation/tabs and native Shopify /cart/add.js requests.
 * Zero dependency on localStorage cart or mock data; degrades gracefully to native links.
 */
(function () {
  'use strict';

  function getRootUrl() {
    const root = (window.Shopify && window.Shopify.routes && window.Shopify.routes.root) || '/';
    return root.endsWith('/') ? root : root + '/';
  }

  async function addVariantsToShopifyCart(items) {
    const response = await fetch(getRootUrl() + 'cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ items }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.description || data.message || 'Unable to add selected item(s) to cart.');
    }
    return data;
  }

  function dispatchCartUpdated() {
    document.dispatchEvent(new CustomEvent('cart:refresh'));
    const cartIcon = document.querySelector('cart-icon, [data-cart-drawer-trigger]');
    if (cartIcon && typeof cartIcon.click === 'function') {
      // Trigger Horizon's native cart drawer refresh when available
      document.dispatchEvent(new CustomEvent('cart:update', { bubbles: true }));
    }
  }

  function initLivingGallery(sectionEl) {
    const tabs = sectionEl.querySelectorAll('[data-living-tab]');
    const panels = sectionEl.querySelectorAll('[data-living-panel]');
    const prevBtn = sectionEl.querySelector('[data-living-prev]');
    const nextBtn = sectionEl.querySelector('[data-living-next]');

    function getActiveTrack() {
      return sectionEl.querySelector('[data-living-panel]:not([hidden]) [data-living-track]');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-living-tab');
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        panels.forEach((p) => {
          const match = p.getAttribute('data-living-panel') === target;
          p.hidden = !match;
        });
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const track = getActiveTrack();
        if (track) track.scrollBy({ left: -320, behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const track = getActiveTrack();
        if (track) track.scrollBy({ left: 320, behavior: 'smooth' });
      });
    }

    sectionEl.querySelectorAll('[data-fab-quick-add]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (btn.disabled) return;
        const card = btn.closest('[data-living-card]');
        const select = card ? card.querySelector('[data-variant-select]') : null;
        const variantId = select ? Number(select.value) : Number(btn.getAttribute('data-variant-id'));
        const statusEl = card ? card.querySelector('[data-card-status]') : null;

        if (!variantId) return;
        const originalLabel = btn.textContent;
        btn.disabled = true;
        btn.setAttribute('aria-busy', 'true');

        try {
          await addVariantsToShopifyCart([{ id: variantId, quantity: 1 }]);
          dispatchCartUpdated();
          if (statusEl) {
            statusEl.textContent = btn.getAttribute('data-added-label') || 'Added to bag';
            statusEl.className = 'fab-status-msg fab-status-msg--success';
            statusEl.hidden = false;
          }
        } catch (err) {
          if (statusEl) {
            statusEl.textContent = err.message;
            statusEl.className = 'fab-status-msg fab-status-msg--error';
            statusEl.hidden = false;
          }
        } finally {
          btn.disabled = false;
          btn.removeAttribute('aria-busy');
          btn.textContent = originalLabel;
        }
      });
    });
  }

  function initCompleteTheLook(sectionEl) {
    const bulkBtn = sectionEl.querySelector('[data-look-add-all]');
    const statusBox = sectionEl.querySelector('[data-look-status]');
    if (!bulkBtn) return;

    bulkBtn.addEventListener('click', async () => {
      if (bulkBtn.disabled) return;
      const checkboxes = Array.from(sectionEl.querySelectorAll('[data-look-include]:checked'));
      const items = [];
      const unavailableTitles = [];

      checkboxes.forEach((cb) => {
        const itemEl = cb.closest('[data-look-item]');
        const select = itemEl.querySelector('[data-variant-select]');
        const available = select
          ? select.options[select.selectedIndex]?.getAttribute('data-available') !== 'false'
          : cb.getAttribute('data-available') === 'true';
        const variantId = Number(select ? select.value : cb.getAttribute('data-variant-id'));
        const title = cb.getAttribute('data-title') || 'Item';

        if (!available || !variantId) {
          unavailableTitles.push(title);
        } else {
          items.push({ id: variantId, quantity: 1 });
        }
      });

      if (items.length === 0) {
        if (statusBox) {
          statusBox.textContent = 'No available items selected to add.';
          statusBox.className = 'fab-status-msg fab-status-msg--error';
          statusBox.hidden = false;
        }
        return;
      }

      bulkBtn.disabled = true;
      bulkBtn.setAttribute('aria-busy', 'true');

      try {
        await addVariantsToShopifyCart(items);
        dispatchCartUpdated();
        if (statusBox) {
          const skippedMsg =
            unavailableTitles.length > 0
              ? ` Unavailable items skipped: ${unavailableTitles.join(', ')}.`
              : '';
          statusBox.textContent = `Added ${items.length} item(s) to your bag.${skippedMsg}`;
          statusBox.className = 'fab-status-msg fab-status-msg--success';
          statusBox.hidden = false;
        }
      } catch (err) {
        if (statusBox) {
          statusBox.textContent = err.message;
          statusBox.className = 'fab-status-msg fab-status-msg--error';
          statusBox.hidden = false;
        }
      } finally {
        bulkBtn.disabled = false;
        bulkBtn.removeAttribute('aria-busy');
      }
    });
  }

  function bootSection(root) {
    if (!root) return;
    if (root.matches('[data-fabrician-living-gallery]')) initLivingGallery(root);
    root.querySelectorAll('[data-fabrician-living-gallery]').forEach(initLivingGallery);

    if (root.matches('[data-fabrician-complete-look]')) initCompleteTheLook(root);
    root.querySelectorAll('[data-fabrician-complete-look]').forEach(initCompleteTheLook);
  }

  document.addEventListener('DOMContentLoaded', () => bootSection(document));
  document.addEventListener('shopify:section:load', (event) => bootSection(event.target));
})();
