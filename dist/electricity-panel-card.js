/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var _a;
const t$2 = globalThis, e$2 = t$2.ShadowRoot && (void 0 === t$2.ShadyCSS || t$2.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s$2 = Symbol(), o$4 = /* @__PURE__ */ new WeakMap();
let n$3 = class n {
  constructor(t2, e2, o2) {
    if (this._$cssResult$ = true, o2 !== s$2) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t2, this.t = e2;
  }
  get styleSheet() {
    let t2 = this.o;
    const s2 = this.t;
    if (e$2 && void 0 === t2) {
      const e2 = void 0 !== s2 && 1 === s2.length;
      e2 && (t2 = o$4.get(s2)), void 0 === t2 && ((this.o = t2 = new CSSStyleSheet()).replaceSync(this.cssText), e2 && o$4.set(s2, t2));
    }
    return t2;
  }
  toString() {
    return this.cssText;
  }
};
const r$4 = (t2) => new n$3("string" == typeof t2 ? t2 : t2 + "", void 0, s$2), i$3 = (t2, ...e2) => {
  const o2 = 1 === t2.length ? t2[0] : e2.reduce((e3, s2, o3) => e3 + ((t3) => {
    if (true === t3._$cssResult$) return t3.cssText;
    if ("number" == typeof t3) return t3;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t3 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s2) + t2[o3 + 1], t2[0]);
  return new n$3(o2, t2, s$2);
}, S$1 = (s2, o2) => {
  if (e$2) s2.adoptedStyleSheets = o2.map((t2) => t2 instanceof CSSStyleSheet ? t2 : t2.styleSheet);
  else for (const e2 of o2) {
    const o3 = document.createElement("style"), n3 = t$2.litNonce;
    void 0 !== n3 && o3.setAttribute("nonce", n3), o3.textContent = e2.cssText, s2.appendChild(o3);
  }
}, c$2 = e$2 ? (t2) => t2 : (t2) => t2 instanceof CSSStyleSheet ? ((t3) => {
  let e2 = "";
  for (const s2 of t3.cssRules) e2 += s2.cssText;
  return r$4(e2);
})(t2) : t2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: i$2, defineProperty: e$1, getOwnPropertyDescriptor: h$1, getOwnPropertyNames: r$3, getOwnPropertySymbols: o$3, getPrototypeOf: n$2 } = Object, a$1 = globalThis, c$1 = a$1.trustedTypes, l$1 = c$1 ? c$1.emptyScript : "", p$1 = a$1.reactiveElementPolyfillSupport, d$1 = (t2, s2) => t2, u$1 = { toAttribute(t2, s2) {
  switch (s2) {
    case Boolean:
      t2 = t2 ? l$1 : null;
      break;
    case Object:
    case Array:
      t2 = null == t2 ? t2 : JSON.stringify(t2);
  }
  return t2;
}, fromAttribute(t2, s2) {
  let i2 = t2;
  switch (s2) {
    case Boolean:
      i2 = null !== t2;
      break;
    case Number:
      i2 = null === t2 ? null : Number(t2);
      break;
    case Object:
    case Array:
      try {
        i2 = JSON.parse(t2);
      } catch (t3) {
        i2 = null;
      }
  }
  return i2;
} }, f$1 = (t2, s2) => !i$2(t2, s2), b$1 = { attribute: true, type: String, converter: u$1, reflect: false, useDefault: false, hasChanged: f$1 };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), a$1.litPropertyMetadata ?? (a$1.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let y$1 = class y extends HTMLElement {
  static addInitializer(t2) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t2);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t2, s2 = b$1) {
    if (s2.state && (s2.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t2) && ((s2 = Object.create(s2)).wrapped = true), this.elementProperties.set(t2, s2), !s2.noAccessor) {
      const i2 = Symbol(), h2 = this.getPropertyDescriptor(t2, i2, s2);
      void 0 !== h2 && e$1(this.prototype, t2, h2);
    }
  }
  static getPropertyDescriptor(t2, s2, i2) {
    const { get: e2, set: r2 } = h$1(this.prototype, t2) ?? { get() {
      return this[s2];
    }, set(t3) {
      this[s2] = t3;
    } };
    return { get: e2, set(s3) {
      const h2 = e2 == null ? void 0 : e2.call(this);
      r2 == null ? void 0 : r2.call(this, s3), this.requestUpdate(t2, h2, i2);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t2) {
    return this.elementProperties.get(t2) ?? b$1;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d$1("elementProperties"))) return;
    const t2 = n$2(this);
    t2.finalize(), void 0 !== t2.l && (this.l = [...t2.l]), this.elementProperties = new Map(t2.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d$1("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d$1("properties"))) {
      const t3 = this.properties, s2 = [...r$3(t3), ...o$3(t3)];
      for (const i2 of s2) this.createProperty(i2, t3[i2]);
    }
    const t2 = this[Symbol.metadata];
    if (null !== t2) {
      const s2 = litPropertyMetadata.get(t2);
      if (void 0 !== s2) for (const [t3, i2] of s2) this.elementProperties.set(t3, i2);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t3, s2] of this.elementProperties) {
      const i2 = this._$Eu(t3, s2);
      void 0 !== i2 && this._$Eh.set(i2, t3);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s2) {
    const i2 = [];
    if (Array.isArray(s2)) {
      const e2 = new Set(s2.flat(1 / 0).reverse());
      for (const s3 of e2) i2.unshift(c$2(s3));
    } else void 0 !== s2 && i2.push(c$2(s2));
    return i2;
  }
  static _$Eu(t2, s2) {
    const i2 = s2.attribute;
    return false === i2 ? void 0 : "string" == typeof i2 ? i2 : "string" == typeof t2 ? t2.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var _a2;
    this._$ES = new Promise((t2) => this.enableUpdating = t2), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (_a2 = this.constructor.l) == null ? void 0 : _a2.forEach((t2) => t2(this));
  }
  addController(t2) {
    var _a2;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t2), void 0 !== this.renderRoot && this.isConnected && ((_a2 = t2.hostConnected) == null ? void 0 : _a2.call(t2));
  }
  removeController(t2) {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.delete(t2);
  }
  _$E_() {
    const t2 = /* @__PURE__ */ new Map(), s2 = this.constructor.elementProperties;
    for (const i2 of s2.keys()) this.hasOwnProperty(i2) && (t2.set(i2, this[i2]), delete this[i2]);
    t2.size > 0 && (this._$Ep = t2);
  }
  createRenderRoot() {
    const t2 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S$1(t2, this.constructor.elementStyles), t2;
  }
  connectedCallback() {
    var _a2;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t2) => {
      var _a3;
      return (_a3 = t2.hostConnected) == null ? void 0 : _a3.call(t2);
    });
  }
  enableUpdating(t2) {
  }
  disconnectedCallback() {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t2) => {
      var _a3;
      return (_a3 = t2.hostDisconnected) == null ? void 0 : _a3.call(t2);
    });
  }
  attributeChangedCallback(t2, s2, i2) {
    this._$AK(t2, i2);
  }
  _$ET(t2, s2) {
    var _a2;
    const i2 = this.constructor.elementProperties.get(t2), e2 = this.constructor._$Eu(t2, i2);
    if (void 0 !== e2 && true === i2.reflect) {
      const h2 = (void 0 !== ((_a2 = i2.converter) == null ? void 0 : _a2.toAttribute) ? i2.converter : u$1).toAttribute(s2, i2.type);
      this._$Em = t2, null == h2 ? this.removeAttribute(e2) : this.setAttribute(e2, h2), this._$Em = null;
    }
  }
  _$AK(t2, s2) {
    var _a2, _b;
    const i2 = this.constructor, e2 = i2._$Eh.get(t2);
    if (void 0 !== e2 && this._$Em !== e2) {
      const t3 = i2.getPropertyOptions(e2), h2 = "function" == typeof t3.converter ? { fromAttribute: t3.converter } : void 0 !== ((_a2 = t3.converter) == null ? void 0 : _a2.fromAttribute) ? t3.converter : u$1;
      this._$Em = e2;
      const r2 = h2.fromAttribute(s2, t3.type);
      this[e2] = r2 ?? ((_b = this._$Ej) == null ? void 0 : _b.get(e2)) ?? r2, this._$Em = null;
    }
  }
  requestUpdate(t2, s2, i2, e2 = false, h2) {
    var _a2;
    if (void 0 !== t2) {
      const r2 = this.constructor;
      if (false === e2 && (h2 = this[t2]), i2 ?? (i2 = r2.getPropertyOptions(t2)), !((i2.hasChanged ?? f$1)(h2, s2) || i2.useDefault && i2.reflect && h2 === ((_a2 = this._$Ej) == null ? void 0 : _a2.get(t2)) && !this.hasAttribute(r2._$Eu(t2, i2)))) return;
      this.C(t2, s2, i2);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t2, s2, { useDefault: i2, reflect: e2, wrapped: h2 }, r2) {
    i2 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t2) && (this._$Ej.set(t2, r2 ?? s2 ?? this[t2]), true !== h2 || void 0 !== r2) || (this._$AL.has(t2) || (this.hasUpdated || i2 || (s2 = void 0), this._$AL.set(t2, s2)), true === e2 && this._$Em !== t2 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t2));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t3) {
      Promise.reject(t3);
    }
    const t2 = this.scheduleUpdate();
    return null != t2 && await t2, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var _a2;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t4, s3] of this._$Ep) this[t4] = s3;
        this._$Ep = void 0;
      }
      const t3 = this.constructor.elementProperties;
      if (t3.size > 0) for (const [s3, i2] of t3) {
        const { wrapped: t4 } = i2, e2 = this[s3];
        true !== t4 || this._$AL.has(s3) || void 0 === e2 || this.C(s3, void 0, i2, e2);
      }
    }
    let t2 = false;
    const s2 = this._$AL;
    try {
      t2 = this.shouldUpdate(s2), t2 ? (this.willUpdate(s2), (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t3) => {
        var _a3;
        return (_a3 = t3.hostUpdate) == null ? void 0 : _a3.call(t3);
      }), this.update(s2)) : this._$EM();
    } catch (s3) {
      throw t2 = false, this._$EM(), s3;
    }
    t2 && this._$AE(s2);
  }
  willUpdate(t2) {
  }
  _$AE(t2) {
    var _a2;
    (_a2 = this._$EO) == null ? void 0 : _a2.forEach((t3) => {
      var _a3;
      return (_a3 = t3.hostUpdated) == null ? void 0 : _a3.call(t3);
    }), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t2)), this.updated(t2);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t2) {
    return true;
  }
  update(t2) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t3) => this._$ET(t3, this[t3]))), this._$EM();
  }
  updated(t2) {
  }
  firstUpdated(t2) {
  }
};
y$1.elementStyles = [], y$1.shadowRootOptions = { mode: "open" }, y$1[d$1("elementProperties")] = /* @__PURE__ */ new Map(), y$1[d$1("finalized")] = /* @__PURE__ */ new Map(), p$1 == null ? void 0 : p$1({ ReactiveElement: y$1 }), (a$1.reactiveElementVersions ?? (a$1.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1 = globalThis, i$1 = (t2) => t2, s$1 = t$1.trustedTypes, e = s$1 ? s$1.createPolicy("lit-html", { createHTML: (t2) => t2 }) : void 0, h = "$lit$", o$2 = `lit$${Math.random().toFixed(9).slice(2)}$`, n$1 = "?" + o$2, r$2 = `<${n$1}>`, l = document, c = () => l.createComment(""), a = (t2) => null === t2 || "object" != typeof t2 && "function" != typeof t2, u = Array.isArray, d = (t2) => u(t2) || "function" == typeof (t2 == null ? void 0 : t2[Symbol.iterator]), f = "[ 	\n\f\r]", v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _ = /-->/g, m = />/g, p = RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), g = /'/g, $ = /"/g, y2 = /^(?:script|style|textarea|title)$/i, x = (t2) => (i2, ...s2) => ({ _$litType$: t2, strings: i2, values: s2 }), b = x(1), w = x(2), E = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), C = /* @__PURE__ */ new WeakMap(), P = l.createTreeWalker(l, 129);
function V(t2, i2) {
  if (!u(t2) || !t2.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e ? e.createHTML(i2) : i2;
}
const N = (t2, i2) => {
  const s2 = t2.length - 1, e2 = [];
  let n3, l2 = 2 === i2 ? "<svg>" : 3 === i2 ? "<math>" : "", c2 = v;
  for (let i3 = 0; i3 < s2; i3++) {
    const s3 = t2[i3];
    let a2, u2, d2 = -1, f2 = 0;
    for (; f2 < s3.length && (c2.lastIndex = f2, u2 = c2.exec(s3), null !== u2); ) f2 = c2.lastIndex, c2 === v ? "!--" === u2[1] ? c2 = _ : void 0 !== u2[1] ? c2 = m : void 0 !== u2[2] ? (y2.test(u2[2]) && (n3 = RegExp("</" + u2[2], "g")), c2 = p) : void 0 !== u2[3] && (c2 = p) : c2 === p ? ">" === u2[0] ? (c2 = n3 ?? v, d2 = -1) : void 0 === u2[1] ? d2 = -2 : (d2 = c2.lastIndex - u2[2].length, a2 = u2[1], c2 = void 0 === u2[3] ? p : '"' === u2[3] ? $ : g) : c2 === $ || c2 === g ? c2 = p : c2 === _ || c2 === m ? c2 = v : (c2 = p, n3 = void 0);
    const x2 = c2 === p && t2[i3 + 1].startsWith("/>") ? " " : "";
    l2 += c2 === v ? s3 + r$2 : d2 >= 0 ? (e2.push(a2), s3.slice(0, d2) + h + s3.slice(d2) + o$2 + x2) : s3 + o$2 + (-2 === d2 ? i3 : x2);
  }
  return [V(t2, l2 + (t2[s2] || "<?>") + (2 === i2 ? "</svg>" : 3 === i2 ? "</math>" : "")), e2];
};
class S {
  constructor({ strings: t2, _$litType$: i2 }, e2) {
    let r2;
    this.parts = [];
    let l2 = 0, a2 = 0;
    const u2 = t2.length - 1, d2 = this.parts, [f2, v2] = N(t2, i2);
    if (this.el = S.createElement(f2, e2), P.currentNode = this.el.content, 2 === i2 || 3 === i2) {
      const t3 = this.el.content.firstChild;
      t3.replaceWith(...t3.childNodes);
    }
    for (; null !== (r2 = P.nextNode()) && d2.length < u2; ) {
      if (1 === r2.nodeType) {
        if (r2.hasAttributes()) for (const t3 of r2.getAttributeNames()) if (t3.endsWith(h)) {
          const i3 = v2[a2++], s2 = r2.getAttribute(t3).split(o$2), e3 = /([.?@])?(.*)/.exec(i3);
          d2.push({ type: 1, index: l2, name: e3[2], strings: s2, ctor: "." === e3[1] ? I : "?" === e3[1] ? L : "@" === e3[1] ? z : H }), r2.removeAttribute(t3);
        } else t3.startsWith(o$2) && (d2.push({ type: 6, index: l2 }), r2.removeAttribute(t3));
        if (y2.test(r2.tagName)) {
          const t3 = r2.textContent.split(o$2), i3 = t3.length - 1;
          if (i3 > 0) {
            r2.textContent = s$1 ? s$1.emptyScript : "";
            for (let s2 = 0; s2 < i3; s2++) r2.append(t3[s2], c()), P.nextNode(), d2.push({ type: 2, index: ++l2 });
            r2.append(t3[i3], c());
          }
        }
      } else if (8 === r2.nodeType) if (r2.data === n$1) d2.push({ type: 2, index: l2 });
      else {
        let t3 = -1;
        for (; -1 !== (t3 = r2.data.indexOf(o$2, t3 + 1)); ) d2.push({ type: 7, index: l2 }), t3 += o$2.length - 1;
      }
      l2++;
    }
  }
  static createElement(t2, i2) {
    const s2 = l.createElement("template");
    return s2.innerHTML = t2, s2;
  }
}
function M(t2, i2, s2 = t2, e2) {
  var _a2, _b;
  if (i2 === E) return i2;
  let h2 = void 0 !== e2 ? (_a2 = s2._$Co) == null ? void 0 : _a2[e2] : s2._$Cl;
  const o2 = a(i2) ? void 0 : i2._$litDirective$;
  return (h2 == null ? void 0 : h2.constructor) !== o2 && ((_b = h2 == null ? void 0 : h2._$AO) == null ? void 0 : _b.call(h2, false), void 0 === o2 ? h2 = void 0 : (h2 = new o2(t2), h2._$AT(t2, s2, e2)), void 0 !== e2 ? (s2._$Co ?? (s2._$Co = []))[e2] = h2 : s2._$Cl = h2), void 0 !== h2 && (i2 = M(t2, h2._$AS(t2, i2.values), h2, e2)), i2;
}
class R {
  constructor(t2, i2) {
    this._$AV = [], this._$AN = void 0, this._$AD = t2, this._$AM = i2;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t2) {
    const { el: { content: i2 }, parts: s2 } = this._$AD, e2 = ((t2 == null ? void 0 : t2.creationScope) ?? l).importNode(i2, true);
    P.currentNode = e2;
    let h2 = P.nextNode(), o2 = 0, n3 = 0, r2 = s2[0];
    for (; void 0 !== r2; ) {
      if (o2 === r2.index) {
        let i3;
        2 === r2.type ? i3 = new k(h2, h2.nextSibling, this, t2) : 1 === r2.type ? i3 = new r2.ctor(h2, r2.name, r2.strings, this, t2) : 6 === r2.type && (i3 = new Z(h2, this, t2)), this._$AV.push(i3), r2 = s2[++n3];
      }
      o2 !== (r2 == null ? void 0 : r2.index) && (h2 = P.nextNode(), o2++);
    }
    return P.currentNode = l, e2;
  }
  p(t2) {
    let i2 = 0;
    for (const s2 of this._$AV) void 0 !== s2 && (void 0 !== s2.strings ? (s2._$AI(t2, s2, i2), i2 += s2.strings.length - 2) : s2._$AI(t2[i2])), i2++;
  }
}
class k {
  get _$AU() {
    var _a2;
    return ((_a2 = this._$AM) == null ? void 0 : _a2._$AU) ?? this._$Cv;
  }
  constructor(t2, i2, s2, e2) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t2, this._$AB = i2, this._$AM = s2, this.options = e2, this._$Cv = (e2 == null ? void 0 : e2.isConnected) ?? true;
  }
  get parentNode() {
    let t2 = this._$AA.parentNode;
    const i2 = this._$AM;
    return void 0 !== i2 && 11 === (t2 == null ? void 0 : t2.nodeType) && (t2 = i2.parentNode), t2;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t2, i2 = this) {
    t2 = M(this, t2, i2), a(t2) ? t2 === A || null == t2 || "" === t2 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t2 !== this._$AH && t2 !== E && this._(t2) : void 0 !== t2._$litType$ ? this.$(t2) : void 0 !== t2.nodeType ? this.T(t2) : d(t2) ? this.k(t2) : this._(t2);
  }
  O(t2) {
    return this._$AA.parentNode.insertBefore(t2, this._$AB);
  }
  T(t2) {
    this._$AH !== t2 && (this._$AR(), this._$AH = this.O(t2));
  }
  _(t2) {
    this._$AH !== A && a(this._$AH) ? this._$AA.nextSibling.data = t2 : this.T(l.createTextNode(t2)), this._$AH = t2;
  }
  $(t2) {
    var _a2;
    const { values: i2, _$litType$: s2 } = t2, e2 = "number" == typeof s2 ? this._$AC(t2) : (void 0 === s2.el && (s2.el = S.createElement(V(s2.h, s2.h[0]), this.options)), s2);
    if (((_a2 = this._$AH) == null ? void 0 : _a2._$AD) === e2) this._$AH.p(i2);
    else {
      const t3 = new R(e2, this), s3 = t3.u(this.options);
      t3.p(i2), this.T(s3), this._$AH = t3;
    }
  }
  _$AC(t2) {
    let i2 = C.get(t2.strings);
    return void 0 === i2 && C.set(t2.strings, i2 = new S(t2)), i2;
  }
  k(t2) {
    u(this._$AH) || (this._$AH = [], this._$AR());
    const i2 = this._$AH;
    let s2, e2 = 0;
    for (const h2 of t2) e2 === i2.length ? i2.push(s2 = new k(this.O(c()), this.O(c()), this, this.options)) : s2 = i2[e2], s2._$AI(h2), e2++;
    e2 < i2.length && (this._$AR(s2 && s2._$AB.nextSibling, e2), i2.length = e2);
  }
  _$AR(t2 = this._$AA.nextSibling, s2) {
    var _a2;
    for ((_a2 = this._$AP) == null ? void 0 : _a2.call(this, false, true, s2); t2 !== this._$AB; ) {
      const s3 = i$1(t2).nextSibling;
      i$1(t2).remove(), t2 = s3;
    }
  }
  setConnected(t2) {
    var _a2;
    void 0 === this._$AM && (this._$Cv = t2, (_a2 = this._$AP) == null ? void 0 : _a2.call(this, t2));
  }
}
class H {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t2, i2, s2, e2, h2) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t2, this.name = i2, this._$AM = e2, this.options = h2, s2.length > 2 || "" !== s2[0] || "" !== s2[1] ? (this._$AH = Array(s2.length - 1).fill(new String()), this.strings = s2) : this._$AH = A;
  }
  _$AI(t2, i2 = this, s2, e2) {
    const h2 = this.strings;
    let o2 = false;
    if (void 0 === h2) t2 = M(this, t2, i2, 0), o2 = !a(t2) || t2 !== this._$AH && t2 !== E, o2 && (this._$AH = t2);
    else {
      const e3 = t2;
      let n3, r2;
      for (t2 = h2[0], n3 = 0; n3 < h2.length - 1; n3++) r2 = M(this, e3[s2 + n3], i2, n3), r2 === E && (r2 = this._$AH[n3]), o2 || (o2 = !a(r2) || r2 !== this._$AH[n3]), r2 === A ? t2 = A : t2 !== A && (t2 += (r2 ?? "") + h2[n3 + 1]), this._$AH[n3] = r2;
    }
    o2 && !e2 && this.j(t2);
  }
  j(t2) {
    t2 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t2 ?? "");
  }
}
class I extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t2) {
    this.element[this.name] = t2 === A ? void 0 : t2;
  }
}
class L extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t2) {
    this.element.toggleAttribute(this.name, !!t2 && t2 !== A);
  }
}
class z extends H {
  constructor(t2, i2, s2, e2, h2) {
    super(t2, i2, s2, e2, h2), this.type = 5;
  }
  _$AI(t2, i2 = this) {
    if ((t2 = M(this, t2, i2, 0) ?? A) === E) return;
    const s2 = this._$AH, e2 = t2 === A && s2 !== A || t2.capture !== s2.capture || t2.once !== s2.once || t2.passive !== s2.passive, h2 = t2 !== A && (s2 === A || e2);
    e2 && this.element.removeEventListener(this.name, this, s2), h2 && this.element.addEventListener(this.name, this, t2), this._$AH = t2;
  }
  handleEvent(t2) {
    var _a2;
    "function" == typeof this._$AH ? this._$AH.call(((_a2 = this.options) == null ? void 0 : _a2.host) ?? this.element, t2) : this._$AH.handleEvent(t2);
  }
}
class Z {
  constructor(t2, i2, s2) {
    this.element = t2, this.type = 6, this._$AN = void 0, this._$AM = i2, this.options = s2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t2) {
    M(this, t2);
  }
}
const B = t$1.litHtmlPolyfillSupport;
B == null ? void 0 : B(S, k), (t$1.litHtmlVersions ?? (t$1.litHtmlVersions = [])).push("3.3.3");
const D = (t2, i2, s2) => {
  const e2 = (s2 == null ? void 0 : s2.renderBefore) ?? i2;
  let h2 = e2._$litPart$;
  if (void 0 === h2) {
    const t3 = (s2 == null ? void 0 : s2.renderBefore) ?? null;
    e2._$litPart$ = h2 = new k(i2.insertBefore(c(), t3), t3, void 0, s2 ?? {});
  }
  return h2._$AI(t2), h2;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const s = globalThis;
class i extends y$1 {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a2;
    const t2 = super.createRenderRoot();
    return (_a2 = this.renderOptions).renderBefore ?? (_a2.renderBefore = t2.firstChild), t2;
  }
  update(t2) {
    const r2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t2), this._$Do = D(r2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var _a2;
    super.connectedCallback(), (_a2 = this._$Do) == null ? void 0 : _a2.setConnected(true);
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback(), (_a2 = this._$Do) == null ? void 0 : _a2.setConnected(false);
  }
  render() {
    return E;
  }
}
i._$litElement$ = true, i["finalized"] = true, (_a = s.litElementHydrateSupport) == null ? void 0 : _a.call(s, { LitElement: i });
const o$1 = s.litElementPolyfillSupport;
o$1 == null ? void 0 : o$1({ LitElement: i });
(s.litElementVersions ?? (s.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t = (t2) => (e2, o2) => {
  void 0 !== o2 ? o2.addInitializer(() => {
    customElements.define(t2, e2);
  }) : customElements.define(t2, e2);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const o = { attribute: true, type: String, converter: u$1, reflect: false, hasChanged: f$1 }, r$1 = (t2 = o, e2, r2) => {
  const { kind: n3, metadata: i2 } = r2;
  let s2 = globalThis.litPropertyMetadata.get(i2);
  if (void 0 === s2 && globalThis.litPropertyMetadata.set(i2, s2 = /* @__PURE__ */ new Map()), "setter" === n3 && ((t2 = Object.create(t2)).wrapped = true), s2.set(r2.name, t2), "accessor" === n3) {
    const { name: o2 } = r2;
    return { set(r3) {
      const n4 = e2.get.call(this);
      e2.set.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    }, init(e3) {
      return void 0 !== e3 && this.C(o2, void 0, t2, e3), e3;
    } };
  }
  if ("setter" === n3) {
    const { name: o2 } = r2;
    return function(r3) {
      const n4 = this[o2];
      e2.call(this, r3), this.requestUpdate(o2, n4, t2, true, r3);
    };
  }
  throw Error("Unsupported decorator location: " + n3);
};
function n2(t2) {
  return (e2, o2) => "object" == typeof o2 ? r$1(t2, e2, o2) : ((t3, e3, o3) => {
    const r2 = e3.hasOwnProperty(o3);
    return e3.constructor.createProperty(o3, t3), r2 ? Object.getOwnPropertyDescriptor(e3, o3) : void 0;
  })(t2, e2, o2);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function r(r2) {
  return n2({ ...r2, state: true, attribute: false });
}
const PRE_TARIFFS = {
  // 600: D25d/D26d appliance — Excel code 600
  "600": {
    label: "PRE 600 — D25d / D26d",
    weekday: { starts: ["00:40", "12:40"], offsets: [300, 180] },
    weekend: { starts: ["02:40", "12:40"], offsets: [180, 300] },
    holiday: { starts: ["00:40", "12:20"], offsets: [300, 180] }
  },
  // 601: C45d hot water — Excel code 601
  "601": {
    label: "PRE 601 — C45d (hot water / TUV)",
    weekday: { starts: ["01:00", "04:40", "14:00"], offsets: [180, 120, 180] },
    weekend: { starts: ["01:20", "11:00", "14:00"], offsets: [160, 140, 180] },
    holiday: { starts: ["02:00", "06:40", "15:00"], offsets: [240, 80, 160] }
  },
  // 605: D57d main NT — Excel code 605
  // 7 windows/day; starts at 00:00 and ends at 24:00 (midnight-bordering)
  "605": {
    label: "PRE 605 — D57d (main NT)",
    weekday: {
      starts: ["00:00", "01:40", "05:20", "10:00", "13:40", "18:20", "22:00"],
      offsets: [60, 180, 240, 180, 240, 180, 120]
    },
    weekend: {
      starts: ["00:00", "02:40", "06:20", "10:00", "13:40", "19:20", "23:00"],
      offsets: [120, 180, 180, 180, 300, 180, 60]
    },
    holiday: {
      starts: ["00:00", "02:20", "07:00", "11:40", "15:20", "19:00", "22:40"],
      offsets: [100, 240, 240, 180, 180, 180, 80]
    }
  },
  // 606: D57d appliance — Excel code 606 (identical schedule to 605)
  "606": {
    label: "PRE 606 — D57d (appliance)",
    weekday: {
      starts: ["00:00", "01:40", "05:20", "10:00", "13:40", "18:20", "22:00"],
      offsets: [60, 180, 240, 180, 240, 180, 120]
    },
    weekend: {
      starts: ["00:00", "02:40", "06:20", "10:00", "13:40", "19:20", "23:00"],
      offsets: [120, 180, 180, 180, 300, 180, 60]
    },
    holiday: {
      starts: ["00:00", "02:20", "07:00", "11:40", "15:20", "19:00", "22:40"],
      offsets: [100, 240, 240, 180, 180, 180, 80]
    }
  },
  // 607: D57d hot water — Excel code 607
  "607": {
    label: "PRE 607 — D57d (hot water / TUV)",
    weekday: { starts: ["01:40", "05:20", "13:40"], offsets: [180, 120, 180] },
    weekend: { starts: ["03:00", "06:20", "13:40"], offsets: [160, 120, 200] },
    holiday: { starts: ["02:20", "07:00", "15:20"], offsets: [240, 80, 160] }
  }
};
const EP_VERSION = "5.9.0";
function slotTimeMs(base, hm) {
  const [h2, m2] = hm.split(":").map(Number);
  const d2 = new Date(base);
  d2.setHours(h2, m2, 0, 0);
  return d2.getTime();
}
function dayEndMs(base) {
  const d2 = new Date(base);
  d2.setDate(d2.getDate() + 1);
  d2.setHours(0, 0, 0, 0);
  return d2.getTime();
}
function fmtMins(mins) {
  const h2 = Math.floor(mins / 60);
  const m2 = Math.floor(mins % 60);
  if (h2 > 0) return m2 ? `${h2} h ${m2} min` : `${h2} h`;
  return `${m2} min`;
}
function fmtDur(m2) {
  return fmtMins(m2);
}
function computeDayType(dow, isHoliday, workdaySensorState) {
  if (isHoliday) return "holiday";
  const isWeekendDay = dow === 0 || dow === 6;
  if (workdaySensorState === "on") return "weekday";
  if (workdaySensorState === "off") return isWeekendDay ? "weekend" : "holiday";
  return isWeekendDay ? "weekend" : "weekday";
}
function computeTomorrowDayType(tomorrowDow, isHolidayTomorrow) {
  if (isHolidayTomorrow) return "holiday";
  return tomorrowDow === 0 || tomorrowDow === 6 ? "weekend" : "weekday";
}
function isWithinHolidayEvent(startIso, endIso, probeMs) {
  const s2 = new Date(startIso.replace(" ", "T")).getTime();
  const e2 = endIso ? new Date(endIso.replace(" ", "T")).getTime() : s2 + 864e5;
  return s2 <= probeMs && probeMs < e2;
}
function ntRemainingMinsFromWindows(windows, dayEnd, now) {
  let rem = 0;
  for (const w2 of windows) {
    const en = Math.min(w2.end, dayEnd);
    if (en > w2.start && now < en) rem += (en - Math.max(now, w2.start)) / 6e4;
  }
  return rem;
}
function ntWindowsForDay(day, base, dayEnd) {
  return day.starts.map((start, i2) => {
    const s2 = slotTimeMs(base, start);
    return { start: s2, end: Math.min(s2 + day.offsets[i2] * 6e4, dayEnd) };
  }).filter((w2) => w2.end > w2.start && w2.start < dayEnd).sort((a2, b2) => a2.start - b2.start);
}
function buildFullDaySlotsFromWindows(ntWindows, base, dayEnd, showing, now, fmt) {
  const makeSlot = (type, slotStart, slotEnd, durMins) => {
    const isPast = !showing && now >= slotEnd;
    const isCurrent = !showing && now >= slotStart && now < slotEnd;
    const pct = isCurrent ? Math.min(100, (now - slotStart) / (slotEnd - slotStart) * 100) : isPast ? 100 : 0;
    return {
      type,
      label: `${fmt(slotStart)}–${fmt(slotEnd)}`,
      isPast,
      isCurrent,
      pct,
      durMins,
      durStr: fmtDur(durMins)
    };
  };
  const slots = [];
  let cursor = base;
  for (const nt of ntWindows) {
    const s2 = Math.max(nt.start, cursor);
    if (s2 >= nt.end) continue;
    if (s2 > cursor) {
      slots.push(makeSlot("vt", cursor, s2, Math.round((s2 - cursor) / 6e4)));
    }
    slots.push(makeSlot("nt", s2, nt.end, Math.round((nt.end - s2) / 6e4)));
    cursor = nt.end;
  }
  if (cursor < dayEnd) {
    slots.push(makeSlot("vt", cursor, dayEnd, Math.round((dayEnd - cursor) / 6e4)));
  }
  return slots;
}
function mergeMidnightNt(slots, dayEnd, tomorrowFirstNtDurMins, now, fmt) {
  if (!tomorrowFirstNtDurMins || tomorrowFirstNtDurMins <= 0) return slots;
  const last = slots[slots.length - 1];
  if (!last || last.type !== "nt") return slots;
  const slotStart = dayEnd - last.durMins * 6e4;
  const mergedEnd = dayEnd + tomorrowFirstNtDurMins * 6e4;
  const durMins = last.durMins + tomorrowFirstNtDurMins;
  const isCurrent = now >= slotStart && now < mergedEnd;
  const isPast = now >= mergedEnd;
  const pct = isCurrent ? Math.min(100, (now - slotStart) / (mergedEnd - slotStart) * 100) : isPast ? 100 : 0;
  const merged = {
    ...last,
    label: `${fmt(slotStart)}–${fmt(mergedEnd)}`,
    durMins,
    durStr: fmtDur(durMins),
    isCurrent,
    isPast,
    pct
  };
  return [...slots.slice(0, -1), merged];
}
const MISMATCH_THRESHOLD_MINS = 120;
function resolveHdoStatus(now, switchOn, switchSince, windows, dayEnd) {
  const current = windows.find((w2) => now >= w2.start && now < w2.end);
  const prev = [...windows].reverse().find((w2) => w2.end <= now);
  const next = windows.find((w2) => w2.start > now);
  const scheduleOn = !!current;
  if (switchOn === scheduleOn) {
    const slotEnd2 = switchOn ? current.end : next ? next.start : dayEnd;
    return { isNT: switchOn, kind: "ok", slotStart: switchSince, slotEnd: slotEnd2 };
  }
  let kind;
  let boundaryMs;
  let slotEnd;
  if (!switchOn && scheduleOn) {
    if (switchSince <= current.start) {
      kind = "late_start";
      boundaryMs = current.start;
    } else {
      kind = "early_end";
      boundaryMs = current.end;
    }
    slotEnd = current.end;
  } else {
    if (prev && switchSince <= prev.end) {
      kind = "late_end";
      boundaryMs = prev.end;
      slotEnd = next ? next.start : prev.end;
    } else {
      kind = "early_start";
      boundaryMs = next ? next.start : prev ? prev.end : dayEnd;
      slotEnd = next ? next.end : dayEnd;
    }
  }
  const deltaMins = Math.round(Math.abs(now - boundaryMs) / 6e4);
  if (deltaMins > MISMATCH_THRESHOLD_MINS) kind = "mismatch";
  return { isNT: switchOn, kind, boundaryMs, deltaMins, slotStart: switchSince, slotEnd };
}
function isNTAt(t2, hdoHistory, windows, fallbackSwitchOn) {
  if (hdoHistory && hdoHistory.length > 0 && t2 >= hdoHistory[0].t) {
    let state = hdoHistory[0].v;
    for (const pt of hdoHistory) {
      if (pt.t <= t2) state = pt.v;
      else break;
    }
    return state > 0.5;
  }
  if (windows) {
    return windows.some((w2) => t2 >= w2.start && t2 < w2.end);
  }
  return fallbackSwitchOn;
}
function parseScheduleEntity(attributes, dayStart, dayEnd) {
  const raw = attributes == null ? void 0 : attributes["schedule"];
  if (!Array.isArray(raw)) return void 0;
  const pick = (o2, keys) => {
    for (const k2 of keys) if (o2[k2] !== void 0) return o2[k2];
    return void 0;
  };
  const isNtEntry = (o2) => {
    const tariff = pick(o2, ["tariff", "type", "rate"]);
    if (typeof tariff === "string") {
      const t2 = tariff.trim().toUpperCase();
      if (t2 === "NT" || t2.includes("LOW")) return true;
      if (t2 === "VT" || t2.includes("HIGH")) return false;
    }
    const value = pick(o2, ["value", "is_nt", "is_low", "low"]);
    if (typeof value === "number") return value > 0.5;
    if (typeof value === "boolean") return value;
    return false;
  };
  const windows = [];
  for (const entry of raw) {
    if (typeof entry !== "object" || entry === null) continue;
    const o2 = entry;
    if (!isNtEntry(o2)) continue;
    const startRaw = pick(o2, ["start", "from", "begin"]);
    const endRaw = pick(o2, ["end", "to", "until"]);
    if (typeof startRaw !== "string" || typeof endRaw !== "string") continue;
    const s2 = new Date(startRaw).getTime();
    const e2 = new Date(endRaw).getTime();
    if (isNaN(s2) || isNaN(e2) || e2 <= s2) continue;
    const start = Math.max(s2, dayStart);
    const end = Math.min(e2, dayEnd);
    if (end > start) windows.push({ start, end });
  }
  return windows.sort((a2, b2) => a2.start - b2.start);
}
function accumulateTariffWh(seriesList, isNTAtFn) {
  let ntWh = 0, vtWh = 0, hasData = false;
  for (const pts of seriesList) {
    if (!pts || pts.length < 2) continue;
    hasData = true;
    for (let i2 = 1; i2 < pts.length; i2++) {
      const dtMs = pts[i2].t - pts[i2 - 1].t;
      const avgW = Math.max(0, (pts[i2].v + pts[i2 - 1].v) / 2);
      const wh = avgW * (dtMs / 36e5);
      const midT = (pts[i2].t + pts[i2 - 1].t) / 2;
      if (isNTAtFn(midT)) ntWh += wh;
      else vtWh += wh;
    }
  }
  return { ntWh, vtWh, hasData };
}
function calcCost(ntWh, vtWh, ntPrice, vtPrice) {
  return ntWh / 1e3 * ntPrice + vtWh / 1e3 * vtPrice;
}
function ntFractionOfInterval(start, end, hdoHistory, windows, fallbackSwitchOn) {
  const total = end - start;
  if (total <= 0) return 0;
  const breaks = /* @__PURE__ */ new Set([start, end]);
  if (hdoHistory) {
    for (const p2 of hdoHistory) if (p2.t > start && p2.t < end) breaks.add(p2.t);
  }
  if (windows) {
    for (const w2 of windows) {
      if (w2.start > start && w2.start < end) breaks.add(w2.start);
      if (w2.end > start && w2.end < end) breaks.add(w2.end);
    }
  }
  const pts = [...breaks].sort((a2, b2) => a2 - b2);
  let ntMs = 0;
  for (let i2 = 1; i2 < pts.length; i2++) {
    const segStart = pts[i2 - 1], segEnd = pts[i2];
    const mid = (segStart + segEnd) / 2;
    if (isNTAt(mid, hdoHistory, windows, fallbackSwitchOn)) ntMs += segEnd - segStart;
  }
  return ntMs / total;
}
function accumulateTariffWhFromStats(bucketsList, ntFractionFn) {
  let ntWh = 0, vtWh = 0, hasData = false;
  for (const buckets of bucketsList) {
    if (!buckets || buckets.length === 0) continue;
    hasData = true;
    for (const b2 of buckets) {
      const wh = Math.max(0, b2.mean) * ((b2.end - b2.start) / 36e5);
      const ntFrac = ntFractionFn(b2.start, b2.end);
      ntWh += wh * ntFrac;
      vtWh += wh * (1 - ntFrac);
    }
  }
  return { ntWh, vtWh, hasData };
}
function estimateMonthCost(mtdCost, mtdDays, daysInMonth) {
  if (mtdDays <= 0) return 0;
  return mtdCost / mtdDays * daysInMonth;
}
function accumulateTariffWhFromEnergyBuckets(bucketsList, ntFractionFn) {
  let ntWh = 0, vtWh = 0, hasData = false;
  for (const buckets of bucketsList) {
    if (!buckets || buckets.length === 0) continue;
    hasData = true;
    for (const b2 of buckets) {
      const wh = Math.max(0, b2.wh);
      const ntFrac = ntFractionFn(b2.start, b2.end);
      ntWh += wh * ntFrac;
      vtWh += wh * (1 - ntFrac);
    }
  }
  return { ntWh, vtWh, hasData };
}
function comparePosition(a2, b2) {
  if (a2 === b2) return 0;
  if (!a2) return 1;
  if (!b2) return -1;
  const ma = /^(\d+)(.*)$/.exec(a2.trim());
  const mb = /^(\d+)(.*)$/.exec(b2.trim());
  if (ma && mb) {
    const d2 = parseInt(ma[1], 10) - parseInt(mb[1], 10);
    return d2 !== 0 ? d2 : ma[2].localeCompare(mb[2]);
  }
  if (ma) return -1;
  if (mb) return 1;
  return a2.localeCompare(b2);
}
function buildRails(mods, railSize) {
  const size = Math.max(1, Math.floor(railSize));
  const rails = [];
  let row = [];
  let used = 0;
  for (const m2 of mods) {
    const w2 = Math.max(1, Math.floor(m2.width));
    if (row.length && used + w2 > size) {
      rails.push(row);
      row = [];
      used = 0;
    }
    row.push(m2);
    used += w2;
  }
  if (row.length) rails.push(row);
  return rails;
}
function loadPercent(amps, watts, maxAmps, volts = 230) {
  if (!(maxAmps > 0)) return 0;
  const a2 = amps > 0 ? amps : volts > 0 ? watts / volts : 0;
  return Math.min(100, Math.max(0, a2 / maxAmps * 100));
}
const RAIL_GAP = 3;
const MIN_POSITION_WIDTH = 34;
function positionWidth(inner, railSize, gap = RAIL_GAP, min = MIN_POSITION_WIDTH) {
  if (!(inner > 0)) return 50;
  const n3 = Math.max(1, Math.floor(railSize));
  const w2 = (inner - (n3 - 1) * gap) / n3;
  return Math.max(min, Math.floor(w2 * 10) / 10);
}
function moduleLod(positionPx) {
  if (positionPx < 44) return "s";
  if (positionPx < 60) return "m";
  return "l";
}
function fmtModuleW(watts, lod) {
  if (Number.isNaN(watts)) return "—";
  if (!(watts > 0)) return lod === "s" ? "0" : "0 W";
  const r2 = Math.round(watts);
  if (r2 < 1e3) return lod === "s" ? `${r2}` : `${r2} W`;
  const kw = watts / 1e3;
  if (lod === "s") return `${kw.toFixed(1)}k`;
  if (lod === "m") return `${kw.toFixed(1)} kW`;
  return `${kw.toFixed(2)} kW`;
}
function moduleReadout(watts, lod, state) {
  if (state.switchOff) return { text: "—", tone: "off" };
  if (state.noData) return { text: "?", tone: "nodata" };
  if (!(watts > 0)) return { text: fmtModuleW(0, lod), tone: "idle" };
  return { text: fmtModuleW(watts, lod), tone: "value" };
}
function loadBand(pct) {
  if (pct >= 95) return "over";
  if (pct >= 80) return "high";
  if (pct >= 50) return "mid";
  return "low";
}
const COMFORT_POSITION_WIDTH = 44;
function wrappedRailSize(inner, railSize, widest = 3, gap = RAIL_GAP, comfortable = COMFORT_POSITION_WIDTH) {
  const size = Math.max(1, Math.floor(railSize));
  if (!(inner > 0)) return size;
  const fit = Math.floor((inner + gap) / (comfortable + gap));
  if (fit >= size) return size;
  const per = Math.max(fit, widest, 1);
  const rows = Math.ceil(size / per);
  return Math.max(Math.ceil(size / rows), Math.min(widest, size));
}
function sumCircuitPhases(circuits, read) {
  if (!circuits.length) return null;
  const out = [{ w: 0, a: 0 }, { w: 0, a: 0 }, { w: 0, a: 0 }];
  const amps = (w2, cur, volt) => cur ? read(cur) : w2 / (read(volt) || 230);
  for (const c2 of circuits) {
    if ((c2.phases ?? 1) === 3) {
      const keys = [
        [c2.power_l1, c2.current_l1, c2.voltage_l1 ?? c2.voltage],
        [c2.power_l2, c2.current_l2, c2.voltage_l2 ?? c2.voltage],
        [c2.power_l3, c2.current_l3, c2.voltage_l3 ?? c2.voltage]
      ];
      if (keys.some(([pw]) => !pw)) return null;
      keys.forEach(([pw, cur, volt], i2) => {
        const w2 = read(pw);
        out[i2].w += w2;
        out[i2].a += amps(w2, cur, volt);
      });
    } else {
      if (!c2.phase || !c2.power) return null;
      const i2 = c2.phase === "L1" ? 0 : c2.phase === "L2" ? 1 : 2;
      const w2 = read(c2.power);
      out[i2].w += w2;
      out[i2].a += amps(w2, c2.current, c2.voltage);
    }
  }
  return out;
}
function boardItems(devices, threePhase) {
  var _a2;
  const single = [];
  const grouped = [];
  for (const d2 of devices ?? []) {
    if (!((_a2 = d2.channels) == null ? void 0 : _a2.length)) {
      single.push(d2.note ? { name: d2.name } : { name: d2.name, switch: d2.switch, power: d2.power, current: d2.current });
      continue;
    }
    const phase = threePhase && /^L[123]$/i.test(d2.name.trim()) ? d2.name.trim().toUpperCase() : void 0;
    for (const ch of d2.channels) {
      grouped.push({
        name: ch.name,
        switch: ch.switch,
        power: ch.power,
        current: ch.current,
        ...phase ? { phase } : { group: d2.name }
      });
    }
  }
  return [...single, ...grouped];
}
function foldText(s2) {
  return s2.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function matchesQuery(query, texts) {
  const hay = foldText(texts.filter(Boolean).join(" "));
  return foldText(query).split(/\s+/).filter(Boolean).every((w2) => hay.includes(w2));
}
function entityAreaName(reg, entityId) {
  var _a2, _b, _c, _d;
  const ent = entityId ? (_a2 = reg.entities) == null ? void 0 : _a2[entityId] : void 0;
  if (!ent) return void 0;
  let area = ent.area_id;
  let devId = ent.device_id;
  for (let i2 = 0; !area && devId && i2 < 5; i2++) {
    const dev = (_b = reg.devices) == null ? void 0 : _b[devId];
    area = dev == null ? void 0 : dev.area_id;
    devId = dev == null ? void 0 : dev.parent_device_id;
  }
  return area ? (_d = (_c = reg.areas) == null ? void 0 : _c[area]) == null ? void 0 : _d.name : void 0;
}
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __decorateClass$1 = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc$1(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp$1(target, key, result);
  return result;
};
function deepClone(obj) {
  return structuredClone(obj);
}
function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
let ElectricityPanelEditor = class extends i {
  constructor() {
    super(...arguments);
    this._openCircuit = -1;
    this._openDevice = -1;
    this._dragOverIdx = -1;
    this._dragSrcIdx = -1;
    this._datalistFilled = false;
  }
  // Block re-renders when only hass changes (it updates constantly in HA).
  // But on the first hass set, schedule datalist population.
  shouldUpdate(changedProps) {
    if (changedProps.size === 1 && changedProps.has("hass")) {
      if (!this._datalistFilled && this.hass) {
        requestAnimationFrame(() => this._populateDatalist());
      }
      return false;
    }
    return true;
  }
  // Also populate after the first render triggered by _config being set.
  updated(changedProps) {
    super.updated(changedProps);
    if (!this._datalistFilled && this.hass) {
      this._populateDatalist();
    }
  }
  _populateDatalist() {
    var _a2;
    if (this._datalistFilled || !this.hass) return;
    const dl = (_a2 = this.shadowRoot) == null ? void 0 : _a2.getElementById("ep-entities");
    if (!dl) return;
    dl.innerHTML = Object.keys(this.hass.states).sort().map((id) => `<option value="${id}">`).join("");
    this._datalistFilled = true;
  }
  setConfig(config) {
    this._config = deepClone(config);
  }
  _fire(config) {
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config },
      bubbles: true,
      composed: true
    }));
  }
  _set(path, value) {
    const cfg = deepClone(this._config);
    let node = cfg;
    for (let i2 = 0; i2 < path.length - 1; i2++) {
      if (node[path[i2]] === void 0) node[path[i2]] = {};
      node = node[path[i2]];
    }
    const last = path[path.length - 1];
    if (value === "" || value === void 0) delete node[last];
    else node[last] = value;
    this._config = cfg;
    this._fire(cfg);
  }
  // ── Circuit management ─────────────────────────────────────────────────────
  _addCircuit() {
    const cfg = deepClone(this._config);
    cfg.circuits ?? (cfg.circuits = []);
    const n3 = cfg.circuits.length + 1;
    cfg.circuits.push({ id: `c${String(n3).padStart(2, "0")}`, name: "New circuit", phases: 1 });
    this._config = cfg;
    this._fire(cfg);
    this._openCircuit = cfg.circuits.length - 1;
    this._openDevice = -1;
  }
  _removeCircuit(idx) {
    var _a2;
    const cfg = deepClone(this._config);
    (_a2 = cfg.circuits) == null ? void 0 : _a2.splice(idx, 1);
    this._config = cfg;
    this._fire(cfg);
    this._openCircuit = -1;
  }
  _moveCircuit(idx, dir) {
    const cfg = deepClone(this._config);
    const arr = cfg.circuits ?? [];
    const t2 = idx + dir;
    if (t2 < 0 || t2 >= arr.length) return;
    [arr[idx], arr[t2]] = [arr[t2], arr[idx]];
    this._config = cfg;
    this._fire(cfg);
    this._openCircuit = t2;
  }
  _moveCircuitTo(from, to) {
    if (from === to) return;
    const cfg = deepClone(this._config);
    const arr = cfg.circuits ?? [];
    const [item] = arr.splice(from, 1);
    arr.splice(to, 0, item);
    this._config = cfg;
    this._fire(cfg);
    this._openCircuit = to;
    this._dragSrcIdx = -1;
    this._dragOverIdx = -1;
  }
  _setCircuitField(idx, field, val) {
    const cfg = deepClone(this._config);
    const c2 = cfg.circuits[idx];
    const prevName = c2.name;
    if (val === "") {
      delete c2[field];
    } else {
      c2[field] = field === "phases" ? parseInt(val) : field === "max_current" ? parseFloat(val) : val;
    }
    if (field === "name" && val) {
      const autoId = !c2.id || /^c\d+$/.test(c2.id) || c2.id === slugify(prevName ?? "");
      if (autoId) c2.id = slugify(val);
    }
    if (field === "phases" && val === "1") {
      delete c2.power_l1;
      delete c2.power_l2;
      delete c2.power_l3;
      delete c2.current_l1;
      delete c2.current_l2;
      delete c2.current_l3;
      delete c2.voltage_l1;
      delete c2.voltage_l2;
      delete c2.voltage_l3;
    }
    this._config = cfg;
    this._fire(cfg);
  }
  _setCircuitCheck(idx, field, val) {
    const cfg = deepClone(this._config);
    cfg.circuits[idx][field] = val;
    this._config = cfg;
    this._fire(cfg);
  }
  // ── Device management ──────────────────────────────────────────────────────
  _addDevice(ci) {
    var _a2;
    const cfg = deepClone(this._config);
    (_a2 = cfg.circuits[ci]).devices ?? (_a2.devices = []);
    cfg.circuits[ci].devices.push({ name: "New device" });
    this._config = cfg;
    this._fire(cfg);
    this._openDevice = cfg.circuits[ci].devices.length - 1;
  }
  _removeDevice(ci, di) {
    var _a2;
    const cfg = deepClone(this._config);
    (_a2 = cfg.circuits[ci].devices) == null ? void 0 : _a2.splice(di, 1);
    this._config = cfg;
    this._fire(cfg);
    this._openDevice = -1;
  }
  _setDeviceField(ci, di, field, val) {
    const cfg = deepClone(this._config);
    const d2 = cfg.circuits[ci].devices[di];
    if (val === "") delete d2[field];
    else d2[field] = val;
    this._config = cfg;
    this._fire(cfg);
  }
  // ── Channel management ─────────────────────────────────────────────────────
  _addChannel(ci, di) {
    var _a2;
    const cfg = deepClone(this._config);
    (_a2 = cfg.circuits[ci].devices[di]).channels ?? (_a2.channels = []);
    cfg.circuits[ci].devices[di].channels.push({ name: "New channel" });
    this._config = cfg;
    this._fire(cfg);
  }
  _removeChannel(ci, di, chi) {
    var _a2;
    const cfg = deepClone(this._config);
    (_a2 = cfg.circuits[ci].devices[di].channels) == null ? void 0 : _a2.splice(chi, 1);
    this._config = cfg;
    this._fire(cfg);
  }
  _setChannelField(ci, di, chi, field, val) {
    const cfg = deepClone(this._config);
    const ch = cfg.circuits[ci].devices[di].channels[chi];
    if (val === "") delete ch[field];
    else ch[field] = val;
    this._config = cfg;
    this._fire(cfg);
  }
  // ── Render helpers ─────────────────────────────────────────────────────────
  _entityField(label, value, onChange) {
    const missing = !!(value && value.trim() && this.hass && !this.hass.states[value.trim()]);
    return b`
      <div class="field">
        <label>${label}</label>
        <input list="ep-entities" .value=${value ?? ""} placeholder="entity_id"
          class=${missing ? "input-warn" : ""}
          @change=${(e2) => onChange(e2.target.value)} />
        ${missing ? b`<span class="field-hint warn-hint">⚠ Entity not found in Home Assistant</span>` : A}
      </div>`;
  }
  _textField(label, value, onChange, ph = "") {
    return b`
      <div class="field">
        <label>${label}</label>
        <input type="text" .value=${value ?? ""} placeholder=${ph}
          @input=${(e2) => onChange(e2.target.value)} />
      </div>`;
  }
  _numField(label, value, onChange, ph = "") {
    return b`
      <div class="field">
        <label>${label}</label>
        <input type="number" min="0" .value=${value !== void 0 ? String(value) : ""} placeholder=${ph}
          @change=${(e2) => onChange(e2.target.value)} />
      </div>`;
  }
  // ── Section renderers ──────────────────────────────────────────────────────
  _renderGraphSection() {
    const col = this._config.sparkline_color ?? "#7c8ba1";
    const lbl = this._config.sparkline_labels ?? "left";
    const ref = this._config.sparkline_ref_line ?? false;
    const age = this._config.show_age_badge ?? false;
    return b`
      <details class="section">
        <summary>Graph settings</summary>
        <div class="section-body">
          ${this._numField(
      "History period (h, 1–24)",
      this._config.graph_hours,
      (v2) => this._set(["graph_hours"], Math.max(1, Math.min(24, parseFloat(v2) || 3))),
      "3"
    )}

          <div class="group-label" style="margin-top:10px;">Sparkline graphs</div>
          <div class="field">
            <label>Line colour</label>
            <input type="color" .value=${col}
              @input=${(e2) => this._set(["sparkline_color"], e2.target.value)} />
          </div>
          <div class="field">
            <label>Label position</label>
            <select @change=${(e2) => this._set(["sparkline_labels"], e2.target.value)}>
              <option value="left" ?selected=${lbl === "left"}>Left — start of period</option>
              <option value="right" ?selected=${lbl === "right"}>Right — current / end</option>
              <option value="none" ?selected=${lbl === "none"}>Hidden</option>
            </select>
          </div>
          <div class="field checkbox">
            <input type="checkbox" id="spark-ref" .checked=${ref}
              @change=${(e2) => this._set(["sparkline_ref_line"], e2.target.checked)} />
            <label for="spark-ref">Show min/max reference lines</label>
          </div>
          ${ref ? b`
            <div class="field">
              <label>Reference line colour</label>
              <input type="color" .value=${this._config.sparkline_ref_color ?? "#8f9aab"}
                @input=${(e2) => this._set(["sparkline_ref_color"], e2.target.value)} />
              <span class="field-hint">Leave unset to follow the theme</span>
            </div>` : A}

          <div class="group-label" style="margin-top:10px;">Sparkline visibility</div>
          <div class="field checkbox">
            <input type="checkbox" id="spark-mm" .checked=${this._config.sparkline_main_meter !== false}
              @change=${(e2) => this._set(["sparkline_main_meter"], e2.target.checked)} />
            <label for="spark-mm">Main meter phase graphs</label>
          </div>
          <div class="field checkbox">
            <input type="checkbox" id="spark-3f" .checked=${this._config.sparkline_3phase !== false}
              @change=${(e2) => this._set(["sparkline_3phase"], e2.target.checked)} />
            <label for="spark-3f">3-phase circuit phase graphs</label>
          </div>
          <div class="field checkbox">
            <input type="checkbox" id="spark-1f" .checked=${this._config.sparkline_1phase ?? false}
              @change=${(e2) => this._set(["sparkline_1phase"], e2.target.checked)} />
            <label for="spark-1f">Single-phase circuit graph (below card)</label>
          </div>

          <div class="group-label" style="margin-top:10px;">Last-updated badge</div>
          <div class="field checkbox">
            <input type="checkbox" id="age-badge" .checked=${age}
              @change=${(e2) => this._set(["show_age_badge"], e2.target.checked)} />
            <label for="age-badge">Show ↻ age badge on circuits and main meter</label>
          </div>
          ${age ? b`
            ${this._numField(
      "Medium threshold (minutes)",
      this._config.age_warn_minutes,
      (v2) => this._set(["age_warn_minutes"], parseFloat(v2) || 5),
      "5"
    )}
            ${this._numField(
      "Long threshold (minutes)",
      this._config.age_stale_minutes,
      (v2) => this._set(["age_stale_minutes"], parseFloat(v2) || 15),
      "15"
    )}
            <div class="field">
              <label>Short colour</label>
              <input type="color" .value=${this._config.age_ok_color ?? "#8f9aab"}
                @input=${(e2) => this._set(["age_ok_color"], e2.target.value)} />
              <span class="field-hint">Leave unset to follow the theme</span>
            </div>
            <div class="field">
              <label>Medium colour</label>
              <input type="color" .value=${this._config.age_warn_color ?? "#f59e0b"}
                @input=${(e2) => this._set(["age_warn_color"], e2.target.value)} />
            </div>
            <div class="field">
              <label>Long colour</label>
              <input type="color" .value=${this._config.age_stale_color ?? "#ef4444"}
                @input=${(e2) => this._set(["age_stale_color"], e2.target.value)} />
            </div>` : A}
        </div>
      </details>`;
  }
  /** view: panel (ROADMAP 5.4). Kept as its own section rather than folded
   *  into Appearance: switching the view changes what the card *is*, not how
   *  it is painted, and the panel options below only apply in that mode. */
  _renderLayoutSection() {
    const isPanel = this._config.view === "panel";
    const p2 = this._config.panel ?? {};
    const sp = (f2) => (v2) => {
      const n3 = parseFloat(v2);
      this._set(["panel", f2], v2 === "" ? "" : isNaN(n3) ? v2 : n3);
    };
    return b`
      <details class="section">
        <summary>Layout</summary>
        <div class="section-body">
          <div class="field">
            <label>View</label>
            <select @change=${(e2) => this._set(["view"], e2.target.value)}>
              <option value="classic" ?selected=${!isPanel}>Classic — meter card + circuit grid</option>
              <option value="panel" ?selected=${isPanel}>Panel — breakers on a DIN rail</option>
            </select>
            <span class="field-hint">
              Panel view needs a Position (and ideally a Phase) on each circuit — see the circuit rows below.
            </span>
          </div>
          ${isPanel ? b`
            ${this._numField("Positions per rail", p2.rail_size, sp("rail_size"), "12")}
            ${this._numField("Main breaker rating (A)", p2.main_breaker, sp("main_breaker"), "25")}
            <div class="field checkbox">
              <input type="checkbox" id="pnl-spark" .checked=${p2.module_spark !== false}
                @change=${(e2) => this._set(["panel", "module_spark"], e2.target.checked)} />
              <label for="pnl-spark">Micro graph inside each module</label>
            </div>
            <div class="field checkbox">
              <input type="checkbox" id="pnl-main" .checked=${p2.show_main !== false}
                @change=${(e2) => this._set(["panel", "show_main"], e2.target.checked)} />
              <label for="pnl-main">Show the main breaker module</label>
            </div>
          ` : A}
        </div>
      </details>`;
  }
  _renderAppearanceSection() {
    return b`
      <details class="section">
        <summary>Appearance & behaviour</summary>
        <div class="section-body">
          <div class="field checkbox">
            <input type="checkbox" id="follow-theme" .checked=${this._config.follow_theme ?? false}
              @change=${(e2) => this._set(["follow_theme"], e2.target.checked)} />
            <label for="follow-theme">Follow Home Assistant theme colours</label>
          </div>
          <span class="field-hint">
            Off = built-in dark design. On = card adapts to the active HA theme (light/dark).
          </span>
          <div class="field checkbox" style="margin-top:8px;">
            <input type="checkbox" id="ep-debug" .checked=${this._config.debug ?? false}
              @change=${(e2) => this._set(["debug"], e2.target.checked)} />
            <label for="ep-debug">Debug logging to browser console</label>
          </div>
        </div>
      </details>`;
  }
  _renderMeterSection() {
    const m2 = this._config.main_meter ?? {};
    const s2 = (f2) => (v2) => this._set(["main_meter", f2], v2);
    return b`
      <details class="section">
        <summary>Main meter (optional)</summary>
        <div class="section-body">
          <div class="group-label">Power (W per phase)</div>
          ${this._entityField("L1 power", m2.power_l1, s2("power_l1"))}
          ${this._entityField("L2 power", m2.power_l2, s2("power_l2"))}
          ${this._entityField("L3 power", m2.power_l3, s2("power_l3"))}
          <div class="group-label">Current (A per phase)</div>
          ${this._entityField("L1 current", m2.current_l1, s2("current_l1"))}
          ${this._entityField("L2 current", m2.current_l2, s2("current_l2"))}
          ${this._entityField("L3 current", m2.current_l3, s2("current_l3"))}
          <div class="group-label">Energy</div>
          ${this._entityField("Energy today (kWh)", m2.energy_today, s2("energy_today"))}
          <div class="group-label" style="margin-top:10px;">Voltage (V per phase)</div>
          ${this._entityField("L1 voltage (V)", m2.voltage_l1, s2("voltage_l1"))}
          ${this._entityField("L2 voltage (V)", m2.voltage_l2, s2("voltage_l2"))}
          ${this._entityField("L3 voltage (V)", m2.voltage_l3, s2("voltage_l3"))}
          <span class="field-hint">Or use a single entity for all phases:</span>
          ${this._entityField("Voltage single (V)", m2.voltage, s2("voltage"))}
        </div>
      </details>`;
  }
  /** Fáze 2: mirrors the card's own schedule_entity → tariff_preset → manual
   *  priority so the editor can show which one is actually active, without
   *  duplicating the day-type/merge logic — a plain presence check for
   *  preset/manual is enough here (the card's own rendering is the source of
   *  truth for the details). */
  _activeScheduleSourceLabel() {
    var _a2;
    const h2 = this._config.hdo;
    if (!h2) return "none configured";
    const fallback = h2.tariff_preset ? `tariff_preset (${h2.tariff_preset})` : h2.schedule ? "manual schedule" : "none configured";
    if (h2.schedule_entity) {
      const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[h2.schedule_entity];
      if (entity) {
        const midnight = /* @__PURE__ */ new Date();
        midnight.setHours(0, 0, 0, 0);
        const start = midnight.getTime();
        const windows = parseScheduleEntity(entity.attributes, start, dayEndMs(start));
        if (windows) return `schedule_entity (${h2.schedule_entity})`;
      }
      return `schedule_entity unavailable — falling back to ${fallback}`;
    }
    return fallback;
  }
  // ── Custom (manual) NT schedule — hdo.schedule ──────────────────────────────
  // Lowest-priority fallback source: used only when schedule_entity and
  // tariff_preset don't resolve. Kept in the same starts[]/offsets[] shape as
  // the built-in presets so it round-trips through PRE_TARIFFS unchanged.
  _scheduleDay(day) {
    var _a2, _b;
    return ((_b = (_a2 = this._config.hdo) == null ? void 0 : _a2.schedule) == null ? void 0 : _b[day]) ?? { starts: [], offsets: [] };
  }
  _updateScheduleDay(day, td) {
    var _a2;
    const cfg = deepClone(this._config);
    cfg.hdo ?? (cfg.hdo = {});
    (_a2 = cfg.hdo).schedule ?? (_a2.schedule = { weekday: { starts: [], offsets: [] }, weekend: { starts: [], offsets: [] } });
    cfg.hdo.schedule[day] = td;
    this._config = cfg;
    this._fire(cfg);
  }
  _addScheduleWindow(day) {
    const td = this._scheduleDay(day);
    this._updateScheduleDay(day, {
      starts: [...td.starts, "00:00"],
      offsets: [...td.offsets, 60]
    });
  }
  _removeScheduleWindow(day, idx) {
    const td = this._scheduleDay(day);
    this._updateScheduleDay(day, {
      starts: td.starts.filter((_2, i2) => i2 !== idx),
      offsets: td.offsets.filter((_2, i2) => i2 !== idx)
    });
  }
  _setScheduleWindowStart(day, idx, val) {
    const td = this._scheduleDay(day);
    const starts = [...td.starts];
    starts[idx] = val;
    this._updateScheduleDay(day, { starts, offsets: td.offsets });
  }
  _setScheduleWindowOffset(day, idx, val) {
    const td = this._scheduleDay(day);
    const offsets = [...td.offsets];
    offsets[idx] = Math.max(1, parseInt(val, 10) || 0);
    this._updateScheduleDay(day, { starts: td.starts, offsets });
  }
  _enableCustomSchedule() {
    const cfg = deepClone(this._config);
    cfg.hdo ?? (cfg.hdo = {});
    cfg.hdo.schedule = {
      weekday: { starts: ["00:00"], offsets: [60] },
      weekend: { starts: ["00:00"], offsets: [60] }
    };
    this._config = cfg;
    this._fire(cfg);
  }
  _disableCustomSchedule() {
    const cfg = deepClone(this._config);
    if (cfg.hdo) delete cfg.hdo.schedule;
    this._config = cfg;
    this._fire(cfg);
  }
  _enableHolidaySchedule() {
    this._updateScheduleDay("holiday", { starts: ["00:00"], offsets: [60] });
  }
  _disableHolidaySchedule() {
    var _a2;
    const cfg = deepClone(this._config);
    if ((_a2 = cfg.hdo) == null ? void 0 : _a2.schedule) delete cfg.hdo.schedule.holiday;
    this._config = cfg;
    this._fire(cfg);
  }
  _renderScheduleDayEditor(day, label) {
    const td = this._scheduleDay(day);
    return b`
      <div class="sched-day">
        <div class="group-label" style="margin-top:10px;">${label}</div>
        ${td.starts.map((start, i2) => b`
          <div class="sched-row">
            <input type="time" .value=${start}
              @change=${(e2) => this._setScheduleWindowStart(day, i2, e2.target.value)} />
            <span class="sched-sep">+</span>
            <input type="number" min="1" .value=${String(td.offsets[i2] ?? 60)}
              @change=${(e2) => this._setScheduleWindowOffset(day, i2, e2.target.value)} />
            <span class="sched-unit">min</span>
            <button class="btn-icon danger" title="Remove window"
              @click=${() => this._removeScheduleWindow(day, i2)}>
              <ha-icon icon="mdi:minus-circle-outline"></ha-icon>
            </button>
          </div>`)}
        <button class="btn-add" @click=${() => this._addScheduleWindow(day)}>
          <ha-icon icon="mdi:plus"></ha-icon> Add NT window
        </button>
      </div>`;
  }
  _renderHdoSection() {
    const h2 = this._config.hdo ?? {};
    const s2 = (f2) => (v2) => this._set(["hdo", f2], v2);
    const sNum = (f2) => (v2) => this._set(["hdo", f2], v2 === "" ? "" : parseFloat(v2));
    const hint = this._config.show_nt_hint ?? false;
    return b`
      <details class="section">
        <summary>HDO (time-of-use tariff)</summary>
        <div class="section-body">
          ${this._entityField("HDO switch (on = NT / low tariff)", h2.switch, s2("switch"))}
          ${this._entityField("Next high tariff start", h2.next_high, s2("next_high"))}
          ${this._entityField("Next low tariff start", h2.next_low, s2("next_low"))}
          ${this._entityField("Workday sensor", h2.workday_sensor, s2("workday_sensor"))}
          <span class="field-hint">
            binary_sensor from the Workday integration — on = working day.
            Used to pick the weekday/weekend/holiday schedule.
          </span>
          ${this._entityField("Public holiday sensor", h2.holiday_sensor, s2("holiday_sensor"))}
          <span class="field-hint">
            Entity that is «on» on public holidays — e.g. a holiday calendar
            (calendar.czechia). For calendar entities the next-event attributes
            are also used to detect whether tomorrow is a holiday.
          </span>
          ${this._entityField("Schedule entity (NT windows — advanced)", h2.schedule_entity, s2("schedule_entity"))}
          <span class="field-hint">
            Entity with a "schedule" attribute listing NT windows (e.g.
            sensor.cez_hdo_schedule_* from the ha_cez_distribuce integration).
            Highest priority — used instead of the preset or manual schedule
            below whenever it resolves data for the day; falls back to them
            otherwise.
          </span>
          <div class="field-hint" style="margin-top:2px;">
            Active schedule source: <strong>${this._activeScheduleSourceLabel()}</strong>
          </div>
          <div class="field">
            <label>PRE tariff preset (NT schedule)</label>
            <select @change=${(e2) => s2("tariff_preset")(e2.target.value)}>
              <option value="" ?selected=${!h2.tariff_preset}>— none / manual schedule —</option>
              ${Object.entries(PRE_TARIFFS).map(([code, preset]) => b`
                <option value="${code}" ?selected=${h2.tariff_preset === code}>
                  ${code} — ${preset.label.replace(/^PRE \d+ — /, "")}
                </option>
              `)}
            </select>
            <span class="field-hint">
              Enables the NT schedule timeline in the card.
              Weekday / weekend / holiday schedules are loaded automatically.
            </span>
          </div>
          <div class="field" style="margin-top:10px;">
            <label>Custom NT schedule (manual, lowest-priority fallback)</label>
            ${!h2.schedule ? b`
              <button class="btn-add" @click=${() => this._enableCustomSchedule()}>
                <ha-icon icon="mdi:plus"></ha-icon> Add custom schedule
              </button>
              <span class="field-hint">
                Define your own weekday/weekend/holiday NT windows — e.g. when
                your distributor's HDO program isn't among the built-in
                presets, or it changes and no schedule_entity integration
                exists yet. Used only when schedule_entity and tariff_preset
                above are not set/don't resolve.
              </span>
            ` : b`
              ${this._renderScheduleDayEditor("weekday", "Weekday")}
              ${this._renderScheduleDayEditor("weekend", "Weekend")}
              ${h2.schedule.holiday ? b`
                ${this._renderScheduleDayEditor("holiday", "Public holiday")}
                <button class="btn-add" @click=${() => this._disableHolidaySchedule()}>
                  <ha-icon icon="mdi:minus"></ha-icon> Remove holiday schedule (falls back to weekend)
                </button>
              ` : b`
                <button class="btn-add" @click=${() => this._enableHolidaySchedule()}>
                  <ha-icon icon="mdi:plus"></ha-icon> Add separate holiday schedule
                </button>
              `}
              <button class="btn-add danger" style="margin-top:8px;" @click=${() => this._disableCustomSchedule()}>
                <ha-icon icon="mdi:trash-can-outline"></ha-icon> Remove custom schedule
              </button>
            `}
          </div>
          <div class="field checkbox">
            <input type="checkbox" id="merge-midnight" .checked=${h2.merge_midnight ?? false}
              @change=${(e2) => this._set(["hdo", "merge_midnight"], e2.target.checked)} />
            <label for="merge-midnight">Merge NT window across midnight in the schedule display</label>
          </div>
          <span class="field-hint">
            If today's NT window ends at midnight and tomorrow's starts at 00:00, show
            them as one continuous window instead of splitting at the day boundary.
            Presentation only — cost calculation is unaffected.
          </span>
          <div class="group-label" style="margin-top:12px;">Tariff prices (optional)</div>
          ${this._numField("NT price per kWh (low tariff)", h2.nt_price, sNum("nt_price"), "0.00")}
          ${this._numField("VT price per kWh (high tariff)", h2.vt_price, sNum("vt_price"), "0.00")}
          ${this._textField("Currency symbol", h2.currency, s2("currency"), "Kč")}
          <div class="group-label" style="margin-top:12px;">"Wait for NT" hint</div>
          <div class="field checkbox">
            <input type="checkbox" id="nt-hint" .checked=${hint}
              @change=${(e2) => this._set(["show_nt_hint"], e2.target.checked)} />
            <label for="nt-hint">During VT, show next NT start + saving on running circuits</label>
          </div>
          ${hint ? b`
            ${this._numField(
      "Minimum power draw (W)",
      this._config.nt_hint_min_watts,
      (v2) => this._set(["nt_hint_min_watts"], parseFloat(v2) || 100),
      "100"
    )}
            <span class="field-hint">
              Hint appears only on circuits drawing at least this much power.
              Requires NT and VT prices to be set.
            </span>` : A}
        </div>
      </details>`;
  }
  _renderChannelRow(ci, di, ch, chi) {
    const s2 = (f2) => (v2) => this._setChannelField(ci, di, chi, f2, v2);
    return b`
      <div class="channel-block">
        <div class="ch-header">
          <span>Channel ${chi + 1}: ${ch.name || "(unnamed)"}</span>
          <button class="btn-icon danger" title="Remove"
            @click=${() => this._removeChannel(ci, di, chi)}>
            <ha-icon icon="mdi:minus-circle-outline"></ha-icon>
          </button>
        </div>
        ${this._textField("Name", ch.name, s2("name"), "e.g. Living room zone")}
        ${this._entityField("Switch", ch.switch, s2("switch"))}
        ${this._entityField("Power (W)", ch.power, s2("power"))}
        ${this._entityField("Current (A)", ch.current, s2("current"))}
      </div>`;
  }
  _setDeviceNote(ci, di, val) {
    const cfg = deepClone(this._config);
    const d2 = cfg.circuits[ci].devices[di];
    if (val) {
      d2.note = true;
      delete d2.switch;
      delete d2.power;
      delete d2.current;
      delete d2.channels;
    } else {
      delete d2.note;
    }
    this._config = cfg;
    this._fire(cfg);
  }
  _renderDeviceRow(ci, d2, di) {
    const open = this._openDevice === di;
    const s2 = (f2) => (v2) => this._setDeviceField(ci, di, f2, v2);
    return b`
      <div class="sub-item ${open ? "open" : ""}">
        <div class="row-hdr" @click=${() => {
      this._openDevice = open ? -1 : di;
    }}>
          <ha-icon icon="${d2.note ? "mdi:label-outline" : "mdi:power-plug-outline"}" class="device-type-icon"></ha-icon>
          <span class="row-lbl">${d2.name || "(unnamed device)"}</span>
          ${d2.note ? b`<span class="badge warn">note</span>` : A}
          <div class="row-acts" @click=${(e2) => e2.stopPropagation()}>
            <button class="btn-icon danger" @click=${() => this._removeDevice(ci, di)}>
              <ha-icon icon="mdi:minus-circle-outline"></ha-icon>
            </button>
          </div>
          <ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}" class="chevron"></ha-icon>
        </div>
        ${open ? b`
          <div class="sub-fields">
            ${this._textField("Device name", d2.name, s2("name"), "e.g. Washing machine")}
            <div class="field checkbox">
              <input type="checkbox" id="note-${ci}-${di}" .checked=${d2.note ?? false}
                @change=${(e2) => this._setDeviceNote(ci, di, e2.target.checked)} />
              <label for="note-${ci}-${di}">Text label only (no entities, no switch)</label>
            </div>
            ${!d2.note ? b`
              ${this._entityField("Switch", d2.switch, s2("switch"))}
              ${this._entityField("Power (W)", d2.power, s2("power"))}
              ${this._entityField("Current (A)", d2.current, s2("current"))}
              <div class="group-label" style="margin-top:10px;">
                Channels (for multi-relay devices like Shelly 4PM)
              </div>
              ${(d2.channels ?? []).map((ch, chi) => this._renderChannelRow(ci, di, ch, chi))}
              <button class="btn-add" @click=${() => this._addChannel(ci, di)}>
                <ha-icon icon="mdi:plus"></ha-icon> Add channel
              </button>
            ` : A}
          </div>` : A}
      </div>`;
  }
  _renderCircuitRow(c2, idx) {
    var _a2;
    const open = this._openCircuit === idx;
    const total = ((_a2 = this._config.circuits) == null ? void 0 : _a2.length) ?? 0;
    const sf = (f2) => (v2) => this._setCircuitField(idx, f2, v2);
    return b`
      <div class="sub-item ${open ? "open" : ""}"
        @dragover=${(e2) => {
      e2.preventDefault();
      if (this._dragSrcIdx !== idx) this._dragOverIdx = idx;
      this.requestUpdate();
    }}
        @dragleave=${() => {
      if (this._dragOverIdx === idx) {
        this._dragOverIdx = -1;
        this.requestUpdate();
      }
    }}
        @drop=${(e2) => {
      e2.preventDefault();
      if (this._dragSrcIdx >= 0 && this._dragSrcIdx !== idx) this._moveCircuitTo(this._dragSrcIdx, idx);
    }}>
        <div class="row-hdr ${this._dragOverIdx === idx ? "drag-over" : ""}"
          @click=${() => {
      this._openCircuit = open ? -1 : idx;
      this._openDevice = -1;
    }}>
          <span class="drag-handle"
            draggable="true"
            @dragstart=${(e2) => {
      this._dragSrcIdx = idx;
      e2.dataTransfer.effectAllowed = "move";
      e2.stopPropagation();
    }}
            @dragend=${() => {
      this._dragOverIdx = -1;
      this.requestUpdate();
    }}
            @click=${(e2) => e2.stopPropagation()}>⠿</span>
          <span class="row-lbl">${c2.name || "(unnamed circuit)"}</span>
          <div class="badges">
            ${c2.phases === 3 ? b`<span class="badge info">3ph</span>` : A}
            ${c2.critical ? b`<span class="badge warn">critical</span>` : A}
          </div>
          <div class="row-acts" @click=${(e2) => e2.stopPropagation()}>
            <button class="btn-icon" title="Move up" ?disabled=${idx === 0}
              @click=${() => this._moveCircuit(idx, -1)}>
              <ha-icon icon="mdi:arrow-up"></ha-icon>
            </button>
            <button class="btn-icon" title="Move down" ?disabled=${idx === total - 1}
              @click=${() => this._moveCircuit(idx, 1)}>
              <ha-icon icon="mdi:arrow-down"></ha-icon>
            </button>
            <button class="btn-icon danger" @click=${() => this._removeCircuit(idx)}>
              <ha-icon icon="mdi:minus-circle-outline"></ha-icon>
            </button>
          </div>
          <ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}" class="chevron"></ha-icon>
        </div>
        ${open ? b`
          <div class="sub-fields">
            ${this._textField("Circuit name", c2.name, sf("name"), "e.g. Kitchen left")}
            ${this._textField("Circuit ID", c2.id, sf("id"), "e.g. c08")}
            <div class="field">
              <label>Phases</label>
              <select @change=${(e2) => this._setCircuitField(idx, "phases", e2.target.value)}>
                <option value="1" ?selected=${c2.phases !== 3}>1 — single-phase</option>
                <option value="3" ?selected=${c2.phases === 3}>3 — three-phase</option>
              </select>
            </div>
            <div class="field checkbox">
              <input type="checkbox" id="crit-${idx}" .checked=${c2.critical ?? false}
                @change=${(e2) => this._setCircuitCheck(idx, "critical", e2.target.checked)} />
              <label for="crit-${idx}">Critical circuit (disables remote toggle)</label>
            </div>
            <div class="field checkbox">
              <input type="checkbox" id="conf-${idx}" .checked=${c2.confirm_toggle ?? false}
                @change=${(e2) => this._setCircuitCheck(idx, "confirm_toggle", e2.target.checked)} />
              <label for="conf-${idx}">Ask for confirmation before toggling</label>
            </div>
            ${this._numField("Max current A (breaker rating)", c2.max_current, sf("max_current"), c2.phases === 3 ? "63" : "16")}
            ${this._textField("Position in board (panel view)", c2.position, sf("position"), "e.g. 08")}
            ${c2.phases === 3 ? A : b`
              <div class="field">
                <label>Phase (panel view)</label>
                <select @change=${(e2) => this._setCircuitField(idx, "phase", e2.target.value)}>
                  <option value="" ?selected=${!c2.phase}>— not set —</option>
                  <option value="L1" ?selected=${c2.phase === "L1"}>L1</option>
                  <option value="L2" ?selected=${c2.phase === "L2"}>L2</option>
                  <option value="L3" ?selected=${c2.phase === "L3"}>L3</option>
                </select>
              </div>`}
            <div class="field">
              <label>Module type (panel view)</label>
              <select @change=${(e2) => this._setCircuitField(idx, "module", e2.target.value)}>
                <option value="" ?selected=${c2.module !== "meter"}>Breaker — drawn with a lever</option>
                <option value="meter" ?selected=${c2.module === "meter"}>Meter — DIN energy meter with a display</option>
              </select>
            </div>
            <div class="group-label" style="margin-top:10px;">Breaker entities</div>
            ${this._entityField("Switch", c2.switch, sf("switch"))}
            ${this._entityField("Total power (W)", c2.power, sf("power"))}
            ${this._entityField("Total current (A)", c2.current, sf("current"))}
            ${this._entityField("Energy today (kWh)", c2.energy, sf("energy"))}
            ${this._entityField("Voltage (V)", c2.voltage, sf("voltage"))}
            ${c2.phases === 3 ? b`
              <div class="group-label" style="margin-top:10px;">Per-phase entities (3φ breakdown)</div>
              ${this._entityField("L1 power (W)", c2.power_l1, sf("power_l1"))}
              ${this._entityField("L2 power (W)", c2.power_l2, sf("power_l2"))}
              ${this._entityField("L3 power (W)", c2.power_l3, sf("power_l3"))}
              ${this._entityField("L1 current (A)", c2.current_l1, sf("current_l1"))}
              ${this._entityField("L2 current (A)", c2.current_l2, sf("current_l2"))}
              ${this._entityField("L3 current (A)", c2.current_l3, sf("current_l3"))}
              <div class="group-label" style="margin-top:10px;">Per-phase voltage (V)</div>
              ${this._entityField("L1 voltage (V)", c2.voltage_l1, sf("voltage_l1"))}
              ${this._entityField("L2 voltage (V)", c2.voltage_l2, sf("voltage_l2"))}
              ${this._entityField("L3 voltage (V)", c2.voltage_l3, sf("voltage_l3"))}
            ` : A}
            <div class="group-label" style="margin-top:10px;">Devices behind this breaker</div>
            ${(c2.devices ?? []).map((d2, di) => this._renderDeviceRow(idx, d2, di))}
            <button class="btn-add" @click=${() => this._addDevice(idx)}>
              <ha-icon icon="mdi:plus"></ha-icon> Add device
            </button>
          </div>` : A}
      </div>`;
  }
  // ── Main render ────────────────────────────────────────────────────────────
  render() {
    if (!this._config) return b``;
    return b`
      <datalist id="ep-entities"></datalist>
      <div class="editor">
        ${this._textField(
      "Card title (optional)",
      this._config.title,
      (v2) => this._set(["title"], v2),
      "Electricity panel"
    )}
        ${this._renderLayoutSection()}
        ${this._renderAppearanceSection()}
        ${this._renderGraphSection()}
        ${this._renderMeterSection()}
        ${this._renderHdoSection()}
        <div class="sec-hdr">Circuits</div>
        ${(this._config.circuits ?? []).map((c2, i2) => this._renderCircuitRow(c2, i2))}
        <button class="btn-add primary" @click=${() => this._addCircuit()}>
          <ha-icon icon="mdi:plus-circle-outline"></ha-icon> Add circuit
        </button>
        <div class="ep-ver">electricity-panel-card v${EP_VERSION}</div>
      </div>`;
  }
};
ElectricityPanelEditor.styles = i$3`
    :host { display: block; }
    .editor { padding: 4px 0 8px; }

    .field { margin-bottom: 8px; }
    .field label {
      display: block; font-size: 12px;
      color: var(--secondary-text-color); margin-bottom: 3px;
    }
    .field input[type="color"] {
      width: 44px; height: 30px; padding: 2px 3px; cursor: pointer;
      border-radius: 6px; border: 1px solid var(--divider-color, rgba(0,0,0,.15));
      background: var(--primary-background-color);
    }
    .field input[type="text"],
    .field input[type="number"],
    .field input:not([type]) {
      width: 100%; box-sizing: border-box;
      padding: 6px 10px; border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(0,0,0,0.15));
      background: var(--primary-background-color);
      color: var(--primary-text-color); font-size: 13px;
    }
    .field select {
      padding: 6px 10px; border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(0,0,0,0.15));
      background: var(--primary-background-color);
      color: var(--primary-text-color); font-size: 13px; cursor: pointer;
    }
    .field.checkbox { display: flex; align-items: center; gap: 8px; flex-direction: row-reverse; justify-content: flex-end; }
    .field.checkbox label { font-size: 13px; color: var(--primary-text-color); cursor: pointer; margin: 0; }
    .field.checkbox input { width: auto; }

    .field-hint {
      display: block;
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-top: 4px;
      line-height: 1.4;
    }
    .warn-hint { color: var(--warning-color, #f57c00); }
    .input-warn {
      border-color: var(--warning-color, #f57c00) !important;
      background: rgba(245,124,0,0.05) !important;
    }
    .group-label {
      font-size: 11px; text-transform: uppercase; letter-spacing: 0.8px;
      color: var(--disabled-text-color); margin-bottom: 6px;
    }
    .sec-hdr {
      font-size: 12px; font-weight: 500; text-transform: uppercase;
      letter-spacing: 0.8px; color: var(--secondary-text-color); margin: 12px 0 6px;
    }

    details.section {
      border: 1px solid var(--divider-color, rgba(0,0,0,0.1));
      border-radius: 8px; margin-bottom: 8px;
    }
    details.section > summary {
      padding: 10px 12px; font-size: 13px; font-weight: 500;
      color: var(--primary-text-color); cursor: pointer; user-select: none; list-style: none;
    }
    details.section > summary::-webkit-details-marker { display: none; }
    .section-body { padding: 4px 12px 12px; }

    .sub-item {
      border: 1px solid var(--divider-color, rgba(0,0,0,0.1));
      border-radius: 8px; margin-bottom: 6px; overflow: hidden;
    }
    .sub-item.open { border-color: var(--primary-color, #2196f3); }

    .row-hdr {
      display: flex; align-items: center; gap: 6px;
      padding: 9px 12px; cursor: pointer; user-select: none;
    }
    .row-hdr:hover { background: var(--secondary-background-color); }
    .row-lbl { flex: 1; font-size: 13px; color: var(--primary-text-color); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .badges { display: flex; gap: 4px; flex-shrink: 0; }
    .row-acts { display: flex; gap: 2px; flex-shrink: 0; }
    .chevron { --mdc-icon-size: 18px; color: var(--secondary-text-color); flex-shrink: 0; }
    .sub-fields { padding: 4px 12px 12px; }

    .channel-block {
      border: 1px solid var(--divider-color, rgba(0,0,0,0.08));
      border-radius: 6px; padding: 8px 10px; margin-bottom: 6px;
    }
    .ch-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 12px; color: var(--secondary-text-color); }

    .badge { font-size: 10px; padding: 1px 5px; border-radius: 3px; font-weight: 600; }
    .badge.info { background: rgba(33,150,243,0.12); color: var(--primary-color, #2196f3); }
    .badge.warn { background: rgba(245,124,0,0.12); color: var(--warning-color, #f57c00); }

    .device-type-icon { --mdc-icon-size: 15px; color: var(--disabled-text-color); flex-shrink: 0; }
    .drag-handle {
      color: var(--disabled-text-color); cursor: grab; flex-shrink: 0;
      font-size: 16px; line-height: 1; padding: 0 2px; user-select: none;
    }
    .drag-handle:active { cursor: grabbing; }
    .row-hdr.drag-over {
      background: var(--secondary-background-color);
      border-top: 2px solid var(--primary-color, #2196f3);
    }
    .btn-icon { background: none; border: none; cursor: pointer; color: var(--secondary-text-color); padding: 2px; border-radius: 4px; display: flex; align-items: center; }
    .btn-icon:disabled { opacity: .3; cursor: default; }
    .btn-icon:hover { background: var(--secondary-background-color); }
    .btn-icon.danger:hover { color: var(--error-color, #e53935); }
    .btn-icon ha-icon { --mdc-icon-size: 18px; }
    .btn-add {
display: flex; align-items: center; gap: 6px;
      background: none; border: 1px dashed var(--divider-color, rgba(0,0,0,0.2));
      border-radius: 6px; padding: 7px 12px; font-size: 13px;
      color: var(--secondary-text-color); cursor: pointer; width: 100%; margin-top: 4px;
    }
    .btn-add:hover { background: var(--secondary-background-color); }
    .btn-add.primary { border-color: var(--primary-color, #2196f3); color: var(--primary-color, #2196f3); margin-top: 8px; }
    .btn-add.danger { border-color: var(--error-color, #e53935); color: var(--error-color, #e53935); }
    .btn-add ha-icon { --mdc-icon-size: 18px; }

    .sched-row { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
    .sched-row input[type="time"],
    .sched-row input[type="number"] {
      padding: 5px 8px; border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(0,0,0,0.15));
      background: var(--primary-background-color);
      color: var(--primary-text-color); font-size: 13px;
    }
    .sched-row input[type="number"] { width: 64px; }
    .sched-sep, .sched-unit { font-size: 12px; color: var(--secondary-text-color); flex-shrink: 0; }
    .ep-ver { font-size: 10px; color: var(--disabled-text-color); text-align: center; padding: 8px 0 2px; opacity: 0.6; }
  `;
__decorateClass$1([
  n2({ attribute: false })
], ElectricityPanelEditor.prototype, "hass", 2);
__decorateClass$1([
  r()
], ElectricityPanelEditor.prototype, "_config", 2);
__decorateClass$1([
  r()
], ElectricityPanelEditor.prototype, "_openCircuit", 2);
__decorateClass$1([
  r()
], ElectricityPanelEditor.prototype, "_openDevice", 2);
__decorateClass$1([
  r()
], ElectricityPanelEditor.prototype, "_dragOverIdx", 2);
ElectricityPanelEditor = __decorateClass$1([
  t("electricity-panel-editor")
], ElectricityPanelEditor);
const STRINGS = {
  nt_low: "NT — low tariff",
  vt_high: "VT — high tariff",
  hdo_unavailable: "HDO — state unavailable",
  nt_ends_in: "NT ends in",
  nt_left_today: "NT left today",
  main_breaker_print: "main breaker {a} A",
  switching: "switching…",
  today: "Today",
  tomorrow: "Tomorrow",
  weekday: "weekday",
  weekend: "weekend",
  holiday: "holiday",
  total: "total",
  now: "Now",
  main_meter: "Main meter",
  not_responding: "not responding",
  three_phase_section: "3-phase circuits",
  single_phase_section: "Single-phase breakers",
  devices: "devices",
  hide: "hide",
  kwh_today: "kWh today",
  turn_on: "Turn on",
  turn_off: "Turn off",
  confirm_turn_on: 'Turn ON circuit "{name}"?',
  confirm_turn_off: 'Turn OFF circuit "{name}"?',
  nt_in: "NT in",
  save_pct: "save",
  from_schedule: "from schedule",
  nt_should_start: "NT should have started at {time} ({mins} min ago)",
  nt_started_early: "NT started early — planned {time}",
  nt_should_end: "NT should have ended at {time} ({mins} min ago)",
  nt_ended_early: "NT ended early — planned {time}",
  hdo_mismatch: "doesn't match schedule",
  schedule_tab: "Schedule",
  costs_tab: "Costs",
  period_7d: "7 days",
  period_month: "Month",
  cost_estimate_month: "Estimated month total",
  cost_avg_day: "Average {price}/day",
  no_cost_data: "No data yet",
  // view: panel (ROADMAP 5.4)
  main_breaker: "Main breaker",
  // view: panel — drawn board (ROADMAP 5.6)
  em_meter: "Electricity meter",
  em_sum_circuits: "sum of circuits",
  hdo_receiver: "HDO receiver",
  relay_closed: "relay closed",
  relay_open: "relay open",
  panel_hint_compare: "Tap modules to line their graphs up on one time axis.",
  shared_axis: "shared Y axis",
  compare: "compare",
  cancel: "Cancel",
  // view: panel — board directory (ROADMAP 5.8)
  all_breakers: "All breakers",
  find_placeholder: "Find a device or room…",
  find_label: "Find a device or room",
  rooms: "Rooms",
  dir_count: "devices: {d} · breakers: {b}",
  found_on: "documented on",
  found_none: "not documented",
  nothing_documented: "Nothing documented yet",
  nothing_documented_long: "Nothing documented behind this breaker. Add its devices in the card editor.",
  cuts_power: "This cuts power to",
  cuts_unknown: "Nothing is documented behind this breaker, so the card cannot say what this cuts.",
  other_devices: "Phase not given",
  state_on: "on",
  state_off: "off",
  stat_now: "Now",
  stat_current: "Current",
  stat_phase_max: "Highest phase",
  stat_cost: "Cost today",
  stat_load: "Load",
  stat_phase: "Phase",
  load_of: "{pct} % of {max} A",
  phases_shared_scale: "All three graphs share one scale, so they compare directly."
};
function localize(key, vars) {
  let str = STRINGS[key] ?? key;
  if (vars) for (const [k2, v2] of Object.entries(vars)) str = str.replace(`{${k2}}`, v2);
  return str;
}
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i2 = decorators.length - 1, decorator; i2 >= 0; i2--)
    if (decorator = decorators[i2])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};
