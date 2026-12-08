(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:f,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,h=globalThis,g=h.trustedTypes,_=g?g.emptyScript:``,v=h.reactiveElementPolyfillSupport,y=(e,t)=>e,b={toAttribute(e,t){switch(t){case Boolean:e=e?_:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},x=(e,t)=>!l(e,t),S={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol(`metadata`),h.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=S){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??S}static _$Ei(){if(this.hasOwnProperty(y(`elementProperties`)))return;let e=m(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(y(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y(`properties`))){let e=this.properties,t=[...f(e),...p(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?b:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?b:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??x)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};C.elementStyles=[],C.shadowRootOptions={mode:`open`},C[y(`elementProperties`)]=new Map,C[y(`finalized`)]=new Map,v?.({ReactiveElement:C}),(h.reactiveElementVersions??=[]).push(`2.1.2`);var w=globalThis,ee=e=>e,T=w.trustedTypes,te=T?T.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ne=`$lit$`,E=`lit$${Math.random().toFixed(9).slice(2)}$`,D=`?`+E,re=`<${D}>`,O=document,k=()=>O.createComment(``),A=e=>e===null||typeof e!=`object`&&typeof e!=`function`,j=Array.isArray,ie=e=>j(e)||typeof e?.[Symbol.iterator]==`function`,ae=`[ 	
\f\r]`,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,oe=/-->/g,se=/>/g,N=RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ce=/'/g,le=/"/g,ue=/^(?:script|style|textarea|title)$/i,de=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),P=de(1),fe=de(2),F=Symbol.for(`lit-noChange`),I=Symbol.for(`lit-nothing`),pe=new WeakMap,L=O.createTreeWalker(O,129);function me(e,t){if(!j(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return te===void 0?t:te.createHTML(t)}var he=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=M;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===M?c[1]===`!--`?o=oe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=N):(ue.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=N):o=se:o===N?c[0]===`>`?(o=i??M,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?N:c[3]===`"`?le:ce):o===le||o===ce?o=N:o===oe||o===se?o=M:(o=N,i=void 0);let d=o===N&&e[t+1].startsWith(`/>`)?` `:``;a+=o===M?n+re:l>=0?(r.push(s),n.slice(0,l)+ne+n.slice(l)+E+d):n+E+(l===-2?t:d)}return[me(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},R=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=he(t,n);if(this.el=e.createElement(l,r),L.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=L.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ne)){let t=u[o++],n=i.getAttribute(e).split(E),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?_e:r[1]===`?`?ve:r[1]===`@`?ye:V}),i.removeAttribute(e)}else e.startsWith(E)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(ue.test(i.tagName)){let e=i.textContent.split(E),t=e.length-1;if(t>0){i.textContent=T?T.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],k()),L.nextNode(),c.push({type:2,index:++a});i.append(e[t],k())}}}else if(i.nodeType===8){if(i.data===D)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(E,e+1))!==-1;)c.push({type:7,index:a}),e+=E.length-1}}a++}}static createElement(e,t){let n=O.createElement(`template`);return n.innerHTML=e,n}};function z(e,t,n=e,r){if(t===F)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=A(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=z(e,i._$AS(e,t.values),i,r)),t}var ge=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??O).importNode(t,!0);L.currentNode=r;let i=L.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new B(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new be(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=L.nextNode(),a++)}return L.currentNode=O,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},B=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=z(this,e,t),A(e)?e===I||e==null||e===``?(this._$AH!==I&&this._$AR(),this._$AH=I):e!==this._$AH&&e!==F&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ie(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==I&&A(this._$AH)?this._$AA.nextSibling.data=e:this.T(O.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=R.createElement(me(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ge(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=pe.get(e.strings);return t===void 0&&pe.set(e.strings,t=new R(e)),t}k(t){j(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(k()),this.O(k()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ee(e).nextSibling;ee(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=I,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=I}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=z(this,e,t,0),a=!A(e)||e!==this._$AH&&e!==F,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=z(this,r[n+o],t,o),s===F&&(s=this._$AH[o]),a||=!A(s)||s!==this._$AH[o],s===I?e=I:e!==I&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},_e=class extends V{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===I?void 0:e}},ve=class extends V{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==I)}},ye=class extends V{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=z(this,e,t,0)??I)===F)return;let n=this._$AH,r=e===I&&n!==I||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==I&&(n===I||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},be=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){z(this,e)}},xe={M:ne,P:E,A:D,C:1,L:he,R:ge,D:ie,V:z,I:B,H:V,N:ve,U:ye,B:_e,F:be},Se=w.litHtmlPolyfillSupport;Se?.(R,B),(w.litHtmlVersions??=[]).push(`3.3.3`);var Ce=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new B(t.insertBefore(k(),e),e,void 0,n??{})}return i._$AI(e),i},H=globalThis,U=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ce(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};U._$litElement$=!0,U.finalized=!0,H.litElementHydrateSupport?.({LitElement:U});var we=H.litElementPolyfillSupport;we?.({LitElement:U}),(H.litElementVersions??=[]).push(`4.2.2`);var Te={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ee=e=>(...t)=>({_$litDirective$:e,values:t}),De=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Oe={},W=Ee(class extends De{constructor(){super(...arguments),this.ot=Oe}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((e,t)=>e===this.ot[t]))return F}else if(this.ot===t)return F;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),ke=Symbol.for(``),Ae=e=>{if(e?.r===ke)return e?._$litStatic$},G=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but\n            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:ke}),je=new Map,Me=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Ae(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=je.get(e))===void 0&&(o.raw=o,je.set(e,t=o)),n=s}return e(t,...n)})(P),Ne=[G`h1`,G`h2`,G`h3`,G`h4`,G`h5`,G`h6`],Pe=/^<!-- spec-baking:(?:acceptance-criteria:(?:start|end)|criterion I[1-9][0-9]*) -->$/;function K(e,t=e=>e){let n=/(`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))/g,r=[],i=0;for(let a of e.matchAll(n)){let[n,,o,s,c,l]=a;r.push(t(e.slice(i,a.index))),r.push(l?P`<a href=${l} target="_blank" rel="noopener noreferrer">${t(c)}</a>`:o?P`<code>${o}</code>`:P`<strong>${t(s)}</strong>`),i=a.index+n.length}return r.push(t(e.slice(i))),r}function q(e,t=!1,n=K){let r=[],i=e.replace(/\r\n/g,`
`).split(`
`);for(let e=0;e<i.length;){let a=i[e++];if(!a.trim()||t&&Pe.test(a))continue;let o=/^( {0,3})(`{3,}|~{3,})/.exec(a),s=/^(?:(#{1,6}) |🔎 )(.*)$/.exec(a),c=/^(?:([-*])|(\d+)\.) (.*)$/.exec(a);if(o){let t=[],n=RegExp(`^ {0,3}${o[2][0]}{${o[2].length},}\\s*$`);for(;e<i.length&&!n.test(i[e]);)t.push(i[e++]);e++,r.push(P`<pre><code>${t.join(`
`)}</code></pre>`)}else if(s){let e=Ne[(t&&s[1]?.length||3)-1];r.push(Me`<${e}>${n(s[2])}</${e}>`)}else if(c){let t=[P`<li>${n(c[3])}</li>`],a=c[1]?/^[-*] (.*)$/:/^\d+\. (.*)$/;for(let r;r=a.exec(i[e]??``);e++)t.push(P`<li>${n(r[1])}</li>`);r.push(c[1]?P`<ul>${t}</ul>`:P`<ol start=${Number(c[2])}>${t}</ol>`)}else if(a.startsWith(`>`)){let o=[a.replace(/^> ?/,``)];for(;i[e]?.startsWith(`>`);)o.push(i[e++].replace(/^> ?/,``));r.push(P`<blockquote>${q(o.join(`
`),t,n)}</blockquote>`)}else r.push(P`<p>${n(a)}</p>`)}return P`<div class="markdown">${r}</div>`}var Fe=class extends U{static properties={snapshot:{attribute:!1},submission:{attribute:!1},busy:{attribute:!1},submitDecision:{attribute:!1},draft:{state:!0},draftValue:{state:!0},draftBoundary:{state:!0},dialogError:{state:!0},saving:{state:!0}};createRenderRoot(){return this}updated(){let e=this.chat?.version;if(e!==this.lastThreadVersion){this.lastThreadVersion=e;let t=this.querySelector(`#clarification-thread`);t.scrollTop=t.scrollHeight}}get chat(){let{action:e,id:t}=this.draft??{},n=e===`concern`;if(!n&&e!==`clarify`)return null;let r=this.snapshot,i=(n?r.concerns:r.clarifications[t])??[],a=r.active?r.pending_concern??r.pending_clarification??this.submission?.event:null,o=a?.action===e&&a.id===t?a.question:null,s=r.active&&(n||r.actions[t]?.includes(e));return{exchanges:i,question:o,available:s,status:s?this.busy&&!o?`Waiting for the agent…`:``:n?`Resume the review in chat to send another message.`:`Clarification is no longer available for this issue.`,label:n?`Conversation about review concerns`:`Clarification conversation`,version:JSON.stringify([e,t,i,o])}}async open(e,t={}){let{id:n}=t,r=this.snapshot,i=r.clarifications[n]?.length||r.pending_clarification?.id===n||this.submission?.event.action===`clarify`&&this.submission.event.id===n,[a,o,s]={edit:[`Edit ${n}`,`Revised decision`,t.decision],defer:[`Mark out of scope ${n}`,`Reason`,``],clarify:[`Clarify ${n}`,`Clarification request`,i?``:`Please clarify ${n}, I don't understand`],concern:[`Raise a concern`,`What did the review miss?`,``]}[e],c={action:e,id:n,revision:r.revision,title:a,label:o};this.draft=c,this.draftValue=s,this.draftBoundary=``,this.dialogError=``,this.saving=!1,await this.updateComplete,this.draft===c&&this.isConnected&&(this.querySelector(`#action-dialog`).showModal(),this.querySelector(`#action-value`).focus())}closeDialog(){this.querySelector(`#action-dialog`).close()}resetDialog(e){e.currentTarget.open||(this.draft=null,this.saving=!1)}async saveDialog(e){if(e.preventDefault(),!this.draft||this.saving)return;let t=this.draft,{action:n,id:r,revision:i}=t,a=n===`clarify`||n===`concern`,o=this.draftValue.trim(),s={edit:{decision:o},clarify:{question:o},concern:{question:o},defer:{reason:o,boundary:this.draftBoundary.trim()}}[n],c=this.querySelector(`#action-dialog`),l=()=>this.draft===t&&c.open;this.saving=!0,this.dialogError=``;try{if(Object.values(s).some(e=>!e))throw Error(`Complete the required fields.`);if(await this.submitDecision({action:n,id:r,...s},a?this.snapshot.revision:i),!l())return;a?(this.draftValue.trim()===o&&(this.draftValue=``),this.querySelector(`#action-value`).focus()):c.close()}catch(e){l()&&(this.dialogError=e.message)}finally{this.draft===t&&(this.saving=!1)}}renderThread(e){return P`
      <div id="clarification-thread" class="clarification-thread" role="log" aria-label=${e?.label??I}
        ?hidden=${!e?.exchanges.length&&!e?.question}>
        ${W([e?.version],()=>{if(!e)return I;let t=e=>P`<div class="clarification-message user"><strong>You</strong><p>${e}</p></div>`;return P`
            ${e.exchanges.map(e=>P`
              ${t(e.question)}
              <div class="clarification-message agent"><strong>Agent</strong>${q(e.answer)}</div>
            `)}
            ${e.question?P`
              ${t(e.question)}
              <div class="clarification-message agent">
                <strong>Agent</strong>
                <span class="clarification-loader" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="sr-only">Waiting for a reply…</span>
              </div>
            `:I}
          `})}
      </div>
    `}render(){let e=this.draft,t=this.chat,n=e?.action===`defer`;return P`
      <dialog id="action-dialog" aria-labelledby="action-title" @close=${this.resetDialog}>
        <form class="dialog-form" @submit=${this.saveDialog}>
          <h2 id="action-title">${e?.title}</h2>
          ${this.renderThread(t)}
          <label for="action-value">${e?.action===`concern`&&t?.exchanges.length?`Follow-up message`:e?.label}</label>
          <textarea id="action-value" rows=${t?3:6} required ?readonly=${t&&!t.available}
            .value=${this.draftValue??``} @input=${e=>{this.draftValue=e.target.value}}></textarea>
          <div ?hidden=${!n}>
            <label for="action-boundary">Boundary</label>
            <textarea id="action-boundary" rows="4" placeholder="How will in-scope behavior proceed independently?"
              ?required=${n} .value=${this.draftBoundary??``}
              @input=${e=>{this.draftBoundary=e.target.value}}></textarea>
          </div>
          <p class="clarification-status" role="status" ?hidden=${!t?.status}>${t?.status}</p>
          <p class="form-error" role="alert" ?hidden=${!this.dialogError}>${this.dialogError}</p>
          <div class="dialog-actions">
            <button type="button" @click=${this.closeDialog}>${t?`Close`:`Cancel`}</button>
            <button type="submit" class="primary" ?disabled=${this.saving||t&&(!t.available||this.busy)}>
              ${t?`Send`:`Save decision`}
            </button>
          </div>
        </form>
      </dialog>
    `}};customElements.define(`review-action-dialog`,Fe);var{I:Ie}=xe,Le=e=>e,Re=()=>document.createComment(``),J=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new Ie(r.insertBefore(Re(),i),r.insertBefore(Re(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Le(e).nextSibling;Le(r).insertBefore(e,i),e=t}}}return n},Y=(e,t,n=e)=>(e._$AI(t,n),e),ze={},Be=(e,t=ze)=>e._$AH=t,Ve=e=>e._$AH,He=e=>{e._$AR(),e._$AA.remove()},Ue=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},We=Ee(class extends De{constructor(e){if(super(e),e.type!==Te.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=Ve(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=Y(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=Y(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=Y(i[d],a[m]),J(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=Y(i[f],a[p]),J(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=Ue(o,p,m),u=Ue(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=J(e,i[d]);Y(t,a[p]),c[p]=t}else c[p]=Y(n,a[p]),J(e,i[d],n),i[t]=null;p++}else He(i[f]),f--}else He(i[d]),d++;for(;p<=m;){let t=J(e,c[m+1]);Y(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&He(e)}return this.ut=o,Be(e,c),F}});function Ge(e){let t=e.source?.requirements??[],n=new Set(t.map(e=>e.id)),r=new Map;function i(e){return r.has(e)||r.set(e,{id:`function:${e}`,title:e,status:`function`,parents:[],links:[]}),r.get(e).id}let a=t.map(e=>({id:e.id,title:e.text,status:`source-requirement`,parents:[],links:[{from:i(e.function),kind:`group`}],requirement:e})),o=Object.entries(e.records).map(([t,r])=>{let{issue:a,resolution:o,applied:s,recheck:c,previous:l}=r,u=o?.requirement_changes??a.requirement_changes??[],d=[...new Set(u.map(e=>e.id).filter(e=>n.has(e)))],f=d.map(e=>({from:e,kind:`affects`}));return e.source&&a.function&&!f.length&&!a.depends_on.length&&f.push({from:i(a.function),kind:`group`}),{id:t,status:c?`needs-recheck`:o?.status??`provisional`,parents:a.depends_on,links:f,affects:d,blocked:a.depends_on.some(t=>!e.records[t]?.applied),title:a.title,decision:o?.decision??a.recommendation,issue:a,resolution:o,applied:s,previous:l}}).sort((e,t)=>e.id.localeCompare(t.id,void 0,{numeric:!0}));return[...r.values(),...a,...o]}function Ke(e){return e.status===`source-requirement`?`From source spec`:e.status===`function`?`Function`:e.status===`needs-recheck`?`Needs reassessment`:e.status}function qe(e,t){let n=new Map;n.set(``,0);function r(e){if(n.has(e))return n.get(e);let i=Math.max(...t.get(e).map(r))+1;return n.set(e,i),i}let i=[[{id:``,parents:[],decision:`Spec review`}]];for(let t of e)(i[r(t.id)]??=[]).push(t);return i}var Je=11.5,Ye=4.15,Xe=12.75,Ze=7.15;function Qe(e,{showFunctions:t=!0,showRequirements:n=!0}={}){let r=e?Ge(e):[],i=r.some(e=>!e.issue),a=r.filter(e=>e.status===`function`?t:e.status!==`source-requirement`||n),o=new Map(t&&!n?r.filter(e=>e.requirement).map(e=>[e.id,e.links[0].from]):[]),s=new Map(a.map(e=>[e.id,e])),c=new Map([[``,[]],...a.map(e=>[e.id,[]])]),l=new Map([[``,[]]]),u=[];for(let e of a){let t=e.parents.filter(e=>s.has(e)).map(e=>({from:e,kind:`prerequisite`}));t.push(...e.links.filter(e=>s.has(e.from)));let n=new Set(e.links.map(e=>o.get(e.from)));n.delete(void 0);for(let e of n)t.push({from:e,kind:`group`});t.length||t.push({from:``,kind:`group`}),l.set(e.id,t.map(e=>e.from));for(let n of t)c.get(n.from).push(e.id),u.push({...n,to:e.id})}let d=qe(a,l),f=Math.max(...d.map(e=>e.length)),p=new Map;return d.forEach((e,t)=>e.forEach((n,r)=>{p.set(n.id,{x:1+Xe*(r+(f-e.length)/2),y:1+Ze*t})})),{nodes:a,byId:s,children:c,parents:l,edges:u,rows:d.length,columns:f,points:p,hasSourceNodes:i}}function $e(e,t){let n=new Map;if(!e?.byId.has(t))return n;let r=et(e.parents,t),i=et(e.children,t);for(let a of e.points.keys()){let e=`unrelated`;a===t?e=`selected`:i.has(a)?e=`dependent`:r.has(a)&&(e=`ancestor`),n.set(a,e)}return n}function et(e,t){let n=new Set,r=[t];for(;r.length;){let t=r.pop();n.has(t)||(n.add(t),r.push(...e.get(t)))}return n}function tt(e,t,n,r){let i=e.querySelector(`canvas`);if(!i||!e.clientWidth||!e.clientHeight)return;let a=i.parentElement,o=Math.min(e.clientWidth,a.clientWidth),s=Math.min(e.clientHeight,a.clientHeight),c=window.devicePixelRatio,l=Math.round(o*c),u=Math.round(s*c);i.width!==l&&(i.width=l),i.height!==u&&(i.height=u),i.style.width=`${o}px`,i.style.height=`${s}px`,i.style.left=`${e.scrollLeft}px`,i.style.top=`${e.scrollTop}px`;let d=i.getContext(`2d`);d.resetTransform(),d.clearRect(0,0,i.width,i.height),d.setTransform(c,0,0,c,-e.scrollLeft*c,-e.scrollTop*c);let f=Number.parseFloat(getComputedStyle(document.documentElement).fontSize),p=getComputedStyle(e),m=p.getPropertyValue(`--graph-selection`).trim(),h=p.getPropertyValue(`--graph-color`).trim(),g=Number(p.getPropertyValue(`--graph-ancestor-opacity`)),_=Number(p.getPropertyValue(`--graph-unrelated-opacity`)),v=new Map,y=a.getBoundingClientRect();function b(e){let t=e.getBoundingClientRect();return{x:t.left-y.left+t.width/2,top:t.top-y.top,bottom:t.bottom-y.top}}for(let e of r)a.contains(e)&&v.set(e.dataset.nodeId,b(e));function x(e){let{x:n,y:r}=t.points.get(e);return v.get(e)??{x:(n+11.5/2)*f,top:r*f,bottom:(r+4.15)*f}}function S(e,t){let n=(e.bottom+t.top)/2;d.moveTo(e.x,e.bottom),d.bezierCurveTo(e.x,n,t.x,n,t.x,t.top)}function C({from:e,to:t}){let r=n.get(e),i=n.get(t);return r===`unrelated`||i===`unrelated`?_:r===`ancestor`||i===`ancestor`?g:1}function w(e,n,r,i){d.globalAlpha=e,d.strokeStyle=n,d.lineWidth=r,d.setLineDash(i?[5,4]:[]),d.beginPath();for(let n of t.edges){if(n.kind===`affects`!==i||C(n)!==e)continue;let t=x(n.to);S(x(n.from),t),!(n.kind===`group`||i)&&(d.moveTo(t.x-3,t.top-6),d.lineTo(t.x,t.top),d.lineTo(t.x+3,t.top-6))}d.stroke()}for(let e of[!1,!0])n.size?(w(_,h,1.6,e),w(g,m,2.8,e),w(1,m,2.8,e)):w(1,h,1.6,e)}var nt=[[[[14,40],[10,64],[22,80]],[[57,16],[46,49],[60,77]],[[101,31],[108,56],[122,82]],[[144,8],[154,38],[166,69]],[[201,20],[192,49],[207,63]],[[251,9],[275,41],[264,63]]],[[[13,56],[11,70],[30,80]],[[49,42],[42,62],[51,76]],[[83,36],[77,53],[95,73]],[[116,26],[122,49],[110,67]],[[144,6],[151,39],[162,64]],[[183,24],[177,44],[192,58]],[[218,16],[214,36],[227,62]],[[254,7],[269,28],[261,53]]]].map(e=>{let t=[];return e.forEach((e,n)=>{let r=n*e.length;e.forEach((i,a)=>{let o=r+a;if(a>0&&t.push([o-1,o]),n===0)return;let s=o-e.length;t.push([s,o]),n%2==0&&a>0&&t.push([s-1,o]),n%2==1&&a<e.length-1&&t.push([s+1,o])})}),{nodes:e.flat(),edges:t}}),rt=class extends U{static properties={active:{type:Boolean}};static styles=o`
    :host {
      display: block;
      position: absolute;
      width: var(--frontier-network-width);
      height: var(--frontier-network-height);
      translate: -50% 0;
      pointer-events: none;
    }
    svg { display: block; width: 100%; height: 100%; }
    g { color: var(--graph-color, #819c8b); }
    g + g { color: var(--muted, #4c6258); }
    path { fill: none; stroke: currentColor; stroke-width: .75; stroke-opacity: .55; }
    circle { fill: currentColor; }
  `;constructor(){super(),this.active=!1,this.visible=!1,this.motion=matchMedia(`(prefers-reduced-motion: reduce)`),this.visibility=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting,this.syncAnimation()})}connectedCallback(){super.connectedCallback(),this.motion.addEventListener(`change`,this.syncAnimation),this.visibility.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.motion.removeEventListener(`change`,this.syncAnimation),this.visibility.disconnect(),this.visible=!1,this.syncAnimation()}firstUpdated(){this.mesh=[...this.renderRoot.querySelectorAll(`g`)].map(e=>({path:e.querySelector(`path`),circles:[...e.querySelectorAll(`circle`)]})),this.drawMesh()}updated(){this.syncAnimation()}syncAnimation=()=>{if(this.mesh&&this.active&&this.visible&&!this.motion.matches){this.frame??=requestAnimationFrame(this.animate);return}cancelAnimationFrame(this.frame),this.frame=void 0,this.motion.matches&&this.mesh&&this.drawMesh()};animate=e=>{this.drawMesh(2*e/1e3),this.frame=requestAnimationFrame(this.animate)};drawMesh(e){nt.forEach(({nodes:t,edges:n},r)=>{let{path:i,circles:a}=this.mesh[r],o=t.map(([t,n],i)=>{if(e===void 0)return[t,n,0];let a=i*1.7+r*2;return[t+Math.sin(e*1.6+a)*5,n+Math.cos(e*1.9+a)*4,(1+Math.sin(e*3.1-t/26))/2]});i.setAttribute(`d`,n.map(([e,t])=>{let[n,r]=o[e],[i,a]=o[t];return`M${n} ${r}L${i} ${a}`}).join(` `)),a.forEach((e,t)=>{let[n,i,a]=o[t];e.setAttribute(`cx`,n),e.setAttribute(`cy`,i),e.setAttribute(`r`,(r===0?2:1.5)+a*.85)})})}render(){return P`
      <svg viewBox="0 0 288 88" preserveAspectRatio="xMidYMin meet">
        ${nt.map(({nodes:e})=>fe`<g><path />${e.map(()=>fe`<circle />`)}</g>`)}
      </svg>
    `}};customElements.define(`frontier-network`,rt);var it=Ee(class extends De{constructor(){super(...arguments),this.key=I}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(Be(e),this.key=t),n}}),at={accept:`Accept`,edit:`Edit`,defer:`Out of scope`,clarify:`Clarify`},ot=/https?:\/\/[^\s<>`\])]+|(?<![\w@./:-])((?:\.{0,2}\/)?(?:[\w.-]+\/)*[\w-]+(?:\.[\w-]+)*\.(?:[chrsR]|[a-zA-Z][a-zA-Z0-9]{1,9}))(?::\d+(?:(?:-\d+)|(?::\d+))?|#L\d+(?:-L\d+)?)?(?![\w/-]|\.[\w-])/g;function X(e){return Array.isArray(e)?e.map(e=>`- `+e).join(`
`):e}function Z(e,t,n=`decision-field`){return t?P`<section class=${n}><h4>${e}</h4>${q(X(t))}</section>`:I}function st(e){return K(e,e=>{let t=[],n=0;for(let r of e.matchAll(ot))r[1]&&(t.push(e.slice(n,r.index),P`<code>${r[0]}</code>`),n=r.index+r[0].length);return t.push(e.slice(n)),t})}function ct(e){let t=X(e)??``,n=t.replace(/\[[^\]]+\]\((https?:\/\/[^\s)]+)\)/g,`$1`),r=new Set(Array.from(n.matchAll(ot),([e,t])=>t?.replace(/^\.\//,``)??e.replace(/[.,;:!?]+$/,``))).size||(Array.isArray(e)?e.length:0);return P`
    <details class="decision-evidence" open>
      <summary>Evidence
        ${r?P`<span class="decision-meta">${r} ${r===1?`source`:`sources`}</span>`:I}
      </summary>
      ${t.trim()?q(t,!1,st):P`<p>No evidence provided.</p>`}
    </details>
  `}function Q(e,t,n,r,i){let a=e[`${n}_value`]??e[n]?.value;if(a===void 0)return I;let o=e[`${n}_reason`]??e[n]?.reason,s=typeof a==`boolean`?a?`Yes`:`No`:String(a).replace(/^./,e=>e.toUpperCase()),c=s.toLowerCase()===`high`,l=`assessment-${t}-${n}`;return P`
    <div class="decision-metric">
      <dt>${r}</dt>
      <dd ?data-high-impact=${c}>
        ${o?P`
          <button type="button" aria-label=${`${i} ${s}`} aria-describedby=${l}>${s}</button>
          <span id=${l} class="metric-reason" role="tooltip">${o}</span>
        `:s}
      </dd>
    </div>
  `}function lt({id:e,issue:t}){let n=[Q(t,e,`strategic_impact`,`Impact`,`Strategic impact`),Q(t,e,`cost`,`Cost`,`Change cost`),Q(t,e,`externally_observable`,`Observable`,`Externally observable`)],r=n.some(e=>e!==I);return!r&&!t.assessment&&!t.type&&!t.function?I:P`
    <section class="decision-metadata" aria-label="Issue metadata">
      ${t.type||t.function?P`
        <dl class="decision-attributes">
          ${t.type?P`<div><dt>Issue Type</dt><dd>${q(X(t.type))}</dd></div>`:I}
          ${t.function?P`<div><dt>Function</dt><dd>${q(X(t.function))}</dd></div>`:I}
        </dl>
      `:I}
      ${r?P`<dl class="decision-metrics" aria-label="Assessment">${n}</dl>`:Z(`Assessment`,t.assessment)}
    </section>
  `}var ut=class extends U{static properties={node:{attribute:!1},actions:{attribute:!1},active:{attribute:!1},busy:{attribute:!1},clarification:{attribute:!1}};createRenderRoot(){return this}updated(e){e.has(`node`)&&e.get(`node`)?.id!==this.node?.id&&this.node&&(this.querySelector(`.graph-detail`).scrollTop=0)}chooseAction(e,t){this.dispatchEvent(new CustomEvent(`review-action`,{detail:{action:e,node:t},bubbles:!0}))}clearSelection(){this.dispatchEvent(new CustomEvent(`decision-clear`))}renderDetails(e){let{issue:t,resolution:n}=e;if(e.requirement){let{text:t,source:n,type:r,function:i,criterion:a,verification:o}=e.requirement;return P`
        ${Z(`Requirement`,t)}
        ${Z(`Function`,i)}
        ${Z(`Type`,r)}
        ${Z(`Source`,n)}
        ${Z(`Acceptance criterion`,a)}
        ${Z(`Verification`,o)}
      `}if(!t)return P`<h3 class="decision-question">${K(e.title)}</h3>`;let r=e.status===`accepted`,i=n?.requirement_changes??t.requirement_changes;return P`
      <h3 class="decision-question">${K(t.issue)}</h3>
      ${lt(e)}
      ${r?Z(`Decision`,e.decision,`decision-field decision-recommendation`):I}
      ${!r||t.recommendation!==e.decision?Z(`Recommendation`,t.recommendation,`decision-field decision-recommendation`):I}
      ${e.status!==`out-of-scope`&&i?P`
        <section class="decision-field">
          <h4>Requirement changes</h4>
          <ul>${i.map(({operation:e,id:t,text:n})=>P`
            <li><strong>${{add:`Add`,replace:`Replace`,remove:`Remove`}[e]} ${t}</strong>
              ${n?q(n):I}
            </li>
          `)}</ul>
        </section>
      `:I}
      ${Z(`Rationale`,t.rationale,`decision-field decision-rationale`)}
      ${it(e.id,ct(t.evidence))}
      ${Z(`Source`,n?.source)}
      ${Z(`Prerequisites`,e.parents.join(`, `))}
      ${Z(`Affected source requirements`,e.affects.join(`, `))}
      ${Z(`Deferral reason`,n?.reason)}
      ${Z(`Boundary`,n?.boundary)}
      ${Z(`Previous decision`,e.previous?.decision)}
      ${Z(`Assumptions`,t.assumptions)}
      ${Z(`Alternatives`,t.alternatives)}
    `}renderActions(e){let t=this.actions??[];if(!t.length)return I;let n=t=>P`
      <button type="button" class=${t===`accept`?`primary`:t===`defer`?`decision-defer`:I}
        ?disabled=${t!==`clarify`&&this.busy}
        @click=${()=>this.chooseAction(t,e)}>${at[t]}</button>
    `;return P`
      <footer class="decision-footer">
        <fieldset id="decision-actions" aria-label="Decision actions" ?disabled=${!this.active}>
          <div class="request-actions">
            ${t.filter(e=>e!==`defer`).map(n)}
            ${t.includes(`defer`)?n(`defer`):I}
          </div>
        </fieldset>
      </footer>
    `}render(){let{node:e,clarification:t}=this;return e?P`
      <header class="decision-toolbar">
        <p class="decision-context">
          ${e.status===`function`?I:P`<code>${e.id}</code>`}
          <span class="item-status" data-status=${e.status}>${Ke(e)}</span>
        </p>
        <button type="button" aria-label="Clear graph selection" @click=${this.clearSelection}>Close</button>
      </header>
      <div class="graph-detail">
        ${W([e],()=>this.renderDetails(e))}
        ${W([t?.question,t?.answer],()=>t?P`
          <section class="decision-field">
            <h4>Clarification</h4>
            <p class="decision-meta">${t.question}</p>
            ${q(t.answer)}
          </section>
        `:I)}
      </div>
      <p id="decision-help" class="review-empty" ?hidden=${!e.blocked}>
        Apply the prerequisite decisions to unlock these actions.
      </p>
      ${this.renderActions(e)}
    `:I}};customElements.define(`review-decision`,ut);function dt({x:e,y:t}){return`left: ${e}rem; top: ${t}rem`}var ft=class extends U{static properties={graph:{attribute:!1},visibility:{attribute:!1},selectedId:{attribute:!1},frontierSourceId:{attribute:!1},spinnerNodeId:{attribute:!1},complete:{attribute:!1},emptyMessage:{attribute:!1},actions:{attribute:!1},active:{attribute:!1},busy:{attribute:!1},clarification:{attribute:!1}};constructor(){super(),this.frontierSourceId=null,this.spinnerNodeId=null,this.reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`),this.entering=new Set,this.resizeObserver=new ResizeObserver(()=>{let e=this.querySelector(`#graph-view`);if(this.clientWidth){let t=Math.round(100*e.clientWidth/this.clientWidth);this.querySelector(`#review-divider`).setAttribute(`aria-valuenow`,String(t))}this.drawGraph()})}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.reducedMotion.addEventListener(`change`,this.drawGraph),this.hasUpdated&&this.observeGraph()}disconnectedCallback(){super.disconnectedCallback(),this.reducedMotion.removeEventListener(`change`,this.drawGraph),this.resizeObserver.disconnect(),cancelAnimationFrame(this.drawFrame),this.drawFrame=void 0}firstUpdated(){this.isConnected&&this.observeGraph()}willUpdate(e){(e.has(`graph`)||e.has(`selectedId`))&&(this.paths=$e(this.graph,this.selectedId))}updated(e){(e.has(`selectedId`)||e.has(`graph`))&&this.querySelector(`button[data-node-id][aria-pressed="true"]`)?.scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`instant`,container:`nearest`}),e.has(`graph`)&&this.animateNewNodes(e.get(`graph`)),[`graph`,`selectedId`,`frontierSourceId`,`complete`].some(t=>e.has(t))&&this.drawGraph()}observeGraph(){this.resizeObserver.observe(this.querySelector(`#graph-view`)),this.resizeObserver.observe(this)}animateNewNodes(e){!e||this.reducedMotion.matches||this.hidden||[...this.querySelectorAll(`button[data-node-id]`)].filter(t=>!e.byId.has(t.dataset.nodeId)).forEach((e,t)=>{this.entering.add(e);let n=e.animate([{opacity:0,transform:`translate(${(t%3-1)*.6}rem, -1.25rem) scale(.94)`},{opacity:getComputedStyle(e).opacity,transform:`none`}],{duration:380,delay:Math.min(t*45,200),easing:`ease-out`,fill:`backwards`}),r=()=>this.entering.delete(e);n.onfinish=r,n.oncancel=r})}drawGraph=()=>{let e=this.querySelector(`#graph-view`),t=e?.querySelector(`.map`);this.isConnected&&t&&e.clientWidth&&e.clientHeight&&(tt(e,this.graph,this.paths,this.entering),this.drawFrame===void 0&&this.entering.size&&(this.drawFrame=requestAnimationFrame(()=>{this.drawFrame=void 0,this.drawGraph()})))};selectDecision(e){this.dispatchEvent(new CustomEvent(`decision-select`,{detail:e}))}changeVisibility(e){let{name:t,checked:n}=e.currentTarget;this.dispatchEvent(new CustomEvent(`graph-visibility-change`,{detail:{[t]:n}}))}clearSelection(){let e=this.querySelector(`button[aria-pressed="true"]`);this.selectDecision(null),e?.focus()}resizeGraph(e){this.style.setProperty(`--graph-width`,`${100*e/this.clientWidth}%`)}startResize(e){if(e.button!==0||this.resizePointer!==void 0)return;e.preventDefault();let t=e.currentTarget,n=this.querySelector(`#graph-view`);this.resizePointer=e.pointerId,this.resizeOffset=e.clientX-n.getBoundingClientRect().width,t.setPointerCapture(e.pointerId),t.focus({preventScroll:!0}),this.classList.add(`resizing`)}moveResize(e){e.pointerId===this.resizePointer&&this.resizeGraph(e.clientX-this.resizeOffset)}finishResize(e){e.pointerId===this.resizePointer&&(this.resizePointer=void 0,this.classList.remove(`resizing`))}handleResizeKey(e){let t=this.querySelector(`#graph-view`).getBoundingClientRect().width,n=e.shiftKey?50:16,r={ArrowLeft:t-n,ArrowRight:t+n,Home:0,End:this.clientWidth}[e.key];r!==void 0&&(e.preventDefault(),this.resizeGraph(r))}renderMap(){let{nodes:e,points:t,rows:n,columns:r}=this.graph,{selectedId:i,spinnerNodeId:a,emptyMessage:o}=this,s=this.frontierSourceId!==null,c=e.filter(e=>e.issue).length;if(!e.length&&!this.graph.hasSourceNodes&&!s&&!this.complete)return P`<p class="graph-empty">${o}</p>`;let l=2+Xe*(r-1)+Je,u=2+Ze*(n-1)+Ye;return P`
      <div class="map" style=${`width: ${l}rem; height: ${s?`calc(${u}rem + var(--frontier-network-gap) + var(--frontier-network-height))`:`${u}rem`}`}>
        <canvas aria-hidden="true"></canvas>
        <div class="node map-root" style=${dt(t.get(``))} ?data-complete=${this.complete}
          data-path=${this.paths.get(``)??I} aria-busy=${a===``}>
          Spec review<span>${c} ${c===1?`decision`:`decisions`}</span>
          ${a===``?P`<i class="node-spinner" aria-hidden="true"></i>`:I}
        </div>
        ${We(e,e=>e.id,e=>{let n=e.id===i,r=e.title||(e.status===`out-of-scope`?e.issue.issue:e.decision||e.issue.issue);return P`
            <button type="button" class="node" style=${dt(t.get(e.id))}
              data-node-id=${e.id}
              data-status=${e.status}
              data-path=${this.paths.get(e.id)??I}
              aria-pressed=${String(n)}
              aria-busy=${a===e.id}
              @click=${()=>this.selectDecision(e.id)}
            >
              <strong>${e.status===`function`?Ke(e):`${e.id} · ${Ke(e)}`}</strong>
              <span>${r}</span>
              ${a===e.id?P`<i class="node-spinner" aria-hidden="true"></i>`:I}
            </button>
          `})}
      </div>
    `}render(){let e=this.graph?.byId.get(this.selectedId);return P`
      <div class="graph-area">
        ${this.graph?.hasSourceNodes?P`
          <div class="graph-visibility" role="group" aria-label="Graph visibility">
            <span aria-hidden="true">Show</span>
            <label>
              <input type="checkbox" name="showFunctions" .checked=${this.visibility.showFunctions}
                aria-controls="graph-view" @change=${this.changeVisibility}>
              Functions
            </label>
            <label>
              <input type="checkbox" name="showRequirements" .checked=${this.visibility.showRequirements}
                aria-controls="graph-view" @change=${this.changeVisibility}>
              Requirements
            </label>
          </div>
        `:I}
        <div id="graph-view" class="graph-view" tabindex="0" aria-label="Dependency mind map" @scroll=${this.drawGraph}>
          ${W([this.graph,this.selectedId,this.frontierSourceId,this.spinnerNodeId,this.complete,this.emptyMessage],()=>this.graph?this.renderMap():I)}
        </div>
      </div>
      <div id="review-divider" class="splitter" role="separator" tabindex="0"
        aria-label="Resize graph and details" aria-controls="graph-view" aria-orientation="vertical"
        ?hidden=${!e} @pointerdown=${this.startResize} @pointermove=${this.moveResize}
        @pointerup=${this.finishResize} @pointercancel=${this.finishResize} @lostpointercapture=${this.finishResize}
        @keydown=${this.handleResizeKey}></div>
      <review-decision
        id="decision-pane"
        class="decision-pane"
        role="complementary"
        aria-label="Selected graph item"
        ?hidden=${!e}
        .node=${e}
        .actions=${this.actions}
        .active=${this.active}
        .busy=${this.busy}
        .clarification=${this.clarification}
        @decision-clear=${this.clearSelection}></review-decision>
    `}};customElements.define(`review-graph`,ft);var pt=class extends U{static properties={specification:{attribute:!1},loading:{attribute:!1},error:{attribute:!1}};createRenderRoot(){return this}render(){let e=this.specification;return W([e?.path,e?.text,this.loading,this.error],()=>this.loading?P`<p class="review-empty" role="status">Loading the specification…</p>`:this.error?P`<p class="review-empty" role="alert">${this.error}</p>`:e?P`
          <article class="spec-document">
            <code class="spec-path">${e.path}</code>
            ${q(e.text,!0)}
          </article>
        `:P`<p class="review-empty">The specification file is unavailable.</p>`)}};customElements.define(`review-specification`,pt);var mt=class extends U{static properties={view:{attribute:!1}};createRenderRoot(){return this}requestView(e){this.dispatchEvent(new CustomEvent(`review-view-change`,{detail:e}))}selectView(e){this.requestView(e.currentTarget.dataset.view)}handleTabKey(e){let t={Home:`graph`,End:`spec`,ArrowLeft:this.view===`graph`?`spec`:`graph`,ArrowRight:this.view===`graph`?`spec`:`graph`}[e.key];t&&(e.preventDefault(),this.requestView(t),this.querySelector(`#${t}-tab`).focus())}render(){return P`
      <div class="review-tabs" role="tablist" aria-label="Review view">
        ${[[`graph`,`Graph`],[`spec`,`Specification`]].map(([e,t])=>P`
          <button type="button" id=${`${e}-tab`}
            role="tab"
            data-view=${e}
            aria-selected=${String(this.view===e)}
            aria-controls=${`${e}-panel`}
            tabindex=${this.view===e?0:-1}
            @click=${this.selectView} @keydown=${this.handleTabKey}>${t}</button>
        `)}
      </div>
    `}};customElements.define(`review-tabs`,mt);var ht=new Intl.DateTimeFormat(void 0,{timeStyle:`medium`});function gt(e){let t=new Date(e);return P`<time datetime=${e} title=${t.toLocaleString()}>${ht.format(t)}</time>`}var _t=class extends U{static properties={snapshot:{state:!0},graph:{state:!0},graphVisibility:{state:!0},selectedId:{state:!0},view:{state:!0},specification:{state:!0},specLoading:{state:!0},specError:{state:!0},submission:{state:!0},frontierOrigin:{state:!0},readError:{state:!0},actionError:{state:!0},now:{state:!0}};constructor(){super(),this.snapshot=null,this.graph=Qe(null),this.graphVisibility={showFunctions:!0,showRequirements:!0},this.selectedId=null,this.view=`graph`,this.now=Date.now(),this.submitDecision=this.submit.bind(this)}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.snapshot?.active!==!1&&this.connectToState(),this.durationTimer=setInterval(()=>{this.snapshot?.review?.started_at&&!this.snapshot.review.ended_at&&(this.now=Date.now())},1e3)}disconnectedCallback(){super.disconnectedCallback(),this.stateEvents?.close(),clearInterval(this.durationTimer)}closeSession=()=>{if(this.snapshot?.active===!1)return;let e=new Blob([JSON.stringify({action:`close_session`})],{type:`application/json`});navigator.sendBeacon(`/api/close-session`,e)};connectToState(){let e=new EventSource(`/api/state/events`);this.stateEvents=e,e.onmessage=t=>{let n=JSON.parse(t.data);n.revision!==this.snapshot?.revision&&(this.actionError=``),this.applySnapshot(n),this.readError=``,n.active||e.close()},e.onerror=()=>{this.readError=`The local review server is unavailable.`}}async changeView(e){this.view=e.detail,this.view===`spec`&&await this.loadSpecification()}async loadSpecification(){let e=Symbol();this.specRequest=e,this.specLoading=!0,this.specError=``;try{let t=await $(`/api/specification`);this.specRequest===e&&(this.specification=t)}catch(t){this.specRequest===e&&(this.specError=t.message)}finally{this.specRequest===e&&(this.specLoading=!1)}}applySnapshot(e){let t=this.snapshot,n=t?.revision!==e.revision,r=!t?.frontier.length&&e.frontier.length>0,i=t?.revision&&n&&(this.submission||t.pending),a=JSON.stringify(e.review);if(a!==this.graphVersion){this.graphVersion=a,this.graph=Qe(e.review,this.graphVisibility);let t=r||i?e.frontier[0]:this.selectedId;this.selectedId=this.graph.byId.has(t)?t:null}this.snapshot=e,this.settleSubmission(),this.view===`spec`&&n&&this.loadSpecification()}changeGraphVisibility(e){this.graphVisibility={...this.graphVisibility,...e.detail},this.graph=Qe(this.snapshot?.review,this.graphVisibility),this.graph.byId.has(this.selectedId)||(this.selectedId=null)}settleSubmission(){let e=this.submission;e&&(e.requestId===this.snapshot?.response?.request_id||e.receipt&&e.revision!==this.snapshot?.revision)&&(this.submission=null),this.frontierSourceId===null&&(this.frontierOrigin=null)}get busy(){return!!(this.snapshot?.pending||this.submission)}get waitingForReply(){let e=this.submission?.event.action;return this.snapshot?.pending_clarification||this.snapshot?.pending_concern||e===`clarify`||e===`concern`}get frontierSourceId(){let e=this.snapshot;return e?!e.active||this.waitingForReply?null:this.submission?this.submission.event.id:e.error?null:e.pending||e.review?.status!==`complete`&&!e.frontier.length?this.graph.byId.has(this.frontierOrigin)?this.frontierOrigin:``:null:this.readError?null:``}get spinnerNodeId(){return this.frontierSourceId===null?null:this.submission?this.submission.event.id:this.frontierOrigin==null&&this.frontierSourceId===``&&!this.graph.nodes.length?``:null}reviewStatus(){let e=this.snapshot,t=this.readError||this.actionError||!this.submission&&e?.error;return t?{message:t,error:!0}:e?e.active?this.waitingForReply?{message:`Request sent. Waiting for the agent.`}:this.submission?{message:`Saving decision…`}:e.review?.status===`complete`?{message:Object.keys(e.actions).length?`Review complete. Select a decision to revise.`:`Review complete.`}:e.frontier.length?{message:`Ready for your decision · ${e.frontier.join(`, `)}`}:this.frontierSourceId===null&&Object.keys(e.actions).length?{message:`Select a decision to revise.`}:{message:`Waiting for the agent to prepare the next decisions.`}:{message:`The review watcher has stopped. Resume the review in chat.`}:{message:`Loading the review…`}}async submit(e,t){let n=this.snapshot,r=e.action===`concern`||n?.actions[e.id]?.includes(e.action);if(!n?.active||this.busy||t!==n.revision||!r)throw Error(`The review has changed. Check the current decision and try again.`);this.actionError=``;let i={event:e,revision:t,requestId:crypto.randomUUID()},a={revision:t,event:e,request_id:i.requestId};this.submission=i,this.waitingForReply||(this.frontierOrigin=e.id);try{let e=await $(`/api/decision`,a).catch(e=>{if(!(e instanceof vt))throw e;return $(`/api/decision`,a)});e.ok&&(i.receipt=e),this.settleSubmission()}catch(t){throw this.submission===i&&(this.submission=null,this.frontierOrigin===e.id&&(this.frontierOrigin=null)),t}}async chooseAction(e){let{action:t,node:n}=e.detail;if(t===`accept`){try{await this.submit({id:n.id,action:t},this.snapshot.revision)}catch(e){this.actionError=e.message}return}await this.querySelector(`review-action-dialog`).open(t,n)}renderActivity(){let{message:e,error:t}=this.reviewStatus(),n=this.snapshot?.agent_status_updates??[],r=n.at(-1);return P`
      <section class="review-activity" aria-label="Review activity">
        <p class=${t?`review-state error`:`review-state`} role="status">${e}</p>
        <div class="review-progress-latest" aria-live="polite" aria-atomic="true">${r?P`
          <span class="sr-only">Latest model update</span>
          ${gt(r.received_at)}
          <span>${r.message}</span>
        `:I}</div>
        ${n.length>1?W([n],()=>P`
          <details class="review-history">
            <summary>Earlier model updates</summary>
            <ol role="list" aria-label="Earlier model updates, newest first" tabindex="0">
              ${n.slice(0,-1).reverse().map(({message:e,received_at:t})=>P`
                <li>${gt(t)} <span>${e}</span></li>
              `)}
            </ol>
          </details>
        `):I}
      </section>
    `}render(){let e=this.graph.byId.get(this.selectedId),t=yt(this.snapshot?.review,this.now),n=this.snapshot?.review?.status===`complete`,r=this.snapshot?.review?`This graph has no decisions.`:this.snapshot?`Decision files appear here as the review progresses.`:`Decisions will appear here as the review progresses.`;return P`
      <main class="workspace">
        <header class="topbar">
          <div class="folder">
            <h1>Spec review</h1>
            <code aria-label="Specification path">${this.snapshot?.specification_path}</code>
          </div>
          ${this.snapshot?.active?P`<p class="session-note">Leaving this page ends the review session.</p>`:I}
          <div class="review-navigation">
            <review-tabs .view=${this.view} @review-view-change=${this.changeView}></review-tabs>
            <div class="review-navigation-actions">
              <time id="review-duration" ?hidden=${!t} datetime=${t?.dateTime??I}>${t?.label}</time>
              ${this.snapshot?.active||this.snapshot?.concerns?.length?P`
                <button type="button" aria-haspopup="dialog"
                  @click=${()=>this.querySelector(`review-action-dialog`).open(`concern`)}>Raise a concern</button>
              `:I}
            </div>
          </div>
        </header>
        <section class="review" aria-label="Review">
          ${this.renderActivity()}
          <review-graph
            id="graph-panel"
            class=${e?`review-panel has-decision`:`review-panel`}
            role="tabpanel"
            aria-labelledby="graph-tab"
            ?hidden=${this.view!==`graph`}
            .graph=${this.graph}
            .visibility=${this.graphVisibility}
            .selectedId=${this.selectedId}
            .frontierSourceId=${this.frontierSourceId}
            .spinnerNodeId=${this.spinnerNodeId}
            .complete=${n}
            .emptyMessage=${r}
            .actions=${this.snapshot?.actions[e?.id]}
            .active=${this.snapshot?.active}
            .busy=${this.busy}
            .clarification=${this.snapshot?.clarifications[e?.id]?.at(-1)}
            @decision-select=${e=>{this.selectedId=e.detail}}
            @graph-visibility-change=${this.changeGraphVisibility}
            @review-action=${this.chooseAction}
          ></review-graph>
          <review-specification id="spec-panel" class="review-panel spec-panel" role="tabpanel"
            aria-labelledby="spec-tab" tabindex="0" ?hidden=${this.view!==`spec`}
            .specification=${this.specification} .loading=${this.specLoading}
            .error=${this.specError}></review-specification>
        </section>
      </main>
      <review-action-dialog .snapshot=${this.snapshot} .submission=${this.submission}
        .busy=${this.busy} .submitDecision=${this.submitDecision}></review-action-dialog>
    `}};customElements.define(`spec-review`,_t);var vt=class extends Error{};async function $(e,t){let n,r;try{n=await fetch(e,t&&{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t)}),r=await n.json()}catch{throw new vt(`The local review server is unavailable.`)}if(!n.ok)throw Error(r.error);return r}function yt(e,t){let n=Date.parse(e?.started_at),r=!!e?.ended_at,i=r?Date.parse(e.ended_at):t;if(!Number.isFinite(n)||!Number.isFinite(i))return null;let a=Math.max(0,Math.floor((i-n)/1e3)),o=`PT${a}S`,s=[];for(let[e,t]of[[`d`,86400],[`h`,3600],[`m`,60],[`s`,1]]){let n=Math.floor(a/t);(n||e===`s`)&&s.push(`${n}${e}`),a%=t}return{dateTime:o,label:`${r?`Duration`:`Elapsed`} ${s.join(` `)}`}}
//# sourceMappingURL=index-ApAcbUHQ.js.map