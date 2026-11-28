function t(t,e,i,s){var o,n=arguments.length,a=n<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,i,s);else for(var r=t.length-1;r>=0;r--)(o=t[r])&&(a=(n<3?o(a):n>3?o(e,i,a):o(e,i))||a);return n>3&&a&&Object.defineProperty(e,i,a),a}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),o=new WeakMap;let n=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&o.set(e,t))}return t}toString(){return this.cssText}};const a=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new n(i,t,s)},r=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:c,defineProperty:l,getOwnPropertyDescriptor:h,getOwnPropertyNames:d,getOwnPropertySymbols:p,getPrototypeOf:u}=Object,g=globalThis,_=g.trustedTypes,m=_?_.emptyScript:"",b=g.reactiveElementPolyfillSupport,v=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!c(t,e),w={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=w){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:o}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const n=s?.call(this);o?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??w}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...d(t),...p(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,s)=>{if(i)t.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of s){const s=document.createElement("style"),o=e.litNonce;void 0!==o&&s.setAttribute("nonce",o),s.textContent=i.cssText,t.appendChild(s)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const o=(void 0!==i.converter?.toAttribute?i.converter:f).toAttribute(e,i.type);this._$Em=t,null==o?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=s;const n=o.fromAttribute(e,t.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(t,e,i,s=!1,o){if(void 0!==t){const n=this.constructor;if(!1===s&&(o=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??y)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:o},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==o||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[v("elementProperties")]=new Map,$[v("finalized")]=new Map,b?.({ReactiveElement:$}),(g.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,A=t=>t,C=x.trustedTypes,S=C?C.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",H=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+H,V=`<${E}>`,M=document,L=()=>M.createComment(""),D=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,P="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,O=/-->/g,q=/>/g,B=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,z=/"/g,R=/^(?:script|style|textarea|title)$/i,I=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),j=Symbol.for("lit-noChange"),Z=Symbol.for("lit-nothing"),W=new WeakMap,F=M.createTreeWalker(M,129);function J(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let o,n=2===e?"<svg>":3===e?"<math>":"",a=N;for(let e=0;e<i;e++){const i=t[e];let r,c,l=-1,h=0;for(;h<i.length&&(a.lastIndex=h,c=a.exec(i),null!==c);)h=a.lastIndex,a===N?"!--"===c[1]?a=O:void 0!==c[1]?a=q:void 0!==c[2]?(R.test(c[2])&&(o=RegExp("</"+c[2],"g")),a=B):void 0!==c[3]&&(a=B):a===B?">"===c[0]?(a=o??N,l=-1):void 0===c[1]?l=-2:(l=a.lastIndex-c[2].length,r=c[1],a=void 0===c[3]?B:'"'===c[3]?z:U):a===z||a===U?a=B:a===O||a===q?a=N:(a=B,o=void 0);const d=a===B&&t[e+1].startsWith("/>")?" ":"";n+=a===N?i+V:l>=0?(s.push(r),i.slice(0,l)+k+i.slice(l)+H+d):i+H+(-2===l?e:d)}return[J(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Q{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let o=0,n=0;const a=t.length-1,r=this.parts,[c,l]=K(t,e);if(this.el=Q.createElement(c,i),F.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=F.nextNode())&&r.length<a;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(k)){const e=l[n++],i=s.getAttribute(t).split(H),a=/([.?@])?(.*)/.exec(e);r.push({type:1,index:o,name:a[2],strings:i,ctor:"."===a[1]?et:"?"===a[1]?it:"@"===a[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(H)&&(r.push({type:6,index:o}),s.removeAttribute(t));if(R.test(s.tagName)){const t=s.textContent.split(H),e=t.length-1;if(e>0){s.textContent=C?C.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],L()),F.nextNode(),r.push({type:2,index:++o});s.append(t[e],L())}}}else if(8===s.nodeType)if(s.data===E)r.push({type:2,index:o});else{let t=-1;for(;-1!==(t=s.data.indexOf(H,t+1));)r.push({type:7,index:o}),t+=H.length-1}o++}}static createElement(t,e){const i=M.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===j)return e;let o=void 0!==s?i._$Co?.[s]:i._$Cl;const n=D(e)?void 0:e._$litDirective$;return o?.constructor!==n&&(o?._$AO?.(!1),void 0===n?o=void 0:(o=new n(t),o._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=o:i._$Cl=o),void 0!==o&&(e=G(t,o._$AS(t,e.values),o,s)),e}class Y{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??M).importNode(e,!0);F.currentNode=s;let o=F.nextNode(),n=0,a=0,r=i[0];for(;void 0!==r;){if(n===r.index){let e;2===r.type?e=new X(o,o.nextSibling,this,t):1===r.type?e=new r.ctor(o,r.name,r.strings,this,t):6===r.type&&(e=new ot(o,this,t)),this._$AV.push(e),r=i[++a]}n!==r?.index&&(o=F.nextNode(),n++)}return F.currentNode=M,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=Z,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),D(t)?t===Z||null==t||""===t?(this._$AH!==Z&&this._$AR(),this._$AH=Z):t!==this._$AH&&t!==j&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Z&&D(this._$AH)?this._$AA.nextSibling.data=t:this.T(M.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Y(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=W.get(t.strings);return void 0===e&&W.set(t.strings,e=new Q(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const o of t)s===e.length?e.push(i=new X(this.O(L()),this.O(L()),this,this.options)):i=e[s],i._$AI(o),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,o){this.type=1,this._$AH=Z,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=o,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=Z}_$AI(t,e=this,i,s){const o=this.strings;let n=!1;if(void 0===o)t=G(this,t,e,0),n=!D(t)||t!==this._$AH&&t!==j,n&&(this._$AH=t);else{const s=t;let a,r;for(t=o[0],a=0;a<o.length-1;a++)r=G(this,s[i+a],e,a),r===j&&(r=this._$AH[a]),n||=!D(r)||r!==this._$AH[a],r===Z?t=Z:t!==Z&&(t+=(r??"")+o[a+1]),this._$AH[a]=r}n&&!s&&this.j(t)}j(t){t===Z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Z?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Z)}}class st extends tt{constructor(t,e,i,s,o){super(t,e,i,s,o),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??Z)===j)return;const i=this._$AH,s=t===Z&&i!==Z||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==Z&&(i===Z||s);s&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const nt=x.litHtmlPolyfillSupport;nt?.(Q,X),(x.litHtmlVersions??=[]).push("3.3.2");const at=globalThis;let rt=class extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let o=s._$litPart$;if(void 0===o){const t=i?.renderBefore??null;s._$litPart$=o=new X(e.insertBefore(L(),t),t,void 0,i??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};rt._$litElement$=!0,rt.finalized=!0,at.litElementHydrateSupport?.({LitElement:rt});const ct=at.litElementPolyfillSupport;ct?.({LitElement:rt}),(at.litElementVersions??=[]).push("4.2.2");const lt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ht={attribute:!0,type:String,converter:f,reflect:!1,hasChanged:y},dt=(t=ht,e,i)=>{const{kind:s,metadata:o}=i;let n=globalThis.litPropertyMetadata.get(o);if(void 0===n&&globalThis.litPropertyMetadata.set(o,n=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),n.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const o=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,o,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const o=this[s];e.call(this,i),this.requestUpdate(s,o,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function pt(t){return(e,i)=>"object"==typeof i?dt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function ut(t){return pt({...t,state:!0,attribute:!1})}const gt=(t,e,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&"object"!=typeof e&&Object.defineProperty(t,e,i),i);function _t(t,e){return(i,s,o)=>{const n=e=>e.renderRoot?.querySelector(t)??null;if(e){const{get:t,set:e}="object"==typeof s?i:o??(()=>{const t=Symbol();return{get(){return this[t]},set(e){this[t]=e}}})();return gt(i,s,{get(){let i=t.call(this);return void 0===i&&(i=n(this),(null!==i||this.hasUpdated)&&e.call(this,i)),i}})}return gt(i,s,{get(){return n(this)}})}}function mt(t,e){return Promise.race([t,new Promise((t,i)=>setTimeout(()=>i(new Error(`Timeout ${e}`)),1e4))])}const bt="switch_manager",vt=["single","restart","queued","parallel"];function ft(t){return t?`/${bt}/${t}`:`/${bt}`}function yt(t){return`/assets/${bt}/${t}`}function wt(t){return`${bt}/${t}`}function $t(t){history.pushState(null,"",t);const e=new Event("location-changed");window.dispatchEvent(e)}function xt(t,e,i){const s=new CustomEvent(e,{bubbles:!0,composed:!0,detail:i});t.dispatchEvent(s)}function At(t){xt(t,"dialog-closed",{dialog:t.localName})}function Ct(t,e){xt(t,"hass-notification",{message:e})}function St(t,e,i,s){xt(t,"show-dialog",{dialogTag:e,dialogImport:i,dialogParams:s})}let kt=class extends rt{constructor(){super(...arguments),this.heading="",this._pressOnBackdrop=!1,this._onKeydown=t=>{"Escape"===t.key&&this._close()}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._onKeydown)}render(){return I`
      <div
        class="backdrop"
        @pointerdown=${this._onBackdropPress}
        @click=${this._onBackdropClick}
      >
        <div class="surface" @click=${this._stop}>
          <div class="header">
            <span class="title">${this.heading}</span>
            <ha-icon-button
              .path=${"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"}
              label="Close"
              @click=${this._close}
            ></ha-icon-button>
          </div>
          <div class="content"><slot></slot></div>
          <div class="actions"><slot name="actions"></slot></div>
        </div>
      </div>
    `}_stop(t){t.stopPropagation()}_onBackdropPress(t){this._pressOnBackdrop=t.target===t.currentTarget}_onBackdropClick(t){const e=this._pressOnBackdrop;this._pressOnBackdrop=!1,t.target===t.currentTarget&&e&&this._close()}_close(){this.dispatchEvent(new CustomEvent("closed"))}static{this.styles=a`
    /* HA's own dialogs animate in (ha-dialog wraps wa-dialog, which brings its
       show/hide animation), so without this ours appeared in one frame and
       felt out of place next to them. We cannot reuse HA's dialog here: its
       dialog manager only shows a tag it has already loaded or can import
       itself, and ha-dialog/ha-adaptive-dialog are not registered by the
       automation route we load — ha-adaptive-dialog only arrived with HA
       2026.11, below the 2026.6 this component still supports. */
    :host {
      --switch-manager-dialog-backdrop-duration: 120ms;
      --switch-manager-dialog-surface-duration: 220ms;
    }
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 10;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      animation: dialog-backdrop-in
        var(--switch-manager-dialog-backdrop-duration) ease both;
    }
    @keyframes dialog-backdrop-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    @keyframes dialog-surface-in {
      from {
        opacity: 0;
        transform: scale(0.92);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop,
      .surface {
        animation: none;
      }
    }
    .surface {
      /* Material's emphasized-decelerate easing, as HA's dialogs use */
      animation: dialog-surface-in
        var(--switch-manager-dialog-surface-duration)
        cubic-bezier(0.05, 0.7, 0.1, 1) both;
      background: var(--card-background-color, #1c1c1c);
      color: var(--primary-text-color);
      border-radius: 12px;
      min-width: 300px;
      max-width: 90vw;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 11px 15px -7px rgba(0, 0, 0, 0.2),
        0 24px 38px 3px rgba(0, 0, 0, 0.14), 0 9px 46px 8px rgba(0, 0, 0, 0.12);
    }
    .header {
      display: flex;
      align-items: center;
      padding: 12px 12px 0 24px;
    }
    .title {
      flex: 1;
      font-size: 1.25rem;
      font-weight: 500;
    }
    .content {
      padding: 8px 24px 16px;
      overflow-y: auto;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding: 8px 16px 16px;
    }
    ::slotted(button) {
      background: none;
      border: none;
      cursor: pointer;
      font: inherit;
      text-transform: uppercase;
      font-weight: 500;
      color: var(--primary-color);
      padding: 8px 12px;
      border-radius: 4px;
    }
    ::slotted(button:hover) {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    ::slotted(button.destructive) {
      color: var(--error-color, #db4437);
    }
  `}};t([pt()],kt.prototype,"heading",void 0),kt=t([lt("switch-manager-dialog")],kt);let Ht=class extends rt{constructor(){super(...arguments),this._blueprints=[],this._filter="",this._protocol=""}showDialog(t){this._params=t,this.hass=this.parentElement?.hass||document.querySelector("home-assistant")?.hass,this._loadBlueprints()}closeDialog(){this._params&&(this._params=void 0,this._blueprints=[],this._filter="",this._protocol="",At(this))}_protoKey(t){return"event_entity"===t.event_type?(t.service||"").toLowerCase():(t.event_type||"").split(/[._]/)[0]}async _loadBlueprints(){const t=await this.hass.callWS({type:wt("blueprints")});this._blueprints=Object.values(t.blueprints)}render(){if(!this._params)return I``;const t=new Map;for(const e of this._blueprints){const i=this._protoKey(e);i&&t.set(i,(t.get(i)||0)+1)}const e=[...t.entries()].sort((t,e)=>e[1]-t[1]),i=this._blueprints.filter(t=>{const e=!this._filter||t.name.toLowerCase().includes(this._filter.toLowerCase())||t.service.toLowerCase().includes(this._filter.toLowerCase()),i=!this._protocol||this._protoKey(t)===this._protocol;return e&&i});return I`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Select Blueprint">
        <input
          class="search"
          type="text"
          placeholder="Search"
          .value=${this._filter}
          @input=${t=>this._filter=t.target.value}
        />
        <select
          class="protocol"
          .value=${this._protocol}
          @change=${t=>this._protocol=t.target.value}
        >
          <option value="">All (${this._blueprints.length})</option>
          ${e.map(([t,e])=>I`<option value=${t}>${t} (${e})</option>`)}
        </select>
        <div class="blueprints">
          ${i.map(t=>I`
              <ha-card
                outlined
                class="blueprint-item"
                @click=${()=>this._selectBlueprint(t)}
              >
                <div class="card-content">
                  <div class="image">
                    ${t.has_image?I`<img src="${yt(t.id+".png")}" />`:I`<ha-svg-icon
                          .path=${"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z"}
                        ></ha-svg-icon>`}
                  </div>
                  <div class="info">
                    <div class="name">${t.name}</div>
                    <div class="service">${t.service}</div>
                  </div>
                </div>
              </ha-card>
            `)}
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
      </switch-manager-dialog>
    `}_selectBlueprint(t){$t(ft(`new/${t.id}`)),this.closeDialog()}static{this.styles=a`
    .blueprints {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 8px;
      padding: 8px 0;
      max-height: 60vh;
      overflow-y: auto;
    }
    .blueprint-item {
      cursor: pointer;
    }
    .blueprint-item:hover {
      background: var(--secondary-background-color);
    }
    .card-content {
      text-align: center;
      padding: 8px;
    }
    .image {
      height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .image img {
      max-width: 100%;
      max-height: 80px;
    }
    .image ha-svg-icon {
      fill: var(--primary-color);
      width: 60px;
      height: 60px;
    }
    .name {
      font-weight: 500;
      margin-top: 8px;
    }
    .service {
      color: var(--secondary-text-color);
      font-size: 0.85em;
    }
    .search,
    .protocol {
      display: block;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 8px;
      padding: 8px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
  `}};t([ut()],Ht.prototype,"_params",void 0),t([ut()],Ht.prototype,"_blueprints",void 0),t([ut()],Ht.prototype,"_filter",void 0),t([ut()],Ht.prototype,"_protocol",void 0),Ht=t([lt("switch-manager-dialog-blueprint-selector")],Ht);var Et=Object.freeze({__proto__:null,get SwitchManagerDialogBlueprintSelector(){return Ht}});const Vt="undefined"!=typeof HTMLElement&&"function"==typeof HTMLElement.prototype.showPopover;let Mt=class extends rt{constructor(){super(...arguments),this.path="M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z",this.label="Menu",this.align="left",this._open=!1,this._onDocClick=t=>{t.composedPath().includes(this)||(this._open=!1)},this._onReposition=()=>{this._open&&(this._open=!1)}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocClick),window.addEventListener("scroll",this._onReposition,!0),window.addEventListener("resize",this._onReposition)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDocClick),window.removeEventListener("scroll",this._onReposition,!0),window.removeEventListener("resize",this._onReposition)}render(){return I`
      <ha-icon-button
        .path=${this.path}
        .label=${this.label}
        @click=${this._toggle}
      ></ha-icon-button>
      <div
        class="surface ${this.align}"
        popover=${(t=>t??Z)(Vt?"manual":void 0)}
        ?hidden=${!Vt&&!this._open}
        @click=${this._onSurfaceClick}
      >
        <slot></slot>
      </div>
    `}updated(t){if(super.updated(t),!t.has("_open")||!Vt)return;const e=this._surface;e&&(this._open?(e.matches(":popover-open")||e.showPopover(),this._position(e)):e.matches(":popover-open")&&e.hidePopover())}_position(t){const e=this.getBoundingClientRect(),{offsetWidth:i,offsetHeight:s}=t;let o="left"===this.align?e.right-i:e.left;o=Math.max(8,Math.min(o,window.innerWidth-i-8));let n=e.bottom;n+s>window.innerHeight-8&&(n=Math.max(8,e.top-s)),t.style.left=`${o}px`,t.style.top=`${n}px`}_toggle(t){t.stopPropagation(),this._open=!this._open}_onSurfaceClick(t){t.stopPropagation();const e=t.target.closest(".menu-item");e&&e.hasAttribute("disabled")||(this._open=!1)}static{this.styles=a`
    :host {
      position: relative;
      display: inline-flex;
    }
    .surface {
      position: absolute;
      top: 100%;
      z-index: 9;
      min-width: 200px;
      padding: 8px 0;
      background: var(--card-background-color, var(--paper-card-background-color, #1c1c1c));
      border-radius: 8px;
      box-shadow: 0 5px 5px -3px rgba(0, 0, 0, 0.2),
        0 8px 10px 1px rgba(0, 0, 0, 0.14), 0 3px 14px 2px rgba(0, 0, 0, 0.12);
      color: var(--primary-text-color);
    }
    .surface.left {
      right: 0;
    }
    .surface.right {
      left: 0;
    }
    /* In the top layer the surface is placed by _position(), and the UA's
       default popover box (centered, bordered, inset: 0) has to be undone. */
    .surface[popover] {
      position: fixed;
      inset: auto;
      margin: 0;
      border: none;
      overflow: visible;
    }
    .surface[hidden] {
      display: none;
    }
    ::slotted(.menu-item) {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 0 16px;
      height: 48px;
      cursor: pointer;
      white-space: nowrap;
      box-sizing: border-box;
    }
    ::slotted(.menu-item:hover) {
      background: var(--secondary-background-color, rgba(255, 255, 255, 0.05));
    }
    ::slotted(.menu-item[disabled]) {
      opacity: 0.5;
      pointer-events: none;
    }
    ::slotted(.menu-divider) {
      height: 1px;
      margin: 8px 0;
      background: var(--divider-color, rgba(255, 255, 255, 0.12));
    }
    ::slotted(.menu-item.warning) {
      color: var(--error-color, #db4437);
    }
  `}};t([pt()],Mt.prototype,"path",void 0),t([pt()],Mt.prototype,"label",void 0),t([pt()],Mt.prototype,"align",void 0),t([ut()],Mt.prototype,"_open",void 0),t([_t(".surface")],Mt.prototype,"_surface",void 0),Mt=t([lt("switch-manager-menu")],Mt);let Lt=class extends rt{constructor(){super(...arguments),this.label="",this.path="",this.disabled=!1}render(){return I`
      <button type="button" ?disabled=${this.disabled} aria-label=${this.label}>
        <ha-svg-icon .path=${this.path}></ha-svg-icon>
        <span>${this.label}</span>
      </button>
    `}static{this.styles=a`
    :host {
      display: inline-block;
    }
    button {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      height: 48px;
      padding: 0 20px 0 16px;
      border: none;
      border-radius: 16px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-family: inherit;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.1px;
      cursor: pointer;
      box-shadow:
        0 3px 5px -1px rgba(0, 0, 0, 0.2),
        0 6px 10px 0 rgba(0, 0, 0, 0.14),
        0 1px 18px 0 rgba(0, 0, 0, 0.12);
      transition: box-shadow 0.2s;
      white-space: nowrap;
    }
    button:hover,
    button:focus-visible {
      box-shadow:
        0 5px 5px -3px rgba(0, 0, 0, 0.2),
        0 8px 10px 1px rgba(0, 0, 0, 0.14),
        0 3px 14px 2px rgba(0, 0, 0, 0.12);
      outline: none;
    }
    button:disabled {
      cursor: default;
      opacity: 0.6;
      box-shadow: none;
    }
    ha-svg-icon {
      width: 24px;
      height: 24px;
    }
  `}};t([pt()],Lt.prototype,"label",void 0),t([pt()],Lt.prototype,"path",void 0),t([pt({type:Boolean,reflect:!0})],Lt.prototype,"disabled",void 0),Lt=t([lt("switch-manager-fab")],Lt);const Dt="M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z",Tt=t=>t.stopPropagation(),Pt=[{name:"Switch Manager",path:"/switch_manager"}];let Nt=class extends rt{constructor(){super(...arguments),this.narrow=!1,this._data=[],this._selected=[],this._sortColumn="name",this._sortDirection="asc",this._handleSwitchToggle=t=>{const e=t.currentTarget.item;this._toggleEnabled(e.switch_id,e.enabled)},this._handleBulkAction=t=>{const e=t.detail?.item?.value;"enable"===e?this._bulkSetEnabled(!0):"disable"===e?this._bulkSetEnabled(!1):"delete"===e&&this._bulkDeleteConfirm()}}connectedCallback(){super.connectedCallback();try{const t=JSON.parse(localStorage.getItem("switchManagerSort")||"{}");t.column&&(this._sortColumn=t.column),t.direction&&(this._sortDirection=t.direction)}catch{}this._populateSwitches()}_getColumns(){return this._columns||(this._columns={icon:{title:"",label:"Image",type:"flex",showNarrow:!0,moveable:!1,hideable:!1,minWidth:"90px",maxWidth:"90px",flex:0,template:t=>I`
          <div style=${"display:flex;align-items:center;justify-content:center;width:100%;"}>
            ${t.switch.valid_blueprint&&t.switch.blueprint.has_image?I`<img
                  src=${yt(t.blueprint_id+".png")}
                  alt=""
                  style=${"max-width:72px;max-height:48px;object-fit:contain;display:block;"}
                />`:I`<ha-svg-icon
                  .path=${"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z"}
                  style=${"color:var(--primary-color);width:40px;height:40px;"}
                ></ha-svg-icon>`}
          </div>
        `},name:{title:"Name",main:!0,sortable:!0,filterable:!0,flex:2,template:t=>t.error?I`<span style=${"color:var(--error-color);"}
                >${t.name} (${t.error})</span
              >`:t.name},service:{title:"Service",sortable:!0,filterable:!0,groupable:!0},type:{title:"Type",sortable:!0,filterable:!0,groupable:!0},state:{title:"State",sortable:!0,groupable:!0,type:"overflow",minWidth:"82px",maxWidth:"82px",template:t=>this.narrow?t.enabled?Z:I`<span style=${"font-size:0.75rem;padding:2px 8px;border-radius:12px;border:1px solid var(--divider-color);color:var(--secondary-text-color);white-space:nowrap;"}>Disabled</span>`:I`
                <ha-switch
                  @click=${Tt}
                  @change=${this._handleSwitchToggle}
                  .item=${t}
                  .checked=${t.enabled}
                ></ha-switch>
              `},actions:{title:"",label:"Actions",type:"overflow-menu",showNarrow:!0,lastFixed:!0,moveable:!1,hideable:!1,template:t=>I`
          <switch-manager-menu align="left">
            ${this._getOverflowItems(t).map(t=>I`
                <div
                  class="menu-item ${t.warning?"warning":""}"
                  @click=${t.action}
                >
                  <ha-svg-icon
                    .path=${t.path}
                    style=${t.warning?"":"color:var(--secondary-text-color);"}
                  ></ha-svg-icon>
                  ${t.label}
                </div>
              `)}
          </switch-manager-menu>
        `}}),this._columns}_getOverflowItems(t){return[{path:t.enabled?"M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9":"M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M10,16.5L16,12L10,7.5V16.5Z",label:t.enabled?"Disable":"Enable",action:()=>this._toggleEnabled(t.switch_id,t.enabled)},{path:"M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z",label:"Duplicate",action:()=>this._duplicate(t.switch_id)},{path:Dt,label:"Delete",action:()=>this._deleteConfirm(t),warning:!0}]}render(){return I`
      <hass-tabs-subpage-data-table
        .hass=${this.hass}
        .narrow=${this.narrow}
        .route=${this.route}
        .tabs=${Pt}
        mainPage
        .columns=${this._getColumns()}
        .data=${this._data}
        .id=${"switch_id"}
        .initialSorting=${{column:this._sortColumn,direction:this._sortDirection}}
        .noDataText=${0===this._data.length?"No Switches configured":"No matches found"}
        .searchLabel=${"Search switches"}
        clickable
        selectable
        .selected=${this._selected.length}
        hasFab
        @row-click=${this._handleRowClick}
        @selection-changed=${this._handleSelectionChanged}
        @sorting-changed=${this._handleSortingChanged}
      >
        <div slot="toolbar-icon" class="toolbar-actions">
          ${this.narrow?Z:I`<span class="version">v${this.panel.config.version}</span>`}
          <ha-icon-button
            .path=${"M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z"}
            .label=${"Help"}
            @click=${this._showHelp}
          ></ha-icon-button>
        </div>

        <ha-dropdown slot="selection-bar" @wa-select=${this._handleBulkAction}>
          ${this.narrow?I`<ha-assist-chip slot="trigger" .label=${"Actions"}>
                <ha-svg-icon
                  slot="trailing-icon"
                  .path=${"M7,10L12,15L17,10H7Z"}
                ></ha-svg-icon>
              </ha-assist-chip>`:I`<ha-icon-button
                slot="trigger"
                .path=${"M12,16A2,2 0 0,1 14,18A2,2 0 0,1 12,20A2,2 0 0,1 10,18A2,2 0 0,1 12,16M12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12A2,2 0 0,1 12,10M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4Z"}
                .label=${"Actions"}
              ></ha-icon-button>`}
          <ha-dropdown-item value="enable">
            <ha-svg-icon slot="icon" .path=${"M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M17,15A3,3 0 0,1 14,12A3,3 0 0,1 17,9A3,3 0 0,1 20,12A3,3 0 0,1 17,15Z"}></ha-svg-icon>
            Enable
          </ha-dropdown-item>
          <ha-dropdown-item value="disable">
            <ha-svg-icon slot="icon" .path=${"M17,7H7A5,5 0 0,0 2,12A5,5 0 0,0 7,17H17A5,5 0 0,0 22,12A5,5 0 0,0 17,7M7,15A3,3 0 0,1 4,12A3,3 0 0,1 7,9A3,3 0 0,1 10,12A3,3 0 0,1 7,15Z"}></ha-svg-icon>
            Disable
          </ha-dropdown-item>
          <ha-dropdown-item value="delete" variant="danger">
            <ha-svg-icon slot="icon" .path=${Dt}></ha-svg-icon>
            Delete selected
          </ha-dropdown-item>
        </ha-dropdown>

        <switch-manager-fab
          slot="fab"
          label="Add Switch"
          .path=${"M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"}
          @click=${this._showBlueprintDialog}
        ></switch-manager-fab>
      </hass-tabs-subpage-data-table>
    `}_handleRowClick(t){this._editSwitch(t.detail.id)}_handleSelectionChanged(t){this._selected=t.detail.value}_handleSortingChanged(t){this._sortColumn=t.detail.column,this._sortDirection=t.detail.direction,localStorage.setItem("switchManagerSort",JSON.stringify({column:this._sortColumn,direction:this._sortDirection}))}_clearSelection(){this._table?.clearSelection(),this._selected=[]}_populateSwitches(){this.hass.callWS({type:wt("configs")}).then(t=>{const e=[];Object.values(t.configs).forEach(t=>{const i=t.valid_blueprint?t.blueprint:{id:t.blueprint,service:"",name:""};e.push({switch:t,blueprint_id:i.id,switch_id:t.id,error:t._error,enabled:t.enabled,name:t.name,service:i.service||"",type:i.name||"",state:t.enabled?"Enabled":"Disabled",actions:t.id})}),this._data=e})}_editSwitch(t){$t(ft(`edit/${t}`))}async _toggleEnabled(t,e){try{const i=await this.hass.callWS({type:wt("config/enabled"),enabled:!e,config_id:t});this._populateSwitches(),Ct(this,"Switch "+(i.enabled?"Enabled":"Disabled"))}catch(t){Ct(this,t.message)}}async _bulkSetEnabled(t){const e=[...this._selected];if(!e.length)return;let i=0;for(const s of e)try{await this.hass.callWS({type:wt("config/enabled"),enabled:t,config_id:s})}catch(t){i++}this._populateSwitches(),this._clearSelection();const s=t?"enabled":"disabled";Ct(this,i?`${i} of ${e.length} switches could not be ${s}`:`${e.length} ${1===e.length?"switch":"switches"} ${s}`)}_bulkDeleteConfirm(){const t=this._selected.length;t&&St(this,"switch-manager-dialog-confirm",()=>Promise.resolve().then(function(){return Zt}),{title:1===t?"Delete selected switch?":"Delete selected switches?",text:1===t?"The selected switch will be permanently deleted.":`The ${t} selected switches will be permanently deleted.`,confirmText:"Delete",dismissText:"Cancel",confirm:()=>this._bulkDelete(),confirmation:!0,destructive:!0})}async _bulkDelete(){const t=[...this._selected];let e=0;for(const i of t)try{await this.hass.callWS({type:wt("config/delete"),config_id:i.toString()})}catch(t){e++}this._populateSwitches(),this._clearSelection(),Ct(this,e?`${e} of ${t.length} switches could not be deleted`:`${t.length} ${1===t.length?"switch":"switches"} deleted`)}async _duplicate(t){try{const e=await this.hass.callWS({type:wt("config/duplicate"),config_id:t});Ct(this,"Switch Duplicated"),$t(ft(`edit/${e.config_id}`))}catch(t){Ct(this,t.message)}}async _deleteConfirm(t){St(this,"switch-manager-dialog-confirm",()=>Promise.resolve().then(function(){return Zt}),{title:"Delete switch?",text:`${t.name} will be permanently deleted.`,confirmText:"Delete",dismissText:"Cancel",confirm:()=>this._delete(t.switch_id),confirmation:!0,destructive:!0})}async _delete(t){try{await this.hass.callWS({type:wt("config/delete"),config_id:t.toString()}),this._populateSwitches(),Ct(this,"Switch Deleted")}catch(t){Ct(this,t.message)}}_showHelp(){St(this,"switch-manager-dialog-help",()=>Promise.resolve().then(function(){return Ft}),{version:this.panel.config.version,documentation:this.panel.config.documentation})}_showBlueprintDialog(){St(this,"switch-manager-dialog-blueprint-selector",()=>Promise.resolve().then(function(){return Et}),{})}static{this.styles=a`
    :host {
      display: block;
      height: 100%;
    }
    hass-tabs-subpage-data-table {
      --data-table-row-height: 64px;
    }
    /* hass-tabs-subpage gives slot="toolbar-icon" children display:flex, which
       makes them block-level, so the version and the help button need one flex
       wrapper between them or they stack vertically. */
    .toolbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .version {
      font-size: 14px;
      opacity: 0.8;
      white-space: nowrap;
    }
  `}};t([pt({attribute:!1})],Nt.prototype,"hass",void 0),t([pt({type:Boolean})],Nt.prototype,"narrow",void 0),t([pt({attribute:!1})],Nt.prototype,"panel",void 0),t([pt({attribute:!1})],Nt.prototype,"route",void 0),t([ut()],Nt.prototype,"_data",void 0),t([ut()],Nt.prototype,"_selected",void 0),t([ut()],Nt.prototype,"_sortColumn",void 0),t([ut()],Nt.prototype,"_sortDirection",void 0),t([_t("hass-tabs-subpage-data-table")],Nt.prototype,"_table",void 0),Nt=t([lt("switch-manager-index")],Nt);const Ot=1;class qt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}const Bt=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends qt{constructor(t){if(super(t),t.type!==Ot||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const s=!!e[t];s===this.st.has(t)||this.nt?.has(t)||(s?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return j}});let Ut=class extends rt{constructor(){super(...arguments),this.index=0}render(){return!this.blueprint_actions||this.blueprint_actions.length<=1?I``:I`
      <div class="tabs" role="tablist">
        ${this.blueprint_actions.map((t,e)=>{const i=this.config_actions?.[e]?.sequence?.length||0;return I`
            <button
              class="tab ${e===this.index?"selected":""}"
              role="tab"
              index="${e}"
              @click=${()=>this._select(e)}
            >
              <span class="title">${t.title}</span>
              ${i?I`<span class="chip">${i}</span>`:""}
              ${"init"===t.title?I`<ha-svg-icon
                    class="init-icon"
                    .path=${"M7,8L2.5,12L7,16V8M17,8V16L21.5,12L17,8M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z"}
                  ></ha-svg-icon>`:""}
            </button>
          `})}
      </div>
    `}flash(t){const e=this.tabs?.querySelector(`[index="${t}"]`);e&&(e.removeAttribute("feedback"),e.setAttribute("feedback",""),setTimeout(()=>e.removeAttribute("feedback"),1e3))}_select(t){this.dispatchEvent(new CustomEvent("changed",{detail:{index:t}}))}static{this.styles=a`
    @keyframes feedback {
      to {
        border-color: #00e903;
        color: #00e903;
      }
    }
    :host {
      display: flex;
      justify-content: center;
    }
    .tabs {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 4px;
      max-width: 100%;
      overflow-x: auto;
      margin: 0 10px;
    }
    .tab {
      position: relative;
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      color: var(--secondary-text-color);
      font: inherit;
      text-transform: uppercase;
      padding: 12px 32px;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .tab.selected {
      border-bottom-color: var(--primary-color);
      color: var(--primary-color);
    }
    .tab[feedback] {
      animation: 0.4s feedback;
      animation-iteration-count: 2;
      animation-direction: alternate;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 20px;
      padding: 0 6px;
      border-radius: 10px;
      font-size: 12px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .init-icon {
      --mdc-icon-size: 18px;
    }
  `}};t([pt({attribute:!1})],Ut.prototype,"hass",void 0),t([pt({attribute:!1})],Ut.prototype,"blueprint_actions",void 0),t([pt({attribute:!1})],Ut.prototype,"config_actions",void 0),t([pt({type:Number,reflect:!0})],Ut.prototype,"index",void 0),t([_t(".tabs",!0)],Ut.prototype,"tabs",void 0),Ut=t([lt("switch-manager-button-actions")],Ut);let zt=class extends rt{constructor(){super(...arguments),this.narrow=!1,this.disabled=!1,this.sequence=[],this.button_index=0,this.action_index=0,this.is_new=!0,this._is_yaml=!1,this._dirty=!1,this._debug=!1,this._block_save=!1}render(){if(!this.config)return I``;const t=!!this.config._error;return I`
      <div class="toolbar">
        <ha-menu-button
          .hass=${this.hass}
          .narrow=${this.narrow}
        ></ha-menu-button>
        <ha-icon-button
          .path=${"M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z"}
          @click=${this._backTapped}
        ></ha-icon-button>
        <div class="main-title">Switch Manager - ${this.config?.name}</div>
        <switch-manager-menu align="left">
          <div
            class="menu-item"
            ?disabled=${!this.config||t}
            @click=${()=>this._showIdentifierAutoDiscoveryDialog()}
          >
            <ha-svg-icon .path=${"M10 7V9H9V15H10V17H6V15H7V9H6V7H10M16 7C17.11 7 18 7.9 18 9V15C18 16.11 17.11 17 16 17H12V7M16 9H14V15H16V9Z"}></ha-svg-icon>
            Identifier
          </div>
          <div class="menu-item" @click=${()=>this._showRenameDialog()}>
            <ha-svg-icon .path=${"M18,17H10.5L12.5,15H18M6,17V14.5L13.88,6.65C14.07,6.45 14.39,6.45 14.59,6.65L16.35,8.41C16.55,8.61 16.55,8.92 16.35,9.12L8.47,17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z"}></ha-svg-icon>
            Rename
          </div>
          <div class="menu-item" @click=${this._rotate}>
            <ha-svg-icon .path=${"M16.89,15.5L18.31,16.89C19.21,15.73 19.76,14.39 19.93,13H17.91C17.77,13.87 17.43,14.72 16.89,15.5M13,17.9V19.92C14.39,19.75 15.74,19.21 16.9,18.31L15.46,16.87C14.71,17.41 13.87,17.76 13,17.9M19.93,11C19.76,9.61 19.21,8.27 18.31,7.11L16.89,8.53C17.43,9.28 17.77,10.13 17.91,11M15.55,5.55L11,1V4.07C7.06,4.56 4,7.92 4,12C4,16.08 7.05,19.44 11,19.93V17.91C8.16,17.43 6,14.97 6,12C6,9.03 8.16,6.57 11,6.09V10L15.55,5.55Z"}></ha-svg-icon>
            Rotate
          </div>
          <div
            class="menu-item"
            ?disabled=${!this.config||t}
            @click=${this._showVariablesEditorDialog}
          >
            <ha-svg-icon .path=${"M8,3A2,2 0 0,0 6,5V9A2,2 0 0,1 4,11H3V13H4A2,2 0 0,1 6,15V19A2,2 0 0,0 8,21H10V19H8V14A2,2 0 0,0 6,12A2,2 0 0,0 8,10V5H10V3M16,3A2,2 0 0,1 18,5V9A2,2 0 0,0 20,11H21V13H20A2,2 0 0,0 18,15V19A2,2 0 0,1 16,21H14V19H16V14A2,2 0 0,1 18,12A2,2 0 0,1 16,10V5H14V3H16Z"}></ha-svg-icon>
            Variables
          </div>
          <div
            class="menu-item"
            ?disabled=${!this.config||t}
            @click=${this._showCopyFromDialog}
          >
            <ha-svg-icon .path=${"M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z"}></ha-svg-icon>
            Copy From
          </div>
          <div
            class="menu-item"
            ?disabled=${!this.config||this.is_new||t}
            @click=${this._toggleEnabled}
          >
            <ha-svg-icon .path=${"M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4M9,9V15H15V9"}></ha-svg-icon>
            ${this.config?.enabled?"Disable":"Enable"}
          </div>
          <div class="menu-divider"></div>
          <div
            class="menu-item"
            ?disabled=${!this.config||this.is_new||t}
            @click=${this._toggleDebug}
          >
            <ha-svg-icon .path=${"M14,12H10V10H14M14,16H10V14H14M20,8H17.19C16.74,7.22 16.12,6.55 15.37,6.04L17,4.41L15.59,3L13.42,5.17C12.96,5.06 12.5,5 12,5C11.5,5 11.04,5.06 10.59,5.17L8.41,3L7,4.41L8.62,6.04C7.88,6.55 7.26,7.22 6.81,8H4V10H6.09C6.04,10.33 6,10.66 6,11V12H4V14H6V15C6,15.34 6.04,15.67 6.09,16H4V18H6.81C7.85,19.79 9.78,21 12,21C14.22,21 16.15,19.79 17.19,18H20V16H17.91C17.96,15.67 18,15.34 18,15V14H20V12H18V11C18,10.66 17.96,10.33 17.91,10H20V8Z"}></ha-svg-icon>
            Debug
          </div>
          <div class="menu-divider"></div>
          <div
            class="menu-item ${Bt({warning:!this.is_new})}"
            ?disabled=${this.is_new}
            @click=${this._deleteConfirm}
          >
            <ha-svg-icon .path=${"M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z"}></ha-svg-icon>
            Delete
          </div>
        </switch-manager-menu>
      </div>

      <div class="view">
          ${t?Z:I`<h3 id="blueprint-name">${this.blueprint?.service} / ${this.blueprint?.name}</h3>`}

          <div id="switch-image" rotate="${this.config.rotate}">
            ${!this.blueprint||this.blueprint?.has_image?I`<svg id="switch-svg"></svg>`:I`<ha-svg-icon .path=${"M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z"}></ha-svg-icon>`}
          </div>

          ${t?Z:I`
            <switch-manager-button-actions
              .hass=${this.hass}
              .blueprint_actions=${this.blueprint?.buttons[this.button_index]?.actions}
              .config_actions=${this.config.buttons[this.button_index]?.actions}
              .index=${this.action_index}
              @changed=${this._actionChanged}
            ></switch-manager-button-actions>
          `}

          <ha-card outlined>
            <div class="card-content">
              ${this._errors?I`
                    <ha-alert alert-type="error">
                      ${this._errors}
                      ${this.config.is_mismatch?I`<button slot="action" class="alert-action" @click=${this._fixMismatch}>Fix</button>`:""}
                    </ha-alert>
                  `:""}
              ${this.config&&!this.config.enabled?I`
                    <ha-alert alert-type="info">
                      Switch is disabled
                      <button slot="action" class="alert-action" @click=${this._toggleEnabled}>Enable</button>
                    </ha-alert>
                  `:""}
              ${t?Z:I`
                <div id="sequence-container">
                  <div class="header">
                    <h2 id="sequence-heading" class="name">
                      Sequence
                      <ha-selector-select
                        id="mode-selector"
                        .hass=${this.hass}
                        .value=${this.config?.buttons[this.button_index]?.actions[this.action_index]?.mode}
                        label="Mode"
                        .selector=${{select:{mode:"dropdown",options:vt.map(t=>({label:t.charAt(0).toUpperCase()+t.slice(1),value:t}))}}}
                        @value-changed=${this._modeValueChanged}
                      ></ha-selector-select>
                      ${this._canLoop()?I`
                            <span id="loop-options">
                              <ha-formfield
                                label="Repeat until ${this._releaseTitle()}"
                                title="Run the sequence again and again until the release event of this button arrives. The variable repeat_count (0, 1, 2, …) counts the runs."
                              >
                                <ha-switch
                                  .checked=${!!this._currentAction()?.loop}
                                  @change=${this._loopChanged}
                                ></ha-switch>
                              </ha-formfield>
                              ${this._currentAction()?.loop?I`<label id="loop-interval">
                                    <span>Interval (ms)</span>
                                    <input
                                      type="number"
                                      min="50"
                                      max="5000"
                                      step="50"
                                      .value=${String(this._currentAction()?.loop_interval??250)}
                                      @change=${this._loopIntervalChanged}
                                    />
                                  </label>`:Z}
                            </span>
                          `:Z}
                    </h2>
                    <switch-manager-menu align="left">
                      <div class="menu-item" @click=${this._toggleYaml}>
                        <ha-svg-icon .path=${this._is_yaml?"M21 13.1C20.9 13.1 20.7 13.2 20.6 13.3L19.6 14.3L21.7 16.4L22.7 15.4C22.9 15.2 22.9 14.8 22.7 14.6L21.4 13.3C21.3 13.2 21.2 13.1 21 13.1M19.1 14.9L13 20.9V23H15.1L21.2 16.9L19.1 14.9M21 3H13V9H21V3M19 7H15V5H19V7M13 18.06V11H21V11.1C20.24 11.1 19.57 11.5 19.19 11.89L18.07 13H15V16.07L13 18.06M11 3H3V13H11V3M9 11H5V5H9V11M11 20.06V15H3V21H11V20.06M9 19H5V17H9V19Z":"M8,12H16V14H8V12M10,20H6V4H13V9H18V12.1L20,10.1V8L14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H10V20M8,18H12.1L13,17.1V16H8V18M20.2,13C20.3,13 20.5,13.1 20.6,13.2L21.9,14.5C22.1,14.7 22.1,15.1 21.9,15.3L20.9,16.3L18.8,14.2L19.8,13.2C19.9,13.1 20,13 20.2,13M20.2,16.9L14.1,23H12V20.9L18.1,14.8L20.2,16.9Z"}></ha-svg-icon>
                        ${this._is_yaml?"Visual Editor":"Yaml Editor"}
                      </div>
                    </switch-manager-menu>
                  </div>
                  ${this._is_yaml?I`<ha-yaml-editor
                        .hass=${this.hass}
                        .value=${this.sequence}
                        @value-changed=${this._configSequenceChanged}
                      ></ha-yaml-editor>`:I`<ha-automation-action
                        .hass=${this.hass}
                        role="region"
                        aria-labelledby="sequence-heading"
                        .actions=${this.sequence}
                        @value-changed=${this._configSequenceChanged}
                        .narrow=${this.narrow}
                        .disabled=${this.disabled}
                      ></ha-automation-action>`}
                </div>
              `}
            </div>
          </ha-card>

          ${t?Z:I`
            <div class="fab-container">
              <switch-manager-fab
                label="Save"
                .path=${"M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z"}
                collapse
                @click=${this._save}
                class=${Bt({dirty:this._dirty,blocked:this._block_save})}
              ></switch-manager-fab>
            </div>
          `}
        </div>
    `}connectedCallback(){super.connectedCallback(),this._loadConfig(),this._startListeners()}disconnectedCallback(){this._killListener("_reloadListener"),this._killListener("_subscribedMonitor"),super.disconnectedCallback()}_killListener(t){return!!this[t]&&(this[t](),this[t]=void 0,!0)}async _startListeners(){this._reloadListener=await this.hass.connection.subscribeEvents(t=>{"switch_manager"===t.data.domain&&"reload"===t.data.service&&this._loadConfig()},"call_service")}_loadConfig(){"id"in this.params?(this.is_new=!1,this.hass.callWS({type:wt("configs"),config_id:this.params.id}).then(t=>this._setConfig(t.config))):(this.is_new=!0,this._dirty=!0,"blueprint"in this.params&&this._loadBlueprint(this.params.blueprint).then(t=>{this._setConfig(function(t){const e={id:null,name:"New Switch",enabled:!0,identifier:"",blueprint:t,valid_blueprint:!0,buttons:[],is_mismatch:!1,rotate:0};return t.buttons.forEach((t,i)=>{e.buttons[i]={actions:[]},t.actions.forEach((t,s)=>{e.buttons[i].actions[s]={mode:vt[0],sequence:[]}})}),e}(t.blueprint)),this._showRenameDialog(!0)}))}_loadBlueprint(t){return this.hass.callWS({type:wt("blueprints"),blueprint_id:t})}_setConfig(t){if(this.config=t,t._error)return this._errors=t._error,void(this._block_save=!0);this._setBlueprint(t.blueprint),this._updateSequence(),this._monitor()}async _monitor(){this.is_new||(this._killListener("_subscribedMonitor"),this._subscribedMonitor=await this.hass.connection.subscribeMessage(t=>{if("action_triggered"===t.event){if(!this.config?.identifier)return;if(t.button===this.button_index&&(this.blueprint?.buttons[this.button_index]?.actions.length??0)>1&&this.button_actions.flash(t.action),1===this.blueprint?.buttons?.length)return void Ct(this,"Button Pressed");const e=this.svg?.querySelector(`[index="${t.button}"]`);e&&(e.removeAttribute("pressed"),e.setAttribute("pressed",""),setTimeout(()=>e.removeAttribute("pressed"),1e3))}"incoming"!==t.event&&"action_triggered"!==t.event||!this._debug||console.log(t)},{type:wt("config/monitor"),config_id:this.config.id}))}_setBlueprint(t){this.blueprint=t,this.requestUpdate(),this._drawSVG()}async _drawSVG(){if(!this.blueprint?.has_image)return;await this.updateComplete;const t=this.svg;if(t){const e=t.cloneNode(!1);t.parentNode.replaceChild(e,t)}const e=new Image;e.src=yt(`${this.blueprint.id}.png`),e.onload=()=>{const t=this.svg;if(!t)return;t.setAttributeNS(null,"viewBox",`0 0 ${e.width} ${e.height}`);const i=document.createElementNS("http://www.w3.org/2000/svg","image");i.setAttributeNS(null,"x","0"),i.setAttributeNS(null,"y","0"),i.setAttributeNS(null,"width",e.width.toString()),i.setAttributeNS(null,"height",e.height.toString()),i.setAttributeNS("http://www.w3.org/1999/xlink","href",e.src),i.setAttributeNS(null,"visibility","visible"),t.prepend(i)},this.blueprint.buttons.length>1&&this.blueprint.buttons.forEach((t,e)=>{let i;if(t.x>-1&&t.y>-1&&t.width>0&&t.height>0)i=document.createElementNS("http://www.w3.org/2000/svg","rect"),i.setAttributeNS(null,"x",t.x.toString()),i.setAttributeNS(null,"y",t.y.toString()),i.setAttributeNS(null,"width",t.width.toString()),i.setAttributeNS(null,"height",t.height.toString());else if(t.x>-1&&t.y>-1&&t.width>0)i=document.createElementNS("http://www.w3.org/2000/svg","circle"),i.setAttributeNS(null,"cx",t.x.toString()),i.setAttributeNS(null,"cy",t.y.toString()),i.setAttributeNS(null,"r",t.width.toString());else{if(!t.d)return;i=document.createElementNS("http://www.w3.org/2000/svg","path"),i.setAttributeNS(null,"d",t.d.toString())}i.setAttribute("class","button"),i.setAttribute("index",e.toString()),this.button_index===e&&i.setAttribute("selected",""),this._buttonTotalSequence(this.config.buttons[e])||i.setAttribute("empty",""),i.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),this._setButtonIndex(parseInt(t.target.getAttribute("index")))}),this.svg?.append(i)})}_buttonTotalSequence(t){let e=0;return t.actions.forEach(t=>e+=t.sequence.length),e}_updateSequence(t){t&&(this.config.buttons[this.button_index].actions[this.action_index].sequence=t),this.sequence=[...this.config?.buttons[this.button_index]?.actions[this.action_index]?.sequence||[]]}_validate(){return this._errors=void 0,!!this.config?.identifier||(this._showIdentifierAutoDiscoveryDialog({continueSave:!0}),!1)}_save(){!this._block_save&&this._validate()&&this.config&&!this.config._error&&(this._block_save=!0,this._dirty=!1,this.hass.callWS({type:wt("config/save"),config:{...this.config,blueprint:this.config.blueprint.id}}).then(t=>{this.is_new&&(this.is_new=!1,this.config.id=t.config_id,$t(ft(`edit/${t.config_id}`)),this._monitor()),Ct(this,"Switch Saved")}).catch(t=>{Ct(this,t.message),this._errors=t.message,this._dirty=!0}).finally(()=>this._block_save=!1))}_backTapped(){$t(ft())}_actionChanged(t){this._setActionIndex(t.detail.index)}_setButtonIndex(t){t!==this.button_index&&(this.button_index=t,this.svg?.querySelector("[selected]")?.removeAttribute("selected"),this.svg?.querySelector(`[index="${t}"]`)?.setAttribute("selected",""),this._setActionIndex(0))}_setActionIndex(t){this.action_index=t,this._updateSequence(),this._is_yaml&&this._yamlEditor?.setValue(this.sequence)}_configSequenceChanged(t){let e=t.detail.value;!this._is_yaml||e&&Array.isArray(e)||(e=[]),this.requestUpdate("config"),this._updateSequence(e),this._errors=void 0,this._dirty=!0}_rotate(){this.config.rotate=this.config.rotate>=3?0:this.config.rotate+1,this.requestUpdate("config"),this._dirty=!0}_toggleDebug(){this._debug=!this._debug,Ct(this,"Debug "+(this._debug?"Enabled. View dev console":"Disabled"))}_toggleYaml(){this._is_yaml=!this._is_yaml,this.updateComplete.then(()=>{this._is_yaml&&this._yamlEditor?.setValue(this.sequence)})}_currentAction(){return this.config?.buttons[this.button_index]?.actions[this.action_index]}_currentBlueprintAction(){return this.blueprint?.buttons[this.button_index]?.actions[this.action_index]}_canLoop(){const t=this._currentBlueprintAction()?.release_index;return null!=t}_releaseTitle(){const t=this._currentBlueprintAction()?.release_index;return null==t?"release":this.blueprint?.buttons[this.button_index]?.actions[t]?.title??"release"}_loopChanged(t){const e=this._currentAction();if(!e)return;const i=t.target.checked;!!e.loop!==i&&(e.loop=i,i&&!e.loop_interval&&(e.loop_interval=250),this.requestUpdate("config"),this._dirty=!0)}_loopIntervalChanged(t){const e=this._currentAction();if(!e)return;let i=parseInt(t.target.value,10);isNaN(i)&&(i=250),i=Math.min(5e3,Math.max(50,i)),e.loop_interval!==i&&(e.loop_interval=i,this.requestUpdate("config"),this._dirty=!0)}_modeValueChanged(t){const e=this.config?.buttons[this.button_index]?.actions[this.action_index]?.mode;e!==t.detail.value&&(this.config.buttons[this.button_index].actions[this.action_index].mode=t.detail.value,this.requestUpdate("config"),this._dirty=!0)}_toggleEnabled(){this.config&&!this.is_new&&(this.config.enabled=!this.config.enabled,this.hass.callWS({type:wt("config/enabled"),enabled:this.config.enabled,config_id:this.config.id}),this.requestUpdate("config"))}_fixMismatch(){this.config&&this.hass.callWS({type:wt("config/save"),config:{...this.config,blueprint:this.config.blueprint.id},fix_mismatch:!0}).then(t=>{this._errors=void 0,this._block_save=!1,this.button_index=0,this.action_index=0,this._setConfig(t.config),Ct(this,"Mismatch Fixed")}).catch(t=>{this._errors=t.message,Ct(this,t.message)})}_deleteConfirm(){this.is_new||St(this,"switch-manager-dialog-confirm",()=>Promise.resolve().then(function(){return Zt}),{title:"Delete switch?",text:`${this.config?.name} will be permanently deleted.`,confirmText:"Delete",dismissText:"Cancel",confirm:()=>{this.hass.callWS({type:wt("config/delete"),config_id:this.config.id.toString()}).then(()=>$t(ft()))},confirmation:!0,destructive:!0})}_showIdentifierAutoDiscoveryDialog({continueSave:t=!1,creating:e=!1}={}){St(this,"switch-manager-dialog-identifier-auto-discovery",()=>Promise.resolve().then(function(){return Gt}),{switch_id:this.config?.id,identifier:this.config?.identifier,blueprint:this.blueprint,required:t,update:e=>{this.config.identifier=e.identifier,this._dirty=!0,this.requestUpdate(),t&&e.identifier&&this._save()},onClose:t=>{!e||t||this.config?.identifier||$t(ft())}})}_showRenameDialog(t=!1){St(this,"switch-manager-dialog-rename-switch",()=>Promise.resolve().then(function(){return Xt}),{config:this.config,update:t=>{this.config.name=t.name,this._dirty=!0,this.requestUpdate()},onClose:e=>{t&&(e?this._showIdentifierAutoDiscoveryDialog({creating:!0}):$t(ft()))}})}_showCopyFromDialog(){St(this,"switch-manager-dialog-copy-from",()=>Promise.resolve().then(function(){return ee}),{blueprint_id:this.config?.blueprint?.id,current_switch_id:this.config?.id,update:t=>{this.config.buttons=t.buttons,!1!==t.variables&&(this.config.variables=t.variables),this._dirty=!0,this._updateSequence(),this._drawSVG()},onClose:()=>{}})}_showVariablesEditorDialog(){St(this,"switch-manager-dialog-variables-editor",()=>Promise.resolve().then(function(){return se}),{config:this.config,update:t=>{this.config.variables=t.variables,this._dirty=!0,this.requestUpdate()},onClose:()=>{}})}static{this.styles=a`
    @keyframes pressed {
      to {
        fill: #3ff17975;
        stroke: #00e903;
      }
    }
    :host {
      --max-width: 1040px;
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      box-sizing: border-box;
      padding: 0 12px;
      background-color: var(
        --app-header-background-color,
        var(--app-header-background-color, var(--primary-color))
      );
      color: var(--app-header-text-color, var(--text-primary-color, #fff));
      font-size: 20px;
      font-weight: 400;
      position: sticky;
      top: 0;
      z-index: 5;
    }
    .toolbar .main-title {
      flex: 1;
      margin: 0 16px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .menu-item ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .menu-item.warning,
    .menu-item.warning ha-svg-icon {
      color: var(--error-color, #db4437);
    }
    .alert-action {
      background: none;
      border: none;
      cursor: pointer;
      font: inherit;
      text-transform: uppercase;
      font-weight: 500;
      color: var(--primary-color);
      padding: 8px 12px;
    }
    ha-card {
      margin: 0 auto;
      max-width: var(--max-width);
      --mdc-select-fill-color: transparent;
    }
    switch-manager-button-actions {
      max-width: var(--max-width);
      margin: 0 auto;
    }
    h3 {
      padding-left: 25px;
    }
    .view {
      height: calc(100vh - var(--header-height, 56px));
      display: block;
      overflow-y: auto;
      padding-bottom: 3em;
      box-sizing: border-box;
    }
    .header {
      display: flex;
      align-items: center;
    }
    .header:first-child {
      margin-top: -16px;
    }
    .header .name {
      font-size: 20px;
      font-weight: 400;
      flex: 1;
      margin-top: 0;
    }
    #switch-image {
      max-height: 380px;
      display: flex;
      margin: 1em;
      justify-content: center;
    }
    #switch-image[rotate="1"] svg {
      rotate: 90deg;
      max-width: 380px;
    }
    #switch-image[rotate="2"] svg {
      rotate: 180deg;
    }
    #switch-image[rotate="3"] svg {
      rotate: 270deg;
      max-width: 380px;
    }
    #sequence-container {
      padding: 28px 20px 0;
    }
    #mode-selector {
      display: inline-block;
      margin-left: 20px;
    }
    #loop-options {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      margin-left: 20px;
      font-size: 14px;
      font-weight: normal;
      vertical-align: middle;
    }
    #loop-interval {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    #loop-interval input {
      width: 80px;
      padding: 6px 8px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    #loop-interval input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    #switch-image > svg {
      overflow: visible;
      max-width: 800px;
    }
    #switch-image ha-svg-icon {
      fill: var(--primary-color);
      width: 260px;
      height: 260px;
    }
    #switch-image svg image {
      filter: drop-shadow(0px 0px 8px #00000033);
    }
    #switch-image svg .button {
      fill: #00000000;
      stroke: #00adff3d;
      stroke-width: 3;
      cursor: pointer;
    }
    #switch-image svg .button[empty] {
      fill: #cfcfcf66;
    }
    #switch-image svg .button[selected] {
      fill: #6bd3ff75;
      stroke: #0082e9;
    }
    #switch-image svg .button[pressed] {
      animation: 0.4s pressed;
      animation-iteration-count: 2;
      animation-direction: alternate;
    }
    .warning {
      color: var(--error-color);
    }
    .fab-container {
      position: fixed;
      right: 0;
      bottom: 0;
      overflow: hidden;
      padding: 1.2em;
      z-index: 1;
    }
    switch-manager-fab {
      position: relative;
    }
    switch-manager-fab[collapse] {
      bottom: calc(-80px - env(safe-area-inset-bottom));
      transition: bottom 0.3s;
    }
    switch-manager-fab.dirty {
      bottom: 0;
    }
    switch-manager-fab.blocked {
      bottom: calc(-80px - env(safe-area-inset-bottom));
    }
  `}};t([pt({attribute:!1})],zt.prototype,"hass",void 0),t([pt({type:Boolean})],zt.prototype,"narrow",void 0),t([pt({attribute:!1})],zt.prototype,"panel",void 0),t([pt({attribute:!1})],zt.prototype,"route",void 0),t([pt({attribute:!1})],zt.prototype,"params",void 0),t([pt({attribute:!1})],zt.prototype,"blueprint",void 0),t([pt({attribute:!1})],zt.prototype,"config",void 0),t([pt({type:Boolean})],zt.prototype,"disabled",void 0),t([ut()],zt.prototype,"_subscribedMonitor",void 0),t([ut()],zt.prototype,"_reloadListener",void 0),t([ut()],zt.prototype,"sequence",void 0),t([ut()],zt.prototype,"button_index",void 0),t([ut()],zt.prototype,"action_index",void 0),t([ut()],zt.prototype,"is_new",void 0),t([ut()],zt.prototype,"_is_yaml",void 0),t([ut()],zt.prototype,"_dirty",void 0),t([ut()],zt.prototype,"_debug",void 0),t([ut()],zt.prototype,"_block_save",void 0),t([ut()],zt.prototype,"_errors",void 0),t([_t("#switch-svg")],zt.prototype,"svg",void 0),t([_t("switch-manager-button-actions")],zt.prototype,"button_actions",void 0),t([_t("ha-yaml-editor")],zt.prototype,"_yamlEditor",void 0),zt=t([lt("switch-manager-switch-editor")],zt);const Rt=["ha-automation-action","ha-service-control","ha-selector","ha-yaml-editor","ha-card","ha-alert","ha-svg-icon","ha-icon-button","ha-menu-button","ha-switch","ha-formfield","hass-tabs-subpage-data-table","ha-data-table","ha-assist-chip","ha-dropdown","ha-dropdown-item"];let It=class extends rt{constructor(){super(...arguments),this.narrow=!1,this._params={},this._componentsLoaded=!1}set route(t){this._route=t;const e=t.path.split("/");"new"===e[1]?this._params={action:"new",blueprint:e[2]}:"edit"===e[1]?this._params={action:"edit",id:e[2]}:this._params={}}get route(){return this._route}render(){return this._componentsLoaded?"action"in this._params?I`
        <switch-manager-switch-editor
          .hass=${this.hass}
          .narrow=${this.narrow}
          .route=${this._route}
          .panel=${this.panel}
          .params=${this._params}
        ></switch-manager-switch-editor>
      `:I`
      <switch-manager-index
        .hass=${this.hass}
        .narrow=${this.narrow}
        .route=${this._route}
        .panel=${this.panel}
      ></switch-manager-index>
    `:I`<div class="loading">Loading…</div>`}async firstUpdated(){this.hass.loadFragmentTranslation("config"),this.hass.loadBackendTranslation("title"),this.hass.loadBackendTranslation("device_automation"),this.hass.loadBackendTranslation("config"),this.hass.loadBackendTranslation("services"),this.hass.loadBackendTranslation("selector"),this.hass.loadBackendTranslation("entity_component"),this._applyTheme();try{await async function(t){if(t.every(t=>customElements.get(t)))return;await mt(customElements.whenDefined("partial-panel-resolver"),"waiting for partial-panel-resolver");const e=document.createElement("partial-panel-resolver"),i=[{url_path:"tmp",component_name:"config"}];let s;if("function"==typeof e._getRoutes)s=e._getRoutes(i);else{if("function"!=typeof e._updateRoutes)throw new Error("partial-panel-resolver has neither _getRoutes nor _updateRoutes");e.hass={panels:i,auth:{},config:{state:"RUNNING"}},e._updateRoutes(),s=e.routerOptions}const o=s?.routes?.tmp;if(!o?.load)throw new Error("no tmp route in partial-panel-resolver");await mt(o.load(),"loading the config panel"),await mt(customElements.whenDefined("ha-panel-config"),"waiting for ha-panel-config");const n=document.createElement("ha-panel-config"),a=n.routerOptions?.routes?.automation;if(!a?.load)throw new Error("no automation route in ha-panel-config");await mt(a.load(),"loading the automation editor");const r=t.filter(t=>!customElements.get(t));if(r.length)throw new Error(`Failed to load components: ${r.join(", ")}`)}(Rt)}catch(t){console.error("switch_manager: loadHaComponents failed",t)}this._componentsLoaded=!0}updated(t){super.updated(t);const e=t.get("hass");e&&e.themes!==this.hass.themes&&this._applyTheme()}provideHass(t){t.hass=this.hass}_applyTheme(){this.style.backgroundColor="var(--primary-background-color)",this.style.color="var(--primary-text-color)",this.style.fontFamily="var(--mdc-typography-headline6-font-family, var(--mdc-typography-font-family, Roboto, sans-serif))"}static{this.styles=a`
    :host {
      display: block;
      /* hass-tabs-subpage-data-table sizes itself from its parent */
      height: 100%;
    }
    .loading {
      padding: 24px;
      color: var(--secondary-text-color);
    }
  `}};t([pt({attribute:!1})],It.prototype,"hass",void 0),t([pt({type:Boolean})],It.prototype,"narrow",void 0),t([pt({attribute:!1})],It.prototype,"panel",void 0),t([ut()],It.prototype,"_params",void 0),t([ut()],It.prototype,"_componentsLoaded",void 0),t([pt({attribute:!1})],It.prototype,"route",null),It=t([lt("switch-manager-panel")],It);let jt=class extends rt{showDialog(t){this._params=t}closeDialog(){this._params&&(this._params=void 0,At(this))}render(){return this._params?I`
      <switch-manager-dialog
        @closed=${this._dismiss}
        .heading=${this._params.title||"Confirm"}
      >
        <div>${this._params.text||""}</div>
        ${this._params.prompt?I`<input
              id="prompt-input"
              class="text-input"
              type="text"
              .value=${this._params.promptValue||""}
            />`:""}
        <button slot="actions" @click=${this._dismiss}>
          ${this._params.dismissText||"Cancel"}
        </button>
        <button
          slot="actions"
          @click=${this._confirm}
          class=${this._params.destructive?"destructive":""}
        >
          ${this._params.confirmText||"OK"}
        </button>
      </switch-manager-dialog>
    `:I``}_dismiss(){this._params?.cancel?.(),this.closeDialog()}_confirm(){this._params?.confirm?.(),this.closeDialog()}static{this.styles=a`
    .text-input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 8px;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
  `}};t([ut()],jt.prototype,"_params",void 0),jt=t([lt("switch-manager-dialog-confirm")],jt);var Zt=Object.freeze({__proto__:null,get SwitchManagerDialogConfirm(){return jt}});let Wt=class extends rt{showDialog(t){this._params=t}closeDialog(){this._params&&(this._params=void 0,At(this))}render(){return this._params?I`
      <switch-manager-dialog
        @closed=${this._close}
        .heading=${"Switch Manager"}
      >
        <div class="help">
          <p>
            Switch Manager handles the button presses of your wireless switches
            in one place — anything that arrives on the event bus or over MQTT.
            Each switch is set up from a blueprint for its model, so the actions
            behind every button are configured here instead of cluttering your
            automations.
          </p>
          ${this._params.documentation?I`<p>
                <a
                  href=${this._params.documentation}
                  target="_blank"
                  rel="noreferrer"
                >
                  Learn more about Switch Manager
                </a>
              </p>`:""}
          ${this._params.version?I`<div class="version">Version ${this._params.version}</div>`:""}
        </div>
        <button slot="actions" @click=${this._close}>Close</button>
      </switch-manager-dialog>
    `:I``}_close(){this.closeDialog()}static{this.styles=a`
    /* switch-manager-dialog only caps the surface at 90vw, which on a desktop
       would stretch these paragraphs across the whole window. */
    .help {
      max-width: 460px;
    }
    p {
      margin: 0 0 16px;
      line-height: var(--ha-line-height-normal, 1.6);
    }
    p:last-of-type {
      margin-bottom: 0;
    }
    a {
      color: var(--primary-color);
    }
    .version {
      margin-top: 24px;
      color: var(--secondary-text-color);
      font-size: 14px;
    }
  `}};t([ut()],Wt.prototype,"_params",void 0),Wt=t([lt("switch-manager-dialog-help")],Wt);var Ft=Object.freeze({__proto__:null,get SwitchManagerDialogHelp(){return Wt}});const Jt="__all__",Kt="__custom__";let Qt=class extends rt{constructor(){super(...arguments),this._identifier="",this._discovered=[],this._listening=!1,this._instances=[],this._instanceChoice=Jt,this._customBaseTopic="",this._instancesLoading=!1,this._error=""}showDialog(t){this._params=t,this._identifier=t.identifier||"",this._discovered=[],this._instances=[],this._instanceChoice=Jt,this._customBaseTopic="",this._error="",this.hass=this.parentElement?.hass||document.querySelector("home-assistant")?.hass,t.blueprint?.is_zigbee2mqtt?this._loadInstances().then(()=>this._startDiscovery()):this._startDiscovery()}async _loadInstances(){this._instancesLoading=!0;try{const t=await this.hass.callWS({type:wt("zigbee2mqtt/instances")});this._instances=t.instances||[]}catch{this._instances=[]}finally{this._instancesLoading=!1}}_baseTopics(){if(this._params?.blueprint?.is_zigbee2mqtt){if(this._instanceChoice===Kt){const t=this._customBaseTopic.trim().replace(/^\/+|\/+$/g,"");return t?[t]:void 0}return this._instanceChoice===Jt?this._instances.length?this._instances:void 0:[this._instanceChoice]}}_discoveryTopics(){const t=this._params?.blueprint?.mqtt_topic_format||"",e=this._baseTopics();if(!e)return[t];const i=t.split("/").slice(1).join("/");return e.map(t=>i?`${t}/${i}`:t)}_onInstanceChange(t){this._instanceChoice=t.target.value,this._restartDiscovery()}_onCustomBaseTopicChange(t){this._customBaseTopic=t.target.value,this._restartDiscovery()}_restartDiscovery(){this._stopDiscovery(),this._discovered=[],this._startDiscovery()}closeDialog(){this._close(!1)}_close(t){if(!this._params)return;this._stopDiscovery();const e=this._params;this._params=void 0,e.onClose?.(t),At(this)}async _startDiscovery(){const t=this._params.blueprint;if(t){this._listening=!0;try{this._unsubscribe=await this.hass.connection.subscribeMessage(t=>{t.identifier&&!this._discovered.some(e=>e.identifier===t.identifier)&&(this._discovered=[...this._discovered,{identifier:t.identifier,name:t.name}],this._identifier||this._selectIdentifier(t.identifier))},{type:wt("blueprints/auto_discovery"),blueprint_id:t.id,...this._baseTopics()?{base_topics:this._baseTopics()}:{}})}catch{this._listening=!1}}}_stopDiscovery(){this._unsubscribe?.(),this._unsubscribe=void 0,this._listening=!1}render(){return this._params?I`
      <switch-manager-dialog
        @closed=${this.closeDialog}
        heading="Switch Identifier"
      >
        <div class="content">
          <input
            class="text-input"
            type="text"
            placeholder="Identifier"
            .value=${this._identifier}
            @input=${t=>{this._identifier=t.target.value,this._error=""}}
          />
          ${this._error?I`<div class="error">${this._error}</div>`:""}
          ${this._params.required&&!this._identifier?I`<div class="identifier-ref hint">
                A switch needs an identifier before it can be saved. Press a
                button on the switch and pick it from the list below, or type
                the identifier yourself.
              </div>`:""}

          ${"event_entity"===this._params.blueprint?.event_type?I`<div class="identifier-ref">
                Identifier is the Home Assistant <b>device id</b> of the remote;
                its <code>event.*</code> entities are used.
                |
                <a href="/config/devices/dashboard" target="_blank" rel="noreferrer"
                  >Devices</a
                >
              </div>`:this._params.blueprint?.mqtt_topic_format?I`${this._params.blueprint.is_zigbee2mqtt?this._renderInstanceSelector():""}
                <div class="identifier-ref">
                  MQTT Discovery Topic${this._discoveryTopics().length>1?"s":""}:
                  <b>${this._discoveryTopics().join(", ")}</b>
                  |
                  <a href="/config/mqtt" target="_blank" rel="noreferrer"
                    >MQTT Tool</a
                  >
                </div>`:this._params.blueprint?.event_type?I`<div class="identifier-ref">
                ${"esphome"===this._params.blueprint.event_type&&this._params.blueprint.esphome_events?.length?I`ESPHome Events:
                      <b>${this._params.blueprint.esphome_events.join(", ")}</b>`:I`Event Type:
                      <b>${this._params.blueprint.event_type}</b>`}
                |
                <a href="/developer-tools/event" target="_blank" rel="noreferrer"
                  >Event Tool</a
                >
              </div>`:""}

          ${this._listening?I`
                <div class="discovery">
                  <p>
                    Press a button on your switch to auto-discover its
                    identifier...
                  </p>
                  <div class="spinner"></div>
                  ${this._discovered.length?I`
                        <div class="discovered-list">
                          ${this._discovered.map(t=>I`
                              <div
                                class="list-item ${t.identifier===this._identifier?"selected":""}"
                                @click=${()=>this._selectIdentifier(t.identifier)}
                              >
                                ${t.name?I`<b>${t.name}</b>
                                      <span class="list-item-sub">${t.identifier}</span>`:t.identifier}
                              </div>
                            `)}
                        </div>
                      `:""}
                </div>
              `:""}
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
        <button slot="actions" @click=${this._save}>Save</button>
      </switch-manager-dialog>
    `:I``}_renderInstanceSelector(){return this._instancesLoading?I`<div class="identifier-ref">Looking for Zigbee2MQTT instances...</div>`:I`
      <div class="instance-select">
        <label>
          Zigbee2MQTT instance
          <select .value=${this._instanceChoice} @change=${this._onInstanceChange}>
            ${this._instances.length?I`<option value=${Jt}>
                    All (${this._instances.length} found)
                  </option>
                  ${this._instances.map(t=>I`<option value=${t}>${t}</option>`)}`:I`<option value=${Jt}>
                  Default (${"zigbee2mqtt"})
                </option>`}
            <option value=${Kt}>Custom base topic...</option>
          </select>
        </label>
        ${this._instanceChoice===Kt?I`<input
              class="text-input"
              type="text"
              placeholder="Base topic, e.g. zigbee2mqtt"
              .value=${this._customBaseTopic}
              @change=${this._onCustomBaseTopicChange}
            />`:""}
        ${this._instances.length?"":I`<div class="identifier-ref hint">
              No Zigbee2MQTT instance detected on the broker (no retained
              <code>+/bridge/state</code>). Listening on the blueprint default;
              pick "Custom base topic..." if yours differs.
            </div>`}
      </div>
    `}_selectIdentifier(t){this._identifier=t,this._error=""}_save(){const t=this._identifier.trim();t?(this._params?.update?.({identifier:t}),this._close(!0)):this._error="Enter an identifier or press a button on the switch and select it below."}static{this.styles=a`
    .content {
      min-width: 300px;
    }
    .text-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    .text-input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .instance-select {
      margin-top: 16px;
    }
    .instance-select label {
      display: block;
      font-size: 0.9em;
      color: var(--secondary-text-color);
    }
    .instance-select select {
      display: block;
      width: 100%;
      box-sizing: border-box;
      margin-top: 4px;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    .instance-select select:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .instance-select .text-input {
      margin-top: 8px;
    }
    .identifier-ref.hint {
      margin-top: 8px;
    }
    .error {
      margin-top: 8px;
      font-size: 0.9em;
      color: var(--error-color, #db4437);
    }
    .identifier-ref {
      margin-top: 16px;
      font-size: 0.9em;
      color: var(--secondary-text-color);
    }
    .identifier-ref a {
      color: var(--primary-color);
    }
    .discovery {
      margin-top: 16px;
      text-align: center;
    }
    .discovered-list {
      margin-top: 8px;
      text-align: left;
    }
    .list-item {
      cursor: pointer;
      padding: 12px 8px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      margin-top: 4px;
    }
    .list-item.selected {
      border-color: var(--primary-color);
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .list-item-sub {
      display: block;
      font-size: 0.8em;
      color: var(--secondary-text-color);
      word-break: break-all;
    }
    .list-item:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .spinner {
      width: 32px;
      height: 32px;
      margin: 12px auto;
      border: 3px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-top-color: var(--primary-color);
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `}};t([ut()],Qt.prototype,"_params",void 0),t([ut()],Qt.prototype,"_identifier",void 0),t([ut()],Qt.prototype,"_discovered",void 0),t([ut()],Qt.prototype,"_listening",void 0),t([ut()],Qt.prototype,"_instances",void 0),t([ut()],Qt.prototype,"_instanceChoice",void 0),t([ut()],Qt.prototype,"_customBaseTopic",void 0),t([ut()],Qt.prototype,"_instancesLoading",void 0),t([ut()],Qt.prototype,"_error",void 0),Qt=t([lt("switch-manager-dialog-identifier-auto-discovery")],Qt);var Gt=Object.freeze({__proto__:null,get SwitchManagerDialogIdentifierAutoDiscovery(){return Qt}});let Yt=class extends rt{constructor(){super(...arguments),this._name=""}showDialog(t){this._params=t,this._name=t.config?.name||""}closeDialog(){this._close(!1)}_close(t){if(!this._params)return;const e=this._params;this._params=void 0,e.onClose?.(t),At(this)}render(){return this._params?I`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Rename Switch">
        <input
          class="text-input"
          type="text"
          placeholder="Name"
          .value=${this._name}
          autofocus
          @input=${t=>this._name=t.target.value}
        />
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
        <button slot="actions" @click=${this._save}>Save</button>
      </switch-manager-dialog>
    `:I``}_save(){this._name.trim()&&this._params?.update?.({name:this._name.trim()}),this._close(!0)}static{this.styles=a`
    .text-input {
      width: 100%;
      box-sizing: border-box;
      padding: 10px 12px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
      border-radius: 6px;
      background: var(--secondary-background-color, transparent);
      color: var(--primary-text-color);
      font: inherit;
    }
    .text-input:focus {
      outline: none;
      border-color: var(--primary-color);
    }
  `}};t([ut()],Yt.prototype,"_params",void 0),t([ut()],Yt.prototype,"_name",void 0),Yt=t([lt("switch-manager-dialog-rename-switch")],Yt);var Xt=Object.freeze({__proto__:null,get SwitchManagerDialogRenameSwitch(){return Yt}});let te=class extends rt{constructor(){super(...arguments),this._switches=[],this._copyVariables=!0}showDialog(t){this._params=t,this.hass=this.parentElement?.hass||document.querySelector("home-assistant")?.hass,this._loadSwitches()}closeDialog(){if(!this._params)return;const t=this._params;this._params=void 0,this._switches=[],t.onClose?.(),At(this)}async _loadSwitches(){const t=await this.hass.callWS({type:wt("copy_from_list"),blueprint_id:this._params.blueprint_id,skip_config_id:this._params.current_switch_id||""});this._switches=t.switches}render(){return this._params?I`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Copy From">
        <div class="content">
          ${0===this._switches.length?I`<p>No other switches with this blueprint found.</p>`:I`
                <label class="checkbox">
                  <input
                    type="checkbox"
                    .checked=${this._copyVariables}
                    @change=${t=>this._copyVariables=t.target.checked}
                  />
                  Copy variables
                </label>
                <div class="switch-list">
                  ${this._switches.map(t=>I`
                      <div
                        class="list-item"
                        @click=${()=>this._selectSwitch(t)}
                      >
                        ${t.name}
                      </div>
                    `)}
                </div>
              `}
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
      </switch-manager-dialog>
    `:I``}_selectSwitch(t){this._params?.update?.({buttons:JSON.parse(JSON.stringify(t.buttons)),variables:!!this._copyVariables&&JSON.parse(JSON.stringify(t.variables||{}))}),this.closeDialog()}static{this.styles=a`
    .content {
      min-width: 300px;
    }
    .switch-list {
      margin-top: 8px;
    }
    .list-item {
      cursor: pointer;
      padding: 12px 8px;
      border-radius: 4px;
    }
    .list-item:hover {
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
    }
    .checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
      cursor: pointer;
    }
  `}};t([ut()],te.prototype,"_params",void 0),t([ut()],te.prototype,"_switches",void 0),t([ut()],te.prototype,"_copyVariables",void 0),te=t([lt("switch-manager-dialog-copy-from")],te);var ee=Object.freeze({__proto__:null,get SwitchManagerDialogCopyFrom(){return te}});let ie=class extends rt{constructor(){super(...arguments),this._variables={}}showDialog(t){this._params=t,this._variables=JSON.parse(JSON.stringify(t.config?.variables||{})),this.updateComplete.then(()=>this._yamlEditor?.setValue(this._variables))}closeDialog(){if(!this._params)return;const t=this._params;this._params=void 0,t.onClose?.(),At(this)}render(){return this._params?I`
      <switch-manager-dialog @closed=${this.closeDialog} heading="Variables">
        <div class="content">
          <ha-yaml-editor
            .defaultValue=${this._variables}
            @value-changed=${t=>this._variables=t.detail.value}
          ></ha-yaml-editor>
        </div>
        <button slot="actions" @click=${this.closeDialog}>Cancel</button>
        <button slot="actions" @click=${this._save}>Save</button>
      </switch-manager-dialog>
    `:I``}_save(){this._params?.update?.({variables:this._variables}),this.closeDialog()}static{this.styles=a`
    .content {
      min-width: 400px;
    }
  `}};t([ut()],ie.prototype,"_params",void 0),t([ut()],ie.prototype,"_variables",void 0),t([_t("ha-yaml-editor")],ie.prototype,"_yamlEditor",void 0),ie=t([lt("switch-manager-dialog-variables-editor")],ie);var se=Object.freeze({__proto__:null,get SwitchManagerDialogVariablesEditor(){return ie}});export{It as SwitchManagerPanel};
