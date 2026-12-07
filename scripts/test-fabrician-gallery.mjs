import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const js = fs.readFileSync(new URL('../shopify-theme/assets/fabrician-living-gallery.js', import.meta.url), 'utf8');

test('boots on Document without Element.matches and does not attach duplicate handlers', () => {
  let registrations = 0;
  const tab = { dataset: { livingTab: 'a' }, setAttribute() {}, addEventListener() { registrations++; } };
  const panel = { dataset: { livingPanel: 'a' } };
  const section = {
    matches: s => s === '[data-fabrician-living-gallery]',
    querySelector: () => null,
    querySelectorAll: s => s === '[data-living-tab]' ? [tab] : s === '[data-living-panel]' ? [panel] : []
  };
  const listeners = {};
  const document = { readyState: 'complete', querySelectorAll: s => s === '[data-fabrician-living-gallery]' ? [section] : [], addEventListener: (n, f) => listeners[n] = f };
  vm.runInNewContext(js, { document, window: {} });
  assert.equal(panel.hidden, false);
  assert.equal(registrations, 2);
  listeners['shopify:section:load']({ target: section });
  assert.equal(registrations, 2);
});
test('native cart add reads authoritative count and dispatches Horizon-compatible payload', async () => {
  const calls = [], events = [];
  let onSubmit;
  const button = { dataset: { addedLabel: 'Added' }, disabled: false, setAttribute() {}, removeAttribute() {} };
  const status = {};
  const form = {
    querySelector: s => s === '[data-fab-quick-add]' ? button : s === '[data-card-status]' ? status : null,
    closest: () => null, addEventListener: (n, f) => { if (n === 'submit') onSubmit = f; }
  };
  const section = { querySelector: () => null, querySelectorAll: s => s === '[data-fab-product-form]' ? [form] : [] };
  const document = { readyState: 'complete', querySelectorAll: s => s === '[data-fabrician-living-gallery]' ? [section] : s.startsWith('cart-items-component') ? [{dataset:{sectionId:'header'}}] : [], addEventListener() {}, dispatchEvent: e => events.push(e) };
  const window = { Shopify:{routes:{root:'/bn/'}}, location:{pathname:'/bn/', assign(){assert.fail('unexpected redirect')}} };
  const fetch = async (url, opts) => {
    calls.push({url,opts});
    return {ok:true, json:async () => url.endsWith('add.js') ? {sections:{header:'<div></div>'}} : {item_count: 7}};
  };
  class FormData { get(){ return '12345'; } }
  class CustomEvent { constructor(type, options) {this.type=type;this.detail=options.detail;} }
  vm.runInNewContext(js,{document,window,fetch,FormData,CustomEvent});
  onSubmit({preventDefault(){}});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(calls.length,2);
  assert.equal(calls[0].url,'/bn/cart/add.js');
  assert.equal(JSON.parse(calls[0].opts.body).items[0].id,'12345');
  assert.equal(JSON.parse(calls[0].opts.body).sections,'header');
  assert.equal(events[0].type,'cart:update');
  assert.equal(events[0].detail.data.itemCount,7);
  assert.equal(events[0].detail.resource.item_count,7);
  assert.equal(status.textContent,'Added');
  assert.equal(button.disabled,false);
});
