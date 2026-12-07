var X=globalThis,tt=X.ShadowRoot&&(X.ShadyCSS===void 0||X.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,kt=Symbol(),Lt=new WeakMap,V=class{constructor(t,i,r){if(this._$cssResult$=!0,r!==kt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=i}get styleSheet(){let t=this.o,i=this.t;if(tt&&t===void 0){let r=i!==void 0&&i.length===1;r&&(t=Lt.get(i)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),r&&Lt.set(i,t))}return t}toString(){return this.cssText}},_=e=>new V(typeof e=="string"?e:e+"",void 0,kt),f=(e,...t)=>{let i=e.length===1?e[0]:t.reduce((r,s,o)=>r+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+e[o+1],e[0]);return new V(i,e,kt)},zt=(e,t)=>{if(tt)e.adoptedStyleSheets=t.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let r=document.createElement("style"),s=X.litNonce;s!==void 0&&r.setAttribute("nonce",s),r.textContent=i.cssText,e.appendChild(r)}},ft=tt?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let i="";for(let r of t.cssRules)i+=r.cssText;return _(i)})(e):e;var{is:ve,defineProperty:ye,getOwnPropertyDescriptor:xe,getOwnPropertyNames:we,getOwnPropertySymbols:Se,getPrototypeOf:Ae}=Object,et=globalThis,Bt=et.trustedTypes,Ce=Bt?Bt.emptyScript:"",Te=et.reactiveElementPolyfillSupport,q=(e,t)=>e,$t={toAttribute(e,t){switch(t){case Boolean:e=e?Ce:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch{i=null}}return i}},Ft=(e,t)=>!ve(e,t),jt={attribute:!0,type:String,converter:$t,reflect:!1,useDefault:!1,hasChanged:Ft};Symbol.metadata??=Symbol("metadata"),et.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,i=jt){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(t,i),!i.noAccessor){let r=Symbol(),s=this.getPropertyDescriptor(t,r,i);s!==void 0&&ye(this.prototype,t,s)}}static getPropertyDescriptor(t,i,r){let{get:s,set:o}=xe(this.prototype,t)??{get(){return this[i]},set(n){this[i]=n}};return{get:s,set(n){let p=s?.call(this);o?.call(this,n),this.requestUpdate(t,p,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??jt}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let t=Ae(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let i=this.properties,r=[...we(i),...Se(i)];for(let s of r)this.createProperty(s,i[s])}let t=this[Symbol.metadata];if(t!==null){let i=litPropertyMetadata.get(t);if(i!==void 0)for(let[r,s]of i)this.elementProperties.set(r,s)}this._$Eh=new Map;for(let[i,r]of this.elementProperties){let s=this._$Eu(i,r);s!==void 0&&this._$Eh.set(s,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let i=[];if(Array.isArray(t)){let r=new Set(t.flat(1/0).reverse());for(let s of r)i.unshift(ft(s))}else t!==void 0&&i.push(ft(t));return i}static _$Eu(t,i){let r=i.attribute;return r===!1?void 0:typeof r=="string"?r:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,i=this.constructor.elementProperties;for(let r of i.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return zt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,i,r){this._$AK(t,r)}_$ET(t,i){let r=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,r);if(s!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:$t).toAttribute(i,r.type);this._$Em=t,o==null?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,i){let r=this.constructor,s=r._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let o=r.getPropertyOptions(s),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:$t;this._$Em=s;let p=n.fromAttribute(i,o.type);this[s]=p??this._$Ej?.get(s)??p,this._$Em=null}}requestUpdate(t,i,r,s=!1,o){if(t!==void 0){let n=this.constructor;if(s===!1&&(o=this[t]),r??=n.getPropertyOptions(t),!((r.hasChanged??Ft)(o,i)||r.useDefault&&r.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,r))))return;this.C(t,i,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,i,{useDefault:r,reflect:s,wrapped:o},n){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??i??this[t]),o!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||r||(i=void 0),this._$AL.set(t,i)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,o]of this._$Ep)this[s]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[s,o]of r){let{wrapped:n}=o,p=this[s];n!==!0||this._$AL.has(s)||p===void 0||this.C(s,void 0,o,p)}}let t=!1,i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(i)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(i)}willUpdate(t){}_$AE(t){this._$EO?.forEach(i=>i.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(i=>this._$ET(i,this[i])),this._$EM()}updated(t){}firstUpdated(t){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[q("elementProperties")]=new Map,C[q("finalized")]=new Map,Te?.({ReactiveElement:C}),(et.reactiveElementVersions??=[]).push("2.1.2");var _t=globalThis,It=e=>e,it=_t.trustedTypes,Vt=it?it.createPolicy("lit-html",{createHTML:e=>e}):void 0,vt="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,yt="?"+T,Ee=`<${yt}>`,O=document,W=()=>O.createComment(""),G=e=>e===null||typeof e!="object"&&typeof e!="function",xt=Array.isArray,Jt=e=>xt(e)||typeof e?.[Symbol.iterator]=="function",bt=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qt=/-->/g,Kt=/>/g,D=RegExp(`>|${bt}(?:([^\\s"'>=/]+)(${bt}*=${bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wt=/'/g,Gt=/"/g,Qt=/^(?:script|style|textarea|title)$/i,wt=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),g=wt(1),Pe=wt(2),ri=wt(3),y=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Zt=new WeakMap,R=O.createTreeWalker(O,129);function Yt(e,t){if(!xt(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vt!==void 0?Vt.createHTML(t):t}var Xt=(e,t)=>{let i=e.length-1,r=[],s,o=t===2?"<svg>":t===3?"<math>":"",n=K;for(let p=0;p<i;p++){let l=e[p],m,b,c=-1,$=0;for(;$<l.length&&(n.lastIndex=$,b=n.exec(l),b!==null);)$=n.lastIndex,n===K?b[1]==="!--"?n=qt:b[1]!==void 0?n=Kt:b[2]!==void 0?(Qt.test(b[2])&&(s=RegExp("</"+b[2],"g")),n=D):b[3]!==void 0&&(n=D):n===D?b[0]===">"?(n=s??K,c=-1):b[1]===void 0?c=-2:(c=n.lastIndex-b[2].length,m=b[1],n=b[3]===void 0?D:b[3]==='"'?Gt:Wt):n===Gt||n===Wt?n=D:n===qt||n===Kt?n=K:(n=D,s=void 0);let k=n===D&&e[p+1].startsWith("/>")?" ":"";o+=n===K?l+Ee:c>=0?(r.push(m),l.slice(0,c)+vt+l.slice(c)+T+k):l+T+(c===-2?p:k)}return[Yt(e,o+(e[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),r]},Z=class e{constructor({strings:t,_$litType$:i},r){let s;this.parts=[];let o=0,n=0,p=t.length-1,l=this.parts,[m,b]=Xt(t,i);if(this.el=e.createElement(m,r),R.currentNode=this.el.content,i===2||i===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(s=R.nextNode())!==null&&l.length<p;){if(s.nodeType===1){if(s.hasAttributes())for(let c of s.getAttributeNames())if(c.endsWith(vt)){let $=b[n++],k=s.getAttribute(c).split(T),v=/([.?@])?(.*)/.exec($);l.push({type:1,index:o,name:v[2],strings:k,ctor:v[1]==="."?st:v[1]==="?"?ot:v[1]==="@"?at:H}),s.removeAttribute(c)}else c.startsWith(T)&&(l.push({type:6,index:o}),s.removeAttribute(c));if(Qt.test(s.tagName)){let c=s.textContent.split(T),$=c.length-1;if($>0){s.textContent=it?it.emptyScript:"";for(let k=0;k<$;k++)s.append(c[k],W()),R.nextNode(),l.push({type:2,index:++o});s.append(c[$],W())}}}else if(s.nodeType===8)if(s.data===yt)l.push({type:2,index:o});else{let c=-1;for(;(c=s.data.indexOf(T,c+1))!==-1;)l.push({type:7,index:o}),c+=T.length-1}o++}}static createElement(t,i){let r=O.createElement("template");return r.innerHTML=t,r}};function U(e,t,i=e,r){if(t===y)return t;let s=r!==void 0?i._$Co?.[r]:i._$Cl,o=G(t)?void 0:t._$litDirective$;return s?.constructor!==o&&(s?._$AO?.(!1),o===void 0?s=void 0:(s=new o(e),s._$AT(e,i,r)),r!==void 0?(i._$Co??=[])[r]=s:i._$Cl=s),s!==void 0&&(t=U(e,s._$AS(e,t.values),s,r)),t}var rt=class{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:i},parts:r}=this._$AD,s=(t?.creationScope??O).importNode(i,!0);R.currentNode=s;let o=R.nextNode(),n=0,p=0,l=r[0];for(;l!==void 0;){if(n===l.index){let m;l.type===2?m=new z(o,o.nextSibling,this,t):l.type===1?m=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(m=new nt(o,this,t)),this._$AV.push(m),l=r[++p]}n!==l?.index&&(o=R.nextNode(),n++)}return R.currentNode=O,s}p(t){let i=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(t,r,i),i+=r.strings.length-2):r._$AI(t[i])),i++}},z=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,r,s){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=r,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,i=this._$AM;return i!==void 0&&t?.nodeType===11&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=U(this,t,i),G(t)?t===d||t==null||t===""?(this._$AH!==d&&this._$AR(),this._$AH=d):t!==this._$AH&&t!==y&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Jt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==d&&G(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){let{values:i,_$litType$:r}=t,s=typeof r=="number"?this._$AC(t):(r.el===void 0&&(r.el=Z.createElement(Yt(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===s)this._$AH.p(i);else{let o=new rt(s,this),n=o.u(this.options);o.p(i),this.T(n),this._$AH=o}}_$AC(t){let i=Zt.get(t.strings);return i===void 0&&Zt.set(t.strings,i=new Z(t)),i}k(t){xt(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,r,s=0;for(let o of t)s===i.length?i.push(r=new e(this.O(W()),this.O(W()),this,this.options)):r=i[s],r._$AI(o),s++;s<i.length&&(this._$AR(r&&r._$AB.nextSibling,s),i.length=s)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){let r=It(t).nextSibling;It(t).remove(),t=r}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},H=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,r,s,o){this.type=1,this._$AH=d,this._$AN=void 0,this.element=t,this.name=i,this._$AM=s,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=d}_$AI(t,i=this,r,s){let o=this.strings,n=!1;if(o===void 0)t=U(this,t,i,0),n=!G(t)||t!==this._$AH&&t!==y,n&&(this._$AH=t);else{let p=t,l,m;for(t=o[0],l=0;l<o.length-1;l++)m=U(this,p[r+l],i,l),m===y&&(m=this._$AH[l]),n||=!G(m)||m!==this._$AH[l],m===d?t=d:t!==d&&(t+=(m??"")+o[l+1]),this._$AH[l]=m}n&&!s&&this.j(t)}j(t){t===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},st=class extends H{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===d?void 0:t}},ot=class extends H{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==d)}},at=class extends H{constructor(t,i,r,s,o){super(t,i,r,s,o),this.type=5}_$AI(t,i=this){if((t=U(this,t,i,0)??d)===y)return;let r=this._$AH,s=t===d&&r!==d||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,o=t!==d&&(r===d||s);s&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},nt=class{constructor(t,i,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){U(this,t)}},te={M:vt,P:T,A:yt,C:1,L:Xt,R:rt,D:Jt,V:U,I:z,H,N:ot,U:at,B:st,F:nt},Me=_t.litHtmlPolyfillSupport;Me?.(Z,z),(_t.litHtmlVersions??=[]).push("3.3.3");var ee=(e,t,i)=>{let r=i?.renderBefore??t,s=r._$litPart$;if(s===void 0){let o=i?.renderBefore??null;r._$litPart$=s=new z(t.insertBefore(W(),o),o,void 0,i??{})}return s._$AI(e),s};var St=globalThis,P=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ee(i,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return y}};P._$litElement$=!0,P.finalized=!0,St.litElementHydrateSupport?.({LitElement:P});var Ne=St.litElementPolyfillSupport;Ne?.({LitElement:P});(St.litElementVersions??=[]).push("4.2.2");var De={"pk-bg":"#1C1C1E","pk-card":"#2C2C2E","pk-subcard":"#353538","pk-tile":"#232325","pk-track":"#4A4A50","pk-text":"#F2F2F4","pk-text-2":"#9F9F9F","pk-label":"#9F9F9F","pk-heat":"#F08A4B","pk-ok":"#7FB38A","pk-warn":"#E5B454","pk-danger":"#EA8178","pk-today":"#6FA8DC","pk-heat-strong":"#AA6235","pk-ok-strong":"#597D61","pk-warn-strong":"#8F7034","pk-danger-strong":"#BE544B","pk-today-strong":"#4F789D","pk-selected-bg":"#FFFFFF","pk-selected-text":"#1C1C1E","pk-hairline":"rgba(255, 255, 255, 0.08)","pk-border-solid":"rgba(255, 255, 255, 0.10)","pk-scrim":"rgba(0, 0, 0, 0.62)","pk-shadow-dialog":"0 24px 64px rgba(0, 0, 0, 0.55)","pk-border-gradient":"linear-gradient(135deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.03) 45%, rgba(255, 255, 255, 0.10))","pk-heat-glow":"radial-gradient(circle at 50% 125%, rgba(240, 138, 75, 0.30), rgba(240, 138, 75, 0) 62%)","pk-radius-card":"20px","pk-radius-sub":"14px","pk-radius-tile":"14px","pk-radius-tile-sm":"10px","pk-radius-tile-lg":"16px","pk-radius-pill":"999px","pk-pad-card":"20px","pk-pad-card-list":"22px","pk-pad-card-lg":"24px","pk-gap":"16px","pk-gap-sub":"10px","pk-gap-section":"20px","pk-page-pad":"var(--pk-page-pad-top) var(--pk-page-pad-x) var(--pk-page-pad-bottom)","pk-page-pad-top":"24px","pk-page-pad-x":"32px","pk-page-pad-bottom":"112px","pk-font":"Inter, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif","pk-active":"1"},j={label:{size:"11px",weight:"600",tracking:"0.14em"},small:{size:"12px",weight:"400"},body:{size:"14px",weight:"400"},title:{size:"16px",weight:"600"},name:{size:"17px",weight:"500",tracking:"-0.01em"},meta:{size:"15px",weight:"400"},dialogTitle:{size:"20px",weight:"600"},stat:{size:"28px",weight:"600"},value:{size:"46px",weight:"500",tracking:"-0.03em"},stepperLarge:{size:"48px",weight:"500",tracking:"-0.03em"}},Re={"primary-background-color":"var(--pk-bg)","lovelace-background":"var(--pk-bg)","secondary-background-color":"var(--pk-subcard)","card-background-color":"var(--pk-card)","ha-card-background":"var(--pk-card)","ha-card-border-radius":"var(--pk-radius-card)","ha-card-border-color":"var(--pk-border-solid)","ha-card-border-width":"1px","ha-card-box-shadow":"none","primary-text-color":"var(--pk-text)","secondary-text-color":"var(--pk-text-2)","rgb-primary-text-color":"242, 242, 244","primary-color":"var(--pk-today)","text-primary-color":"var(--pk-bg)","accent-color":"var(--pk-heat)","divider-color":"var(--pk-hairline)","success-color":"var(--pk-ok)","warning-color":"var(--pk-warn)","error-color":"var(--pk-danger)","info-color":"var(--pk-today)","state-climate-heat-color":"var(--pk-heat)","app-header-background-color":"var(--pk-bg)","app-header-text-color":"var(--pk-text)","sidebar-background-color":"var(--pk-bg)","primary-font-family":"var(--pk-font)","ha-font-family-body":"var(--pk-font)","ha-heading-card-title-color":"var(--pk-label)","ha-heading-card-title-font-size":j.label.size,"ha-heading-card-title-font-weight":j.label.weight,"ha-heading-card-title-line-height":"normal","ha-heading-card-subtitle-color":"var(--pk-text-2)","ha-heading-card-subtitle-font-size":j.small.size,"ha-section-grid-column-gap":"var(--pk-gap)","ha-section-grid-row-gap":"var(--pk-gap)","ha-view-sections-column-gap":"var(--pk-gap)","ha-view-sections-row-gap":"var(--pk-gap-section)","masonry-view-card-margin":"calc(var(--pk-gap) / 2)","ha-badge-font-size":j.body.size},ki={...De,...Re},h=(e,t)=>`var(--${e}, ${t})`,Oe="var(--ha-card-background, var(--card-background-color))",ie=e=>`rgba(var(--rgb-primary-text-color, 33, 33, 33), ${e})`,B="var(--text-primary-color)",re={bg:h("pk-bg","var(--primary-background-color)"),card:h("pk-card",Oe),subcard:h("pk-subcard","var(--secondary-background-color)"),tile:h("pk-tile",ie(.06)),track:h("pk-track",ie(.15)),text:h("pk-text","var(--primary-text-color)"),text2:h("pk-text-2","var(--secondary-text-color)"),label:h("pk-label","var(--secondary-text-color)"),heat:h("pk-heat","var(--state-climate-heat-color, var(--warning-color))"),ok:h("pk-ok","var(--success-color)"),warn:h("pk-warn","var(--warning-color)"),danger:h("pk-danger","var(--error-color)"),today:h("pk-today","var(--info-color, var(--primary-color))"),heatStrong:h("pk-heat-strong",B),okStrong:h("pk-ok-strong",B),warnStrong:h("pk-warn-strong",B),dangerStrong:h("pk-danger-strong",B),todayStrong:h("pk-today-strong",B),selectedBg:h("pk-selected-bg","var(--primary-color)"),selectedText:h("pk-selected-text",B),hairline:h("pk-hairline","var(--divider-color)"),scrim:h("pk-scrim","rgba(0, 0, 0, 0.32)"),shadowDialog:h("pk-shadow-dialog","0 8px 32px rgba(0, 0, 0, 0.3)"),borderPaint:h("pk-border-gradient","linear-gradient(var(--ha-card-border-color, var(--divider-color)), var(--ha-card-border-color, var(--divider-color)))"),heatGlow:h("pk-heat-glow","none"),radiusCard:h("pk-radius-card","var(--ha-card-border-radius, 12px)"),radiusSub:h("pk-radius-sub","8px"),radiusTile:h("pk-radius-tile","8px"),radiusTileSm:h("pk-radius-tile-sm","6px"),radiusTileLg:h("pk-radius-tile-lg","10px"),radiusPill:h("pk-radius-pill","999px"),padCard:h("pk-pad-card","16px"),padCardList:h("pk-pad-card-list","16px"),padCardLg:h("pk-pad-card-lg","16px"),gap:h("pk-gap","8px"),gapSub:h("pk-gap-sub","8px"),gapSection:h("pk-gap-section","16px"),pagePad:h("pk-page-pad","8px"),font:h("pk-font","var(--ha-font-family-body, var(--primary-font-family, Roboto, sans-serif))")},x="44px",At={fadeEnd:"linear-gradient(to right, #000 calc(100% - 32px), transparent)"};var a=Object.fromEntries(Object.entries(re).map(([e,t])=>[e,_(t)]));function u(e){let t=j[e],i="tracking"in t?`letter-spacing: ${t.tracking};`:"";return _(`font-size: ${t.size}; font-weight: ${t.weight}; ${i}`)}var se=f`
  :host {
    font-family: ${a.font};
    color: ${a.text};
    -webkit-tap-highlight-color: transparent;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .pk-label {
    ${u("label")};
    text-transform: uppercase;
    color: ${a.label};
    line-height: 1.3;
  }
  .pk-small {
    ${u("small")};
    color: ${a.text2};
  }
  .pk-body {
    ${u("body")};
  }
  .pk-title {
    ${u("title")};
  }
  .pk-name {
    ${u("name")};
    color: ${a.text2};
  }
  .pk-meta {
    ${u("meta")};
    color: ${a.text2};
  }
  .pk-stat {
    ${u("stat")};
    font-variant-numeric: tabular-nums;
  }
  .pk-value {
    ${u("value")};
    line-height: 1.05;
    font-variant-numeric: tabular-nums;
  }
  .pk-secondary {
    color: ${a.text2};
  }
  .pk-ellipsis {
    display: block;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  /* Page and grid helpers for dashboards that are themselves a card. */
  .pk-page {
    padding: ${a.pagePad};
    background: ${a.bg};
  }
  .pk-grid {
    display: grid;
    gap: ${a.gap};
  }
  .pk-stack-sub {
    display: flex;
    flex-direction: column;
    gap: ${a.gapSub};
  }

  .pk-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  /* Shared button reset for every tappable block. */
  .pk-btn {
    appearance: none;
    margin: 0;
    border: 0;
    font: inherit;
    color: inherit;
    background: none;
    cursor: pointer;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  .pk-btn:focus-visible {
    outline: 2px solid ${a.today};
    outline-offset: 2px;
  }
  .pk-btn:disabled {
    cursor: default;
  }

  /* 44px round icon button on the tile surface (stepper, dialog close). */
  .pk-round {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: ${_(x)};
    height: ${_(x)};
    border-radius: ${a.radiusPill};
    background: ${a.tile};
    color: ${a.text};
    --mdc-icon-size: 22px;
  }
  .pk-round:disabled {
    color: ${a.text2};
    opacity: 0.5;
  }

  /* Full-size action buttons, e.g. dialog footers. Primary is white with dark text. */
  .pk-action {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    padding: 0 20px;
    border-radius: ${a.radiusSub};
    background: ${a.subcard};
    color: ${a.text};
    ${u("title")};
    --mdc-icon-size: 20px;
  }
  .pk-action--primary {
    background: ${a.selectedBg};
    color: ${a.selectedText};
  }
  .pk-action:disabled {
    opacity: 0.5;
  }
`;var L=e=>e??d;function Ct(e,t,i,r={}){return g`<button
    class="pk-btn pk-rowbtn"
    aria-label=${L(r.ariaLabel)}
    ?disabled=${!!r.disabled}
    @click=${i}
  >
    <span class="pk-rowbtn__text">
      <span class="pk-rowbtn__label">${e}</span>
      <span class="pk-rowbtn__value">${t}</span>
    </span>
    ${r.disabled?d:g`<ha-icon class="pk-rowbtn__chevron" icon="mdi:chevron-right"></ha-icon>`}
  </button>`}var Tt=f`
  .pk-valbtn {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    min-width: 76px;
    min-height: ${_(x)};
    padding: 6px 12px;
    border-radius: ${a.radiusSub};
    background: ${a.subcard};
    text-align: start;
  }
  .pk-valbtn__label,
  .pk-rowbtn__label {
    ${u("small")};
    color: ${a.text2};
    line-height: normal;
  }
  .pk-valbtn__value,
  .pk-rowbtn__value {
    ${u("title")};
    line-height: normal;
    color: ${a.text};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .pk-valbtn__value--muted {
    color: ${a.text2};
  }

  .pk-rowbtn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    min-height: ${_(x)};
    padding: 12px 16px;
    border-radius: ${a.radiusSub};
    background: ${a.subcard};
    text-align: start;
  }
  .pk-rowbtn__text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .pk-rowbtn__chevron {
    flex: none;
    color: ${a.text2};
    --mdc-icon-size: 22px;
  }
`;var S={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},E=e=>(...t)=>({_$litDirective$:e,values:t}),w=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,i,r){this._$Ct=t,this._$AM=i,this._$Ci=r}_$AS(t,i){return this.update(t,i)}update(t,i){return this.render(...i)}};var Et=E(class extends w{constructor(e){if(super(e),e.type!==S.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(let r in t)t[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(t)}let i=e.element.classList;for(let r of this.st)r in t||(i.remove(r),this.st.delete(r));for(let r in t){let s=!!t[r];s===this.st.has(r)||this.nt?.has(r)||(s?(i.add(r),this.st.add(r)):(i.remove(r),this.st.delete(r)))}return y}});function lt(e,t={}){let i={"pk-card":!0,"pk-card--list":t.padding==="list","pk-card--large":t.padding==="large","pk-card--accent":!!t.accent,...t.className?{[t.className]:!0}:{}};return g`<div class=${Et(i)}>
    ${t.accent?oe():d}
    <div class="pk-card__content">${e}</div>
  </div>`}var oe=()=>g`<div class="pk-glow" aria-hidden="true"></div>`,Pt=f`
  .pk-card {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    min-width: 0;
    padding: ${a.padCard};
    border: var(--ha-card-border-width, 1px) solid transparent;
    border-radius: ${a.radiusCard};
    /* 1px gradient border: card fill on the padding box, gradient on the border box. */
    background:
      linear-gradient(${a.card}, ${a.card}) padding-box,
      ${a.borderPaint} border-box;
    box-shadow: var(--ha-card-box-shadow, none);
    color: ${a.text};
  }
  .pk-card--list {
    padding: ${a.padCardList};
  }
  .pk-card--large {
    padding: ${a.padCardLg};
  }
  .pk-card__content {
    position: relative;
    min-width: 0;
  }
  .pk-glow {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background: ${a.heatGlow};
  }
`;var{I:Ue}=te,ae=e=>e;var le=e=>e.strings===void 0,ne=()=>document.createComment(""),F=(e,t,i)=>{let r=e._$AA.parentNode,s=t===void 0?e._$AB:t._$AA;if(i===void 0){let o=r.insertBefore(ne(),s),n=r.insertBefore(ne(),s);i=new Ue(o,n,e,e.options)}else{let o=i._$AB.nextSibling,n=i._$AM,p=n!==e;if(p){let l;i._$AQ?.(e),i._$AM=e,i._$AP!==void 0&&(l=e._$AU)!==n._$AU&&i._$AP(l)}if(o!==s||p){let l=i._$AA;for(;l!==o;){let m=ae(l).nextSibling;ae(r).insertBefore(l,s),l=m}}}return i},M=(e,t,i=e)=>(e._$AI(t,i),e),He={},pe=(e,t=He)=>e._$AH=t,ce=e=>e._$AH,pt=e=>{e._$AR(),e._$AA.remove()};var de=(e,t,i)=>{let r=new Map;for(let s=t;s<=i;s++)r.set(e[s],s);return r},Mt=E(class extends w{constructor(e){if(super(e),e.type!==S.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let r;i===void 0?i=t:t!==void 0&&(r=t);let s=[],o=[],n=0;for(let p of e)s[n]=r?r(p,n):n,o[n]=i(p,n),n++;return{values:o,keys:s}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,r]){let s=ce(e),{values:o,keys:n}=this.dt(t,i,r);if(!Array.isArray(s))return this.ut=n,o;let p=this.ut??=[],l=[],m,b,c=0,$=s.length-1,k=0,v=o.length-1;for(;c<=$&&k<=v;)if(s[c]===null)c++;else if(s[$]===null)$--;else if(p[c]===n[k])l[k]=M(s[c],o[k]),c++,k++;else if(p[$]===n[v])l[v]=M(s[$],o[v]),$--,v--;else if(p[c]===n[v])l[v]=M(s[c],o[v]),F(e,l[v+1],s[c]),c++,v--;else if(p[$]===n[k])l[k]=M(s[$],o[k]),F(e,s[c],s[$]),$--,k++;else if(m===void 0&&(m=de(n,k,v),b=de(p,c,$)),m.has(p[c]))if(m.has(p[$])){let A=b.get(n[k]),gt=A!==void 0?s[A]:null;if(gt===null){let Ht=F(e,s[c]);M(Ht,o[k]),l[k]=Ht}else l[k]=M(gt,o[k]),F(e,s[c],gt),s[A]=null;k++}else pt(s[$]),$--;else pt(s[c]),c++;for(;k<=v;){let A=F(e,l[v+1]);M(A,o[k]),l[k++]=A}for(;c<=$;){let A=s[c++];A!==null&&pt(A)}return this.ut=n,pe(e,l),y}});var he="important",Le=" !"+he,N=E(class extends w{constructor(e){if(super(e),e.type!==S.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{let r=e[i];return r==null?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(e,[t]){let{style:i}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let r of this.ft)t[r]==null&&(this.ft.delete(r),r.includes("-")?i.removeProperty(r):i[r]=null);for(let r in t){let s=t[r];if(s!=null){this.ft.add(r);let o=typeof s=="string"&&s.endsWith(Le);r.includes("-")||o?i.setProperty(r,o?s.slice(0,-11):s,o?he:""):i[r]=s}}return y}});var ue=f`
  .pk-chips {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    touch-action: pan-x;
    scroll-snap-type: x proximity;
    scrollbar-width: none;
    /* Room after the last chip so it can scroll clear of the fade. */
    padding-inline-end: 32px;
    -webkit-mask-image: ${_(At.fadeEnd)};
    mask-image: ${_(At.fadeEnd)};
  }
  .pk-chips::-webkit-scrollbar {
    display: none;
  }
  .pk-chip {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 6px;
    height: ${_(x)};
    padding: 0 16px;
    border-radius: ${a.radiusPill};
    background: ${a.subcard};
    color: ${a.text};
    ${u("body")};
    font-weight: 500;
    white-space: nowrap;
    scroll-snap-align: start;
  }
  .pk-chip__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    flex: none;
  }
  .pk-chip__secondary {
    ${u("small")};
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }

  .pk-seg {
    display: flex;
    gap: 6px;
  }
  .pk-seg__item {
    flex: 1 1 0;
    min-width: 0;
    height: ${_(x)};
    padding: 0 12px;
    border-radius: ${a.radiusPill};
    background: ${a.subcard};
    color: ${a.text};
    ${u("body")};
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .pk-chip--selected,
  .pk-seg__item--selected {
    background: ${a.selectedBg};
    color: ${a.selectedText};
  }
`;var J=(e,t)=>{let i=e._$AN;if(i===void 0)return!1;for(let r of i)r._$AO?.(t,!1),J(r,t);return!0},ct=e=>{let t,i;do{if((t=e._$AM)===void 0)break;i=t._$AN,i.delete(e),e=t}while(i?.size===0)},me=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(i===void 0)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),je(t)}};function ze(e){this._$AN!==void 0?(ct(this),this._$AM=e,me(this)):this._$AM=e}function Be(e,t=!1,i=0){let r=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(r))for(let o=i;o<r.length;o++)J(r[o],!1),ct(r[o]);else r!=null&&(J(r,!1),ct(r));else J(this,e)}var je=e=>{e.type==S.CHILD&&(e._$AP??=Be,e._$AQ??=ze)},dt=class extends w{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,i,r){super._$AT(t,i,r),me(this),this.isConnected=t._$AU}_$AO(t,i=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),i&&(J(this,t),ct(this))}setValue(t){if(le(this._$Ct))this._$Ct._$AI(t,this);else{let i=[...this._$Ct._$AH];i[this._$Ci]=t,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}};function Fe(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}var Ie=0,Q=null;function Ve(){let e=new Promise(t=>{let i=()=>{window.removeEventListener("popstate",i),clearTimeout(r),Q===e&&(Q=null),t()},r=setTimeout(i,1e3);window.addEventListener("popstate",i)});Q=e,history.back()}var qe=class extends dt{constructor(e){if(super(e),this.returnFocus=null,this.closing=!1,this.onCancel=t=>{t.preventDefault(),this.requestClose()},this.onNativeClose=()=>{this.el?.isConnected&&this.requestClose()},this.onPopState=()=>{history.state?.pkDialog!==this.historyKey&&(window.removeEventListener("popstate",this.onPopState),this.historyKey=void 0,this.requestClose())},e.type!==S.ELEMENT)throw new Error("pkModal must be used on a <dialog>")}render(e){return d}update(e,[t]){return this.opts=t,this.closing=!1,this.el!==e.element&&(this.el=e.element,this.el.addEventListener("cancel",this.onCancel),this.el.addEventListener("close",this.onNativeClose),queueMicrotask(()=>this.open())),y}async open(){for(;Q;)await Q;let e=this.el;!e||!e.isConnected||e.open||(this.returnFocus=Fe(),this.closing=!1,e.showModal(),this.opts?.history!==!1&&(this.historyKey=`pk-dialog-${++Ie}`,history.pushState({...history.state??{},pkDialog:this.historyKey},""),window.addEventListener("popstate",this.onPopState)))}requestClose(){this.closing||(this.closing=!0,this.opts?.onClose())}disconnected(){window.removeEventListener("popstate",this.onPopState),this.historyKey&&history.state?.pkDialog===this.historyKey&&Ve(),this.historyKey=void 0,this.el?.open&&this.el.close();let e=this.returnFocus;this.returnFocus=null,e?.isConnected&&e.focus()}reconnected(){queueMicrotask(()=>this.open())}},ge=E(qe);function I(e,t=48,i={}){return g`<span
    class="pk-tile pk-tile--${t}"
    style=${N(i.colour?{color:i.colour}:{})}
    role=${i.label?"img":d}
    aria-label=${L(i.label)}
    aria-hidden=${i.label?d:"true"}
    ><ha-icon icon=${e}></ha-icon
  ></span>`}var Nt=f`
  .pk-tile {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: ${a.radiusTile};
    background: ${a.tile};
    color: ${a.text2};
    --mdc-icon-size: 24px;
  }
  .pk-tile--36 {
    width: 36px;
    height: 36px;
    border-radius: ${a.radiusTileSm};
    --mdc-icon-size: 18px;
  }
  .pk-tile--52 {
    width: 52px;
    height: 52px;
    --mdc-icon-size: 26px;
  }
  .pk-tile--64 {
    width: 64px;
    height: 64px;
    border-radius: ${a.radiusTileLg};
    --mdc-icon-size: 32px;
  }
`;var Ke=0;function Dt(e){let t=`pk-dialog-title-${++Ke}`;return g`<dialog
    class="pk-dialog"
    aria-labelledby=${t}
    ${ge({onClose:e.onClose,history:e.history})}
  >
    <div class="pk-dialog__backdrop" @click=${e.onClose}></div>
    <div
      class="pk-dialog__panel"
      style=${N(e.width?{"--pk-dialog-width":e.width}:{})}
    >
      <header class="pk-dialog__header">
        ${e.icon?I(e.icon,48):d}
        <div class="pk-dialog__titles">
          <h2 id=${t} class="pk-dialog__title pk-ellipsis">${e.title}</h2>
          ${e.subtitle?g`<p class="pk-dialog__subtitle">${e.subtitle}</p>`:d}
        </div>
        <button
          class="pk-btn pk-round pk-dialog__close"
          aria-label=${L(e.closeLabel??"Close")}
          @click=${e.onClose}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </header>
      <div class="pk-dialog__body">${e.body}</div>
      ${e.footer!==void 0?g`<footer class="pk-dialog__footer">${e.footer}</footer>`:d}
    </div>
  </dialog>`}var Rt=f`
  .pk-dialog {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: ${a.text};
    font-family: ${a.font};
    overflow: hidden;
  }
  .pk-dialog[open] {
    display: grid;
    place-items: center;
  }
  .pk-dialog::backdrop {
    background: transparent;
  }
  .pk-dialog__backdrop {
    position: absolute;
    inset: 0;
    background: ${a.scrim};
  }
  .pk-dialog__panel {
    position: relative;
    display: flex;
    flex-direction: column;
    width: min(var(--pk-dialog-width, 520px), calc(100% - 32px));
    max-height: 90vh;
    max-height: 90dvh;
    padding: ${a.padCardList};
    border: 1px solid transparent;
    border-radius: ${a.radiusCard};
    background:
      linear-gradient(${a.card}, ${a.card}) padding-box,
      ${a.borderPaint} border-box;
    box-shadow: ${a.shadowDialog};
  }
  .pk-dialog__header {
    display: flex;
    flex: none;
    align-items: center;
    gap: 14px;
    margin-bottom: 18px;
  }
  .pk-dialog__titles {
    flex: 1;
    min-width: 0;
  }
  .pk-dialog__title {
    margin: 0;
    ${u("dialogTitle")};
    line-height: 1.25;
  }
  .pk-dialog__subtitle {
    margin: 2px 0 0;
    ${u("small")};
    color: ${a.text2};
  }
  .pk-dialog__body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .pk-dialog__footer {
    display: flex;
    flex: none;
    gap: 10px;
    margin-top: 18px;
  }
  .pk-dialog__footer > * {
    flex: 1 1 0;
  }
`;var ke=f`
  .pk-metric {
    aspect-ratio: 1 / 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
    container-type: inline-size;
  }
  .pk-metric__hit {
    position: absolute;
    inset: 0;
    z-index: 0;
    width: 100%;
    border-radius: inherit;
  }
  .pk-metric__top,
  .pk-metric__bottom {
    position: relative;
    z-index: 1;
    display: flex;
    min-width: 0;
    pointer-events: none;
  }
  .pk-metric__top {
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
  }
  .pk-metric__name {
    ${u("name")};
    color: ${a.text2};
  }
  .pk-metric__bottom {
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px;
  }
  .pk-metric__main {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .pk-metric__secondary {
    display: flex;
    align-items: center;
    gap: 5px;
    ${u("meta")};
    color: ${a.text2};
    white-space: nowrap;
    --mdc-icon-size: 16px;
  }
  .pk-metric__value {
    ${u("value")};
    /* 46px at the designed width; shrinks with the card so it never wraps or clips. */
    font-size: min(46px, 18.5cqi);
    line-height: 1.05;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    color: ${a.text};
  }
  .pk-card--accent .pk-metric__value {
    color: ${a.heat};
  }
  .pk-metric__action {
    flex: none;
    pointer-events: auto;
  }
`;var fe=f`
  .pk-ring {
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
  }
  .pk-ring svg {
    display: block;
  }
  .pk-ring__track {
    stroke: ${a.track};
  }
  .pk-ring__bar,
  .pk-ring--zero .pk-ring__track {
    stroke: var(--pk-ring-colour);
  }
  .pk-ring__centre {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: ${a.text2};
  }
`;var $e=f`
  .pk-stepper {
    display: inline-flex;
    align-items: center;
    gap: 12px;
  }
  .pk-stepper .pk-round {
    -webkit-touch-callout: none;
  }
  .pk-stepper__value {
    min-width: 3.5ch;
    text-align: center;
    ${u("title")};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .pk-stepper__unit {
    margin-inline-start: 2px;
    color: ${a.text2};
    font-size: max(12px, 0.5em);
    font-weight: 500;
    vertical-align: 0.15em;
  }
  .pk-stepper--large {
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
  .pk-stepper--large .pk-stepper__value {
    ${u("stepperLarge")};
    line-height: 1;
  }
`;var be=f`
  .pk-switchrow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    min-height: ${_(x)};
    padding: 12px 16px;
    border-radius: ${a.radiusSub};
    background: ${a.subcard};
    text-align: start;
  }
  .pk-switchrow:disabled {
    opacity: 0.5;
  }
  .pk-switchrow__text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .pk-switchrow__label {
    ${u("body")};
    font-weight: 500;
  }
  .pk-switchrow__desc {
    ${u("small")};
    color: ${a.text2};
  }
  .pk-switch {
    position: relative;
    flex: none;
    width: 60px;
    height: 34px;
    border-radius: ${a.radiusPill};
    background: ${a.track};
    transition: background-color 0.15s ease;
  }
  .pk-switch--on {
    background: ${a.warn};
  }
  .pk-switch__thumb {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: ${a.selectedBg};
    transition: transform 0.15s ease;
  }
  .pk-switch--on .pk-switch__thumb {
    transform: translateX(26px);
  }
  @media (prefers-reduced-motion: reduce) {
    .pk-switch,
    .pk-switch__thumb {
      transition: none;
    }
  }
`;var We=e=>e.width==="icon"?"44px":!e.width||e.width==="flex"?"minmax(0, 1fr)":e.width,Ge=e=>e.align??(e.width&&e.width!=="flex"&&e.width!=="icon"?"end":"start"),Ze=e=>!e.width||e.width==="flex";function ht(e,t,i,r,s={}){let o=N({"--pk-table-cols":e.map(We).join(" ")}),n=(p,l)=>e.map(m=>g`<div
          role=${l}
          class="pk-table__cell pk-table__cell--${Ge(m)} ${m.width==="icon"?"pk-table__cell--icon":""}"
        >
          ${Ze(m)?g`<span class="pk-ellipsis">${p[m.id]}</span>`:p[m.id]}
        </div>`);return g`<div class="pk-table" role="table" aria-label=${s.label??d} style=${o}>
    <div class="pk-table__row pk-table__head pk-label" role="row">
      ${n(Object.fromEntries(e.map(p=>[p.id,p.label])),"columnheader")}
    </div>
    ${t.length?Mt(t,(p,l)=>p.key??l,p=>g`<div class="pk-table__row" role="row">${n(p,"cell")}</div>`):g`<div class="pk-table__row pk-table__empty" role="row">
            <div role="cell" class="pk-table__cell">${i}</div>
          </div>`}
    ${r&&t.length?g`<div class="pk-table__row pk-table__footer" role="row">
            ${n(r,"cell")}
          </div>`:d}
  </div>`}var Ot=f`
  .pk-table {
    width: 100%;
    border-radius: ${a.radiusSub};
    background: ${a.subcard};
    overflow: hidden;
    ${u("body")};
  }
  .pk-table__row {
    display: grid;
    grid-template-columns: var(--pk-table-cols);
    align-items: center;
    column-gap: 12px;
    min-height: 44px;
    padding: 8px 14px;
  }
  .pk-table__row + .pk-table__row {
    border-top: 1px solid ${a.hairline};
  }
  .pk-table__head {
    min-height: 36px;
  }
  .pk-table__cell {
    min-width: 0;
    font-variant-numeric: tabular-nums;
  }
  .pk-table__cell--end {
    text-align: end;
    justify-self: end;
  }
  .pk-table__cell--icon {
    display: flex;
    align-items: center;
  }
  .pk-table__empty .pk-table__cell {
    grid-column: 1 / -1;
    padding: 12px 0;
    text-align: center;
    color: ${a.text2};
  }
  .pk-table__footer {
    font-weight: 600;
  }
`;var _e=f`
  .pk-timefield {
    position: relative;
    display: inline-flex;
  }
  .pk-timefield__btn {
    min-width: 76px;
    min-height: ${_(x)};
    padding: 0 14px;
    border-radius: ${a.radiusSub};
    background: ${a.subcard};
    ${u("title")};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .pk-timefield__btn:disabled {
    opacity: 0.5;
  }
  .pk-timefield__input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    pointer-events: none;
    border: 0;
    padding: 0;
  }
`;var Ut=[se,Pt,Nt,ke,fe,Ot,Tt,ue,be,$e,_e,Rt];var ut="dwellant-packages-card",Je="mdi:package-variant-closed",Qe="mdi:package-variant",Y=class extends P{constructor(){super(),this._collectedOpen=!1}setConfig(t){if(!t||!t.entity)throw new Error("Dwellant Packages card: 'entity' is required");this._config={show_collected:!0,...t}}getCardSize(){let t=this._entity()?.attributes.packages?.length??0;return 3+Math.max(t,1)}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}static getStubConfig(){return{entity:"",show_collected:!0}}shouldUpdate(t){if(t.size!==1||!t.has("hass"))return!0;let i=t.get("hass"),r=this._config?.entity;return!i||!r||i.states[r]!==this.hass?.states[r]}render(){if(!this.hass||!this._config)return d;let t=this._config,i=this._entity(),r=t.icon??Je;if(!i)return lt(g`<div class="pk-stack-sub">
          ${this._header(t.title??"Dwellant Packages",r)}
          <div class="pk-body missing">Entity not found: ${t.entity}</div>
        </div>`,{padding:"list"});let s=i.attributes,o=s.packages??[],n=s.collected??[],p=t.title??s.email??s.friendly_name??t.entity,l=t.show_collected!==!1&&n.length>0;return g`${lt(g`<div class="pk-stack-sub">
        ${this._header(p,r)}
        ${ht([{id:"icon",label:"",width:"icon"},{id:"item",label:"Package"},{id:"delivered",label:"Delivered",width:"96px"}],o.map((m,b)=>this._row(m,b)),"No packages waiting",void 0,{label:"Packages waiting"})}
        ${l?Ct("Collected",n.length,()=>this._collectedOpen=!0,{ariaLabel:`Collected, ${n.length}`}):d}
      </div>`,{padding:"list"})}
    ${l&&this._collectedOpen?this._collectedDialog(p,r,n):d}`}_header(t,i){return g`<div class="head">
      <span class="pk-title pk-ellipsis">${t}</span>
      ${I(i,48)}
    </div>`}_collectedDialog(t,i,r){return Dt({title:"Collected",subtitle:t,icon:i,width:"640px",onClose:()=>this._collectedOpen=!1,body:ht([{id:"icon",label:"",width:"icon"},{id:"item",label:"Package"},{id:"delivered",label:"Delivered",width:"96px"},{id:"collected",label:"Collected",width:"96px"}],r.map((o,n)=>({...this._row(o,n),collected:this._when(o.collected_at,null)})),"Nothing collected yet",void 0,{label:"Collected packages"})})}_row(t,i){return{key:i,icon:I(t.icon||Qe,36),item:t.description||t.type||"\u2013",delivered:this._when(t.delivery_time,t.delivery_time_raw)}}_when(t,i){let r=t?new Date(t):null;if(!r||Number.isNaN(r.getTime()))return g`<div class="when-date">${i||"\u2013"}</div>`;let s=this.hass?.locale?.language,o=r.toLocaleDateString(s,{day:"numeric",month:"short"}),n=r.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"});return g`<div class="when-date">${o} ${n}</div>
      <div class="pk-small when-rel">${Ye(r,new Date)}</div>`}_entity(){let t=this._config?.entity;return t?this.hass?.states[t]:void 0}};Y.properties={hass:{attribute:!1},_config:{state:!0},_collectedOpen:{state:!0}},Y.styles=[Ut,f`
      :host {
        display: block;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .when-date {
        font-size: 13px;
        white-space: nowrap;
      }
      .when-rel {
        white-space: nowrap;
      }
      .missing {
        color: ${a.text2};
      }
    `];function Ye(e,t){let i=t.getTime()-e.getTime(),r=Math.round(Math.abs(i)/6e4);if(r<1)return"just now";let s;return r<60?s=`${r}m`:r<1440?s=`${Math.round(r/60)}h`:r<1440*7?s=`${Math.round(r/1440)}d`:s=`${Math.round(r/(1440*7))}w`,i<0?`in ${s}`:`${s} ago`}customElements.get(ut)||customElements.define(ut,Y);var mt=window;mt.customCards=mt.customCards||[];mt.customCards.some(e=>e.type===ut)||mt.customCards.push({type:ut,name:"Dwellant Packages Card",description:"Per-user Dwellant parcel list (type + delivery time)."});
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
lit-html/async-directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/if-defined.js:
lit-html/directives/class-map.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
