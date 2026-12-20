// Keep destination independent of language, including on reload and back navigation.
function mlCountry() {
  return new URLSearchParams(location.search).get('country') === 'my' ? 'my' : 'tg';
}

function mlSaveCountry(country) {
  const url = new URL(location.href);
  if (country === 'my') {
    url.searchParams.set('country', 'my');
    url.searchParams.delete('vehicle');
  } else {
    url.searchParams.delete('country');
  }
  if (location.protocol !== 'file:') history.replaceState(history.state, '', url);
}

/* Petit moteur d'affichage : lit le gabarit de la page et le remplit avec les données du composant. */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(p) { Object.assign(this.state, typeof p === 'function' ? p(this.state) : p); schedule(); }
    forceUpdate() { schedule(); }
  }
  window.DCLogic = DCLogic;

  let comp, tpl, root, pending = false;
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }
  function interp(str, scope) {
    const whole = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
    if (whole) return lookup(whole[1], scope);
    return str.replace(HOLE, (_, p) => { const v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  const EVENTS = { onclick: 'click', onchange: 'input', onmouseenter: 'mouseenter', oninput: 'input' };

  function build(node, scope, out) {
    /* Texte : on garde les espaces autour des {{…}} (sinon « Our services » devient « Ourservices »). */
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(node.nodeValue.replace(HOLE, (_, p) => { const v = lookup(p, scope); return v == null ? '' : String(v); }))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'helmet') return;
    if (tag === 'sc-for') {
      const list = interp(node.getAttribute('list'), scope) || [];
      const as = node.getAttribute('as') || 'item';
      list.forEach((item, i) => node.childNodes.forEach((c) => build(c, { ...scope, [as]: item, $index: i }, out)));
      return;
    }
    if (tag === 'sc-if') {
      if (interp(node.getAttribute('value'), scope)) node.childNodes.forEach((c) => build(c, scope, out));
      return;
    }
    const el = node.namespaceURI === 'http://www.w3.org/2000/svg' ? document.createElementNS(node.namespaceURI, node.tagName) : document.createElement(tag);
    for (const a of node.attributes) {
      const name = a.name;
      if (name.startsWith('hint-')) continue;
      const v = interp(a.value, scope);
      const ev = EVENTS[name.toLowerCase()];
      if (ev) { if (typeof v === 'function') { (el.__h || (el.__h = {}))[ev] = v; el.addEventListener(ev, dispatch); } continue; }
      if (name === 'value' && (tag === 'input' || tag === 'textarea')) { el.value = v ?? ''; continue; }
      if (name === 'disabled') { el.disabled = true; continue; }
      el.setAttribute(name, v == null ? '' : v);
    }
    const kids = tag === 'template' ? node.content.childNodes : node.childNodes;
    if (tag === 'textarea') { el.value = interp(node.textContent, scope) ?? ''; }
    else kids.forEach((c) => build(c, scope, el));
    out.appendChild(el);
  }

  // Un seul écouteur par type d'événement ; la fonction appelée est relue à chaque mise à jour.
  function dispatch(e) { const f = this.__h && this.__h[e.type]; if (f) f(e); }

  // Met à jour la page en place au lieu de tout remplacer : les éléments déjà affichés sont gardés
  // (images chargées, animations en cours, position de défilement).
  function sync(oldP, newP) {
    const o = Array.from(oldP.childNodes), n = Array.from(newP.childNodes);
    n.forEach((nn, i) => {
      const on = o[i];
      if (!on) oldP.appendChild(nn);
      else if (on.nodeType === nn.nodeType && on.nodeName === nn.nodeName) update(on, nn);
      else oldP.replaceChild(nn, on);
    });
    for (let i = n.length; i < o.length; i++) oldP.removeChild(o[i]);
  }
  function update(on, nn) {
    if (on.nodeType === 3) { if (on.nodeValue !== nn.nodeValue) on.nodeValue = nn.nodeValue; return; }
    if (on.nodeType !== 1) return;
    for (const a of Array.from(on.attributes)) if (!nn.hasAttribute(a.name)) on.removeAttribute(a.name);
    for (const a of Array.from(nn.attributes)) if (on.getAttribute(a.name) !== a.value) on.setAttribute(a.name, a.value);
    const nh = nn.__h || {};
    for (const ev in nh) if (!on.__h || !(ev in on.__h)) on.addEventListener(ev, dispatch);
    on.__h = nh;
    if ('value' in nn && (nn.tagName === 'INPUT' || nn.tagName === 'TEXTAREA') && on.value !== nn.value) on.value = nn.value;
    if ('disabled' in nn) on.disabled = nn.disabled;
    sync(on, nn);
  }

  function render() {
    pending = false;
    const vals = comp.renderVals();
    const active = document.activeElement;
    const activeKey = active && active.getAttribute && active.getAttribute('data-k');
    const frag = document.createDocumentFragment();
    tpl.content.childNodes.forEach((c) => build(c, vals, frag));
    sync(root, frag);
    if (activeKey && document.activeElement !== active) { const again = root.querySelector('[data-k="' + activeKey + '"]'); if (again) { again.focus(); try { again.setSelectionRange(again.value.length, again.value.length); } catch (e) {} } }
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(render); } }

  window.addEventListener('DOMContentLoaded', () => {
    tpl = document.getElementById('dc-tpl');
    root = document.getElementById('dc-root');
    const src = document.querySelector('script[type="text/x-dc"]').textContent;
    const Component = new Function('DCLogic', src + '\nreturn Component;')(DCLogic);
    comp = new Component({});
    window.__dc = comp;
    render();
    if (comp.componentDidMount) comp.componentDidMount();
  });
})();
