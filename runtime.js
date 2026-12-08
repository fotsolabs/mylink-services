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
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, scope) ?? '')); return; }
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
      if (ev) { if (typeof v === 'function') el.addEventListener(ev, v); continue; }
      if (name === 'value' && (tag === 'input' || tag === 'textarea')) { el.value = v ?? ''; continue; }
      if (name === 'disabled') { el.disabled = true; continue; }
      el.setAttribute(name, v == null ? '' : v);
    }
    const kids = tag === 'template' ? node.content.childNodes : node.childNodes;
    if (tag === 'textarea') { el.value = interp(node.textContent, scope) ?? ''; }
    else kids.forEach((c) => build(c, scope, el));
    out.appendChild(el);
  }

  function render() {
    pending = false;
    const vals = comp.renderVals();
    const active = document.activeElement;
    const activeKey = active && active.getAttribute && active.getAttribute('data-k');
    const frag = document.createDocumentFragment();
    tpl.content.childNodes.forEach((c) => build(c, vals, frag));
    root.replaceChildren(frag);
    if (activeKey) { const again = root.querySelector('[data-k="' + activeKey + '"]'); if (again) { again.focus(); try { again.setSelectionRange(again.value.length, again.value.length); } catch (e) {} } }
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