const EP_SPARK_DEFAULT = "#7c8ba1";
const EP_MAIN_ID = "__ep_main__";
const MOD = {
  H: 128,
  slotY: 17,
  slotH: 38,
  leverH: 20,
  dispY: 60,
  dispH: 31,
  labY: 94,
  labH: 21
};
let ElectricityPanelCard = class extends i {
  constructor() {
    super(...arguments);
    this._expanded = /* @__PURE__ */ new Set();
    this._showTomorrow = false;
    this._scheduleExpanded = false;
    this._scheduleTab = "schedule";
    this._costsPeriod = "today";
    this._panelPick = [];
    this._panelSharedY = true;
    this._panelCompare = false;
    this._find = "";
    this._findRoom = "";
    this._pendingSwitch = null;
    this._boardInner = 0;
    this._trackedIds = [];
    this._historyCache = /* @__PURE__ */ new Map();
    this._statsCache = /* @__PURE__ */ new Map();
    this._rangeStatsCache = /* @__PURE__ */ new Map();
    this._energyStatsCache = /* @__PURE__ */ new Map();
    this._rangeEnergyStatsCache = /* @__PURE__ */ new Map();
    this._rangeFetching = false;
    this._rangeFetchedThrough = 0;
    this._historyFetching = false;
    this._refetchQueued = false;
    this._historyWindowEnd = 0;
    this._sparkCache = /* @__PURE__ */ new Map();
  }
  get hass() {
    return this._hass;
  }
  set hass(value) {
    const old = this._hass;
    this._hass = value;
    if (!old) {
      void this._fetchHistory();
      this.requestUpdate("hass", old);
      return;
    }
    if (this._trackedIds.length && (this._trackedIds.some((id) => value.states[id] !== old.states[id]) || // Rooms in the board directory come from the registries.
    this._isPanelView() && (value.entities !== old.entities || value.devices !== old.devices || value.areas !== old.areas))) {
      this.requestUpdate("hass", old);
    }
  }
  connectedCallback() {
    super.connectedCallback();
    this._timer = window.setInterval(() => this.requestUpdate(), 3e4);
    this._historyTimer = window.setInterval(() => {
      void this._fetchHistory();
    }, 3e5);
    void this._fetchHistory();
    this.requestUpdate();
  }
  disconnectedCallback() {
    var _a2;
    super.disconnectedCallback();
    clearInterval(this._timer);
    clearInterval(this._historyTimer);
    clearTimeout(this._refetchDebounce);
    clearTimeout(this._pendingTimer);
    (_a2 = this._ro) == null ? void 0 : _a2.disconnect();
    this._roEl = void 0;
  }
  /** view: panel — follow the rail's width. Watches the first cutout's
   *  content box; every rail row has the same width, so one is enough. The
   *  1 px dead band keeps a sub-pixel jitter from re-rendering in a loop. */
  updated() {
    var _a2;
    this.renderRoot.querySelectorAll(".cutout").forEach((c2) => this._syncCutFades(c2));
    const el = this._isPanelView() ? this.renderRoot.querySelector(".cutout") : null;
    if (el === (this._roEl ?? null)) return;
    (_a2 = this._ro) == null ? void 0 : _a2.disconnect();
    this._roEl = el ?? void 0;
    if (!el) return;
    this._ro ?? (this._ro = new ResizeObserver((entries) => {
      var _a3;
      const w2 = ((_a3 = entries[0]) == null ? void 0 : _a3.contentRect.width) ?? 0;
      if (Math.abs(w2 - this._boardInner) >= 1) this._boardInner = w2;
    }));
    this._ro.observe(el);
  }
  // ── HA card API ────────────────────────────────────────────────────────────
  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    const prev = this._config;
    this._config = config;
    this._trackedIds = this._buildTrackedIds();
    const appearanceOnly = prev && (prev.graph_hours === config.graph_hours && JSON.stringify(prev.circuits) === JSON.stringify(config.circuits) && JSON.stringify(prev.hdo) === JSON.stringify(config.hdo) && JSON.stringify(prev.main_meter) === JSON.stringify(config.main_meter));
    if (!appearanceOnly) {
      this._historyCache.clear();
      this._statsCache.clear();
      this._energyStatsCache.clear();
      this._rangeStatsCache.clear();
      this._rangeEnergyStatsCache.clear();
      this._rangeSwitchHistory = void 0;
      this._rangeFetchedThrough = 0;
      this._sparkCache.clear();
      clearTimeout(this._refetchDebounce);
      this._refetchDebounce = window.setTimeout(() => {
        void this._fetchHistory();
      }, 300);
    }
  }
  _buildTrackedIds() {
    if (!this._config) return [];
    const ids = [];
    const hdo = this._config.hdo;
    if (hdo) ids.push(hdo.switch, hdo.next_high, hdo.next_low, hdo.workday_sensor, hdo.holiday_sensor);
    const mm = this._config.main_meter;
    if (mm) ids.push(
      mm.power_l1,
      mm.power_l2,
      mm.power_l3,
      mm.current_l1,
      mm.current_l2,
      mm.current_l3,
      mm.energy_today,
      mm.voltage,
      mm.voltage_l1,
      mm.voltage_l2,
      mm.voltage_l3
    );
    for (const c2 of this._config.circuits ?? []) {
      ids.push(
        c2.switch,
        c2.power,
        c2.current,
        c2.energy,
        c2.voltage,
        c2.power_l1,
        c2.power_l2,
        c2.power_l3,
        c2.current_l1,
        c2.current_l2,
        c2.current_l3,
        c2.voltage_l1,
        c2.voltage_l2,
        c2.voltage_l3
      );
      for (const d2 of c2.devices ?? []) {
        ids.push(d2.switch, d2.power, d2.current);
        for (const ch of d2.channels ?? []) ids.push(ch.switch, ch.power, ch.current);
      }
    }
    return ids.filter(Boolean);
  }
  static getConfigElement() {
    return document.createElement("electricity-panel-editor");
  }
  static getStubConfig() {
    return { type: "custom:electricity-panel-card", circuits: [] };
  }
  getCardSize() {
    var _a2, _b;
    return 4 + Math.ceil((((_b = (_a2 = this._config) == null ? void 0 : _a2.circuits) == null ? void 0 : _b.length) ?? 0) / 2);
  }
  /** Sizing hint for HA sections (grid) layout */
  getGridOptions() {
    return { columns: "full" };
  }
  // ── Entity helpers ─────────────────────────────────────────────────────────
  _state(id) {
    var _a2, _b;
    if (!id) return "unavailable";
    return ((_b = (_a2 = this.hass) == null ? void 0 : _a2.states[id]) == null ? void 0 : _b.state) ?? "unavailable";
  }
  _num(id) {
    const n3 = parseFloat(this._state(id));
    return isNaN(n3) ? 0 : n3;
  }
  _isOn(id) {
    return this._state(id) === "on";
  }
  /** Name with break opportunities after "/" and "," — the browser offers
   *  none there, so "Kuchyň/bedroom2" fell through to overflow-wrap and broke
   *  mid-word ("Kuchyň/be|droom2"). */
  _breakable(name) {
    return name.split(new RegExp("(?<=[/,])")).map((part, i2) => i2 ? b`<wbr>${part}` : part);
  }
  /** At least one of the configured (non-empty) ids is missing or
   *  unavailable/unknown. Ids that are not configured are ignored. */
  _anyUnavail(ids) {
    return ids.some((id) => !!id && !this._isAvail(id));
  }
  /** Entity exists and is not unavailable/unknown */
  _isAvail(id) {
    var _a2, _b;
    if (!id) return false;
    const st = (_b = (_a2 = this.hass) == null ? void 0 : _a2.states[id]) == null ? void 0 : _b.state;
    return st !== void 0 && st !== "unavailable" && st !== "unknown";
  }
  _t(key, vars) {
    return localize(key, vars);
  }
  _log(...args) {
    var _a2;
    if ((_a2 = this._config) == null ? void 0 : _a2.debug) console.info("[ep-card]", ...args);
  }
  _toggle(entityId, name = "", confirm = false) {
    const isOn = this._isOn(entityId);
    if (confirm) {
      const msg = this._t(isOn ? "confirm_turn_off" : "confirm_turn_on", { name });
      if (!window.confirm(msg)) return;
    }
    this.hass.callService("homeassistant", isOn ? "turn_off" : "turn_on", { entity_id: entityId });
  }
  _moreInfo(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true
    }));
  }
  _toggleExpanded(id) {
    const s2 = new Set(this._expanded);
    s2.has(id) ? s2.delete(id) : s2.add(id);
    this._expanded = s2;
  }
  _loadColor(pct) {
    switch (loadBand(pct)) {
      case "over":
        return "var(--error-color, #ef4444)";
      case "high":
        return "var(--warning-color, #f59e0b)";
      case "mid":
        return "var(--ep-accent)";
      default:
        return "var(--ep-neutral)";
    }
  }
  _watts(entityId) {
    var _a2;
    if (!entityId) return 0;
    const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[entityId];
    if (!entity) return 0;
    const val = parseFloat(entity.state);
    if (isNaN(val)) return 0;
    const unit = entity.attributes["unit_of_measurement"] ?? "";
    if (unit === "kW") return val * 1e3;
    if (unit === "MW") return val * 1e6;
    return val;
  }
  _fmtW(w2) {
    if (w2 >= 1e3) return `${(w2 / 1e3).toFixed(2)} kW`;
    return `${w2.toFixed(0)} W`;
  }
  /** Design pass (2026-08-12, live-dashboard review): nt_price/vt_price are
   *  entered as free-text config values, so the HDO bar previously rendered
   *  whatever precision the user's source sensor happened to have — real
   *  spot-tariff sensors round-trip through the HA UI at full float
   *  precision (e.g. 4.61453), which reads as noise next to a 2-decimal
   *  currency. Rounded for display only; the raw value is still what
   *  feeds the actual cost math elsewhere. */
  _fmtPrice(price) {
    const n3 = parseFloat(price);
    return isNaN(n3) ? "" : n3.toFixed(2);
  }
  _kwh(entityId) {
    var _a2;
    if (!entityId) return 0;
    const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[entityId];
    if (!entity) return 0;
    const val = parseFloat(entity.state);
    if (isNaN(val)) return 0;
    const unit = entity.attributes["unit_of_measurement"] ?? "";
    if (unit === "Wh") return val / 1e3;
    if (unit === "MWh") return val * 1e3;
    return val;
  }
  // ── HDO helpers ────────────────────────────────────────────────────────────
  _hdoCountdown() {
    const hdo = this._config.hdo;
    if (!hdo) return "";
    const isNT = this._isOn(hdo.switch);
    const sensor = isNT ? hdo.next_high : hdo.next_low;
    const raw = this._state(sensor);
    if (!raw || ["unavailable", "unknown", ""].includes(raw)) return "";
    const diff = Math.floor((new Date(raw).getTime() - Date.now()) / 1e3);
    if (diff <= 0) return this._t("switching");
    return fmtMins(diff / 60);
  }
  _isHolidayToday() {
    var _a2;
    const hs = (_a2 = this._config.hdo) == null ? void 0 : _a2.holiday_sensor;
    return !!hs && this._state(hs) === "on";
  }
  /** For calendar.* holiday sensors: detect whether tomorrow is a public holiday
   *  from the calendar's next-event attributes (start_time / end_time). */
  _isHolidayTomorrow() {
    var _a2, _b;
    const hs = (_a2 = this._config.hdo) == null ? void 0 : _a2.holiday_sensor;
    if (!hs || !hs.startsWith("calendar.")) return false;
    const ent = (_b = this.hass) == null ? void 0 : _b.states[hs];
    const start = ent == null ? void 0 : ent.attributes["start_time"];
    if (!start) return false;
    const end = ent == null ? void 0 : ent.attributes["end_time"];
    const probe = /* @__PURE__ */ new Date();
    probe.setDate(probe.getDate() + 1);
    probe.setHours(12, 0, 0, 0);
    return isWithinHolidayEvent(start, end, probe.getTime());
  }
  _dayType() {
    var _a2;
    const ws = (_a2 = this._config.hdo) == null ? void 0 : _a2.workday_sensor;
    return computeDayType((/* @__PURE__ */ new Date()).getDay(), this._isHolidayToday(), ws ? this._state(ws) : void 0);
  }
  _tomorrowDayType() {
    const d2 = ((/* @__PURE__ */ new Date()).getDay() + 1) % 7;
    return computeTomorrowDayType(d2, this._isHolidayTomorrow());
  }
  /** Midnight of the following day — DST-safe day end. */
  _dayEndMs(base) {
    return dayEndMs(base);
  }
  _fmtMins(mins) {
    return fmtMins(mins);
  }
  /** During VT: "NT in 1h 23m · save 58 %" — per-circuit hint that deferring the
   *  load to the next NT window saves money. Opt-in via show_nt_hint. */
  _ntHint(powerW) {
    const cfg = this._config;
    const hdo = cfg.hdo;
    if (!cfg.show_nt_hint || !(hdo == null ? void 0 : hdo.switch)) return "";
    if (!this._isAvail(hdo.switch) || this._isOn(hdo.switch)) return "";
    if (powerW < (cfg.nt_hint_min_watts ?? 100)) return "";
    const ntP = parseFloat(hdo.nt_price) || 0;
    const vtP = parseFloat(hdo.vt_price) || 0;
    if (!(vtP > 0) || ntP >= vtP) return "";
    const cd = this._hdoCountdown();
    if (!cd) return "";
    const pct = Math.round((vtP - ntP) / vtP * 100);
    return `${this._t("nt_in")} ${cd} · ${this._t("save_pct")} ${pct} %`;
  }
  // ── Age badge ─────────────────────────────────────────────────────────────
  /** Returns "↻ Xs / Xm / Xh" badge showing time since entity was last updated.
   *  Hidden when show_age_badge is false/unset. Thresholds and colours configurable. */
  _ageBadge(entityId) {
    var _a2;
    if (!this._config.show_age_badge) return A;
    if (!entityId) return A;
    const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[entityId];
    if (!(entity == null ? void 0 : entity.last_updated)) return A;
    const diffMs = Date.now() - new Date(entity.last_updated).getTime();
    const diffS = Math.floor(diffMs / 1e3);
    let label;
    if (diffS < 60) label = `${diffS}s`;
    else if (diffS < 3600) label = `${Math.floor(diffS / 60)}m`;
    else label = `${Math.floor(diffS / 3600)}h`;
    const warnMs = (this._config.age_warn_minutes ?? 5) * 6e4;
    const staleMs = (this._config.age_stale_minutes ?? 15) * 6e4;
    const color = diffMs >= staleMs ? this._config.age_stale_color ?? "#ef4444" : diffMs >= warnMs ? this._config.age_warn_color ?? "#f59e0b" : this._config.age_ok_color ?? "var(--ep-text-faint)";
    return b`<span class="age-badge" style="color:${color}">↻ ${label}</span>`;
  }
  // ── Full-day schedule builder ──────────────────────────────────────────────
  _fmtTime(ms) {
    return new Date(ms).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }
  /** [dayStart, dayEnd) for today (offset 0) or tomorrow (offset 1), DST-safe. */
  _dayBounds(dayOffset) {
    const midnight = /* @__PURE__ */ new Date();
    midnight.setHours(0, 0, 0, 0);
    const start = dayOffset === 0 ? midnight.getTime() : this._dayEndMs(midnight.getTime());
    return { start, end: this._dayEndMs(start) };
  }
  /** Fáze 2: today's (dayOffset 0) or tomorrow's (dayOffset 1) NT windows
   *  from whichever schedule source is active, in priority order:
   *  `schedule_entity` → `tariff_preset` → manual `schedule`. An entity is
   *  used once it resolves a `schedule` attribute at all — even an empty
   *  window list counts as "this source answered" (a real "no NT that day"),
   *  so a misconfigured/empty preset never gets silently substituted in.
   *  Undefined only when nothing configured yields anything for that day. */
  _scheduleWindows(dayOffset) {
    var _a2;
    const hdo = this._config.hdo;
    if (!hdo) return void 0;
    const { start, end } = this._dayBounds(dayOffset);
    if (hdo.schedule_entity) {
      const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[hdo.schedule_entity];
      const windows = entity ? parseScheduleEntity(entity.attributes, start, end) : void 0;
      if (windows) {
        this._log("schedule_entity", hdo.schedule_entity, "parsed windows for day offset", dayOffset, windows);
        return { windows, start, end, source: "entity" };
      }
      if (hdo.schedule_entity) this._log("schedule_entity", hdo.schedule_entity, "unavailable or no schedule attribute — falling back");
    }
    const preset = hdo.tariff_preset ? PRE_TARIFFS[hdo.tariff_preset] : void 0;
    const src = preset ?? hdo.schedule;
    if (!src) return void 0;
    const dt = dayOffset === 0 ? this._dayType() : this._tomorrowDayType();
    const day = dt === "holiday" && src.holiday ? src.holiday : dt === "weekend" ? src.weekend : src.weekday;
    return { windows: ntWindowsForDay(day, start, end), start, end, source: preset ? "preset" : "manual" };
  }
  /** Fáze 1.3: today's NT windows, with the Fáze 1.2 midnight merge already
   *  folded in when enabled. Undefined when no schedule source resolves
   *  anything for today — callers fall back to switch-only behaviour. */
  _hdoWindowsToday() {
    var _a2;
    const hdo = this._config.hdo;
    const today = this._scheduleWindows(0);
    if (!hdo || !today) return void 0;
    let windows = today.windows;
    if (hdo.merge_midnight && windows.length) {
      const last = windows[windows.length - 1];
      if (last.end === today.end) {
        const firstTomorrow = (_a2 = this._scheduleWindows(1)) == null ? void 0 : _a2.windows[0];
        if (firstTomorrow && firstTomorrow.start === today.end) {
          windows = [...windows.slice(0, -1), { start: last.start, end: firstTomorrow.end }];
        }
      }
    }
    return { windows, dayEnd: today.end };
  }
  /** Fáze 1.3: compare the real HDO switch against the schedule. Undefined
   *  when there's no switch, it's unavailable, or no schedule is configured
   *  — callers fall back to switch-only behaviour. */
  _hdoStatus() {
    var _a2;
    const hdo = this._config.hdo;
    if (!(hdo == null ? void 0 : hdo.switch) || !this._isAvail(hdo.switch)) return void 0;
    const wd = this._hdoWindowsToday();
    if (!wd) return void 0;
    const entity = (_a2 = this.hass) == null ? void 0 : _a2.states[hdo.switch];
    const switchSince = (entity == null ? void 0 : entity.last_changed) ? new Date(entity.last_changed).getTime() : Date.now();
    return resolveHdoStatus(Date.now(), this._isOn(hdo.switch), switchSince, wd.windows, wd.dayEnd);
  }
  _hdoMismatchNote(status) {
    if (status.kind === "mismatch") return this._t("hdo_mismatch");
    const time = status.boundaryMs !== void 0 ? this._fmtTime(status.boundaryMs) : "";
    const mins = status.deltaMins !== void 0 ? String(status.deltaMins) : "";
    switch (status.kind) {
      case "late_start":
        return this._t("nt_should_start", { time, mins });
      case "early_start":
        return this._t("nt_started_early", { time });
      case "late_end":
        return this._t("nt_should_end", { time, mins });
      case "early_end":
        return this._t("nt_ended_early", { time });
      default:
        return "";
    }
  }
  // ── Render: 24h timeline bar ───────────────────────────────────────────────
  _renderTimeline(slots, showMarker = false) {
    const midnight = /* @__PURE__ */ new Date();
    midnight.setHours(0, 0, 0, 0);
    const nowPct = showMarker ? Math.min(100, (Date.now() - midnight.getTime()) / 864e5 * 100) : -1;
    return b`
      <div class="timeline-bar" style="position:relative">
        ${slots.map((sl) => b`
          <div class="tl-seg ${sl.type} ${sl.isPast ? "past" : sl.isCurrent ? "active" : ""}"
               style="flex:${sl.durMins}"></div>
        `)}
        ${nowPct >= 0 ? b`
          <div class="timeline-now" style="left:${nowPct.toFixed(2)}%"></div>
        ` : A}
      </div>
    `;
  }
  // ── History & sparklines ──────────────────────────────────────────────────
  _hasPrices() {
    var _a2;
    const hdo = (_a2 = this._config) == null ? void 0 : _a2.hdo;
    return !!(hdo && (hdo.nt_price || hdo.vt_price));
  }
  /** Entity IDs whose history is actually needed — driven by sparkline
   *  visibility and by cost tracking (prices configured). */
  _graphEntityIds() {
    if (!this._config) return [];
    const cfg = this._config;
    const hasPrices = this._hasPrices();
    const spark3 = cfg.sparkline_3phase !== false;
    const sparkMm = cfg.sparkline_main_meter !== false;
    const spark1 = cfg.sparkline_1phase ?? false;
    const panelView = cfg.view === "panel";
    const ids = [];
    for (const circ of cfg.circuits ?? []) {
      if (circ.phases === 3) {
        if (spark3 || panelView || hasPrices && !circ.power) {
          [circ.power_l1, circ.power_l2, circ.power_l3].forEach((id) => {
            if (id) ids.push(id);
          });
        }
        if (hasPrices && circ.power) ids.push(circ.power);
      } else if (circ.power && (spark1 || hasPrices || panelView)) {
        ids.push(circ.power);
      }
    }
    const mm = cfg.main_meter;
    if (mm && (sparkMm || hasPrices || panelView)) {
      [mm.power_l1, mm.power_l2, mm.power_l3].forEach((id) => {
        if (id) ids.push(id);
      });
    }
    return [...new Set(ids)];
  }
  /** Post-3.3 (ROADMAP.md): every configured true energy (kWh) sensor —
   *  `main_meter.energy_today` plus each circuit's `energy` — that cost calc
   *  should prefer over its power-sensor(s) mean-based approximation. Only
   *  meaningful when prices are configured; callers already gate on
   *  `_hasPrices()` same as `_graphEntityIds`. */
  _energyEntityIds() {
    var _a2;
    if (!this._config) return [];
    const ids = [];
    if ((_a2 = this._config.main_meter) == null ? void 0 : _a2.energy_today) ids.push(this._config.main_meter.energy_today);
    for (const c2 of this._config.circuits ?? []) {
      if (c2.energy) ids.push(c2.energy);
    }
    return [...new Set(ids)];
  }
  /** ROADMAP.md "Interaktivní sparkliny" (un-deferred 2026-08-12): the runtime
   *  window override wins over config so the 1h/3h/6h/24h buttons can change
   *  what's plotted without touching `graph_hours` in the saved config. */
  _effectiveGraphHours() {
    var _a2;
    return this._sparkWindowHours ?? ((_a2 = this._config) == null ? void 0 : _a2.graph_hours) ?? 3;
  }
  /** One control for the whole card, not per-sparkline — all sparklines
   *  already share one x-axis (`_renderSparkline`'s comment above), so one
   *  switch is enough and keeps the extra UI to a single row instead of one
   *  per circuit. Rendered once from `_renderMainMeter`. */
  _renderSparkWindowSwitch(inline = false) {
    const active = this._effectiveGraphHours();
    const color = this._config.sparkline_color ?? EP_SPARK_DEFAULT;
    return b`
      <div class="spark-win-switch ${inline ? "inline" : ""}">
        ${ElectricityPanelCard.SPARK_WINDOWS.map((h2) => b`
          <button type="button" class="spark-win-btn ${active === h2 ? "active" : ""}"
            style=${active === h2 ? `border-color:${color};color:${color}` : ""}
            @click=${() => this._setSparkWindow(h2)}>${h2}h</button>
        `)}
      </div>`;
  }
  _setSparkWindow(hours) {
    if (this._sparkWindowHours === hours) return;
    this._sparkWindowHours = hours;
    void this._fetchHistory();
  }
  /** Direct DOM writes, not `requestUpdate()` — a card with several sparklines
   *  (main meter × 3 phases + per-circuit) would otherwise re-run the whole
   *  render() on every pointermove. This is exactly the "listeners and
   *  re-renders" cost the ROADMAP flagged when this was deferred; writing
   *  straight to the hover line/dot/tooltip nodes sidesteps it entirely. The
   *  30 s countdown timer's requestUpdate() reuses the same DOM nodes (lit
   *  only replaces what its own bindings touch), so this state survives it. */
  _onSparkMove(e2, entityId) {
    const cached = this._sparkCache.get(entityId);
    const pts = cached == null ? void 0 : cached.hoverPts;
    if (!pts || pts.length === 0) return;
    const svg2 = e2.currentTarget;
    const rect = svg2.getBoundingClientRect();
    if (rect.width === 0) return;
    const relX = (e2.clientX - rect.left) / rect.width * 100;
    let nearest = pts[0], bestDist = Infinity;
    for (const p2 of pts) {
      const d2 = Math.abs(p2.x - relX);
      if (d2 < bestDist) {
        bestDist = d2;
        nearest = p2;
      }
    }
    const wrap = svg2.parentElement;
    if (!wrap) return;
    const line = wrap.querySelector(".spark-hover-line");
    const dot = wrap.querySelector(".spark-hover-dot");
    const tooltip = wrap.querySelector(".spark-tooltip");
    if (line) {
      line.setAttribute("x1", `${nearest.x}`);
      line.setAttribute("x2", `${nearest.x}`);
      line.setAttribute("visibility", "visible");
    }
    if (dot) {
      dot.style.left = `${nearest.x}%`;
      dot.style.top = `${nearest.y / 38 * 100}%`;
      dot.style.visibility = "visible";
    }
    if (tooltip) {
      tooltip.textContent = `${this._fmtW(nearest.v)} · ${this._fmtTime(nearest.t)}`;
      tooltip.style.left = `${nearest.x}%`;
      tooltip.style.visibility = "visible";
    }
  }
  _onSparkLeave(e2) {
    var _a2;
    const wrap = e2.currentTarget.parentElement;
    if (!wrap) return;
    (_a2 = wrap.querySelector(".spark-hover-line")) == null ? void 0 : _a2.setAttribute("visibility", "hidden");
    const dot = wrap.querySelector(".spark-hover-dot");
    if (dot) dot.style.visibility = "hidden";
    const tooltip = wrap.querySelector(".spark-tooltip");
    if (tooltip) tooltip.style.visibility = "hidden";
  }
  async _fetchHistory() {
    var _a2, _b, _c, _d;
    if (!this._hass || !this._config) return;
    if (this._historyFetching) {
      this._refetchQueued = true;
      return;
    }
    const graphIds = this._graphEntityIds();
    const hdoSwitch = (_a2 = this._config.hdo) == null ? void 0 : _a2.switch;
    if (graphIds.length === 0 && !hdoSwitch) return;
    this._historyFetching = true;
    const hours = this._effectiveGraphHours();
    const nowMs = Date.now();
    const midnight = /* @__PURE__ */ new Date();
    midnight.setHours(0, 0, 0, 0);
    const startMs = nowMs - hours * 36e5;
    const graphStart = new Date(startMs).toISOString();
    const midnightStr = midnight.toISOString();
    const wattsMul = /* @__PURE__ */ new Map();
    for (const id of graphIds) {
      const unit = ((_c = (_b = this._hass.states[id]) == null ? void 0 : _b.attributes) == null ? void 0 : _c["unit_of_measurement"]) ?? "";
      wattsMul.set(id, unit === "kW" ? 1e3 : unit === "MW" ? 1e6 : 1);
    }
    const processEntries = (raw, switchIds) => {
      const cacheRef = this._historyCache;
      let written = 0;
      for (const [id, entries] of Object.entries(raw)) {
        if (!Array.isArray(entries)) {
          this._log(`${id}: entries not Array (${typeof entries})`);
          continue;
        }
        const isSwitch = switchIds.includes(id);
        const mul = isSwitch ? 1 : wattsMul.get(id) ?? 1;
        const pts = entries.map((e2) => {
          const stateStr = e2.s ?? e2.state ?? "";
          const tSec = e2.lc ?? e2.lu;
          const t2 = tSec !== void 0 ? tSec * 1e3 : e2.last_changed ? new Date(e2.last_changed).getTime() : NaN;
          const v2 = isSwitch ? stateStr === "on" ? 1 : 0 : parseFloat(stateStr) * mul;
          return { t: t2, v: v2 };
        }).filter((p2) => !isNaN(p2.v) && !isNaN(p2.t) && p2.t > 0);
        if (pts.length > 0) {
          cacheRef.set(id, pts);
          written++;
        } else {
          const s2 = JSON.stringify(entries.slice(0, 2).map((e2) => ({ s: e2.s, state: e2.state, lu: e2.lu, lc: e2.lc })));
          this._log(`${id}: 0 pts from ${entries.length} entries, sample: ${s2}`);
        }
      }
      this._log(`processEntries: ${written}/${Object.keys(raw).length} written, cache=${cacheRef.size}`);
    };
    if (typeof this._hass.callWS !== "function") {
      console.error("[ep-card] hass.callWS is not available on this HA version");
      this._historyFetching = false;
      return;
    }
    try {
      if (graphIds.length > 0) {
        this._log(`fetching history: ${graphIds.length} entities, start=${graphStart}`);
        const raw = await this._hass.callWS({
          type: "history/history_during_period",
          start_time: graphStart,
          entity_ids: graphIds,
          minimal_response: true,
          no_attributes: true,
          significant_changes_only: false
        });
        processEntries(raw, []);
      }
      if (hdoSwitch) {
        const hdoRaw = await this._hass.callWS({
          type: "history/history_during_period",
          start_time: midnightStr,
          entity_ids: [hdoSwitch],
          minimal_response: true,
          no_attributes: true,
          significant_changes_only: false
        });
        this._log(`HDO switch history: ${((_d = hdoRaw == null ? void 0 : hdoRaw[hdoSwitch]) == null ? void 0 : _d.length) ?? 0} entries`);
        processEntries(hdoRaw, [hdoSwitch]);
      }
      this._log(`cache now has ${this._historyCache.size} entities`);
      this._historyWindowEnd = nowMs;
      this._sparkCache.clear();
      if (this._hasPrices() && graphIds.length > 0) {
        await this._fetchStatistics(graphIds, wattsMul, midnight.getTime(), nowMs);
      }
      const energyIds = this._hasPrices() ? this._energyEntityIds() : [];
      if (energyIds.length > 0) {
        await this._fetchEnergyStatistics(energyIds, midnight.getTime(), nowMs);
      }
      this.requestUpdate();
    } catch (err) {
      console.warn("[ep-card] history fetch failed:", err);
    } finally {
      this._historyFetching = false;
      if (this._refetchQueued) {
        this._refetchQueued = false;
        void this._fetchHistory();
      }
    }
  }
  /** Fáze 3.2 (ROADMAP.md): prefer `recorder/statistics_during_period` over
   *  raw history for the daily cost integration — pre-aggregated 5-minute
   *  buckets are far lighter on the recorder than pulling every raw state
   *  change for the whole day, and (unlike raw history) survive the
   *  recorder's purge schedule. Not every power entity has long-term
   *  statistics though — it requires `state_class` to be set on the sensor —
   *  so entities missing from the response are simply left out of
   *  `_statsCache`; `_calcDailyCost` falls back to `_historyCache` for those,
   *  entity by entity, so a partial result here never breaks cost display,
   *  only makes it marginally less light on the recorder. `wattsMul` is the
   *  same per-entity W-normalization map `_fetchHistory` already built from
   *  the entities' current `unit_of_measurement` — statistics report in the
   *  same unit as the entity's state, so it applies identically here. */
  async _fetchStatistics(ids, wattsMul, dayStartMs, nowMs) {
    if (!this._hass) return;
    const PERIOD_MS = 3e5;
    try {
      const raw = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(dayStartMs).toISOString(),
        end_time: new Date(nowMs).toISOString(),
        statistic_ids: ids,
        period: "5minute",
        types: ["mean"]
      });
      let withStats = 0;
      for (const id of ids) {
        const entries = raw == null ? void 0 : raw[id];
        if (!Array.isArray(entries) || entries.length === 0) {
          this._statsCache.delete(id);
          this._log(`stats: ${id} has no 5minute statistics (state_class missing, or too new) — falling back to raw history for it`);
          continue;
        }
        const mul = wattsMul.get(id) ?? 1;
        const buckets = entries.map((e2) => {
          const s2 = typeof e2.start === "number" ? e2.start < 1e12 ? e2.start * 1e3 : e2.start : new Date(e2.start).getTime();
          const mean = typeof e2.mean === "number" ? e2.mean * mul : NaN;
          return { start: s2, end: s2 + PERIOD_MS, mean };
        }).filter((b2) => !isNaN(b2.start) && !isNaN(b2.mean));
        if (buckets.length > 0) {
          this._statsCache.set(id, buckets);
          withStats++;
        } else {
          this._statsCache.delete(id);
        }
      }
      this._log(`stats: ${withStats}/${ids.length} entities have usable 5minute statistics`);
    } catch (err) {
      this._log("stats fetch failed — cost calc falls back to raw history for all entities:", err);
    }
  }
  /** Post-3.3 (ROADMAP.md): exact 'change' statistics for real energy (kWh)
   *  sensors — a direct measurement (HA computes it from the sensor's own
   *  cumulative counter, resets included), not the mean-W-times-duration
   *  approximation `_fetchStatistics` above produces for power sensors.
   *  Preferred wherever available; `_calcDailyCost`/`_calcCostBreakdown` fall
   *  back to the power-sensor path per entity when it isn't. Requesting
   *  `types: ['change']` for these ids in the *same* call as `_fetchStatistics`'s
   *  `types: ['mean']` isn't possible — the WS command's `types` applies to
   *  the whole request — hence a separate call here. */
  async _fetchEnergyStatistics(ids, dayStartMs, nowMs) {
    var _a2, _b;
    if (!this._hass) return;
    const PERIOD_MS = 3e5;
    try {
      const raw = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(dayStartMs).toISOString(),
        end_time: new Date(nowMs).toISOString(),
        statistic_ids: ids,
        period: "5minute",
        types: ["change"]
      });
      let withStats = 0;
      for (const id of ids) {
        const entries = raw == null ? void 0 : raw[id];
        if (!Array.isArray(entries) || entries.length === 0) {
          this._energyStatsCache.delete(id);
          this._log(`energy stats: ${id} has no 5minute 'change' statistics — its cost falls back to the configured power sensor(s), if any`);
          continue;
        }
        const unit = ((_b = (_a2 = this._hass.states[id]) == null ? void 0 : _a2.attributes) == null ? void 0 : _b["unit_of_measurement"]) ?? "kWh";
        const whMul = unit === "Wh" ? 1 : unit === "MWh" ? 1e6 : 1e3;
        const buckets = entries.map((e2) => {
          const s2 = typeof e2.start === "number" ? e2.start < 1e12 ? e2.start * 1e3 : e2.start : new Date(e2.start).getTime();
          const wh = typeof e2.change === "number" ? e2.change * whMul : NaN;
          return { start: s2, end: s2 + PERIOD_MS, wh };
        }).filter((b2) => !isNaN(b2.start) && !isNaN(b2.wh));
        if (buckets.length > 0) {
          this._energyStatsCache.set(id, buckets);
          withStats++;
        } else {
          this._energyStatsCache.delete(id);
        }
      }
      this._log(`energy stats: ${withStats}/${ids.length} energy entities have usable 5minute 'change' statistics`);
    } catch (err) {
      this._log("energy stats fetch failed — cost calc falls back to configured power sensor(s):", err);
    }
  }
  /** Fáze 3.3 (ROADMAP.md): the Náklady tab's "7 dní"/"Měsíc" periods need a
   *  wider window than the always-on today/5minute fetch — 31 days of hourly
   *  statistics for the whole-installation entities (main_meter phases) plus
   *  the matching hdo.switch history. Lazy: only triggered when the tab is
   *  actually opened, so sessions that never look at costs never pay for it.
   *  A fixed 31-day lookback (not "since the 1st") keeps "7 dní" a full
   *  rolling week even on the 1st/2nd of the month. */
  async _fetchRangeData() {
    var _a2, _b, _c, _d, _e, _f, _g;
    if (!this._hass || this._rangeFetching) return;
    const hdo = (_a2 = this._config) == null ? void 0 : _a2.hdo;
    const mm = (_b = this._config) == null ? void 0 : _b.main_meter;
    const ids = [mm == null ? void 0 : mm.power_l1, mm == null ? void 0 : mm.power_l2, mm == null ? void 0 : mm.power_l3].filter((id) => !!id);
    const energyId = mm == null ? void 0 : mm.energy_today;
    if (ids.length === 0 && !energyId) return;
    this._rangeFetching = true;
    const nowMs = Date.now();
    const startMs = nowMs - 31 * 864e5;
    const PERIOD_MS = 36e5;
    try {
      if (ids.length > 0) {
        const wattsMul = /* @__PURE__ */ new Map();
        for (const id of ids) {
          const unit = ((_d = (_c = this._hass.states[id]) == null ? void 0 : _c.attributes) == null ? void 0 : _d["unit_of_measurement"]) ?? "";
          wattsMul.set(id, unit === "kW" ? 1e3 : unit === "MW" ? 1e6 : 1);
        }
        const raw = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: new Date(startMs).toISOString(),
          end_time: new Date(nowMs).toISOString(),
          statistic_ids: ids,
          period: "hour",
          types: ["mean"]
        });
        let withStats = 0;
        for (const id of ids) {
          const entries = raw == null ? void 0 : raw[id];
          if (!Array.isArray(entries) || entries.length === 0) {
            this._rangeStatsCache.delete(id);
            continue;
          }
          const mul = wattsMul.get(id) ?? 1;
          const buckets = entries.map((e2) => {
            const s2 = typeof e2.start === "number" ? e2.start < 1e12 ? e2.start * 1e3 : e2.start : new Date(e2.start).getTime();
            const mean = typeof e2.mean === "number" ? e2.mean * mul : NaN;
            return { start: s2, end: s2 + PERIOD_MS, mean };
          }).filter((b2) => !isNaN(b2.start) && !isNaN(b2.mean));
          if (buckets.length > 0) {
            this._rangeStatsCache.set(id, buckets);
            withStats++;
          } else {
            this._rangeStatsCache.delete(id);
          }
        }
        this._log(`range stats: ${withStats}/${ids.length} power entities have usable hourly statistics`);
      }
      if (energyId) {
        const rawEnergy = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: new Date(startMs).toISOString(),
          end_time: new Date(nowMs).toISOString(),
          statistic_ids: [energyId],
          period: "hour",
          types: ["change"]
        });
        const entries = rawEnergy == null ? void 0 : rawEnergy[energyId];
        if (Array.isArray(entries) && entries.length > 0) {
          const unit = ((_f = (_e = this._hass.states[energyId]) == null ? void 0 : _e.attributes) == null ? void 0 : _f["unit_of_measurement"]) ?? "kWh";
          const whMul = unit === "Wh" ? 1 : unit === "MWh" ? 1e6 : 1e3;
          const buckets = entries.map((e2) => {
            const s2 = typeof e2.start === "number" ? e2.start < 1e12 ? e2.start * 1e3 : e2.start : new Date(e2.start).getTime();
            const wh = typeof e2.change === "number" ? e2.change * whMul : NaN;
            return { start: s2, end: s2 + PERIOD_MS, wh };
          }).filter((b2) => !isNaN(b2.start) && !isNaN(b2.wh));
          if (buckets.length > 0) this._rangeEnergyStatsCache.set(energyId, buckets);
          else this._rangeEnergyStatsCache.delete(energyId);
          this._log(`range energy stats: ${energyId} — ${buckets.length} hourly buckets`);
        } else {
          this._rangeEnergyStatsCache.delete(energyId);
          this._log(`range energy stats: ${energyId} has no hourly 'change' statistics — 7d/month falls back to power sensors, if configured`);
        }
      }
      if (hdo == null ? void 0 : hdo.switch) {
        const hdoRaw = await this._hass.callWS({
          type: "history/history_during_period",
          start_time: new Date(startMs).toISOString(),
          entity_ids: [hdo.switch],
          minimal_response: true,
          no_attributes: true,
          significant_changes_only: false
        });
        const entries = hdoRaw == null ? void 0 : hdoRaw[hdo.switch];
        this._rangeSwitchHistory = Array.isArray(entries) ? entries.map((e2) => {
          const stateStr = e2.s ?? e2.state ?? "";
          const tSec = e2.lc ?? e2.lu;
          const t2 = tSec !== void 0 ? tSec * 1e3 : e2.last_changed ? new Date(e2.last_changed).getTime() : NaN;
          return { t: t2, v: stateStr === "on" ? 1 : 0 };
        }).filter((p2) => !isNaN(p2.t)) : void 0;
      }
      this._rangeFetchedThrough = nowMs;
      this._log(`range fetch done — switch history ${((_g = this._rangeSwitchHistory) == null ? void 0 : _g.length) ?? 0} entries`);
      this.requestUpdate();
    } catch (err) {
      this._log('range stats fetch failed — 7d/month costs will show "no data":', err);
    } finally {
      this._rangeFetching = false;
    }
  }
  /** Precedence (Fáze 1.1, zafixováno — see utils.ts isNTAt): real HDO switch
   *  history is authoritative once it covers `t`; the tariff schedule is a
   *  fallback for times before the first history entry and for the future;
   *  the live switch state is the last resort when neither is available. */
  _isNTAt(t2) {
    var _a2;
    const hdo = this._config.hdo;
    if (!hdo) return false;
    const windows = (_a2 = this._scheduleWindows(0)) == null ? void 0 : _a2.windows;
    return isNTAt(
      t2,
      hdo.switch ? this._historyCache.get(hdo.switch) : void 0,
      windows,
      this._isOn(hdo.switch)
    );
  }
  /** Accumulate today's energy cost for one circuit/meter. Priority chain
   *  (post-3.3, ROADMAP.md): `energyId` — a configured real kWh sensor's
   *  exact `_energyStatsCache` 'change' buckets — is preferred whenever it
   *  has data; `powerIds` (Fáze 3.2/1.1: mean-stats then raw-history
   *  trapezoidal, per entity) is the fallback, used only when the energy
   *  sensor produced nothing, so a circuit with both configured never double
   *  counts. Both paths produce Wh and sum losslessly. */
  _calcDailyCost(energyId, ...powerIds) {
    var _a2, _b;
    const hdo = this._config.hdo;
    if (!hdo || !hdo.nt_price && !hdo.vt_price) return "";
    const midnight = /* @__PURE__ */ new Date();
    midnight.setHours(0, 0, 0, 0);
    const midnightMs = midnight.getTime();
    const ntP = parseFloat(hdo.nt_price) || 0;
    const vtP = parseFloat(hdo.vt_price) || 0;
    const windows = (_a2 = this._scheduleWindows(0)) == null ? void 0 : _a2.windows;
    const hdoHist = hdo.switch ? this._historyCache.get(hdo.switch) : void 0;
    const switchOn = this._isOn(hdo.switch);
    const ntFractionFn = (s2, e2) => ntFractionOfInterval(s2, e2, hdoHist, windows, switchOn);
    let ntWh = 0, vtWh = 0, hasData = false;
    if (energyId) {
      const buckets = this._energyStatsCache.get(energyId);
      if (buckets && buckets.length > 0) {
        const r2 = accumulateTariffWhFromEnergyBuckets([buckets], ntFractionFn);
        ntWh += r2.ntWh;
        vtWh += r2.vtWh;
        hasData = hasData || r2.hasData;
      }
    }
    if (!hasData) {
      for (const id of powerIds) {
        if (!id) continue;
        const stats = this._statsCache.get(id);
        if (stats && stats.length > 0) {
          const r2 = accumulateTariffWhFromStats([stats], ntFractionFn);
          ntWh += r2.ntWh;
          vtWh += r2.vtWh;
          hasData = hasData || r2.hasData;
        } else {
          const raw = (_b = this._historyCache.get(id)) == null ? void 0 : _b.filter((p2) => p2.t >= midnightMs);
          const r2 = accumulateTariffWh([raw], (t2) => this._isNTAt(t2));
          ntWh += r2.ntWh;
          vtWh += r2.vtWh;
          hasData = hasData || r2.hasData;
        }
      }
    }
    if (!hasData) return "";
    const cost = calcCost(ntWh, vtWh, ntP, vtP);
    if (cost < 5e-3) return "";
    const cur = hdo.currency ?? "Kč";
    return `${cost.toFixed(2)} ${cur}`;
  }
  /** Fáze 3.3 (ROADMAP.md): whole-installation NT/VT cost breakdown backing
   *  the Náklady tab — main_meter only (the house's real total, same entity
   *  the main-meter cost badge already uses), not a sum of individual
   *  circuits (would double count anything downstream of the meter).
   *  Post-3.3: `energyId` (`main_meter.energy_today`'s exact 'change'
   *  statistics) is preferred over `powerIds` (mean-based, Fáze 3.2) exactly
   *  like `_calcDailyCost`. 'today' reuses `_energyStatsCache`/`_statsCache`/
   *  `_historyCache` (5minute stats → raw history fallback, per entity);
   *  '7d'/'month' read the wider hourly range `_fetchRangeData` lazily
   *  populates (`_rangeEnergyStatsCache`/`_rangeStatsCache`) and have no
   *  further fallback — nothing missing from those just doesn't contribute
   *  (surfaced to the UI as "no data" only if nothing at all comes back).
   *  Past days pass `windows: undefined` to `ntFractionOfInterval`
   *  deliberately: a schedule describes upcoming NT windows, not history, so
   *  historical hours can only be judged from the real switch history (or,
   *  failing that, today's live switch state as the least-bad fallback for
   *  the rare gap history doesn't reach). */
  _calcCostBreakdown(period) {
    var _a2, _b, _c, _d;
    const hdo = this._config.hdo;
    if (!hdo || !hdo.nt_price && !hdo.vt_price) return void 0;
    const ntP = parseFloat(hdo.nt_price) || 0;
    const vtP = parseFloat(hdo.vt_price) || 0;
    const mm = this._config.main_meter;
    const energyId = mm == null ? void 0 : mm.energy_today;
    const powerIds = [mm == null ? void 0 : mm.power_l1, mm == null ? void 0 : mm.power_l2, mm == null ? void 0 : mm.power_l3].filter((id) => !!id);
    if (!energyId && powerIds.length === 0) return void 0;
    let ntWh = 0, vtWh = 0, hasData = false;
    if (period === "today") {
      const midnight = /* @__PURE__ */ new Date();
      midnight.setHours(0, 0, 0, 0);
      const midnightMs = midnight.getTime();
      const windows = (_a2 = this._scheduleWindows(0)) == null ? void 0 : _a2.windows;
      const hdoHist = hdo.switch ? this._historyCache.get(hdo.switch) : void 0;
      const switchOn = this._isOn(hdo.switch);
      const ntFractionFn = (s2, e2) => ntFractionOfInterval(s2, e2, hdoHist, windows, switchOn);
      if (energyId) {
        const buckets = this._energyStatsCache.get(energyId);
        if (buckets && buckets.length > 0) {
          const r2 = accumulateTariffWhFromEnergyBuckets([buckets], ntFractionFn);
          ntWh += r2.ntWh;
          vtWh += r2.vtWh;
          hasData = hasData || r2.hasData;
        }
      }
      if (!hasData) {
        for (const id of powerIds) {
          const stats = this._statsCache.get(id);
          if (stats && stats.length > 0) {
            const r2 = accumulateTariffWhFromStats([stats], ntFractionFn);
            ntWh += r2.ntWh;
            vtWh += r2.vtWh;
            hasData = hasData || r2.hasData;
          } else {
            const raw = (_b = this._historyCache.get(id)) == null ? void 0 : _b.filter((p2) => p2.t >= midnightMs);
            const r2 = accumulateTariffWh([raw], (t2) => this._isNTAt(t2));
            ntWh += r2.ntWh;
            vtWh += r2.vtWh;
            hasData = hasData || r2.hasData;
          }
        }
      }
    } else {
      const nowMs = Date.now();
      const sinceMs = period === "7d" ? nowMs - 7 * 864e5 : (() => {
        const d2 = /* @__PURE__ */ new Date();
        d2.setDate(1);
        d2.setHours(0, 0, 0, 0);
        return d2.getTime();
      })();
      const switchOn = this._isOn(hdo.switch);
      const ntFractionFn = (s2, e2) => ntFractionOfInterval(s2, e2, this._rangeSwitchHistory, void 0, switchOn);
      if (energyId) {
        const buckets = (_c = this._rangeEnergyStatsCache.get(energyId)) == null ? void 0 : _c.filter((b2) => b2.start >= sinceMs && b2.start < nowMs);
        if (buckets && buckets.length > 0) {
          const r2 = accumulateTariffWhFromEnergyBuckets([buckets], ntFractionFn);
          ntWh += r2.ntWh;
          vtWh += r2.vtWh;
          hasData = hasData || r2.hasData;
        }
      }
      if (!hasData) {
        for (const id of powerIds) {
          const stats = (_d = this._rangeStatsCache.get(id)) == null ? void 0 : _d.filter((b2) => b2.start >= sinceMs && b2.start < nowMs);
          if (stats && stats.length > 0) {
            const r2 = accumulateTariffWhFromStats([stats], ntFractionFn);
            ntWh += r2.ntWh;
            vtWh += r2.vtWh;
            hasData = hasData || r2.hasData;
          }
        }
      }
    }
    if (!hasData) return void 0;
    const ntCost = ntWh / 1e3 * ntP;
    const vtCost = vtWh / 1e3 * vtP;
    return { ntWh, vtWh, ntCost, vtCost, cost: ntCost + vtCost, kWh: (ntWh + vtWh) / 1e3 };
  }
  /** Cached SVG paths for one entity's history window, or undefined when there
   *  is nothing to draw. Split out of `_renderSparkline` so `view: panel` can
   *  reuse the very same cached path for the micro graph inside a module —
   *  the paths are in a 100x38 user-space, and `preserveAspectRatio="none"`
   *  rescales them to whatever box the caller has, so no second computation
   *  (or second cache) is needed. */
  _sparkPaths(entityId) {
    const data = this._historyCache.get(entityId);
    if (!data || data.length < 2) return void 0;
    const W = 100, H2 = 38, pad = 3;
    let cached = this._sparkCache.get(entityId);
    if (!cached || cached.data !== data || cached.windowEnd !== this._historyWindowEnd || cached.hours !== this._effectiveGraphHours()) {
      const hours = this._effectiveGraphHours();
      const windowEnd = this._historyWindowEnd || data[data.length - 1].t;
      const windowStart = windowEnd - hours * 36e5;
      const pts = [];
      let carry;
      for (const p2 of data) {
        if (p2.t < windowStart) carry = p2;
        else pts.push(p2);
      }
      if (carry) pts.unshift({ t: windowStart, v: carry.v });
      if (pts.length === 0) return void 0;
      pts.push({ t: windowEnd, v: pts[pts.length - 1].v });
      const tRange = windowEnd - windowStart || 1;
      let vMin = Infinity, vMax = -Infinity;
      for (const p2 of pts) {
        if (p2.v < vMin) vMin = p2.v;
        if (p2.v > vMax) vMax = p2.v;
      }
      const vRange = vMax - vMin || 0.01;
      const coords = pts.map((p2) => ({
        x: (p2.t - windowStart) / tRange * W,
        y: H2 - pad - (p2.v - vMin) / vRange * (H2 - pad * 2)
      }));
      let line = `M ${coords[0].x.toFixed(1)},${coords[0].y.toFixed(1)}`;
      for (let i2 = 1; i2 < coords.length; i2++) {
        const p0 = coords[i2 - 1], p1 = coords[i2];
        const cx = ((p0.x + p1.x) / 2).toFixed(1);
        line += ` C ${cx},${p0.y.toFixed(1)} ${cx},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
      }
      const area = `${line} L ${coords[coords.length - 1].x.toFixed(1)},${H2} L ${coords[0].x.toFixed(1)},${H2} Z`;
      const hoverPts = pts.map((p2, i2) => ({ x: coords[i2].x, y: coords[i2].y, t: p2.t, v: p2.v }));
      cached = { data, windowEnd: this._historyWindowEnd, hours, line, area, vMin, vMax, hoverPts };
      this._sparkCache.set(entityId, cached);
    }
    return cached;
  }
  _renderSparkline(entityId, noLabels = false) {
    if (!entityId) return A;
    const cached = this._sparkPaths(entityId);
    if (!cached) return A;
    const W = 100, H2 = 38, pad = 3;
    const color = this._config.sparkline_color ?? EP_SPARK_DEFAULT;
    const labelPos = this._config.sparkline_labels ?? "left";
    const showRef = this._config.sparkline_ref_line ?? false;
    const gid = `sg_${entityId.replace(/[^a-z0-9]/gi, "_")}`;
    const yMax = pad.toFixed(1);
    const yMin = (H2 - pad).toFixed(1);
    const hideLabels = noLabels || labelPos === "none";
    const refColor = this._config.sparkline_ref_color ?? "var(--ep-text-faint)";
    const lblEl = hideLabels ? A : b`
      <div class="spark-lbls spark-lbls-${labelPos}">
        <span class="spark-lbl-max">${this._fmtW(cached.vMax)}</span>
        <span class="spark-lbl-min">${this._fmtW(cached.vMin)}</span>
      </div>`;
    return b`
      <div class="sparkline-wrap">
        ${labelPos === "left" ? lblEl : A}
        <div class="spark-plot">
        <svg viewBox="0 0 ${W} ${H2}" preserveAspectRatio="none" class="sparkline"
          @pointermove=${(e2) => this._onSparkMove(e2, entityId)}
          @pointerleave=${(e2) => this._onSparkLeave(e2)}>
          <defs>
            <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.3"/>
              <stop offset="85%" stop-color="${color}" stop-opacity="0.05"/>
              <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="${cached.area}" fill="url(#${gid})"/>
          <path d="${cached.line}" fill="none" stroke="${color}" stroke-width="1.5"
            stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
          <line x1="0" y1="${yMax}" x2="${W}" y2="${yMax}"
            class="spark-ref${showRef ? "" : " spark-hidden"}" style="stroke:${refColor}"
            vector-effect="non-scaling-stroke"/>
          <line x1="0" y1="${yMin}" x2="${W}" y2="${yMin}"
            class="spark-ref${showRef ? "" : " spark-hidden"}" style="stroke:${refColor}"
            vector-effect="non-scaling-stroke"/>
          <line class="spark-hover-line" x1="0" y1="0" x2="0" y2="${H2}" visibility="hidden"
            vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="spark-hover-dot" style="background:${color}"></div>
        <div class="spark-tooltip"></div>
        </div>
        ${labelPos === "right" ? lblEl : A}
      </div>`;
  }
  // ── Render: HDO schedule ───────────────────────────────────────────────────
  /** Slots + totals for the day currently being shown, or null when there is
   *  no usable schedule. Extracted from `_renderHdoSchedule` so `view: panel`
   *  can draw the day timeline on its own at the top of the card without
   *  recomputing merge_midnight and the day-type resolution a second time. */
  _scheduleData() {
    var _a2;
    const hdo = this._config.hdo;
    if (!hdo) return null;
    const showing = this._showTomorrow;
    const dayOffset = showing ? 1 : 0;
    const resolved = this._scheduleWindows(dayOffset);
    if (!resolved) return null;
    const { windows, start: base, end: dayEnd } = resolved;
    const dt = showing ? this._tomorrowDayType() : this._dayType();
    let slots = buildFullDaySlotsFromWindows(windows, base, dayEnd, showing, Date.now(), (ms) => this._fmtTime(ms));
    let remaining = showing ? null : ntRemainingMinsFromWindows(windows, dayEnd, Date.now());
    let totalNT = windows.reduce((a2, w2) => a2 + (w2.end - w2.start) / 6e4, 0);
    if (!showing && hdo.merge_midnight && windows.length) {
      const last = windows[windows.length - 1];
      if (last.end === dayEnd) {
        const firstTomorrow = (_a2 = this._scheduleWindows(1)) == null ? void 0 : _a2.windows[0];
        if (firstTomorrow && firstTomorrow.start === dayEnd) {
          const extra = (firstTomorrow.end - firstTomorrow.start) / 6e4;
          slots = mergeMidnightNt(slots, dayEnd, extra, Date.now(), (ms) => this._fmtTime(ms));
          remaining = (remaining ?? 0) + extra;
          totalNT += extra;
        }
      }
    }
    return { slots, remaining, totalNT, dt, showing };
  }
  /** view: panel — the day's timeline on its own, directly under the tariff
   *  bar. In panel view the schedule block sits at the bottom of the card, but
   *  "when is it cheap again today" is a glance-level question that belongs
   *  next to the tariff; the block below therefore drops its own copy so the
   *  timeline appears exactly once. */
  _renderDayTimeline() {
    const data = this._scheduleData();
    if (!data) return A;
    const left = data.remaining !== null ? b`<span class="nt-remaining">${this._t("nt_left_today")} ${this._fmtMins(data.remaining)}</span>` : A;
    return b`
      <div class="day-timeline">
        ${this._renderTimeline(data.slots, !data.showing)}
        ${left !== A ? b`<div class="day-timeline-foot">${left}</div>` : A}
      </div>`;
  }
  _renderHdoSchedule() {
    const data = this._scheduleData();
    if (!data) return A;
    const { slots, remaining, totalNT, dt, showing } = data;
    const exp = this._scheduleExpanded;
    const currentSlot = slots.find((s2) => s2.isCurrent);
    const showCostsTab = this._hasPrices();
    const tab = showCostsTab ? this._scheduleTab : "schedule";
    return b`
      <div class="schedule-block">
        ${showCostsTab ? b`
          <div class="sblock-tabs">
            <div class="sblock-tab ${tab === "schedule" ? "active" : ""}" role="button" tabindex="0"
              @click=${() => {
      this._scheduleTab = "schedule";
    }}
              @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._scheduleTab = "schedule";
      }
    }}>
              ${this._t("schedule_tab")}
            </div>
            <div class="sblock-tab ${tab === "costs" ? "active" : ""}" role="button" tabindex="0"
              @click=${() => {
      this._scheduleTab = "costs";
      if (this._costsPeriod !== "today" && Date.now() - this._rangeFetchedThrough > 3e5) void this._fetchRangeData();
    }}
              @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._scheduleTab = "costs";
        if (this._costsPeriod !== "today" && Date.now() - this._rangeFetchedThrough > 3e5) void this._fetchRangeData();
      }
    }}>
              ${this._t("costs_tab")}
            </div>
          </div>
        ` : A}
        ${tab === "costs" ? this._renderCostsPanel() : b`
          <div class="schedule-title" role="button" tabindex="0"
            aria-expanded=${exp ? "true" : "false"}
            @click=${() => {
      this._scheduleExpanded = !exp;
    }}
            @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._scheduleExpanded = !exp;
      }
    }}>
            <span class="schedule-when">${showing ? this._t("tomorrow") : this._t("today")}</span>
            <span class="schedule-day">${this._t(dt)}</span>
            ${!exp && currentSlot ? b`
              <span class="stariff ${currentSlot.type}" style="margin-left:4px">${currentSlot.type.toUpperCase()}</span>
              <span class="nt-remaining-inline">${currentSlot.label}</span>
            ` : A}
            <div class="schedule-nav">
              ${exp && remaining !== null ? b`<span class="nt-remaining">${this._t("nt_left_today")} ${this._fmtMins(remaining)} · ${this._fmtMins(totalNT)} ${this._t("total")}</span>` : A}
              ${exp ? b`
                <button class="sday-btn" @click=${(e2) => {
      e2.stopPropagation();
      this._showTomorrow = !this._showTomorrow;
    }}>
                  ${showing ? this._t("today") : this._t("tomorrow")}
                </button>` : A}
              <ha-icon icon="${exp ? "mdi:chevron-up" : "mdi:chevron-down"}" class="schedule-chevron"></ha-icon>
            </div>
          </div>
          ${this._isPanelView() ? A : this._renderTimeline(slots, !showing)}
          ${exp ? b`
            <div class="schedule-rows">
              ${slots.map((sl) => b`
                <div class="srow ${sl.isPast ? "past" : sl.isCurrent ? "active" : "future"} ${sl.type}">
                  <span class="stariff ${sl.type}">${sl.type.toUpperCase()}</span>
                  <span class="srow-time">${sl.label}</span>
                  <div class="srow-track">
                    <div class="srow-fill ${sl.type}" style="width:${sl.pct.toFixed(1)}%"></div>
                  </div>
                  ${sl.isCurrent ? b`<span class="snow ${sl.type}">${this._t("now")}</span>` : b`<span class="sdur">${sl.durStr}</span>`}
                </div>
              `)}
            </div>
          ` : A}
        `}
      </div>
    `;
  }
  /** Fáze 3.3 (ROADMAP.md): the Náklady tab body — period pills, NT/VT
   *  stacked bar + legend, total, and (7 dní/Měsíc only) a secondary line
   *  (average per day / estimated month total). Mirrors the 3.1 mockup's
   *  variant C layout, restyled with the card's actual `--ep-*` tokens and
   *  existing `.nt`/`.vt` color classes instead of the mockup's hardcoded hex. */
  _renderCostsPanel() {
    const hdo = this._config.hdo;
    const cur = hdo.currency ?? "Kč";
    const period = this._costsPeriod;
    const breakdown = this._calcCostBreakdown(period);
    let secondary = A;
    if (breakdown && period === "month") {
      const now = /* @__PURE__ */ new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      const mtdDays = (now.getTime() - monthStart.getTime()) / 864e5;
      const est = estimateMonthCost(breakdown.cost, mtdDays, daysInMonth);
      secondary = b`<div class="cost-est">${this._t("cost_estimate_month")}: ~${est.toFixed(0)} ${cur}</div>`;
    } else if (breakdown && period === "7d") {
      const avgDay = breakdown.cost / 7;
      secondary = b`<div class="cost-est">${this._t("cost_avg_day", { price: `${avgDay.toFixed(2)} ${cur}` })}</div>`;
    }
    const totalWh = breakdown ? breakdown.ntWh + breakdown.vtWh : 0;
    const ntPct = totalWh > 0 ? breakdown.ntWh / totalWh * 100 : 0;
    const vtPct = 100 - ntPct;
    return b`
      <div class="cost-panel">
        <div class="cost-pills">
          <span class="cost-pill ${period === "today" ? "active" : ""}"
            @click=${() => {
      this._costsPeriod = "today";
    }}>${this._t("today")}</span>
          <span class="cost-pill ${period === "7d" ? "active" : ""}"
            @click=${() => {
      this._costsPeriod = "7d";
      if (Date.now() - this._rangeFetchedThrough > 3e5) void this._fetchRangeData();
    }}>${this._t("period_7d")}</span>
          <span class="cost-pill ${period === "month" ? "active" : ""}"
            @click=${() => {
      this._costsPeriod = "month";
      if (Date.now() - this._rangeFetchedThrough > 3e5) void this._fetchRangeData();
    }}>${this._t("period_month")}</span>
        </div>
        ${breakdown ? b`
          <div class="cost-stack">
            <div class="cost-seg nt" style="flex:${Math.max(ntPct, 1e-3)}"></div>
            <div class="cost-seg vt" style="flex:${Math.max(vtPct, 1e-3)}"></div>
          </div>
          <div class="cost-legend">
            <span class="cost-leg nt">NT ${(breakdown.ntWh / 1e3).toFixed(1)} kWh · ${breakdown.ntCost.toFixed(2)} ${cur}</span>
            <span class="cost-leg vt">VT ${(breakdown.vtWh / 1e3).toFixed(1)} kWh · ${breakdown.vtCost.toFixed(2)} ${cur}</span>
          </div>
          <div class="cost-total">${breakdown.cost.toFixed(2)} ${cur}</div>
          ${secondary}
        ` : b`<div class="cost-empty">${this._t("no_cost_data")}</div>`}
      </div>
    `;
  }
  // ── Render: HDO bar ────────────────────────────────────────────────────────
  /**
   * What the tariff indicator shows, resolved once — shared by the classic
   * HDO bar and the panel view's HDO receiver so the two can never disagree
   * about the state, the fallback or the mismatch note.
   */
  _hdoView() {
    const hdo = this._config.hdo;
    if (!(hdo == null ? void 0 : hdo.switch)) return void 0;
    const currency = hdo.currency ?? "Kč";
    if (!this._isAvail(hdo.switch)) {
      const wd = this._hdoWindowsToday();
      if (wd) {
        const now = Date.now();
        const isNT2 = wd.windows.some((w2) => now >= w2.start && now < w2.end);
        return {
          state: isNT2 ? "nt" : "vt",
          fromSchedule: true,
          price: isNT2 ? hdo.nt_price : hdo.vt_price,
          currency,
          countdown: "",
          slotPct: -1,
          note: ""
        };
      }
      return { state: "unk", fromSchedule: false, currency, countdown: "", slotPct: -1, note: "" };
    }
    const isNT = this._isOn(hdo.switch);
    const status = this._hdoStatus();
    const slotPct = status && status.slotEnd > status.slotStart ? Math.min(100, Math.max(0, (Date.now() - status.slotStart) / (status.slotEnd - status.slotStart) * 100)) : -1;
    return {
      state: isNT ? "nt" : "vt",
      fromSchedule: false,
      price: isNT ? hdo.nt_price : hdo.vt_price,
      currency,
      countdown: this._hdoCountdown(),
      slotPct,
      note: status && status.kind !== "ok" ? this._hdoMismatchNote(status) : ""
    };
  }
  _renderHdo() {
    const v2 = this._hdoView();
    if (!v2) return A;
    if (v2.state === "unk") {
      return b`
        <div class="hdo-bar unk">
          <div class="hdo-dot unk"></div>
          <div class="hdo-info">
            <div class="hdo-label">${this._t("hdo_unavailable")}</div>
          </div>
        </div>
      `;
    }
    const isNT = v2.state === "nt";
    return b`
      <div class="hdo-bar ${v2.state}">
        <div class="hdo-dot ${v2.state}"></div>
        <div class="hdo-info">
          <div class="hdo-label">${isNT ? this._t("nt_low") : this._t("vt_high")}${v2.fromSchedule ? b`
                <span class="hdo-src-badge">${this._t("from_schedule")}</span>
              ` : A}</div>
          ${v2.price ? b`<div class="hdo-sub">${this._fmtPrice(v2.price)} ${v2.currency}/kWh</div>` : A}
          ${v2.slotPct >= 0 ? b`
            <div class="hdo-prog"><div class="hdo-prog-fill" style="width:${v2.slotPct.toFixed(1)}%"></div></div>
          ` : A}
          ${v2.note ? b`<div class="hdo-mismatch">${v2.note}</div>` : A}
        </div>
        ${v2.countdown ? b`
          <div class="hdo-cd">
            <div class="hdo-cd-lbl">${this._t(isNT ? "nt_ends_in" : "nt_in")}</div>
            <div class="hdo-cd-val">${v2.countdown}</div>
          </div>
        ` : A}
      </div>
    `;
  }
  // ── Render: main meter ─────────────────────────────────────────────────────
  _renderMainMeter() {
    const m2 = this._config.main_meter;
    if (!m2) return A;
    const totalW = this._watts(m2.power_l1) + this._watts(m2.power_l2) + this._watts(m2.power_l3);
    const voltage = this._num(m2.voltage);
    const phases = [
      { label: "L1", power: m2.power_l1, current: m2.current_l1, voltage: m2.voltage_l1 },
      { label: "L2", power: m2.power_l2, current: m2.current_l2, voltage: m2.voltage_l2 },
      { label: "L3", power: m2.power_l3, current: m2.current_l3, voltage: m2.voltage_l3 }
    ];
    return b`
      <div class="ep-meter">
        <div class="meter-header">
          <div class="meter-icon">
            <ha-icon icon="mdi:transmission-tower"></ha-icon>
          </div>
          <div class="meter-title-wrap">
            <span class="meter-title">${this._t("main_meter")}</span>
            <span class="badge badge-info">3φ</span>
          </div>
          <div class="meter-total">
            <span class="metric-primary ${m2.energy_today || m2.power_l1 ? "clickable" : ""}"
              @click=${() => this._moreInfo(m2.power_l1 ?? m2.power_l2 ?? m2.power_l3 ?? m2.energy_today)}>
              ${(totalW / 1e3).toFixed(2)} kW
            </span>
            <span class="metric-small">
              ${this._metricRow([
      m2.energy_today ? b`${this._kwh(m2.energy_today).toFixed(1)} ${this._t("kwh_today")}` : null,
      (() => {
        const cr = this._calcDailyCost(m2.energy_today, m2.power_l1, m2.power_l2, m2.power_l3);
        return cr ? b`<span class="cost-rate">${cr}</span>` : null;
      })(),
      m2.voltage && voltage > 0 ? b`${voltage.toFixed(0)} V` : null,
      this._ageBadgePart(m2.power_l1 ?? m2.power_l2 ?? m2.power_l3 ?? m2.energy_today)
    ])}
            </span>
          </div>
        </div>
        ${this._config.sparkline_main_meter !== false ? this._renderSparkWindowSwitch() : A}
        <div class="phases-grid">
          ${phases.map((p2) => b`
            <div class="phase-cell">
              <div class="phase-label">${p2.label}</div>
              <div class="phase-power ${p2.power ? "clickable" : ""}"
                @click=${() => this._moreInfo(p2.power)}>
                ${(this._watts(p2.power) / 1e3).toFixed(2)} kW
              </div>
              <div class="phase-detail">
                ${this._num(p2.current).toFixed(1)} A
                ${p2.voltage ? b`<span class="metric-sep">·</span>${this._num(p2.voltage).toFixed(0)} V` : A}
              </div>
              ${this._config.sparkline_main_meter !== false ? this._renderSparkline(p2.power) : A}
            </div>
          `)}
        </div>
      </div>
    `;
  }
  // ── Render: circuit ────────────────────────────────────────────────────────
  _renderCircuit(c2) {
    var _a2;
    const isOn = this._isOn(c2.switch);
    const powerUnavail = !!c2.power && !this._isAvail(c2.power);
    const power = this._watts(c2.power);
    const current = this._num(c2.current);
    const energy = this._kwh(c2.energy);
    const maxA = c2.max_current ?? (c2.phases === 3 ? 63 : 16);
    const loadPct = Math.min(100, Math.max(0, current > 0 ? current / maxA * 100 : power / (maxA * 230) * 100));
    const barColor = this._loadColor(loadPct);
    const expanded = this._expanded.has(c2.id);
    const hasDevices = (((_a2 = c2.devices) == null ? void 0 : _a2.length) ?? 0) > 0;
    const costRate = power > 0 ? this._calcDailyCost(c2.energy, c2.power) : "";
    const ntHint = this._ntHint(power);
    return b`
      <div class="circuit-card ${c2.critical ? "critical" : ""} ${c2.switch && isOn ? "is-on" : ""}">

        <div class="circuit-header">
          <div class="status-dot ${isOn ? "on" : c2.switch ? "off" : "none"}"></div>
          <span class="circuit-name ${c2.power || c2.switch ? "clickable" : ""}" title="${c2.name}"
            @click=${() => this._moreInfo(c2.power ?? c2.switch)}>${c2.name}</span>
          ${c2.phases === 3 ? b`<span class="badge badge-phase">3φ</span>` : A}
          ${c2.critical ? b`<ha-icon icon="mdi:lock" class="lock-icon"></ha-icon>` : c2.switch ? b`<button
                    class="toggle ${isOn ? "on" : "off"}"
                    @click=${() => this._toggle(c2.switch, c2.name, c2.confirm_toggle)}
                    aria-label="${this._t(isOn ? "turn_off" : "turn_on")} ${c2.name}">
                  </button>` : A}
        </div>

        <div class="load-track">
          <div class="load-fill ${loadPct >= 95 ? "overload" : ""}"
            style="width:${loadPct.toFixed(1)}%;background:${barColor}"></div>
        </div>

        <div class="circuit-footer">
          <div class="metrics">
            <span class="metric-primary ${!isOn && power === 0 ? "inactive" : ""}">
              ${powerUnavail ? "—" : this._fmtW(power)}
            </span>
            <span class="metric-small">
              ${this._metricRow([
      c2.current ? b`${this._isAvail(c2.current) ? current.toFixed(1) : "—"} A` : null,
      c2.voltage ? b`${this._num(c2.voltage).toFixed(0)} V` : null,
      energy > 0 ? b`${energy.toFixed(2)} kWh` : null,
      costRate ? b`<span class="cost-rate">${costRate}</span>` : null,
      this._ageBadgePart(c2.power ?? c2.current ?? c2.switch)
    ])}
            </span>
          </div>
          ${hasDevices ? b`<button class="expand-btn" aria-expanded=${expanded ? "true" : "false"}
                @click=${() => this._toggleExpanded(c2.id)}>
                <ha-icon icon="${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
              </button>` : A}
        </div>

        ${ntHint ? b`
          <div class="nt-hint"><ha-icon icon="mdi:clock-fast"></ha-icon>${ntHint}</div>
        ` : A}

        ${expanded && hasDevices ? b`<div class="devices-list">${c2.devices.map((d2) => this._renderDevice(d2))}</div>` : A}
        ${this._config.sparkline_1phase ? b`
          <div class="circuit-spark-wrap">${this._renderSparkline(c2.power)}</div>
        ` : A}
      </div>
    `;
  }
  // ── Render: device ─────────────────────────────────────────────────────────
  _renderDevice(d2, panel) {
    var _a2;
    const rowOpts = (x2) => panel ? { panel: true, cut: panel.cut, room: panel.rooms ? this._roomLabel(x2) : void 0 } : {};
    if (d2.note) {
      return b`
        <div class="device-row note-row">
          <ha-icon icon="mdi:label-outline" class="note-icon"></ha-icon>
          <span class="device-name">${d2.name}</span>
        </div>
      `;
    }
    if ((((_a2 = d2.channels) == null ? void 0 : _a2.length) ?? 0) > 0) {
      const chTotalW = d2.channels.reduce((s2, ch) => s2 + this._watts(ch.power), 0);
      const chTotalA = d2.channels.reduce((s2, ch) => s2 + this._num(ch.current), 0);
      const measured = d2.channels.filter((ch) => ch.power);
      const sum = moduleReadout(chTotalW, "l", {
        switchOff: !!(panel == null ? void 0 : panel.cut),
        noData: measured.length > 0 && measured.every((ch) => !this._isAvail(ch.power))
      });
      const hasAmps = d2.channels.some((ch) => this._isAvail(ch.current));
      return b`
        <div class="device-group">
          <div class="device-group-label">
            <span>${d2.name}</span>
            ${measured.length ? b`<span class="ch-sum ${sum.tone}">${sum.text}${hasAmps ? b` · ${chTotalA.toFixed(1)} A` : A}</span>` : A}
          </div>
          ${d2.channels.map((ch) => this._renderDeviceRow(
        ch,
        true,
        rowOpts(ch)
      ))}
        </div>
      `;
    }
    return this._renderDeviceRow(d2, false, rowOpts(d2));
  }
  /**
   * One row for a device or a channel, in the same vocabulary as a module's
   * display (`moduleReadout`): "0 W" drawing nothing, "—" switched off, "?"
   * not responding. Until 5.8.1 an unplugged smart strip looked exactly like
   * one that was switched off — grey dot and a working toggle — and a measured
   * device at 0 W looked like one with no sensor at all.
   */
  _renderDeviceRow(d2, channel = false, opts = {}) {
    const isOn = this._isOn(d2.switch);
    const current = this._num(d2.current);
    const noData = this._anyUnavail([d2.switch, d2.power]);
    const ro = moduleReadout(this._watts(d2.power), "l", {
      // Behind a breaker that is off a smart plug has no power to answer
      // with — that is expected, not a fault.
      switchOff: this._state(d2.switch) === "off" || !!opts.cut && noData,
      noData
    });
    const nodata = ro.tone === "nodata";
    const text = d2.power || nodata ? ro.text : "";
    return b`
      <div class="device-row ${channel ? "channel" : ""} ${nodata ? "nodata" : ""}">
        <div class="status-dot sm ${nodata ? "nodata" : isOn ? "on" : d2.switch ? "off" : !opts.panel ? "none" : d2.power ? "on" : "doc"}"></div>
        <span class="device-name">${d2.name}${opts.room ? b`<small>${opts.room}</small>` : A}</span>
        <span class="device-metrics ${ro.tone}" title=${nodata ? this._t("not_responding") : A}>
          ${text}${current > 0 && !nodata ? b`${text ? " · " : ""}${current.toFixed(1)} A` : A}
        </span>
        ${this._isAvail(d2.switch) ? this._switchCtl(d2.switch, d2.name, true) : A}
      </div>
    `;
  }
  // ── Render: 3-phase circuit ───────────────────────────────────────────────
  _renderThreePhaseCircuit(c2) {
    var _a2;
    const isOn = this._isOn(c2.switch);
    const totalPower = c2.power ? this._watts(c2.power) : this._watts(c2.power_l1) + this._watts(c2.power_l2) + this._watts(c2.power_l3);
    const energy = this._kwh(c2.energy);
    const maxA = c2.max_current ?? 63;
    const phases = [
      { label: "L1", power: c2.power_l1, current: c2.current_l1, voltage: c2.voltage_l1 },
      { label: "L2", power: c2.power_l2, current: c2.current_l2, voltage: c2.voltage_l2 },
      { label: "L3", power: c2.power_l3, current: c2.current_l3, voltage: c2.voltage_l3 }
    ];
    const totalCurrent = c2.current ? this._num(c2.current) : Math.max(this._num(c2.current_l1), this._num(c2.current_l2), this._num(c2.current_l3));
    const loadPct = Math.min(100, Math.max(0, totalCurrent > 0 ? totalCurrent / maxA * 100 : totalPower / (maxA * Math.sqrt(3) * 400) * 100));
    const barColor = this._loadColor(loadPct);
    const expanded = this._expanded.has(c2.id);
    const hasDevices = (((_a2 = c2.devices) == null ? void 0 : _a2.length) ?? 0) > 0;
    const costRate = totalPower > 0 ? c2.power ? this._calcDailyCost(c2.energy, c2.power) : this._calcDailyCost(c2.energy, c2.power_l1, c2.power_l2, c2.power_l3) : "";
    const ntHint = this._ntHint(totalPower);
    return b`
      <div class="three-phase-card ${c2.critical ? "critical" : ""} ${c2.switch && isOn ? "is-on" : ""}">
        <div class="tp-header">
          <div class="tp-title-row">
            <div class="status-dot ${isOn ? "on" : c2.switch ? "off" : "none"}"></div>
            <span class="circuit-name ${c2.power || c2.switch ? "clickable" : ""}" title="${c2.name}"
              @click=${() => this._moreInfo(c2.power ?? c2.switch)}>${c2.name}</span>
            <span class="badge badge-phase">3φ</span>
            ${c2.critical ? b`<ha-icon icon="mdi:lock" class="lock-icon"></ha-icon>` : c2.switch ? b`<button class="toggle ${isOn ? "on" : "off"}"
                    @click=${() => this._toggle(c2.switch, c2.name, c2.confirm_toggle)}
                    aria-label="${this._t(isOn ? "turn_off" : "turn_on")} ${c2.name}">
                  </button>` : A}
          </div>
          <div class="tp-total">
            <span class="metric-primary">${(totalPower / 1e3).toFixed(2)} kW</span>
            <span class="metric-small">
              ${this._metricRow([
      energy > 0 ? b`${energy.toFixed(2)} kWh` : null,
      costRate ? b`<span class="cost-rate">${costRate}</span>` : null,
      this._ageBadgePart(c2.power ?? c2.power_l1 ?? c2.current_l1 ?? c2.switch)
    ])}
            </span>
          </div>
        </div>

        <div class="load-track">
          <div class="load-fill ${loadPct >= 95 ? "overload" : ""}"
            style="width:${loadPct.toFixed(1)}%;background:${barColor}"></div>
        </div>

        ${ntHint ? b`
          <div class="nt-hint"><ha-icon icon="mdi:clock-fast"></ha-icon>${ntHint}</div>
        ` : A}

        <div class="phases-grid">
          ${phases.map((p2) => b`
            <div class="phase-cell">
              <div class="phase-label">${p2.label}</div>
              <div class="phase-power ${p2.power ? "clickable" : ""}"
                @click=${() => this._moreInfo(p2.power)}>
                ${(this._watts(p2.power) / 1e3).toFixed(2)} kW
              </div>
              <div class="phase-detail">
                ${this._num(p2.current).toFixed(1)} A
                ${p2.voltage ? b`<span class="metric-sep">·</span>${this._num(p2.voltage).toFixed(0)} V` : A}
              </div>
              ${this._config.sparkline_3phase !== false ? this._renderSparkline(p2.power) : A}
            </div>
          `)}
        </div>

        ${hasDevices ? b`
          <div class="tp-footer">
            <button class="expand-btn" aria-expanded=${expanded ? "true" : "false"}
              @click=${() => this._toggleExpanded(c2.id)}>
              <ha-icon icon="${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon>
              <span>${expanded ? this._t("hide") : this._t("devices")}</span>
            </button>
          </div>
        ` : A}

        ${expanded && hasDevices ? b`<div class="tp-devices-grid">${c2.devices.map((d2) => b`<div class="tp-device-col">${this._renderDevice(d2)}</div>`)}</div>` : A}
      </div>
    `;
  }
  // ── view: panel — DIN rail (ROADMAP 5.4) ───────────────────────────────────
  _isPanelView() {
    var _a2;
    return ((_a2 = this._config) == null ? void 0 : _a2.view) === "panel";
  }
  /** Panel options with defaults resolved once, so render code can read them
   *  without repeating `?? fallback` at every use. */
  _panelCfg() {
    const p2 = this._config.panel ?? {};
    return {
      railSize: p2.rail_size ?? 12,
      mainBreaker: p2.main_breaker ?? 25,
      moduleSpark: p2.module_spark !== false,
      showMain: p2.show_main !== false
    };
  }
  /**
   * Every module on the rail, already in board order.
   *
   * The main breaker is synthesised from `main_meter` rather than coming from
   * `circuits` — it is the one module a user never configures as a circuit but
   * always has in the physical board, and it is what the rail hangs off.
   */
  _panelModules() {
    var _a2;
    const cfg = this._panelCfg();
    const mods = [];
    const mm = this._config.main_meter;
    if (cfg.showMain && mm) {
      const w2 = this._watts(mm.power_l1) + this._watts(mm.power_l2) + this._watts(mm.power_l3);
      const maxPhaseA = Math.max(
        this._num(mm.current_l1),
        this._num(mm.current_l2),
        this._num(mm.current_l3)
      );
      const mainSpark = this._dominantPhase(
        [mm.power_l1, mm.power_l2, mm.power_l3],
        [mm.current_l1, mm.current_l2, mm.current_l3]
      );
      mods.push({
        id: EP_MAIN_ID,
        width: 3,
        position: "HL",
        name: this._t("main_breaker"),
        phaseCls: "l3f",
        watts: w2,
        amps: maxPhaseA,
        maxA: cfg.mainBreaker,
        pct: loadPercent(maxPhaseA, w2 / 3, cfg.mainBreaker, this._mainVoltage()),
        isOn: true,
        hasSwitch: false,
        switchOff: false,
        noData: this._anyUnavail([mm.power_l1, mm.power_l2, mm.power_l3]),
        critical: true,
        kind: "breaker",
        ...((_a2 = this._config.panel) == null ? void 0 : _a2.main_breaker) ? { ratingA: this._config.panel.main_breaker } : {},
        sparkId: mainSpark.id
      });
    }
    const circuits = (this._config.circuits ?? []).slice().sort((a2, b2) => comparePosition(a2.position, b2.position));
    for (const c2 of circuits) {
      const three = c2.phases === 3;
      const watts = three ? c2.power ? this._watts(c2.power) : this._watts(c2.power_l1) + this._watts(c2.power_l2) + this._watts(c2.power_l3) : this._watts(c2.power);
      const amps = three ? c2.current ? this._num(c2.current) : Math.max(this._num(c2.current_l1), this._num(c2.current_l2), this._num(c2.current_l3)) : this._num(c2.current);
      const maxA = c2.max_current ?? (three ? 63 : 16);
      const volts = this._num(c2.voltage) || this._num(c2.voltage_l1) || 230;
      mods.push({
        id: c2.id,
        width: three ? 3 : 1,
        position: c2.position ?? "",
        name: c2.name,
        phaseCls: three ? "l3f" : c2.phase ? c2.phase.toLowerCase() : "none",
        watts,
        amps,
        maxA,
        pct: loadPercent(amps, three ? watts / 3 : watts, maxA, volts),
        isOn: this._isOn(c2.switch),
        hasSwitch: !!c2.switch,
        switchOff: !!c2.switch && this._state(c2.switch) === "off",
        noData: this._anyUnavail([
          c2.switch,
          ...three && !c2.power ? [c2.power_l1, c2.power_l2, c2.power_l3] : [c2.power]
        ]),
        critical: !!c2.critical,
        kind: c2.module === "meter" ? "meter" : "breaker",
        ...c2.max_current ? { ratingA: c2.max_current } : {},
        ...three && (c2.power_l1 || c2.power_l2 || c2.power_l3) ? { phaseW: [this._watts(c2.power_l1), this._watts(c2.power_l2), this._watts(c2.power_l3)] } : {},
        ...three && !c2.power ? (() => {
          return {
            sparkId: this._dominantPhase(
              [c2.power_l1, c2.power_l2, c2.power_l3],
              [c2.current_l1, c2.current_l2, c2.current_l3]
            ).id
          };
        })() : { sparkId: c2.power },
        circuit: c2
      });
    }
    return mods;
  }
  /**
   * Which phase entity to plot for a 3-phase module that has no single total
   * power sensor.
   *
   * Summing three separate history series would mean resampling three
   * differently-timed caches, and picking L1 blindly would draw a flat line
   * next to a 2.5 kW headline. The breaker trips on its worst phase, so that
   * is the phase worth plotting — labelled, so it is never mistaken for the
   * total.
   */
  _dominantPhase(powers, currents) {
    let best = -1, bestVal = -1;
    for (let i2 = 0; i2 < 3; i2++) {
      if (!powers[i2]) continue;
      const v2 = this._num(currents[i2]) || this._watts(powers[i2]);
      if (v2 > bestVal) {
        bestVal = v2;
        best = i2;
      }
    }
    if (best < 0) return {};
    return { id: powers[best], label: `L${best + 1}` };
  }
  /**
   * Join the small metric parts with dot separators, skipping the ones that
   * aren't configured.
   *
   * Each part used to carry its own leading separator, which was fine as long
   * as the first one (current) was always present — on a circuit configured
   * with only an energy sensor the row opened with a stray "·". Deciding the
   * separator from the position in the surviving list instead of from the
   * field makes sparse configs render cleanly.
   */
  _metricRow(parts) {
    const kept = parts.filter((x2) => x2 !== null && x2 !== void 0 && x2 !== "");
    return b`${kept.map((part, i2) => b`${i2 > 0 ? b`<span class="metric-sep">·</span>` : A}${part}`)}`;
  }
  /** `_ageBadge` for use inside `_metricRow` — turns lit's `nothing` into null
   *  so the row's filter drops it along with the other absent parts. */
  _ageBadgePart(entityId) {
    const b2 = this._ageBadge(entityId);
    return b2 === A ? null : b2;
  }
  _mainVoltage() {
    const mm = this._config.main_meter;
    if (!mm) return 230;
    return this._num(mm.voltage_l1) || this._num(mm.voltage) || 230;
  }
  /**
   * One module, drawn (ROADMAP 5.6 — variant B, "technical illustration").
   *
   * The body is SVG in pixel coordinates of the actual position width, so
   * lever slots and corners never stretch; colours come from CSS classes
   * because `var()` does not resolve in SVG presentation attributes. Text is
   * an HTML overlay at fixed offsets — it stays sharp, can wrap and clamp,
   * and uses the card's type scale. Nested fragments use lit's `svg` tag;
   * an `html` fragment inside `<svg>` would land in the HTML namespace and
   * silently draw nothing.
   */
  _renderPanelModule(m2, posW, lod) {
    var _a2, _b;
    const cfg = this._panelCfg();
    const n3 = m2.width;
    const W = n3 * posW + (n3 - 1) * RAIL_GAP;
    const poles = Array.from({ length: n3 }, (_2, i2) => i2 * (posW + RAIL_GAP) + posW / 2);
    const phases = n3 === 3 ? ["l1", "l2", "l3"] : [m2.phaseCls === "l3f" ? "none" : m2.phaseCls];
    const picked = this._panelPick.includes(m2.id);
    const off = m2.hasSwitch && !m2.isOn;
    const meter = m2.kind === "meter";
    const found = this._searching() ? this._moduleFound(m2) ? "hit" : "miss" : "";
    let ctrl;
    let dy = 0;
    if (meter) {
      ctrl = w`
        <rect x="4" y=${MOD.slotY + 1} width=${W - 8} height=${MOD.slotH - 2} rx="2" class="xm-lcd"/>
        <circle cx=${W - 8} cy="7.5" r="2" class="xm-led"/>`;
    } else {
      const slotW = Math.round(Math.min(16, Math.max(10, posW * 0.36)));
      const lw = slotW - 4;
      const ly = MOD.slotY + 2;
      dy = MOD.slotH - 4 - MOD.leverH;
      const slots = poles.map((cx) => w`
        <rect x=${cx - slotW / 2} y=${MOD.slotY} width=${slotW} height=${MOD.slotH} rx="3" class="xm-slot"/>
        ${lod === "l" ? w`
          <text class="xm-print" x=${cx - slotW / 2 - 7} y=${MOD.slotY + 9}>I</text>
          <text class="xm-print" x=${cx - slotW / 2 - 8} y=${MOD.slotY + MOD.slotH - 3}>O</text>` : A}`);
      const levers = poles.map((cx) => w`
        <rect x=${cx - lw / 2} y=${ly} width=${lw} height=${MOD.leverH} rx="2" class="xm-lever"/>
        <rect x=${cx - lw / 2 + 2} y=${ly + MOD.leverH - 8} width=${lw - 4} height="1.2" class="xm-grip"/>
        <rect x=${cx - lw / 2 + 2} y=${ly + MOD.leverH - 5} width=${lw - 4} height="1.2" class="xm-grip"/>`);
      const tie = n3 === 3 ? w`<rect x=${poles[0]} y=${ly + MOD.leverH / 2 - 1.5} width=${poles[2] - poles[0]} height="3" rx="1.5" class="xm-tie"/>` : A;
      ctrl = w`${slots}<g class="xm-lv">${levers}${tie}</g>`;
    }
    const dw = W - 6;
    const fh = meter || off || m2.noData ? 0 : (MOD.dispH - 2) * m2.pct / 100;
    const spark = cfg.moduleSpark && m2.sparkId ? this._sparkPaths(m2.sparkId) : void 0;
    const disp = w`
      <rect x="3" y=${MOD.dispY} width=${dw} height=${MOD.dispH} rx="2" class="xm-disp"/>
      ${fh > 0 ? w`<rect x="4" y=${MOD.dispY + MOD.dispH - 1 - fh} width=${dw - 2} height=${fh} rx="1" class="xm-fill"/>` : A}
      ${fh > 1 && fh < MOD.dispH - 16 ? w`<rect x="4" y=${MOD.dispY + MOD.dispH - 1 - fh} width=${dw - 2} height="1.5" class="xm-fill-top"/>` : A}
      ${spark ? w`
        <svg x="4" y=${MOD.dispY + MOD.dispH - 14} width=${dw - 2} height="13" viewBox="0 0 100 38" preserveAspectRatio="none">
          <path d=${spark.line} class="xm-spark" vector-effect="non-scaling-stroke"/>
        </svg>` : A}`;
    const strips = phases.map((ph, i2) => w`
      <rect x=${i2 * (posW + RAIL_GAP) + 1} y=${MOD.H - 4} width=${posW - 2} height="3" rx="1" class="xm-ph ${ph}"/>`);
    const amps = m2.amps > 0 ? m2.amps : 0;
    const ampsTxt = m2.ratingA ? `${amps.toFixed(1)} / ${m2.ratingA} A` : `${amps.toFixed(1)} A`;
    const rate = meter ? "kWh" : m2.ratingA ? `${m2.ratingA} A` : "";
    const ro = moduleReadout(m2.watts, lod, { switchOff: m2.switchOff, noData: m2.noData });
    const value = meter ? b`
          <div class="xt xt-lcd ${ro.tone}">
            <div class="big">${ro.tone === "value" ? this._fmtW(m2.watts) : ro.text}</div>
            ${m2.phaseW ? b`<div class="sm">${m2.phaseW.map((w2, i2) => b`<span class="lbl">L${i2 + 1} </span>${(w2 / 1e3).toFixed(2)} `)}</div>` : A}
          </div>
          ${amps > 0 ? b`<div class="xt xt-w2">${amps.toFixed(1)} A</div>` : A}` : b`<div class="xt xt-w ${ro.tone}">${ro.text}${n3 === 3 && lod !== "s" && ro.tone !== "nodata" ? b` <span class="a3">· ${ampsTxt}</span>` : A}</div>`;
    return b`
      <div class="xm ${off ? "off" : "on"} ${picked ? "pick" : ""} ${found} ${m2.noData ? "nodata" : ""} lod-${lod}"
        data-id=${m2.id}
        role="button" tabindex="0"
        aria-pressed=${picked ? "true" : "false"}
        aria-label="${m2.position ? m2.position + " " : ""}${m2.name}"
        style="width:${W}px;--ep-fillc:${this._loadColor(m2.pct)};--xm-dy:${dy}px"
        @click=${() => this._panelTogglePick(m2.id)}
        @keydown=${(e2) => {
      if (e2.key === "Enter" || e2.key === " ") {
        e2.preventDefault();
        this._panelTogglePick(m2.id);
      }
    }}>
        <svg class="xm-svg" width=${W} height=${MOD.H} viewBox="0 0 ${W} ${MOD.H}" aria-hidden="true">
          <rect x="0.5" y="0.5" width=${W - 1} height=${MOD.H - 1} rx="3" class="xm-body"/>
          <rect x="1" y="1" width=${W - 2} height="13" rx="2" class="xm-shoulder"/>
          ${ctrl}
          ${disp}
          <rect x="3" y=${MOD.labY} width=${W - 6} height=${MOD.labH} rx="1.5" class="xm-label"/>
          ${strips}
        </svg>
        <span class="xt xt-pos">${m2.position}</span>
        <span class="xt xt-rate ${meter ? "meter" : ""} ${((_a2 = m2.circuit) == null ? void 0 : _a2.critical) ? "crit" : ""}">${((_b = m2.circuit) == null ? void 0 : _b.critical) ? b`<ha-icon icon="mdi:lock" class="xm-lock"></ha-icon>` : A}${rate ? b`<span class="r">${rate}</span>` : A}</span>
        ${value}
        <div class="xt xt-nm"><span>${this._breakable(m2.name)}</span></div>
        ${lod !== "s" ? phases.map((ph, i2) => ph === "none" ? A : b`<span class="xt xt-ph ${ph}" style="left:${poles[i2]}px">${ph.toUpperCase()}</span>`) : A}
      </div>`;
  }
  /** A tap on a module only ever selects — it never switches the breaker. */
  _panelTogglePick(id) {
    const has = this._panelPick.includes(id);
    let next;
    if (this._panelCompare) {
      next = has ? this._panelPick.filter((x2) => x2 !== id) : [...this._panelPick, id];
    } else {
      next = has && this._panelPick.length === 1 ? [] : [id];
    }
    this._panelPick = next;
    this._cancelPendingSwitch();
    if (!has) void this.updateComplete.then(() => this._revealModule(id));
  }
  _setPanelCompare(on) {
    this._panelCompare = on;
    if (!on && this._panelPick.length > 1) this._panelPick = this._panelPick.slice(-1);
  }
  // ── in-card switch confirmation (view: panel) ──
  _askSwitch(entityId) {
    this._pendingSwitch = entityId;
    clearTimeout(this._pendingTimer);
    this._pendingTimer = window.setTimeout(() => {
      this._pendingSwitch = null;
    }, 6e3);
    void this.updateComplete.then(() => {
      var _a2;
      return (_a2 = this.renderRoot.querySelector(".sw-no")) == null ? void 0 : _a2.focus();
    });
  }
  _cancelPendingSwitch() {
    clearTimeout(this._pendingTimer);
    this._pendingSwitch = null;
  }
  /**
   * On/off control. In panel view every switch — breaker, device, channel —
   * asks first: the toggle turns into "Cancel · Turn off" in place, so a stray
   * tap cannot cut a circuit. Classic view keeps its behaviour (one tap,
   * `window.confirm` only with `confirm_toggle`).
   */
  _switchCtl(entityId, name, small = false, legacyConfirm = false) {
    const isOn = this._isOn(entityId);
    const label = `${this._t(isOn ? "turn_off" : "turn_on")} ${name}`;
    const panel = this._isPanelView();
    if (panel && this._pendingSwitch === entityId) {
      return b`<span class="sw-ask ${small ? "sm" : ""}" role="group" aria-label=${label}
          @keydown=${(e2) => {
        if (e2.key === "Escape") this._cancelPendingSwitch();
      }}>
        <button class="sw-no" @click=${() => this._cancelPendingSwitch()}>${this._t("cancel")}</button>
        <button class="sw-yes" @click=${() => {
        this._cancelPendingSwitch();
        this._toggle(entityId, name);
      }}>
          ${this._t(isOn ? "turn_off" : "turn_on")}
        </button>
      </span>`;
    }
    return b`<button class="toggle ${small ? "sm" : ""} ${isOn ? "on" : "off"}"
        aria-label=${label}
        @click=${() => panel ? this._askSwitch(entityId) : this._toggle(entityId, name, legacyConfirm)}>
      </button>`;
  }
  /** Scroll a rail cutout so the module is fully in view. On a narrow card
   *  the detail could open for a module that sat outside the visible part of
   *  the rail — the user saw the graph but not what it belonged to. Scrolls
   *  only the cutout, never the page. */
  _revealModule(id) {
    var _a2;
    const mod = Array.from(this.renderRoot.querySelectorAll(".xm")).find((el) => el.dataset.id === id);
    const cut = mod == null ? void 0 : mod.closest(".cutout");
    if (!mod || !cut || cut.scrollWidth <= cut.clientWidth) return;
    const m2 = mod.getBoundingClientRect();
    const c2 = cut.getBoundingClientRect();
    const pad = 28;
    let dx = 0;
    if (m2.left < c2.left + pad) dx = m2.left - c2.left - pad;
    else if (m2.right > c2.right - pad) dx = m2.right - c2.right + pad;
    if (!dx) return;
    const reduce = (_a2 = window.matchMedia) == null ? void 0 : _a2.call(window, "(prefers-reduced-motion: reduce)").matches;
    cut.scrollBy({ left: dx, behavior: reduce ? "auto" : "smooth" });
  }
  /** Fade the cutout edge on the side where the rail continues. Direct class
   *  toggles, no re-render — this runs on every scroll event. */
  _syncCutFades(cut) {
    const max = cut.scrollWidth - cut.clientWidth;
    cut.classList.toggle("fade-l", max > 1 && cut.scrollLeft > 1);
    cut.classList.toggle("fade-r", max > 1 && cut.scrollLeft < max - 1);
  }
  /**
   * The board under its cover: one cutout per rail row, modules in the
   * cutout, unused positions closed with blanks — a real board is never
   * shown with holes, and a blank keeps every module the same width.
   */
  _renderBoard(mods) {
    const cfg = this._panelCfg();
    const widest = Math.max(1, ...mods.map((m2) => m2.width));
    const rowSize = wrappedRailSize(this._boardInner, cfg.railSize, widest);
    const rails = buildRails(mods, cfg.railSize).flatMap((r2) => buildRails(r2, rowSize));
    const posW = positionWidth(this._boardInner, rowSize);
    const lod = moduleLod(posW);
    return b`
      <div class="board">
        <span class="scr tl"></span><span class="scr tr"></span>
        <span class="scr bl"></span><span class="scr br"></span>
        ${rails.map((r2) => {
      const used = r2.reduce((a2, m2) => a2 + m2.width, 0);
      const gap = Math.max(0, rowSize - used);
      return b`
            <div class="cutout" @scroll=${(e2) => this._syncCutFades(e2.currentTarget)}>
              <div class="cut-row">
                ${r2.map((m2) => this._renderPanelModule(m2, posW, lod))}
                ${Array.from({ length: gap }, () => b`<div class="xm-blank" style="width:${posW}px"></div>`)}
              </div>
            </div>`;
    })}
      </div>`;
  }
  /**
   * The meter cabinet above the board: the electricity meter carries the
   * totals and the active tariff register (T1/T2), the HDO receiver carries
   * the tariff state, price, countdown and the schedule-mismatch note. It
   * replaces both the tariff bar and the rail header of v5.5–5.6 — the
   * tariff now sits on the devices that physically decide it.
   */
  _renderMeterRow(mods) {
    var _a2;
    const mm = this._config.main_meter;
    const hv = this._hdoView();
    const rating = (_a2 = this._config.panel) == null ? void 0 : _a2.main_breaker;
    const totalW = mm ? this._watts(mm.power_l1) + this._watts(mm.power_l2) + this._watts(mm.power_l3) : mods.reduce((a2, m2) => a2 + (m2.id === EP_MAIN_ID ? 0 : m2.watts), 0);
    const costRate = mm ? this._calcDailyCost(mm.energy_today, mm.power_l1, mm.power_l2, mm.power_l3) : "";
    const circuits = this._config.circuits ?? [];
    const kwhToday = (mm == null ? void 0 : mm.energy_today) ? this._kwh(mm.energy_today) : !mm && circuits.length && circuits.every((c2) => c2.energy) ? circuits.reduce((a2, c2) => a2 + this._kwh(c2.energy), 0) : null;
    const tariff = hv && hv.state !== "unk" ? hv.state : void 0;
    const sub = this._metricRow([
      kwhToday !== null ? `${kwhToday.toFixed(1)} ${this._t("kwh_today")}` : null,
      costRate ? b`<span class="cost-rate">${costRate}</span>` : null
    ]);
    const phases = mm ? [1, 2, 3].map((i2) => {
      const k2 = i2;
      const w2 = this._watts(mm[`power_l${k2}`]);
      const cur = mm[`current_l${k2}`];
      return { w: w2, a: cur ? this._num(cur) : w2 / (this._num(mm[`voltage_l${k2}`]) || 230) };
    }) : sumCircuitPhases(circuits, (id) => this._num(id));
    const prints = [
      mm ? null : this._t("em_sum_circuits"),
      rating && phases ? this._t("main_breaker_print", { a: String(rating) }) : null
    ].filter(Boolean).join(" · ");
    return b`
      <div class="em-row">
        <div class="em">
          <div class="em-top">
            <span class="em-print">${this._t("em_meter")}</span>
            ${prints ? b`<span class="em-print r">${prints}</span>` : A}
          </div>
          <div class="em-lcd">
            <div class="lcd-head">
              <div class="em-big">${this._fmtW(totalW)}</div>
              ${tariff ? b`
                <div class="lcd-reg" aria-label="${tariff === "nt" ? "T2 · NT" : "T1 · VT"}">
                  <span class=${tariff === "vt" ? "on" : ""}>T1</span>
                  <span class=${tariff === "nt" ? "on" : ""}>T2</span>
                </div>` : A}
            </div>
            ${kwhToday !== null || costRate ? b`<div class="em-sub">${sub}</div>` : A}
          </div>
          ${phases ? this._renderPhaseBars(phases, rating, !mm) : A}
        </div>
        ${hv ? this._renderHdoReceiver(hv) : A}
      </div>`;
  }
  /** L1/L2/L3 as power · current, each with a bar against the main breaker
   *  rating. No rating configured → values only, no bars (nothing to scale
   *  against). Bars keep the phase colour; a phase at ≥ 80 % turns its
   *  number amber — amber is the warning colour, the bar is identity. */
  _renderPhaseBars(ph, rating, estimate) {
    const pre = estimate ? "≈ " : "";
    return b`
      <div class="ph ${estimate ? "est" : ""}">
        ${ph.map((p2, i2) => {
      const pct = rating ? p2.a / rating * 100 : 0;
      const band = loadBand(pct);
      return b`
            <div class="ph-c">
              <b class="l${i2 + 1}">L${i2 + 1}</b>
              ${rating ? b`<div class="trk l${i2 + 1}"><i style="width:${Math.min(100, pct).toFixed(1)}%"></i></div>` : b`<span class="ph-gap"></span>`}
              <span class="v ${band === "high" || band === "over" ? "hot" : ""}"><span class="kw">${pre}${this._fmtW(p2.w)}</span> · ${p2.a.toFixed(1)} A</span>
            </div>`;
    })}
      </div>`;
  }
  _renderHdoReceiver(v2) {
    const data = this._scheduleData();
    const left = data && data.remaining !== null ? `${this._t("nt_left_today")} ${this._fmtMins(data.remaining)}` : "";
    return b`
      <div class="rx ${v2.state}">
        <div class="em-top">
          <span class="em-print">${this._t("hdo_receiver")}</span>
          ${v2.fromSchedule ? b`<span class="rx-badge">${this._t("from_schedule")}</span>` : A}
        </div>
        <div class="rx-main">
          <div class="rx-state"><span class="rx-led"></span>${v2.state === "unk" ? this._t("hdo_unavailable") : v2.state.toUpperCase()}</div>
          ${v2.countdown ? b`
            <div class="rx-cd">
              <div class="rx-cd-lbl">${this._t(v2.state === "nt" ? "nt_ends_in" : "nt_in")}</div>
              <div class="rx-cd-val">${v2.countdown}</div>
            </div>` : A}
        </div>
        ${v2.state !== "unk" || left ? b`
          <div class="rx-subrow">
            ${v2.state !== "unk" ? b`<div class="rx-sub">${this._metricRow([
      v2.price ? `${this._fmtPrice(v2.price)} ${v2.currency}/kWh` : null,
      v2.fromSchedule ? null : this._t(v2.state === "nt" ? "relay_closed" : "relay_open")
    ])}</div>` : A}
            ${left ? b`<div class="rx-left">${left}</div>` : A}
          </div>` : A}
        ${v2.note ? b`<div class="rx-note">${v2.note}</div>` : A}
        ${data ? b`
          <div class="rx-tl">
            ${this._renderTimeline(data.slots, !data.showing)}
            <div class="rx-ticks" aria-hidden="true">
              ${[0, 6, 12, 18, 24].map((h2) => b`<span style="left:${h2 / 24 * 100}%">${h2}</span>`)}
            </div>
          </div>` : A}
      </div>`;
  }
  // ── panel detail ───────────────────────────────────────────────────────────
  _renderPanelTools() {
    const n3 = this._panelPick.length;
    return b`
      <div class="g-bar">
        <button class="g-btn" @click=${() => this._showDirectory()}>‹ ${this._t("all_breakers")}</button>
        <span class="g-spacer"></span>
        ${this._renderSparkWindowSwitch(true)}
        <button class="g-chk ${this._panelCompare ? "on" : ""}" role="switch"
          aria-checked=${this._panelCompare ? "true" : "false"}
          @click=${() => this._setPanelCompare(!this._panelCompare)}>
          <span class="box"></span>${this._t("compare")}
        </button>
        ${n3 > 1 ? b`
          <button class="g-chk ${this._panelSharedY ? "on" : ""}" role="switch"
            aria-checked=${this._panelSharedY ? "true" : "false"}
            @click=${() => {
      this._panelSharedY = !this._panelSharedY;
    }}>
            <span class="box"></span>${this._t("shared_axis")}
          </button>` : A}
      </div>`;
  }
  _renderPanelDetail(mods) {
    const picked = this._panelPick.map((id) => mods.find((m2) => m2.id === id)).filter(Boolean);
    if (!picked.length && !this._panelCompare) return this._renderDirectory(mods);
    return b`<div class="rail-detail">
      ${this._renderPanelTools()}
      ${picked.length === 0 ? b`<div class="rd-hint">${this._t("panel_hint_compare")}</div>` : picked.length === 1 ? this._renderPanelSingle(picked[0]) : this._renderPanelCompare(picked)}
    </div>`;
  }
  // ── view: panel — board directory ──────────────────────────────────────────
  _showDirectory() {
    this._panelPick = [];
    this._panelCompare = false;
    this._cancelPendingSwitch();
  }
  _setFind(text, room = "") {
    this._find = text;
    this._findRoom = room;
    this._showDirectory();
  }
  _searching() {
    return !!this._findRoom || !!this._find.trim();
  }
  _items(m2) {
    var _a2;
    return boardItems((_a2 = m2.circuit) == null ? void 0 : _a2.devices, m2.width === 3);
  }
  _itemRoom(d2) {
    for (const id of [d2.power, d2.switch, d2.current]) {
      const room = entityAreaName(this._hass, id);
      if (room) return room;
    }
    return void 0;
  }
  /** Room to print next to a device — left out when the name already says it
   *  ("Dehumidifier Bedroom" does not need "Bedroom" beside it). */
  _roomLabel(d2) {
    const room = this._itemRoom(d2);
    return room && !matchesQuery(room, [d2.name]) ? room : void 0;
  }
  /** The one room all located devices of a breaker share, if there is one. */
  _onlyRoom(items) {
    const rooms = new Set(items.map((d2) => this._itemRoom(d2)).filter(Boolean));
    return rooms.size === 1 ? [...rooms][0] : void 0;
  }
  _itemFound(d2) {
    const room = this._itemRoom(d2);
    return this._findRoom ? room === this._findRoom : matchesQuery(this._find, [d2.name, d2.group, room]);
  }
  /** The breaker's own number or name matches (text search only). */
  _nameFound(m2) {
    return !this._findRoom && matchesQuery(this._find, [m2.position, m2.name]);
  }
  _moduleFound(m2) {
    return !!m2.circuit && (this._nameFound(m2) || this._items(m2).some((d2) => this._itemFound(d2)));
  }
  /** Display name in the directory — the socket number and the brand prefix
   *  matter in the detail, here they only push the name out of sight. */
  _shortName(name) {
    return name.replace(/^\d+\s*-\s*/, "").replace(/^Shelly\s+(?=\S)/, "");
  }
  /** Search box and room filter. Above the board, because the modules are
   *  what it highlights. */
  _renderFinder(mods) {
    const breakers = mods.filter((m2) => m2.circuit);
    if (!breakers.length) return A;
    const items = breakers.flatMap((m2) => this._items(m2));
    const rooms = [...new Set(items.map((d2) => this._itemRoom(d2)).filter(Boolean))].sort((a2, b2) => a2.localeCompare(b2));
    const hits = this._searching() ? breakers.filter((m2) => this._moduleFound(m2)) : [];
    return b`
      <div class="fi">
        <label class="fi-box">
          <span class="fi-ic" aria-hidden="true"></span>
          <input type="search" .value=${this._find} placeholder=${this._t("find_placeholder")}
            aria-label=${this._t("find_label")} autocomplete="off" spellcheck="false"
            @input=${(e2) => this._setFind(e2.target.value)}>
        </label>
        ${rooms.length > 1 ? b`
          <div class="fi-rooms" role="group" aria-label=${this._t("rooms")}>
            ${rooms.map((room) => {
      const on = room === this._findRoom;
      return b`<button class="fi-room ${on ? "on" : ""}" aria-pressed=${on ? "true" : "false"}
                @click=${() => this._setFind("", on ? "" : room)}>${room}</button>`;
    })}
          </div>` : A}
        <span class="fi-res" aria-live="polite">${!this._searching() ? this._t("dir_count", { d: String(items.length), b: String(breakers.length) }) : hits.length ? b`${this._t("found_on")} <b>${hits.map((m2) => m2.position || m2.name).join(", ")}</b>` : this._t("found_none")}</span>
      </div>`;
  }
  _renderDirectory(mods) {
    const breakers = mods.filter((m2) => m2.circuit);
    const shown = this._searching() ? breakers.filter((m2) => this._moduleFound(m2)) : breakers;
    if (!shown.length) return A;
    return b`<div class="rail-detail dir">${shown.map((m2) => this._renderDirCard(m2))}</div>`;
  }
  _renderDirCard(m2) {
    const items = this._items(m2);
    const onlyRoom = this._onlyRoom(items);
    const perRow = !onlyRoom;
    const dimOthers = this._searching() && !this._nameFound(m2);
    const ro = moduleReadout(m2.watts, "l", m2);
    const row = (d2) => this._renderDirItem(
      d2,
      m2.switchOff,
      perRow ? this._roomLabel(d2) : void 0,
      dimOthers && !this._itemFound(d2)
    );
    const list = (ds) => ds.map((d2, i2) => {
      var _a2;
      return b`${d2.group && d2.group !== ((_a2 = ds[i2 - 1]) == null ? void 0 : _a2.group) ? b`<div class="di-g">${d2.group}</div>` : A}${row(d2)}`;
    });
    const phases = ["L1", "L2", "L3"].filter((p2) => items.some((d2) => d2.phase === p2));
    return b`
      <section class="dc ${items.length ? "" : "empty"}">
        <button class="dc-h" @click=${() => this._panelTogglePick(m2.id)}>
          ${m2.position ? b`<span class="rd-num">${m2.position}</span>` : A}
          <span class="dc-n">${m2.name}${onlyRoom ? b`<small>${onlyRoom}</small>` : A}</span>
          <span class="di-w ${ro.tone}">${ro.text}</span>
        </button>
        ${items.length ? A : b`<div class="dc-e">${this._t("nothing_documented")}</div>`}
        ${list(items.filter((d2) => !d2.phase))}
        ${phases.map((p2) => b`
          <div class="dc-p"><b class=${p2.toLowerCase()}>${p2}</b><div>${list(items.filter((d2) => d2.phase === p2))}</div></div>`)}
      </section>`;
  }
  /** One line of the directory: a status mark, the name, the reading.
   *  Filled dot = on, grey = off, small square = documentation only (no
   *  entities), dashed amber = not responding. */
  _renderDirItem(d2, cut, room, dim) {
    const live = !!(d2.switch || d2.power);
    const off = this._state(d2.switch) === "off";
    const noData = live && this._anyUnavail([d2.switch, d2.power]);
    const ro = moduleReadout(this._watts(d2.power), "l", { switchOff: off || cut && noData, noData });
    const mark = !live ? "doc" : ro.tone === "nodata" ? "nodata" : ro.tone === "off" ? "off" : "on";
    const text = !live ? "" : ro.tone === "off" ? this._t("state_off") : d2.power || ro.tone === "nodata" ? ro.text : this._t("state_on");
    return b`
      <div class="di ${dim ? "dim" : ""}">
        <i class="di-m ${mark}"></i>
        <span class="di-n" title=${d2.name}>${this._shortName(d2.name)}</span>
        ${room ? b`<span class="di-r">${room}</span>` : A}
        <span class="di-w ${ro.tone}" title=${ro.tone === "nodata" ? this._t("not_responding") : A}>${text}</span>
      </div>`;
  }
  // ── view: panel — detail of one module ─────────────────────────────────────
  _renderPanelSingle(m2) {
    const c2 = m2.circuit;
    const mm = this._config.main_meter;
    const three = m2.width === 3;
    const hint = this._ntHint(m2.watts);
    const onlyRoom = this._onlyRoom(this._items(m2));
    const energy = this._kwh(c2 ? c2.energy : mm == null ? void 0 : mm.energy_today);
    const src = c2 ?? mm;
    const cost = !src ? "" : c2 && (c2.phases !== 3 || c2.power) ? this._calcDailyCost(c2.energy, c2.power) : this._calcDailyCost(c2 ? c2.energy : mm == null ? void 0 : mm.energy_today, src.power_l1, src.power_l2, src.power_l3);
    const now = moduleReadout(m2.watts, "l", m2);
    const stat = (label, value, cls = "") => b`<div><span>${this._t(label)}</span><b class=${cls}>${value}</b></div>`;
    const stats = b`
      <div class="st">
        ${stat("stat_now", now.text, now.tone)}
        ${m2.amps > 0 ? stat(three ? "stat_phase_max" : "stat_current", `${m2.amps.toFixed(1)} A`) : A}
        ${energy > 0 ? stat("today", `${energy.toFixed(2)} kWh`) : A}
        ${cost ? stat("stat_cost", cost) : A}
        ${/* A meter has no rating, so "x % of 63 A" would be invented. */
    m2.kind === "meter" ? A : stat("stat_load", this._t("load_of", { pct: m2.pct.toFixed(0), max: String(m2.maxA) }))}
        ${(c2 == null ? void 0 : c2.phase) && !three ? stat("stat_phase", c2.phase) : A}
      </div>
      ${hint ? b`<div class="nt-hint"><ha-icon icon="mdi:clock-fast"></ha-icon>${hint}</div>` : A}`;
    return b`
      <div class="rd-head">
        ${m2.position ? b`<span class="rd-num">${m2.position}</span>` : A}
        <span class="rd-name">${m2.name}${onlyRoom ? b`<small>${onlyRoom}</small>` : A}</span>
        ${three ? b`<span class="badge badge-phase">3φ</span>` : A}
        ${m2.critical ? b`<ha-icon icon="mdi:lock" class="lock-icon"></ha-icon>` : m2.hasSwitch && c2 ? this._switchCtl(c2.switch, c2.name) : A}
      </div>
      ${this._renderCutNote(m2)}
      ${three ? b`
        ${stats}
        ${this._renderPanelPhases(m2)}
        ${c2 ? this._renderPanelDevices(m2) : A}` : b`
        <div class="rd-two">
          <div>${this._renderPanelDevices(m2)}</div>
          <div>${stats}<div class="rd-graph">${this._renderSparkline(m2.sparkId)}</div></div>
        </div>`}`;
  }
  /** What else goes dark — shown while "Turn off" of this breaker waits for
   *  confirmation. */
  _renderCutNote(m2) {
    var _a2;
    const sw = (_a2 = m2.circuit) == null ? void 0 : _a2.switch;
    if (!sw || this._pendingSwitch !== sw || !this._isOn(sw)) return A;
    const names = this._items(m2).map((d2) => this._shortName(d2.name));
    return b`<div class="rd-cut" role="status">${names.length ? b`${this._t("cuts_power")} <b>${names.join(", ")}</b>.` : this._t("cuts_unknown")}</div>`;
  }
  /**
   * L1/L2/L3 side by side for any 3-phase module, including the main breaker.
   *
   * All three graphs are forced onto one scale — without that the phase
   * carrying 40 W and the one carrying 2.4 kW draw identical-looking curves,
   * which is exactly the comparison the detail exists to make.
   */
  _renderPanelPhases(m2) {
    const c2 = m2.circuit;
    const mm = this._config.main_meter;
    const phases = c2 ? [
      { lbl: "L1", power: c2.power_l1, current: c2.current_l1, voltage: c2.voltage_l1 },
      { lbl: "L2", power: c2.power_l2, current: c2.current_l2, voltage: c2.voltage_l2 },
      { lbl: "L3", power: c2.power_l3, current: c2.current_l3, voltage: c2.voltage_l3 }
    ] : [
      { lbl: "L1", power: mm == null ? void 0 : mm.power_l1, current: mm == null ? void 0 : mm.current_l1, voltage: (mm == null ? void 0 : mm.voltage_l1) ?? (mm == null ? void 0 : mm.voltage) },
      { lbl: "L2", power: mm == null ? void 0 : mm.power_l2, current: mm == null ? void 0 : mm.current_l2, voltage: (mm == null ? void 0 : mm.voltage_l2) ?? (mm == null ? void 0 : mm.voltage) },
      { lbl: "L3", power: mm == null ? void 0 : mm.power_l3, current: mm == null ? void 0 : mm.current_l3, voltage: (mm == null ? void 0 : mm.voltage_l3) ?? (mm == null ? void 0 : mm.voltage) }
    ];
    const globalMax = Math.max(
      ...phases.map((p2) => {
        var _a2;
        return p2.power ? ((_a2 = this._sparkPaths(p2.power)) == null ? void 0 : _a2.vMax) ?? 0 : 0;
      }),
      0
    );
    const globalMin = Math.min(
      ...phases.map((p2) => {
        var _a2;
        return p2.power ? ((_a2 = this._sparkPaths(p2.power)) == null ? void 0 : _a2.vMin) ?? 0 : 0;
      }),
      0
    );
    return b`
      <div class="ph3-grid">
        ${phases.map((p2) => {
      const w2 = this._watts(p2.power);
      const a2 = this._num(p2.current);
      const v2 = this._num(p2.voltage);
      const pct = loadPercent(a2, w2, m2.maxA, v2 || 230);
      const cls = p2.lbl.toLowerCase();
      return b`
            <div class="ph3-cell ${cls}">
              <div class="ph3-head">
                <span class="ph3-lbl">${p2.lbl}</span>
                ${m2.kind === "meter" ? A : b`<span class="ph3-pct">${pct.toFixed(0)} %</span>`}
              </div>
              <div class="ph3-val">${this._fmtW(w2)}</div>
              <div class="ph3-sub">
                ${a2.toFixed(1)} A${v2 > 0 ? b` · ${v2.toFixed(0)} V` : A}
              </div>
              ${m2.kind === "meter" ? A : b`
                <div class="ph3-track">
                  <i style="width:${pct.toFixed(0)}%;background:${this._loadColor(pct)}"></i>
                </div>`}
              ${this._renderScaledSpark(p2.power, globalMin, globalMax, `var(--ep-${cls})`)}
            </div>`;
    })}
      </div>
      <div class="ph3-note">${this._t("phases_shared_scale")}</div>`;
  }
  /**
   * A cached sparkline path re-projected onto a shared value axis.
   *
   * The cached path normalises each entity onto its own [vMin, vMax], which is
   * what makes a 40 W phase and a 2.4 kW phase look identical. Mapping one
   * linear scale onto another is itself linear, so instead of recomputing the
   * path we wrap it in the affine transform that turns the entity's own axis
   * into the shared one — same path object, same cache, correct comparison.
   */
  // Pozor: barva musí jít přes `style=`, ne přes prezentační atribut `stroke=`.
  // V prezentačních atributech se `var(--…)` nevyhodnotí a křivka se prostě
  // nevykreslí — tichá chyba, kterou nic nenahlásí.
  _renderScaledSpark(entityId, gMin, gMax, color) {
    if (!entityId) return A;
    const s2 = this._sparkPaths(entityId);
    if (!s2) return A;
    const H2 = 38, pad = 3, inner = H2 - pad * 2;
    const gRange = gMax - gMin;
    const lRange = s2.vMax - s2.vMin;
    let g2;
    if (!(gRange > 0) || !(lRange > 0)) {
      const y3 = gRange > 0 ? H2 - pad - (s2.vMin - gMin) / gRange * inner : H2 - pad;
      g2 = w`<path d="M 0,${y3.toFixed(1)} L 100,${y3.toFixed(1)}" fill="none"
        style="stroke:${color}" stroke-width="1.4" vector-effect="non-scaling-stroke"/>`;
    } else {
      const k2 = lRange / gRange;
      const ty = (H2 - pad) * (1 - k2) - inner / gRange * (s2.vMin - gMin);
      g2 = w`
        <g transform="translate(0 ${ty.toFixed(2)}) scale(1 ${k2.toFixed(4)})">
          <path d="${s2.line}" fill="none" style="stroke:${color}" stroke-width="1.4"
            stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </g>`;
    }
    return b`
      <svg class="ph3-spark" viewBox="0 0 100 ${H2}" preserveAspectRatio="none">${g2}</svg>`;
  }
  /**
   * One module expanded into the series worth comparing.
   *
   * A 3-phase module contributes three — comparing the main breaker against a
   * 3-phase circuit is a question about phases ("does the kitchen load the same
   * phase the boiler does"), and collapsing each side to one curve throws away
   * exactly the answer. Single-phase modules contribute one.
   */
  _moduleSeries(m2) {
    const c2 = m2.circuit;
    const mm = this._config.main_meter;
    const per = c2 ? [c2.power_l1, c2.power_l2, c2.power_l3] : [mm == null ? void 0 : mm.power_l1, mm == null ? void 0 : mm.power_l2, mm == null ? void 0 : mm.power_l3];
    if (per.some(Boolean)) {
      return per.map((id, i2) => ({
        key: `${m2.id}:L${i2 + 1}`,
        label: `L${i2 + 1}`,
        entityId: id,
        watts: this._watts(id),
        color: `var(--ep-l${i2 + 1})`
      }));
    }
    return [{ key: m2.id, label: "", entityId: m2.sparkId, watts: m2.watts, color: "var(--ep-neutral)" }];
  }
  _renderPanelCompare(picked) {
    const groups = picked.map((m2) => ({ m: m2, series: this._moduleSeries(m2) }));
    const flat = groups.flatMap((g2) => g2.series.map((sv) => ({ ...sv, m: g2.m })));
    const paths = flat.map((e2) => e2.entityId ? this._sparkPaths(e2.entityId) : void 0);
    const gMax = Math.max(...paths.map((p2) => (p2 == null ? void 0 : p2.vMax) ?? 0), 0);
    const gMin = Math.min(...paths.map((p2) => (p2 == null ? void 0 : p2.vMin) ?? 0), 0);
    const shared = this._panelSharedY;
    const tri = groups.some((g2) => g2.series.length === 3);
    return b`
      <div class="cmp-grid ${tri ? "tri" : ""}">
        ${flat.map((e2, i2) => {
      var _a2;
      const localMax = ((_a2 = paths[i2]) == null ? void 0 : _a2.vMax) ?? 0;
      return b`
            <div class="cmp-cell">
              <div class="cmp-head">
                ${e2.m.position ? b`<span class="cmp-num">${e2.m.position}</span>` : A}
                <span class="cmp-name">${e2.m.name}</span>
                ${e2.label ? b`<span class="cmp-ph ${e2.label.toLowerCase()}">${e2.label}</span>` : A}
                <span class="cmp-val">${this._fmtW(e2.watts)}</span>
              </div>
              <div class="cmp-scale">
                max ${this._fmtW(shared ? gMax : localMax)}${shared ? b` · ${this._t("shared_axis")}` : A}
              </div>
              ${shared ? this._renderScaledSpark(e2.entityId, gMin, gMax, e2.color) : b`<div class="cmp-plain">${this._renderSparkline(e2.entityId, true)}</div>`}
            </div>`;
    })}
      </div>`;
  }
  _renderPanelDevices(m2) {
    var _a2;
    const all = ((_a2 = m2.circuit) == null ? void 0 : _a2.devices) ?? [];
    if (!all.length) {
      return b`<div class="dev-empty">${this._t("nothing_documented_long")}</div>`;
    }
    const cut = m2.switchOff;
    const items = this._items(m2);
    const byPhase = items.some((d2) => d2.phase);
    const rooms = !this._onlyRoom(items);
    const isGroup = (d2) => {
      var _a3;
      return (((_a3 = d2.channels) == null ? void 0 : _a3.length) ?? 0) > 0;
    };
    const rest = byPhase ? all.filter((d2) => !(isGroup(d2) && /^L[123]$/i.test(d2.name.trim()))) : all;
    const list = [...rest.filter((d2) => !isGroup(d2)), ...rest.filter(isGroup)];
    return b`
      ${byPhase ? b`
        <div class="ph3-grid dev-ph">
          ${["L1", "L2", "L3"].map((p2) => b`
            <div>
              <div class="dev-phl ${p2.toLowerCase()}">${p2}</div>
              ${items.filter((d2) => d2.phase === p2).map((d2) => this._renderDeviceRow(d2, false, { panel: true, cut, room: rooms ? this._roomLabel(d2) : void 0 }))}
            </div>`)}
        </div>
        ${list.length ? b`<div class="dev-phl">${this._t("other_devices")}</div>` : A}` : A}
      ${list.length ? b`<div class="dev-list">${list.map((d2) => this._renderDevice(d2, { cut, rooms }))}</div>` : A}`;
  }
  // ── Main render ────────────────────────────────────────────────────────────
  render() {
    if (!this.hass || !this._config) return A;
    return b`
      <ha-card class=${this._config.follow_theme ? "theme-auto" : ""}>
        ${this._config.title ? b`<div class="card-header">${this._config.title}</div>` : A}
        <div class="card-content">
          ${this._isPanelView() ? this._renderPanelBody() : this._renderClassicBody()}
        </div>
      </ha-card>
    `;
  }
  _renderClassicBody() {
    const circuits = this._config.circuits ?? [];
    const threePhase = circuits.filter((c2) => c2.phases === 3);
    const singlePhase = circuits.filter((c2) => c2.phases !== 3);
    return b`
      ${this._renderHdo()}
      ${this._renderHdoSchedule()}
      ${this._renderMainMeter()}

      ${threePhase.length > 0 ? b`
        <div class="section-label">${this._t("three_phase_section")}</div>
        <div class="three-phase-list">
          ${threePhase.map((c2) => this._renderThreePhaseCircuit(c2))}
        </div>
      ` : A}

      ${singlePhase.length > 0 ? b`
        ${threePhase.length > 0 ? b`<div class="section-label">${this._t("single_phase_section")}</div>` : A}
        <div class="circuit-grid">
          ${singlePhase.map((c2) => this._renderCircuit(c2))}
        </div>
      ` : A}`;
  }
  /**
   * Order in panel view: meter cabinet (totals + tariff) → day timeline →
   * search → board → directory or detail → schedule.
   *
   * "Is it cheap right now" and "what is drawing" are the two glance-level
   * questions, so they sit at the top; the schedule table and the costs tab
   * are planning and review, and move below the board. The timeline stays up
   * top on its own because it answers "when is it cheap again" at a glance —
   * and it appears exactly once, `_renderHdoSchedule` drops its own copy.
   */
  _renderPanelBody() {
    const mods = this._panelModules();
    return b`
      ${this._renderMeterRow(mods)}
      ${this._hdoView() ? A : this._renderDayTimeline()}
      ${this._renderFinder(mods)}
      ${this._renderBoard(mods)}
      ${this._renderPanelDetail(mods)}
      ${this._renderHdoSchedule()}`;
  }
};
ElectricityPanelCard.SPARK_WINDOWS = [1, 3, 6, 24];
ElectricityPanelCard.styles = i$3`
    :host { display: block; container-type: inline-size; }
    ha-card {
      /* Built-in dark palette — overridden by .theme-auto below.

         Balíček B: tři úrovně povrchu místo jedné. Vnořená buňka je
         SVĚTLEJŠÍ než rodič (--ep-surface-2 uvnitř --ep-surface); dřív
         používala --ep-bg, tedy tmavší než rodič, což se četlo jako díra
         ve kartě, ne jako vystupující prvek. */
      --ep-bg: #0f1116;
      --ep-surface: #171a21;
      --ep-surface-2: #1f232c;
      --ep-border: #262b36;
      --ep-border2: #333a48;
      --ep-text: #e6eaf2;
      --ep-text-mid: #9aa5b8;
      --ep-text-dim: #8a95a8;  /* v5.7.1: #6b7688 → 3,1–3,8 : 1, teď 4,7–5,8 : 1 */
      --ep-text-faint: #374151;
      --ep-accent: #7aa2e3;
      --ep-accent-bg: rgba(122,162,227,.14);
      /* Balíček A: neutrál pro věci, které jsou kontext, ne signál — průběhy
         a nízké zatížení. Dřív na tato místa padala zelená, která tím ztrácela
         význam "nízký tarif". */
      --ep-neutral: #7c8ba1;
      --ep-badge-bg: rgba(122,162,227,.14);
      --ep-badge-fg: #7aa2e3;
      /* Elevace odlišuje úrovně periferním viděním: hlavní měřič má stín a
         žádný okraj, okruhy povrch + okraj, jističe jen okraj. */
      --ep-shadow: 0 1px 2px rgba(0,0,0,.4), 0 4px 14px rgba(0,0,0,.3);

      /* view: panel — fázové barvy. Vybrané tak, aby nekolidovaly s vyhrazenou
         zelenou/červenou (tarif) ani amber (varování). Reálné hnědá/černá/šedá
         podle CEE jsou na tmavé kartě nepoužitelné. */
      --ep-l1: #8b7ee8;
      --ep-l2: #45b8ac;
      --ep-l3: #5b8def;
      /* ROADMAP 5.6 — nakreslený rozvaděč (varianta B). Kryt s výřezem,
         čelo modulu, páčka, displej, popisové pole, LCD elektroměru.
         V tmavém tématu antracitové moduly (reálně existují), ve světlém
         klasicky bílé — identitu nese tvar, ne barva plastu. */
      --ep-cover: #262b35;
      --ep-cover-edge: #323846;
      --ep-cutout: #0b0d11;
      --ep-mbody: #2b303b;
      --ep-mshoulder: #242832;
      --ep-mslot: #0e1015;
      --ep-mlever-off: #5b6473;
      --ep-mtie: #aab2bf;
      --ep-mdisp: #14171d;
      --ep-mlabel: #363d4a;
      --ep-mprint: #8f99ab;   /* v5.7.1: #7d8799 → ~4 : 1, teď ~5 : 1 */
      --ep-mlow: #1d2129;
      --ep-lcd: #0f1a1f;
      --ep-lcd-text: #b9d4df;
      --ep-mod-text: #e6eaf2;
      --ep-mod-dim: #98a3b5;

      /* Balíček B: typografická škála. Bylo devět velikostí v pásmu 8-14 px —
         rozdíl 10 vs. 11 px se nečte jako hierarchie, jen jako nekonzistence.
         Pět kroků, každý s jasnou rolí. */
      --ep-fs-micro: 10px;   /* uppercase labely, badge, jednotky */
      --ep-fs-meta:  11px;   /* sekundární metriky */
      --ep-fs-body:  13px;   /* názvy okruhů a zařízení */
      --ep-fs-sub:   16px;   /* fázové hodnoty, mezisoučty */
      --ep-fs-hero:  24px;   /* primární hodnota, countdown */

      /* Tvarosloví: tři poloměry místo sedmi, dvě výšky pruhů místo pěti. */
      --ep-r-sm: 4px;
      --ep-r-md: 8px;
      --ep-r-pill: 999px;

      background: var(--ep-bg);
      overflow: hidden;
    }
    /* follow_theme: true — map palette onto the active HA theme */
    ha-card.theme-auto {
      --ep-bg: var(--ha-card-background, var(--card-background-color, #fff));
      --ep-surface: var(--secondary-background-color, #f5f5f5);
      /* Na světlém tématu je "vystupující" bílá, tedy zpět barva karty —
         opačný směr než v tmavém, stejný význam. */
      --ep-surface-2: var(--ha-card-background, var(--card-background-color, #fff));
      --ep-border: var(--divider-color, rgba(0,0,0,.12));
      --ep-border2: var(--divider-color, rgba(0,0,0,.12));
      --ep-text: var(--primary-text-color, #212121);
      --ep-text-mid: var(--secondary-text-color, #727272);
      --ep-text-dim: var(--secondary-text-color, #727272);
      --ep-text-faint: var(--disabled-text-color, #bdbdbd);
      --ep-accent: var(--primary-color, #03a9f4);
      --ep-accent-bg: rgba(33, 150, 243, 0.12);
      --ep-neutral: var(--secondary-text-color, #727272);
      --ep-badge-bg: rgba(33, 150, 243, 0.12);
      --ep-badge-fg: var(--primary-color, #03a9f4);
      --ep-shadow: 0 1px 2px rgba(0,0,0,.06), 0 4px 12px rgba(0,0,0,.07);
      --ep-l1: #6d5fd6;
      --ep-l2: #1d8f85;
      --ep-l3: #2f6fd0;
      --ep-cover: #eceff3;
      --ep-cover-edge: #d3d8e0;
      --ep-cutout: #8f99a8;
      --ep-mbody: #fbfbfc;
      --ep-mshoulder: #eef1f5;
      --ep-mslot: #2a2f38;
      --ep-mlever-off: #8a93a3;
      --ep-mtie: #5d6574;
      --ep-mdisp: #eef1f5;
      --ep-mlabel: #ffffff;
      --ep-mprint: #8a93a1;
      --ep-mlow: #dce1e8;
      --ep-lcd: #c7d1d7;
      --ep-lcd-text: #1b2830;
      --ep-mod-text: #1c2230;
      --ep-mod-dim: #55606f;
    }
    ha-card.theme-auto .hdo-bar.nt { background: rgba(34,197,94,.08); border-color: rgba(34,197,94,.3); }
    ha-card.theme-auto .hdo-bar.vt { background: rgba(239,68,68,.08); border-color: rgba(239,68,68,.3); }
    ha-card.theme-auto .hdo-bar.nt .hdo-sub,
    ha-card.theme-auto .hdo-bar.vt .hdo-sub { color: var(--ep-text-mid); }
    ha-card.theme-auto .hdo-bar.nt .hdo-prog,
    ha-card.theme-auto .hdo-bar.vt .hdo-prog { background: rgba(127,127,127,.18); }
    .card-header { padding: 16px 16px 0; font-size: var(--ep-fs-sub); font-weight: 600; letter-spacing: -0.2px; color: var(--ep-text); }
    .card-content { padding: 12px 12px 16px; }

    .hdo-bar { border-radius: var(--ep-r-md); padding: 14px 16px; margin-bottom: 12px; display: flex; align-items: center; gap: 12px; box-shadow: var(--ep-shadow); }
    .hdo-bar.nt { background: #0f2318; border: 1px solid #1e4d30; }
    .hdo-bar.vt { background: #200f0f; border: 1px solid #4d1e1e; }
    .hdo-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .hdo-dot.nt { background: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,.2); animation: hdo-pulse 2.5s ease-in-out infinite; }
    .hdo-dot.vt { background: #ef4444; box-shadow: 0 0 0 3px rgba(239,68,68,.18); }
    @keyframes hdo-pulse {
      0%,100% { box-shadow: 0 0 0 3px rgba(34,197,94,.2); }
      50%      { box-shadow: 0 0 0 5px rgba(34,197,94,.07); }
    }
    .hdo-info { flex: 1; min-width: 0; }
    .hdo-label { font-size: var(--ep-fs-micro); font-weight: 600; text-transform: uppercase; letter-spacing: .8px; }
    .hdo-bar.nt .hdo-label { color: #22c55e; }
    .hdo-bar.vt .hdo-label { color: #ef4444; }
    .hdo-sub { font-size: var(--ep-fs-meta); margin-top: 3px; font-variant-numeric: tabular-nums; }
    .hdo-bar.nt .hdo-sub { color: #4b7a5e; }
    .hdo-bar.vt .hdo-sub { color: #7a4b4b; }
    .hdo-prog { height: 6px; border-radius: var(--ep-r-pill); overflow: hidden; margin-top: 10px; }
    .hdo-bar.nt .hdo-prog { background: #1a2e20; }
    .hdo-bar.vt .hdo-prog { background: #2e1a1a; }
    .hdo-prog-fill { height: 100%; border-radius: var(--ep-r-pill); }
    .hdo-bar.nt .hdo-prog-fill { background: #22c55e; }
    .hdo-bar.vt .hdo-prog-fill { background: #ef4444; }
    .hdo-bar.unk { background: var(--ep-surface); border: 1px solid var(--ep-border); }
    .hdo-dot.unk { background: var(--ep-text-dim); }
    .hdo-bar.unk .hdo-label { color: var(--ep-text-mid); }
    .hdo-src-badge {
      font-size: var(--ep-fs-micro); font-weight: 600; text-transform: none; letter-spacing: 0;
      color: var(--ep-text-dim); background: rgba(127,127,127,.15);
      border-radius: var(--ep-r-sm); padding: 1px 5px; margin-left: 6px; vertical-align: middle;
    }
    .hdo-mismatch {
      font-size: var(--ep-fs-meta); margin-top: 6px; color: var(--warning-color, #f59e0b);
      display: flex; align-items: center; gap: 4px;
    }
    .hdo-cd { text-align: right; flex-shrink: 0; }
    .hdo-cd-lbl { font-size: var(--ep-fs-micro); text-transform: uppercase; letter-spacing: .6px; color: var(--ep-text-dim); margin-bottom: 4px; }
    .hdo-cd-val { font-size: var(--ep-fs-hero); font-weight: 600; line-height: 1; letter-spacing: -0.4px; font-variant-numeric: tabular-nums; }
    .hdo-bar.nt .hdo-cd-val { color: #22c55e; }
    .hdo-bar.vt .hdo-cd-val { color: #ef4444; }

    .schedule-block { background: var(--ep-surface); border-radius: var(--ep-r-md); padding: 12px; margin-bottom: 12px; border: 1px solid var(--ep-border); }
    .schedule-title { display: flex; align-items: center; gap: 7px; margin-bottom: 12px; cursor: pointer; user-select: none; flex-wrap: wrap; }
    .schedule-title:hover { opacity: .85; }
    .schedule-when { font-size: var(--ep-fs-micro); font-weight: 600; text-transform: uppercase; letter-spacing: .8px; color: var(--ep-text-mid); }
    .schedule-day { font-size: var(--ep-fs-micro); font-weight: 500; padding: 2px 8px; border-radius: var(--ep-r-pill); background: var(--ep-badge-bg); color: var(--ep-badge-fg); text-transform: capitalize; }
    .schedule-nav { display: flex; align-items: center; gap: 8px; margin-left: auto; flex-wrap: wrap; justify-content: flex-end; }
    .nt-remaining { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); white-space: nowrap; font-variant-numeric: tabular-nums; }
    .nt-remaining-inline { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); margin-left: 4px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .sday-btn { font-size: var(--ep-fs-micro); padding: 3px 10px; border-radius: var(--ep-r-pill); border: 1px solid var(--ep-border2); background: transparent; color: var(--ep-accent); cursor: pointer; white-space: nowrap; font-weight: 500; }
    .sday-btn:hover { background: var(--ep-accent-bg); }
    .schedule-chevron { --mdc-icon-size: 15px; color: var(--ep-text-dim); flex-shrink: 0; }
    .schedule-rows { display: flex; flex-direction: column; gap: 1px; margin-top: 8px; }
    .srow { display: grid; grid-template-columns: 26px minmax(0,100px) 1fr auto; align-items: center; gap: 8px; padding: 5px 6px; border-radius: var(--ep-r-sm); transition: opacity .2s; }
    .srow.past { opacity: .32; }
    .srow.future { opacity: .62; }
    .srow.active.nt { background: rgba(34,197,94,.09); }
    .srow.active.vt { background: rgba(239,68,68,.09); }
    .srow.future.nt { background: rgba(34,197,94,.04); }
    .stariff { font-size: var(--ep-fs-micro); font-weight: 700; letter-spacing: .3px; padding: 1px 4px; border-radius: var(--ep-r-sm); text-align: center; }
    .stariff.nt { background: rgba(34,197,94,.16); color: #22c55e; }
    .stariff.vt { background: rgba(239,68,68,.14); color: #ef4444; }
    .srow-time { font-size: var(--ep-fs-meta); font-weight: 500; color: var(--ep-text-mid); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; }
    .srow-track { height: 3px; background: var(--ep-border); border-radius: var(--ep-r-pill); overflow: hidden; }
    .srow-fill { height: 100%; border-radius: var(--ep-r-pill); transition: width 1s ease; }
    .srow-fill.nt { background: #22c55e; }
    .srow-fill.vt { background: #ef4444; }
    .snow { font-size: var(--ep-fs-micro); text-transform: uppercase; letter-spacing: .6px; font-weight: 700; padding: 2px 7px; border-radius: var(--ep-r-pill); white-space: nowrap; }
    .snow.nt { background: rgba(34,197,94,.16); color: #22c55e; }
    .snow.vt { background: rgba(239,68,68,.14); color: #ef4444; }
    .sdur { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); white-space: nowrap; text-align: right; font-variant-numeric: tabular-nums; }

    .sblock-tabs { display: flex; gap: 4px; margin-bottom: 12px; }
    /* Design pass (2026-08-12): the inactive tab used to be bare text with no
       border — nothing distinguished it from a plain label, so it didn't read
       as clickable until hovered. A resting border (removed only once active,
       where the filled background already signals state) fixes that without
       adding a second accent colour. */
    .sblock-tab { flex: 1; text-align: center; font-size: var(--ep-fs-micro); font-weight: 600; text-transform: uppercase; letter-spacing: .8px; padding: 6px 0; border-radius: var(--ep-r-sm); border: 1px solid var(--ep-border); color: var(--ep-text-dim); cursor: pointer; user-select: none; }
    .sblock-tab:hover { color: var(--ep-text-mid); border-color: var(--ep-border2); }
    .sblock-tab.active { background: var(--ep-accent-bg); border-color: transparent; color: var(--ep-accent); }

    .cost-pills { display: flex; gap: 6px; margin-bottom: 12px; }
    .cost-pill { font-size: var(--ep-fs-micro); padding: 4px 11px; border-radius: var(--ep-r-pill); border: 1px solid var(--ep-border2); background: transparent; color: var(--ep-accent); cursor: pointer; white-space: nowrap; font-weight: 500; }
    .cost-pill:hover { background: var(--ep-accent-bg); }
    .cost-pill.active { background: var(--ep-accent-bg); border-color: transparent; }
    .cost-stack { display: flex; height: 6px; border-radius: var(--ep-r-pill); overflow: hidden; margin-bottom: 8px; }
    .cost-seg.nt { background: #22c55e; }
    .cost-seg.vt { background: #ef4444; }
    .cost-legend { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 2px 10px; font-size: var(--ep-fs-meta); color: var(--ep-text-mid); font-variant-numeric: tabular-nums; }
    .cost-leg.nt { color: #22c55e; }
    .cost-leg.vt { color: #ef4444; }
    .cost-total { font-size: var(--ep-fs-hero); font-weight: 600; color: var(--ep-text); margin: 12px 0 2px; letter-spacing: -0.6px; font-variant-numeric: tabular-nums; }
    .cost-est { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--ep-border); }
    .cost-empty { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); text-align: center; padding: 12px 0; }

    .timeline-bar { display: flex; height: 6px; border-radius: var(--ep-r-pill); overflow: hidden; margin-bottom: 12px; gap: 1px; position: relative; }
    .tl-seg { border-radius: 1px; transition: opacity .3s; }
    .tl-seg.nt { background: #22c55e; }
    .tl-seg.vt { background: rgba(239,68,68,.35); }
    .tl-seg.past { opacity: .5; }  /* .32 dávalo minulým úsekům 1,1–1,7 : 1 proti pozadí */
    .tl-seg.active.nt { box-shadow: 0 0 4px rgba(34,197,94,.5); }
    .tl-seg.active.vt { background: #ef4444; }
    /* follow_theme fix: was #fff with black side-borders, i.e. inverted and
       near-invisible on a light HA theme. The marker now takes the theme's
       text colour and separates itself from the coloured track with a ring in
       the card background instead of hardcoded black. */
    .timeline-now { position: absolute; top: -2px; bottom: -2px; width: 3px; background: var(--ep-text); border-radius: var(--ep-r-pill); pointer-events: none; box-shadow: 0 0 0 1.5px var(--ep-bg); }

    .section-label { font-size: var(--ep-fs-micro); text-transform: uppercase; letter-spacing: .9px; font-weight: 600; color: var(--ep-text-dim); margin: 20px 0 8px; padding-left: 8px; border-left: 2px solid var(--ep-border2); }

    /* Nejvyšší elevace v kartě: stín místo okraje. Dřív měl hlavní měřič
       identický kontejner jako okruh i jistič (stejný povrch, okraj, radius
       i padding), takže hierarchii nesl jen textový .section-label. */
    .ep-meter { background: var(--ep-surface); border-radius: var(--ep-r-md); padding: 16px; margin-bottom: 12px; border: none; box-shadow: var(--ep-shadow); }
    .meter-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
    .meter-icon { width: 32px; height: 32px; border-radius: var(--ep-r-md); background: var(--ep-accent-bg); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .meter-icon ha-icon { --mdc-icon-size: 18px; color: var(--ep-accent); }
    .meter-title-wrap { display: flex; align-items: center; gap: 6px; flex: 1; }
    .meter-title { font-size: var(--ep-fs-micro); font-weight: 600; text-transform: uppercase; letter-spacing: .9px; color: var(--ep-text-mid); }
    .meter-total { display: flex; flex-direction: column; align-items: flex-end; gap: 1px; }
    .phases-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; }
    .phase-cell { background: var(--ep-surface-2); border-radius: var(--ep-r-md); padding: 10px 12px; border: 1px solid var(--ep-border); }
    .circuit-spark-wrap { background: var(--ep-surface-2); border-radius: var(--ep-r-md); padding: 8px 10px; border: 1px solid var(--ep-border); margin-top: 8px; }
    .phase-label { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); font-weight: 600; letter-spacing: .6px; margin-bottom: 4px; }
    /* follow_theme fix: bylo #a0aec0, na bílé kartě kontrast ~1.9:1.
       Balíček B: povýšeno na --ep-fs-sub a --ep-text — je to primární hodnota
       fáze, ne popisek, a dřív byla tlumenější než metriky pod ní. */
    .phase-power { font-size: var(--ep-fs-sub); font-weight: 600; color: var(--ep-text); letter-spacing: -0.2px; font-variant-numeric: tabular-nums; }
    .phase-detail { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); margin-top: 2px; font-variant-numeric: tabular-nums; }

    .circuit-grid { display: grid; grid-template-columns: repeat(2,1fr); gap: 8px; }
    @container (max-width: 480px) { .circuit-grid { grid-template-columns: 1fr; } }
    @container (max-width: 480px) { .phases-grid { gap: 4px; } }
    @container (max-width: 360px) { .phases-grid { grid-template-columns: 1fr; } }
    .three-phase-list { display: flex; flex-direction: column; gap: 8px; margin-bottom: 4px; }

    .circuit-card { background: var(--ep-surface); border-radius: var(--ep-r-md); padding: 12px 14px; border: 1px solid var(--ep-border); }
    /* Balíček A: .is-on mělo zelený levý okraj, ale stav už nesou stavová
       tečka i přepínač — tři signály pro jeden bit, a u kritického zapnutého
       okruhu se stejně jeden z nich ztrácel pod amber okrajem. Okraj teď
       znamená výhradně critical, takže je jednoznačný. Třída .is-on
       v DOM zůstává kvůli card-mod, jen už nic nekreslí. */
    .circuit-card.critical  { border-left: 2px solid #f59e0b; }
    .circuit-header { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; }
    .circuit-name { font-size: var(--ep-fs-body); font-weight: 500; color: var(--ep-text); flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .lock-icon { --mdc-icon-size: 14px; color: #f59e0b; flex-shrink: 0; }

    .three-phase-card { background: var(--ep-surface); border-radius: var(--ep-r-md); padding: 14px 16px; border: 1px solid var(--ep-border); }
    .three-phase-card.critical { border-left: 2px solid #f59e0b; }
    .tp-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; margin-bottom: 8px; }
    .tp-title-row { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0; }
    .tp-total { display: flex; flex-direction: column; align-items: flex-end; gap: 1px; flex-shrink: 0; }
    .tp-footer { display: flex; justify-content: flex-end; margin-top: 12px; }

    .load-track { height: 3px; background: var(--ep-border); border-radius: var(--ep-r-pill); overflow: hidden; margin: 10px 0; }
    .load-fill { height: 100%; border-radius: var(--ep-r-pill); transition: width 1s ease; }
    .load-fill.overload { animation: ep-overload 1s ease-in-out infinite; }
    @keyframes ep-overload {
      0%, 100% { opacity: 1; }
      50%      { opacity: .45; }
    }

    .circuit-footer { display: flex; align-items: flex-end; justify-content: space-between; gap: 6px; }
    .metrics { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .metric-primary { font-size: var(--ep-fs-hero); font-weight: 600; color: var(--ep-text); line-height: 1; letter-spacing: -0.6px; font-variant-numeric: tabular-nums; }
    .metric-primary.inactive { color: var(--ep-text-faint); }
    .metric-small { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); display: flex; flex-wrap: wrap; align-items: center; gap: 1px 2px; margin-top: 3px; font-variant-numeric: tabular-nums; }
    .metric-sep { opacity: .4; margin: 0 1px; }
    /* Design pass (2026-08-12): was #f59e0b, same amber as the age-badge's
       "stale data" warning colour (_ageBadge, age_warn_color) — the two had
       no relation to each other but looked like the same signal next to each
       other on a circuit card. Reusing --ep-accent keeps cost visually
       distinct from staleness warnings without inventing a third hue. */
    .cost-rate { color: var(--ep-accent); font-weight: 600; }

    .badge { font-size: var(--ep-fs-micro); padding: 2px 6px; border-radius: var(--ep-r-sm); font-weight: 600; flex-shrink: 0; letter-spacing: .3px; }
    .badge-info  { background: var(--ep-badge-bg); color: var(--ep-badge-fg); }
    .badge-phase { background: var(--ep-badge-bg); color: var(--ep-badge-fg); }

    .toggle { width: 34px; height: 20px; border-radius: var(--ep-r-pill); border: none; cursor: pointer; position: relative; flex-shrink: 0; transition: background .2s; }
    .toggle::after { content: ''; position: absolute; top: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(0,0,0,.4); transition: left .2s; }
    /* Balíček A: stav spínače byl zelený jako nízký tarif, takže "zapnuto" a
       "teď je levný proud" na kartě splývaly. Zapnuto je interakce, ne tarif. */
    .toggle.on  { background: var(--ep-accent); }
    .toggle.on::after  { left: 17px; }
    .toggle.off { background: var(--ep-text-faint); }
    .toggle.off::after { left: 3px; }
    .toggle.sm  { width: 28px; height: 16px; }
    .toggle.sm::after { width: 11px; height: 11px; top: 2.5px; }
    .toggle.sm.on::after  { left: 14px; }
    .toggle.sm.off::after { left: 3px; }
    /* v5.7.1: zásahová plocha. Přepínač, který vypíná okruh, byl nejmenší cíl
       na kartě (34 × 20, zařízení 28 × 16). Vzhled zůstává, ::before rozšíří
       plochu na ~44 × 36 / 36 × 32 px. ::after je kolečko přepínače. */
    .toggle::before { content: ''; position: absolute; inset: -8px -5px; }
    .toggle.sm::before { inset: -8px -4px; }
    .spark-win-btn, .g-btn, .g-chk, .sday-btn, .cost-pill, .expand-btn, .schedule-title { position: relative; }
    .spark-win-btn::before, .g-btn::before, .g-chk::before, .sday-btn::before,
    .cost-pill::before, .expand-btn::before, .schedule-title::before {
      content: ''; position: absolute; inset: -6px 0;
    }

    .status-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; transition: box-shadow .3s; }
    .status-dot.on  { background: var(--ep-accent); box-shadow: 0 0 0 2.5px var(--ep-accent-bg); }
    .status-dot.off { background: var(--ep-text-faint); }
    .status-dot.none { background: transparent; border: 1px solid var(--ep-text-faint); }
    .status-dot.sm  { width: 6px; height: 6px; }
    .status-dot.nodata { background: transparent; border: 1px dashed var(--warning-color, #f59e0b); }

    .expand-btn { display: flex; align-items: center; gap: 4px; background: transparent; border: 1px solid var(--ep-border2); border-radius: var(--ep-r-sm); cursor: pointer; color: var(--ep-text-mid); padding: 3px 8px; flex-shrink: 0; }
    .expand-btn:hover { background: var(--ep-accent-bg); }
    .expand-btn ha-icon { --mdc-icon-size: 14px; }
    .expand-btn span { font-size: var(--ep-fs-micro); }

    .tp-devices-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--ep-border); }
    .devices-list { display: flex; flex-direction: column; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--ep-border); }
    .tp-device-col { min-width: 0; }
    .tp-device-col .device-group-label { padding-left: 0; }
    .tp-device-col .device-row { padding-left: 0; }
    .device-group { margin-bottom: 8px; }
    .device-row + .device-group { margin-top: 8px; }
    .device-group-label { display: flex; justify-content: space-between; align-items: center; font-size: var(--ep-fs-micro); font-weight: 600; text-transform: uppercase; letter-spacing: .8px; color: var(--ep-text-dim); margin-bottom: 4px; padding-left: 14px; }
    .ch-sum { font-size: var(--ep-fs-micro); font-weight: 600; color: var(--ep-accent); letter-spacing: 0; text-transform: none; font-variant-numeric: tabular-nums; }
    .device-row { display: flex; align-items: center; gap: 8px; padding: 4px 0; border-bottom: 1px solid var(--ep-border); }
    .device-row:last-child { border-bottom: none; }
    .device-row.channel { padding-left: 8px; }
    .device-name { flex: 1; font-size: var(--ep-fs-body); color: var(--ep-text-mid); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .device-metrics { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); white-space: nowrap; flex-shrink: 0; font-variant-numeric: tabular-nums; }
    .device-metrics.nodata, .ch-sum.nodata { color: var(--warning-color, #f59e0b); font-weight: 700; }
    .note-row { opacity: .6; }
    .note-icon { --mdc-icon-size: 12px; color: var(--ep-text-dim); flex-shrink: 0; }
    .note-row .device-name { font-style: italic; }

    .sparkline-wrap { position: relative; display: flex; align-items: stretch; width: 100%; height: 38px; margin-top: 8px; }
    /* The plot is its own positioned box so the hover dot and tooltip are
       placed in percent of the graph, not of graph + label column. */
    .spark-plot { position: relative; flex: 1; min-width: 0; display: flex; }
    .sparkline { flex: 1; min-width: 0; display: block; overflow: visible; cursor: crosshair; }
    .spark-lbls { width: 44px; flex-shrink: 0; display: flex; flex-direction: column; justify-content: space-between; padding: 1px 2px; pointer-events: none; }
    .spark-lbls-left { align-items: flex-start; }
    .spark-lbls-right { align-items: flex-end; }
    /* follow_theme fix: these were rgba(255,255,255,…) — invisible on a light
       theme. The --ep-bg halo stays; it is what keeps them legible on top of
       the graph in either theme. */
    .spark-lbl-max { font-size: var(--ep-fs-micro); color: var(--ep-text-mid); text-shadow: 0 0 3px var(--ep-bg), 0 0 3px var(--ep-bg); white-space: nowrap; font-family: inherit; font-variant-numeric: tabular-nums; }
    .spark-lbl-min { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); text-shadow: 0 0 3px var(--ep-bg), 0 0 3px var(--ep-bg); white-space: nowrap; font-family: inherit; font-variant-numeric: tabular-nums; }
    .spark-ref { stroke-width: 1px; stroke-dasharray: 3 3; }
    .spark-hidden { display: none; }
    .spark-hover-line { stroke: var(--ep-text-dim); stroke-width: 1px; pointer-events: none; }
    .spark-hover-dot {
      position: absolute; width: 6px; height: 6px; border-radius: 50%;
      transform: translate(-50%, -50%); pointer-events: none; visibility: hidden;
      box-shadow: 0 0 0 2px var(--ep-surface);
    }
    .spark-tooltip {
      position: absolute; top: -2px; transform: translate(-50%, -100%);
      background: var(--ep-surface); border: 1px solid var(--ep-border);
      border-radius: var(--ep-r-sm); padding: 3px 7px; font-size: var(--ep-fs-micro); color: var(--ep-text-mid);
      white-space: nowrap; pointer-events: none; visibility: hidden; z-index: 1;
      font-variant-numeric: tabular-nums; box-shadow: var(--ep-shadow);
    }
    .spark-win-switch { display: flex; gap: 4px; margin: 10px 0 4px; }
    .spark-win-btn {
      flex: 1; font-size: var(--ep-fs-micro); font-weight: 500; padding: 4px 0; border-radius: var(--ep-r-sm); cursor: pointer;
      background: transparent; border: 1px solid var(--ep-border); color: var(--ep-text-dim);
    }
    .spark-win-btn.active { background: var(--ep-accent-bg); border-color: transparent; color: var(--ep-accent); }
    .age-badge { font-size: var(--ep-fs-micro); font-variant-numeric: tabular-nums; }

    /* Balíček A: amber je vyhrazený varováním (zastaralá data, přetížení,
       critical). Tip "za chvíli bude NT" je informace, ne varování. */
    .nt-hint { display: flex; align-items: center; gap: 4px; font-size: var(--ep-fs-micro); color: var(--ep-accent); opacity: .9; margin-top: 8px; }
    .nt-hint ha-icon { --mdc-icon-size: 12px; }

    .clickable { cursor: pointer; }
    .clickable:hover { opacity: .8; }

    /* ══ view: panel — DIN rail (ROADMAP 5.4) ══════════════════════════════ */

    /* Shadow DOM nedědí box-sizing ze stránky a classic layout je postavený
       na content-boxu, takže se to nedá zapnout globálně bez přepočítání
       všech dosavadních výšek. Panel view si ho zapíná jen pro svůj podstrom,
       kde na něm stojí pevná výška modulu. */
    .em-row, .em-row *, .board, .board *, .board *::before, .board *::after,
    .rail-detail, .rail-detail *,
    .day-timeline, .day-timeline * { box-sizing: border-box; }

    .day-timeline { background: var(--ep-surface); border: 1px solid var(--ep-border);
      border-radius: var(--ep-r-md); padding: 12px; margin-bottom: 12px; box-shadow: var(--ep-shadow); }
    .day-timeline .timeline-bar { margin-bottom: 0; }
    .day-timeline-foot { font-size: var(--ep-fs-micro); color: var(--ep-text-dim);
      text-align: right; margin-top: 8px; font-variant-numeric: tabular-nums; }

    /* ── skříň elektroměru: elektroměr + HDO přijímač ──
       Nahrazuje tarifní pruh i hlavičku lišty z v5.5–5.6: tarif je na
       zařízeních, která ho fyzicky určují. Zelená/červená zůstává výhradně
       tarifní (balíček A) — nese ji registr T1/T2 a stav přijímače. */
    .em-row { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 12px; }
    .em, .rx { border-radius: var(--ep-r-md); padding: 10px 12px; min-width: 0;
      background: var(--ep-cover); border: 1px solid var(--ep-cover-edge); box-shadow: var(--ep-shadow); }
    .em { flex: 3 1 260px; }
    .rx { flex: 2 1 200px; display: flex; flex-direction: column; gap: 6px; }
    .em-top { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; }
    .rx .em-top { margin-bottom: 0; }
    .em-print { font-size: 9px; font-weight: 700; letter-spacing: .8px; text-transform: uppercase;
      color: var(--ep-mprint); }
    .em-print.r { margin-left: auto; text-transform: none; letter-spacing: .2px; font-weight: 500; }
    .em-lcd { background: var(--ep-lcd); color: var(--ep-lcd-text); border-radius: var(--ep-r-sm);
      padding: 7px 10px 8px; font-variant-numeric: tabular-nums; box-shadow: inset 0 1px 3px rgba(0,0,0,.35); }
    .em-big { font-size: var(--ep-fs-hero); font-weight: 600; letter-spacing: -0.6px; line-height: 1.1; }
    .em-sub { font-size: var(--ep-fs-meta); margin-top: 3px; opacity: .85; }
    .em-sub .metric-sep, .rx-sub .metric-sep { color: inherit; opacity: .6; margin: 0 5px; }
    .rx-badge { margin-left: auto; font-size: 9px; font-weight: 600; padding: 1px 6px;
      border-radius: var(--ep-r-pill); background: var(--ep-badge-bg); color: var(--ep-badge-fg); }
    .rx-main { display: flex; align-items: flex-end; justify-content: space-between; gap: 8px; margin-top: 2px; }
    .rx-state { display: flex; align-items: center; gap: 7px; font-size: var(--ep-fs-sub); font-weight: 600; }
    .rx.nt .rx-state { color: #22c55e; }
    .rx.vt .rx-state { color: #ef4444; }
    .rx.unk .rx-state { color: var(--ep-text-dim); font-size: var(--ep-fs-meta); }
    .rx-led { width: 9px; height: 9px; border-radius: 50%; background: var(--ep-mlever-off); flex-shrink: 0; }
    .rx.nt .rx-led { background: #22c55e; }
    .rx-cd { text-align: right; }
    .rx-cd-lbl { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); }
    .rx-cd-val { font-size: var(--ep-fs-sub); font-weight: 600; color: var(--ep-text); font-variant-numeric: tabular-nums; }
    .rx-sub { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); font-variant-numeric: tabular-nums; }
    /* v5.8.1 (F2): registr T1/T2 je značka v displeji (jako šipka na elektroměru),
       pod displejem pruhy fází, denní osa je uvnitř přijímače. */
    .lcd-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
    .lcd-reg { display: flex; gap: 10px; font-size: var(--ep-fs-micro); font-weight: 700; letter-spacing: .5px;
      padding-top: 4px; flex-shrink: 0; }
    .lcd-reg span { opacity: .32; position: relative; padding-left: 9px; }
    .lcd-reg span.on { opacity: 1; }
    .lcd-reg span.on::before { content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
      border-left: 6px solid currentColor; border-top: 4px solid transparent; border-bottom: 4px solid transparent; }
    .em { container-type: inline-size; }
    .ph { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: 9px; }
    .ph-c { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .ph b { font-size: var(--ep-fs-micro); font-weight: 700; letter-spacing: .3px; flex-shrink: 0; }
    .ph b.l1 { color: var(--ep-l1); } .ph b.l2 { color: var(--ep-l2); } .ph b.l3 { color: var(--ep-l3); }
    .ph .trk { flex: 1; min-width: 16px; height: 6px; border-radius: var(--ep-r-pill);
      background: rgba(127,127,127,.2); position: relative; overflow: hidden; }
    .ph .trk i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: var(--ep-r-pill); }
    .ph .trk.l1 i { background: var(--ep-l1); } .ph .trk.l2 i { background: var(--ep-l2); }
    .ph .trk.l3 i { background: var(--ep-l3); }
    .ph.est .trk i { opacity: .55; }
    .ph-gap { flex: 1; }
    .ph .v { font-size: var(--ep-fs-meta); color: var(--ep-text-mid); text-align: right;
      font-variant-numeric: tabular-nums; flex-shrink: 0; white-space: nowrap; }
    .ph .v .kw { color: var(--ep-text); }
    .ph .v.hot, .ph .v.hot .kw { color: var(--warning-color, #f59e0b); }
    /* výkon · proud se do tří sloupců na úzkém elektroměru nevejde → řádky */
    @container (max-width: 480px) { .ph { grid-template-columns: 1fr; gap: 5px; } }
    .rx-subrow { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; flex-wrap: wrap; }
    .rx-left { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); font-variant-numeric: tabular-nums; white-space: nowrap; }
    .rx-tl { margin-top: auto; padding-top: 4px; }
    .rx-tl .timeline-bar { margin-bottom: 0; }
    .rx-ticks { position: relative; height: 12px; margin-top: 5px; font-size: 9px; color: var(--ep-mprint);
      font-variant-numeric: tabular-nums; }
    .rx-ticks span { position: absolute; top: 0; transform: translateX(-50%); }
    .rx-ticks span:first-child { transform: none; }
    .rx-ticks span:last-child { transform: translateX(-100%); }
    .rx-note { font-size: var(--ep-fs-micro); color: var(--warning-color, #f59e0b); line-height: 1.4; }

    /* ── rozvaděč pod krytem: kryt, výřez na každou řadu, záslepky ── */
    .board { position: relative; background: var(--ep-cover); border: 1px solid var(--ep-cover-edge);
      border-radius: var(--ep-r-md); padding: 16px 12px; margin-bottom: 12px; box-shadow: var(--ep-shadow); }
    .board .scr { position: absolute; width: 6px; height: 6px; border-radius: 50%;
      background: var(--ep-cover-edge); box-shadow: inset 0 0 0 1.5px rgba(0,0,0,.12); }
    .scr.tl { top: 5px; left: 5px; } .scr.tr { top: 5px; right: 5px; }
    .scr.bl { bottom: 5px; left: 5px; } .scr.br { bottom: 5px; right: 5px; }
    /* Celý rozvaděč v jedné řadě se na úzkém dashboardu nesmí zmáčknout pod
       čitelnou šířku — výřez se radši odroluje, jako když se po liště díváš. */
    .cutout { background: var(--ep-cutout); border-radius: var(--ep-r-sm); padding: 5px 6px;
      overflow-x: auto; scrollbar-width: thin; box-shadow: inset 0 2px 4px rgba(0,0,0,.45); }
    .cutout + .cutout { margin-top: 12px; }
    /* v5.7.1: lišta pokračuje mimo výřez — okraj na té straně vybledne. */
    .cutout.fade-r { -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
      mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
    .cutout.fade-l { -webkit-mask-image: linear-gradient(to right, transparent, #000 28px);
      mask-image: linear-gradient(to right, transparent, #000 28px); }
    .cutout.fade-l.fade-r {
      -webkit-mask-image: linear-gradient(to right, transparent, #000 28px, #000 calc(100% - 28px), transparent);
      mask-image: linear-gradient(to right, transparent, #000 28px, #000 calc(100% - 28px), transparent); }
    .cut-row { display: flex; gap: 3px; min-width: min-content; }
    .xm-blank { flex: none; height: 128px; border-radius: 2px; background: var(--ep-cover);
      box-shadow: inset 0 0 0 1px var(--ep-cover-edge); position: relative; }
    .xm-blank::after { content: ''; position: absolute; left: 30%; right: 30%; top: 50%; height: 14px;
      margin-top: -7px; background: repeating-linear-gradient(180deg, var(--ep-cover-edge) 0 1px, transparent 1px 4px); }

    /* ── modul: SVG tělo + HTML překryv ──
       Barvy jen přes třídy: var() v SVG atributu fill="…" se nevyhodnotí. */
    .xm { flex: none; position: relative; height: 128px; border-radius: 3px; cursor: pointer;
      box-shadow: 0 1px 2px rgba(0,0,0,.4); }
    ha-card.theme-auto .xm { box-shadow: 0 1px 2px rgba(0,0,0,.18); }
    .xm:hover { outline: 1px solid var(--ep-accent); outline-offset: 1px; }
    .xm:focus-visible, .xm.pick { outline: 2px solid var(--ep-accent); outline-offset: 1px; }
    .xm-svg { position: absolute; left: 0; top: 0; overflow: visible; }
    .xm-body { fill: var(--ep-mbody); }
    .xm-shoulder { fill: var(--ep-mshoulder); }
    .xm-slot { fill: var(--ep-mslot); }
    /* Červená páčka = zapnuto je konvence evropských jističů (červené pole
       znamená "pod napětím") a je to vědomá výjimka z pravidla balíčku A
       "červená = vysoký tarif". Nepřebarvovat. Stav nese i poloha páčky. */
    .xm-lever { fill: #d4423c; transition: fill .18s; }
    .xm.off .xm-lever { fill: var(--ep-mlever-off); }
    .xm-grip { fill: rgba(0,0,0,.28); }
    .xm-tie { fill: var(--ep-mtie); }
    .xm-lv { transition: transform .18s ease-in-out; }
    .xm.off .xm-lv { transform: translateY(var(--xm-dy)); }
    @media (prefers-reduced-motion: reduce) { .xm-lv, .xm-lever { transition: none; } }
    .xm-print { fill: var(--ep-mprint); font: 700 7px Roboto, system-ui, sans-serif; }
    .xm-disp { fill: var(--ep-mdisp); }
    .xm-fill { fill: var(--ep-fillc); opacity: .28; }
    .xm-fill-top { fill: var(--ep-fillc); }
    .xm-spark { fill: none; stroke: var(--ep-mod-dim); stroke-width: 1.1; opacity: .45; }
    .xm.off .xm-spark { opacity: .18; }
    .xm-label { fill: var(--ep-mlabel); }
    ha-card.theme-auto .xm-label { stroke: var(--ep-mlow); stroke-width: 1; }
    .xm-ph.l1 { fill: var(--ep-l1); }
    .xm-ph.l2 { fill: var(--ep-l2); }
    .xm-ph.l3 { fill: var(--ep-l3); }
    .xm-ph.none { fill: var(--ep-mlow); }
    .xm.off .xm-ph { opacity: .35; }
    .xm-lcd { fill: var(--ep-lcd); }
    .xm-led { fill: var(--ep-mprint); opacity: .6; }

    .xt { position: absolute; pointer-events: none; font-variant-numeric: tabular-nums; }
    .xt-pos { left: 4px; top: 2px; font-size: 8.5px; font-weight: 700; color: var(--ep-mod-dim); }
    .xt-rate { right: 4px; top: 2px; font-size: 8px; font-weight: 700; color: var(--ep-mprint);
      display: flex; align-items: center; gap: 2px; }
    .xt-rate.meter { right: 14px; }
    .xm-lock { --mdc-icon-size: 10px; color: var(--warning-color, #f59e0b); display: flex; }
    .xt-w { left: 0; right: 0; top: 63px; text-align: center; font-size: 10.5px; font-weight: 700;
      color: var(--ep-mod-text); letter-spacing: -0.2px; white-space: nowrap; }
    .xt-w .a3 { font-weight: 500; font-size: 9.5px; color: var(--ep-mod-dim); }
    .xt-w2 { left: 0; right: 0; top: 64px; text-align: center; font-size: 8.5px; color: var(--ep-mod-dim); }
    .xt-lcd { left: 8px; right: 8px; top: 22px; color: var(--ep-lcd-text); overflow: hidden; }
    .xt-lcd .big { font-size: 12px; font-weight: 600; letter-spacing: -0.3px; white-space: nowrap; }
    .xt-lcd .sm { font-size: 7.5px; opacity: .8; white-space: nowrap; margin-top: 1px; }
    .xt-nm { left: 4px; right: 4px; top: 94px; height: 21px; display: flex; align-items: center;
      justify-content: center; text-align: center; font-size: 8.5px; line-height: 1.2; color: var(--ep-mod-text); }
    /* Slovo se láme jen tehdy, když se samo nevejde — jinak "Koupeln/a". */
    .xt-nm span { overflow: hidden; overflow-wrap: break-word; word-break: normal; hyphens: manual;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .xt-ph { top: 115px; transform: translateX(-50%); font-size: 7.5px; font-weight: 700; letter-spacing: .3px; }
    .xt-ph.l1 { color: var(--ep-l1); }
    .xt-ph.l2 { color: var(--ep-l2); }
    .xt-ph.l3 { color: var(--ep-l3); }
    .xm.off .xt-w, .xm.off .xt-nm { opacity: .45; }
    /* 0 W na zapnutém okruhu je platný údaj, jen tlumený; "?" = senzor
       neodpovídá — to je varování, proto amber. */
    .xt-w.idle, .xt-lcd.idle .big { color: var(--ep-mod-dim); font-weight: 500; }
    .xt-w.nodata, .xt-lcd.nodata .big { color: var(--warning-color, #f59e0b); }
    .xm.nodata .xm-disp { stroke: var(--warning-color, #f59e0b); stroke-width: 1px; stroke-dasharray: 2 2; }
    /* úroveň detailu: pod 44 px pozice potisk a vedlejší údaje ustoupí */
    .lod-s .xt-rate .r { display: none; }
    /* Kritický okruh na střední šířce: zámek má přednost před potiskem,
       oba se vedle čísla pozice nevejdou. */
    .lod-m .xt-rate.crit .r { display: none; }
    .lod-s .xt-w { font-size: 9.5px; }
    .lod-s .xt-nm { font-size: 8px; left: 3px; right: 3px; }
    .lod-m .xt-nm { font-size: 8px; }
    .lod-s .xt-lcd { left: 6px; right: 6px; }
    .lod-s .xt-lcd .lbl { display: none; }

    /* ── detail pod lištou ── */
    .rail-detail { margin-bottom: 12px; border-radius: var(--ep-r-md); border: 1px solid var(--ep-border);
      background: var(--ep-surface-2); padding: 12px 14px; }
    .rd-hint { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); text-align: center;
      padding: 8px 0; line-height: 1.7; }
    .rd-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .rd-num { font-size: var(--ep-fs-micro); font-weight: 700; padding: 2px 6px;
      border-radius: var(--ep-r-sm); background: var(--ep-accent-bg); color: var(--ep-accent);
      font-variant-numeric: tabular-nums; }
    .rd-name { font-size: var(--ep-fs-body); font-weight: 500; flex: 1; color: var(--ep-text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .rd-graph { margin-top: 8px; }
    .rd-graph .sparkline-wrap { height: 74px; }

    .g-bar { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
    .g-spacer { flex: 1; }
    /* potvrzení přepnutí přímo v kartě (view: panel) */
    .sw-ask { display: inline-flex; gap: 6px; flex-shrink: 0; }
    .sw-ask button { font: inherit; font-size: var(--ep-fs-meta); font-weight: 500; padding: 4px 10px;
      border-radius: var(--ep-r-sm); cursor: pointer; position: relative; white-space: nowrap; }
    .sw-ask button::before { content: ''; position: absolute; inset: -6px 0; }
    .sw-no { background: transparent; border: 1px solid var(--ep-border2); color: var(--ep-text-mid); }
    .sw-yes { background: var(--ep-accent); border: 1px solid transparent; color: var(--ep-bg); font-weight: 600; }
    .sw-ask.sm button { font-size: var(--ep-fs-micro); padding: 3px 8px; }
    .g-btn { font: inherit; font-size: var(--ep-fs-micro); font-weight: 500; padding: 4px 10px;
      border: 1px solid var(--ep-border2); border-radius: var(--ep-r-sm); background: transparent;
      color: var(--ep-text-dim); cursor: pointer; }
    .g-btn:hover { background: var(--ep-accent-bg); color: var(--ep-accent); }
    .g-chk { display: flex; align-items: center; gap: 6px; font: inherit;
      font-size: var(--ep-fs-micro); color: var(--ep-text-dim); cursor: pointer;
      background: none; border: none; padding: 0; }
    .g-chk .box { width: 26px; height: 15px; border-radius: var(--ep-r-pill);
      background: var(--ep-text-faint); position: relative; transition: background .18s; }
    .g-chk .box::after { content: ''; position: absolute; top: 2.5px; left: 2.5px;
      width: 10px; height: 10px; border-radius: 50%; background: #fff; transition: left .18s; }
    .g-chk.on { color: var(--ep-accent); }
    .g-chk.on .box { background: var(--ep-accent); }
    .g-chk.on .box::after { left: 13.5px; }
    .spark-win-switch.inline { margin: 0; flex: 0 0 auto; width: auto; gap: 3px; }
    .spark-win-switch.inline .spark-win-btn { flex: 0 0 auto; padding: 4px 10px; }

    /* ── 3f detail: L1/L2/L3 vedle sebe na společném měřítku ── */
    .ph3-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; margin-top: 8px; }
    @container (max-width: 520px) { .ph3-grid { grid-template-columns: 1fr; } }
    .ph3-cell { background: var(--ep-bg); border: 1px solid var(--ep-border);
      border-radius: var(--ep-r-md); padding: 9px 10px; position: relative; overflow: hidden; }
    .ph3-cell::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; }
    .ph3-cell.l1::before { background: var(--ep-l1); }
    .ph3-cell.l2::before { background: var(--ep-l2); }
    .ph3-cell.l3::before { background: var(--ep-l3); }
    .ph3-head { display: flex; align-items: baseline; justify-content: space-between; }
    .ph3-lbl { font-size: var(--ep-fs-micro); font-weight: 700; letter-spacing: .9px; }
    .ph3-cell.l1 .ph3-lbl { color: var(--ep-l1); }
    .ph3-cell.l2 .ph3-lbl { color: var(--ep-l2); }
    .ph3-cell.l3 .ph3-lbl { color: var(--ep-l3); }
    .ph3-pct { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); font-variant-numeric: tabular-nums; }
    .ph3-val { font-size: var(--ep-fs-sub); font-weight: 600; letter-spacing: -0.3px;
      margin-top: 1px; color: var(--ep-text); font-variant-numeric: tabular-nums; }
    .ph3-sub { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); margin-top: 1px;
      font-variant-numeric: tabular-nums; }
    .ph3-track { height: 3px; background: var(--ep-border); border-radius: var(--ep-r-pill);
      overflow: hidden; margin: 7px 0 3px; }
    .ph3-track i { display: block; height: 100%; border-radius: var(--ep-r-pill); }
    .ph3-spark { width: 100%; height: 44px; display: block; overflow: hidden; }
    .ph3-note { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); margin-top: 8px; text-align: center; }

    /* ── porovnání víc modulů ── */
    .cmp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; }
    .cmp-grid.tri { grid-template-columns: repeat(3, 1fr); }
    @container (max-width: 560px) { .cmp-grid.tri { grid-template-columns: 1fr; } }
    .cmp-cell { background: var(--ep-bg); border: 1px solid var(--ep-border);
      border-radius: var(--ep-r-md); padding: 9px 10px; }
    .cmp-head { display: flex; align-items: baseline; gap: 6px; margin-bottom: 2px; }
    .cmp-num { font-size: 9px; font-weight: 700; color: var(--ep-accent); font-variant-numeric: tabular-nums; }
    .cmp-name { font-size: var(--ep-fs-meta); color: var(--ep-text-mid); flex: 1;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .cmp-val { font-size: var(--ep-fs-meta); font-weight: 600; color: var(--ep-text);
      font-variant-numeric: tabular-nums; }
    .cmp-scale { font-size: 9px; color: var(--ep-text-dim); margin-bottom: 2px;
      font-variant-numeric: tabular-nums; }
    .cmp-ph { font-size: 9px; font-weight: 700; letter-spacing: .3px; padding: 1px 4px;
      border-radius: var(--ep-r-sm); flex-shrink: 0; }
    .cmp-ph.l1 { background: rgba(139,126,232,.18); color: var(--ep-l1); }
    .cmp-ph.l2 { background: rgba(69,184,172,.18); color: var(--ep-l2); }
    .cmp-ph.l3 { background: rgba(91,141,239,.18); color: var(--ep-l3); }
    .cmp-cell .ph3-spark { height: 48px; }
    .cmp-plain .sparkline-wrap { height: 48px; margin-top: 0; }

    /* ── zařízení za jističem ── */
    .dev-list .device-row, .dev-ph .device-row { min-height: 34px; }
    .dev-list .device-group-label { padding-left: 0; }
    .dev-list .device-row.channel { padding-left: 0; }
    .status-dot.doc { background: transparent; border: 1.5px solid var(--ep-neutral); border-radius: 1.5px; }
    .device-name small, .rd-name small { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); margin-left: 8px; }
    .dev-ph { margin-top: 12px; }
    .dev-phl { font-size: var(--ep-fs-micro); font-weight: 700; color: var(--ep-text-dim); margin-top: 8px; }
    .dev-ph .dev-phl { margin-top: 0; }
    .dev-phl.l1, .dc-p b.l1 { color: var(--ep-l1); } .dev-phl.l2, .dc-p b.l2 { color: var(--ep-l2); }
    .dev-phl.l3, .dc-p b.l3 { color: var(--ep-l3); }
    .dev-empty { padding: 12px 0; font-size: var(--ep-fs-meta); line-height: 1.5; color: var(--ep-text-dim); }

    /* ── detail jednoho jističe: zařízení vlevo, měření vpravo ── */
    .rd-two { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 24px; }
    .st { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: 8px 12px; }
    .st span { display: block; font-size: var(--ep-fs-micro); color: var(--ep-text-dim); }
    .st b { font-size: var(--ep-fs-sub); font-weight: 600; color: var(--ep-text); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    .st b.nodata { color: var(--warning-color, #f59e0b); } .st b.off, .st b.idle { color: var(--ep-text-dim); }
    .st + .ph3-grid { margin-top: 12px; }
    .rd-cut { margin-bottom: 10px; padding: 8px 12px; border: 1px solid var(--warning-color, #f59e0b);
      border-radius: var(--ep-r-sm); font-size: var(--ep-fs-meta); line-height: 1.5; color: var(--ep-text); }

    /* ── hledání nad lištou ── */
    .fi, .fi * { box-sizing: border-box; }
    .fi { display: flex; align-items: center; gap: 6px; margin-bottom: 12px; }
    .fi-box { display: flex; align-items: center; gap: 10px; flex: 0 1 240px; height: 34px; padding: 0 10px;
      border: 1px solid var(--ep-border2); border-radius: var(--ep-r-sm); background: var(--ep-bg); cursor: text; }
    .fi-box:focus-within { border-color: var(--ep-accent); }
    .fi-box input { all: unset; flex: 1; min-width: 0; font-size: var(--ep-fs-body); color: var(--ep-text); }
    .fi-box input::placeholder { color: var(--ep-text-dim); }
    .fi-ic { width: 10px; height: 10px; border: 1.5px solid var(--ep-text-dim); border-radius: 50%;
      position: relative; flex-shrink: 0; }
    .fi-ic::after { content: ''; position: absolute; width: 5px; height: 1.5px; background: var(--ep-text-dim);
      right: -5px; bottom: -2px; transform: rotate(45deg); }
    .fi-rooms { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; min-width: 0; }
    .fi-room { font: inherit; font-size: var(--ep-fs-micro); height: 34px; padding: 0 10px; flex-shrink: 0;
      white-space: nowrap; border: 1px solid var(--ep-border2); border-radius: var(--ep-r-sm);
      background: transparent; color: var(--ep-text-mid); cursor: pointer; }
    .fi-room:hover, .fi-room.on { background: var(--ep-accent-bg); color: var(--ep-accent); }
    .fi-room.on { border-color: var(--ep-accent); }
    .fi-room:focus-visible { outline: 2px solid var(--ep-accent); outline-offset: -2px; }
    .fi-res { margin-left: auto; font-size: var(--ep-fs-micro); color: var(--ep-text-dim); text-align: right; flex-shrink: 0; }
    .fi-res b { font-size: var(--ep-fs-body); color: var(--ep-text); font-variant-numeric: tabular-nums; }
    .xm.miss { opacity: .3; }
    .xm.hit { outline: 2px solid var(--ep-accent); outline-offset: 1px; }

    /* ── legenda rozvaděče ──
       Sloupce, ne mřížka: karty jsou různě vysoké a čtou se shora dolů
       v pořadí pozic. */
    .rail-detail.dir { columns: 230px; column-gap: 10px; }
    .dc { break-inside: avoid; margin-bottom: 10px; padding: 4px 10px 8px; background: var(--ep-surface);
      border: 1px solid var(--ep-border); border-radius: var(--ep-r-md); }
    .dc.empty { background: transparent; border: 1px dashed var(--ep-border2); }
    .dc-h { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 8px; width: 100%;
      min-height: 36px; cursor: pointer; }
    .dc-h:focus-visible { outline: 2px solid var(--ep-accent); border-radius: var(--ep-r-sm); }
    .dc-h:hover .dc-n { color: var(--ep-accent); }
    .dc-n { flex: 1; min-width: 0; font-size: var(--ep-fs-body); font-weight: 600; line-height: 1.25; color: var(--ep-text); }
    .dc-n small { display: block; font-size: var(--ep-fs-micro); font-weight: 400; color: var(--ep-text-dim); }
    .dc-e { font-size: var(--ep-fs-meta); color: var(--ep-text-dim); }
    .dc-p { display: grid; grid-template-columns: 22px minmax(0, 1fr); padding: 3px 0; border-top: 1px solid var(--ep-border); }
    .dc-h + .dc-p { border-top: none; }
    .dc-p b { font-size: var(--ep-fs-micro); line-height: 22px; }
    .di { display: flex; align-items: center; gap: 8px; min-height: 22px; }
    .di.dim { opacity: .35; }
    .di-g { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); margin-top: 4px; }
    .di-m { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
    .di-m.on { background: var(--ep-accent); } .di-m.off { background: var(--ep-text-faint); }
    .di-m.doc { border: 1.5px solid var(--ep-neutral); border-radius: 1.5px; }
    .di-m.nodata { border: 1.5px dashed var(--warning-color, #f59e0b); }
    .di-n { flex: 1; min-width: 0; font-size: var(--ep-fs-body); color: var(--ep-text-mid);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .di-r { font-size: var(--ep-fs-micro); color: var(--ep-text-dim); white-space: nowrap; }
    .di-w { font-size: var(--ep-fs-meta); color: var(--ep-text-mid); white-space: nowrap; text-align: right;
      min-width: 34px; font-variant-numeric: tabular-nums; }
    .di-w.idle, .di-w.off { color: var(--ep-text-dim); }
    .di-w.nodata { color: var(--warning-color, #f59e0b); font-weight: 700; }

    @container (max-width: 640px) {
      .fi { flex-wrap: wrap; }
      .fi-box, .fi-rooms { flex: 1 1 100%; }
      .fi-box, .fi-room { height: 40px; }
      .rd-two { grid-template-columns: 1fr; gap: 16px; }
      .rd-head { flex-wrap: wrap; }
    }
  `;
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_config", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_expanded", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_showTomorrow", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_scheduleExpanded", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_scheduleTab", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_costsPeriod", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_sparkWindowHours", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_panelPick", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_panelSharedY", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_panelCompare", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_find", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_findRoom", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_pendingSwitch", 2);
__decorateClass([
  r()
], ElectricityPanelCard.prototype, "_boardInner", 2);
ElectricityPanelCard = __decorateClass([
  t("electricity-panel-card")
], ElectricityPanelCard);
window["customCards"] ?? (window["customCards"] = []);
window["customCards"].push({
  type: "electricity-panel-card",
  name: "Electricity Panel Card",
  description: `Circuit breaker panel — power, current, daily energy, HDO tariff (v${EP_VERSION})`,
  preview: false
});
console.info(`%c electricity-panel-card %c v${EP_VERSION} `, "background:#22c55e;color:#fff;font-weight:bold", "background:#1f2937;color:#22c55e");
export {
  ElectricityPanelCard
};
