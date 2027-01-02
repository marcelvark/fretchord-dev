(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();var Ho=!1,Yo=!1,It=[],Xo=-1,hr=!1,Wa=!1;function gm(t){ym(t)}function vm(){Wa=!0}function bm(){Wa=!1,dh()}function ym(t){It.includes(t)||(It.push(t),t._x_schedulerPriority!==void 0&&(hr=!0)),dh()}function Ua(t){let e=It.indexOf(t);e!==-1&&e>Xo&&It.splice(e,1)}function dh(){if(!Yo&&!Ho){if(Wa)return;Ho=!0,queueMicrotask(wm)}}function wm(){Ho=!1,Yo=!0;for(let t=0;t<It.length;t++)hr&&_m(t),It[t](),Xo=t;It.length=0,Xo=-1,hr=!1,Yo=!1}function _m(t){let e=new Map,n=It.slice(t).sort((s,i)=>Cm(s,i,e));for(let s=0;s<n.length;s++)It[t+s]=n[s];hr=!1}function Cm(t,e,n){return bo(t)?bo(e)?Tl(t._x_schedulerPriority.el,n)-Tl(e._x_schedulerPriority.el,n)||t._x_schedulerPriority.order-e._x_schedulerPriority.order:-1:bo(e)?1:0}function bo(t){return t._x_schedulerPriority!==void 0}function Tl(t,e){if(e.has(t))return e.get(t);let n=0,s=t;for(;t;)n++,t._x_teleportBack?t=t._x_teleportBack:typeof ShadowRoot=="function"&&t.parentNode instanceof ShadowRoot?t=t.parentNode.host:t=t.parentElement;return e.set(s,n),n}var ys,qn,ws,fh,xm=0,Ko=!0;function Sm(t){Ko=!1,t(),Ko=!0}function Am(t){ys=t.reactive,ws=t.release,qn=e=>t.effect(e,{scheduler:n=>{Ko?gm(n):n()}}),fh=t.raw}function kl(t){qn=t}function Tm(t){let e=()=>{};return[(s,i)=>{let r=(i==null?void 0:i.priority)==="structural"?xm++:void 0,o=qn(s);return r!==void 0&&o!==void 0&&(o._x_schedulerPriority={el:t,order:r}),t._x_effects||(t._x_effects=new Set,t._x_runEffects=()=>{t._x_effects.forEach(a=>a())}),t._x_effects.add(o),e=()=>{o!==void 0&&(t._x_effects.delete(o),ws(o))},o},()=>{e()}]}function ph(t,e){let n=!0,s,i,r=qn(()=>{let o=t(),a=JSON.stringify(o);if(!n&&(typeof o=="object"||o!==s)){let c=typeof s=="object"?JSON.parse(i):s;queueMicrotask(()=>{e(o,c)})}s=o,i=a,n=!1});return()=>{Ua(r),ws(r)}}async function km(t){vm();try{await t(),await Promise.resolve()}finally{bm()}}var mh=[],gh=[],vh=[];function Em(t){vh.push(t)}function Ga(t,e){typeof e=="function"?(t._x_cleanups||(t._x_cleanups=[]),t._x_cleanups.push(e)):(e=t,gh.push(e))}function bh(t){mh.push(t)}function yh(t,e,n){t._x_attributeCleanups||(t._x_attributeCleanups={}),t._x_attributeCleanups[e]||(t._x_attributeCleanups[e]=[]),t._x_attributeCleanups[e].push(n)}function wh(t,e){t._x_attributeCleanups&&Object.entries(t._x_attributeCleanups).forEach(([n,s])=>{(e===void 0||e.includes(n))&&(s.forEach(i=>i()),delete t._x_attributeCleanups[n])})}function Mm(t){var e,n;for((e=t._x_effects)==null||e.forEach(Ua);(n=t._x_cleanups)!=null&&n.length;)t._x_cleanups.pop()()}var zr=new MutationObserver(Pr),Ha=!1;function Ya(){zr.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Ha=!0}function _h(){Fm(),zr.disconnect(),Ha=!1}var fn=[];function Fm(){let t=zr.takeRecords();fn.push(()=>t.length>0&&Pr(t));let e=fn.length;queueMicrotask(()=>{if(fn.length===e)for(;fn.length>0;)fn.shift()()})}function Im(){for(;fn.length>0;)fn.shift()();let t=zr.takeRecords();t.length>0&&Pr(t)}function ve(t){if(!Ha)return t();_h();try{return t()}finally{Ya()}}var Xa=!1,dr=[];function Lm(){Xa=!0}function Om(){Xa=!1,Pr(dr),dr=[]}function Pr(t){if(Xa){dr=dr.concat(t);return}let e=[],n=new Set,s=new Map,i=new Map;for(let r=0;r<t.length;r++)if(!t[r].target._x_ignoreMutationObserver&&(t[r].type==="childList"&&(t[r].removedNodes.forEach(o=>{o.nodeType===1&&o._x_marker&&n.add(o)}),t[r].addedNodes.forEach(o=>{if(o.nodeType===1){if(n.has(o)){n.delete(o);return}o._x_marker||e.push(o)}})),t[r].type==="attributes")){let o=t[r].target,a=t[r].attributeName,c=t[r].oldValue,l=()=>{s.has(o)||s.set(o,[]),s.get(o).push({name:a,value:o.getAttribute(a)})},u=()=>{i.has(o)||i.set(o,[]),i.get(o).push(a)};o.hasAttribute(a)&&c===null?l():o.hasAttribute(a)?(u(),l()):u()}i.forEach((r,o)=>{wh(o,r)}),s.forEach((r,o)=>{mh.forEach(a=>a(o,r))});for(let r of n)e.some(o=>o.contains(r))||gh.forEach(o=>o(r));for(let r of e)r.isConnected&&vh.forEach(o=>o(r));e=null,n=null,s=null,i=null}function Ch(t){return kn(Tn(t))}function mi(t,e,n){return t._x_dataStack=[e,...Tn(n||t)],()=>{t._x_dataStack=t._x_dataStack.filter(s=>s!==e)}}function Tn(t){return t._x_dataStack?t._x_dataStack:typeof ShadowRoot=="function"&&t instanceof ShadowRoot?Tn(t.host):t.parentNode?Tn(t.parentNode):[]}function kn(t){return new Proxy({objects:t},Dm)}function xh(t,e){return t===null||t===Object.prototype?null:Object.prototype.hasOwnProperty.call(t,e)?t:xh(Object.getPrototypeOf(t),e)}var Dm={ownKeys({objects:t}){return Array.from(new Set(t.flatMap(e=>Object.keys(e))))},has({objects:t},e){return e==Symbol.unscopables?!1:t.some(n=>Object.prototype.hasOwnProperty.call(n,e)||Reflect.has(n,e))},get({objects:t},e,n){return e=="toJSON"?Nm:Reflect.get(t.find(s=>Reflect.has(s,e))||{},e,n)},set({objects:t},e,n,s){let i;for(const o of t)if(i=xh(o,e),i)break;i||(i=t[t.length-1]);const r=Object.getOwnPropertyDescriptor(i,e);return r!=null&&r.set&&(r!=null&&r.get)?r.set.call(s,n)||!0:Reflect.set(i,e,n)}};function Nm(){return Reflect.ownKeys(this).reduce((e,n)=>(e[n]=Reflect.get(this,n),e),{})}function Ka(t,e=()=>{}){let n=i=>typeof i=="object"&&!Array.isArray(i)&&i!==null,s=(i,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(i)).forEach(([o,{value:a,enumerable:c}])=>{if(c===!1||a===void 0||typeof a=="object"&&a!==null&&a.__v_skip)return;let l=r===""?o:`${r}.${o}`;typeof a=="object"&&a!==null&&a._x_interceptor?i[o]=a.initialize(t,l,o,e):n(a)&&a!==i&&!(a instanceof Element)&&s(a,l)})};return s(t)}function Sh(t,e=()=>{}){let n={initialValue:void 0,_x_interceptor:!0,initialize(s,i,r,o){return t(this.initialValue,()=>zm(s,i),a=>Zo(s,i,a),i,r,o)}};return e(n),s=>{if(typeof s=="object"&&s!==null&&s._x_interceptor){let i=n.initialize.bind(n);n.initialize=(r,o,a,c)=>{let l=s.initialize(r,o,a,c);return n.initialValue=l,i(r,o,a,c)}}else n.initialValue=s;return n}}function zm(t,e){return e.split(".").reduce((n,s)=>n[s],t)}function Zo(t,e,n){if(typeof e=="string"&&(e=e.split(".")),e.length===1)t[e[0]]=n;else{if(e.length===0)throw error;return t[e[0]]||(t[e[0]]={}),Zo(t[e[0]],e.slice(1),n)}}var Ah={};function dt(t,e){Ah[t]=e}function Qs(t,e){let n=Pm(e);return Object.entries(Ah).forEach(([s,i])=>{Object.defineProperty(t,`$${s}`,{get(){return i(e,n)},enumerable:!1})}),t}function Pm(t){let[e,n]=Lh(t),s={interceptor:Sh,...e};return Ga(t,n),s}function Rm(t,e,n,...s){try{return n(...s)}catch(i){us(i,t,e)}}function us(...t){return Th(...t)}var Th=Bm;function $m(t){Th=t}function Bm(t,e,n=void 0){t=Object.assign(t??{message:"No error message given."},{el:e,expression:n}),console.warn(`Alpine Expression Error: ${t.message}

${n?'Expression: "'+n+`"

`:""}`,e),setTimeout(()=>{throw t},0)}var as=!0;function kh(t){let e=as;as=!1;let n=t();return as=e,n}function wn(t,e,n={}){let s;return Pe(t,e)(i=>s=i,n),s}function Pe(...t){return Eh(...t)}var Eh=()=>{};function Vm(t){Eh=t}var Mh;function qm(t){Mh=t}function jm(t,e){let n={};Qs(n,t);let s=[n,...Tn(t)],i=typeof e=="function"?Wm(s,e):Gm(s,e,t);return Rm.bind(null,t,e,i)}function Wm(t,e){return(n=()=>{},{scope:s={},params:i=[],context:r}={})=>{if(!as){Js(n,e,kn([s,...t]),i);return}let o=e.apply(kn([s,...t]),i);Js(n,o)}}var yo={};function Um(t,e){if(yo[t])return yo[t];let n=Object.getPrototypeOf(async function(){}).constructor,s=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(async()=>{ ${t} })()`:t,r=(()=>{try{let o=new n(["__self","scope"],`with (scope) { __self.result = ${s} }; __self.finished = true; return __self.result;`);return Object.defineProperty(o,"name",{value:`[Alpine] ${t}`}),o}catch(o){return us(o,e,t),Promise.resolve()}})();return yo[t]=r,r}function Gm(t,e,n){let s=Um(e,n);return(i=()=>{},{scope:r={},params:o=[],context:a}={})=>{s.result=void 0,s.finished=!1;let c=kn([r,...t]);if(typeof s=="function"){let l=s.call(a,s,c).catch(u=>us(u,n,e));s.finished?(Js(i,s.result,c,o,n),s.result=void 0):l.then(u=>{Js(i,u,c,o,n)}).catch(u=>us(u,n,e)).finally(()=>s.result=void 0)}}}function Js(t,e,n,s,i){if(as&&typeof e=="function"){let r=e.apply(n,s);r instanceof Promise?r.then(o=>Js(t,o,n,s)).catch(o=>us(o,i,e)):t(r)}else typeof e=="object"&&e instanceof Promise?e.then(r=>t(r)):t(e)}function Hm(...t){return Mh(...t)}function Ym(t,e,n={}){let s={};Qs(s,t);let i=[s,...Tn(t)],r=kn([n.scope??{},...i]),o=n.params??[];if(e.includes("await")){let a=Object.getPrototypeOf(async function(){}).constructor,c=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(async()=>{ ${e} })()`:e;return new a(["scope"],`with (scope) { let __result = ${c}; return __result }`).call(n.context,r)}else{let a=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(()=>{ ${e} })()`:e,l=new Function(["scope"],`with (scope) { let __result = ${a}; return __result }`).call(n.context,r);return typeof l=="function"&&as?l.apply(r,o):l}}var Za="x-";function En(t=""){return Za+t}function Xm(t){Za=t}var fr={};function xe(t,e){return fr[t]=e,{before(n){if(!fr[n]){console.warn(String.raw`Cannot find directive \`${n}\`. \`${t}\` will use the default order of execution`);return}const s=mn.indexOf(n);mn.splice(s>=0?s:mn.indexOf("DEFAULT"),0,t)}}}function Km(t){return Object.keys(fr).includes(t)}function Rr(t,e,n){if(e=Array.from(e),t._x_virtualDirectives){let r=Object.entries(t._x_virtualDirectives).map(([a,c])=>({name:a,value:c})),o=Fh(r);r=r.map(a=>o.find(c=>c.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),e=e.concat(r)}let s={};return e.map(Nh((r,o)=>s[r]=o)).filter(Ph).map(Jm(s,n)).sort(e0).map(r=>Qm(t,r))}function Fh(t){return Array.from(t).map(Nh()).filter(e=>!Ph(e))}var Qo=!1,zs=new Map,Ih=Symbol();function Zm(t){Qo=!0;let e=Symbol();Ih=e,zs.set(e,[]);let n=()=>{for(;zs.get(e).length;)zs.get(e).shift()();zs.delete(e)},s=()=>{Qo=!1,n()};t(n),s()}function Lh(t){let e=[],n=a=>e.push(a),[s,i]=Tm(t);return e.push(i),[{Alpine:_s,effect:s,cleanup:n,evaluateLater:Pe.bind(Pe,t),evaluate:wn.bind(wn,t)},()=>e.forEach(a=>a())]}function Qm(t,e){let n=()=>{},s=fr[e.type]||n,[i,r]=Lh(t);yh(t,e.original,r);let o=()=>{t._x_ignore||t._x_ignoreSelf||(s.inline&&s.inline(t,e,i),s=s.bind(s,t,e,i),Qo?zs.get(Ih).push(s):s())};return o.runCleanups=r,o}var Oh=(t,e)=>({name:n,value:s})=>(n.startsWith(t)&&(n=n.replace(t,e)),{name:n,value:s}),Dh=t=>t;function Nh(t=()=>{}){return({name:e,value:n})=>{let{name:s,value:i}=zh.reduce((r,o)=>o(r),{name:e,value:n});return s!==e&&t(s,e),{name:s,value:i}}}var zh=[];function Qa(t){zh.push(t)}function Ph({name:t}){return Rh().test(t)}var Rh=()=>new RegExp(`^${Za}([^:^.]+)\\b`);function Jm(t,e){return({name:n,value:s})=>{n===s&&(s="");let i=n.match(Rh()),r=n.match(/:([a-zA-Z0-9\-_:]+)/),o=n.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],a=e||t[n]||n;return{type:i?i[1]:null,value:r?r[1]:null,modifiers:o.map(c=>c.replace(".","")),expression:s,original:a}}}var Jo="DEFAULT",mn=["ignore","ref","id","data","anchor","bind","init","for","model","modelable","transition","show","if",Jo,"teleport"];function e0(t,e){let n=mn.indexOf(t.type)===-1?Jo:t.type,s=mn.indexOf(e.type)===-1?Jo:e.type;return mn.indexOf(n)-mn.indexOf(s)}function Mn(t,e){if(typeof ShadowRoot=="function"&&t instanceof ShadowRoot){Array.from(t.children).forEach(i=>Mn(i,e));return}let n=!1;if(e(t,()=>n=!0),n)return;let s=t.firstElementChild;for(;s;)Mn(s,e),s=s.nextElementSibling}var Dt=!1;function Rt(t,e=()=>{}){return(...n)=>Dt?e(...n):t(...n)}function t0(t){return(...e)=>Dt&&t(...e)}var $h=[];function gi(t){$h.push(t)}function n0(t,e){$h.forEach(n=>n(t,e)),Dt=!0,Bh(()=>{wt(e,(n,s)=>{s(n,()=>{})})}),Dt=!1}var ea=!1;function s0(t,e){e._x_dataStack||(e._x_dataStack=t._x_dataStack),Dt=!0,ea=!0,Bh(()=>{i0(e)}),Dt=!1,ea=!1}function i0(t){let e=!1;wt(t,(s,i)=>{Mn(s,(r,o)=>{if(e&&u0(r))return o();e=!0,i(r,o)})})}function Bh(t){let e=qn;kl((n,s)=>{let i=e(n);return ws(i),()=>{}}),t(),kl(e)}var $r=0;function r0(t,e){let n=t._x_deferInit;n||(n=t._x_deferInit={pending:0,ownsIgnore:!t._x_ignore,queuedAttributes:new Map},n.ownsIgnore&&(t._x_ignore=!0),$r++),n.pending++,Promise.resolve(e).catch(s=>{try{us(s,t)}catch(i){setTimeout(()=>{throw i},0)}}).then(()=>o0(t,n))}function o0(t,e){e.pending--,!(e.pending>0)&&(Im(),!(e.pending>0)&&t._x_deferInit===e&&(delete t._x_deferInit,e.ownsIgnore&&delete t._x_ignore,$r--,t.isConnected&&(c0(e),wt(t))))}function a0(t,e){if($r===0)return!1;let n=et(t,s=>s._x_deferInit);return n?(Vh(n._x_deferInit,t,e.map(({name:s})=>s)),!0):!1}function Vh(t,e,n){let s=t.queuedAttributes.get(e);(!s||s.marker!==e._x_marker)&&(s={marker:e._x_marker,names:new Set},t.queuedAttributes.set(e,s)),n.forEach(i=>s.names.add(i))}function c0(t){t.queuedAttributes.forEach((e,n)=>{if(!n.isConnected||!n._x_marker||n._x_marker!==e.marker)return;let s=et(n,r=>r._x_deferInit);if(s){Vh(s._x_deferInit,n,Array.from(e.names));return}let i=Array.from(e.names).filter(r=>n.hasAttribute(r)).map(r=>({name:r,value:n.getAttribute(r)}));i.length!==0&&Rr(n,i).forEach(r=>r())})}gi((t,e)=>{$r!==0&&(!t||t.nodeType!==1||!e||e.nodeType!==1||et(t,n=>n._x_deferInit)&&(e._x_ignore=!0))});function Bs(t,e,n={},s={}){return t.dispatchEvent(new CustomEvent(e,{detail:n,bubbles:!0,composed:!0,cancelable:!0,...s}))}function yt(t,...e){console.warn(`Alpine Warning: ${t}`,...e)}var El=!1;function l0(){El&&yt("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),El=!0,document.body||yt("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Bs(document,"alpine:init"),Bs(document,"alpine:initializing"),Ya(),Em(e=>wt(e,Mn)),Ga(e=>jn(e)),bh((e,n)=>{a0(e,n)||Rr(e,n).forEach(s=>s())});let t=e=>!Br(e.parentElement,!0);Array.from(document.querySelectorAll(Wh().join(","))).filter(t).forEach(e=>{wt(e)}),Bs(document,"alpine:initialized"),setTimeout(()=>{f0()})}var Ja=[],qh=[];function jh(){return Ja.map(t=>t())}function Wh(){return Ja.concat(qh).map(t=>t())}function Uh(t){Ja.push(t)}function Gh(t){qh.push(t)}function Br(t,e=!1){return et(t,n=>{if((e?Wh():jh()).some(i=>n.matches(i)))return!0})}function et(t,e){if(t){if(e(t))return t;if(t._x_teleportBack)return et(t._x_teleportBack,e);if(t.parentNode instanceof ShadowRoot)return et(t.parentNode.host,e);if(t.parentElement)return et(t.parentElement,e)}}function u0(t){return jh().some(e=>t.matches(e))}var Hh=[];function h0(t){Hh.push(t)}var d0=1;function wt(t,e=Mn,n=()=>{}){et(t,s=>s._x_ignore)||Zm(()=>{e(t,(s,i)=>{s._x_marker||(n(s,i),Hh.forEach(r=>r(s,i)),Rr(s,s.attributes).forEach(r=>r()),s._x_ignore||(s._x_marker=d0++),s._x_ignore&&i())})})}function jn(t,e=Mn){e(t,n=>{Mm(n),wh(n),delete n._x_marker})}function f0(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,n,s])=>{Km(n)||s.some(i=>{if(document.querySelector(i))return yt(`found "${i}", but missing ${e} plugin`),!0})})}var ta=[],ec=!1;function tc(t=()=>{}){return queueMicrotask(()=>{ec||setTimeout(()=>{na()})}),new Promise(e=>{ta.push(()=>{t(),e()})})}function na(){for(ec=!1;ta.length;)ta.shift()()}function p0(){ec=!0}function nc(t,e){return Array.isArray(e)?Ml(t,e.join(" ")):typeof e=="object"&&e!==null?m0(t,e):typeof e=="function"?nc(t,e()):Ml(t,e)}function sa(t){return t.split(/\s/).filter(Boolean)}function Ml(t,e){let n=i=>sa(i).filter(r=>!t.classList.contains(r)).filter(Boolean),s=i=>(t.classList.add(...i),()=>{t.classList.remove(...i)});return e=e===!0?e="":e||"",s(n(e))}function m0(t,e){let n=Object.entries(e).flatMap(([o,a])=>a?sa(o):!1).filter(Boolean),s=Object.entries(e).flatMap(([o,a])=>a?!1:sa(o)).filter(Boolean),i=[],r=[];return s.forEach(o=>{t.classList.contains(o)&&(t.classList.remove(o),r.push(o))}),n.forEach(o=>{t.classList.contains(o)||(t.classList.add(o),i.push(o))}),()=>{r.forEach(o=>t.classList.add(o)),i.forEach(o=>t.classList.remove(o))}}function Vr(t,e){return typeof e=="object"&&e!==null?g0(t,e):v0(t,e)}function g0(t,e){let n={};return Object.entries(e).forEach(([s,i])=>{n[s]=t.style[s],s.startsWith("--")||(s=b0(s)),t.style.setProperty(s,i)}),setTimeout(()=>{t.style.length===0&&t.removeAttribute("style")}),()=>{Vr(t,n)}}function v0(t,e){let n=t.getAttribute("style",e);return t.setAttribute("style",e),()=>{t.setAttribute("style",n||"")}}function b0(t){return t.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function ia(t,e=()=>{}){let n=!1;return function(){n?e.apply(this,arguments):(n=!0,t.apply(this,arguments))}}xe("transition",(t,{value:e,modifiers:n,expression:s},{evaluate:i})=>{typeof s=="function"&&(s=i(s)),s!==!1&&(!s||typeof s=="boolean"?w0(t,n,e):y0(t,s,e))});function y0(t,e,n){Yh(t,nc,""),{enter:i=>{t._x_transition.enter.during=i},"enter-start":i=>{t._x_transition.enter.start=i},"enter-end":i=>{t._x_transition.enter.end=i},leave:i=>{t._x_transition.leave.during=i},"leave-start":i=>{t._x_transition.leave.start=i},"leave-end":i=>{t._x_transition.leave.end=i}}[n](e)}function w0(t,e,n){Yh(t,Vr);let s=!e.includes("in")&&!e.includes("out")&&!n,i=s||e.includes("in")||["enter"].includes(n),r=s||e.includes("out")||["leave"].includes(n);e.includes("in")&&!s&&(e=e.filter((v,_)=>_<e.indexOf("out"))),e.includes("out")&&!s&&(e=e.filter((v,_)=>_>e.indexOf("out")));let o=!e.includes("opacity")&&!e.includes("scale"),a=o||e.includes("opacity"),c=o||e.includes("scale"),l=a?0:1,u=c?Ls(e,"scale",95)/100:1,h=Ls(e,"delay",0)/1e3,d=Ls(e,"origin","center"),f="opacity, transform",p=Ls(e,"duration",150)/1e3,m=Ls(e,"duration",75)/1e3,g="cubic-bezier(0.4, 0.0, 0.2, 1)";i&&(t._x_transition.enter.during={transformOrigin:d,transitionDelay:`${h}s`,transitionProperty:f,transitionDuration:`${p}s`,transitionTimingFunction:g},t._x_transition.enter.start={opacity:l,transform:`scale(${u})`},t._x_transition.enter.end={opacity:1,transform:"scale(1)"}),r&&(t._x_transition.leave.during={transformOrigin:d,transitionDelay:`${h}s`,transitionProperty:f,transitionDuration:`${m}s`,transitionTimingFunction:g},t._x_transition.leave.start={opacity:1,transform:"scale(1)"},t._x_transition.leave.end={opacity:l,transform:`scale(${u})`})}function Yh(t,e,n={}){t._x_transition||(t._x_transition={enter:{during:n,start:n,end:n},leave:{during:n,start:n,end:n},in(s=()=>{},i=()=>{}){ra(t,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},s,i)},out(s=()=>{},i=()=>{}){ra(t,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},s,i)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(t,e,n,s){const i=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let r=()=>i(n);if(e){t._x_transition&&(t._x_transition.enter||t._x_transition.leave)?t._x_transition.enter&&(Object.entries(t._x_transition.enter.during).length||Object.entries(t._x_transition.enter.start).length||Object.entries(t._x_transition.enter.end).length)?t._x_transition.in(n):r():t._x_transition?t._x_transition.in(n):r();return}t._x_hidePromise=t._x_transition?new Promise((o,a)=>{t._x_transition.out(()=>{},()=>o(s)),t._x_transitioning&&t._x_transitioning.beforeCancel(()=>a({isFromCancelledTransition:!0}))}):Promise.resolve(s),queueMicrotask(()=>{let o=Xh(t);o?(o._x_hideChildren||(o._x_hideChildren=[]),o._x_hideChildren.push(t)):i(()=>{let a=c=>{let l=Promise.all([c._x_hidePromise,...(c._x_hideChildren||[]).map(a)]).then(([u])=>u==null?void 0:u());return delete c._x_hidePromise,delete c._x_hideChildren,l};a(t).catch(c=>{if(!c.isFromCancelledTransition)throw c})})})};function Xh(t){let e=t.parentNode;if(e)return e._x_hidePromise?e:Xh(e)}function ra(t,e,{during:n,start:s,end:i}={},r=()=>{},o=()=>{}){if(t._x_transitioning&&t._x_transitioning.cancel(),Object.keys(n).length===0&&Object.keys(s).length===0&&Object.keys(i).length===0){r(),o();return}let a,c,l;_0(t,{start(){a=e(t,s)},during(){c=e(t,n)},before:r,end(){a(),l=e(t,i)},after:o,cleanup(){c(),l()}})}function _0(t,e){let n,s,i,r=ia(()=>{ve(()=>{n=!0,s||e.before(),i||(e.end(),na()),e.after(),t.isConnected&&e.cleanup(),delete t._x_transitioning})});t._x_transitioning={beforeCancels:[],beforeCancel(o){this.beforeCancels.push(o)},cancel:ia(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();r()}),finish:r},ve(()=>{e.start(),e.during()}),p0(),requestAnimationFrame(()=>{if(n)return;let o=Number(getComputedStyle(t).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,a=Number(getComputedStyle(t).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;o===0&&(o=Number(getComputedStyle(t).animationDuration.replace("s",""))*1e3),ve(()=>{e.before()}),s=!0,requestAnimationFrame(()=>{n||(ve(()=>{e.end()}),na(),setTimeout(t._x_transitioning.finish,o+a),i=!0)})})}function Ls(t,e,n){if(t.indexOf(e)===-1)return n;const s=t[t.indexOf(e)+1];if(!s||e==="scale"&&isNaN(s))return n;if(e==="duration"||e==="delay"){let i=s.match(/([0-9]+)ms/);if(i)return i[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(t[t.indexOf(e)+2])?[s,t[t.indexOf(e)+2]].join(" "):s}function Kh(t,e,n,s=[]){switch(t._x_bindings||(t._x_bindings=ys({})),t._x_bindings[e]=n,e=s.includes("camel")?M0(e):e,e){case"value":C0(t,n);break;case"style":S0(t,n);break;case"class":x0(t,n);break;case"selected":case"checked":A0(t,e,n);break;default:sc(t,e,n);break}}function C0(t,e){if(ic(t))t.attributes.value===void 0&&(t.value=e);else if(pr(t))Number.isInteger(e)?t.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?t.value=String(e):Array.isArray(e)?t.checked=e.some(n=>F0(n,t.value)):t.checked=!!e;else if(t.tagName==="SELECT")E0(t,e);else if(t.tagName==="OPTION")sc(t,"value",e);else{if(t.value===e&&(typeof e!="object"||e===null))return;t.value=e===void 0?"":e}}function x0(t,e){t._x_undoAddedClasses&&t._x_undoAddedClasses(),t._x_undoAddedClasses=nc(t,e)}function S0(t,e){t._x_undoAddedStyles&&t._x_undoAddedStyles(),t._x_undoAddedStyles=Vr(t,e)}function A0(t,e,n){sc(t,e,n),k0(t,e,n)}function sc(t,e,n){[null,void 0,!1].includes(n)&&L0(e)?t.removeAttribute(e):(Zh(e)&&(n=e),O0(n)&&(n=JSON.stringify(n)),T0(t,e,n))}function T0(t,e,n){t.getAttribute(e)!=n&&t.setAttribute(e,n)}function k0(t,e,n){t[e]!==n&&(t[e]=n)}function E0(t,e){const n=[].concat(e).map(s=>s+"");Array.from(t.options).forEach(s=>{s.selected=n.includes(s.value)})}function M0(t){return t.toLowerCase().replace(/-(\w)/g,(e,n)=>n.toUpperCase())}function F0(t,e){return t==e}function Ji(t){return[1,"1","true","on","yes",!0].includes(t)?!0:[0,"0","false","off","no",!1].includes(t)?!1:t?!!t:null}var I0=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Zh(t){return I0.has(t)}function L0(t){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(t)}function O0(t){return typeof t=="object"&&t!==null}function D0(t,e,n){return t._x_bindings&&t._x_bindings[e]!==void 0?t._x_bindings[e]:Qh(t,e,n)}function N0(t,e,n,s=!0){if(t._x_bindings&&t._x_bindings[e]!==void 0)return t._x_bindings[e];if(t._x_inlineBindings&&t._x_inlineBindings[e]!==void 0){let i=t._x_inlineBindings[e];return i.extract=s,kh(()=>wn(t,i.expression))}return Qh(t,e,n)}function Qh(t,e,n){let s=t.getAttribute(e);return s===null?typeof n=="function"?n():n:s===""?!0:Zh(e)?!![e,"true"].includes(s):s}function pr(t){return t.type==="checkbox"||t.localName==="ui-checkbox"||t.localName==="ui-switch"}function ic(t){return t.type==="radio"||t.localName==="ui-radio"}function Jh(t,e){let n;return function(){const s=this,i=arguments,r=function(){n=null,t.apply(s,i)};clearTimeout(n),n=setTimeout(r,e)}}function ed(t,e){let n;return function(){let s=this,i=arguments;n||(t.apply(s,i),n=!0,setTimeout(()=>n=!1,e))}}function td({get:t,set:e},{get:n,set:s}){let i=!0,r,o=qn(()=>{let a=t(),c=n();if(i)s(wo(a)),i=!1;else{let l=JSON.stringify(a),u=JSON.stringify(c);l!==r?s(wo(a)):l!==u&&e(wo(c))}r=JSON.stringify(t()),JSON.stringify(n())});return()=>{Ua(o),ws(o)}}function wo(t){return typeof t=="object"?JSON.parse(JSON.stringify(t)):t}function z0(t){(Array.isArray(t)?t:[t]).forEach(n=>n(_s))}var Et={},Fl=!1;function P0(t,e){if(Fl||(Et=ys(Et),Fl=!0),e===void 0)return Et[t];Et[t]=e,typeof e=="object"&&e!==null&&e._x_interceptor?Et[t]=e.initialize(Et,t,t,()=>{}):Ka(Et[t]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&Et[t].init()}function R0(){return Et}var nd={};function $0(t,e){let n=typeof e!="function"?()=>e:e;return t instanceof Element?sd(t,n()):(nd[t]=n,()=>{})}function B0(t){return Object.entries(nd).forEach(([e,n])=>{Object.defineProperty(t,e,{get(){return(...s)=>n(...s)}})}),t}function sd(t,e,n){let s=[];for(;s.length;)s.pop()();let i=Object.entries(e).map(([o,a])=>({name:o,value:a})),r=Fh(i);return i=i.map(o=>r.find(a=>a.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),Rr(t,i,n).map(o=>{s.push(o.runCleanups),o()}),()=>{for(;s.length;)s.pop()()}}var id={};function V0(t,e){id[t]=e}function q0(t,e){return Object.entries(id).forEach(([n,s])=>{Object.defineProperty(t,n,{get(){return(...i)=>s.bind(e)(...i)},enumerable:!1})}),t}var j0={get reactive(){return ys},get release(){return ws},get effect(){return qn},get raw(){return fh},get transaction(){return km},version:"3.17.5",flushAndStopDeferringMutations:Om,dontAutoEvaluateFunctions:kh,disableEffectScheduling:Sm,startObservingMutations:Ya,stopObservingMutations:_h,setReactivityEngine:Am,onAttributeRemoved:yh,onAttributesAdded:bh,closestDataStack:Tn,skipDuringClone:Rt,onlyDuringClone:t0,addRootSelector:Uh,addInitSelector:Gh,setErrorHandler:$m,interceptClone:gi,addScopeToNode:mi,deferMutations:Lm,mapAttributes:Qa,evaluateLater:Pe,interceptInit:h0,initInterceptors:Ka,injectMagics:Qs,setEvaluator:Vm,setRawEvaluator:qm,mergeProxies:kn,extractProp:N0,findClosest:et,onElRemoved:Ga,closestRoot:Br,destroyTree:jn,interceptor:Sh,transition:ra,setStyles:Vr,mutateDom:ve,deferInit:r0,directive:xe,entangle:td,throttle:ed,debounce:Jh,evaluate:wn,evaluateRaw:Hm,initTree:wt,nextTick:tc,prefixed:En,prefix:Xm,plugin:z0,magic:dt,store:P0,start:l0,clone:s0,cloneNode:n0,bound:D0,$data:Ch,watch:ph,walk:Mn,data:V0,bind:$0},_s=j0;function W0(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}var ei=Object.assign,U0=Object.prototype.hasOwnProperty,oa=(t,e)=>U0.call(t,e),ti=Array.isArray,Vs=t=>rd(t)==="[object Map]",G0=t=>typeof t=="string",vi=t=>typeof t=="symbol",ni=t=>t!==null&&typeof t=="object",H0=Object.prototype.toString,rd=t=>H0.call(t),od=t=>rd(t).slice(8,-1),rc=t=>G0(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,Y0=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},X0=Y0(t=>t.charAt(0).toUpperCase()+t.slice(1)),pn=(t,e)=>!Object.is(t,e);function Fn(t,...e){console.warn(`[Vue warn] ${t}`,...e)}var te,_o=new WeakSet,Il=class{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,_o.has(this)&&(_o.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||K0(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ll(this),cd(this);const t=te,e=ct;te=this,ct=!0;try{return this.fn()}finally{te!==this&&Fn("Active effect was not restored correctly - this is likely a Vue internal bug."),ld(this),te=t,ct=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)cc(t);this.deps=this.depsTail=void 0,Ll(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?_o.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){aa(this)&&this.run()}get dirty(){return aa(this)}},ad=0,qs,js;function K0(t,e=!1){if(t.flags|=8,e){t.next=js,js=t;return}t.next=qs,qs=t}function oc(){ad++}function ac(){if(--ad>0)return;if(js){let e=js;for(js=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;qs;){let e=qs;for(qs=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function cd(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ld(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),cc(s),Q0(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function aa(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Z0(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Z0(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===mr)||(t.globalVersion=mr,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!aa(t))))return;t.flags|=2;const e=t.dep,n=te,s=ct;te=t,ct=!0;try{cd(t);const i=t.fn(t._value);(e.version===0||pn(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{te=n,ct=s,ld(t),t.flags&=-3}}function cc(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subsHead===t&&(n.subsHead=i),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)cc(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Q0(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}function J0(t,e){t.effect instanceof Il&&(t=t.effect.fn);const n=new Il(t);e&&ei(n,e);try{n.run()}catch(i){throw n.stop(),i}const s=n.run.bind(n);return s.effect=n,s}function e1(t){t.effect.stop()}var ct=!0,ud=[];function t1(){ud.push(ct),ct=!1}function n1(){const t=ud.pop();ct=t===void 0?!0:t}function Ll(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=te;te=void 0;try{e()}finally{te=n}}}var mr=0,s1=class{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},i1=class{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0,this.subsHead=void 0}track(t){if(!te||!ct||te===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==te)e=this.activeLink=new s1(te,this),te.deps?(e.prevDep=te.depsTail,te.depsTail.nextDep=e,te.depsTail=e):te.deps=te.depsTail=e,hd(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const n=e.nextDep;n.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=n),e.prevDep=te.depsTail,e.nextDep=void 0,te.depsTail.nextDep=e,te.depsTail=e,te.deps===e&&(te.deps=n)}return te.onTrack&&te.onTrack(ei({effect:te},t)),e}trigger(t){this.version++,mr++,this.notify(t)}notify(t){oc();try{for(let e=this.subsHead;e;e=e.nextSub)e.sub.onTrigger&&!(e.sub.flags&8)&&e.sub.onTrigger(ei({effect:e.sub},t));for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{ac()}}};function hd(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)hd(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subsHead===void 0&&(t.dep.subsHead=t),t.dep.subs=t}}var ca=new WeakMap,_n=Symbol("Object iterate"),la=Symbol("Map keys iterate"),si=Symbol("Array iterate");function Be(t,e,n){if(ct&&te){let s=ca.get(t);s||ca.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new i1),i.map=s,i.key=n),i.track({target:t,type:e,key:n})}}function Ht(t,e,n,s,i,r){const o=ca.get(t);if(!o){mr++;return}const a=c=>{c&&c.trigger({target:t,type:e,key:n,newValue:s,oldValue:i,oldTarget:r})};if(oc(),e==="clear")o.forEach(a);else{const c=ti(t),l=c&&rc(n);if(c&&n==="length"){const u=Number(s);o.forEach((h,d)=>{(d==="length"||d===si||!vi(d)&&d>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(si)),e){case"add":c?l&&a(o.get("length")):(a(o.get(_n)),Vs(t)&&a(o.get(la)));break;case"delete":c||(a(o.get(_n)),Vs(t)&&a(o.get(la)));break;case"set":Vs(t)&&a(o.get(_n));break}}ac()}function Kn(t){const e=ie(t);return e===t?e:(Be(e,"iterate",si),Ln(t)?e:e.map(On))}function lc(t){return Be(t=ie(t),"iterate",si),t}function vt(t,e){return In(t)?bd(t)?ii(On(e)):ii(e):On(e)}var r1={__proto__:null,[Symbol.iterator](){return Co(this,Symbol.iterator,t=>vt(this,t))},concat(...t){return Kn(this).concat(...t.map(e=>ti(e)?Kn(e):e))},entries(){return Co(this,"entries",t=>(t[1]=vt(this,t[1]),t))},every(t,e){return Tt(this,"every",t,e,void 0,arguments)},filter(t,e){return Tt(this,"filter",t,e,n=>n.map(s=>vt(this,s)),arguments)},find(t,e){return Tt(this,"find",t,e,n=>vt(this,n),arguments)},findIndex(t,e){return Tt(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return Tt(this,"findLast",t,e,n=>vt(this,n),arguments)},findLastIndex(t,e){return Tt(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return Tt(this,"forEach",t,e,void 0,arguments)},includes(...t){return xo(this,"includes",t)},indexOf(...t){return xo(this,"indexOf",t)},join(t){return Kn(this).join(t)},lastIndexOf(...t){return xo(this,"lastIndexOf",t)},map(t,e){return Tt(this,"map",t,e,void 0,arguments)},pop(){return Os(this,"pop")},push(...t){return Os(this,"push",t)},reduce(t,...e){return Ol(this,"reduce",t,e)},reduceRight(t,...e){return Ol(this,"reduceRight",t,e)},shift(){return Os(this,"shift")},some(t,e){return Tt(this,"some",t,e,void 0,arguments)},splice(...t){return Os(this,"splice",t)},toReversed(){return Kn(this).toReversed()},toSorted(t){return Kn(this).toSorted(t)},toSpliced(...t){return Kn(this).toSpliced(...t)},unshift(...t){return Os(this,"unshift",t)},values(){return Co(this,"values",t=>vt(this,t))}};function Co(t,e,n){const s=lc(t),i=s[e]();return s!==t&&!Ln(t)&&(i._next=i.next,i.next=()=>{const r=i._next();return r.done||(r.value=n(r.value)),r}),i}var o1=Array.prototype;function Tt(t,e,n,s,i,r){const o=lc(t),a=o!==t&&!Ln(t),c=o[e];if(c!==o1[e]){const h=c.apply(t,r);return a?On(h):h}let l=n;o!==t&&(a?l=function(h,d){return n.call(this,vt(t,h),d,t)}:n.length>2&&(l=function(h,d){return n.call(this,h,d,t)}));const u=c.call(o,l,s);return a&&i?i(u):u}function Ol(t,e,n,s){const i=lc(t),r=i!==t&&!Ln(t);let o=n,a=!1;i!==t&&(r?(a=s.length===0,o=function(l,u,h){return a&&(a=!1,l=vt(t,l)),n.call(this,l,vt(t,u),h,t)}):n.length>3&&(o=function(l,u,h){return n.call(this,l,u,h,t)}));const c=i[e](o,...s);return a?vt(t,c):c}function xo(t,e,n){const s=ie(t);Be(s,"iterate",si);const i=s[e](...n);return(i===-1||i===!1)&&w1(n[0])?(n[0]=ie(n[0]),s[e](...n)):i}function Os(t,e,n=[]){t1(),oc();const s=ie(t)[e].apply(t,n);return ac(),n1(),s}var a1=W0("__proto__,__v_isRef,__isVue"),dd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(vi));function c1(t){vi(t)||(t=String(t));const e=ie(this);return Be(e,"has",t),e.hasOwnProperty(t)}var fd=class{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,n){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,i=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return i;if(e==="__v_raw")return n===(s?i?b1:gd:i?v1:md).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(n)?t:void 0;const r=ti(t);if(!s){let a;if(r&&(a=r1[e]))return a;if(e==="hasOwnProperty")return c1}const o=Reflect.get(t,e,Ws(t)?t:n);if((vi(e)?dd.has(e):a1(e))||(s||Be(t,"get",e),i))return o;if(Ws(o)){const a=r&&rc(e)?o:o.value;return s&&ni(a)?ua(a):a}return ni(o)?s?ua(o):uc(o):o}},l1=class extends fd{constructor(t=!1){super(!1,t)}set(t,e,n,s){let i=t[e];const r=ti(t)&&rc(e);if(!this._isShallow){const c=In(i);if(!Ln(n)&&!In(n)&&(i=ie(i),n=ie(n)),!r&&Ws(i)&&!Ws(n))return c?(Fn(`Set operation on key "${String(e)}" failed: target is readonly.`,t[e]),!0):(i.value=n,!0)}const o=r?Number(e)<t.length:oa(t,e),a=Reflect.set(t,e,n,Ws(t)?t:s);return t===ie(s)&&a&&(o?pn(n,i)&&Ht(t,"set",e,n,i):Ht(t,"add",e,n)),a}deleteProperty(t,e){const n=oa(t,e),s=t[e],i=Reflect.deleteProperty(t,e);return i&&n&&Ht(t,"delete",e,void 0,s),i}has(t,e){const n=Reflect.has(t,e);return(!vi(e)||!dd.has(e))&&Be(t,"has",e),n}ownKeys(t){return Be(t,"iterate",ti(t)?"length":_n),Reflect.ownKeys(t)}},u1=class extends fd{constructor(t=!1){super(!0,t)}set(t,e){return Fn(`Set operation on key "${String(e)}" failed: target is readonly.`,t),!0}deleteProperty(t,e){return Fn(`Delete operation on key "${String(e)}" failed: target is readonly.`,t),!0}},h1=new l1,d1=new u1,zi=t=>Reflect.getPrototypeOf(t);function f1(t,e,n){return function(...s){const i=this.__v_raw,r=ie(i),o=Vs(r),a=t==="entries"||t===Symbol.iterator&&o,c=t==="keys"&&o,l=i[t](...s),u=e?ii:On;return!e&&Be(r,"iterate",c?la:_n),ei(Object.create(l),{next(){const{value:h,done:d}=l.next();return d?{value:h,done:d}:{value:a?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function Pi(t){return function(...e){{const n=e[0]?`on key "${e[0]}" `:"";Fn(`${X0(t)} operation ${n}failed: target is readonly.`,ie(this))}return t==="delete"?!1:t==="clear"?void 0:this}}function p1(t,e){const n={get(i){const r=this.__v_raw,o=ie(r),a=ie(i);t||(pn(i,a)&&Be(o,"get",i),Be(o,"get",a));const{has:c}=zi(o),l=t?ii:On;if(c.call(o,i))return l(r.get(i));if(c.call(o,a))return l(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&Be(ie(i),"iterate",_n),i.size},has(i){const r=this.__v_raw,o=ie(r),a=ie(i);return t||(pn(i,a)&&Be(o,"has",i),Be(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,c=ie(a),l=t?ii:On;return!t&&Be(c,"iterate",_n),a.forEach((u,h)=>i.call(r,l(u),l(h),o))}};return ei(n,t?{add:Pi("add"),set:Pi("set"),delete:Pi("delete"),clear:Pi("clear")}:{add(i){const r=ie(this),o=zi(r),a=ie(i),c=!Ln(i)&&!In(i)?a:i;return o.has.call(r,c)||pn(i,c)&&o.has.call(r,i)||pn(a,c)&&o.has.call(r,a)||(r.add(c),Ht(r,"add",c,c)),this},set(i,r){!Ln(r)&&!In(r)&&(r=ie(r));const o=ie(this),{has:a,get:c}=zi(o);let l=a.call(o,i);l?Dl(o,a,i):(i=ie(i),l=a.call(o,i));const u=c.call(o,i);return o.set(i,r),l?pn(r,u)&&Ht(o,"set",i,r,u):Ht(o,"add",i,r),this},delete(i){const r=ie(this),{has:o,get:a}=zi(r);let c=o.call(r,i);c?Dl(r,o,i):(i=ie(i),c=o.call(r,i));const l=a?a.call(r,i):void 0,u=r.delete(i);return c&&Ht(r,"delete",i,void 0,l),u},clear(){const i=ie(this),r=i.size!==0,o=Vs(i)?new Map(i):new Set(i),a=i.clear();return r&&Ht(i,"clear",void 0,void 0,o),a}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=f1(i,t)}),n}function pd(t,e){const n=p1(t);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_raw"?s:Reflect.get(oa(n,i)&&i in s?n:s,i,r)}var m1={get:pd(!1)},g1={get:pd(!0)};function Dl(t,e,n){const s=ie(n);if(s!==n&&e.call(t,s)){const i=od(t);Fn(`Reactive ${i} contains both the raw and reactive versions of the same object${i==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var md=new WeakMap,v1=new WeakMap,gd=new WeakMap,b1=new WeakMap;function y1(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function uc(t){return In(t)?t:vd(t,!1,h1,m1,md)}function ua(t){return vd(t,!0,d1,g1,gd)}function vd(t,e,n,s,i){if(!ni(t))return Fn(`value cannot be made ${e?"readonly":"reactive"}: ${String(t)}`),t;if(t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=y1(od(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return i.set(t,a),a}function bd(t){return In(t)?bd(t.__v_raw):!!(t&&t.__v_isReactive)}function In(t){return!!(t&&t.__v_isReadonly)}function Ln(t){return!!(t&&t.__v_isShallow)}function w1(t){return t?!!t.__v_raw:!1}function ie(t){const e=t&&t.__v_raw;return e?ie(e):t}var On=t=>ni(t)?uc(t):t,ii=t=>ni(t)?ua(t):t;function Ws(t){return t?t.__v_isRef===!0:!1}dt("nextTick",()=>tc);dt("dispatch",t=>Bs.bind(Bs,t));dt("watch",(t,{evaluateLater:e,cleanup:n})=>(s,i)=>{let r=e(s),a=ph(()=>{let c;return r(l=>c=l),c},i);n(a)});dt("store",R0);dt("data",t=>Ch(t));dt("root",t=>Br(t));dt("refs",t=>(t._x_refs_proxy||(t._x_refs_proxy=kn(_1(t))),t._x_refs_proxy));function _1(t){let e=[];return et(t,n=>{n._x_refs&&e.push(n._x_refs)}),e}var So={};function yd(t){return So[t]||(So[t]=0),++So[t]}function C1(t,e){return et(t,n=>{if(n._x_ids&&n._x_ids[e])return!0})}function x1(t,e){t._x_ids||(t._x_ids={}),t._x_ids[e]||(t._x_ids[e]=yd(e))}dt("id",(t,{cleanup:e})=>(n,s=null)=>{let i=`${n}${s?`-${s}`:""}`;return S1(t,i,e,()=>{let r=C1(t,n),o=r?r._x_ids[n]:yd(n);return s?`${n}-${o}-${s}`:`${n}-${o}`})});gi((t,e)=>{t._x_id&&(e._x_id=t._x_id)});function S1(t,e,n,s){if(t._x_id||(t._x_id={}),t._x_id[e])return t._x_id[e];let i=s();return t._x_id[e]=i,n(()=>{delete t._x_id[e]}),i}dt("el",t=>t);wd("Focus","focus","focus");wd("Persist","persist","persist");function wd(t,e,n){dt(e,s=>yt(`You can't use [$${e}] without first installing the "${t}" plugin here: https://alpinejs.dev/plugins/${n}`,s))}xe("modelable",(t,{expression:e},{effect:n,evaluateLater:s,cleanup:i})=>{let r=s(e),o=()=>{let u;return r(h=>u=h),u},a=s(`${e} = __placeholder`),c=u=>a(()=>{},{scope:{__placeholder:u}}),l=o();c(l),queueMicrotask(()=>{if(!t._x_model)return;t._x_removeModelListeners.default();let u=t._x_model.get,h=t._x_model.setWithModifiers,d=td({get(){return u()},set(f){h(f)}},{get(){return o()},set(f){c(f)}});i(d)})});xe("teleport",(t,{modifiers:e,expression:n},{cleanup:s})=>{t.tagName.toLowerCase()!=="template"&&yt("x-teleport can only be used on a <template> tag",t);let i=Nl(n),r=t.content.cloneNode(!0).firstElementChild;t._x_teleport=r,r._x_teleportBack=t,t.setAttribute("data-teleport-template",!0),r.setAttribute("data-teleport-target",!0),t._x_forwardEvents&&t._x_forwardEvents.forEach(a=>{r.addEventListener(a,c=>{c.stopPropagation(),t.dispatchEvent(new c.constructor(c.type,c))})}),mi(r,{},t);let o=(a,c,l)=>{l.includes("prepend")?c.parentNode.insertBefore(a,c):l.includes("append")?c.parentNode.insertBefore(a,c.nextSibling):c.appendChild(a)};ve(()=>{Rt(()=>{o(r,i,e),wt(r)})()}),t._x_teleportPutBack=()=>{let a=Nl(n);ve(()=>{o(t._x_teleport,a,e)})},s(()=>ve(()=>{r.remove(),jn(r)}))});var A1=document.createElement("div");function Nl(t){let e=Rt(()=>document.querySelector(t),()=>A1)();return e||yt(`Cannot find x-teleport element for selector: "${t}"`),e}var _d=()=>{};_d.inline=(t,{modifiers:e},{cleanup:n})=>{e.includes("self")?t._x_ignoreSelf=!0:t._x_ignore=!0,n(()=>{e.includes("self")?delete t._x_ignoreSelf:delete t._x_ignore})};xe("ignore",_d);xe("effect",Rt((t,{expression:e},{effect:n})=>{n(Pe(t,e))}));function Jn(t,e,n,s){let i=t,r=c=>s(c),o={},a=(c,l)=>u=>l(c,u);return n.includes("dot")&&(e=T1(e)),n.includes("camel")&&(e=k1(e)),n.includes("capture")&&(o.capture=!0),n.includes("window")&&(i=window),n.includes("document")&&(i=document),n.includes("passive")&&(o.passive=n[n.indexOf("passive")+1]!=="false"),r=Cd(n,r),n.includes("prevent")&&(r=a(r,(c,l)=>{l.preventDefault(),c(l)})),n.includes("stop")&&(r=a(r,(c,l)=>{l.stopPropagation(),c(l)})),n.includes("once")&&(r=a(r,(c,l)=>{c(l),i.removeEventListener(e,r,o)})),(n.includes("away")||n.includes("outside"))&&(i=document,r=a(r,(c,l)=>{t.contains(l.target)||l.target.isConnected!==!1&&(t.offsetWidth<1&&t.offsetHeight<1||t._x_isShown!==!1&&c(l))})),n.includes("self")&&(r=a(r,(c,l)=>{l.target===t&&c(l)})),e==="submit"&&(r=a(r,(c,l)=>{l.target._x_pendingModelUpdates&&l.target._x_pendingModelUpdates.forEach(u=>u()),c(l)})),(M1(e)||xd(e))&&(r=a(r,(c,l)=>{I1(l,n)||c(l)})),i.addEventListener(e,r,o),()=>{i.removeEventListener(e,r,o)}}function Cd(t,e){if(t.includes("debounce")){let n=t[t.indexOf("debounce")+1]||"invalid-wait",s=gr(n.split("ms")[0])?Number(n.split("ms")[0]):250;e=Jh(e,s)}if(t.includes("throttle")){let n=t[t.indexOf("throttle")+1]||"invalid-wait",s=gr(n.split("ms")[0])?Number(n.split("ms")[0]):250;e=ed(e,s)}return e}function T1(t){return t.replace(/-/g,".")}function k1(t){return t.toLowerCase().replace(/-(\w)/g,(e,n)=>n.toUpperCase())}function gr(t){return!Array.isArray(t)&&!isNaN(t)}function E1(t){return[" ","_"].includes(t)?t:t.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function M1(t){return["keydown","keyup"].includes(t)}function xd(t){return["contextmenu","click","mouse"].some(e=>t.includes(e))}var F1=["window","document","prevent","stop","once","capture","self","away","outside","passive","dot","camel","preserve-scroll","blur","change","lazy","number","boolean","trim","fill","unintrusive","parent"];function I1(t,e){let n=e.filter((r,o)=>r==="false"&&e[o-1]==="passive"?!1:!F1.includes(r));if(n.includes("debounce")){let r=n.indexOf("debounce");n.splice(r,gr((n[r+1]||"invalid-wait").split("ms")[0])?2:1)}if(n.includes("throttle")){let r=n.indexOf("throttle");n.splice(r,gr((n[r+1]||"invalid-wait").split("ms")[0])?2:1)}if(n.length===0||n.length===1&&zl(t.key).includes(n[0]))return!1;const i=["ctrl","shift","alt","meta","cmd","super"].filter(r=>n.includes(r));return n=n.filter(r=>!i.includes(r)),!(i.length>0&&i.filter(o=>((o==="cmd"||o==="super")&&(o="meta"),t[`${o}Key`])).length===i.length&&(xd(t.type)||zl(t.key).includes(n[0])))}function zl(t){if(!t)return[];t=E1(t);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[t]=t,Object.keys(e).map(n=>{if(e[n]===t)return n}).filter(n=>n)}xe("model",(t,{modifiers:e,expression:n},{effect:s,cleanup:i})=>{let r=t;e.includes("parent")&&(r=et(t,m=>m!==t));let o=Pe(r,n),a;typeof n=="string"?a=Pe(r,`${n} = __placeholder`):typeof n=="function"&&typeof n()=="string"?a=Pe(r,`${n()} = __placeholder`):a=()=>{};let c=()=>{let m;return o(g=>m=g),Pl(m)?m.get():m},l=m=>{let g;o(v=>g=v),Pl(g)?g.set(m):a(()=>{},{scope:{__placeholder:m}})};typeof n=="string"&&t.type==="radio"&&ve(()=>{t.hasAttribute("name")||t.setAttribute("name",n)});let u=e.includes("change")||e.includes("lazy"),h=e.includes("blur"),d=e.includes("enter"),f=u||h||d,p;if(Dt)p=()=>{};else if(f){let m=[],g=v=>l(Ri(t,e,v,c()));if(u&&m.push(Jn(t,"change",e,g)),h&&(m.push(Jn(t,"blur",e,g)),t.form)){let v=t.form,_=()=>g({target:t});v._x_pendingModelUpdates||(v._x_pendingModelUpdates=[]),v._x_pendingModelUpdates.push(_),i(()=>{v._x_pendingModelUpdates&&v._x_pendingModelUpdates.splice(v._x_pendingModelUpdates.indexOf(_),1)})}d&&m.push(Jn(t,"keydown",e,v=>{v.key==="Enter"&&g(v)})),p=()=>m.forEach(v=>v())}else{let m=t.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(t.type)?"change":"input";p=Jn(t,m,e,g=>{l(Ri(t,e,g,c()))})}if(e.includes("fill")&&([void 0,null,""].includes(c())||pr(t)&&Array.isArray(c())||t.tagName.toLowerCase()==="select"&&t.multiple)&&l(Ri(t,e,{target:t},c())),t._x_removeModelListeners||(t._x_removeModelListeners={}),t._x_removeModelListeners.default=p,i(()=>t._x_removeModelListeners.default()),t.form){let m=Jn(t.form,"reset",[],g=>{tc(()=>t._x_model&&t._x_model.set(Ri(t,e,{target:t},c())))});i(()=>m())}if(t._x_model={get(){return c()},set(m){l(m)},setWithModifiers:Cd(e,l)},t._x_forceModelUpdate=m=>{m===void 0&&typeof n=="string"&&n.match(/\./)&&(m=""),ve(()=>{pr(t)?Array.isArray(m)?t.checked=m.some(g=>g==t.value):t.checked=!!m:ic(t)?typeof m=="boolean"?t.checked=Ji(t.value)===m:t.checked=t.value==m:Kh(t,"value",m)})},t.tagName==="SELECT"){let m=new MutationObserver(()=>{t._x_forceModelUpdate(c())});m.observe(t,{childList:!0}),i(()=>m.disconnect())}s(()=>{let m=c();e.includes("unintrusive")&&document.activeElement.isSameNode(t)||t._x_forceModelUpdate(m)})});function Ri(t,e,n,s){return ve(()=>{if(n instanceof CustomEvent&&n.detail!==void 0)return n.detail!==null&&n.detail!==void 0?n.detail:n.target.value;if(pr(t))if(Array.isArray(s)){let i=null;return e.includes("number")?i=Ao(n.target.value):e.includes("boolean")?i=Ji(n.target.value):i=n.target.value,n.target.checked?s.includes(i)?s:s.concat([i]):s.filter(r=>!L1(r,i))}else return n.target.checked;else{if(t.tagName.toLowerCase()==="select"&&t.multiple)return e.includes("number")?Array.from(n.target.selectedOptions).map(i=>{let r=i.value||i.text;return Ao(r)}):e.includes("boolean")?Array.from(n.target.selectedOptions).map(i=>{let r=i.value||i.text;return Ji(r)}):Array.from(n.target.selectedOptions).map(i=>i.value||i.text);{let i;return ic(t)?n.target.checked?i=n.target.value:i=s:i=n.target.value,e.includes("number")?Ao(i):e.includes("boolean")?Ji(i):e.includes("trim")?i.trim():i}}})}function Ao(t){let e=t?parseFloat(t):null;return O1(e)?e:t}function L1(t,e){return t==e}function O1(t){return!Array.isArray(t)&&!isNaN(t)}function Pl(t){return t!==null&&typeof t=="object"&&typeof t.get=="function"&&typeof t.set=="function"}xe("cloak",t=>{if(Dt)return t.removeAttribute(En("cloak"));queueMicrotask(()=>ve(()=>t.removeAttribute(En("cloak"))))});Gh(()=>`[${En("init")}]`);xe("init",Rt((t,{expression:e},{evaluate:n})=>typeof e=="string"?!!e.trim()&&n(e,{},!1):n(e,{},!1)));xe("text",(t,{expression:e},{effect:n,evaluateLater:s})=>{let i=s(e);n(()=>{i(r=>{ve(()=>{t.textContent=r})})})});xe("html",(t,{expression:e},{effect:n,evaluateLater:s})=>{let i=s(e);n(()=>{i(r=>{ve(()=>{Array.from(t.children).forEach(o=>jn(o)),t.innerHTML=r??"",t._x_ignoreSelf=!0,wt(t),delete t._x_ignoreSelf})})},{priority:"structural"})});Qa(Oh(":",Dh(En("bind:"))));var Sd=(t,{value:e,modifiers:n,expression:s,original:i},{effect:r,cleanup:o})=>{if(!e){let c={};B0(c),Pe(t,s)(u=>{sd(t,u,i)},{scope:c});return}if(e==="key")return D1(t,s);if(t._x_inlineBindings&&t._x_inlineBindings[e]&&t._x_inlineBindings[e].extract)return;let a=Pe(t,s);r(()=>a(c=>{c===void 0&&typeof s=="string"&&s.match(/\./)&&(c=""),ve(()=>Kh(t,e,c,n))})),o(()=>{t._x_undoAddedClasses&&t._x_undoAddedClasses(),t._x_undoAddedStyles&&t._x_undoAddedStyles()})};Sd.inline=(t,{value:e,modifiers:n,expression:s})=>{e&&(t._x_inlineBindings||(t._x_inlineBindings={}),t._x_inlineBindings[e]={expression:s,extract:!1})};xe("bind",Sd);function D1(t,e){t._x_keyExpression=e}Uh(()=>`[${En("data")}]`);var hn=Symbol();xe("data",(t,{expression:e},{cleanup:n})=>{if(z1(t))return;let s=t[hn];if((s==null?void 0:s.expression)===e)return;e=e===""?"{}":e;let i={};Qs(i,t);let r={};q0(r,i);let o=wn(t,e,{scope:r});(o===void 0||o===!0)&&(o={}),Qs(o,t);let a;if(s!=null&&s.reactiveData){a=s.reactiveData,N1(a,o);let l={expression:e};t[hn]=l,queueMicrotask(()=>{t[hn]===l&&delete t[hn]})}else a=ys(o);Ka(a,n);let c=mi(t,a);Rt(()=>{a.init&&wn(t,a.init)})(),n(()=>{a.destroy&&wn(t,a.destroy),c();let l={reactiveData:a};t[hn]=l,queueMicrotask(()=>{t[hn]===l&&delete t[hn]})})});function N1(t,e){Object.keys(e).forEach(n=>{let s=Object.getOwnPropertyDescriptor(e,n),i=Object.getOwnPropertyDescriptor(t,n);s.get||s.set||i!=null&&i.get||i!=null&&i.set?(i&&delete t[n],i||(t[n]=void 0),s.get||s.set?Object.defineProperty(t,n,s):t[n]=e[n]):t[n]=e[n]}),Object.keys(t).filter(n=>!Object.prototype.hasOwnProperty.call(e,n)).forEach(n=>delete t[n])}gi((t,e)=>{t._x_dataStack&&(e._x_dataStack=t._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function z1(t){return Dt?ea?!0:t.hasAttribute("data-has-alpine-state"):!1}xe("show",(t,{modifiers:e,expression:n},{effect:s})=>{let i=Pe(t,n);t._x_doHide||(t._x_doHide=()=>{ve(()=>{t.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),t._x_doShow||(t._x_doShow=()=>{ve(()=>{t.style.length===1&&t.style.display==="none"?t.removeAttribute("style"):t.style.removeProperty("display")})});let r=()=>{t._x_doHide(),t._x_isShown=!1},o=()=>{t._x_doShow(),t._x_isShown=!0},a=()=>setTimeout(o),c=ia(h=>h?o():r(),h=>{typeof t._x_toggleAndCascadeWithTransitions=="function"?t._x_toggleAndCascadeWithTransitions(t,h,o,r):h?a():r()}),l,u=!0;s(()=>i(h=>{!u&&h===l||(e.includes("immediate")&&(h?a():r()),c(h),l=h,u=!1)}))});xe("for",Rt((t,{expression:e},{effect:n,cleanup:s})=>{let i=$1(e),r=Pe(t,i.items),o=Pe(t,t._x_keyExpression||"index");t._x_lookup=new Map,n(()=>R1(t,i,r,o),{priority:"structural"}),s(()=>{t._x_lookup.forEach(a=>ve(()=>{jn(a),a.remove()})),delete t._x_lookup,delete t._x_lastRenderedEl})}));function P1(t){return e=>{Object.entries(e).forEach(([n,s])=>{t[n]=s})}}function R1(t,e,n,s){n(i=>{V1(i)&&(i=Array.from({length:i},(l,u)=>u+1)),i==null&&(i=[]),i instanceof Set&&(i=Array.from(i)),i instanceof Map&&(i=Array.from(i));let r=t._x_lookup,o=new Map;t._x_lookup=o;let a=q1(i),c=Object.entries(i).map(([l,u])=>{a||(l=parseInt(l));let h=B1(e,u,l,i),d;return s(f=>{typeof f=="object"&&yt("x-for key cannot be an object, it must be a string or an integer",t),r.has(f)&&(o.set(f,r.get(f)),r.delete(f)),d=f},{scope:{index:l,...h}}),[d,h]});ve(()=>{r.forEach(h=>{jn(h),h.remove()});let l=new Set,u=t;c.forEach(([h,d])=>{if(o.has(h)){let m=o.get(h);m._x_refreshXForScope(d),u.nextElementSibling!==m&&(u.nextElementSibling&&m.replaceWith(u.nextElementSibling),u.after(m)),u=m,m._x_currentIfEl&&(m.nextElementSibling!==m._x_currentIfEl&&u.after(m._x_currentIfEl),u=m._x_currentIfEl);return}t.content.children.length>1&&yt("x-for templates require a single root element, additional elements will be ignored.",t);let f=document.importNode(t.content,!0).firstElementChild,p=ys(d);mi(f,p,t),f._x_refreshXForScope=P1(p),o.set(h,f),l.add(f),u.after(f),u=f}),l.forEach(h=>wt(h)),u!==t?t._x_lastRenderedEl=u:delete t._x_lastRenderedEl})})}function $1(t){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,n=/^\s*\(|\)\s*$/g,s=/([\s\S]*?)\b(?:in|of)\b([\s\S]*)/,i=t.match(s);if(!i)return;let r={};r.items=i[2].trim();let o=i[1].replace(n,"").trim(),a=o.match(e);return a?(r.item=o.replace(e,"").trim(),r.index=a[1].trim(),a[2]&&(r.collection=a[2].trim())):r.item=o,r}function B1(t,e,n,s){let i={};return/^\[.*\]$/.test(t.item)&&Array.isArray(e)?t.item.replace("[","").replace("]","").split(",").map(o=>o.trim()).forEach((o,a)=>{i[o]=e[a]}):/^\{.*\}$/.test(t.item)&&!Array.isArray(e)&&typeof e=="object"?t.item.replace("{","").replace("}","").split(",").map(o=>o.trim()).forEach(o=>{i[o]=e[o]}):i[t.item]=e,t.index&&(i[t.index]=n),t.collection&&(i[t.collection]=s),i}function V1(t){return typeof t!="object"&&!isNaN(t)}function q1(t){return typeof t=="object"&&!Array.isArray(t)}function Ad(){}Ad.inline=(t,{expression:e},{cleanup:n})=>{let s=Br(t);s&&(s._x_refs||(s._x_refs={}),s._x_refs[e]=t,n(()=>delete s._x_refs[e]))};xe("ref",Ad);xe("if",Rt((t,{expression:e},{effect:n,cleanup:s})=>{t.tagName.toLowerCase()!=="template"&&yt("x-if can only be used on a <template> tag",t);let i=Pe(t,e),r=()=>{if(t._x_currentIfEl)return t._x_currentIfEl;let a=t.content.cloneNode(!0).firstElementChild;return mi(a,{},t),ve(()=>{t.after(a),wt(a)}),t._x_currentIfEl=a,t._x_lastRenderedEl=a,t._x_undoIf=()=>{ve(()=>{jn(a),a.remove()}),delete t._x_currentIfEl,delete t._x_lastRenderedEl},a},o=()=>{t._x_undoIf&&(t._x_undoIf(),delete t._x_undoIf)};n(()=>i(a=>{a?r():o()}),{priority:"structural"}),s(()=>t._x_undoIf&&t._x_undoIf())}));xe("id",(t,{expression:e},{evaluate:n})=>{n(e).forEach(i=>x1(t,i))});gi((t,e)=>{t._x_ids&&(e._x_ids=t._x_ids)});Qa(Oh("@",Dh(En("on:"))));xe("on",Rt((t,{value:e,modifiers:n,expression:s},{cleanup:i})=>{let r=s?Pe(t,s):()=>{};t.tagName.toLowerCase()==="template"&&(t._x_forwardEvents||(t._x_forwardEvents=[]),t._x_forwardEvents.includes(e)||t._x_forwardEvents.push(e));let o=Jn(t,e,n,a=>{r(()=>{},{scope:{$event:a},params:[a]})});i(()=>o())}));qr("Collapse","collapse","collapse");qr("Intersect","intersect","intersect");qr("Focus","trap","focus");qr("Mask","mask","mask");function qr(t,e,n){xe(e,s=>yt(`You can't use [x-${e}] without first installing the "${t}" plugin here: https://alpinejs.dev/plugins/${n}`,s))}_s.setEvaluator(jm);_s.setRawEvaluator(Ym);_s.setReactivityEngine({reactive:uc,effect:(t,e={})=>{let n;return n=J0(t,{scheduler:()=>{n&&(e.scheduler?e.scheduler(n):n())}}),n},release:e1,raw:ie});var j1=_s,Td=j1;/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.41
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.41
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
*//*!
 * Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2026 Fonticons, Inc.
 */function ha(t,e){(e==null||e>t.length)&&(e=t.length);for(var n=0,s=Array(e);n<e;n++)s[n]=t[n];return s}function W1(t){if(Array.isArray(t))return t}function U1(t){if(Array.isArray(t))return ha(t)}function G1(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function H1(t,e){for(var n=0;n<e.length;n++){var s=e[n];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(t,kd(s.key),s)}}function Y1(t,e,n){return e&&H1(t.prototype,e),Object.defineProperty(t,"prototype",{writable:!1}),t}function er(t,e){var n=typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(!n){if(Array.isArray(t)||(n=hc(t))||e){n&&(t=n);var s=0,i=function(){};return{s:i,n:function(){return s>=t.length?{done:!0}:{done:!1,value:t[s++]}},e:function(c){throw c},f:i}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var r,o=!0,a=!1;return{s:function(){n=n.call(t)},n:function(){var c=n.next();return o=c.done,c},e:function(c){a=!0,r=c},f:function(){try{o||n.return==null||n.return()}finally{if(a)throw r}}}}function B(t,e,n){return(e=kd(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function X1(t){if(typeof Symbol<"u"&&t[Symbol.iterator]!=null||t["@@iterator"]!=null)return Array.from(t)}function K1(t,e){var n=t==null?null:typeof Symbol<"u"&&t[Symbol.iterator]||t["@@iterator"];if(n!=null){var s,i,r,o,a=[],c=!0,l=!1;try{if(r=(n=n.call(t)).next,e===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(s=r.call(n)).done)&&(a.push(s.value),a.length!==e);c=!0);}catch(u){l=!0,i=u}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return a}}function Z1(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Q1(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Rl(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(t);e&&(s=s.filter(function(i){return Object.getOwnPropertyDescriptor(t,i).enumerable})),n.push.apply(n,s)}return n}function F(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?Rl(Object(n),!0).forEach(function(s){B(t,s,n[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):Rl(Object(n)).forEach(function(s){Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(n,s))})}return t}function jr(t,e){return W1(t)||K1(t,e)||hc(t,e)||Z1()}function ut(t){return U1(t)||X1(t)||hc(t)||Q1()}function J1(t,e){if(typeof t!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var s=n.call(t,e);if(typeof s!="object")return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function kd(t){var e=J1(t,"string");return typeof e=="symbol"?e:e+""}function vr(t){"@babel/helpers - typeof";return vr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},vr(t)}function hc(t,e){if(t){if(typeof t=="string")return ha(t,e);var n={}.toString.call(t).slice(8,-1);return n==="Object"&&t.constructor&&(n=t.constructor.name),n==="Map"||n==="Set"?Array.from(t):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?ha(t,e):void 0}}var $l=function(){},dc={},Ed={},Md=null,Fd={mark:$l,measure:$l};try{typeof window<"u"&&(dc=window),typeof document<"u"&&(Ed=document),typeof MutationObserver<"u"&&(Md=MutationObserver),typeof performance<"u"&&(Fd=performance)}catch{}var e2=dc.navigator||{},Bl=e2.userAgent,Vl=Bl===void 0?"":Bl,Zt=dc,ue=Ed,ql=Md,$i=Fd;Zt.document;var $t=!!ue.documentElement&&!!ue.head&&typeof ue.addEventListener=="function"&&typeof ue.createElement=="function",Id=~Vl.indexOf("MSIE")||~Vl.indexOf("Trident/"),Bi,t2=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,n2=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,Ld={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"},slab:{"fa-regular":"regular",faslr:"regular"},"slab-press":{"fa-regular":"regular",faslpr:"regular"},"slab-duo":{"fa-regular":"regular",fasldr:"regular"},"slab-press-duo":{"fa-regular":"regular",faslpdr:"regular"},thumbprint:{"fa-light":"light",fatl:"light"},vellum:{"fa-solid":"solid",favs:"solid"},pixel:{"fa-regular":"regular",fapr:"regular"},mosaic:{"fa-solid":"solid",fams:"solid"},whiteboard:{"fa-semibold":"semibold",fawsb:"semibold"},notdog:{"fa-solid":"solid",fans:"solid"},"notdog-duo":{"fa-solid":"solid",fands:"solid"},etch:{"fa-solid":"solid",faes:"solid"},graphite:{"fa-thin":"thin",fagt:"thin"},jelly:{"fa-regular":"regular",fajr:"regular"},"jelly-fill":{"fa-regular":"regular",fajfr:"regular"},"jelly-duo":{"fa-regular":"regular",fajdr:"regular"},chisel:{"fa-regular":"regular",facr:"regular"},utility:{"fa-semibold":"semibold",fausb:"semibold"},"utility-duo":{"fa-semibold":"semibold",faudsb:"semibold"},"utility-fill":{"fa-semibold":"semibold",faufsb:"semibold"}},s2={GROUP:"duotone-group",PRIMARY:"primary",SECONDARY:"secondary"},Od=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],Ie="classic",bi="duotone",Dd="sharp",Nd="sharp-duotone",zd="chisel",Pd="etch",Rd="graphite",$d="jelly",Bd="jelly-duo",Vd="jelly-fill",qd="mosaic",jd="notdog",Wd="notdog-duo",Ud="pixel",Gd="slab",Hd="slab-duo",Yd="slab-press",Xd="slab-press-duo",Kd="thumbprint",Zd="utility",Qd="utility-duo",Jd="utility-fill",ef="vellum",tf="whiteboard",i2="Classic",r2="Duotone",o2="Sharp",a2="Sharp Duotone",c2="Chisel",l2="Etch",u2="Graphite",h2="Jelly",d2="Jelly Duo",f2="Jelly Fill",p2="Mosaic",m2="Notdog",g2="Notdog Duo",v2="Pixel",b2="Slab",y2="Slab Duo",w2="Slab Press",_2="Slab Press Duo",C2="Thumbprint",x2="Utility",S2="Utility Duo",A2="Utility Fill",T2="Vellum",k2="Whiteboard",nf=[Ie,bi,Dd,Nd,zd,Pd,Rd,$d,Bd,Vd,qd,jd,Wd,Ud,Gd,Hd,Yd,Xd,Kd,Zd,Qd,Jd,ef,tf];Bi={},B(B(B(B(B(B(B(B(B(B(Bi,Ie,i2),bi,r2),Dd,o2),Nd,a2),zd,c2),Pd,l2),Rd,u2),$d,h2),Bd,d2),Vd,f2),B(B(B(B(B(B(B(B(B(B(Bi,qd,p2),jd,m2),Wd,g2),Ud,v2),Gd,b2),Hd,y2),Yd,w2),Xd,_2),Kd,C2),Zd,x2),B(B(B(B(Bi,Qd,S2),Jd,A2),ef,T2),tf,k2);var E2={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"},slab:{400:"faslr"},"slab-press":{400:"faslpr"},"slab-duo":{400:"fasldr"},"slab-press-duo":{400:"faslpdr"},vellum:{900:"favs"},mosaic:{900:"fams"},pixel:{400:"fapr"},whiteboard:{600:"fawsb"},thumbprint:{300:"fatl"},notdog:{900:"fans"},"notdog-duo":{900:"fands"},etch:{900:"faes"},graphite:{100:"fagt"},chisel:{400:"facr"},jelly:{400:"fajr"},"jelly-fill":{400:"fajfr"},"jelly-duo":{400:"fajdr"},utility:{600:"fausb"},"utility-duo":{600:"faudsb"},"utility-fill":{600:"faufsb"}},M2={"Font Awesome 7 Free":{900:"fas",400:"far"},"Font Awesome 7 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 7 Brands":{400:"fab",normal:"fab"},"Font Awesome 7 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 7 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 7 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"},"Font Awesome 7 Jelly":{400:"fajr",normal:"fajr"},"Font Awesome 7 Jelly Fill":{400:"fajfr",normal:"fajfr"},"Font Awesome 7 Jelly Duo":{400:"fajdr",normal:"fajdr"},"Font Awesome 7 Slab":{400:"faslr",normal:"faslr"},"Font Awesome 7 Slab Press":{400:"faslpr",normal:"faslpr"},"Font Awesome 7 Slab Duo":{400:"fasldr",normal:"fasldr"},"Font Awesome 7 Slab Press Duo":{400:"faslpdr",normal:"faslpdr"},"Font Awesome 7 Pixel":{400:"fapr",normal:"fapr"},"Font Awesome 7 Mosaic":{900:"fams",normal:"fams"},"Font Awesome 7 Vellum":{900:"favs",normal:"favs"},"Font Awesome 7 Thumbprint":{300:"fatl",normal:"fatl"},"Font Awesome 7 Notdog":{900:"fans",normal:"fans"},"Font Awesome 7 Notdog Duo":{900:"fands",normal:"fands"},"Font Awesome 7 Etch":{900:"faes",normal:"faes"},"Font Awesome 7 Graphite":{100:"fagt",normal:"fagt"},"Font Awesome 7 Chisel":{400:"facr",normal:"facr"},"Font Awesome 7 Whiteboard":{600:"fawsb",normal:"fawsb"},"Font Awesome 7 Utility":{600:"fausb",normal:"fausb"},"Font Awesome 7 Utility Duo":{600:"faudsb",normal:"faudsb"},"Font Awesome 7 Utility Fill":{600:"faufsb",normal:"faufsb"}},F2=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["chisel",{defaultShortPrefixId:"facr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["etch",{defaultShortPrefixId:"faes",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["graphite",{defaultShortPrefixId:"fagt",defaultStyleId:"thin",styleIds:["thin"],futureStyleIds:[],defaultFontWeight:100}],["jelly",{defaultShortPrefixId:"fajr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-duo",{defaultShortPrefixId:"fajdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-fill",{defaultShortPrefixId:"fajfr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["mosaic",{defaultShortPrefixId:"fams",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog",{defaultShortPrefixId:"fans",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog-duo",{defaultShortPrefixId:"fands",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["pixel",{defaultShortPrefixId:"fapr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab",{defaultShortPrefixId:"faslr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-duo",{defaultShortPrefixId:"fasldr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press",{defaultShortPrefixId:"faslpr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press-duo",{defaultShortPrefixId:"faslpdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["thumbprint",{defaultShortPrefixId:"fatl",defaultStyleId:"light",styleIds:["light"],futureStyleIds:[],defaultFontWeight:300}],["utility",{defaultShortPrefixId:"fausb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-duo",{defaultShortPrefixId:"faudsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-fill",{defaultShortPrefixId:"faufsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["vellum",{defaultShortPrefixId:"favs",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["whiteboard",{defaultShortPrefixId:"fawsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}]]),I2={chisel:{regular:"facr"},classic:{brands:"fab",light:"fal",regular:"far",solid:"fas",thin:"fat"},duotone:{light:"fadl",regular:"fadr",solid:"fad",thin:"fadt"},etch:{solid:"faes"},graphite:{thin:"fagt"},jelly:{regular:"fajr"},"jelly-duo":{regular:"fajdr"},"jelly-fill":{regular:"fajfr"},mosaic:{solid:"fams"},notdog:{solid:"fans"},"notdog-duo":{solid:"fands"},pixel:{regular:"fapr"},sharp:{light:"fasl",regular:"fasr",solid:"fass",thin:"fast"},"sharp-duotone":{light:"fasdl",regular:"fasdr",solid:"fasds",thin:"fasdt"},slab:{regular:"faslr"},"slab-duo":{regular:"fasldr"},"slab-press":{regular:"faslpr"},"slab-press-duo":{regular:"faslpdr"},thumbprint:{light:"fatl"},utility:{semibold:"fausb"},"utility-duo":{semibold:"faudsb"},"utility-fill":{semibold:"faufsb"},vellum:{solid:"favs"},whiteboard:{semibold:"fawsb"}},sf=["fak","fa-kit","fakd","fa-kit-duotone"],jl={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},L2=["kit"],O2="kit",D2="kit-duotone",N2="Kit",z2="Kit Duotone";B(B({},O2,N2),D2,z2);var P2={kit:{"fa-kit":"fak"}},R2={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},$2={kit:{fak:"fa-kit"}},Wl={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},Vi,qi={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},B2=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],V2="classic",q2="duotone",j2="sharp",W2="sharp-duotone",U2="chisel",G2="etch",H2="graphite",Y2="jelly",X2="jelly-duo",K2="jelly-fill",Z2="mosaic",Q2="notdog",J2="notdog-duo",eg="pixel",tg="slab",ng="slab-duo",sg="slab-press",ig="slab-press-duo",rg="thumbprint",og="utility",ag="utility-duo",cg="utility-fill",lg="vellum",ug="whiteboard",hg="Classic",dg="Duotone",fg="Sharp",pg="Sharp Duotone",mg="Chisel",gg="Etch",vg="Graphite",bg="Jelly",yg="Jelly Duo",wg="Jelly Fill",_g="Mosaic",Cg="Notdog",xg="Notdog Duo",Sg="Pixel",Ag="Slab",Tg="Slab Duo",kg="Slab Press",Eg="Slab Press Duo",Mg="Thumbprint",Fg="Utility",Ig="Utility Duo",Lg="Utility Fill",Og="Vellum",Dg="Whiteboard";Vi={},B(B(B(B(B(B(B(B(B(B(Vi,V2,hg),q2,dg),j2,fg),W2,pg),U2,mg),G2,gg),H2,vg),Y2,bg),X2,yg),K2,wg),B(B(B(B(B(B(B(B(B(B(Vi,Z2,_g),Q2,Cg),J2,xg),eg,Sg),tg,Ag),ng,Tg),sg,kg),ig,Eg),rg,Mg),og,Fg),B(B(B(B(Vi,ag,Ig),cg,Lg),lg,Og),ug,Dg);var Ng="kit",zg="kit-duotone",Pg="Kit",Rg="Kit Duotone";B(B({},Ng,Pg),zg,Rg);var $g={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"},slab:{"fa-regular":"faslr"},"slab-press":{"fa-regular":"faslpr"},"slab-duo":{"fa-regular":"fasldr"},"slab-press-duo":{"fa-regular":"faslpdr"},pixel:{"fa-regular":"fapr"},mosaic:{"fa-solid":"fams"},vellum:{"fa-solid":"favs"},whiteboard:{"fa-semibold":"fawsb"},thumbprint:{"fa-light":"fatl"},notdog:{"fa-solid":"fans"},"notdog-duo":{"fa-solid":"fands"},etch:{"fa-solid":"faes"},graphite:{"fa-thin":"fagt"},jelly:{"fa-regular":"fajr"},"jelly-fill":{"fa-regular":"fajfr"},"jelly-duo":{"fa-regular":"fajdr"},chisel:{"fa-regular":"facr"},utility:{"fa-semibold":"fausb"},"utility-duo":{"fa-semibold":"faudsb"},"utility-fill":{"fa-semibold":"faufsb"}},Bg={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"],slab:["faslr"],"slab-press":["faslpr"],"slab-duo":["fasldr"],"slab-press-duo":["faslpdr"],pixel:["fapr"],mosaic:["fams"],vellum:["favs"],whiteboard:["fawsb"],thumbprint:["fatl"],notdog:["fans"],"notdog-duo":["fands"],etch:["faes"],graphite:["fagt"],jelly:["fajr"],"jelly-fill":["fajfr"],"jelly-duo":["fajdr"],chisel:["facr"],utility:["fausb"],"utility-duo":["faudsb"],"utility-fill":["faufsb"]},da={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"},slab:{faslr:"fa-regular"},"slab-press":{faslpr:"fa-regular"},"slab-duo":{fasldr:"fa-regular"},"slab-press-duo":{faslpdr:"fa-regular"},pixel:{fapr:"fa-regular"},mosaic:{fams:"fa-solid"},vellum:{favs:"fa-solid"},whiteboard:{fawsb:"fa-semibold"},thumbprint:{fatl:"fa-light"},notdog:{fans:"fa-solid"},"notdog-duo":{fands:"fa-solid"},etch:{faes:"fa-solid"},graphite:{fagt:"fa-thin"},jelly:{fajr:"fa-regular"},"jelly-fill":{fajfr:"fa-regular"},"jelly-duo":{fajdr:"fa-regular"},chisel:{facr:"fa-regular"},utility:{fausb:"fa-semibold"},"utility-duo":{faudsb:"fa-semibold"},"utility-fill":{faufsb:"fa-semibold"}},Vg=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands","fa-semibold"],rf=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt","faslr","faslpr","fasldr","faslpdr","fapr","fams","favs","fawsb","fatl","fans","fands","faes","fagt","fajr","fajfr","fajdr","facr","fausb","faudsb","faufsb"].concat(B2,Vg),qg=["solid","regular","light","thin","duotone","brands","semibold"],of=[1,2,3,4,5,6,7,8,9,10],jg=of.concat([11,12,13,14,15,16,17,18,19,20]),Wg=["aw","fw","pull-left","pull-right"],Ug=[].concat(ut(Object.keys(Bg)),qg,Wg,["2xs","xs","sm","lg","xl","2xl","beat","beat-fade","border","bounce","buzz","canvas-square","canvas-roomy","fade","flip-360","flip-both","flip-horizontal","flip-vertical","flip","float","inverse","jello","layers","layers-bottom-left","layers-bottom-right","layers-counter","layers-text","layers-top-left","layers-top-right","li","pull-end","pull-start","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","spin-snap","spin-snap-4","spin-snap-8","stack-1x","stack-2x","stack","swing","ul","wag","width-auto","width-fixed",qi.GROUP,qi.SWAP_OPACITY,qi.PRIMARY,qi.SECONDARY]).concat(of.map(function(t){return"".concat(t,"x")})).concat(jg.map(function(t){return"w-".concat(t)})),Gg={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},Nt="___FONT_AWESOME___",fa=16,af="fa",cf="svg-inline--fa",Dn="data-fa-i2svg",pa="data-fa-pseudo-element",Hg="data-fa-pseudo-element-pending",fc="data-prefix",pc="data-icon",Ul="fontawesome-i2svg",Yg="async",Xg=["HTML","HEAD","STYLE","SCRIPT"],lf=["::before","::after",":before",":after"],uf=(function(){try{return!0}catch{return!1}})();function yi(t){return new Proxy(t,{get:function(n,s){return s in n?n[s]:n[Ie]}})}var hf=F({},Ld);hf[Ie]=F(F(F(F({},{"fa-duotone":"duotone"}),Ld[Ie]),jl.kit),jl["kit-duotone"]);var Kg=yi(hf),ma=F({},I2);ma[Ie]=F(F(F(F({},{duotone:"fad"}),ma[Ie]),Wl.kit),Wl["kit-duotone"]);var Gl=yi(ma),ga=F({},da);ga[Ie]=F(F({},ga[Ie]),$2.kit);var mc=yi(ga),va=F({},$g);va[Ie]=F(F({},va[Ie]),P2.kit);yi(va);var Zg=t2,df="fa-layers-text",Qg=n2,Jg=F({},E2);yi(Jg);var e3=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],To=s2,t3=[].concat(ut(L2),ut(Ug)),Us=Zt.FontAwesomeConfig||{};function n3(t){var e=ue.querySelector("script["+t+"]");if(e)return e.getAttribute(t)}function s3(t){return t===""?!0:t==="false"?!1:t==="true"?!0:t}if(ue&&typeof ue.querySelector=="function"){var i3=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-search-pseudo-elements","searchPseudoElements"],["data-search-pseudo-elements-warnings","searchPseudoElementsWarnings"],["data-search-pseudo-elements-full-scan","searchPseudoElementsFullScan"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];i3.forEach(function(t){var e=jr(t,2),n=e[0],s=e[1],i=s3(n3(n));i!=null&&(Us[s]=i)})}var ff={styleDefault:"solid",familyDefault:Ie,cssPrefix:af,replacementClass:cf,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};Us.familyPrefix&&(Us.cssPrefix=Us.familyPrefix);var hs=F(F({},ff),Us);hs.autoReplaceSvg||(hs.observeMutations=!1);var R={};Object.keys(ff).forEach(function(t){Object.defineProperty(R,t,{enumerable:!0,set:function(n){hs[t]=n,Gs.forEach(function(s){return s(R)})},get:function(){return hs[t]}})});Object.defineProperty(R,"familyPrefix",{enumerable:!0,set:function(e){hs.cssPrefix=e,Gs.forEach(function(n){return n(R)})},get:function(){return hs.cssPrefix}});Zt.FontAwesomeConfig=R;var Gs=[];function r3(t){return Gs.push(t),function(){Gs.splice(Gs.indexOf(t),1)}}var Zn=fa,bt={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function o3(t){if(!(!t||!$t)){var e=ue.createElement("style");e.setAttribute("type","text/css"),e.innerHTML=t;for(var n=ue.head.childNodes,s=null,i=n.length-1;i>-1;i--){var r=n[i],o=(r.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(s=r)}return ue.head.insertBefore(e,s),t}}var a3="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Hl(){for(var t=12,e="";t-- >0;)e+=a3[Math.random()*62|0];return e}function Cs(t){for(var e=[],n=(t||[]).length>>>0;n--;)e[n]=t[n];return e}function gc(t){return t.classList?Cs(t.classList):(t.getAttribute("class")||"").split(" ").filter(function(e){return e})}function pf(t){return"".concat(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function c3(t){return Object.keys(t||{}).reduce(function(e,n){return e+"".concat(n,'="').concat(pf(t[n]),'" ')},"").trim()}function Wr(t){return Object.keys(t||{}).reduce(function(e,n){return e+"".concat(n,": ").concat(t[n].trim(),";")},"")}function vc(t){return t.size!==bt.size||t.x!==bt.x||t.y!==bt.y||t.rotate!==bt.rotate||t.flipX||t.flipY}function l3(t){var e=t.transform,n=t.containerWidth,s=t.iconWidth,i={transform:"translate(".concat(n/2," 256)")},r="translate(".concat(e.x*32,", ").concat(e.y*32,") "),o="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),a="rotate(".concat(e.rotate," 0 0)"),c={transform:"".concat(r," ").concat(o," ").concat(a)},l={transform:"translate(".concat(s/2*-1," -256)")};return{outer:i,inner:c,path:l}}function u3(t){var e=t.transform,n=t.width,s=n===void 0?fa:n,i=t.height,r=i===void 0?fa:i,o="";return Id?o+="translate(".concat(e.x/Zn-s/2,"em, ").concat(e.y/Zn-r/2,"em) "):o+="translate(calc(-50% + ".concat(e.x/Zn,"em), calc(-50% + ").concat(e.y/Zn,"em)) "),o+="scale(".concat(e.size/Zn*(e.flipX?-1:1),", ").concat(e.size/Zn*(e.flipY?-1:1),") "),o+="rotate(".concat(e.rotate,"deg) "),o}var h3=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function mf(){var t=af,e=cf,n=R.cssPrefix,s=R.replacementClass,i=h3;if(n!==t||s!==e){var r=new RegExp("\\.".concat(t,"\\-"),"g"),o=new RegExp("\\--".concat(t,"\\-"),"g"),a=new RegExp("\\.".concat(e),"g");i=i.replace(r,".".concat(n,"-")).replace(o,"--".concat(n,"-")).replace(a,".".concat(s))}return i}var Yl=!1;function ko(){R.autoAddCss&&!Yl&&(o3(mf()),Yl=!0)}var d3={mixout:function(){return{dom:{css:mf,insertCss:ko}}},hooks:function(){return{beforeDOMElementCreation:function(){ko()},beforeI2svg:function(){ko()}}}},zt=Zt||{};zt[Nt]||(zt[Nt]={});zt[Nt].styles||(zt[Nt].styles={});zt[Nt].hooks||(zt[Nt].hooks={});zt[Nt].shims||(zt[Nt].shims=[]);var ot=zt[Nt],gf=[],vf=function(){ue.removeEventListener("DOMContentLoaded",vf),br=1,gf.map(function(e){return e()})},br=!1;$t&&(br=(ue.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(ue.readyState),br||ue.addEventListener("DOMContentLoaded",vf));function f3(t){$t&&(br?setTimeout(t,0):gf.push(t))}function wi(t){var e=t.tag,n=t.attributes,s=n===void 0?{}:n,i=t.children,r=i===void 0?[]:i;return typeof t=="string"?pf(t):"<".concat(e," ").concat(c3(s),">").concat(r.map(wi).join(""),"</").concat(e,">")}function Xl(t,e,n){if(t&&t[e]&&t[e][n])return{prefix:e,iconName:n,icon:t[e][n]}}var Eo=function(e,n,s,i){var r=Object.keys(e),o=r.length,a=n,c,l,u;for(s===void 0?(c=1,u=e[r[0]]):(c=0,u=s);c<o;c++)l=r[c],u=a(u,e[l],l,e);return u};function bf(t){return ut(t).length!==1?null:t.codePointAt(0).toString(16)}function Kl(t){return Object.keys(t).reduce(function(e,n){var s=t[n],i=!!s.icon;return i?e[s.iconName]=s.icon:e[n]=s,e},{})}function ba(t,e){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},s=n.skipHooks,i=s===void 0?!1:s,r=Kl(e);typeof ot.hooks.addPack=="function"&&!i?ot.hooks.addPack(t,Kl(e)):ot.styles[t]=F(F({},ot.styles[t]||{}),r),t==="fas"&&ba("fa",e)}var ri=ot.styles,p3=ot.shims,yf=Object.keys(mc),m3=yf.reduce(function(t,e){return t[e]=Object.keys(mc[e]),t},{}),bc=null,wf={},_f={},Cf={},xf={},Sf={};function g3(t){return~t3.indexOf(t)}function v3(t,e){var n=e.split("-"),s=n[0],i=n.slice(1).join("-");return s===t&&i!==""&&!g3(i)?i:null}var Af=function(){var e=function(r){return Eo(ri,function(o,a,c){return o[c]=Eo(a,r,{}),o},{})};wf=e(function(i,r,o){if(r[3]&&(i[r[3]]=o),r[2]){var a=r[2].filter(function(c){return typeof c=="number"});a.forEach(function(c){i[c.toString(16)]=o})}return i}),_f=e(function(i,r,o){if(i[o]=o,r[2]){var a=r[2].filter(function(c){return typeof c=="string"});a.forEach(function(c){i[c]=o})}return i}),Sf=e(function(i,r,o){var a=r[2];return i[o]=o,a.forEach(function(c){i[c]=o}),i});var n="far"in ri||R.autoFetchSvg,s=Eo(p3,function(i,r){var o=r[0],a=r[1],c=r[2];return a==="far"&&!n&&(a="fas"),typeof o=="string"&&(i.names[o]={prefix:a,iconName:c}),typeof o=="number"&&(i.unicodes[o.toString(16)]={prefix:a,iconName:c}),i},{names:{},unicodes:{}});Cf=s.names,xf=s.unicodes,bc=Ur(R.styleDefault,{family:R.familyDefault})};r3(function(t){bc=Ur(t.styleDefault,{family:R.familyDefault})});Af();function yc(t,e){return(wf[t]||{})[e]}function b3(t,e){return(_f[t]||{})[e]}function gn(t,e){return(Sf[t]||{})[e]}function Tf(t){return Cf[t]||{prefix:null,iconName:null}}function y3(t){var e=xf[t],n=yc("fas",t);return e||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function Qt(){return bc}var kf=function(){return{prefix:null,iconName:null,rest:[]}};function w3(t){var e=Ie,n=yf.reduce(function(s,i){return s[i]="".concat(R.cssPrefix,"-").concat(i),s},{});return nf.forEach(function(s){(t.includes(n[s])||t.some(function(i){return m3[s].includes(i)}))&&(e=s)}),e}function Ur(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=e.family,s=n===void 0?Ie:n,i=Kg[s][t];if(s===bi&&!t)return"fad";var r=Gl[s][t]||Gl[s][i],o=t in ot.styles?t:null,a=r||o||null;return a}function _3(t){var e=[],n=null;return t.forEach(function(s){var i=v3(R.cssPrefix,s);i?n=i:s&&e.push(s)}),{iconName:n,rest:e}}function Zl(t){return t.sort().filter(function(e,n,s){return s.indexOf(e)===n})}var Ql=rf.concat(sf);function Gr(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=e.skipLookups,s=n===void 0?!1:n,i=null,r=Zl(t.filter(function(f){return Ql.includes(f)})),o=Zl(t.filter(function(f){return!Ql.includes(f)})),a=r.filter(function(f){return i=f,!Od.includes(f)}),c=jr(a,1),l=c[0],u=l===void 0?null:l,h=w3(r),d=F(F({},_3(o)),{},{prefix:Ur(u,{family:h})});return F(F(F({},d),A3({values:t,family:h,styles:ri,config:R,canonical:d,givenPrefix:i})),C3(s,i,d))}function C3(t,e,n){var s=n.prefix,i=n.iconName;if(t||!s||!i)return{prefix:s,iconName:i};var r=e==="fa"?Tf(i):{},o=gn(s,i);return i=r.iconName||o||i,s=r.prefix||s,s==="far"&&!ri.far&&ri.fas&&!R.autoFetchSvg&&(s="fas"),{prefix:s,iconName:i}}var x3=nf.filter(function(t){return t!==Ie||t!==bi}),S3=Object.keys(da).filter(function(t){return t!==Ie}).map(function(t){return Object.keys(da[t])}).flat();function A3(t){var e=t.values,n=t.family,s=t.canonical,i=t.givenPrefix,r=i===void 0?"":i,o=t.styles,a=o===void 0?{}:o,c=t.config,l=c===void 0?{}:c,u=n===bi,h=e.includes("fa-duotone")||e.includes("fad"),d=l.familyDefault==="duotone",f=s.prefix==="fad"||s.prefix==="fa-duotone";if(!u&&(h||d||f)&&(s.prefix="fad"),(e.includes("fa-brands")||e.includes("fab"))&&(s.prefix="fab"),!s.prefix&&x3.includes(n)){var p=Object.keys(a).find(function(g){return S3.includes(g)});if(p||l.autoFetchSvg){var m=F2.get(n).defaultShortPrefixId;s.prefix=m,s.iconName=gn(s.prefix,s.iconName)||s.iconName}}return(s.prefix==="fa"||r==="fa")&&(s.prefix=Qt()||"fas"),s}var T3=(function(){function t(){G1(this,t),this.definitions={}}return Y1(t,[{key:"add",value:function(){for(var n=this,s=arguments.length,i=new Array(s),r=0;r<s;r++)i[r]=arguments[r];var o=i.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(a){n.definitions[a]=F(F({},n.definitions[a]||{}),o[a]),ba(a,o[a]);var c=mc[Ie][a];c&&ba(c,o[a]),Af()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(n,s){var i=s.prefix&&s.iconName&&s.icon?{0:s}:s;return Object.keys(i).map(function(r){var o=i[r],a=o.prefix,c=o.iconName,l=o.icon,u=l[2];n[a]||(n[a]={}),u.length>0&&u.forEach(function(h){typeof h=="string"&&(n[a][h]=l)}),n[a][c]=l}),n}}])})(),Jl=[],ns={},cs={},k3=Object.keys(cs);function E3(t,e){var n=e.mixoutsTo;return Jl=t,ns={},Object.keys(cs).forEach(function(s){k3.indexOf(s)===-1&&delete cs[s]}),Jl.forEach(function(s){var i=s.mixout?s.mixout():{};if(Object.keys(i).forEach(function(o){typeof i[o]=="function"&&(n[o]=i[o]),vr(i[o])==="object"&&Object.keys(i[o]).forEach(function(a){n[o]||(n[o]={}),n[o][a]=i[o][a]})}),s.hooks){var r=s.hooks();Object.keys(r).forEach(function(o){ns[o]||(ns[o]=[]),ns[o].push(r[o])})}s.provides&&s.provides(cs)}),n}function ya(t,e){for(var n=arguments.length,s=new Array(n>2?n-2:0),i=2;i<n;i++)s[i-2]=arguments[i];var r=ns[t]||[];return r.forEach(function(o){e=o.apply(null,[e].concat(s))}),e}function Nn(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),s=1;s<e;s++)n[s-1]=arguments[s];var i=ns[t]||[];i.forEach(function(r){r.apply(null,n)})}function Jt(){var t=arguments[0],e=Array.prototype.slice.call(arguments,1);return cs[t]?cs[t].apply(null,e):void 0}function wa(t){t.prefix==="fa"&&(t.prefix="fas");var e=t.iconName,n=t.prefix||Qt();if(e)return e=gn(n,e)||e,Xl(Ef.definitions,n,e)||Xl(ot.styles,n,e)}var Ef=new T3,M3=function(){R.autoReplaceSvg=!1,R.observeMutations=!1,Nn("noAuto")},F3={i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return $t?(Nn("beforeI2svg",e),Jt("pseudoElements2svg",e),Jt("i2svg",e)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.autoReplaceSvgRoot;R.autoReplaceSvg===!1&&(R.autoReplaceSvg=!0),R.observeMutations=!0,f3(function(){L3({autoReplaceSvgRoot:n}),Nn("watch",e)})}},I3={icon:function(e){if(e===null)return null;if(vr(e)==="object"&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:gn(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var n=e[1].indexOf("fa-")===0?e[1].slice(3):e[1],s=Ur(e[0]);return{prefix:s,iconName:gn(s,n)||n}}if(typeof e=="string"&&(e.indexOf("".concat(R.cssPrefix,"-"))>-1||e.match(Zg))){var i=Gr(e.split(" "),{skipLookups:!0});return{prefix:i.prefix||Qt(),iconName:gn(i.prefix,i.iconName)||i.iconName}}if(typeof e=="string"){var r=Qt();return{prefix:r,iconName:gn(r,e)||e}}}},Xe={noAuto:M3,config:R,dom:F3,parse:I3,library:Ef,findIconDefinition:wa,toHtml:wi},L3=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=e.autoReplaceSvgRoot,s=n===void 0?ue:n;(Object.keys(ot.styles).length>0||R.autoFetchSvg)&&$t&&R.autoReplaceSvg&&Xe.dom.i2svg({node:s})};function Hr(t,e){return Object.defineProperty(t,"abstract",{get:e}),Object.defineProperty(t,"html",{get:function(){return t.abstract.map(function(s){return wi(s)})}}),Object.defineProperty(t,"node",{get:function(){if($t){var s=ue.createElement("div");return s.innerHTML=t.html,s.children}}}),t}function O3(t){var e=t.children,n=t.main,s=t.mask,i=t.attributes,r=t.styles,o=t.transform;if(vc(o)&&n.found&&!s.found){var a=n.width,c=n.height,l={x:a/c/2,y:.5};i.style=Wr(F(F({},r),{},{"transform-origin":"".concat(l.x+o.x/16,"em ").concat(l.y+o.y/16,"em")}))}return[{tag:"svg",attributes:i,children:e}]}function D3(t){var e=t.prefix,n=t.iconName,s=t.children,i=t.attributes,r=t.symbol,o=r===!0?"".concat(e,"-").concat(R.cssPrefix,"-").concat(n):r;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:F(F({},i),{},{id:o}),children:s}]}]}function N3(t){var e=["aria-label","aria-labelledby","title","role"];return e.some(function(n){return n in t})}function wc(t){var e=t.icons,n=e.main,s=e.mask,i=t.prefix,r=t.iconName,o=t.transform,a=t.symbol,c=t.maskId,l=t.extra,u=t.watchable,h=u===void 0?!1:u,d=s.found?s:n,f=d.width,p=d.height,m=[R.replacementClass,r?"".concat(R.cssPrefix,"-").concat(r):""].filter(function(b){return l.classes.indexOf(b)===-1}).filter(function(b){return b!==""||!!b}).concat(l.classes).join(" "),g={children:[],attributes:F(F({},l.attributes),{},{"data-prefix":i,"data-icon":r,class:m,role:l.attributes.role||"img",viewBox:"0 0 ".concat(f," ").concat(p)})};!N3(l.attributes)&&!l.attributes["aria-hidden"]&&(g.attributes["aria-hidden"]="true"),h&&(g.attributes[Dn]="");var v=F(F({},g),{},{prefix:i,iconName:r,main:n,mask:s,maskId:c,transform:o,symbol:a,styles:F({},l.styles)}),_=s.found&&n.found?Jt("generateAbstractMask",v)||{children:[],attributes:{}}:Jt("generateAbstractIcon",v)||{children:[],attributes:{}},C=_.children,S=_.attributes;return v.children=C,v.attributes=S,a?D3(v):O3(v)}function eu(t){var e=t.content,n=t.width,s=t.height,i=t.transform,r=t.extra,o=t.watchable,a=o===void 0?!1:o,c=F(F({},r.attributes),{},{class:r.classes.join(" ")});a&&(c[Dn]="");var l=F({},r.styles);vc(i)&&(l.transform=u3({transform:i,width:n,height:s}),l["-webkit-transform"]=l.transform);var u=Wr(l);u.length>0&&(c.style=u);var h=[];return h.push({tag:"span",attributes:c,children:[e]}),h}function z3(t){var e=t.content,n=t.extra,s=F(F({},n.attributes),{},{class:n.classes.join(" ")}),i=Wr(n.styles);i.length>0&&(s.style=i);var r=[];return r.push({tag:"span",attributes:s,children:[e]}),r}var Mo=ot.styles;function _a(t){var e=t[0],n=t[1],s=t.slice(4),i=jr(s,1),r=i[0],o=null;return Array.isArray(r)?o={tag:"g",attributes:{class:"".concat(R.cssPrefix,"-").concat(To.GROUP)},children:[{tag:"path",attributes:{class:"".concat(R.cssPrefix,"-").concat(To.SECONDARY),fill:"currentColor",d:r[0]}},{tag:"path",attributes:{class:"".concat(R.cssPrefix,"-").concat(To.PRIMARY),fill:"currentColor",d:r[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:r}},{found:!0,width:e,height:n,icon:o}}var P3={found:!1,width:512,height:512};function R3(t,e){!uf&&!R.showMissingIcons&&t&&console.error('Icon with name "'.concat(t,'" and prefix "').concat(e,'" is missing.'))}function Ca(t,e){var n=e;return e==="fa"&&R.styleDefault!==null&&(e=Qt()),new Promise(function(s,i){if(n==="fa"){var r=Tf(t)||{};t=r.iconName||t,e=r.prefix||e}if(t&&e&&Mo[e]&&Mo[e][t]){var o=Mo[e][t];return s(_a(o))}R3(t,e),s(F(F({},P3),{},{icon:R.showMissingIcons&&t?Jt("missingIconAbstract")||{}:{}}))})}var tu=function(){},xa=R.measurePerformance&&$i&&$i.mark&&$i.measure?$i:{mark:tu,measure:tu},Ps='FA "7.3.1"',$3=function(e){return xa.mark("".concat(Ps," ").concat(e," begins")),function(){return Mf(e)}},Mf=function(e){xa.mark("".concat(Ps," ").concat(e," ends")),xa.measure("".concat(Ps," ").concat(e),"".concat(Ps," ").concat(e," begins"),"".concat(Ps," ").concat(e," ends"))},_c={begin:$3,end:Mf},tr=function(){};function nu(t){var e=t.getAttribute?t.getAttribute(Dn):null;return typeof e=="string"}function B3(t){var e=t.getAttribute?t.getAttribute(fc):null,n=t.getAttribute?t.getAttribute(pc):null;return e&&n}function V3(t){return t&&t.classList&&t.classList.contains&&t.classList.contains(R.replacementClass)}function q3(){if(R.autoReplaceSvg===!0)return nr.replace;var t=nr[R.autoReplaceSvg];return t||nr.replace}function j3(t){return ue.createElementNS("http://www.w3.org/2000/svg",t)}function W3(t){return ue.createElement(t)}function Ff(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=e.ceFn,s=n===void 0?t.tag==="svg"?j3:W3:n;if(typeof t=="string")return ue.createTextNode(t);var i=s(t.tag);Object.keys(t.attributes||[]).forEach(function(o){i.setAttribute(o,t.attributes[o])});var r=t.children||[];return r.forEach(function(o){i.appendChild(Ff(o,{ceFn:s}))}),i}function U3(t){var e=" ".concat(t.outerHTML," ");return e="".concat(e,"Font Awesome fontawesome.com "),e}var nr={replace:function(e){var n=e[0];if(n.parentNode)if(e[1].forEach(function(i){n.parentNode.insertBefore(Ff(i),n)}),n.getAttribute(Dn)===null&&R.keepOriginalSource){var s=ue.createComment(U3(n));n.parentNode.replaceChild(s,n)}else n.remove()},nest:function(e){var n=e[0],s=e[1];if(~gc(n).indexOf(R.replacementClass))return nr.replace(e);var i=new RegExp("".concat(R.cssPrefix,"-.*"));if(delete s[0].attributes.id,s[0].attributes.class){var r=s[0].attributes.class.split(" ").reduce(function(a,c){return c===R.replacementClass||c.match(i)?a.toSvg.push(c):a.toNode.push(c),a},{toNode:[],toSvg:[]});s[0].attributes.class=r.toSvg.join(" "),r.toNode.length===0?n.removeAttribute("class"):n.setAttribute("class",r.toNode.join(" "))}var o=s.map(function(a){return wi(a)}).join(`
`);n.setAttribute(Dn,""),n.innerHTML=o}};function su(t){t()}function If(t,e){var n=typeof e=="function"?e:tr;if(t.length===0)n();else{var s=su;R.mutateApproach===Yg&&(s=Zt.requestAnimationFrame||su),s(function(){var i=q3(),r=_c.begin("mutate");t.map(i),r(),n()})}}var Cc=!1;function Lf(){Cc=!0}function Sa(){Cc=!1}var yr=null;function iu(t){if(ql&&R.observeMutations){var e=t.treeCallback,n=e===void 0?tr:e,s=t.nodeCallback,i=s===void 0?tr:s,r=t.pseudoElementsCallback,o=r===void 0?tr:r,a=t.observeMutationsRoot,c=a===void 0?ue:a;yr=new ql(function(l){if(!Cc){var u=Qt();Cs(l).forEach(function(h){if(h.type==="childList"&&h.addedNodes.length>0&&!nu(h.addedNodes[0])&&(R.searchPseudoElements&&o(h.target),n(h.target)),h.type==="attributes"&&h.target.parentNode&&R.searchPseudoElements&&o([h.target],!0),h.type==="attributes"&&nu(h.target)&&~e3.indexOf(h.attributeName))if(h.attributeName==="class"&&B3(h.target)){var d=Gr(gc(h.target)),f=d.prefix,p=d.iconName;h.target.setAttribute(fc,f||u),p&&h.target.setAttribute(pc,p)}else V3(h.target)&&i(h.target)})}}),$t&&yr.observe(c,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function G3(){yr&&yr.disconnect()}function H3(t){var e=t.getAttribute("style"),n=[];return e&&(n=e.split(";").reduce(function(s,i){var r=i.split(":"),o=r[0],a=r.slice(1);return o&&a.length>0&&(s[o]=a.join(":").trim()),s},{})),n}function Y3(t){var e=t.getAttribute("data-prefix"),n=t.getAttribute("data-icon"),s=t.innerText!==void 0?t.innerText.trim():"",i=Gr(gc(t));return i.prefix||(i.prefix=Qt()),e&&n&&(i.prefix=e,i.iconName=n),i.iconName&&i.prefix||(i.prefix&&s.length>0&&(i.iconName=b3(i.prefix,t.innerText)||yc(i.prefix,bf(t.innerText))),!i.iconName&&R.autoFetchSvg&&t.firstChild&&t.firstChild.nodeType===Node.TEXT_NODE&&(i.iconName=t.firstChild.data)),i}function X3(t){var e=Cs(t.attributes).reduce(function(n,s){return n.name!=="class"&&n.name!=="style"&&(n[s.name]=s.value),n},{});return e}function K3(){return{iconName:null,prefix:null,transform:bt,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function ru(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=Y3(t),s=n.iconName,i=n.prefix,r=n.rest,o=X3(t),a=ya("parseNodeAttributes",{},t),c=e.styleParser?H3(t):[];return F({iconName:s,prefix:i,transform:bt,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:r,styles:c,attributes:o}},a)}var Z3=ot.styles;function Of(t){var e=R.autoReplaceSvg==="nest"?ru(t,{styleParser:!1}):ru(t);return~e.extra.classes.indexOf(df)?Jt("generateLayersText",t,e):Jt("generateSvgReplacementMutation",t,e)}function Q3(){return[].concat(ut(sf),ut(rf))}function ou(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!$t)return Promise.resolve();var n=ue.documentElement.classList,s=function(h){return n.add("".concat(Ul,"-").concat(h))},i=function(h){return n.remove("".concat(Ul,"-").concat(h))},r=R.autoFetchSvg?Q3():Od.concat(Object.keys(Z3));r.includes("fa")||r.push("fa");var o=[".".concat(df,":not([").concat(Dn,"])")].concat(r.map(function(u){return".".concat(u,":not([").concat(Dn,"])")})).join(", ");if(o.length===0)return Promise.resolve();var a=[];try{a=Cs(t.querySelectorAll(o))}catch{}if(a.length>0)s("pending"),i("complete");else return Promise.resolve();var c=_c.begin("onTree"),l=a.reduce(function(u,h){try{var d=Of(h);d&&u.push(d)}catch(f){uf||f.name==="MissingIcon"&&console.error(f)}return u},[]);return new Promise(function(u,h){Promise.all(l).then(function(d){If(d,function(){s("active"),s("complete"),i("pending"),typeof e=="function"&&e(),c(),u()})}).catch(function(d){c(),h(d)})})}function J3(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Of(t).then(function(n){n&&If([n],e)})}function e4(t){return function(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},s=(e||{}).icon?e:wa(e||{}),i=n.mask;return i&&(i=(i||{}).icon?i:wa(i||{})),t(s,F(F({},n),{},{mask:i}))}}var t4=function(e){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},s=n.transform,i=s===void 0?bt:s,r=n.symbol,o=r===void 0?!1:r,a=n.mask,c=a===void 0?null:a,l=n.maskId,u=l===void 0?null:l,h=n.classes,d=h===void 0?[]:h,f=n.attributes,p=f===void 0?{}:f,m=n.styles,g=m===void 0?{}:m;if(e){var v=e.prefix,_=e.iconName,C=e.icon;return Hr(F({type:"icon"},e),function(){return Nn("beforeDOMElementCreation",{iconDefinition:e,params:n}),wc({icons:{main:_a(C),mask:c?_a(c.icon):{found:!1,width:null,height:null,icon:{}}},prefix:v,iconName:_,transform:F(F({},bt),i),symbol:o,maskId:u,extra:{attributes:p,styles:g,classes:d}})})}},n4={mixout:function(){return{icon:e4(t4)}},hooks:function(){return{mutationObserverCallbacks:function(n){return n.treeCallback=ou,n.nodeCallback=J3,n}}},provides:function(e){e.i2svg=function(n){var s=n.node,i=s===void 0?ue:s,r=n.callback,o=r===void 0?function(){}:r;return ou(i,o)},e.generateSvgReplacementMutation=function(n,s){var i=s.iconName,r=s.prefix,o=s.transform,a=s.symbol,c=s.mask,l=s.maskId,u=s.extra;return new Promise(function(h,d){Promise.all([Ca(i,r),c.iconName?Ca(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(f){var p=jr(f,2),m=p[0],g=p[1];h([n,wc({icons:{main:m,mask:g},prefix:r,iconName:i,transform:o,symbol:a,maskId:l,extra:u,watchable:!0})])}).catch(d)})},e.generateAbstractIcon=function(n){var s=n.children,i=n.attributes,r=n.main,o=n.transform,a=n.styles,c=Wr(a);c.length>0&&(i.style=c);var l;return vc(o)&&(l=Jt("generateAbstractTransformGrouping",{main:r,transform:o,containerWidth:r.width,iconWidth:r.width})),s.push(l||r.icon),{children:s,attributes:i}}}},s4={mixout:function(){return{layer:function(n){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=s.classes,r=i===void 0?[]:i;return Hr({type:"layer"},function(){Nn("beforeDOMElementCreation",{assembler:n,params:s});var o=[];return n(function(a){Array.isArray(a)?a.map(function(c){o=o.concat(c.abstract)}):o=o.concat(a.abstract)}),[{tag:"span",attributes:{class:["".concat(R.cssPrefix,"-layers")].concat(ut(r)).join(" ")},children:o}]})}}}},i4={mixout:function(){return{counter:function(n){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};s.title;var i=s.classes,r=i===void 0?[]:i,o=s.attributes,a=o===void 0?{}:o,c=s.styles,l=c===void 0?{}:c;return Hr({type:"counter",content:n},function(){return Nn("beforeDOMElementCreation",{content:n,params:s}),z3({content:n.toString(),extra:{attributes:a,styles:l,classes:["".concat(R.cssPrefix,"-layers-counter")].concat(ut(r))}})})}}}},r4={mixout:function(){return{text:function(n){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=s.transform,r=i===void 0?bt:i,o=s.classes,a=o===void 0?[]:o,c=s.attributes,l=c===void 0?{}:c,u=s.styles,h=u===void 0?{}:u;return Hr({type:"text",content:n},function(){return Nn("beforeDOMElementCreation",{content:n,params:s}),eu({content:n,transform:F(F({},bt),r),extra:{attributes:l,styles:h,classes:["".concat(R.cssPrefix,"-layers-text")].concat(ut(a))}})})}}},provides:function(e){e.generateLayersText=function(n,s){var i=s.transform,r=s.extra,o=null,a=null;if(Id){var c=parseInt(getComputedStyle(n).fontSize,10),l=n.getBoundingClientRect();o=l.width/c,a=l.height/c}return Promise.resolve([n,eu({content:n.innerHTML,width:o,height:a,transform:i,extra:r,watchable:!0})])}}},Df=new RegExp('"',"ug"),au=[1105920,1112319],cu=F(F(F(F({},{FontAwesome:{normal:"fas",400:"fas"}}),M2),Gg),R2),Aa=Object.keys(cu).reduce(function(t,e){return t[e.toLowerCase()]=cu[e],t},{}),o4=Object.keys(Aa).reduce(function(t,e){var n=Aa[e];return t[e]=n[900]||ut(Object.entries(n))[0][1],t},{});function a4(t){var e=t.replace(Df,"");return bf(ut(e)[0]||"")}function c4(t){var e=t.getPropertyValue("font-feature-settings").includes("ss01"),n=t.getPropertyValue("content"),s=n.replace(Df,""),i=s.codePointAt(0),r=i>=au[0]&&i<=au[1],o=s.length===2?s[0]===s[1]:!1;return r||o||e}function l4(t,e){var n=t.replace(/^['"]|['"]$/g,"").toLowerCase(),s=parseInt(e),i=isNaN(s)?"normal":s;return(Aa[n]||{})[i]||o4[n]}function lu(t,e){var n="".concat(Hg).concat(e.replace(":","-"));return new Promise(function(s,i){if(t.getAttribute(n)!==null)return s();var r=Cs(t.children),o=r.filter(function(w){return w.getAttribute(pa)===e})[0],a=Zt.getComputedStyle(t,e),c=a.getPropertyValue("font-family"),l=c.match(Qg),u=a.getPropertyValue("font-weight"),h=a.getPropertyValue("content");if(o&&!l)return t.removeChild(o),s();if(l&&h!=="none"&&h!==""){var d=a.getPropertyValue("content"),f=l4(c,u),p=a4(d),m=l[0].startsWith("FontAwesome"),g=c4(a),v=yc(f,p),_=v;if(m){var C=y3(p);C.iconName&&C.prefix&&(v=C.iconName,f=C.prefix)}if(v&&!g&&(!o||o.getAttribute(fc)!==f||o.getAttribute(pc)!==_)){t.setAttribute(n,_),o&&t.removeChild(o);var S=K3(),b=S.extra;b.attributes[pa]=e,Ca(v,f).then(function(w){var x=wc(F(F({},S),{},{icons:{main:w,mask:kf()},prefix:f,iconName:_,extra:b,watchable:!0})),y=ue.createElementNS("http://www.w3.org/2000/svg","svg");e==="::before"?t.insertBefore(y,t.firstChild):t.appendChild(y),y.outerHTML=x.map(function(M){return wi(M)}).join(`
`),t.removeAttribute(n),s()}).catch(i)}else s()}else s()})}function u4(t){return Promise.all([lu(t,"::before"),lu(t,"::after")])}function h4(t){return t.parentNode!==document.head&&!~Xg.indexOf(t.tagName.toUpperCase())&&!t.getAttribute(pa)&&(!t.parentNode||t.parentNode.tagName!=="svg")}var d4=function(e){return!!e&&lf.some(function(n){return e.includes(n)})},f4=function(e){if(!e)return[];var n=new Set,s=e.split(/,(?![^()]*\))/).map(function(c){return c.trim()});s=s.flatMap(function(c){return c.includes("(")?c:c.split(",").map(function(l){return l.trim()})});var i=er(s),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;if(d4(o)){var a=lf.reduce(function(c,l){return c.replace(l,"")},o);a!==""&&a!=="*"&&n.add(a)}}}catch(c){i.e(c)}finally{i.f()}return n};function uu(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if($t){var n;if(e)n=t;else if(R.searchPseudoElementsFullScan)n=t.querySelectorAll("*");else{var s=new Set,i=er(document.styleSheets),r;try{for(i.s();!(r=i.n()).done;){var o=r.value;try{var a=er(o.cssRules),c;try{for(a.s();!(c=a.n()).done;){var l=c.value,u=f4(l.selectorText),h=er(u),d;try{for(h.s();!(d=h.n()).done;){var f=d.value;s.add(f)}}catch(m){h.e(m)}finally{h.f()}}}catch(m){a.e(m)}finally{a.f()}}catch(m){R.searchPseudoElementsWarnings&&console.warn("Font Awesome: cannot parse stylesheet: ".concat(o.href," (").concat(m.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(m){i.e(m)}finally{i.f()}if(!s.size)return;var p=Array.from(s).join(", ");try{n=t.querySelectorAll(p)}catch{}}return new Promise(function(m,g){var v=Cs(n).filter(h4).map(u4),_=_c.begin("searchPseudoElements");Lf(),Promise.all(v).then(function(){_(),Sa(),m()}).catch(function(){_(),Sa(),g()})})}}var p4={hooks:function(){return{mutationObserverCallbacks:function(n){return n.pseudoElementsCallback=uu,n}}},provides:function(e){e.pseudoElements2svg=function(n){var s=n.node,i=s===void 0?ue:s;R.searchPseudoElements&&uu(i)}}},hu=!1,m4={mixout:function(){return{dom:{unwatch:function(){Lf(),hu=!0}}}},hooks:function(){return{bootstrap:function(){iu(ya("mutationObserverCallbacks",{}))},noAuto:function(){G3()},watch:function(n){var s=n.observeMutationsRoot;hu?Sa():iu(ya("mutationObserverCallbacks",{observeMutationsRoot:s}))}}}},du=function(e){var n={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return e.toLowerCase().split(" ").reduce(function(s,i){var r=i.toLowerCase().split("-"),o=r[0],a=r.slice(1).join("-");if(o&&a==="h")return s.flipX=!0,s;if(o&&a==="v")return s.flipY=!0,s;if(a=parseFloat(a),isNaN(a))return s;switch(o){case"grow":s.size=s.size+a;break;case"shrink":s.size=s.size-a;break;case"left":s.x=s.x-a;break;case"right":s.x=s.x+a;break;case"up":s.y=s.y-a;break;case"down":s.y=s.y+a;break;case"rotate":s.rotate=s.rotate+a;break}return s},n)},g4={mixout:function(){return{parse:{transform:function(n){return du(n)}}}},hooks:function(){return{parseNodeAttributes:function(n,s){var i=s.getAttribute("data-fa-transform");return i&&(n.transform=du(i)),n}}},provides:function(e){e.generateAbstractTransformGrouping=function(n){var s=n.main,i=n.transform,r=n.containerWidth,o=n.iconWidth,a={transform:"translate(".concat(r/2," 256)")},c="translate(".concat(i.x*32,", ").concat(i.y*32,") "),l="scale(".concat(i.size/16*(i.flipX?-1:1),", ").concat(i.size/16*(i.flipY?-1:1),") "),u="rotate(".concat(i.rotate," 0 0)"),h={transform:"".concat(c," ").concat(l," ").concat(u)},d={transform:"translate(".concat(o/2*-1," -256)")},f={outer:a,inner:h,path:d};return{tag:"g",attributes:F({},f.outer),children:[{tag:"g",attributes:F({},f.inner),children:[{tag:s.icon.tag,children:s.icon.children,attributes:F(F({},s.icon.attributes),f.path)}]}]}}}},Fo={x:0,y:0,width:"100%",height:"100%"};function fu(t){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return t.attributes&&(t.attributes.fill||e)&&(t.attributes.fill="black"),t}function v4(t){return t.tag==="g"?t.children:[t]}var b4={hooks:function(){return{parseNodeAttributes:function(n,s){var i=s.getAttribute("data-fa-mask"),r=i?Gr(i.split(" ").map(function(o){return o.trim()})):kf();return r.prefix||(r.prefix=Qt()),n.mask=r,n.maskId=s.getAttribute("data-fa-mask-id"),n}}},provides:function(e){e.generateAbstractMask=function(n){var s=n.children,i=n.attributes,r=n.main,o=n.mask,a=n.maskId,c=n.transform,l=r.width,u=r.icon,h=o.width,d=o.icon,f=l3({transform:c,containerWidth:h,iconWidth:l}),p={tag:"rect",attributes:F(F({},Fo),{},{fill:"white"})},m=u.children?{children:u.children.map(fu)}:{},g={tag:"g",attributes:F({},f.inner),children:[fu(F({tag:u.tag,attributes:F(F({},u.attributes),f.path)},m))]},v={tag:"g",attributes:F({},f.outer),children:[g]},_="mask-".concat(a||Hl()),C="clip-".concat(a||Hl()),S={tag:"mask",attributes:F(F({},Fo),{},{id:_,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[p,v]},b={tag:"defs",children:[{tag:"clipPath",attributes:{id:C},children:v4(d)},S]};return s.push(b,{tag:"rect",attributes:F({fill:"currentColor","clip-path":"url(#".concat(C,")"),mask:"url(#".concat(_,")")},Fo)}),{children:s,attributes:i}}}},y4={provides:function(e){var n=!1;Zt.matchMedia&&(n=Zt.matchMedia("(prefers-reduced-motion: reduce)").matches),e.missingIconAbstract=function(){var s=[],i={fill:"currentColor"},r={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};s.push({tag:"path",attributes:F(F({},i),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=F(F({},r),{},{attributeName:"opacity"}),a={tag:"circle",attributes:F(F({},i),{},{cx:"256",cy:"364",r:"28"}),children:[]};return n||a.children.push({tag:"animate",attributes:F(F({},r),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:F(F({},o),{},{values:"1;0;1;1;0;1;"})}),s.push(a),s.push({tag:"path",attributes:F(F({},i),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:n?[]:[{tag:"animate",attributes:F(F({},o),{},{values:"1;0;0;0;0;1;"})}]}),n||s.push({tag:"path",attributes:F(F({},i),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:F(F({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:s}}}},w4={hooks:function(){return{parseNodeAttributes:function(n,s){var i=s.getAttribute("data-fa-symbol"),r=i===null?!1:i===""?!0:i;return n.symbol=r,n}}}},_4=[d3,n4,s4,i4,r4,p4,m4,g4,b4,y4,w4];E3(_4,{mixoutsTo:Xe});Xe.noAuto;Xe.config;Xe.library;Xe.dom;Xe.parse;Xe.findIconDefinition;Xe.toHtml;var C4=Xe.icon;Xe.layer;Xe.text;Xe.counter;/*!
 * Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2026 Fonticons, Inc.
 */var x4={prefix:"fas",iconName:"rotate",icon:[512,512,[128260,"sync-alt"],"f2f1","M480.1 192l7.9 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2S477.9 .2 471 7L419.3 58.8C375 22.1 318 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1C79.2 135.5 159.3 64 256 64 300.4 64 341.2 79 373.7 104.3L327 151c-6.9 6.9-8.9 17.2-5.2 26.2S334.3 192 344 192l136.1 0zm29.4 100.5c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-44.4 0-85.2-15-117.7-40.3L185 361c6.9-6.9 8.9-17.2 5.2-26.2S177.7 320 168 320L24 320c-13.3 0-24 10.7-24 24L0 488c0 9.7 5.8 18.5 14.8 22.2S34.1 511.8 41 505l51.8-51.8C137 489.9 194 512 256 512 385 512 491.7 416.6 509.4 292.5z"]},S4={prefix:"fas",iconName:"minus",icon:[448,512,[8211,8722,10134,"subtract"],"f068","M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"]},A4={prefix:"fas",iconName:"magnifying-glass",icon:[512,512,[128269,"search"],"f002","M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"]},T4={prefix:"fas",iconName:"trash",icon:[448,512,[],"f1f8","M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"]},k4={prefix:"fas",iconName:"ellipsis-vertical",icon:[128,512,["ellipsis-v"],"f142","M64 144a56 56 0 1 1 0-112 56 56 0 1 1 0 112zm0 224c30.9 0 56 25.1 56 56s-25.1 56-56 56-56-25.1-56-56 25.1-56 56-56zm56-112c0 30.9-25.1 56-56 56s-56-25.1-56-56 25.1-56 56-56 56 25.1 56 56z"]},E4={prefix:"fas",iconName:"circle-half-stroke",icon:[512,512,[9680,"adjust"],"f042","M448 256c0-106-86-192-192-192l0 384c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"]},M4={prefix:"fas",iconName:"square-check",icon:[448,512,[9745,9989,61510,"check-square"],"f14a","M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0zM342 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L189.1 315.2 137 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.9 7.5 18.8 7s13.4-4.1 17.5-9.8L347.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"]},F4={prefix:"fas",iconName:"hand",icon:[512,512,[129306,9995,"hand-paper"],"f256","M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 208c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-176c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 272c0 1.5 0 3.1 .1 4.6L67.6 283c-16-15.2-41.3-14.6-56.6 1.4S-3.6 325.7 12.4 341L124.8 448c43.1 41.1 100.4 64 160 64l19.2 0c97.2 0 176-78.8 176-176l0-208c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 112c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-176c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 176c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-208z"]},I4={prefix:"fas",iconName:"circle-question",icon:[512,512,[62108,"question-circle"],"f059","M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm0-336c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"]},L4={prefix:"fas",iconName:"hand-point-right",icon:[512,512,[],"f0a4","M480 96c17.7 0 32 14.3 32 32s-14.3 32-32 32l-208 0 0-64 208 0zM320 288c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0zm64-64c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l48 0c17.7 0 32 14.3 32 32zM288 384c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0zm-88-96l.6 0c-5.4 9.4-8.6 20.3-8.6 32 0 13.2 4 25.4 10.8 35.6-24.9 8.7-42.8 32.5-42.8 60.4 0 11.7 3.1 22.6 8.6 32l-8.6 0C71.6 448 0 376.4 0 288l0-61.7c0-42.4 16.9-83.1 46.9-113.1l11.6-11.6C82.5 77.5 115.1 64 149 64l27 0c35.3 0 64 28.7 64 64l0 88c0 22.1-17.9 40-40 40s-40-17.9-40-40l0-56c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 56c0 39.8 32.2 72 72 72z"]},O4={prefix:"fas",iconName:"guitar",icon:[512,512,[],"f7a6","M465 7c-9.4-9.4-24.6-9.4-33.9 0L383 55c-2.4 2.4-4.3 5.3-5.5 8.5l-15.4 41-77.5 77.6c-45.1-29.4-99.3-30.2-131 1.6-11 11-18 24.6-21.4 39.6-3.7 16.6-19.1 30.7-36.1 31.6-25.6 1.3-49.3 10.7-67.3 28.6-44.8 44.8-36.4 125.8 18.7 180.9S183.6 528 228.4 483.2c17.9-17.9 27.4-41.7 28.6-67.3 .9-17 15-32.3 31.6-36.1 15-3.4 28.6-10.5 39.6-21.4 31.8-31.8 31-85.9 1.6-131l77.6-77.6 41-15.4c3.2-1.2 6.1-3.1 8.5-5.5l48-48c9.4-9.4 9.4-24.6 0-33.9L465 7zM208 256a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"]},D4={prefix:"fas",iconName:"right-left",icon:[512,512,["exchange-alt"],"f362","M502.6 150.6l-96 96c-9.2 9.2-22.9 11.9-34.9 6.9S352 236.9 352 224l0-64-320 0c-17.7 0-32-14.3-32-32S14.3 96 32 96l320 0 0-64c0-12.9 7.8-24.6 19.8-29.6s25.7-2.2 34.9 6.9l96 96c12.5 12.5 12.5 32.8 0 45.3zm-397.3 352l-96-96c-12.5-12.5-12.5-32.8 0-45.3l96-96c9.2-9.2 22.9-11.9 34.9-6.9S160 275.1 160 288l0 64 320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-320 0 0 64c0 12.9-7.8 24.6-19.8 29.6s-25.7 2.2-34.9-6.9z"]},N4={prefix:"fas",iconName:"xmark",icon:[384,512,[128473,10005,10006,10060,215,"close","multiply","remove","times"],"f00d","M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"]},z4={prefix:"fas",iconName:"list",icon:[512,512,["list-squares"],"f03a","M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"]},P4={prefix:"fas",iconName:"plus",icon:[448,512,[10133,61543,"add"],"2b","M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"]},R4={prefix:"fas",iconName:"volume",icon:[512,512,[128265,"volume-medium"],"f6a8","M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"]},$4={prefix:"fas",iconName:"keyboard",icon:[576,512,[9e3],"f11c","M64 64C28.7 64 0 92.7 0 128L0 384c0 35.3 28.7 64 64 64l448 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L64 64zm16 64l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM64 240c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM176 128l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM160 240c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l224 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-224 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm80-176c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm80-80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm80-80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16z"]},B4={prefix:"fas",iconName:"grip",icon:[512,512,[58119,"grid-horizontal","grip-horizontal"],"f58d","M88 96c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0zM280 224l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40zm192 0l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40zm0 192l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40zM280 288c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0zM88 416l-48 0c-22.1 0-40-17.9-40-40l0-48c0-22.1 17.9-40 40-40l48 0c22.1 0 40 17.9 40 40l0 48c0 22.1-17.9 40-40 40z"]},V4={prefix:"fas",iconName:"circle-info",icon:[512,512,["info-circle"],"f05a","M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z"]};const q4={C:0,D:2,E:4,F:5,G:7,A:9,B:11},sr=12,j4=10,ir=6,_i={Basic:[{name:"Major",extension:"",intervals:[0,4,7]},{name:"Minor",extension:"m",intervals:[0,3,7]},{name:"Power",extension:"5",intervals:[0,7]}],Open:[{name:"Sus2",extension:"sus2",intervals:[0,2,7]},{name:"Sus4",extension:"sus4",intervals:[0,5,7]},{name:"Sus2 Dominant 7",extension:"7sus2",intervals:[0,2,7,10]},{name:"Sus4 Dominant 7",extension:"7sus4",intervals:[0,5,7,10]}],Warm:[{name:"6th",extension:"6",intervals:[0,4,7,9]},{name:"Minor 6th",extension:"m6",intervals:[0,3,7,9]},{name:"Add 9",extension:"add9",intervals:[0,4,7,14]},{name:"Minor Add 9",extension:"madd9",intervals:[0,3,7,14]},{name:"Major 9",extension:"maj9",intervals:[0,4,11,14]},{name:"Minor 9",extension:"m9",intervals:[0,3,10,14]}],Soul:[{name:"Dominant 7",extension:"7",intervals:[0,4,7,10]},{name:"Minor 7",extension:"m7",intervals:[0,3,7,10]},{name:"Major 7",extension:"maj7",intervals:[0,4,7,11]},{name:"Minor Major 7",extension:"mM7",intervals:[0,3,7,11]},{name:"Half-Diminished",extension:"m7b5",intervals:[0,3,6,10]},{name:"Minor Major 7 b5",extension:"mM7b5",intervals:[0,3,6,11]},{name:"Major 7 b5",extension:"maj7b5",intervals:[0,4,6,11]},{name:"Major 7 #5",extension:"maj7#5",intervals:[0,4,8,11]},{name:"9",extension:"9",intervals:[0,4,10,14]},{name:"11",extension:"11",intervals:[0,4,10,17]},{name:"13",extension:"13",intervals:[0,4,10,21]},{name:"Minor 11",extension:"m11",intervals:[0,3,10,17]},{name:"Minor 13",extension:"m13",intervals:[0,3,9,21]}],Tense:[{name:"Diminished",extension:"dim",intervals:[0,3,6]},{name:"Diminished 7",extension:"dim7",intervals:[0,3,6,9]},{name:"Augmented",extension:"aug",intervals:[0,4,8]},{name:"Augmented 7",extension:"aug7",intervals:[0,4,8,10]},{name:"Dominant 7 b5",extension:"7b5",intervals:[0,4,6,10]},{name:"Dominant 7 b9",extension:"7b9",intervals:[0,4,7,13]},{name:"Dominant 7 b9 #5",extension:"7b9#5",intervals:[0,4,8,13]},{name:"Dominant 7 #9",extension:"7#9",intervals:[0,4,10,15]}]},W4=Object.values(_i).flat();function U4(t,e){if(e==="All")return t;const n=new Set(_i[e].map(s=>s.extension));return t.filter(s=>n.has(s.type))}const G4={};W4.forEach(t=>{G4[t.extension]=t.intervals});const H4={"C#":1,"C#dim":2,"C#m":3,Cdim:1,Cm9:1,E6:1,Edim:1,Em:2};function Lt(t){const e=t.match(/^([A-Ga-g])([#b]*)(-?\d+)?$/);if(!e)throw new Error(`Invalid note: ${t}`);const[,n,s]=e;let i=q4[n.toUpperCase()];for(const r of s)i+=r==="#"?1:-1;return(i%12+12)%12}function Y4(t,e){const n=new Map,s=i=>`${Lt(i.root)}:${i.type}`;for(const i of t){const r=s(i);n.has(r)||n.set(r,{...i,comparisonClass:"comparison-primary"})}for(const i of e){const r=s(i),o=n.get(r);o?o.comparisonClass==="comparison-primary"&&(o.comparisonClass="comparison-overlap"):n.set(r,{...i,comparisonClass:"comparison-secondary"})}return[...n.values()].sort((i,r)=>i.name.localeCompare(r.name))}function Nf(t,e){return e.size>0&&[...e].every(n=>t.includes(n))}function X4(t,e,n,s){return t&&t.length===e.length&&t.every((i,r)=>i===(e[r]??-1))?2:n.length===s.size?1:0}function K4({tuning:t=["G4","C4","E4","A4"],root:e="C",intervals:n=[0,4,7],maxFret:s=12,limit:i=20}){const r=Lt(e),o=new Set(n.map(h=>(r+h)%12)),a=t.map(h=>{const d=Lt(h),f=[];for(let p=0;p<=s;p++)o.has((d+p)%12)&&f.push(p);return f.unshift(-1),f}),c=[];function l(h,d){if(h===a.length){const f=new Set(d.map((C,S)=>C<0?null:(Lt(t[S])+C)%12).filter(C=>C!==null));if(![...o].every(C=>f.has(C)))return;const p=d.filter(C=>C>0),m=p.length?Math.max(...p):0,g=p.length?Math.min(...p):0,v=m-g,_=m*4+v*2+d.reduce((C,S)=>C+Math.max(0,S),0)+p.length+d.filter(C=>C===-1).length*20;c.push({frets:[...d],score:_});return}for(const f of a[h])l(h+1,[...d,f])}l(0,[]),c.sort((h,d)=>h.score-d.score);const u=new Set;return c.filter(h=>{const d=h.frets.join(",");return u.has(d)?!1:(u.add(d),!0)}).slice(0,i).map(h=>h.frets)}function Z4({tuning:t,root:e,intervals:n}){return K4({tuning:t,root:e,intervals:n,maxFret:sr,limit:1/0}).filter(s=>{const i=s.filter(r=>r>0);return i.length===0||Math.max(...i)-Math.min(...i)<ir-1}).slice(0,j4)}const Q4=new Set(Object.values(_i).flat().map(({extension:t})=>t)),xc="fretchord.favourites.v1";function J4(t){const e=t.getItem(xc);if(e===null)return[];const n=JSON.parse(e);if(!Array.isArray(n))throw new SyntaxError("Stored My chords must be an array.");const s=zf(n);return s.length!==n.length&&console.error("Stored My chords contain invalid or duplicate chord IDs."),s}function ev(t,e){t.setItem(xc,JSON.stringify(e))}function wr(t){return`${Lt(t.root)}:${t.type}`}function Ta(t){if(typeof t!="string")return null;const e=t.indexOf(":");if(e<1)return null;const n=Number(t.slice(0,e)),s=t.slice(e+1);return!Number.isInteger(n)||n<0||n>11||!Q4.has(s)?null:{rootPitchClass:n,type:s}}function zf(t){if(!Array.isArray(t))return[];const e=[];for(const n of t){const s=Ta(n);if(!s)continue;const i=`${s.rootPitchClass}:${s.type}`;e.includes(i)||e.push(i)}return e}function tv(t,e){const n=wr(e);return t.includes(n)?t:[...t,n]}function nv(t,e){return t.filter(n=>n!==e)}function sv(t,e,n,s){if(e===n)return t;const i=t.indexOf(e),r=t.indexOf(n);if(i===-1||r===-1)return t;const o=[...t];o.splice(i,1);const a=o.indexOf(n)+Number(s??i<r);return o.splice(a,0,e),o}function iv(t,e,n){const s=t.querySelector(".diagram").getBoundingClientRect();return{x:e.clientX,y:e.clientY,offsetX:e.clientX-s.left,offsetY:e.clientY-s.top,width:s.width,height:s.height,name:n.name}}const rv={createChordDrag(t,e,n){return{startX:e.clientX,startY:e.clientY,...iv(t,e,n),id:wr(n),source:this.toolbar==="mychords"?"mychords":"explore",active:!1}},activateChordDrag(t){t.active=!0,this.draggedChord={id:t.id,source:t.source}},chordDragTarget(t){const e=document.elementFromPoint(t.clientX,t.clientY);if(!e)return null;const n=e.closest("nav.drop-toolbar [data-drop-action]");if(n)return{type:"drop-section",element:n};const s=e.closest("#chords .chord");return s&&this.toolbar==="mychords"?{type:"chord",element:s}:null},moveActiveChordDrag(t,e){t.x=e.clientX,t.y=e.clientY;const n=this.chordDragTarget(e),s=(n==null?void 0:n.type)==="chord"?n.element.dataset.chordId:null;this.dragTarget=(n==null?void 0:n.type)==="drop-section"?`drop:${n.element.dataset.dropAction}`:s===t.id?null:s,t.source==="mychords"&&this.scrollChordDrag(t)},scrollChordDrag(t){t.scrollFrame==null&&(t.scrollFrame=requestAnimationFrame(()=>{if(t.scrollFrame=null,!t.active)return;const e=document.getElementById("chords"),n=e.getBoundingClientRect();if(t.x<n.left||t.x>=n.right||t.y<n.top||t.y>=n.bottom)return;const s=Math.min(40,n.width/4,n.height/4),i=(l,u,h)=>l<u+s?-10:l>h-s?10:0,r=i(t.x,n.left,n.right),o=i(t.y,n.top,n.bottom),a=e.scrollLeft,c=e.scrollTop;e.scrollBy(r,o),(e.scrollLeft!==a||e.scrollTop!==c)&&this.moveActiveChordDrag(t,{clientX:t.x,clientY:t.y})}))},dropActiveChordDrag(t){var n;const e=this.chordDragTarget(t);(e==null?void 0:e.type)==="drop-section"?e.element.dataset.dropAction==="add"&&((n=this.draggedChord)==null?void 0:n.source)==="explore"?this.addMychordsId(this.draggedChord.id):e.element.dataset.dropAction==="remove"&&this.draggedChord&&(this.draggedChord.source==="explore"||this.toolbar==="mychords"&&this.draggedChord.source==="mychords")?this.removeMychordsChord(this.draggedChord.id):console.error("Unable to handle chord drop action:",e.element.dataset.dropAction):(e==null?void 0:e.type)==="chord"&&this.dropChordOnMychords(e.element.dataset.chordId)},clearChordDrag(){this.draggedChord=null,this.dragTarget=null},stopChordDrag(t){t.active=!1,t.scrollFrame!=null&&cancelAnimationFrame(t.scrollFrame),this.clearChordDrag()},startChordPointer(t,e){this.chordDragDisabled||t.pointerType==="touch"||!t.isPrimary||t.button!==0||this.pointerChordDrag||this.touchChordDrag||(this.pointerChordDrag={...this.createChordDrag(t.currentTarget,t,e),pointerId:t.pointerId,element:t.currentTarget,cancelled:!1},t.currentTarget.setPointerCapture(t.pointerId))},moveChordPointer(t){const e=this.pointerChordDrag;if(!(!e||e.pointerId!==t.pointerId||e.cancelled)){if(!e.active){if(Math.hypot(t.clientX-e.startX,t.clientY-e.startY)<5)return;this.activateChordDrag(e)}this.moveActiveChordDrag(e,t)}},clickChord(t,e){this.suppressChordClick||this.toggleChord(t,e)},suppressNextChordClick(){this.suppressChordClick=!0,setTimeout(()=>{this.suppressChordClick=!1},0)},endChordPointer(t){const e=this.pointerChordDrag;!e||e.pointerId!==t.pointerId||((e.active||e.cancelled)&&(this.suppressNextChordClick(),e.active&&this.dropActiveChordDrag(t)),this.finishChordPointer())},cancelChordPointer(){const t=this.pointerChordDrag;t&&(t.active?(t.cancelled=!0,this.stopChordDrag(t)):t.cancelled||this.finishChordPointer())},finishChordPointer(){const t=this.pointerChordDrag;t&&(this.pointerChordDrag=null,t.element.hasPointerCapture(t.pointerId)&&t.element.releasePointerCapture(t.pointerId),this.stopChordDrag(t))},startChordTouch(t,e){if(this.chordDragDisabled||this.pointerChordDrag)return;if(t.touches.length!==1||this.touchChordDrag){this.cancelChordTouch();return}const n=t.changedTouches[0];this.touchChordDrag={...this.createChordDrag(t.currentTarget,n,e),identifier:n.identifier,timer:null},this.touchChordDrag.timer=setTimeout(()=>{!this.touchChordDrag||this.touchChordDrag.identifier!==n.identifier||this.activateChordDrag(this.touchChordDrag)},350)},moveChordTouch(t){const e=this.touchChordDrag;if(!e)return;const n=Array.from(t.changedTouches).find(s=>s.identifier===e.identifier);if(n){if(!e.active){if(Math.hypot(n.clientX-e.startX,n.clientY-e.startY)>10){this.cancelChordTouch();return}e.x=n.clientX,e.y=n.clientY;return}t.preventDefault(),this.moveActiveChordDrag(e,n)}},endChordTouch(t){const e=this.touchChordDrag;if(!e)return;const n=Array.from(t.changedTouches).find(s=>s.identifier===e.identifier);n&&(e.active&&(t.preventDefault(),this.suppressNextChordClick(),this.dropActiveChordDrag(n)),this.cancelChordTouch())},cancelChordTouch(){const t=this.touchChordDrag;t&&(clearTimeout(t.timer),this.touchChordDrag=null,this.stopChordDrag(t))}};function ov(t){if(t.some(c=>!Number.isInteger(c)||c<-1||c>sr))throw new RangeError(`Chord frets must be integers between -1 and ${sr}`);const e=t.filter(c=>c>0),n=e.length?Math.max(...e):0,s=e.length?Math.min(...e):0,i=ir-1,r=sr-i+1,o=n>=ir?Math.min(s,r):0,a=Array.from({length:ir},(c,l)=>t.map(u=>l===0&&u===-1?"mute":l===0&&u===0?"open":l>0&&u>0&&u===(o||1)+l-1?"dot":"empty"));return{firstFret:o,rows:a}}const pu=.1,av=.7,cv=.3,lv=.25,uv=.2;function hv(t,e=[]){const{firstFret:n,rows:s}=ov(t),i=t.length,r=s.length,o=l=>Number.isInteger(e[l])&&e[l]>=0&&e[l]<=3?` note${e[l]}`:"",a=[`<rect class="bg" width="${i}" height="${r}"/>`,n===0?`<rect class="zero" width="${i}" height="1"/>`:"",`<path class="grid" d="${Array.from({length:r-1},(l,u)=>`M0 ${u+1}H${i}`).join("")}"/>`];return s.forEach((l,u)=>l.forEach((h,d)=>{const f=d+.5,p=u+.5;if(h==="dot")a.push(`<circle class="down${o(d)}" cx="${f}" cy="${p}" r="${cv}"/>`);else if(h==="open")a.push(`<circle class="open${o(d)}" cx="${f}" cy="${p}" r="${lv}"/>`);else if(h==="mute"){const m=uv;a.push(`<path class="mute" d="M${f-m} ${p-m}L${f+m} ${p+m}M${f+m} ${p-m}L${f-m} ${p+m}"/>`)}})),n>0&&a.push(`<text class="fret-number" x="${i+pu}" y="1.5">${n}</text>`),`<svg viewBox="0 0 ${i+pu+av} ${r}" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">${a.join("")}</svg>`}const Pf={Major:{C:["C","D","E","F","G","A","B"],Db:["Db","Eb","F","Gb","Ab","Bb","C"],D:["D","E","F#","G","A","B","C#"],Eb:["Eb","F","G","Ab","Bb","C","D"],E:["E","F#","G#","A","B","C#","D#"],F:["F","G","A","Bb","C","D","E"],Gb:["Gb","Ab","Bb","Cb","Db","Eb","F"],G:["G","A","B","C","D","E","F#"],Ab:["Ab","Bb","C","Db","Eb","F","G"],A:["A","B","C#","D","E","F#","G#"],Bb:["Bb","C","D","Eb","F","G","A"],B:["B","C#","D#","E","F#","G#","A#"]},Minor:{C:["C","D","Eb","F","G","Ab","Bb"],"C#":["C#","D#","E","F#","G#","A","B"],D:["D","E","F","G","A","Bb","C"],Eb:["Eb","F","Gb","Ab","Bb","Cb","Db"],E:["E","F#","G","A","B","C","D"],F:["F","G","Ab","Bb","C","Db","Eb"],"F#":["F#","G#","A","B","C#","D","E"],G:["G","A","Bb","C","D","Eb","F"],"G#":["G#","A#","B","C#","D#","E","F#"],A:["A","B","C","D","E","F","G"],Bb:["Bb","C","Db","Eb","F","Gb","Ab"],B:["B","C#","D","E","F#","G","A"]},"Harm. Min.":{C:["C","D","Eb","F","G","Ab","B"],"C#":["C#","D#","E","F#","G#","A","B#"],D:["D","E","F","G","A","Bb","C#"],Eb:["Eb","F","Gb","Ab","Bb","Cb","D"],E:["E","F#","G","A","B","C","D#"],F:["F","G","Ab","Bb","C","Db","E"],"F#":["F#","G#","A","B","C#","D","E#"],G:["G","A","Bb","C","D","Eb","F#"],Ab:["Ab","Bb","Cb","Db","Eb","Fb","G"],A:["A","B","C","D","E","F","G#"],Bb:["Bb","C","Db","Eb","F","Gb","A"],B:["B","C#","D","E","F#","G","A#"]},"Mel. Min.":{C:["C","D","Eb","F","G","A","B"],"C#":["C#","D#","E","F#","G#","A#","B#"],D:["D","E","F","G","A","B","C#"],Eb:["Eb","F","Gb","Ab","Bb","C","D"],E:["E","F#","G","A","B","C#","D#"],F:["F","G","Ab","Bb","C","D","E"],"F#":["F#","G#","A","B","C#","D#","E#"],G:["G","A","Bb","C","D","E","F#"],Ab:["Ab","Bb","Cb","Db","Eb","F","G"],A:["A","B","C","D","E","F#","G#"],Bb:["Bb","C","Db","Eb","F","G","A"],B:["B","C#","D","E","F#","G#","A#"]},"Minor Pent.":{C:["C","Eb","F","G","Bb"],"C#":["C#","E","F#","G#","B"],D:["D","F","G","A","C"],Eb:["Eb","Gb","Ab","Bb","Db"],E:["E","G","A","B","D"],F:["F","Ab","Bb","C","Eb"],"F#":["F#","A","B","C#","E"],G:["G","Bb","C","D","F"],"G#":["G#","B","C#","D#","F#"],A:["A","C","D","E","G"],Bb:["Bb","Db","Eb","F","Ab"],B:["B","D","E","F#","A"]},"Major Pent.":{C:["C","D","E","G","A"],Db:["Db","Eb","F","Ab","Bb"],D:["D","E","F#","A","B"],Eb:["Eb","F","G","Bb","C"],E:["E","F#","G#","B","C#"],F:["F","G","A","C","D"],Gb:["Gb","Ab","Bb","Db","Eb"],G:["G","A","B","D","E"],Ab:["Ab","Bb","C","Eb","F"],A:["A","B","C#","E","F#"],Bb:["Bb","C","D","F","G"],B:["B","C#","D#","F#","G#"]},Blues:{C:["C","Eb","F","F#","G","Bb"],"C#":["C#","E","F#","G","G#","B"],D:["D","F","G","G#","A","C"],Eb:["Eb","Gb","Ab","A","Bb","Db"],E:["E","G","A","A#","B","D"],F:["F","Ab","Bb","B","C","Eb"],"F#":["F#","A","B","C","C#","E"],G:["G","Bb","C","C#","D","F"],Ab:["Ab","Cb","Db","D","Eb","Gb"],A:["A","C","D","D#","E","G"],Bb:["Bb","Db","Eb","E","F","Ab"],B:["B","D","E","F","F#","A"]},Dorian:{C:["C","D","Eb","F","G","A","Bb"],"C#":["C#","D#","E","F#","G#","A#","B"],D:["D","E","F","G","A","B","C"],Eb:["Eb","F","Gb","Ab","Bb","C","Db"],E:["E","F#","G","A","B","C#","D"],F:["F","G","Ab","Bb","C","D","Eb"],"F#":["F#","G#","A","B","C#","D#","E"],G:["G","A","Bb","C","D","E","F"],Ab:["Ab","Bb","Cb","Db","Eb","F","Gb"],A:["A","B","C","D","E","F#","G"],Bb:["Bb","C","Db","Eb","F","G","Ab"],B:["B","C#","D","E","F#","G#","A"]},Mixolydian:{C:["C","D","E","F","G","A","Bb"],Db:["Db","Eb","F","Gb","Ab","Bb","Cb"],D:["D","E","F#","G","A","B","C"],Eb:["Eb","F","G","Ab","Bb","C","Db"],E:["E","F#","G#","A","B","C#","D"],F:["F","G","A","Bb","C","D","Eb"],Gb:["Gb","Ab","Bb","Cb","Db","Eb","Fb"],G:["G","A","B","C","D","E","F"],Ab:["Ab","Bb","C","Db","Eb","F","Gb"],A:["A","B","C#","D","E","F#","G"],Bb:["Bb","C","D","Eb","F","G","Ab"],B:["B","C#","D#","E","F#","G#","A"]},Lydian:{C:["C","D","E","F#","G","A","B"],Db:["Db","Eb","F","G","Ab","Bb","C"],D:["D","E","F#","G#","A","B","C#"],Eb:["Eb","F","G","A","Bb","C","D"],E:["E","F#","G#","A#","B","C#","D#"],F:["F","G","A","B","C","D","E"],Gb:["Gb","Ab","Bb","C","Db","Eb","F"],G:["G","A","B","C#","D","E","F#"],Ab:["Ab","Bb","C","D","Eb","F","G"],A:["A","B","C#","D#","E","F#","G#"],Bb:["Bb","C","D","E","F","G","A"],B:["B","C#","D#","E#","F#","G#","A#"]},Phrygian:{C:["C","Db","Eb","F","G","Ab","Bb"],"C#":["C#","D","E","F#","G#","A","B"],D:["D","Eb","F","G","A","Bb","C"],Eb:["Eb","Fb","Gb","Ab","Bb","Cb","Db"],E:["E","F","G","A","B","C","D"],F:["F","Gb","Ab","Bb","C","Db","Eb"],"F#":["F#","G","A","B","C#","D","E"],G:["G","Ab","Bb","C","D","Eb","F"],"G#":["G#","A","B","C#","D#","E","F#"],A:["A","Bb","C","D","E","F","G"],Bb:["Bb","Cb","Db","Eb","F","Gb","Ab"],B:["B","C","D","E","F#","G","A"]}};function dv(t,e){const n=new Set(t.map(Lt)),s=new Set(e.map(Lt));return n.size===s.size&&[...n].every(i=>s.has(i))}function fv(t){const e=new Set(t);return e.size<3?[]:Object.entries(Pf).flatMap(([n,s])=>Object.entries(s).flatMap(([i,r])=>Nf(r.map(Lt),e)?[{key:i,scale:n,notes:r}]:[]))}const pv={"Minor Pent.":[["m","m7","m11","madd9"],["","6","maj7","add9"],["m","m7","m11","sus2","sus4"],["m","","7","7b9"],["","6","add9","7"]],"Major Pent.":[["","maj7","6","add9","maj9","sus2","5"],["m","m7","m11","sus2","sus4"],["m","m7","m11"],["","7","9","13","7sus2","7sus4","5"],["m","m7","m9","m11","madd9"]],Blues:[["7","9","13","7#9","7b9","7b5","7b9#5"],["","6","add9","sus2"],["7","9","13","7#9","7b5","7b9#5","7sus2","7sus4"],["dim","dim7"],["7","9","13","7#9","7b9","7b5","7b9#5"],["","7","9","13"]]},mu=[{attack:.94,brightness:1.06,resonance:-45e-5,timing:0},{attack:1.06,brightness:.94,resonance:3e-4,timing:-.003},{attack:.97,brightness:1.045,resonance:-3e-4,timing:.0045},{attack:1.03,brightness:.955,resonance:45e-5,timing:-.0015}];function gu(t){let e=59;const n=t.map(s=>{let i=60+Lt(s);for(;i<=e;)i+=12;return e=i,i});return n.length&&n.push(n[0]+12),n}function mv(t,e){return t.map((n,s)=>n<0?null:e[s]+n)}function gv(t){let e=null,n=0;for(let s=0;s<t.length;s++){if(t[s]===null)continue;const i=440*2**((t[s]-69)/12);for(let r=s+1;r<t.length;r++){if(t[r]===null)continue;const o=440*2**((t[r]-69)/12);for(let a=1;a<=5;a++)for(let c=1;c<=5;c++){const l=o*c;if(l>3e3)continue;const u=Math.abs(1200*Math.log2(i*a/l));if(u>=18)continue;const h=(1-u/18)/(a*c);h>n&&(n=h,e={sourceIndex:s,targetIndex:r,frequency:l})}}}return e}function vv(t,e,n=!1){return t.flatMap((s,i)=>{if(s===null)return[];const r=i%mu.length,o=n?mu[r]:null;return[{pitch:s,stringIndex:r,time:i*e+((o==null?void 0:o.timing)??0),attack:(o==null?void 0:o.attack)??1,brightness:(o==null?void 0:o.brightness)??1,resonance:(o==null?void 0:o.resonance)??0}]})}const ji={gCEA:[67,60,64,69],GCEA:[55,60,64,69],"aDF#B":[69,62,66,71],DGBE:[50,55,59,64]},bv=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];function yv(t){return t.map(e=>bv[e%12])}const Rf="15.1.22",vu=(t,e,n)=>({endTime:e,insertTime:n,type:"exponentialRampToValue",value:t}),bu=(t,e,n)=>({endTime:e,insertTime:n,type:"linearRampToValue",value:t}),ka=(t,e)=>({startTime:e,type:"setValue",value:t}),$f=(t,e,n)=>({duration:n,startTime:e,type:"setValueCurve",values:t}),Bf=(t,e,{startTime:n,target:s,timeConstant:i})=>s+(e-s)*Math.exp((n-t)/i),ss=t=>t.type==="exponentialRampToValue",_r=t=>t.type==="linearRampToValue",Gt=t=>ss(t)||_r(t),Sc=t=>t.type==="setValue",Mt=t=>t.type==="setValueCurve",Cr=(t,e,n,s)=>{const i=t[e];return i===void 0?s:Gt(i)||Sc(i)?i.value:Mt(i)?i.values[i.values.length-1]:Bf(n,Cr(t,e-1,i.startTime,s),i)},yu=(t,e,n,s,i)=>n===void 0?[s.insertTime,i]:Gt(n)?[n.endTime,n.value]:Sc(n)?[n.startTime,n.value]:Mt(n)?[n.startTime+n.duration,n.values[n.values.length-1]]:[n.startTime,Cr(t,e-1,n.startTime,i)],Ea=t=>t.type==="cancelAndHold",Ma=t=>t.type==="cancelScheduledValues",Ut=t=>Ea(t)||Ma(t)?t.cancelTime:ss(t)||_r(t)?t.endTime:t.startTime,wu=(t,e,n,{endTime:s,value:i})=>n===i?i:0<n&&0<i||n<0&&i<0?n*(i/n)**((t-e)/(s-e)):t<s?n:i,_u=(t,e,n,{endTime:s,value:i})=>n+(t-e)/(s-e)*(i-n),Vf=(t,e)=>{const n=Math.floor(e);if(n===e)return t[n];const s=Math.ceil(e);return(1-(e-n))*t[n]+(1-(s-e))*t[s]},wv=(t,{duration:e,startTime:n,values:s})=>{const i=(t-n)/e*(s.length-1);return Vf(s,i)},_v=(t,e,n)=>{const s=t.length,i=Math.max(1,Math.floor(n/e*s))+1,r=t instanceof Float32Array?new Float32Array(i):t.slice(0,i);for(let o=0;o<i;o+=1){const c=o/(i-1)*n/e*(s-1);r[o]=Vf(t,c)}return r},Wi=t=>t.type==="setTarget";class Cv{constructor(e){this._automationEvents=[],this._currenTime=0,this._defaultValue=e}[Symbol.iterator](){return this._automationEvents[Symbol.iterator]()}add(e){const n=Ut(e);if(Ea(e)||Ma(e)){const s=this._automationEvents.findIndex(r=>Ma(e)&&Mt(r)?r.startTime+r.duration>=n:Ut(r)>=n),i=this._automationEvents[s];if(s!==-1&&(this._automationEvents=this._automationEvents.slice(0,s)),Ea(e)){const r=this._automationEvents[this._automationEvents.length-1];if(i!==void 0&&Gt(i)){if(r!==void 0&&Wi(r))throw new Error("The internal list is malformed.");const o=r===void 0?i.insertTime:Mt(r)?r.startTime+r.duration:Ut(r),a=r===void 0?this._defaultValue:Mt(r)?r.values[r.values.length-1]:r.value,c=ss(i)?wu(n,o,a,i):_u(n,o,a,i),l=ss(i)?vu(c,n,this._currenTime):bu(c,n,this._currenTime);this._automationEvents.push(l)}if(r!==void 0&&Wi(r)&&this._automationEvents.push(ka(this.getValue(n),n)),r!==void 0&&Mt(r)&&r.startTime+r.duration>n){const o=n-r.startTime;this._automationEvents[this._automationEvents.length-1]=$f(_v(r.values,r.duration,o),r.startTime,o)}}}else{const s=this._automationEvents.findIndex(o=>Ut(o)>n),i=s===-1?this._automationEvents[this._automationEvents.length-1]:this._automationEvents[s-1];if(i!==void 0&&Mt(i)&&Ut(i)+i.duration>n)return!1;const r=ss(e)?vu(e.value,e.endTime,this._currenTime):_r(e)?bu(e.value,n,this._currenTime):e;if(s===-1)this._automationEvents.push(r);else{if(Mt(e)&&n+e.duration>Ut(this._automationEvents[s]))return!1;this._automationEvents.splice(s,0,r)}}return!0}flush(e){const n=this._automationEvents.findIndex(s=>Ut(s)>e);if(n>1){const s=this._automationEvents.slice(n-1),i=s[0];Wi(i)&&s.unshift(ka(Cr(this._automationEvents,n-2,i.startTime,this._defaultValue),i.startTime)),this._automationEvents=s}}getValue(e){if(this._automationEvents.length===0)return this._defaultValue;const n=this._automationEvents.findIndex(o=>Ut(o)>e),s=this._automationEvents[n],i=(n===-1?this._automationEvents.length:n)-1,r=this._automationEvents[i];if(r!==void 0&&Wi(r)&&(s===void 0||!Gt(s)||s.insertTime>e))return Bf(e,Cr(this._automationEvents,i-1,r.startTime,this._defaultValue),r);if(r!==void 0&&Sc(r)&&(s===void 0||!Gt(s)))return r.value;if(r!==void 0&&Mt(r)&&(s===void 0||!Gt(s)||r.startTime+r.duration>e))return e<r.startTime+r.duration?wv(e,r):r.values[r.values.length-1];if(r!==void 0&&Gt(r)&&(s===void 0||!Gt(s)))return r.value;if(s!==void 0&&ss(s)){const[o,a]=yu(this._automationEvents,i,r,s,this._defaultValue);return wu(e,o,a,s)}if(s!==void 0&&_r(s)){const[o,a]=yu(this._automationEvents,i,r,s,this._defaultValue);return _u(e,o,a,s)}return this._defaultValue}}const xv=t=>({cancelTime:t,type:"cancelAndHold"}),Sv=t=>({cancelTime:t,type:"cancelScheduledValues"}),Av=(t,e)=>({endTime:e,type:"exponentialRampToValue",value:t}),Tv=(t,e)=>({endTime:e,type:"linearRampToValue",value:t}),kv=(t,e,n)=>({startTime:e,target:t,timeConstant:n,type:"setTarget"}),Ev=()=>new DOMException("","AbortError"),Mv=t=>(e,n,[s,i,r],o)=>{t(e[i],[n,s,r],a=>a[0]===n&&a[1]===s,o)},Fv=t=>(e,n,s)=>{const i=[];for(let r=0;r<s.numberOfInputs;r+=1)i.push(new Set);t.set(e,{activeInputs:i,outputs:new Set,passiveInputs:new WeakMap,renderer:n})},Iv=t=>(e,n)=>{t.set(e,{activeInputs:new Set,passiveInputs:new WeakMap,renderer:n})},ds=new WeakSet,qf=new WeakMap,Ac=new WeakMap,jf=new WeakMap,Tc=new WeakMap,Yr=new WeakMap,Wf=new WeakMap,Fa=new WeakMap,Ia=new WeakMap,La=new WeakMap,Uf={construct(){return Uf}},Lv=t=>{try{const e=new Proxy(t,Uf);new e}catch{return!1}return!0},Cu=/^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/,xu=(t,e)=>{const n=[];let s=t.replace(/^[\s]+/,""),i=s.match(Cu);for(;i!==null;){const r=i[1].slice(1,-1),o=i[0].replace(/([\s]+)?;?$/,"").replace(r,new URL(r,e).toString());n.push(o),s=s.slice(i[0].length).replace(/^[\s]+/,""),i=s.match(Cu)}return[n.join(";"),s]},Su=t=>{if(t!==void 0&&!Array.isArray(t))throw new TypeError("The parameterDescriptors property of given value for processorCtor is not an array.")},Au=t=>{if(!Lv(t))throw new TypeError("The given value for processorCtor should be a constructor.");if(t.prototype===null||typeof t.prototype!="object")throw new TypeError("The given value for processorCtor should have a prototype.")},Ov=(t,e,n,s,i,r,o,a,c,l,u,h,d)=>{let f=0;return(p,m,g={credentials:"omit"})=>{const v=u.get(p);if(v!==void 0&&v.has(m))return Promise.resolve();const _=l.get(p);if(_!==void 0){const b=_.get(m);if(b!==void 0)return b}const C=r(p),S=C.audioWorklet===void 0?i(m).then(([b,w])=>{const[x,y]=xu(b,w),M=`${x};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${y}
})})(window,'_AWGS')`;return n(M)}).then(()=>{const b=d._AWGS.pop();if(b===void 0)throw new SyntaxError;s(C.currentTime,C.sampleRate,()=>b(class{},void 0,(w,x)=>{if(w.trim()==="")throw e();const y=Ia.get(C);if(y!==void 0){if(y.has(w))throw e();Au(x),Su(x.parameterDescriptors),y.set(w,x)}else Au(x),Su(x.parameterDescriptors),Ia.set(C,new Map([[w,x]]))},C.sampleRate,void 0,void 0))}):Promise.all([i(m),Promise.resolve(t(h,h))]).then(([[b,w],x])=>{const y=f+1;f=y;const[M,E]=xu(b,w),O=`${M};((AudioWorkletProcessor,registerProcessor)=>{${E}
})(${x?"AudioWorkletProcessor":"class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}"},(n,p)=>registerProcessor(n,class extends p{${x?"":"__c = (a) => a.forEach(e=>this.__b.add(e.buffer));"}process(i,o,p){${x?"":"i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));"}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${y}',class extends AudioWorkletProcessor{process(){return !1}})`,q=new Blob([O],{type:"application/javascript; charset=utf-8"}),N=URL.createObjectURL(q);return C.audioWorklet.addModule(N,g).then(()=>{if(a(C))return C;const z=o(C);return z.audioWorklet.addModule(N,g).then(()=>z)}).then(z=>{if(c===null)throw new SyntaxError;try{new c(z,`__sac${y}`)}catch{throw new SyntaxError}}).finally(()=>URL.revokeObjectURL(N))});return _===void 0?l.set(p,new Map([[m,S]])):_.set(m,S),S.then(()=>{const b=u.get(p);b===void 0?u.set(p,new Set([m])):b.add(m)}).finally(()=>{const b=l.get(p);b!==void 0&&b.delete(m)}),S}},ht=(t,e)=>{const n=t.get(e);if(n===void 0)throw new Error("A value with the given key could not be found.");return n},Xr=(t,e)=>{const n=Array.from(t).filter(e);if(n.length>1)throw Error("More than one element was found.");if(n.length===0)throw Error("No element was found.");const[s]=n;return t.delete(s),s},Gf=(t,e,n,s)=>{const i=ht(t,e),r=Xr(i,o=>o[0]===n&&o[1]===s);return i.size===0&&t.delete(e),r},Ci=t=>ht(Wf,t),fs=t=>{if(ds.has(t))throw new Error("The AudioNode is already stored.");ds.add(t),Ci(t).forEach(e=>e(!0))},Hf=t=>"port"in t,xi=t=>{if(!ds.has(t))throw new Error("The AudioNode is not stored.");ds.delete(t),Ci(t).forEach(e=>e(!1))},Oa=(t,e)=>{!Hf(t)&&e.every(n=>n.size===0)&&xi(t)},Dv=(t,e,n,s,i,r,o,a,c,l,u,h,d)=>{const f=new WeakMap;return(p,m,g,v,_)=>{const{activeInputs:C,passiveInputs:S}=r(m),{outputs:b}=r(p),w=a(p),x=y=>{const M=c(m),E=c(p);if(y){const T=Gf(S,p,g,v);t(C,p,T,!1),!_&&!h(p)&&n(E,M,g,v),d(m)&&fs(m)}else{const T=s(C,p,g,v);e(S,v,T,!1),!_&&!h(p)&&i(E,M,g,v);const A=o(m);if(A===0)u(m)&&Oa(m,C);else{const D=f.get(m);D!==void 0&&clearTimeout(D),f.set(m,setTimeout(()=>{u(m)&&Oa(m,C)},A*1e3))}}};return l(b,[m,g,v],y=>y[0]===m&&y[1]===g&&y[2]===v,!0)?(w.add(x),u(p)?t(C,p,[g,v,x],!0):e(S,v,[p,g,x],!0),!0):!1}},Nv=t=>(e,n,[s,i,r],o)=>{const a=e.get(s);a===void 0?e.set(s,new Set([[i,n,r]])):t(a,[i,n,r],c=>c[0]===i&&c[1]===n,o)},zv=t=>(e,n)=>{const s=t(e,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});n.connect(s).connect(e.destination);const i=()=>{n.removeEventListener("ended",i),n.disconnect(s),s.disconnect()};n.addEventListener("ended",i)},Pv=t=>(e,n)=>{t(e).add(n)},Rv={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",fftSize:2048,maxDecibels:-30,minDecibels:-100,smoothingTimeConstant:.8},$v=(t,e,n,s,i,r)=>class extends t{constructor(a,c){const l=i(a),u={...Rv,...c},h=s(l,u),d=r(l)?e():null;super(a,!1,h,d),this._nativeAnalyserNode=h}get fftSize(){return this._nativeAnalyserNode.fftSize}set fftSize(a){this._nativeAnalyserNode.fftSize=a}get frequencyBinCount(){return this._nativeAnalyserNode.frequencyBinCount}get maxDecibels(){return this._nativeAnalyserNode.maxDecibels}set maxDecibels(a){const c=this._nativeAnalyserNode.maxDecibels;if(this._nativeAnalyserNode.maxDecibels=a,!(a>this._nativeAnalyserNode.minDecibels))throw this._nativeAnalyserNode.maxDecibels=c,n()}get minDecibels(){return this._nativeAnalyserNode.minDecibels}set minDecibels(a){const c=this._nativeAnalyserNode.minDecibels;if(this._nativeAnalyserNode.minDecibels=a,!(this._nativeAnalyserNode.maxDecibels>a))throw this._nativeAnalyserNode.minDecibels=c,n()}get smoothingTimeConstant(){return this._nativeAnalyserNode.smoothingTimeConstant}set smoothingTimeConstant(a){this._nativeAnalyserNode.smoothingTimeConstant=a}getByteFrequencyData(a){this._nativeAnalyserNode.getByteFrequencyData(a)}getByteTimeDomainData(a){this._nativeAnalyserNode.getByteTimeDomainData(a)}getFloatFrequencyData(a){this._nativeAnalyserNode.getFloatFrequencyData(a)}getFloatTimeDomainData(a){this._nativeAnalyserNode.getFloatTimeDomainData(a)}},Oe=(t,e)=>t.context===e,Bv=(t,e,n)=>()=>{const s=new WeakMap,i=async(r,o)=>{let a=e(r);if(!Oe(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,fftSize:a.fftSize,maxDecibels:a.maxDecibels,minDecibels:a.minDecibels,smoothingTimeConstant:a.smoothingTimeConstant};a=t(o,l)}return s.set(o,a),await n(r,o,a),a};return{render(r,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):i(r,o)}}},xr=t=>{try{t.copyToChannel(new Float32Array(1),0,-1)}catch{return!1}return!0},xt=()=>new DOMException("","IndexSizeError"),kc=t=>{t.getChannelData=(e=>n=>{try{return e.call(t,n)}catch(s){throw s.code===12?xt():s}})(t.getChannelData)},Vv={numberOfChannels:1},qv=(t,e,n,s,i,r,o,a)=>{let c=null;return class Yf{constructor(u){if(i===null)throw new Error("Missing the native OfflineAudioContext constructor.");const{length:h,numberOfChannels:d,sampleRate:f}={...Vv,...u};c===null&&(c=new i(1,1,44100));const p=s!==null&&e(r,r)?new s({length:h,numberOfChannels:d,sampleRate:f}):c.createBuffer(d,h,f);if(p.numberOfChannels===0)throw n();return typeof p.copyFromChannel!="function"?(o(p),kc(p)):e(xr,()=>xr(p))||a(p),t.add(p),p}static[Symbol.hasInstance](u){return u!==null&&typeof u=="object"&&Object.getPrototypeOf(u)===Yf.prototype||t.has(u)}}},Ve=-34028234663852886e22,Ne=-Ve,Ot=t=>ds.has(t),jv={buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1},Wv=(t,e,n,s,i,r,o,a)=>class extends t{constructor(l,u){const h=r(l),d={...jv,...u},f=i(h,d),p=o(h),m=p?e():null;super(l,!1,f,m),this._audioBufferSourceNodeRenderer=m,this._isBufferNullified=!1,this._isBufferSet=d.buffer!==null,this._nativeAudioBufferSourceNode=f,this._onended=null,this._playbackRate=n(this,p,f.playbackRate,Ne,Ve)}get buffer(){return this._isBufferNullified?null:this._nativeAudioBufferSourceNode.buffer}set buffer(l){if(this._nativeAudioBufferSourceNode.buffer=l,l!==null){if(this._isBufferSet)throw s();this._isBufferSet=!0}}get loop(){return this._nativeAudioBufferSourceNode.loop}set loop(l){this._nativeAudioBufferSourceNode.loop=l}get loopEnd(){return this._nativeAudioBufferSourceNode.loopEnd}set loopEnd(l){this._nativeAudioBufferSourceNode.loopEnd=l}get loopStart(){return this._nativeAudioBufferSourceNode.loopStart}set loopStart(l){this._nativeAudioBufferSourceNode.loopStart=l}get onended(){return this._onended}set onended(l){const u=typeof l=="function"?a(this,l):null;this._nativeAudioBufferSourceNode.onended=u;const h=this._nativeAudioBufferSourceNode.onended;this._onended=h!==null&&h===u?l:h}get playbackRate(){return this._playbackRate}start(l=0,u=0,h){if(this._nativeAudioBufferSourceNode.start(l,u,h),this._audioBufferSourceNodeRenderer!==null&&(this._audioBufferSourceNodeRenderer.start=h===void 0?[l,u]:[l,u,h]),this.context.state!=="closed"){fs(this);const d=()=>{this._nativeAudioBufferSourceNode.removeEventListener("ended",d),Ot(this)&&xi(this)};this._nativeAudioBufferSourceNode.addEventListener("ended",d)}}stop(l=0){this._nativeAudioBufferSourceNode.stop(l),this._audioBufferSourceNodeRenderer!==null&&(this._audioBufferSourceNodeRenderer.stop=l)}},Uv=(t,e,n,s,i)=>()=>{const r=new WeakMap;let o=null,a=null;const c=async(l,u)=>{let h=n(l);const d=Oe(h,u);if(!d){const f={buffer:h.buffer,channelCount:h.channelCount,channelCountMode:h.channelCountMode,channelInterpretation:h.channelInterpretation,loop:h.loop,loopEnd:h.loopEnd,loopStart:h.loopStart,playbackRate:h.playbackRate.value};h=e(u,f),o!==null&&h.start(...o),a!==null&&h.stop(a)}return r.set(u,h),d?await t(u,l.playbackRate,h.playbackRate):await s(u,l.playbackRate,h.playbackRate),await i(l,u,h),h};return{set start(l){o=l},set stop(l){a=l},render(l,u){const h=r.get(u);return h!==void 0?Promise.resolve(h):c(l,u)}}},Gv=t=>"playbackRate"in t,Hv=t=>"frequency"in t&&"gain"in t,Yv=t=>"offset"in t,Xv=t=>!("frequency"in t)&&"gain"in t,Kv=t=>"detune"in t&&"frequency"in t&&!("gain"in t),Zv=t=>"pan"in t,ze=t=>ht(qf,t),Si=t=>ht(jf,t),Da=(t,e)=>{const{activeInputs:n}=ze(t);n.forEach(i=>i.forEach(([r])=>{e.includes(t)||Da(r,[...e,t])}));const s=Gv(t)?[t.playbackRate]:Hf(t)?Array.from(t.parameters.values()):Hv(t)?[t.Q,t.detune,t.frequency,t.gain]:Yv(t)?[t.offset]:Xv(t)?[t.gain]:Kv(t)?[t.detune,t.frequency]:Zv(t)?[t.pan]:[];for(const i of s){const r=Si(i);r!==void 0&&r.activeInputs.forEach(([o])=>Da(o,e))}Ot(t)&&xi(t)},Xf=t=>{Da(t.destination,[])},Qv=t=>t===void 0||typeof t=="number"||typeof t=="string"&&(t==="balanced"||t==="interactive"||t==="playback"),Jv=(t,e,n,s,i,r,o,a,c)=>class extends t{constructor(u={}){if(c===null)throw new Error("Missing the native AudioContext constructor.");let h;try{h=new c(u)}catch(p){throw p.code===12&&p.message==="sampleRate is not in range"?n():p}if(h===null)throw s();if(!Qv(u.latencyHint))throw new TypeError(`The provided value '${u.latencyHint}' is not a valid enum value of type AudioContextLatencyCategory.`);if(u.sampleRate!==void 0&&h.sampleRate!==u.sampleRate)throw n();super(h,2);const{latencyHint:d}=u,{sampleRate:f}=h;if(this._baseLatency=typeof h.baseLatency=="number"?h.baseLatency:d==="balanced"?512/f:d==="interactive"||d===void 0?256/f:d==="playback"?1024/f:Math.max(2,Math.min(128,Math.round(d*f/128)))*128/f,this._nativeAudioContext=h,c.name==="webkitAudioContext"?(this._nativeGainNode=h.createGain(),this._nativeOscillatorNode=h.createOscillator(),this._nativeGainNode.gain.value=1e-37,this._nativeOscillatorNode.connect(this._nativeGainNode).connect(h.destination),this._nativeOscillatorNode.start()):(this._nativeGainNode=null,this._nativeOscillatorNode=null),this._state=null,h.state==="running"){this._state="suspended";const p=()=>{this._state==="suspended"&&(this._state=null),h.removeEventListener("statechange",p)};h.addEventListener("statechange",p)}}get baseLatency(){return this._baseLatency}get state(){return this._state!==null?this._state:this._nativeAudioContext.state}close(){return this.state==="closed"?this._nativeAudioContext.close().then(()=>{throw e()}):(this._state==="suspended"&&(this._state=null),this._nativeAudioContext.close().then(()=>{this._nativeGainNode!==null&&this._nativeOscillatorNode!==null&&(this._nativeOscillatorNode.stop(),this._nativeGainNode.disconnect(),this._nativeOscillatorNode.disconnect()),Xf(this)}))}createMediaElementSource(u){return new i(this,{mediaElement:u})}createMediaStreamDestination(){return new r(this)}createMediaStreamSource(u){return new o(this,{mediaStream:u})}createMediaStreamTrackSource(u){return new a(this,{mediaStreamTrack:u})}resume(){return this._state==="suspended"?new Promise((u,h)=>{const d=()=>{this._nativeAudioContext.removeEventListener("statechange",d),this._nativeAudioContext.state==="running"?u():this.resume().then(u,h)};this._nativeAudioContext.addEventListener("statechange",d)}):this._nativeAudioContext.resume().catch(u=>{throw u===void 0||u.code===15?e():u})}suspend(){return this._nativeAudioContext.suspend().catch(u=>{throw u===void 0?e():u})}},eb=(t,e,n,s,i,r,o,a)=>class extends t{constructor(l,u){const h=r(l),d=o(h),f=i(h,u,d),p=d?e(a):null;super(l,!1,f,p),this._isNodeOfNativeOfflineAudioContext=d,this._nativeAudioDestinationNode=f}get channelCount(){return this._nativeAudioDestinationNode.channelCount}set channelCount(l){if(this._isNodeOfNativeOfflineAudioContext)throw s();if(l>this._nativeAudioDestinationNode.maxChannelCount)throw n();this._nativeAudioDestinationNode.channelCount=l}get channelCountMode(){return this._nativeAudioDestinationNode.channelCountMode}set channelCountMode(l){if(this._isNodeOfNativeOfflineAudioContext)throw s();this._nativeAudioDestinationNode.channelCountMode=l}get maxChannelCount(){return this._nativeAudioDestinationNode.maxChannelCount}},tb=t=>{const e=new WeakMap,n=async(s,i)=>{const r=i.destination;return e.set(i,r),await t(s,i,r),r};return{render(s,i){const r=e.get(i);return r!==void 0?Promise.resolve(r):n(s,i)}}},nb=(t,e,n,s,i,r,o,a)=>(c,l)=>{const u=l.listener,h=()=>{const b=new Float32Array(1),w=e(l,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:9}),x=o(l);let y=!1,M=[0,0,-1,0,1,0],E=[0,0,0];const T=()=>{if(y)return;y=!0;const q=s(l,256,9,0);q.onaudioprocess=({inputBuffer:N})=>{const z=[r(N,b,0),r(N,b,1),r(N,b,2),r(N,b,3),r(N,b,4),r(N,b,5)];z.some((j,H)=>j!==M[H])&&(u.setOrientation(...z),M=z);const Y=[r(N,b,6),r(N,b,7),r(N,b,8)];Y.some((j,H)=>j!==E[H])&&(u.setPosition(...Y),E=Y)},w.connect(q)},A=q=>N=>{N!==M[q]&&(M[q]=N,u.setOrientation(...M))},D=q=>N=>{N!==E[q]&&(E[q]=N,u.setPosition(...E))},O=(q,N,z)=>{const Y=n(l,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:N});Y.connect(w,0,q),Y.start(),Object.defineProperty(Y.offset,"defaultValue",{get(){return N}});const j=t({context:c},x,Y.offset,Ne,Ve);return a(j,"value",H=>()=>H.call(j),H=>U=>{try{H.call(j,U)}catch(se){if(se.code!==9)throw se}T(),x&&z(U)}),j.cancelAndHoldAtTime=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.cancelAndHoldAtTime),j.cancelScheduledValues=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.cancelScheduledValues),j.exponentialRampToValueAtTime=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.exponentialRampToValueAtTime),j.linearRampToValueAtTime=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.linearRampToValueAtTime),j.setTargetAtTime=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.setTargetAtTime),j.setValueAtTime=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.setValueAtTime),j.setValueCurveAtTime=(H=>x?()=>{throw i()}:(...U)=>{const se=H.apply(j,U);return T(),se})(j.setValueCurveAtTime),j};return{forwardX:O(0,0,A(0)),forwardY:O(1,0,A(1)),forwardZ:O(2,-1,A(2)),positionX:O(6,0,D(0)),positionY:O(7,0,D(1)),positionZ:O(8,0,D(2)),upX:O(3,0,A(3)),upY:O(4,1,A(4)),upZ:O(5,0,A(5))}},{forwardX:d,forwardY:f,forwardZ:p,positionX:m,positionY:g,positionZ:v,upX:_,upY:C,upZ:S}=u.forwardX===void 0?h():u;return{get forwardX(){return d},get forwardY(){return f},get forwardZ(){return p},get positionX(){return m},get positionY(){return g},get positionZ(){return v},get upX(){return _},get upY(){return C},get upZ(){return S}}},Sr=t=>"context"in t,Ai=t=>Sr(t[0]),Wn=(t,e,n,s)=>{for(const i of t)if(n(i)){if(s)return!1;throw Error("The set contains at least one similar element.")}return t.add(e),!0},Tu=(t,e,[n,s],i)=>{Wn(t,[e,n,s],r=>r[0]===e&&r[1]===n,i)},ku=(t,[e,n,s],i)=>{const r=t.get(e);r===void 0?t.set(e,new Set([[n,s]])):Wn(r,[n,s],o=>o[0]===n,i)},xs=t=>"inputs"in t,Ar=(t,e,n,s)=>{if(xs(e)){const i=e.inputs[s];return t.connect(i,n,0),[i,n,0]}return t.connect(e,n,s),[e,n,s]},Kf=(t,e,n)=>{for(const s of t)if(s[0]===e&&s[1]===n)return t.delete(s),s;return null},sb=(t,e,n)=>Xr(t,s=>s[0]===e&&s[1]===n),Zf=(t,e)=>{if(!Ci(t).delete(e))throw new Error("Missing the expected event listener.")},Qf=(t,e,n)=>{const s=ht(t,e),i=Xr(s,r=>r[0]===n);return s.size===0&&t.delete(e),i},Tr=(t,e,n,s)=>{xs(e)?t.disconnect(e.inputs[s],n,0):t.disconnect(e,n,s)},he=t=>ht(Ac,t),oi=t=>ht(Tc,t),zn=t=>Fa.has(t),rr=t=>!ds.has(t),Eu=(t,e)=>new Promise(n=>{if(e!==null)n(!0);else{const s=t.createScriptProcessor(256,1,1),i=t.createGain(),r=t.createBuffer(1,2,44100),o=r.getChannelData(0);o[0]=1,o[1]=1;const a=t.createBufferSource();a.buffer=r,a.loop=!0,a.connect(s).connect(t.destination),a.connect(i),a.disconnect(i),s.onaudioprocess=c=>{const l=c.inputBuffer.getChannelData(0);Array.prototype.some.call(l,u=>u===1)?n(!0):n(!1),a.stop(),s.onaudioprocess=null,a.disconnect(s),s.disconnect(t.destination)},a.start()}}),Io=(t,e)=>{const n=new Map;for(const s of t)for(const i of s){const r=n.get(i);n.set(i,r===void 0?1:r+1)}n.forEach((s,i)=>e(i,s))},kr=t=>"context"in t,ib=t=>{const e=new Map;t.connect=(n=>(s,i=0,r=0)=>{const o=kr(s)?n(s,i,r):n(s,i),a=e.get(s);return a===void 0?e.set(s,[{input:r,output:i}]):a.every(c=>c.input!==r||c.output!==i)&&a.push({input:r,output:i}),o})(t.connect.bind(t)),t.disconnect=(n=>(s,i,r)=>{if(n.apply(t),s===void 0)e.clear();else if(typeof s=="number")for(const[o,a]of e){const c=a.filter(l=>l.output!==s);c.length===0?e.delete(o):e.set(o,c)}else if(e.has(s))if(i===void 0)e.delete(s);else{const o=e.get(s);if(o!==void 0){const a=o.filter(c=>c.output!==i&&(c.input!==r||r===void 0));a.length===0?e.delete(s):e.set(s,a)}}for(const[o,a]of e)a.forEach(c=>{kr(o)?t.connect(o,c.output,c.input):t.connect(o,c.output)})})(t.disconnect)},rb=(t,e,n,s)=>{const{activeInputs:i,passiveInputs:r}=Si(e),{outputs:o}=ze(t),a=Ci(t),c=l=>{const u=he(t),h=oi(e);if(l){const d=Qf(r,t,n);Tu(i,t,d,!1),!s&&!zn(t)&&u.connect(h,n)}else{const d=sb(i,t,n);ku(r,d,!1),!s&&!zn(t)&&u.disconnect(h,n)}};return Wn(o,[e,n],l=>l[0]===e&&l[1]===n,!0)?(a.add(c),Ot(t)?Tu(i,t,[n,c],!0):ku(r,[t,n,c],!0),!0):!1},ob=(t,e,n,s)=>{const{activeInputs:i,passiveInputs:r}=ze(e),o=Kf(i[s],t,n);return o===null?[Gf(r,t,n,s)[2],!1]:[o[2],!0]},ab=(t,e,n)=>{const{activeInputs:s,passiveInputs:i}=Si(e),r=Kf(s,t,n);return r===null?[Qf(i,t,n)[1],!1]:[r[2],!0]},Ec=(t,e,n,s,i)=>{const[r,o]=ob(t,n,s,i);if(r!==null&&(Zf(t,r),o&&!e&&!zn(t)&&Tr(he(t),he(n),s,i)),Ot(n)){const{activeInputs:a}=ze(n);Oa(n,a)}},Mc=(t,e,n,s)=>{const[i,r]=ab(t,n,s);i!==null&&(Zf(t,i),r&&!e&&!zn(t)&&he(t).disconnect(oi(n),s))},cb=(t,e)=>{const n=ze(t),s=[];for(const i of n.outputs)Ai(i)?Ec(t,e,...i):Mc(t,e,...i),s.push(i[0]);return n.outputs.clear(),s},lb=(t,e,n)=>{const s=ze(t),i=[];for(const r of s.outputs)r[1]===n&&(Ai(r)?Ec(t,e,...r):Mc(t,e,...r),i.push(r[0]),s.outputs.delete(r));return i},ub=(t,e,n,s,i)=>{const r=ze(t);return Array.from(r.outputs).filter(o=>o[0]===n&&(s===void 0||o[1]===s)&&(i===void 0||o[2]===i)).map(o=>(Ai(o)?Ec(t,e,...o):Mc(t,e,...o),r.outputs.delete(o),o[0]))},hb=(t,e,n,s,i,r,o,a,c,l,u,h,d,f,p,m)=>class extends l{constructor(v,_,C,S){super(C),this._context=v,this._nativeAudioNode=C;const b=u(v);h(b)&&n(Eu,()=>Eu(b,m))!==!0&&ib(C),Ac.set(this,C),Wf.set(this,new Set),v.state!=="closed"&&_&&fs(this),t(this,S,C)}get channelCount(){return this._nativeAudioNode.channelCount}set channelCount(v){this._nativeAudioNode.channelCount=v}get channelCountMode(){return this._nativeAudioNode.channelCountMode}set channelCountMode(v){this._nativeAudioNode.channelCountMode=v}get channelInterpretation(){return this._nativeAudioNode.channelInterpretation}set channelInterpretation(v){this._nativeAudioNode.channelInterpretation=v}get context(){return this._context}get numberOfInputs(){return this._nativeAudioNode.numberOfInputs}get numberOfOutputs(){return this._nativeAudioNode.numberOfOutputs}connect(v,_=0,C=0){if(_<0||_>=this._nativeAudioNode.numberOfOutputs)throw i();const S=u(this._context),b=p(S);if(d(v)||f(v))throw r();if(Sr(v)){const y=he(v);try{const E=Ar(this._nativeAudioNode,y,_,C),T=rr(this);(b||T)&&this._nativeAudioNode.disconnect(...E),this.context.state!=="closed"&&!T&&rr(v)&&fs(v)}catch(E){throw E.code===12?r():E}if(e(this,v,_,C,b)){const E=c([this],v);Io(E,s(b))}return v}const w=oi(v);if(w.name==="playbackRate"&&w.maxValue===1024)throw o();try{this._nativeAudioNode.connect(w,_),(b||rr(this))&&this._nativeAudioNode.disconnect(w,_)}catch(y){throw y.code===12?r():y}if(rb(this,v,_,b)){const y=c([this],v);Io(y,s(b))}}disconnect(v,_,C){let S;const b=u(this._context),w=p(b);if(v===void 0)S=cb(this,w);else if(typeof v=="number"){if(v<0||v>=this.numberOfOutputs)throw i();S=lb(this,w,v)}else{if(_!==void 0&&(_<0||_>=this.numberOfOutputs)||Sr(v)&&C!==void 0&&(C<0||C>=v.numberOfInputs))throw i();if(S=ub(this,w,v,_,C),S.length===0)throw r()}for(const x of S){const y=c([this],x);Io(y,a)}}},db=(t,e,n,s,i,r,o,a,c,l,u,h,d)=>(f,p,m,g=null,v=null)=>{const _=m.value,C=new Cv(_),S=p?s(C):null,b={get defaultValue(){return _},get maxValue(){return g===null?m.maxValue:g},get minValue(){return v===null?m.minValue:v},get value(){return m.value},set value(w){m.value=w,b.setValueAtTime(w,f.context.currentTime)},cancelAndHoldAtTime(w){if(typeof m.cancelAndHoldAtTime=="function")S===null&&C.flush(f.context.currentTime),C.add(i(w)),m.cancelAndHoldAtTime(w);else{const x=Array.from(C).pop();S===null&&C.flush(f.context.currentTime),C.add(i(w));const y=Array.from(C).pop();m.cancelScheduledValues(w),x!==y&&y!==void 0&&(y.type==="exponentialRampToValue"?m.exponentialRampToValueAtTime(y.value,y.endTime):y.type==="linearRampToValue"?m.linearRampToValueAtTime(y.value,y.endTime):y.type==="setValue"?m.setValueAtTime(y.value,y.startTime):y.type==="setValueCurve"&&m.setValueCurveAtTime(y.values,y.startTime,y.duration))}return b},cancelScheduledValues(w){return S===null&&C.flush(f.context.currentTime),C.add(r(w)),m.cancelScheduledValues(w),b},exponentialRampToValueAtTime(w,x){if(w===0)throw new RangeError;if(!Number.isFinite(x)||x<0)throw new RangeError;const y=f.context.currentTime;return S===null&&C.flush(y),Array.from(C).length===0&&(C.add(l(_,y)),m.setValueAtTime(_,y)),C.add(o(w,x)),m.exponentialRampToValueAtTime(w,x),b},linearRampToValueAtTime(w,x){const y=f.context.currentTime;return S===null&&C.flush(y),Array.from(C).length===0&&(C.add(l(_,y)),m.setValueAtTime(_,y)),C.add(a(w,x)),m.linearRampToValueAtTime(w,x),b},setTargetAtTime(w,x,y){return S===null&&C.flush(f.context.currentTime),C.add(c(w,x,y)),m.setTargetAtTime(w,x,y),b},setValueAtTime(w,x){return S===null&&C.flush(f.context.currentTime),C.add(l(w,x)),m.setValueAtTime(w,x),b},setValueCurveAtTime(w,x,y){const M=w instanceof Float32Array?w:new Float32Array(w);if(h!==null&&h.name==="webkitAudioContext"){const E=x+y,T=f.context.sampleRate,A=Math.ceil(x*T),D=Math.floor(E*T),O=D-A,q=new Float32Array(O);for(let z=0;z<O;z+=1){const Y=(M.length-1)/y*((A+z)/T-x),j=Math.floor(Y),H=Math.ceil(Y);q[z]=j===H?M[j]:(1-(Y-j))*M[j]+(1-(H-Y))*M[H]}S===null&&C.flush(f.context.currentTime),C.add(u(q,x,y)),m.setValueCurveAtTime(q,x,y);const N=D/T;N<E&&d(b,q[q.length-1],N),d(b,M[M.length-1],E)}else S===null&&C.flush(f.context.currentTime),C.add(u(M,x,y)),m.setValueCurveAtTime(M,x,y);return b}};return n.set(b,m),e.set(b,f),t(b,S),b},fb=t=>({replay(e){for(const n of t)if(n.type==="exponentialRampToValue"){const{endTime:s,value:i}=n;e.exponentialRampToValueAtTime(i,s)}else if(n.type==="linearRampToValue"){const{endTime:s,value:i}=n;e.linearRampToValueAtTime(i,s)}else if(n.type==="setTarget"){const{startTime:s,target:i,timeConstant:r}=n;e.setTargetAtTime(i,s,r)}else if(n.type==="setValue"){const{startTime:s,value:i}=n;e.setValueAtTime(i,s)}else if(n.type==="setValueCurve"){const{duration:s,startTime:i,values:r}=n;e.setValueCurveAtTime(r,i,s)}else throw new Error("Can't apply an unknown automation.")}});class Jf{constructor(e){this._map=new Map(e)}get size(){return this._map.size}entries(){return this._map.entries()}forEach(e,n=null){return this._map.forEach((s,i)=>e.call(n,s,i,this))}get(e){return this._map.get(e)}has(e){return this._map.has(e)}keys(){return this._map.keys()}values(){return this._map.values()}}const pb={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:1,numberOfOutputs:1,parameterData:{},processorOptions:{}},mb=(t,e,n,s,i,r,o,a,c,l,u,h,d,f)=>class extends e{constructor(m,g,v){var _;const C=a(m),S=c(C),b=u({...pb,...v});d(b);const w=Ia.get(C),x=w==null?void 0:w.get(g),y=S||C.state!=="closed"?C:(_=o(C))!==null&&_!==void 0?_:C,M=i(y,S?null:m.baseLatency,l,g,x,b),E=S?s(g,b,x):null;super(m,!0,M,E);const T=[];M.parameters.forEach((D,O)=>{const q=n(this,S,D);T.push([O,q])}),this._nativeAudioWorkletNode=M,this._onprocessorerror=null,this._parameters=new Jf(T),S&&t(C,this);const{activeInputs:A}=r(this);h(M,A)}get onprocessorerror(){return this._onprocessorerror}set onprocessorerror(m){const g=typeof m=="function"?f(this,m):null;this._nativeAudioWorkletNode.onprocessorerror=g;const v=this._nativeAudioWorkletNode.onprocessorerror;this._onprocessorerror=v!==null&&v===g?m:v}get parameters(){return this._parameters===null?this._nativeAudioWorkletNode.parameters:this._parameters}get port(){return this._nativeAudioWorkletNode.port}};function Er(t,e,n,s,i){if(typeof t.copyFromChannel=="function")e[n].byteLength===0&&(e[n]=new Float32Array(128)),t.copyFromChannel(e[n],s,i);else{const r=t.getChannelData(s);if(e[n].byteLength===0)e[n]=r.slice(i,i+128);else{const o=new Float32Array(r.buffer,i*Float32Array.BYTES_PER_ELEMENT,128);e[n].set(o)}}}const ep=(t,e,n,s,i)=>{typeof t.copyToChannel=="function"?e[n].byteLength!==0&&t.copyToChannel(e[n],s,i):e[n].byteLength!==0&&t.getChannelData(s).set(e[n],i)},Mr=(t,e)=>{const n=[];for(let s=0;s<t;s+=1){const i=[],r=typeof e=="number"?e:e[s];for(let o=0;o<r;o+=1)i.push(new Float32Array(128));n.push(i)}return n},gb=(t,e)=>{const n=ht(La,t),s=he(e);return ht(n,s)},vb=async(t,e,n,s,i,r,o)=>{const a=e===null?Math.ceil(t.context.length/128)*128:e.length,c=s.channelCount*s.numberOfInputs,l=i.reduce((g,v)=>g+v,0),u=l===0?null:n.createBuffer(l,a,n.sampleRate);if(r===void 0)throw new Error("Missing the processor constructor.");const h=ze(t),d=await gb(n,t),f=Mr(s.numberOfInputs,s.channelCount),p=Mr(s.numberOfOutputs,i),m=Array.from(t.parameters.keys()).reduce((g,v)=>({...g,[v]:new Float32Array(128)}),{});for(let g=0;g<a;g+=128){if(s.numberOfInputs>0&&e!==null)for(let v=0;v<s.numberOfInputs;v+=1)for(let _=0;_<s.channelCount;_+=1)Er(e,f[v],_,_,g);r.parameterDescriptors!==void 0&&e!==null&&r.parameterDescriptors.forEach(({name:v},_)=>{Er(e,m,v,c+_,g)});for(let v=0;v<s.numberOfInputs;v+=1)for(let _=0;_<i[v];_+=1)p[v][_].byteLength===0&&(p[v][_]=new Float32Array(128));try{const v=f.map((C,S)=>h.activeInputs[S].size===0?[]:C),_=o(g/n.sampleRate,n.sampleRate,()=>d.process(v,p,m));if(u!==null)for(let C=0,S=0;C<s.numberOfOutputs;C+=1){for(let b=0;b<i[C];b+=1)ep(u,p[C],b,S+b,g);S+=i[C]}if(!_)break}catch(v){t.dispatchEvent(new ErrorEvent("processorerror",{colno:v.colno,filename:v.filename,lineno:v.lineno,message:v.message}));break}}return u},bb=(t,e,n,s,i,r,o,a,c,l,u,h,d,f,p,m)=>(g,v,_)=>{const C=new WeakMap;let S=null;const b=async(w,x)=>{let y=u(w),M=null;const E=Oe(y,x),T=Array.isArray(v.outputChannelCount)?v.outputChannelCount:Array.from(v.outputChannelCount);if(h===null){const A=T.reduce((N,z)=>N+z,0),D=i(x,{channelCount:Math.max(1,A),channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:Math.max(1,A)}),O=[];for(let N=0;N<w.numberOfOutputs;N+=1)O.push(s(x,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:T[N]}));const q=o(x,{channelCount:v.channelCount,channelCountMode:v.channelCountMode,channelInterpretation:v.channelInterpretation,gain:1});q.connect=e.bind(null,O),q.disconnect=c.bind(null,O),M=[D,O,q]}else E||(y=new h(x,g));if(C.set(x,M===null?y:M[2]),M!==null){if(S===null){if(_===void 0)throw new Error("Missing the processor constructor.");if(d===null)throw new Error("Missing the native OfflineAudioContext constructor.");const z=w.channelCount*w.numberOfInputs,Y=_.parameterDescriptors===void 0?0:_.parameterDescriptors.length,j=z+Y;S=vb(w,j===0?null:await(async()=>{const U=new d(j,Math.ceil(w.context.length/128)*128,x.sampleRate),se=[],Ue=[];for(let de=0;de<v.numberOfInputs;de+=1)se.push(o(U,{channelCount:v.channelCount,channelCountMode:v.channelCountMode,channelInterpretation:v.channelInterpretation,gain:1})),Ue.push(i(U,{channelCount:v.channelCount,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:v.channelCount}));const Ge=await Promise.all(Array.from(w.parameters.values()).map(async de=>{const De=r(U,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:de.value});return await f(U,de,De.offset),De})),Z=s(U,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:Math.max(1,z+Y)});for(let de=0;de<v.numberOfInputs;de+=1){se[de].connect(Ue[de]);for(let De=0;De<v.channelCount;De+=1)Ue[de].connect(Z,De,de*v.channelCount+De)}for(const[de,De]of Ge.entries())De.connect(Z,0,z+de),De.start(0);return Z.connect(U.destination),await Promise.all(se.map(de=>p(w,U,de))),m(U)})(),x,v,T,_,l)}const A=await S,D=n(x,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),[O,q,N]=M;A!==null&&(D.buffer=A,D.start(0)),D.connect(O);for(let z=0,Y=0;z<w.numberOfOutputs;z+=1){const j=q[z];for(let H=0;H<T[z];H+=1)O.connect(j,Y+H,H);Y+=T[z]}return N}if(E)for(const[A,D]of w.parameters.entries())await t(x,D,y.parameters.get(A));else for(const[A,D]of w.parameters.entries())await f(x,D,y.parameters.get(A));return await p(w,x,y),y};return{render(w,x){a(x,w);const y=C.get(x);return y!==void 0?Promise.resolve(y):b(w,x)}}},yb=(t,e,n,s,i,r,o,a,c,l,u,h,d,f,p,m,g,v,_,C)=>class extends p{constructor(b,w){super(b,w),this._nativeContext=b,this._audioWorklet=t===void 0?void 0:{addModule:(x,y)=>t(this,x,y)}}get audioWorklet(){return this._audioWorklet}createAnalyser(){return new e(this)}createBiquadFilter(){return new i(this)}createBuffer(b,w,x){return new n({length:w,numberOfChannels:b,sampleRate:x})}createBufferSource(){return new s(this)}createChannelMerger(b=6){return new r(this,{numberOfInputs:b})}createChannelSplitter(b=6){return new o(this,{numberOfOutputs:b})}createConstantSource(){return new a(this)}createConvolver(){return new c(this)}createDelay(b=1){return new u(this,{maxDelayTime:b})}createDynamicsCompressor(){return new h(this)}createGain(){return new d(this)}createIIRFilter(b,w){return new f(this,{feedback:w,feedforward:b})}createOscillator(){return new m(this)}createPanner(){return new g(this)}createPeriodicWave(b,w,x={disableNormalization:!1}){return new v(this,{...x,imag:w,real:b})}createStereoPanner(){return new _(this)}createWaveShaper(){return new C(this)}decodeAudioData(b,w,x){return l(this._nativeContext,b).then(y=>(typeof w=="function"&&w(y),y),y=>{throw typeof x=="function"&&x(y),y})}},wb={Q:1,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",detune:0,frequency:350,gain:0,type:"lowpass"},_b=(t,e,n,s,i,r,o,a)=>class extends t{constructor(l,u){const h=r(l),d={...wb,...u},f=i(h,d),p=o(h),m=p?n():null;super(l,!1,f,m),this._Q=e(this,p,f.Q,Ne,Ve),this._detune=e(this,p,f.detune,1200*Math.log2(Ne),-1200*Math.log2(Ne)),this._frequency=e(this,p,f.frequency,l.sampleRate/2,0),this._gain=e(this,p,f.gain,40*Math.log10(Ne),Ve),this._nativeBiquadFilterNode=f,a(this,1)}get detune(){return this._detune}get frequency(){return this._frequency}get gain(){return this._gain}get Q(){return this._Q}get type(){return this._nativeBiquadFilterNode.type}set type(l){this._nativeBiquadFilterNode.type=l}getFrequencyResponse(l,u,h){try{this._nativeBiquadFilterNode.getFrequencyResponse(l,u,h)}catch(d){throw d.code===11?s():d}if(l.length!==u.length||u.length!==h.length)throw s()}},Cb=(t,e,n,s,i)=>()=>{const r=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Oe(l,c);if(!u){const h={Q:l.Q.value,channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,detune:l.detune.value,frequency:l.frequency.value,gain:l.gain.value,type:l.type};l=e(c,h)}return r.set(c,l),u?(await t(c,a.Q,l.Q),await t(c,a.detune,l.detune),await t(c,a.frequency,l.frequency),await t(c,a.gain,l.gain)):(await s(c,a.Q,l.Q),await s(c,a.detune,l.detune),await s(c,a.frequency,l.frequency),await s(c,a.gain,l.gain)),await i(a,c,l),l};return{render(a,c){const l=r.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},xb=(t,e)=>(n,s)=>{const i=e.get(n);if(i!==void 0)return i;const r=t.get(n);if(r!==void 0)return r;try{const o=s();return o instanceof Promise?(t.set(n,o),o.catch(()=>!1).then(a=>(t.delete(n),e.set(n,a),a))):(e.set(n,o),o)}catch{return e.set(n,!1),!1}},Sb={channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:6},Ab=(t,e,n,s,i)=>class extends t{constructor(o,a){const c=s(o),l={...Sb,...a},u=n(c,l),h=i(c)?e():null;super(o,!1,u,h)}},Tb=(t,e,n)=>()=>{const s=new WeakMap,i=async(r,o)=>{let a=e(r);if(!Oe(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,numberOfInputs:a.numberOfInputs};a=t(o,l)}return s.set(o,a),await n(r,o,a),a};return{render(r,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):i(r,o)}}},kb={channelCount:6,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:6},Eb=(t,e,n,s,i,r)=>class extends t{constructor(a,c){const l=s(a),u=r({...kb,...c}),h=n(l,u),d=i(l)?e():null;super(a,!1,h,d)}},Mb=(t,e,n)=>()=>{const s=new WeakMap,i=async(r,o)=>{let a=e(r);if(!Oe(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,numberOfOutputs:a.numberOfOutputs};a=t(o,l)}return s.set(o,a),await n(r,o,a),a};return{render(r,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):i(r,o)}}},Fb=t=>(e,n,s)=>t(n,e,s),Ib=t=>(e,n,s=0,i=0)=>{const r=e[s];if(r===void 0)throw t();return kr(n)?r.connect(n,0,i):r.connect(n,0)},Lb=t=>(e,n)=>{const s=t(e,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),i=e.createBuffer(1,2,44100);return s.buffer=i,s.loop=!0,s.connect(n),s.start(),()=>{s.stop(),s.disconnect(n)}},Ob={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",offset:1},Db=(t,e,n,s,i,r,o)=>class extends t{constructor(c,l){const u=i(c),h={...Ob,...l},d=s(u,h),f=r(u),p=f?n():null;super(c,!1,d,p),this._constantSourceNodeRenderer=p,this._nativeConstantSourceNode=d,this._offset=e(this,f,d.offset,Ne,Ve),this._onended=null}get offset(){return this._offset}get onended(){return this._onended}set onended(c){const l=typeof c=="function"?o(this,c):null;this._nativeConstantSourceNode.onended=l;const u=this._nativeConstantSourceNode.onended;this._onended=u!==null&&u===l?c:u}start(c=0){if(this._nativeConstantSourceNode.start(c),this._constantSourceNodeRenderer!==null&&(this._constantSourceNodeRenderer.start=c),this.context.state!=="closed"){fs(this);const l=()=>{this._nativeConstantSourceNode.removeEventListener("ended",l),Ot(this)&&xi(this)};this._nativeConstantSourceNode.addEventListener("ended",l)}}stop(c=0){this._nativeConstantSourceNode.stop(c),this._constantSourceNodeRenderer!==null&&(this._constantSourceNodeRenderer.stop=c)}},Nb=(t,e,n,s,i)=>()=>{const r=new WeakMap;let o=null,a=null;const c=async(l,u)=>{let h=n(l);const d=Oe(h,u);if(!d){const f={channelCount:h.channelCount,channelCountMode:h.channelCountMode,channelInterpretation:h.channelInterpretation,offset:h.offset.value};h=e(u,f),o!==null&&h.start(o),a!==null&&h.stop(a)}return r.set(u,h),d?await t(u,l.offset,h.offset):await s(u,l.offset,h.offset),await i(l,u,h),h};return{set start(l){o=l},set stop(l){a=l},render(l,u){const h=r.get(u);return h!==void 0?Promise.resolve(h):c(l,u)}}},zb=t=>e=>(t[0]=e,t[0]),Pb={buffer:null,channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",disableNormalization:!1},Rb=(t,e,n,s,i,r)=>class extends t{constructor(a,c){const l=s(a),u={...Pb,...c},h=n(l,u),f=i(l)?e():null;super(a,!1,h,f),this._isBufferNullified=!1,this._nativeConvolverNode=h,u.buffer!==null&&r(this,u.buffer.duration)}get buffer(){return this._isBufferNullified?null:this._nativeConvolverNode.buffer}set buffer(a){if(this._nativeConvolverNode.buffer=a,a===null&&this._nativeConvolverNode.buffer!==null){const c=this._nativeConvolverNode.context;this._nativeConvolverNode.buffer=c.createBuffer(1,1,c.sampleRate),this._isBufferNullified=!0,r(this,0)}else this._isBufferNullified=!1,r(this,this._nativeConvolverNode.buffer===null?0:this._nativeConvolverNode.buffer.duration)}get normalize(){return this._nativeConvolverNode.normalize}set normalize(a){this._nativeConvolverNode.normalize=a}},$b=(t,e,n)=>()=>{const s=new WeakMap,i=async(r,o)=>{let a=e(r);if(!Oe(a,o)){const l={buffer:a.buffer,channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,disableNormalization:!a.normalize};a=t(o,l)}return s.set(o,a),xs(a)?await n(r,o,a.inputs[0]):await n(r,o,a),a};return{render(r,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):i(r,o)}}},Bb=(t,e)=>(n,s,i)=>{if(e===null)throw new Error("Missing the native OfflineAudioContext constructor.");try{return new e(n,s,i)}catch(r){throw r.name==="SyntaxError"?t():r}},Vb=()=>new DOMException("","DataCloneError"),Mu=t=>{const{port1:e,port2:n}=new MessageChannel;return new Promise(s=>{const i=()=>{n.onmessage=null,e.close(),n.close(),s()};n.onmessage=()=>i();try{e.postMessage(t,[t])}catch{}finally{i()}})},qb=(t,e,n,s,i,r,o,a,c,l,u)=>(h,d)=>{const f=o(h)?h:r(h);if(i.has(d)){const p=n();return Promise.reject(p)}try{i.add(d)}catch{}return e(c,()=>c(f))?f.decodeAudioData(d).then(p=>(Mu(d).catch(()=>{}),e(a,()=>a(p))||u(p),t.add(p),p)):new Promise((p,m)=>{const g=async()=>{try{await Mu(d)}catch{}},v=_=>{m(_),g()};try{f.decodeAudioData(d,_=>{typeof _.copyFromChannel!="function"&&(l(_),kc(_)),t.add(_),g().then(()=>p(_))},_=>{v(_===null?s():_)})}catch(_){v(_)}})},jb=(t,e,n,s,i,r,o,a)=>(c,l)=>{const u=e.get(c);if(u===void 0)throw new Error("Missing the expected cycle count.");const h=r(c.context),d=a(h);if(u===l){if(e.delete(c),!d&&o(c)){const f=s(c),{outputs:p}=n(c);for(const m of p)if(Ai(m)){const g=s(m[0]);t(f,g,m[1],m[2])}else{const g=i(m[0]);f.connect(g,m[1])}}}else e.set(c,u-l)},Wb={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",delayTime:0,maxDelayTime:1},Ub=(t,e,n,s,i,r,o)=>class extends t{constructor(c,l){const u=i(c),h={...Wb,...l},d=s(u,h),f=r(u),p=f?n(h.maxDelayTime):null;super(c,!1,d,p),this._delayTime=e(this,f,d.delayTime),o(this,h.maxDelayTime)}get delayTime(){return this._delayTime}},Gb=(t,e,n,s,i)=>r=>{const o=new WeakMap,a=async(c,l)=>{let u=n(c);const h=Oe(u,l);if(!h){const d={channelCount:u.channelCount,channelCountMode:u.channelCountMode,channelInterpretation:u.channelInterpretation,delayTime:u.delayTime.value,maxDelayTime:r};u=e(l,d)}return o.set(l,u),h?await t(l,c.delayTime,u.delayTime):await s(l,c.delayTime,u.delayTime),await i(c,l,u),u};return{render(c,l){const u=o.get(l);return u!==void 0?Promise.resolve(u):a(c,l)}}},Hb=t=>(e,n,s,i)=>t(e[i],r=>r[0]===n&&r[1]===s),Yb=t=>(e,n)=>{t(e).delete(n)},Xb=t=>"delayTime"in t,Kb=(t,e,n)=>function s(i,r){const o=Sr(r)?r:n(t,r);if(Xb(o))return[];if(i[0]===o)return[i];if(i.includes(o))return[];const{outputs:a}=e(o);return Array.from(a).map(c=>s([...i,o],c[0])).reduce((c,l)=>c.concat(l),[])},Ui=(t,e,n)=>{const s=e[n];if(s===void 0)throw t();return s},Zb=t=>(e,n=void 0,s=void 0,i=0)=>n===void 0?e.forEach(r=>r.disconnect()):typeof n=="number"?Ui(t,e,n).disconnect():kr(n)?s===void 0?e.forEach(r=>r.disconnect(n)):i===void 0?Ui(t,e,s).disconnect(n,0):Ui(t,e,s).disconnect(n,0,i):s===void 0?e.forEach(r=>r.disconnect(n)):Ui(t,e,s).disconnect(n,0),Qb={attack:.003,channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",knee:30,ratio:12,release:.25,threshold:-24},Jb=(t,e,n,s,i,r,o,a)=>class extends t{constructor(l,u){const h=r(l),d={...Qb,...u},f=s(h,d),p=o(h),m=p?n():null;super(l,!1,f,m),this._attack=e(this,p,f.attack),this._knee=e(this,p,f.knee),this._nativeDynamicsCompressorNode=f,this._ratio=e(this,p,f.ratio),this._release=e(this,p,f.release),this._threshold=e(this,p,f.threshold),a(this,.006)}get attack(){return this._attack}get channelCount(){return this._nativeDynamicsCompressorNode.channelCount}set channelCount(l){const u=this._nativeDynamicsCompressorNode.channelCount;if(this._nativeDynamicsCompressorNode.channelCount=l,l>2)throw this._nativeDynamicsCompressorNode.channelCount=u,i()}get channelCountMode(){return this._nativeDynamicsCompressorNode.channelCountMode}set channelCountMode(l){const u=this._nativeDynamicsCompressorNode.channelCountMode;if(this._nativeDynamicsCompressorNode.channelCountMode=l,l==="max")throw this._nativeDynamicsCompressorNode.channelCountMode=u,i()}get knee(){return this._knee}get ratio(){return this._ratio}get reduction(){return typeof this._nativeDynamicsCompressorNode.reduction.value=="number"?this._nativeDynamicsCompressorNode.reduction.value:this._nativeDynamicsCompressorNode.reduction}get release(){return this._release}get threshold(){return this._threshold}},ey=(t,e,n,s,i)=>()=>{const r=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Oe(l,c);if(!u){const h={attack:l.attack.value,channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,knee:l.knee.value,ratio:l.ratio.value,release:l.release.value,threshold:l.threshold.value};l=e(c,h)}return r.set(c,l),u?(await t(c,a.attack,l.attack),await t(c,a.knee,l.knee),await t(c,a.ratio,l.ratio),await t(c,a.release,l.release),await t(c,a.threshold,l.threshold)):(await s(c,a.attack,l.attack),await s(c,a.knee,l.knee),await s(c,a.ratio,l.ratio),await s(c,a.release,l.release),await s(c,a.threshold,l.threshold)),await i(a,c,l),l};return{render(a,c){const l=r.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},ty=()=>new DOMException("","EncodingError"),ny=t=>e=>new Promise((n,s)=>{if(t===null){s(new SyntaxError);return}const i=t.document.head;if(i===null)s(new SyntaxError);else{const r=t.document.createElement("script"),o=new Blob([e],{type:"application/javascript"}),a=URL.createObjectURL(o),c=t.onerror,l=()=>{t.onerror=c,URL.revokeObjectURL(a)};t.onerror=(u,h,d,f,p)=>{if(h===a||h===t.location.href&&d===1&&f===1)return l(),s(p),!1;if(c!==null)return c(u,h,d,f,p)},r.onerror=()=>{l(),s(new SyntaxError)},r.onload=()=>{l(),n()},r.src=a,r.type="module",i.appendChild(r)}}),sy=t=>class{constructor(n){this._nativeEventTarget=n,this._listeners=new WeakMap}addEventListener(n,s,i){if(s!==null){let r=this._listeners.get(s);r===void 0&&(r=t(this,s),typeof s=="function"&&this._listeners.set(s,r)),this._nativeEventTarget.addEventListener(n,r,i)}}dispatchEvent(n){return this._nativeEventTarget.dispatchEvent(n)}removeEventListener(n,s,i){const r=s===null?void 0:this._listeners.get(s);this._nativeEventTarget.removeEventListener(n,r===void 0?null:r,i)}},iy=t=>(e,n,s)=>{Object.defineProperties(t,{currentFrame:{configurable:!0,get(){return Math.round(e*n)}},currentTime:{configurable:!0,get(){return e}}});try{return s()}finally{t!==null&&(delete t.currentFrame,delete t.currentTime)}},ry=t=>async e=>{try{const n=await fetch(e);if(n.ok)return[await n.text(),n.url]}catch{}throw t()},oy={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",gain:1},ay=(t,e,n,s,i,r)=>class extends t{constructor(a,c){const l=i(a),u={...oy,...c},h=s(l,u),d=r(l),f=d?n():null;super(a,!1,h,f),this._gain=e(this,d,h.gain,Ne,Ve)}get gain(){return this._gain}},cy=(t,e,n,s,i)=>()=>{const r=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Oe(l,c);if(!u){const h={channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,gain:l.gain.value};l=e(c,h)}return r.set(c,l),u?await t(c,a.gain,l.gain):await s(c,a.gain,l.gain),await i(a,c,l),l};return{render(a,c){const l=r.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},ly=(t,e)=>n=>e(t,n),uy=t=>e=>{const n=t(e);if(n.renderer===null)throw new Error("Missing the renderer of the given AudioNode in the audio graph.");return n.renderer},hy=t=>e=>{var n;return(n=t.get(e))!==null&&n!==void 0?n:0},dy=t=>e=>{const n=t(e);if(n.renderer===null)throw new Error("Missing the renderer of the given AudioParam in the audio graph.");return n.renderer},fy=t=>e=>t.get(e),Ee=()=>new DOMException("","InvalidStateError"),py=t=>e=>{const n=t.get(e);if(n===void 0)throw Ee();return n},my=(t,e)=>n=>{let s=t.get(n);if(s!==void 0)return s;if(e===null)throw new Error("Missing the native OfflineAudioContext constructor.");return s=new e(1,1,44100),t.set(n,s),s},gy=t=>e=>{const n=t.get(e);if(n===void 0)throw new Error("The context has no set of AudioWorkletNodes.");return n},Kr=()=>new DOMException("","InvalidAccessError"),vy=t=>{t.getFrequencyResponse=(e=>(n,s,i)=>{if(n.length!==s.length||s.length!==i.length)throw Kr();return e.call(t,n,s,i)})(t.getFrequencyResponse)},by={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers"},yy=(t,e,n,s,i,r)=>class extends t{constructor(a,c){const l=s(a),u=i(l),h={...by,...c},d=e(l,u?null:a.baseLatency,h),f=u?n(h.feedback,h.feedforward):null;super(a,!1,d,f),vy(d),this._nativeIIRFilterNode=d,r(this,1)}getFrequencyResponse(a,c,l){return this._nativeIIRFilterNode.getFrequencyResponse(a,c,l)}},tp=(t,e,n,s,i,r,o,a,c,l,u)=>{const h=l.length;let d=a;for(let f=0;f<h;f+=1){let p=n[0]*l[f];for(let m=1;m<i;m+=1){const g=d-m&c-1;p+=n[m]*r[g],p-=t[m]*o[g]}for(let m=i;m<s;m+=1)p+=n[m]*r[d-m&c-1];for(let m=i;m<e;m+=1)p-=t[m]*o[d-m&c-1];r[d]=l[f],o[d]=p,d=d+1&c-1,u[f]=p}return d},wy=(t,e,n,s)=>{const i=n instanceof Float64Array?n:new Float64Array(n),r=s instanceof Float64Array?s:new Float64Array(s),o=i.length,a=r.length,c=Math.min(o,a);if(i[0]!==1){for(let p=0;p<o;p+=1)r[p]/=i[0];for(let p=1;p<a;p+=1)i[p]/=i[0]}const l=32,u=new Float32Array(l),h=new Float32Array(l),d=e.createBuffer(t.numberOfChannels,t.length,t.sampleRate),f=t.numberOfChannels;for(let p=0;p<f;p+=1){const m=t.getChannelData(p),g=d.getChannelData(p);u.fill(0),h.fill(0),tp(i,o,r,a,c,u,h,0,l,m,g)}return d},_y=(t,e,n,s,i)=>(r,o)=>{const a=new WeakMap;let c=null;const l=async(u,h)=>{let d=null,f=e(u);const p=Oe(f,h);if(h.createIIRFilter===void 0?d=t(h,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}):p||(f=h.createIIRFilter(o,r)),a.set(h,d===null?f:d),d!==null){if(c===null){if(n===null)throw new Error("Missing the native OfflineAudioContext constructor.");const g=new n(u.context.destination.channelCount,u.context.length,h.sampleRate);c=(async()=>{await s(u,g,g.destination);const v=await i(g);return wy(v,h,r,o)})()}const m=await c;return d.buffer=m,d.start(0),d}return await s(u,h,f),f};return{render(u,h){const d=a.get(h);return d!==void 0?Promise.resolve(d):l(u,h)}}},Cy=(t,e,n,s,i,r)=>o=>(a,c)=>{const l=t.get(a);if(l===void 0){if(!o&&r(a)){const u=s(a),{outputs:h}=n(a);for(const d of h)if(Ai(d)){const f=s(d[0]);e(u,f,d[1],d[2])}else{const f=i(d[0]);u.disconnect(f,d[1])}}t.set(a,c)}else t.set(a,l+c)},xy=(t,e)=>n=>{const s=t.get(n);return e(s)||e(n)},Sy=(t,e)=>n=>t.has(n)||e(n),Ay=(t,e)=>n=>t.has(n)||e(n),Ty=(t,e)=>n=>{const s=t.get(n);return e(s)||e(n)},ky=t=>e=>t!==null&&e instanceof t,Ey=t=>e=>t!==null&&typeof t.AudioNode=="function"&&e instanceof t.AudioNode,My=t=>e=>t!==null&&typeof t.AudioParam=="function"&&e instanceof t.AudioParam,Fy=(t,e)=>n=>t(n)||e(n),Iy=t=>e=>t!==null&&e instanceof t,Ly=t=>t!==null&&t.isSecureContext,Oy=(t,e,n,s)=>class extends t{constructor(r,o){const a=n(r),c=e(a,o);if(s(a))throw TypeError();super(r,!0,c,null),this._nativeMediaElementAudioSourceNode=c}get mediaElement(){return this._nativeMediaElementAudioSourceNode.mediaElement}},Dy={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"},Ny=(t,e,n,s)=>class extends t{constructor(r,o){const a=n(r);if(s(a))throw new TypeError;const c={...Dy,...o},l=e(a,c);super(r,!1,l,null),this._nativeMediaStreamAudioDestinationNode=l}get stream(){return this._nativeMediaStreamAudioDestinationNode.stream}},zy=(t,e,n,s)=>class extends t{constructor(r,o){const a=n(r),c=e(a,o);if(s(a))throw new TypeError;super(r,!0,c,null),this._nativeMediaStreamAudioSourceNode=c}get mediaStream(){return this._nativeMediaStreamAudioSourceNode.mediaStream}},Py=(t,e,n)=>class extends t{constructor(i,r){const o=n(i),a=e(o,r);super(i,!0,a,null)}},Ry=(t,e,n,s,i,r)=>class extends n{constructor(a,c){super(a),this._nativeContext=a,Yr.set(this,a),s(a)&&i.set(a,new Set),this._destination=new t(this,c),this._listener=e(this,a),this._onstatechange=null}get currentTime(){return this._nativeContext.currentTime}get destination(){return this._destination}get listener(){return this._listener}get onstatechange(){return this._onstatechange}set onstatechange(a){const c=typeof a=="function"?r(this,a):null;this._nativeContext.onstatechange=c;const l=this._nativeContext.onstatechange;this._onstatechange=l!==null&&l===c?a:l}get sampleRate(){return this._nativeContext.sampleRate}get state(){return this._nativeContext.state}},ai=t=>{const e=new Uint32Array([1179011410,40,1163280727,544501094,16,131073,44100,176400,1048580,1635017060,4,0]);try{const n=t.decodeAudioData(e.buffer,()=>{});return n===void 0?!1:(n.catch(()=>{}),!0)}catch{}return!1},$y=(t,e)=>(n,s,i)=>{const r=new Set;return n.connect=(o=>(a,c=0,l=0)=>{const u=r.size===0;if(e(a))return o.call(n,a,c,l),t(r,[a,c,l],h=>h[0]===a&&h[1]===c&&h[2]===l,!0),u&&s(),a;o.call(n,a,c),t(r,[a,c],h=>h[0]===a&&h[1]===c,!0),u&&s()})(n.connect),n.disconnect=(o=>(a,c,l)=>{const u=r.size>0;if(a===void 0)o.apply(n),r.clear();else if(typeof a=="number"){o.call(n,a);for(const d of r)d[1]===a&&r.delete(d)}else{e(a)?o.call(n,a,c,l):o.call(n,a,c);for(const d of r)d[0]===a&&(c===void 0||d[1]===c)&&(l===void 0||d[2]===l)&&r.delete(d)}const h=r.size===0;u&&h&&i()})(n.disconnect),n},fe=(t,e,n)=>{const s=e[n];s!==void 0&&s!==t[n]&&(t[n]=s)},ke=(t,e)=>{fe(t,e,"channelCount"),fe(t,e,"channelCountMode"),fe(t,e,"channelInterpretation")},Fu=t=>typeof t.getFloatTimeDomainData=="function",By=t=>{t.getFloatTimeDomainData=e=>{const n=new Uint8Array(e.length);t.getByteTimeDomainData(n);const s=Math.max(n.length,t.fftSize);for(let i=0;i<s;i+=1)e[i]=(n[i]-128)*.0078125;return e}},Vy=(t,e)=>(n,s)=>{const i=n.createAnalyser();if(ke(i,s),!(s.maxDecibels>s.minDecibels))throw e();return fe(i,s,"fftSize"),fe(i,s,"maxDecibels"),fe(i,s,"minDecibels"),fe(i,s,"smoothingTimeConstant"),t(Fu,()=>Fu(i))||By(i),i},qy=t=>t===null?null:t.hasOwnProperty("AudioBuffer")?t.AudioBuffer:null,ge=(t,e,n)=>{const s=e[n];s!==void 0&&s!==t[n].value&&(t[n].value=s)},jy=t=>{t.start=(e=>{let n=!1;return(s=0,i=0,r)=>{if(n)throw Ee();e.call(t,s,i,r),n=!0}})(t.start)},Fc=t=>{t.start=(e=>(n=0,s=0,i)=>{if(typeof i=="number"&&i<0||s<0||n<0)throw new RangeError("The parameters can't be negative.");e.call(t,n,s,i)})(t.start)},Ic=t=>{t.stop=(e=>(n=0)=>{if(n<0)throw new RangeError("The parameter can't be negative.");e.call(t,n)})(t.stop)},Wy=(t,e,n,s,i,r,o,a,c,l,u)=>(h,d)=>{const f=h.createBufferSource();return ke(f,d),ge(f,d,"playbackRate"),fe(f,d,"buffer"),fe(f,d,"loop"),fe(f,d,"loopEnd"),fe(f,d,"loopStart"),e(n,()=>n(h))||jy(f),e(s,()=>s(h))||c(f),e(i,()=>i(h))||l(f,h),e(r,()=>r(h))||Fc(f),e(o,()=>o(h))||u(f,h),e(a,()=>a(h))||Ic(f),t(h,f),f},Uy=t=>t===null?null:t.hasOwnProperty("AudioContext")?t.AudioContext:t.hasOwnProperty("webkitAudioContext")?t.webkitAudioContext:null,Gy=(t,e)=>(n,s,i)=>{const r=n.destination;if(r.channelCount!==s)try{r.channelCount=s}catch{}i&&r.channelCountMode!=="explicit"&&(r.channelCountMode="explicit"),r.maxChannelCount===0&&Object.defineProperty(r,"maxChannelCount",{value:s});const o=t(n,{channelCount:s,channelCountMode:r.channelCountMode,channelInterpretation:r.channelInterpretation,gain:1});return e(o,"channelCount",a=>()=>a.call(o),a=>c=>{a.call(o,c);try{r.channelCount=c}catch(l){if(c>r.maxChannelCount)throw l}}),e(o,"channelCountMode",a=>()=>a.call(o),a=>c=>{a.call(o,c),r.channelCountMode=c}),e(o,"channelInterpretation",a=>()=>a.call(o),a=>c=>{a.call(o,c),r.channelInterpretation=c}),Object.defineProperty(o,"maxChannelCount",{get:()=>r.maxChannelCount}),o.connect(r),o},Hy=t=>t===null?null:t.hasOwnProperty("AudioWorkletNode")?t.AudioWorkletNode:null,Yy=t=>{const{port1:e}=new MessageChannel;try{e.postMessage(t)}finally{e.close()}},Xy=(t,e,n,s,i)=>(r,o,a,c,l,u)=>{if(a!==null)try{const h=new a(r,c,u),d=new Map;let f=null;if(Object.defineProperties(h,{channelCount:{get:()=>u.channelCount,set:()=>{throw t()}},channelCountMode:{get:()=>"explicit",set:()=>{throw t()}},onprocessorerror:{get:()=>f,set:p=>{typeof f=="function"&&h.removeEventListener("processorerror",f),f=typeof p=="function"?p:null,typeof f=="function"&&h.addEventListener("processorerror",f)}}}),h.addEventListener=(p=>(...m)=>{if(m[0]==="processorerror"){const g=typeof m[1]=="function"?m[1]:typeof m[1]=="object"&&m[1]!==null&&typeof m[1].handleEvent=="function"?m[1].handleEvent:null;if(g!==null){const v=d.get(m[1]);v!==void 0?m[1]=v:(m[1]=_=>{_.type==="error"?(Object.defineProperties(_,{type:{value:"processorerror"}}),g(_)):g(new ErrorEvent(m[0],{..._}))},d.set(g,m[1]))}}return p.call(h,"error",m[1],m[2]),p.call(h,...m)})(h.addEventListener),h.removeEventListener=(p=>(...m)=>{if(m[0]==="processorerror"){const g=d.get(m[1]);g!==void 0&&(d.delete(m[1]),m[1]=g)}return p.call(h,"error",m[1],m[2]),p.call(h,m[0],m[1],m[2])})(h.removeEventListener),u.numberOfOutputs!==0){const p=n(r,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});return h.connect(p).connect(r.destination),i(h,()=>p.disconnect(),()=>p.connect(r.destination))}return h}catch(h){throw h.code===11?s():h}if(l===void 0)throw s();return Yy(u),e(r,o,l,u)},np=(t,e)=>t===null?512:Math.max(512,Math.min(16384,Math.pow(2,Math.round(Math.log2(t*e))))),Ky=t=>new Promise((e,n)=>{const{port1:s,port2:i}=new MessageChannel;s.onmessage=({data:r})=>{s.close(),i.close(),e(r)},s.onmessageerror=({data:r})=>{s.close(),i.close(),n(r)},i.postMessage(t)}),Zy=async(t,e)=>{const n=await Ky(e);return new t(n)},Qy=(t,e,n,s)=>{let i=La.get(t);i===void 0&&(i=new WeakMap,La.set(t,i));const r=Zy(n,s);return i.set(e,r),r},Jy=(t,e,n,s,i,r,o,a,c,l,u,h,d)=>(f,p,m,g)=>{if(g.numberOfInputs===0&&g.numberOfOutputs===0)throw c();const v=Array.isArray(g.outputChannelCount)?g.outputChannelCount:Array.from(g.outputChannelCount);if(v.some(L=>L<1))throw c();if(v.length!==g.numberOfOutputs)throw e();if(g.channelCountMode!=="explicit")throw c();const _=g.channelCount*g.numberOfInputs,C=v.reduce((L,W)=>L+W,0),S=m.parameterDescriptors===void 0?0:m.parameterDescriptors.length;if(_+S>6||C>6)throw c();const b=new MessageChannel,w=[],x=[];for(let L=0;L<g.numberOfInputs;L+=1)w.push(o(f,{channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation,gain:1})),x.push(i(f,{channelCount:g.channelCount,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:g.channelCount}));const y=[];if(m.parameterDescriptors!==void 0)for(const{defaultValue:L,maxValue:W,minValue:Se,name:pe}of m.parameterDescriptors){const J=r(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:g.parameterData[pe]!==void 0?g.parameterData[pe]:L===void 0?0:L});Object.defineProperties(J.offset,{defaultValue:{get:()=>L===void 0?0:L},maxValue:{get:()=>W===void 0?Ne:W},minValue:{get:()=>Se===void 0?Ve:Se}}),y.push(J)}const M=s(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:Math.max(1,_+S)}),E=np(p,f.sampleRate),T=a(f,E,_+S,Math.max(1,C)),A=i(f,{channelCount:Math.max(1,C),channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:Math.max(1,C)}),D=[];for(let L=0;L<g.numberOfOutputs;L+=1)D.push(s(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:v[L]}));for(let L=0;L<g.numberOfInputs;L+=1){w[L].connect(x[L]);for(let W=0;W<g.channelCount;W+=1)x[L].connect(M,W,L*g.channelCount+W)}const O=new Jf(m.parameterDescriptors===void 0?[]:m.parameterDescriptors.map(({name:L},W)=>{const Se=y[W];return Se.connect(M,0,_+W),Se.start(0),[L,Se.offset]}));M.connect(T);let q=g.channelInterpretation,N=null;const z=g.numberOfOutputs===0?[T]:D,Y={get bufferSize(){return E},get channelCount(){return g.channelCount},set channelCount(L){throw n()},get channelCountMode(){return g.channelCountMode},set channelCountMode(L){throw n()},get channelInterpretation(){return q},set channelInterpretation(L){for(const W of w)W.channelInterpretation=L;q=L},get context(){return T.context},get inputs(){return w},get numberOfInputs(){return g.numberOfInputs},get numberOfOutputs(){return g.numberOfOutputs},get onprocessorerror(){return N},set onprocessorerror(L){typeof N=="function"&&Y.removeEventListener("processorerror",N),N=typeof L=="function"?L:null,typeof N=="function"&&Y.addEventListener("processorerror",N)},get parameters(){return O},get port(){return b.port2},addEventListener(...L){return T.addEventListener(L[0],L[1],L[2])},connect:t.bind(null,z),disconnect:l.bind(null,z),dispatchEvent(...L){return T.dispatchEvent(L[0])},removeEventListener(...L){return T.removeEventListener(L[0],L[1],L[2])}},j=new Map;b.port1.addEventListener=(L=>(...W)=>{if(W[0]==="message"){const Se=typeof W[1]=="function"?W[1]:typeof W[1]=="object"&&W[1]!==null&&typeof W[1].handleEvent=="function"?W[1].handleEvent:null;if(Se!==null){const pe=j.get(W[1]);pe!==void 0?W[1]=pe:(W[1]=J=>{u(f.currentTime,f.sampleRate,()=>Se(J))},j.set(Se,W[1]))}}return L.call(b.port1,W[0],W[1],W[2])})(b.port1.addEventListener),b.port1.removeEventListener=(L=>(...W)=>{if(W[0]==="message"){const Se=j.get(W[1]);Se!==void 0&&(j.delete(W[1]),W[1]=Se)}return L.call(b.port1,W[0],W[1],W[2])})(b.port1.removeEventListener);let H=null;Object.defineProperty(b.port1,"onmessage",{get:()=>H,set:L=>{typeof H=="function"&&b.port1.removeEventListener("message",H),H=typeof L=="function"?L:null,typeof H=="function"&&(b.port1.addEventListener("message",H),b.port1.start())}}),m.prototype.port=b.port1;let U=null;Qy(f,Y,m,g).then(L=>U=L);const Ue=Mr(g.numberOfInputs,g.channelCount),Ge=Mr(g.numberOfOutputs,v),Z=m.parameterDescriptors===void 0?[]:m.parameterDescriptors.reduce((L,{name:W})=>({...L,[W]:new Float32Array(128)}),{});let de=!0;const De=()=>{g.numberOfOutputs>0&&T.disconnect(A);for(let L=0,W=0;L<g.numberOfOutputs;L+=1){const Se=D[L];for(let pe=0;pe<v[L];pe+=1)A.disconnect(Se,W+pe,pe);W+=v[L]}},$=new Map;T.onaudioprocess=({inputBuffer:L,outputBuffer:W})=>{if(U!==null){const Se=h(Y);for(let pe=0;pe<E;pe+=128){for(let J=0;J<g.numberOfInputs;J+=1)for(let me=0;me<g.channelCount;me+=1)Er(L,Ue[J],me,me,pe);m.parameterDescriptors!==void 0&&m.parameterDescriptors.forEach(({name:J},me)=>{Er(L,Z,J,_+me,pe)});for(let J=0;J<g.numberOfInputs;J+=1)for(let me=0;me<v[J];me+=1)Ge[J][me].byteLength===0&&(Ge[J][me]=new Float32Array(128));try{const J=Ue.map((Ke,Wt)=>{if(Se[Wt].size>0)return $.set(Wt,E/128),Ke;const vo=$.get(Wt);return vo===void 0?[]:(Ke.every(pm=>pm.every(mm=>mm===0))&&(vo===1?$.delete(Wt):$.set(Wt,vo-1)),Ke)});de=u(f.currentTime+pe/f.sampleRate,f.sampleRate,()=>U.process(J,Ge,Z));for(let Ke=0,Wt=0;Ke<g.numberOfOutputs;Ke+=1){for(let Is=0;Is<v[Ke];Is+=1)ep(W,Ge[Ke],Is,Wt+Is,pe);Wt+=v[Ke]}}catch(J){de=!1,Y.dispatchEvent(new ErrorEvent("processorerror",{colno:J.colno,filename:J.filename,lineno:J.lineno,message:J.message}))}if(!de){for(let J=0;J<g.numberOfInputs;J+=1){w[J].disconnect(x[J]);for(let me=0;me<g.channelCount;me+=1)x[pe].disconnect(M,me,J*g.channelCount+me)}if(m.parameterDescriptors!==void 0){const J=m.parameterDescriptors.length;for(let me=0;me<J;me+=1){const Ke=y[me];Ke.disconnect(M,0,_+me),Ke.stop()}}M.disconnect(T),T.onaudioprocess=null,ln?De():Xn();break}}}};let ln=!1;const un=o(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0}),Yn=()=>T.connect(un).connect(f.destination),Xn=()=>{T.disconnect(un),un.disconnect()},dm=()=>{if(de){Xn(),g.numberOfOutputs>0&&T.connect(A);for(let L=0,W=0;L<g.numberOfOutputs;L+=1){const Se=D[L];for(let pe=0;pe<v[L];pe+=1)A.connect(Se,W+pe,pe);W+=v[L]}}ln=!0},fm=()=>{de&&(Yn(),De()),ln=!1};return Yn(),d(Y,dm,fm)},sp=(t,e)=>{const n=t.createBiquadFilter();return ke(n,e),ge(n,e,"Q"),ge(n,e,"detune"),ge(n,e,"frequency"),ge(n,e,"gain"),fe(n,e,"type"),n},ew=(t,e)=>(n,s)=>{const i=n.createChannelMerger(s.numberOfInputs);return t!==null&&t.name==="webkitAudioContext"&&e(n,i),ke(i,s),i},tw=t=>{const e=t.numberOfOutputs;Object.defineProperty(t,"channelCount",{get:()=>e,set:n=>{if(n!==e)throw Ee()}}),Object.defineProperty(t,"channelCountMode",{get:()=>"explicit",set:n=>{if(n!=="explicit")throw Ee()}}),Object.defineProperty(t,"channelInterpretation",{get:()=>"discrete",set:n=>{if(n!=="discrete")throw Ee()}})},Ti=(t,e)=>{const n=t.createChannelSplitter(e.numberOfOutputs);return ke(n,e),tw(n),n},nw=(t,e,n,s,i)=>(r,o)=>{if(r.createConstantSource===void 0)return n(r,o);const a=r.createConstantSource();return ke(a,o),ge(a,o,"offset"),e(s,()=>s(r))||Fc(a),e(i,()=>i(r))||Ic(a),t(r,a),a},Ss=(t,e)=>(t.connect=e.connect.bind(e),t.disconnect=e.disconnect.bind(e),t),sw=(t,e,n,s)=>(i,{offset:r,...o})=>{const a=i.createBuffer(1,2,44100),c=e(i,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),l=n(i,{...o,gain:r}),u=a.getChannelData(0);u[0]=1,u[1]=1,c.buffer=a,c.loop=!0;const h={get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(p){l.channelCount=p},get channelCountMode(){return l.channelCountMode},set channelCountMode(p){l.channelCountMode=p},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(p){l.channelInterpretation=p},get context(){return l.context},get inputs(){return[]},get numberOfInputs(){return c.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get offset(){return l.gain},get onended(){return c.onended},set onended(p){c.onended=p},addEventListener(...p){return c.addEventListener(p[0],p[1],p[2])},dispatchEvent(...p){return c.dispatchEvent(p[0])},removeEventListener(...p){return c.removeEventListener(p[0],p[1],p[2])},start(p=0){c.start.call(c,p)},stop(p=0){c.stop.call(c,p)}},d=()=>c.connect(l),f=()=>c.disconnect(l);return t(i,c),s(Ss(h,l),d,f)},iw=(t,e)=>(n,s)=>{const i=n.createConvolver();if(ke(i,s),s.disableNormalization===i.normalize&&(i.normalize=!s.disableNormalization),fe(i,s,"buffer"),s.channelCount>2||(e(i,"channelCount",r=>()=>r.call(i),r=>o=>{if(o>2)throw t();return r.call(i,o)}),s.channelCountMode==="max"))throw t();return e(i,"channelCountMode",r=>()=>r.call(i),r=>o=>{if(o==="max")throw t();return r.call(i,o)}),i},ip=(t,e)=>{const n=t.createDelay(e.maxDelayTime);return ke(n,e),ge(n,e,"delayTime"),n},rw=t=>(e,n)=>{const s=e.createDynamicsCompressor();if(ke(s,n),n.channelCount>2||n.channelCountMode==="max")throw t();return ge(s,n,"attack"),ge(s,n,"knee"),ge(s,n,"ratio"),ge(s,n,"release"),ge(s,n,"threshold"),s},We=(t,e)=>{const n=t.createGain();return ke(n,e),ge(n,e,"gain"),n},ow=t=>(e,n,s)=>{if(e.createIIRFilter===void 0)return t(e,n,s);const i=e.createIIRFilter(s.feedforward,s.feedback);return ke(i,s),i};function aw(t,e){const n=e[0]*e[0]+e[1]*e[1];return[(t[0]*e[0]+t[1]*e[1])/n,(t[1]*e[0]-t[0]*e[1])/n]}function cw(t,e){return[t[0]*e[0]-t[1]*e[1],t[0]*e[1]+t[1]*e[0]]}function Iu(t,e){let n=[0,0];for(let s=t.length-1;s>=0;s-=1)n=cw(n,e),n[0]+=t[s];return n}const lw=(t,e,n,s)=>(i,r,{channelCount:o,channelCountMode:a,channelInterpretation:c,feedback:l,feedforward:u})=>{const h=np(r,i.sampleRate),d=l instanceof Float64Array?l:new Float64Array(l),f=u instanceof Float64Array?u:new Float64Array(u),p=d.length,m=f.length,g=Math.min(p,m);if(p===0||p>20)throw s();if(d[0]===0)throw e();if(m===0||m>20)throw s();if(f[0]===0)throw e();if(d[0]!==1){for(let y=0;y<m;y+=1)f[y]/=d[0];for(let y=1;y<p;y+=1)d[y]/=d[0]}const v=n(i,h,o,o);v.channelCount=o,v.channelCountMode=a,v.channelInterpretation=c;const _=32,C=[],S=[],b=[];for(let y=0;y<o;y+=1){C.push(0);const M=new Float32Array(_),E=new Float32Array(_);M.fill(0),E.fill(0),S.push(M),b.push(E)}v.onaudioprocess=y=>{const M=y.inputBuffer,E=y.outputBuffer,T=M.numberOfChannels;for(let A=0;A<T;A+=1){const D=M.getChannelData(A),O=E.getChannelData(A);C[A]=tp(d,p,f,m,g,S[A],b[A],C[A],_,D,O)}};const w=i.sampleRate/2;return Ss({get bufferSize(){return h},get channelCount(){return v.channelCount},set channelCount(y){v.channelCount=y},get channelCountMode(){return v.channelCountMode},set channelCountMode(y){v.channelCountMode=y},get channelInterpretation(){return v.channelInterpretation},set channelInterpretation(y){v.channelInterpretation=y},get context(){return v.context},get inputs(){return[v]},get numberOfInputs(){return v.numberOfInputs},get numberOfOutputs(){return v.numberOfOutputs},addEventListener(...y){return v.addEventListener(y[0],y[1],y[2])},dispatchEvent(...y){return v.dispatchEvent(y[0])},getFrequencyResponse(y,M,E){if(y.length!==M.length||M.length!==E.length)throw t();const T=y.length;for(let A=0;A<T;A+=1){const D=-Math.PI*(y[A]/w),O=[Math.cos(D),Math.sin(D)],q=Iu(f,O),N=Iu(d,O),z=aw(q,N);M[A]=Math.sqrt(z[0]*z[0]+z[1]*z[1]),E[A]=Math.atan2(z[1],z[0])}},removeEventListener(...y){return v.removeEventListener(y[0],y[1],y[2])}},v)},uw=(t,e)=>t.createMediaElementSource(e.mediaElement),hw=(t,e)=>{const n=t.createMediaStreamDestination();return ke(n,e),n.numberOfOutputs===1&&Object.defineProperty(n,"numberOfOutputs",{get:()=>0}),n},dw=(t,{mediaStream:e})=>{const n=e.getAudioTracks();n.sort((r,o)=>r.id<o.id?-1:r.id>o.id?1:0);const s=n.slice(0,1),i=t.createMediaStreamSource(new MediaStream(s));return Object.defineProperty(i,"mediaStream",{value:e}),i},fw=(t,e)=>(n,{mediaStreamTrack:s})=>{if(typeof n.createMediaStreamTrackSource=="function")return n.createMediaStreamTrackSource(s);const i=new MediaStream([s]),r=n.createMediaStreamSource(i);if(s.kind!=="audio")throw t();if(e(n))throw new TypeError;return r},pw=t=>t===null?null:t.hasOwnProperty("OfflineAudioContext")?t.OfflineAudioContext:t.hasOwnProperty("webkitOfflineAudioContext")?t.webkitOfflineAudioContext:null,mw=(t,e,n,s,i,r)=>(o,a)=>{const c=o.createOscillator();return ke(c,a),ge(c,a,"detune"),ge(c,a,"frequency"),a.periodicWave!==void 0?c.setPeriodicWave(a.periodicWave):fe(c,a,"type"),e(n,()=>n(o))||Fc(c),e(s,()=>s(o))||r(c,o),e(i,()=>i(o))||Ic(c),t(o,c),c},gw=t=>(e,n)=>{const s=e.createPanner();return s.orientationX===void 0?t(e,n):(ke(s,n),ge(s,n,"orientationX"),ge(s,n,"orientationY"),ge(s,n,"orientationZ"),ge(s,n,"positionX"),ge(s,n,"positionY"),ge(s,n,"positionZ"),fe(s,n,"coneInnerAngle"),fe(s,n,"coneOuterAngle"),fe(s,n,"coneOuterGain"),fe(s,n,"distanceModel"),fe(s,n,"maxDistance"),fe(s,n,"panningModel"),fe(s,n,"refDistance"),fe(s,n,"rolloffFactor"),s)},vw=(t,e,n,s,i,r,o,a,c,l)=>(u,{coneInnerAngle:h,coneOuterAngle:d,coneOuterGain:f,distanceModel:p,maxDistance:m,orientationX:g,orientationY:v,orientationZ:_,panningModel:C,positionX:S,positionY:b,positionZ:w,refDistance:x,rolloffFactor:y,...M})=>{const E=u.createPanner();if(M.channelCount>2||M.channelCountMode==="max")throw o();ke(E,M);const T={channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"},A=n(u,{...T,channelInterpretation:"speakers",numberOfInputs:6}),D=s(u,{...M,gain:1}),O=s(u,{...T,gain:1}),q=s(u,{...T,gain:0}),N=s(u,{...T,gain:0}),z=s(u,{...T,gain:0}),Y=s(u,{...T,gain:0}),j=s(u,{...T,gain:0}),H=i(u,256,6,1),U=r(u,{...T,curve:new Float32Array([1,1]),oversample:"none"});let se=[g,v,_],Ue=[S,b,w];const Ge=new Float32Array(1);H.onaudioprocess=({inputBuffer:$})=>{const ln=[c($,Ge,0),c($,Ge,1),c($,Ge,2)];ln.some((Yn,Xn)=>Yn!==se[Xn])&&(E.setOrientation(...ln),se=ln);const un=[c($,Ge,3),c($,Ge,4),c($,Ge,5)];un.some((Yn,Xn)=>Yn!==Ue[Xn])&&(E.setPosition(...un),Ue=un)},Object.defineProperty(q.gain,"defaultValue",{get:()=>0}),Object.defineProperty(N.gain,"defaultValue",{get:()=>0}),Object.defineProperty(z.gain,"defaultValue",{get:()=>0}),Object.defineProperty(Y.gain,"defaultValue",{get:()=>0}),Object.defineProperty(j.gain,"defaultValue",{get:()=>0});const Z={get bufferSize(){},get channelCount(){return E.channelCount},set channelCount($){if($>2)throw o();D.channelCount=$,E.channelCount=$},get channelCountMode(){return E.channelCountMode},set channelCountMode($){if($==="max")throw o();D.channelCountMode=$,E.channelCountMode=$},get channelInterpretation(){return E.channelInterpretation},set channelInterpretation($){D.channelInterpretation=$,E.channelInterpretation=$},get coneInnerAngle(){return E.coneInnerAngle},set coneInnerAngle($){E.coneInnerAngle=$},get coneOuterAngle(){return E.coneOuterAngle},set coneOuterAngle($){E.coneOuterAngle=$},get coneOuterGain(){return E.coneOuterGain},set coneOuterGain($){if($<0||$>1)throw e();E.coneOuterGain=$},get context(){return E.context},get distanceModel(){return E.distanceModel},set distanceModel($){E.distanceModel=$},get inputs(){return[D]},get maxDistance(){return E.maxDistance},set maxDistance($){if($<0)throw new RangeError;E.maxDistance=$},get numberOfInputs(){return E.numberOfInputs},get numberOfOutputs(){return E.numberOfOutputs},get orientationX(){return O.gain},get orientationY(){return q.gain},get orientationZ(){return N.gain},get panningModel(){return E.panningModel},set panningModel($){E.panningModel=$},get positionX(){return z.gain},get positionY(){return Y.gain},get positionZ(){return j.gain},get refDistance(){return E.refDistance},set refDistance($){if($<0)throw new RangeError;E.refDistance=$},get rolloffFactor(){return E.rolloffFactor},set rolloffFactor($){if($<0)throw new RangeError;E.rolloffFactor=$},addEventListener(...$){return D.addEventListener($[0],$[1],$[2])},dispatchEvent(...$){return D.dispatchEvent($[0])},removeEventListener(...$){return D.removeEventListener($[0],$[1],$[2])}};h!==Z.coneInnerAngle&&(Z.coneInnerAngle=h),d!==Z.coneOuterAngle&&(Z.coneOuterAngle=d),f!==Z.coneOuterGain&&(Z.coneOuterGain=f),p!==Z.distanceModel&&(Z.distanceModel=p),m!==Z.maxDistance&&(Z.maxDistance=m),g!==Z.orientationX.value&&(Z.orientationX.value=g),v!==Z.orientationY.value&&(Z.orientationY.value=v),_!==Z.orientationZ.value&&(Z.orientationZ.value=_),C!==Z.panningModel&&(Z.panningModel=C),S!==Z.positionX.value&&(Z.positionX.value=S),b!==Z.positionY.value&&(Z.positionY.value=b),w!==Z.positionZ.value&&(Z.positionZ.value=w),x!==Z.refDistance&&(Z.refDistance=x),y!==Z.rolloffFactor&&(Z.rolloffFactor=y),(se[0]!==1||se[1]!==0||se[2]!==0)&&E.setOrientation(...se),(Ue[0]!==0||Ue[1]!==0||Ue[2]!==0)&&E.setPosition(...Ue);const de=()=>{D.connect(E),t(D,U,0,0),U.connect(O).connect(A,0,0),U.connect(q).connect(A,0,1),U.connect(N).connect(A,0,2),U.connect(z).connect(A,0,3),U.connect(Y).connect(A,0,4),U.connect(j).connect(A,0,5),A.connect(H).connect(u.destination)},De=()=>{D.disconnect(E),a(D,U,0,0),U.disconnect(O),O.disconnect(A),U.disconnect(q),q.disconnect(A),U.disconnect(N),N.disconnect(A),U.disconnect(z),z.disconnect(A),U.disconnect(Y),Y.disconnect(A),U.disconnect(j),j.disconnect(A),A.disconnect(H),H.disconnect(u.destination)};return l(Ss(Z,E),de,De)},bw=t=>(e,{disableNormalization:n,imag:s,real:i})=>{const r=s instanceof Float32Array?s:new Float32Array(s),o=i instanceof Float32Array?i:new Float32Array(i),a=e.createPeriodicWave(o,r,{disableNormalization:n});if(Array.from(s).length<2)throw t();return a},ki=(t,e,n,s)=>t.createScriptProcessor(e,n,s),yw=(t,e)=>(n,s)=>{const i=s.channelCountMode;if(i==="clamped-max")throw e();if(n.createStereoPanner===void 0)return t(n,s);const r=n.createStereoPanner();return ke(r,s),ge(r,s,"pan"),Object.defineProperty(r,"channelCountMode",{get:()=>i,set:o=>{if(o!==i)throw e()}}),r},ww=(t,e,n,s,i,r)=>{const a=new Float32Array([1,1]),c=Math.PI/2,l={channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"},u={...l,oversample:"none"},h=(p,m,g,v)=>{const _=new Float32Array(16385),C=new Float32Array(16385);for(let M=0;M<16385;M+=1){const E=M/16384*c;_[M]=Math.cos(E),C[M]=Math.sin(E)}const S=n(p,{...l,gain:0}),b=s(p,{...u,curve:_}),w=s(p,{...u,curve:a}),x=n(p,{...l,gain:0}),y=s(p,{...u,curve:C});return{connectGraph(){m.connect(S),m.connect(w.inputs===void 0?w:w.inputs[0]),m.connect(x),w.connect(g),g.connect(b.inputs===void 0?b:b.inputs[0]),g.connect(y.inputs===void 0?y:y.inputs[0]),b.connect(S.gain),y.connect(x.gain),S.connect(v,0,0),x.connect(v,0,1)},disconnectGraph(){m.disconnect(S),m.disconnect(w.inputs===void 0?w:w.inputs[0]),m.disconnect(x),w.disconnect(g),g.disconnect(b.inputs===void 0?b:b.inputs[0]),g.disconnect(y.inputs===void 0?y:y.inputs[0]),b.disconnect(S.gain),y.disconnect(x.gain),S.disconnect(v,0,0),x.disconnect(v,0,1)}}},d=(p,m,g,v)=>{const _=new Float32Array(16385),C=new Float32Array(16385),S=new Float32Array(16385),b=new Float32Array(16385),w=Math.floor(16385/2);for(let z=0;z<16385;z+=1)if(z>w){const Y=(z-w)/(16384-w)*c;_[z]=Math.cos(Y),C[z]=Math.sin(Y),S[z]=0,b[z]=1}else{const Y=z/(16384-w)*c;_[z]=1,C[z]=0,S[z]=Math.cos(Y),b[z]=Math.sin(Y)}const x=e(p,{channelCount:2,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:2}),y=n(p,{...l,gain:0}),M=s(p,{...u,curve:_}),E=n(p,{...l,gain:0}),T=s(p,{...u,curve:C}),A=s(p,{...u,curve:a}),D=n(p,{...l,gain:0}),O=s(p,{...u,curve:S}),q=n(p,{...l,gain:0}),N=s(p,{...u,curve:b});return{connectGraph(){m.connect(x),m.connect(A.inputs===void 0?A:A.inputs[0]),x.connect(y,0),x.connect(E,0),x.connect(D,1),x.connect(q,1),A.connect(g),g.connect(M.inputs===void 0?M:M.inputs[0]),g.connect(T.inputs===void 0?T:T.inputs[0]),g.connect(O.inputs===void 0?O:O.inputs[0]),g.connect(N.inputs===void 0?N:N.inputs[0]),M.connect(y.gain),T.connect(E.gain),O.connect(D.gain),N.connect(q.gain),y.connect(v,0,0),D.connect(v,0,0),E.connect(v,0,1),q.connect(v,0,1)},disconnectGraph(){m.disconnect(x),m.disconnect(A.inputs===void 0?A:A.inputs[0]),x.disconnect(y,0),x.disconnect(E,0),x.disconnect(D,1),x.disconnect(q,1),A.disconnect(g),g.disconnect(M.inputs===void 0?M:M.inputs[0]),g.disconnect(T.inputs===void 0?T:T.inputs[0]),g.disconnect(O.inputs===void 0?O:O.inputs[0]),g.disconnect(N.inputs===void 0?N:N.inputs[0]),M.disconnect(y.gain),T.disconnect(E.gain),O.disconnect(D.gain),N.disconnect(q.gain),y.disconnect(v,0,0),D.disconnect(v,0,0),E.disconnect(v,0,1),q.disconnect(v,0,1)}}},f=(p,m,g,v,_)=>{if(m===1)return h(p,g,v,_);if(m===2)return d(p,g,v,_);throw i()};return(p,{channelCount:m,channelCountMode:g,pan:v,..._})=>{if(g==="max")throw i();const C=t(p,{..._,channelCount:1,channelCountMode:g,numberOfInputs:2}),S=n(p,{..._,channelCount:m,channelCountMode:g,gain:1}),b=n(p,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:v});let{connectGraph:w,disconnectGraph:x}=f(p,m,S,b,C);Object.defineProperty(b.gain,"defaultValue",{get:()=>0}),Object.defineProperty(b.gain,"maxValue",{get:()=>1}),Object.defineProperty(b.gain,"minValue",{get:()=>-1});const y={get bufferSize(){},get channelCount(){return S.channelCount},set channelCount(A){S.channelCount!==A&&(M&&x(),{connectGraph:w,disconnectGraph:x}=f(p,A,S,b,C),M&&w()),S.channelCount=A},get channelCountMode(){return S.channelCountMode},set channelCountMode(A){if(A==="clamped-max"||A==="max")throw i();S.channelCountMode=A},get channelInterpretation(){return S.channelInterpretation},set channelInterpretation(A){S.channelInterpretation=A},get context(){return S.context},get inputs(){return[S]},get numberOfInputs(){return S.numberOfInputs},get numberOfOutputs(){return S.numberOfOutputs},get pan(){return b.gain},addEventListener(...A){return S.addEventListener(A[0],A[1],A[2])},dispatchEvent(...A){return S.dispatchEvent(A[0])},removeEventListener(...A){return S.removeEventListener(A[0],A[1],A[2])}};let M=!1;const E=()=>{w(),M=!0},T=()=>{x(),M=!1};return r(Ss(y,C),E,T)}},_w=(t,e,n,s,i,r,o)=>(a,c)=>{const l=a.createWaveShaper();if(r!==null&&r.name==="webkitAudioContext"&&a.createGain().gain.automationRate===void 0)return n(a,c);ke(l,c);const u=c.curve===null||c.curve instanceof Float32Array?c.curve:new Float32Array(c.curve);if(u!==null&&u.length<2)throw e();fe(l,{curve:u},"curve"),fe(l,c,"oversample");let h=null,d=!1;return o(l,"curve",m=>()=>m.call(l),m=>g=>(m.call(l,g),d&&(s(g)&&h===null?h=t(a,l):!s(g)&&h!==null&&(h(),h=null)),g)),i(l,()=>{d=!0,s(l.curve)&&(h=t(a,l))},()=>{d=!1,h!==null&&(h(),h=null)})},Cw=(t,e,n,s,i)=>(r,{curve:o,oversample:a,...c})=>{const l=r.createWaveShaper(),u=r.createWaveShaper();ke(l,c),ke(u,c);const h=n(r,{...c,gain:1}),d=n(r,{...c,gain:-1}),f=n(r,{...c,gain:1}),p=n(r,{...c,gain:-1});let m=null,g=!1,v=null;const _={get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(b){h.channelCount=b,d.channelCount=b,l.channelCount=b,f.channelCount=b,u.channelCount=b,p.channelCount=b},get channelCountMode(){return l.channelCountMode},set channelCountMode(b){h.channelCountMode=b,d.channelCountMode=b,l.channelCountMode=b,f.channelCountMode=b,u.channelCountMode=b,p.channelCountMode=b},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(b){h.channelInterpretation=b,d.channelInterpretation=b,l.channelInterpretation=b,f.channelInterpretation=b,u.channelInterpretation=b,p.channelInterpretation=b},get context(){return l.context},get curve(){return v},set curve(b){if(b!==null&&b.length<2)throw e();if(b===null)l.curve=b,u.curve=b;else{const w=b.length,x=new Float32Array(w+2-w%2),y=new Float32Array(w+2-w%2);x[0]=b[0],y[0]=-b[w-1];const M=Math.ceil((w+1)/2),E=(w+1)/2-1;for(let T=1;T<M;T+=1){const A=T/M*E,D=Math.floor(A),O=Math.ceil(A);x[T]=D===O?b[D]:(1-(A-D))*b[D]+(1-(O-A))*b[O],y[T]=D===O?-b[w-1-D]:-((1-(A-D))*b[w-1-D])-(1-(O-A))*b[w-1-O]}x[M]=w%2===1?b[M-1]:(b[M-2]+b[M-1])/2,l.curve=x,u.curve=y}v=b,g&&(s(v)&&m===null?m=t(r,h):m!==null&&(m(),m=null))},get inputs(){return[h]},get numberOfInputs(){return l.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get oversample(){return l.oversample},set oversample(b){l.oversample=b,u.oversample=b},addEventListener(...b){return h.addEventListener(b[0],b[1],b[2])},dispatchEvent(...b){return h.dispatchEvent(b[0])},removeEventListener(...b){return h.removeEventListener(b[0],b[1],b[2])}};o!==null&&(_.curve=o instanceof Float32Array?o:new Float32Array(o)),a!==_.oversample&&(_.oversample=a);const C=()=>{h.connect(l).connect(f),h.connect(d).connect(u).connect(p).connect(f),g=!0,s(v)&&(m=t(r,h))},S=()=>{h.disconnect(l),l.disconnect(f),h.disconnect(d),d.disconnect(u),u.disconnect(p),p.disconnect(f),g=!1,m!==null&&(m(),m=null)};return i(Ss(_,f),C,S)},$e=()=>new DOMException("","NotSupportedError"),xw={numberOfChannels:1},Sw=(t,e,n,s,i)=>class extends t{constructor(o,a,c){let l;if(typeof o=="number"&&a!==void 0&&c!==void 0)l={length:a,numberOfChannels:o,sampleRate:c};else if(typeof o=="object")l=o;else throw new Error("The given parameters are not valid.");const{length:u,numberOfChannels:h,sampleRate:d}={...xw,...l},f=s(h,u,d);e(ai,()=>ai(f))||f.addEventListener("statechange",(()=>{let p=0;const m=g=>{this._state==="running"&&(p>0?(f.removeEventListener("statechange",m),g.stopImmediatePropagation(),this._waitForThePromiseToSettle(g)):p+=1)};return m})()),super(f,h),this._length=u,this._nativeOfflineAudioContext=f,this._state=null}get length(){return this._nativeOfflineAudioContext.length===void 0?this._length:this._nativeOfflineAudioContext.length}get state(){return this._state===null?this._nativeOfflineAudioContext.state:this._state}startRendering(){return this._state==="running"?Promise.reject(n()):(this._state="running",i(this.destination,this._nativeOfflineAudioContext).finally(()=>{this._state=null,Xf(this)}))}_waitForThePromiseToSettle(o){this._state===null?this._nativeOfflineAudioContext.dispatchEvent(o):setTimeout(()=>this._waitForThePromiseToSettle(o))}},Aw={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",detune:0,frequency:440,periodicWave:void 0,type:"sine"},Tw=(t,e,n,s,i,r,o)=>class extends t{constructor(c,l){const u=i(c),h={...Aw,...l},d=n(u,h),f=r(u),p=f?s():null,m=c.sampleRate/2;super(c,!1,d,p),this._detune=e(this,f,d.detune,153600,-153600),this._frequency=e(this,f,d.frequency,m,-m),this._nativeOscillatorNode=d,this._onended=null,this._oscillatorNodeRenderer=p,this._oscillatorNodeRenderer!==null&&h.periodicWave!==void 0&&(this._oscillatorNodeRenderer.periodicWave=h.periodicWave)}get detune(){return this._detune}get frequency(){return this._frequency}get onended(){return this._onended}set onended(c){const l=typeof c=="function"?o(this,c):null;this._nativeOscillatorNode.onended=l;const u=this._nativeOscillatorNode.onended;this._onended=u!==null&&u===l?c:u}get type(){return this._nativeOscillatorNode.type}set type(c){this._nativeOscillatorNode.type=c,this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.periodicWave=null)}setPeriodicWave(c){this._nativeOscillatorNode.setPeriodicWave(c),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.periodicWave=c)}start(c=0){if(this._nativeOscillatorNode.start(c),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.start=c),this.context.state!=="closed"){fs(this);const l=()=>{this._nativeOscillatorNode.removeEventListener("ended",l),Ot(this)&&xi(this)};this._nativeOscillatorNode.addEventListener("ended",l)}}stop(c=0){this._nativeOscillatorNode.stop(c),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.stop=c)}},kw=(t,e,n,s,i)=>()=>{const r=new WeakMap;let o=null,a=null,c=null;const l=async(u,h)=>{let d=n(u);const f=Oe(d,h);if(!f){const p={channelCount:d.channelCount,channelCountMode:d.channelCountMode,channelInterpretation:d.channelInterpretation,detune:d.detune.value,frequency:d.frequency.value,periodicWave:o===null?void 0:o,type:d.type};d=e(h,p),a!==null&&d.start(a),c!==null&&d.stop(c)}return r.set(h,d),f?(await t(h,u.detune,d.detune),await t(h,u.frequency,d.frequency)):(await s(h,u.detune,d.detune),await s(h,u.frequency,d.frequency)),await i(u,h,d),d};return{set periodicWave(u){o=u},set start(u){a=u},set stop(u){c=u},render(u,h){const d=r.get(h);return d!==void 0?Promise.resolve(d):l(u,h)}}},Ew={channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",coneInnerAngle:360,coneOuterAngle:360,coneOuterGain:0,distanceModel:"inverse",maxDistance:1e4,orientationX:1,orientationY:0,orientationZ:0,panningModel:"equalpower",positionX:0,positionY:0,positionZ:0,refDistance:1,rolloffFactor:1},Mw=(t,e,n,s,i,r,o)=>class extends t{constructor(c,l){const u=i(c),h={...Ew,...l},d=n(u,h),f=r(u),p=f?s():null;super(c,!1,d,p),this._nativePannerNode=d,this._orientationX=e(this,f,d.orientationX,Ne,Ve),this._orientationY=e(this,f,d.orientationY,Ne,Ve),this._orientationZ=e(this,f,d.orientationZ,Ne,Ve),this._positionX=e(this,f,d.positionX,Ne,Ve),this._positionY=e(this,f,d.positionY,Ne,Ve),this._positionZ=e(this,f,d.positionZ,Ne,Ve),o(this,1)}get coneInnerAngle(){return this._nativePannerNode.coneInnerAngle}set coneInnerAngle(c){this._nativePannerNode.coneInnerAngle=c}get coneOuterAngle(){return this._nativePannerNode.coneOuterAngle}set coneOuterAngle(c){this._nativePannerNode.coneOuterAngle=c}get coneOuterGain(){return this._nativePannerNode.coneOuterGain}set coneOuterGain(c){this._nativePannerNode.coneOuterGain=c}get distanceModel(){return this._nativePannerNode.distanceModel}set distanceModel(c){this._nativePannerNode.distanceModel=c}get maxDistance(){return this._nativePannerNode.maxDistance}set maxDistance(c){this._nativePannerNode.maxDistance=c}get orientationX(){return this._orientationX}get orientationY(){return this._orientationY}get orientationZ(){return this._orientationZ}get panningModel(){return this._nativePannerNode.panningModel}set panningModel(c){this._nativePannerNode.panningModel=c}get positionX(){return this._positionX}get positionY(){return this._positionY}get positionZ(){return this._positionZ}get refDistance(){return this._nativePannerNode.refDistance}set refDistance(c){this._nativePannerNode.refDistance=c}get rolloffFactor(){return this._nativePannerNode.rolloffFactor}set rolloffFactor(c){this._nativePannerNode.rolloffFactor=c}},Fw=(t,e,n,s,i,r,o,a,c,l)=>()=>{const u=new WeakMap;let h=null;const d=async(f,p)=>{let m=null,g=r(f);const v={channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation},_={...v,coneInnerAngle:g.coneInnerAngle,coneOuterAngle:g.coneOuterAngle,coneOuterGain:g.coneOuterGain,distanceModel:g.distanceModel,maxDistance:g.maxDistance,panningModel:g.panningModel,refDistance:g.refDistance,rolloffFactor:g.rolloffFactor},C=Oe(g,p);if("bufferSize"in g)m=s(p,{...v,gain:1});else if(!C){const S={..._,orientationX:g.orientationX.value,orientationY:g.orientationY.value,orientationZ:g.orientationZ.value,positionX:g.positionX.value,positionY:g.positionY.value,positionZ:g.positionZ.value};g=i(p,S)}if(u.set(p,m===null?g:m),m!==null){if(h===null){if(o===null)throw new Error("Missing the native OfflineAudioContext constructor.");const T=new o(6,f.context.length,p.sampleRate),A=e(T,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:6});A.connect(T.destination),h=(async()=>{const D=await Promise.all([f.orientationX,f.orientationY,f.orientationZ,f.positionX,f.positionY,f.positionZ].map(async(O,q)=>{const N=n(T,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:q===0?1:0});return await a(T,O,N.offset),N}));for(let O=0;O<6;O+=1)D[O].connect(A,0,O),D[O].start(0);return l(T)})()}const S=await h,b=s(p,{...v,gain:1});await c(f,p,b);const w=[];for(let T=0;T<S.numberOfChannels;T+=1)w.push(S.getChannelData(T));let x=[w[0][0],w[1][0],w[2][0]],y=[w[3][0],w[4][0],w[5][0]],M=s(p,{...v,gain:1}),E=i(p,{..._,orientationX:x[0],orientationY:x[1],orientationZ:x[2],positionX:y[0],positionY:y[1],positionZ:y[2]});b.connect(M).connect(E.inputs[0]),E.connect(m);for(let T=128;T<S.length;T+=128){const A=[w[0][T],w[1][T],w[2][T]],D=[w[3][T],w[4][T],w[5][T]];if(A.some((O,q)=>O!==x[q])||D.some((O,q)=>O!==y[q])){x=A,y=D;const O=T/p.sampleRate;M.gain.setValueAtTime(0,O),M=s(p,{...v,gain:0}),E=i(p,{..._,orientationX:x[0],orientationY:x[1],orientationZ:x[2],positionX:y[0],positionY:y[1],positionZ:y[2]}),M.gain.setValueAtTime(1,O),b.connect(M).connect(E.inputs[0]),E.connect(m)}}return m}return C?(await t(p,f.orientationX,g.orientationX),await t(p,f.orientationY,g.orientationY),await t(p,f.orientationZ,g.orientationZ),await t(p,f.positionX,g.positionX),await t(p,f.positionY,g.positionY),await t(p,f.positionZ,g.positionZ)):(await a(p,f.orientationX,g.orientationX),await a(p,f.orientationY,g.orientationY),await a(p,f.orientationZ,g.orientationZ),await a(p,f.positionX,g.positionX),await a(p,f.positionY,g.positionY),await a(p,f.positionZ,g.positionZ)),xs(g)?await c(f,p,g.inputs[0]):await c(f,p,g),g};return{render(f,p){const m=u.get(p);return m!==void 0?Promise.resolve(m):d(f,p)}}},Iw={disableNormalization:!1},Lw=(t,e,n,s)=>class rp{constructor(r,o){const a=e(r),c=s({...Iw,...o}),l=t(a,c);return n.add(l),l}static[Symbol.hasInstance](r){return r!==null&&typeof r=="object"&&Object.getPrototypeOf(r)===rp.prototype||n.has(r)}},Ow=(t,e)=>(n,s,i)=>(t(s).replay(i),e(s,n,i)),Dw=(t,e,n)=>async(s,i,r)=>{const o=t(s);await Promise.all(o.activeInputs.map((a,c)=>Array.from(a).map(async([l,u])=>{const d=await e(l).render(l,i),f=s.context.destination;!n(l)&&(s!==f||!n(s))&&d.connect(r,u,c)})).reduce((a,c)=>[...a,...c],[]))},Nw=(t,e,n)=>async(s,i,r)=>{const o=e(s);await Promise.all(Array.from(o.activeInputs).map(async([a,c])=>{const u=await t(a).render(a,i);n(a)||u.connect(r,c)}))},zw=(t,e,n,s)=>i=>t(ai,()=>ai(i))?Promise.resolve(t(s,s)).then(r=>{if(!r){const o=n(i,512,0,1);i.oncomplete=()=>{o.onaudioprocess=null,o.disconnect()},o.onaudioprocess=()=>i.currentTime,o.connect(i.destination)}return i.startRendering()}):new Promise(r=>{const o=e(i,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});i.oncomplete=a=>{o.disconnect(),r(a.renderedBuffer)},o.connect(i.destination),i.startRendering()}),Pw=t=>(e,n)=>{t.set(e,n)},Rw=t=>(e,n)=>t.set(e,n),$w=(t,e,n,s,i,r,o,a)=>(c,l)=>n(c).render(c,l).then(()=>Promise.all(Array.from(s(l)).map(u=>n(u).render(u,l)))).then(()=>i(l)).then(u=>(typeof u.copyFromChannel!="function"?(o(u),kc(u)):e(r,()=>r(u))||a(u),t.add(u),u)),Bw={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",pan:0},Vw=(t,e,n,s,i,r)=>class extends t{constructor(a,c){const l=i(a),u={...Bw,...c},h=n(l,u),d=r(l),f=d?s():null;super(a,!1,h,f),this._pan=e(this,d,h.pan)}get pan(){return this._pan}},qw=(t,e,n,s,i)=>()=>{const r=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Oe(l,c);if(!u){const h={channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,pan:l.pan.value};l=e(c,h)}return r.set(c,l),u?await t(c,a.pan,l.pan):await s(c,a.pan,l.pan),xs(l)?await i(a,c,l.inputs[0]):await i(a,c,l),l};return{render(a,c){const l=r.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},jw=t=>()=>{if(t===null)return!1;try{new t({length:1,sampleRate:44100})}catch{return!1}return!0},Ww=(t,e)=>async()=>{if(t===null)return!0;if(e===null)return!1;const n=new Blob(['class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)'],{type:"application/javascript; charset=utf-8"}),s=new e(1,128,44100),i=URL.createObjectURL(n);let r=!1,o=!1;try{await s.audioWorklet.addModule(i);const a=new t(s,"a",{numberOfOutputs:0}),c=s.createOscillator();a.port.onmessage=()=>r=!0,a.onprocessorerror=()=>o=!0,c.connect(a),c.start(0),await s.startRendering(),await new Promise(l=>setTimeout(l))}catch{}finally{URL.revokeObjectURL(i)}return r&&!o},Uw=(t,e)=>()=>{if(e===null)return Promise.resolve(!1);const n=new e(1,1,44100),s=t(n,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});return new Promise(i=>{n.oncomplete=()=>{s.disconnect(),i(n.currentTime!==0)},n.startRendering()})},Gw=()=>new DOMException("","UnknownError"),Hw={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",curve:null,oversample:"none"},Yw=(t,e,n,s,i,r,o)=>class extends t{constructor(c,l){const u=i(c),h={...Hw,...l},d=n(u,h),p=r(u)?s():null;super(c,!0,d,p),this._isCurveNullified=!1,this._nativeWaveShaperNode=d,o(this,1)}get curve(){return this._isCurveNullified?null:this._nativeWaveShaperNode.curve}set curve(c){if(c===null)this._isCurveNullified=!0,this._nativeWaveShaperNode.curve=new Float32Array([0,0]);else{if(c.length<2)throw e();this._isCurveNullified=!1,this._nativeWaveShaperNode.curve=c}}get oversample(){return this._nativeWaveShaperNode.oversample}set oversample(c){this._nativeWaveShaperNode.oversample=c}},Xw=(t,e,n)=>()=>{const s=new WeakMap,i=async(r,o)=>{let a=e(r);if(!Oe(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,curve:a.curve,oversample:a.oversample};a=t(o,l)}return s.set(o,a),xs(a)?await n(r,o,a.inputs[0]):await n(r,o,a),a};return{render(r,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):i(r,o)}}},Kw=()=>typeof window>"u"?null:window,Zw=(t,e)=>n=>{n.copyFromChannel=(s,i,r=0)=>{const o=t(r),a=t(i);if(a>=n.numberOfChannels)throw e();const c=n.length,l=n.getChannelData(a),u=s.length;for(let h=o<0?-o:0;h+o<c&&h<u;h+=1)s[h]=l[h+o]},n.copyToChannel=(s,i,r=0)=>{const o=t(r),a=t(i);if(a>=n.numberOfChannels)throw e();const c=n.length,l=n.getChannelData(a),u=s.length;for(let h=o<0?-o:0;h+o<c&&h<u;h+=1)l[h+o]=s[h]}},Qw=t=>e=>{e.copyFromChannel=(n=>(s,i,r=0)=>{const o=t(r),a=t(i);if(o<e.length)return n.call(e,s,a,o)})(e.copyFromChannel),e.copyToChannel=(n=>(s,i,r=0)=>{const o=t(r),a=t(i);if(o<e.length)return n.call(e,s,a,o)})(e.copyToChannel)},Jw=t=>(e,n)=>{const s=n.createBuffer(1,1,44100);e.buffer===null&&(e.buffer=s),t(e,"buffer",i=>()=>{const r=i.call(e);return r===s?null:r},i=>r=>i.call(e,r===null?s:r))},e6=(t,e)=>(n,s)=>{s.channelCount=1,s.channelCountMode="explicit",Object.defineProperty(s,"channelCount",{get:()=>1,set:()=>{throw t()}}),Object.defineProperty(s,"channelCountMode",{get:()=>"explicit",set:()=>{throw t()}});const i=n.createBufferSource();e(s,()=>{const a=s.numberOfInputs;for(let c=0;c<a;c+=1)i.connect(s,0,c)},()=>i.disconnect(s))},op=(t,e,n)=>t.copyFromChannel===void 0?t.getChannelData(n)[0]:(t.copyFromChannel(e,n),e[0]),ap=t=>{if(t===null)return!1;const e=t.length;return e%2!==0?t[Math.floor(e/2)]!==0:t[e/2-1]+t[e/2]!==0},Ei=(t,e,n,s)=>{let i=t;for(;!i.hasOwnProperty(e);)i=Object.getPrototypeOf(i);const{get:r,set:o}=Object.getOwnPropertyDescriptor(i,e);Object.defineProperty(t,e,{get:n(r),set:s(o)})},t6=t=>({...t,outputChannelCount:t.outputChannelCount!==void 0?t.outputChannelCount:t.numberOfInputs===1&&t.numberOfOutputs===1?[t.channelCount]:Array.from({length:t.numberOfOutputs},()=>1)}),n6=t=>({...t,channelCount:t.numberOfOutputs}),s6=t=>{const{imag:e,real:n}=t;return e===void 0?n===void 0?{...t,imag:[0,0],real:[0,0]}:{...t,imag:Array.from(n,()=>0),real:n}:n===void 0?{...t,imag:e,real:Array.from(e,()=>0)}:{...t,imag:e,real:n}},cp=(t,e,n)=>{try{t.setValueAtTime(e,n)}catch(s){if(s.code!==9)throw s;cp(t,e,n+1e-7)}},i6=t=>{const e=t.createBufferSource();e.start();try{e.start()}catch{return!0}return!1},r6=t=>{const e=t.createBufferSource(),n=t.createBuffer(1,1,44100);e.buffer=n;try{e.start(0,1)}catch{return!1}return!0},o6=t=>{const e=t.createBufferSource();e.start();try{e.stop()}catch{return!1}return!0},Lc=t=>{const e=t.createOscillator();try{e.start(-1)}catch(n){return n instanceof RangeError}return!1},lp=t=>{const e=t.createBuffer(1,1,44100),n=t.createBufferSource();n.buffer=e,n.start(),n.stop();try{return n.stop(),!0}catch{return!1}},Oc=t=>{const e=t.createOscillator();try{e.stop(-1)}catch(n){return n instanceof RangeError}return!1},a6=t=>{const{port1:e,port2:n}=new MessageChannel;try{e.postMessage(t)}finally{e.close(),n.close()}},c6=t=>{t.start=(e=>(n=0,s=0,i)=>{const r=t.buffer,o=r===null?s:Math.min(r.duration,s);r!==null&&o>r.duration-.5/t.context.sampleRate?e.call(t,n,0,0):e.call(t,n,o,i)})(t.start)},up=(t,e)=>{const n=e.createGain();t.connect(n);const s=(i=>()=>{i.call(t,n),t.removeEventListener("ended",s)})(t.disconnect);t.addEventListener("ended",s),Ss(t,n),t.stop=(i=>{let r=!1;return(o=0)=>{if(r)try{i.call(t,o)}catch{n.gain.setValueAtTime(0,o)}else i.call(t,o),r=!0}})(t.stop)},As=(t,e)=>n=>{const s={value:t};return Object.defineProperties(n,{currentTarget:s,target:s}),typeof e=="function"?e.call(t,n):e.handleEvent.call(t,n)},l6=Mv(Wn),u6=Nv(Wn),h6=Hb(Xr),hp=new WeakMap,d6=hy(hp),ft=xb(new Map,new WeakMap),_t=Kw(),dp=Vy(ft,xt),Dc=uy(ze),Le=Dw(ze,Dc,zn),f6=Bv(dp,he,Le),le=py(Yr),Bt=pw(_t),re=Iy(Bt),fp=new WeakMap,pp=sy(As),Mi=Uy(_t),Nc=ky(Mi),zc=Ey(_t),mp=My(_t),ci=Hy(_t),ye=hb(Fv(qf),Dv(l6,u6,Ar,h6,Tr,ze,d6,Ci,he,Wn,Ot,zn,rr),ft,Cy(Fa,Tr,ze,he,oi,Ot),xt,Kr,$e,jb(Ar,Fa,ze,he,oi,le,Ot,re),Kb(fp,ze,ht),pp,le,Nc,zc,mp,re,ci),p6=$v(ye,f6,xt,dp,le,re),Pc=new WeakSet,Lu=qy(_t),gp=zb(new Uint32Array(1)),Rc=Zw(gp,xt),$c=Qw(gp),vp=qv(Pc,ft,$e,Lu,Bt,jw(Lu),Rc,$c),Zr=zv(We),bp=Nw(Dc,Si,zn),St=Fb(bp),Ts=Wy(Zr,ft,i6,r6,o6,Lc,lp,Oc,c6,Jw(Ei),up),At=Ow(dy(Si),bp),m6=Uv(St,Ts,he,At,Le),pt=db(Iv(jf),fp,Tc,fb,xv,Sv,Av,Tv,kv,ka,$f,Mi,cp),g6=Wv(ye,m6,pt,Ee,Ts,le,re,As),v6=eb(ye,tb,xt,Ee,Gy(We,Ei),le,re,Le),b6=Cb(St,sp,he,At,Le),Un=Rw(hp),y6=_b(ye,pt,b6,Kr,sp,le,re,Un),rn=$y(Wn,zc),w6=e6(Ee,rn),on=ew(Mi,w6),_6=Tb(on,he,Le),C6=Ab(ye,_6,on,le,re),x6=Mb(Ti,he,Le),S6=Eb(ye,x6,Ti,le,re,n6),A6=sw(Zr,Ts,We,rn),ks=nw(Zr,ft,A6,Lc,Oc),T6=Nb(St,ks,he,At,Le),k6=Db(ye,pt,T6,ks,le,re,As),yp=iw($e,Ei),E6=$b(yp,he,Le),M6=Rb(ye,E6,yp,le,re,Un),F6=Gb(St,ip,he,At,Le),I6=Ub(ye,pt,F6,ip,le,re,Un),wp=rw($e),L6=ey(St,wp,he,At,Le),O6=Jb(ye,pt,L6,wp,$e,le,re,Un),D6=cy(St,We,he,At,Le),N6=ay(ye,pt,D6,We,le,re),z6=lw(Kr,Ee,ki,$e),Qr=zw(ft,We,ki,Uw(We,Bt)),P6=_y(Ts,he,Bt,Le,Qr),R6=ow(z6),$6=yy(ye,R6,P6,le,re,Un),B6=nb(pt,on,ks,ki,$e,op,re,Ei),_p=new WeakMap,V6=Ry(v6,B6,pp,re,_p,As),Cp=mw(Zr,ft,Lc,lp,Oc,up),q6=kw(St,Cp,he,At,Le),j6=Tw(ye,pt,Cp,q6,le,re,As),xp=Lb(Ts),W6=Cw(xp,Ee,We,ap,rn),Jr=_w(xp,Ee,W6,ap,rn,Mi,Ei),U6=vw(Ar,Ee,on,We,ki,Jr,$e,Tr,op,rn),Sp=gw(U6),G6=Fw(St,on,ks,We,Sp,he,Bt,At,Le,Qr),H6=Mw(ye,pt,Sp,G6,le,re,Un),Y6=bw(xt),X6=Lw(Y6,le,new WeakSet,s6),K6=ww(on,Ti,We,Jr,$e,rn),Ap=yw(K6,$e),Z6=qw(St,Ap,he,At,Le),Q6=Vw(ye,pt,Ap,Z6,le,re),J6=Xw(Jr,he,Le),e_=Yw(ye,Ee,Jr,J6,le,re,Un),Tp=Ly(_t),Bc=iy(_t),kp=new WeakMap,t_=my(kp,Bt),n_=Tp?Ov(ft,$e,ny(_t),Bc,ry(Ev),le,t_,re,ci,new WeakMap,new WeakMap,Ww(ci,Bt),_t):void 0,s_=Fy(Nc,re),i_=qb(Pc,ft,Vb,ty,new WeakSet,le,s_,xr,ai,Rc,$c),Ep=yb(n_,p6,vp,g6,y6,C6,S6,k6,M6,i_,I6,O6,N6,$6,V6,j6,H6,X6,Q6,e_),r_=Oy(ye,uw,le,re),o_=Ny(ye,hw,le,re),a_=zy(ye,dw,le,re),c_=fw(Ee,re),l_=Py(ye,c_,le),u_=Jv(Ep,Ee,$e,Gw,r_,o_,a_,l_,Mi),Vc=gy(_p),h_=Pv(Vc),Mp=Ib(xt),d_=Yb(Vc),Fp=Zb(xt),Ip=new WeakMap,f_=ly(Ip,ht),p_=Jy(Mp,xt,Ee,on,Ti,ks,We,ki,$e,Fp,Bc,f_,rn),m_=Xy(Ee,p_,We,$e,rn),g_=bb(St,Mp,Ts,on,Ti,ks,We,d_,Fp,Bc,he,ci,Bt,At,Le,Qr),v_=fy(kp),b_=Pw(Ip),Ou=Tp?mb(h_,ye,pt,g_,m_,ze,v_,le,re,ci,t6,b_,a6,As):void 0,y_=Bb($e,Bt),w_=$w(Pc,ft,Dc,Vc,Qr,xr,Rc,$c),__=Sw(Ep,ft,Ee,y_,w_),C_=xy(Yr,Nc),x_=Sy(Ac,zc),S_=Ay(Tc,mp),A_=Ty(Yr,re);function tt(t){return t===void 0}function Q(t){return t!==void 0}function T_(t){return typeof t=="function"}function en(t){return typeof t=="number"}function Cn(t){return Object.prototype.toString.call(t)==="[object Object]"&&t.constructor===Object}function k_(t){return typeof t=="boolean"}function lt(t){return Array.isArray(t)}function Pt(t){return typeof t=="string"}function Gi(t){return Pt(t)&&/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i.test(t)}function G(t,e){if(!t)throw new Error(e)}function Qe(t,e,n=1/0){if(!(e<=t&&t<=n))throw new RangeError(`Value must be within [${e}, ${n}], got: ${t}`)}function Lp(t){!t.isOffline&&t.state!=="running"&&qc('The AudioContext is "suspended". Invoke Tone.start() from a user action to start the audio.')}let Op=!1,Du=!1;function Nu(t){Op=t}function E_(t){tt(t)&&Op&&!Du&&(Du=!0,qc("Events scheduled inside of scheduled callbacks should use the passed in scheduling time. See https://github.com/Tonejs/Tone.js/wiki/Accurate-Timing"))}let Dp=console;function M_(...t){Dp.log(...t)}function qc(...t){Dp.warn(...t)}function F_(t){return new u_(t)}function I_(t,e,n){return new __(t,e,n)}const He=typeof self=="object"?self:null,L_=He&&(He.hasOwnProperty("AudioContext")||He.hasOwnProperty("webkitAudioContext"));function O_(t,e,n){return G(Q(Ou),"AudioWorkletNode only works in a secure context (https or localhost)"),new(t instanceof(He==null?void 0:He.BaseAudioContext)?He==null?void 0:He.AudioWorkletNode:Ou)(t,e,n)}function mt(t,e,n,s){var i=arguments.length,r=i<3?e:s===null?s=Object.getOwnPropertyDescriptor(e,n):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(t,e,n,s);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(r=(i<3?o(r):i>3?o(e,n,r):o(e,n))||r);return i>3&&r&&Object.defineProperty(e,n,r),r}function be(t,e,n,s){function i(r){return r instanceof n?r:new n(function(o){o(r)})}return new(n||(n=Promise))(function(r,o){function a(u){try{l(s.next(u))}catch(h){o(h)}}function c(u){try{l(s.throw(u))}catch(h){o(h)}}function l(u){u.done?r(u.value):i(u.value).then(a,c)}l((s=s.apply(t,e||[])).next())})}class D_{constructor(e,n,s,i){this._callback=e,this._type=n,this._minimumUpdateInterval=Math.max(128/(i||44100),.001),this.updateInterval=s,this._createClock()}_createWorker(){const e=new Blob([`
			// the initial timeout time
			let timeoutTime =  ${(this._updateInterval*1e3).toFixed(1)};
			// onmessage callback
			self.onmessage = function(msg){
				timeoutTime = parseInt(msg.data);
			};
			// the tick function which posts a message
			// and schedules a new tick
			function tick(){
				setTimeout(tick, timeoutTime);
				self.postMessage('tick');
			}
			// call tick initially
			tick();
			`],{type:"text/javascript"}),n=URL.createObjectURL(e),s=new Worker(n);s.onmessage=this._callback.bind(this),this._worker=s}_createTimeout(){this._timeout=setTimeout(()=>{this._createTimeout(),this._callback()},this._updateInterval*1e3)}_createClock(){if(this._type==="worker")try{this._createWorker()}catch{this._type="timeout",this._createClock()}else this._type==="timeout"&&this._createTimeout()}_disposeClock(){this._timeout&&clearTimeout(this._timeout),this._worker&&(this._worker.terminate(),this._worker.onmessage=null)}get updateInterval(){return this._updateInterval}set updateInterval(e){var n;this._updateInterval=Math.max(e,this._minimumUpdateInterval),this._type==="worker"&&((n=this._worker)===null||n===void 0||n.postMessage(this._updateInterval*1e3))}get type(){return this._type}set type(e){this._disposeClock(),this._type=e,this._createClock()}dispose(){this._disposeClock()}}function Pn(t){return S_(t)}function Xt(t){return x_(t)}function or(t){return A_(t)}function es(t){return C_(t)}function N_(t){return t instanceof vp}function z_(t,e){return t==="value"||Pn(e)||Xt(e)||N_(e)}function xn(t,...e){if(!e.length)return t;const n=e.shift();if(Cn(t)&&Cn(n))for(const s in n)z_(s,n[s])?t[s]=n[s]:Cn(n[s])?(t[s]||Object.assign(t,{[s]:{}}),xn(t[s],n[s])):Object.assign(t,{[s]:n[s]});return xn(t,...e)}function P_(t,e){return t.length===e.length&&t.every((n,s)=>e[s]===n)}function V(t,e,n=[],s){const i={},r=Array.from(e);if(Cn(r[0])&&s&&!Reflect.has(r[0],s)&&(Object.keys(r[0]).some(a=>Reflect.has(t,a))||(xn(i,{[s]:r[0]}),n.splice(n.indexOf(s),1),r.shift())),r.length===1&&Cn(r[0]))xn(i,r[0]);else for(let o=0;o<n.length;o++)Q(r[o])&&(i[n[o]]=r[o]);return xn(t,i)}function R_(t){return t.constructor.getDefaults()}function ls(t,e){return tt(t)?e:t}function zu(t,e){return e.forEach(n=>{Reflect.has(t,n)&&delete t[n]}),t}/**
 * Tone.js
 * @author Yotam Mann
 * @license http://opensource.org/licenses/MIT MIT License
 * @copyright 2014-2024 Yotam Mann
 */class Vt{constructor(){this.debug=!1,this._wasDisposed=!1}static getDefaults(){return{}}log(...e){(this.debug||He&&this.toString()===He.TONE_DEBUG_CLASS)&&M_(this,...e)}dispose(){return this._wasDisposed=!0,this}get disposed(){return this._wasDisposed}toString(){return this.name}}Vt.version=Rf;const jc=1e-6;function ps(t,e){return t>e+jc}function Na(t,e){return ps(t,e)||rt(t,e)}function Fr(t,e){return t+jc<e}function rt(t,e){return Math.abs(t-e)<jc}function $_(t,e,n){return Math.max(Math.min(t,n),e)}class nt extends Vt{constructor(){super(),this.name="Timeline",this._timeline=[];const e=V(nt.getDefaults(),arguments,["memory"]);this.memory=e.memory,this.increasing=e.increasing}static getDefaults(){return{memory:1/0,increasing:!1}}get length(){return this._timeline.length}add(e){if(G(Reflect.has(e,"time"),"Timeline: events must have a time attribute"),e.time=e.time.valueOf(),this.increasing&&this.length){const n=this._timeline[this.length-1];G(Na(e.time,n.time),"The time must be greater than or equal to the last scheduled time"),this._timeline.push(e)}else{const n=this._search(e.time);this._timeline.splice(n+1,0,e)}if(this.length>this.memory){const n=this.length-this.memory;this._timeline.splice(0,n)}return this}remove(e){const n=this._timeline.indexOf(e);return n!==-1&&this._timeline.splice(n,1),this}get(e,n="time"){const s=this._search(e,n);return s!==-1?this._timeline[s]:null}peek(){return this._timeline[0]}shift(){return this._timeline.shift()}getAfter(e,n="time"){const s=this._search(e,n);return s+1<this._timeline.length?this._timeline[s+1]:null}getBefore(e){const n=this._timeline.length;if(n>0&&this._timeline[n-1].time<e)return this._timeline[n-1];const s=this._search(e);return s-1>=0?this._timeline[s-1]:null}cancel(e){if(this._timeline.length>1){let n=this._search(e);if(n>=0)if(rt(this._timeline[n].time,e)){for(let s=n;s>=0&&rt(this._timeline[s].time,e);s--)n=s;this._timeline=this._timeline.slice(0,n)}else this._timeline=this._timeline.slice(0,n+1);else this._timeline=[]}else this._timeline.length===1&&Na(this._timeline[0].time,e)&&(this._timeline=[]);return this}cancelBefore(e){const n=this._search(e);return n>=0&&(this._timeline=this._timeline.slice(n+1)),this}previousEvent(e){const n=this._timeline.indexOf(e);return n>0?this._timeline[n-1]:null}_search(e,n="time"){if(this._timeline.length===0)return-1;let s=0;const i=this._timeline.length;let r=i;if(i>0&&this._timeline[i-1][n]<=e)return i-1;for(;s<r;){let o=Math.floor(s+(r-s)/2);const a=this._timeline[o],c=this._timeline[o+1];if(rt(a[n],e)){for(let l=o;l<this._timeline.length;l++){const u=this._timeline[l];if(rt(u[n],e))o=l;else break}return o}else{if(Fr(a[n],e)&&ps(c[n],e))return o;ps(a[n],e)?r=o:s=o+1}}return-1}_iterate(e,n=0,s=this._timeline.length-1){this._timeline.slice(n,s+1).forEach(e)}forEach(e){return this._iterate(e),this}forEachBefore(e,n){const s=this._search(e);return s!==-1&&this._iterate(n,0,s),this}forEachAfter(e,n){const s=this._search(e);return this._iterate(n,s+1),this}forEachBetween(e,n,s){let i=this._search(e),r=this._search(n);return i!==-1&&r!==-1?(this._timeline[i].time!==e&&(i+=1),this._timeline[r].time===n&&(r-=1),this._iterate(s,i,r)):i===-1&&this._iterate(s,0,r),this}forEachFrom(e,n){let s=this._search(e);for(;s>=0&&this._timeline[s].time>=e;)s--;return this._iterate(n,s+1),this}forEachAtTime(e,n){const s=this._search(e);if(s!==-1&&rt(this._timeline[s].time,e)){let i=s;for(let r=s;r>=0&&rt(this._timeline[r].time,e);r--)i=r;this._iterate(r=>{n(r)},i,s)}return this}dispose(){return super.dispose(),this._timeline=[],this}}const Np=[];function eo(t){Np.push(t)}function B_(t){Np.forEach(e=>e(t))}const zp=[];function to(t){zp.push(t)}function V_(t){zp.forEach(e=>e(t))}class Fi extends Vt{constructor(){super(...arguments),this.name="Emitter"}on(e,n){return e.split(/\W+/).forEach(i=>{tt(this._events)&&(this._events={}),this._events.hasOwnProperty(i)||(this._events[i]=[]),this._events[i].push(n)}),this}once(e,n){const s=(...i)=>{n(...i),this.off(e,s)};return this.on(e,s),this}off(e,n){return e.split(/\W+/).forEach(i=>{if(tt(this._events)&&(this._events={}),this._events.hasOwnProperty(i))if(tt(n))this._events[i]=[];else{const r=this._events[i];for(let o=r.length-1;o>=0;o--)r[o]===n&&r.splice(o,1)}}),this}emit(e,...n){if(this._events&&this._events.hasOwnProperty(e)){const s=this._events[e].slice(0);for(let i=0,r=s.length;i<r;i++)s[i].apply(this,n)}return this}static mixin(e){["on","once","off","emit"].forEach(n=>{const s=Object.getOwnPropertyDescriptor(Fi.prototype,n);Object.defineProperty(e.prototype,n,s)})}dispose(){return super.dispose(),this._events=void 0,this}}class Pp extends Fi{constructor(){super(...arguments),this.isOffline=!1}toJSON(){return{}}}class Ii extends Pp{constructor(){var e,n;super(),this.name="Context",this._constants=new Map,this._timeouts=new nt,this._timeoutIds=0,this._initialized=!1,this._closeStarted=!1,this.isOffline=!1,this._workletPromise=null;const s=V(Ii.getDefaults(),arguments,["context"]);s.context?(this._context=s.context,this._latencyHint=((e=arguments[0])===null||e===void 0?void 0:e.latencyHint)||""):(this._context=F_({latencyHint:s.latencyHint}),this._latencyHint=s.latencyHint),this._ticker=new D_(this.emit.bind(this,"tick"),s.clockSource,s.updateInterval,this._context.sampleRate),this.on("tick",this._timeoutLoop.bind(this)),this._context.onstatechange=()=>{this.emit("statechange",this.state)},this[!((n=arguments[0])===null||n===void 0)&&n.hasOwnProperty("updateInterval")?"_lookAhead":"lookAhead"]=s.lookAhead}static getDefaults(){return{clockSource:"worker",latencyHint:"interactive",lookAhead:.1,updateInterval:.05}}initialize(){return this._initialized||(B_(this),this._initialized=!0),this}createAnalyser(){return this._context.createAnalyser()}createOscillator(){return this._context.createOscillator()}createBufferSource(){return this._context.createBufferSource()}createBiquadFilter(){return this._context.createBiquadFilter()}createBuffer(e,n,s){return this._context.createBuffer(e,n,s)}createChannelMerger(e){return this._context.createChannelMerger(e)}createChannelSplitter(e){return this._context.createChannelSplitter(e)}createConstantSource(){return this._context.createConstantSource()}createConvolver(){return this._context.createConvolver()}createDelay(e){return this._context.createDelay(e)}createDynamicsCompressor(){return this._context.createDynamicsCompressor()}createGain(){return this._context.createGain()}createIIRFilter(e,n){return this._context.createIIRFilter(e,n)}createPanner(){return this._context.createPanner()}createPeriodicWave(e,n,s){return this._context.createPeriodicWave(e,n,s)}createStereoPanner(){return this._context.createStereoPanner()}createWaveShaper(){return this._context.createWaveShaper()}createMediaStreamSource(e){return G(es(this._context),"Not available if OfflineAudioContext"),this._context.createMediaStreamSource(e)}createMediaElementSource(e){return G(es(this._context),"Not available if OfflineAudioContext"),this._context.createMediaElementSource(e)}createMediaStreamDestination(){return G(es(this._context),"Not available if OfflineAudioContext"),this._context.createMediaStreamDestination()}decodeAudioData(e){return this._context.decodeAudioData(e)}get currentTime(){return this._context.currentTime}get state(){return this._context.state}get sampleRate(){return this._context.sampleRate}get listener(){return this.initialize(),this._listener}set listener(e){G(!this._initialized,"The listener cannot be set after initialization."),this._listener=e}get transport(){return this.initialize(),this._transport}set transport(e){G(!this._initialized,"The transport cannot be set after initialization."),this._transport=e}get draw(){return this.initialize(),this._draw}set draw(e){G(!this._initialized,"Draw cannot be set after initialization."),this._draw=e}get destination(){return this.initialize(),this._destination}set destination(e){G(!this._initialized,"The destination cannot be set after initialization."),this._destination=e}createAudioWorkletNode(e,n){return O_(this.rawContext,e,n)}addAudioWorkletModule(e){return be(this,void 0,void 0,function*(){G(Q(this.rawContext.audioWorklet),"AudioWorkletNode is only available in a secure context (https or localhost)"),this._workletPromise||(this._workletPromise=this.rawContext.audioWorklet.addModule(e)),yield this._workletPromise})}workletsAreReady(){return be(this,void 0,void 0,function*(){(yield this._workletPromise)?this._workletPromise:Promise.resolve()})}get updateInterval(){return this._ticker.updateInterval}set updateInterval(e){this._ticker.updateInterval=e}get clockSource(){return this._ticker.type}set clockSource(e){this._ticker.type=e}get lookAhead(){return this._lookAhead}set lookAhead(e){this._lookAhead=e,this.updateInterval=e?e/2:.01}get latencyHint(){return this._latencyHint}get rawContext(){return this._context}now(){return this._context.currentTime+this._lookAhead}immediate(){return this._context.currentTime}resume(){return es(this._context)?this._context.resume():Promise.resolve()}close(){return be(this,void 0,void 0,function*(){es(this._context)&&this.state!=="closed"&&!this._closeStarted&&(this._closeStarted=!0,yield this._context.close()),this._initialized&&V_(this)})}getConstant(e){if(this._constants.has(e))return this._constants.get(e);{const n=this._context.createBuffer(1,128,this._context.sampleRate),s=n.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=e;const i=this._context.createBufferSource();return i.channelCount=1,i.channelCountMode="explicit",i.buffer=n,i.loop=!0,i.start(0),this._constants.set(e,i),i}}dispose(){return super.dispose(),this._ticker.dispose(),this._timeouts.dispose(),Object.keys(this._constants).map(e=>this._constants[e].disconnect()),this.close(),this}_timeoutLoop(){const e=this.now();this._timeouts.forEachBefore(e,n=>{n.callback(),this._timeouts.remove(n)})}setTimeout(e,n){this._timeoutIds++;const s=this.now();return this._timeouts.add({callback:e,id:this._timeoutIds,time:s+n}),this._timeoutIds}clearTimeout(e){return this._timeouts.forEach(n=>{n.id===e&&this._timeouts.remove(n)}),this}clearInterval(e){return this.clearTimeout(e)}setInterval(e,n){const s=++this._timeoutIds,i=()=>{const r=this.now();this._timeouts.add({callback:()=>{e(),i()},id:s,time:r+n})};return i(),s}}class q_ extends Pp{constructor(){super(...arguments),this.lookAhead=0,this.latencyHint=0,this.isOffline=!1}createAnalyser(){return{}}createOscillator(){return{}}createBufferSource(){return{}}createBiquadFilter(){return{}}createBuffer(e,n,s){return{}}createChannelMerger(e){return{}}createChannelSplitter(e){return{}}createConstantSource(){return{}}createConvolver(){return{}}createDelay(e){return{}}createDynamicsCompressor(){return{}}createGain(){return{}}createIIRFilter(e,n){return{}}createPanner(){return{}}createPeriodicWave(e,n,s){return{}}createStereoPanner(){return{}}createWaveShaper(){return{}}createMediaStreamSource(e){return{}}createMediaElementSource(e){return{}}createMediaStreamDestination(){return{}}decodeAudioData(e){return Promise.resolve({})}createAudioWorkletNode(e,n){return{}}get rawContext(){return{}}addAudioWorkletModule(e){return be(this,void 0,void 0,function*(){return Promise.resolve()})}resume(){return Promise.resolve()}setTimeout(e,n){return 0}clearTimeout(e){return this}setInterval(e,n){return 0}clearInterval(e){return this}getConstant(e){return{}}get currentTime(){return 0}get state(){return{}}get sampleRate(){return 0}get listener(){return{}}get transport(){return{}}get draw(){return{}}set draw(e){}get destination(){return{}}set destination(e){}now(){return 0}immediate(){return 0}}function oe(t,e){lt(e)?e.forEach(n=>oe(t,n)):Object.defineProperty(t,e,{enumerable:!0,writable:!1})}function Li(t,e){lt(e)?e.forEach(n=>Li(t,n)):Object.defineProperty(t,e,{writable:!0})}const ee=()=>{};class ae extends Vt{constructor(){super(),this.name="ToneAudioBuffer",this.onload=ee;const e=V(ae.getDefaults(),arguments,["url","onload","onerror"]);this.reverse=e.reverse,this.onload=e.onload,Pt(e.url)?this.load(e.url).catch(e.onerror):e.url&&this.set(e.url)}static getDefaults(){return{onerror:ee,onload:ee,reverse:!1}}get sampleRate(){return this._buffer?this._buffer.sampleRate:qe().sampleRate}set(e){return e instanceof ae?e.loaded?this._buffer=e.get():e.onload=()=>{this.set(e),this.onload(this)}:this._buffer=e,this._reversed&&this._reverse(),this}get(){return this._buffer}load(e){return be(this,void 0,void 0,function*(){const n=ae.load(e).then(s=>{this.set(s),this.onload(this)});ae.downloads.push(n);try{yield n}finally{const s=ae.downloads.indexOf(n);ae.downloads.splice(s,1)}return this})}dispose(){return super.dispose(),this._buffer=void 0,this}fromArray(e){const n=lt(e)&&e[0].length>0,s=n?e.length:1,i=n?e[0].length:e.length,r=qe(),o=r.createBuffer(s,i,r.sampleRate),a=!n&&s===1?[e]:e;for(let c=0;c<s;c++)o.copyToChannel(a[c],c);return this._buffer=o,this}toMono(e){if(en(e))this.fromArray(this.toArray(e));else{let n=new Float32Array(this.length);const s=this.numberOfChannels;for(let i=0;i<s;i++){const r=this.toArray(i);for(let o=0;o<r.length;o++)n[o]+=r[o]}n=n.map(i=>i/s),this.fromArray(n)}return this}toArray(e){if(en(e))return this.getChannelData(e);if(this.numberOfChannels===1)return this.toArray(0);{const n=[];for(let s=0;s<this.numberOfChannels;s++)n[s]=this.getChannelData(s);return n}}getChannelData(e){return this._buffer?this._buffer.getChannelData(e):new Float32Array(0)}slice(e,n=this.duration){G(this.loaded,"Buffer is not loaded");const s=Math.floor(e*this.sampleRate),i=Math.floor(n*this.sampleRate);G(s<i,"The start time must be less than the end time");const r=i-s,o=qe().createBuffer(this.numberOfChannels,r,this.sampleRate);for(let a=0;a<this.numberOfChannels;a++)o.copyToChannel(this.getChannelData(a).subarray(s,i),a);return new ae(o)}_reverse(){if(this.loaded)for(let e=0;e<this.numberOfChannels;e++)this.getChannelData(e).reverse();return this}get loaded(){return this.length>0}get duration(){return this._buffer?this._buffer.duration:0}get length(){return this._buffer?this._buffer.length:0}get numberOfChannels(){return this._buffer?this._buffer.numberOfChannels:0}get reverse(){return this._reversed}set reverse(e){this._reversed!==e&&(this._reversed=e,this._reverse())}static fromArray(e){return new ae().fromArray(e)}static fromUrl(e){return be(this,void 0,void 0,function*(){return yield new ae().load(e)})}static load(e){return be(this,void 0,void 0,function*(){const n=ae.baseUrl===""||ae.baseUrl.endsWith("/")?ae.baseUrl:ae.baseUrl+"/",s=yield fetch(n+e);if(!s.ok)throw new Error(`could not load url: ${e}`);const i=yield s.arrayBuffer();return yield qe().decodeAudioData(i)})}static supportsType(e){const n=e.split("."),s=n[n.length-1];return document.createElement("audio").canPlayType("audio/"+s)!==""}static loaded(){return be(this,void 0,void 0,function*(){for(yield Promise.resolve();ae.downloads.length;)yield ae.downloads[0]})}}ae.baseUrl="";ae.downloads=[];class no extends Ii{constructor(){super({clockSource:"offline",context:or(arguments[0])?arguments[0]:I_(arguments[0],arguments[1]*arguments[2],arguments[2]),lookAhead:0,updateInterval:or(arguments[0])?128/arguments[0].sampleRate:128/arguments[2]}),this.name="OfflineContext",this._currentTime=0,this.isOffline=!0,this._duration=or(arguments[0])?arguments[0].length/arguments[0].sampleRate:arguments[1]}now(){return this._currentTime}get currentTime(){return this._currentTime}_renderClock(e){return be(this,void 0,void 0,function*(){let n=0;for(;this._duration-this._currentTime>=0;){this.emit("tick"),this._currentTime+=128/this.sampleRate,n++;const s=Math.floor(this.sampleRate/128);e&&n%s===0&&(yield new Promise(i=>setTimeout(i,1)))}})}render(){return be(this,arguments,void 0,function*(e=!0){yield this.workletsAreReady(),yield this._renderClock(e);const n=yield this._context.startRendering();return new ae(n)})}close(){return Promise.resolve()}}const Rp=new q_;let vn=Rp;function qe(){return vn===Rp&&L_&&j_(new Ii),vn}function j_(t,e=!1){e&&vn.dispose(),es(t)?vn=new Ii(t):or(t)?vn=new no(t):vn=t}function W_(){return vn.resume()}if(He&&!He.TONE_SILENCE_LOGGING){const e=` * Tone.js v${Rf} * `;console.log(`%c${e}`,"background: #000; color: #fff")}function U_(t){return Math.pow(10,t/20)}function G_(t){return 20*(Math.log(t)/Math.LN10)}function $p(t){return Math.pow(2,t/12)}let so=440;function H_(){return so}function Y_(t){so=t}function za(t){return Math.round(Bp(t))}function Bp(t){return 69+12*Math.log2(t/so)}function X_(t){return so*Math.pow(2,(t-69)/12)}class Wc extends Vt{constructor(e,n,s){super(),this.defaultUnits="s",this._val=n,this._units=s,this.context=e,this._expressions=this._getExpressions()}_getExpressions(){return{hz:{method:e=>this._frequencyToUnits(parseFloat(e)),regexp:/^(\d+(?:\.\d+)?)hz$/i},i:{method:e=>this._ticksToUnits(parseInt(e,10)),regexp:/^(\d+)i$/i},m:{method:e=>this._beatsToUnits(parseInt(e,10)*this._getTimeSignature()),regexp:/^(\d+)m$/i},n:{method:(e,n)=>{const s=parseInt(e,10),i=n==="."?1.5:1;return s===1?this._beatsToUnits(this._getTimeSignature())*i:this._beatsToUnits(4/s)*i},regexp:/^(\d+)n(\.?)$/i},number:{method:e=>this._expressions[this.defaultUnits].method.call(this,e),regexp:/^(\d+(?:\.\d+)?)$/},s:{method:e=>this._secondsToUnits(parseFloat(e)),regexp:/^(\d+(?:\.\d+)?)s$/},samples:{method:e=>parseInt(e,10)/this.context.sampleRate,regexp:/^(\d+)samples$/},t:{method:e=>{const n=parseInt(e,10);return this._beatsToUnits(8/(Math.floor(n)*3))},regexp:/^(\d+)t$/i},tr:{method:(e,n,s)=>{let i=0;return e&&e!=="0"&&(i+=this._beatsToUnits(this._getTimeSignature()*parseFloat(e))),n&&n!=="0"&&(i+=this._beatsToUnits(parseFloat(n))),s&&s!=="0"&&(i+=this._beatsToUnits(parseFloat(s)/4)),i},regexp:/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?$/}}}valueOf(){if(this._val instanceof Wc&&this.fromType(this._val),tt(this._val))return this._noArg();if(Pt(this._val)&&tt(this._units)){for(const e in this._expressions)if(this._expressions[e].regexp.test(this._val.trim())){this._units=e;break}}else if(Cn(this._val)){let e=0;for(const n in this._val)if(Q(this._val[n])){const s=this._val[n],i=new this.constructor(this.context,n).valueOf()*s;e+=i}return e}if(Q(this._units)){const e=this._expressions[this._units],n=this._val.toString().trim().match(e.regexp);return n?e.method.apply(this,n.slice(1)):e.method.call(this,this._val)}else return Pt(this._val)?parseFloat(this._val):this._val}_frequencyToUnits(e){return 1/e}_beatsToUnits(e){return 60/this._getBpm()*e}_secondsToUnits(e){return e}_ticksToUnits(e){return e*this._beatsToUnits(1)/this._getPPQ()}_noArg(){return this._now()}_getBpm(){return this.context.transport.bpm.value}_getTimeSignature(){return this.context.transport.timeSignature}_getPPQ(){return this.context.transport.PPQ}fromType(e){switch(this._units=void 0,this.defaultUnits){case"s":this._val=e.toSeconds();break;case"i":this._val=e.toTicks();break;case"hz":this._val=e.toFrequency();break;case"midi":this._val=e.toMidi();break}return this}toFrequency(){return 1/this.toSeconds()}toSamples(){return this.toSeconds()*this.context.sampleRate}toMilliseconds(){return this.toSeconds()*1e3}}class at extends Wc{constructor(){super(...arguments),this.name="TimeClass"}_getExpressions(){return Object.assign(super._getExpressions(),{now:{method:e=>this._now()+new this.constructor(this.context,e).valueOf(),regexp:/^\+(.+)/},quantize:{method:e=>{const n=new at(this.context,e).valueOf();return this._secondsToUnits(this.context.transport.nextSubdivision(n))},regexp:/^@(.+)/}})}quantize(e,n=1){const s=new this.constructor(this.context,e).valueOf(),i=this.valueOf(),a=Math.round(i/s)*s-i;return i+a*n}toNotation(){const e=this.toSeconds(),n=["1m"];for(let r=1;r<9;r++){const o=Math.pow(2,r);n.push(o+"n."),n.push(o+"n"),n.push(o+"t")}n.push("0");let s=n[0],i=new at(this.context,n[0]).toSeconds();return n.forEach(r=>{const o=new at(this.context,r).toSeconds();Math.abs(o-e)<Math.abs(i-e)&&(s=r,i=o)}),s}toBarsBeatsSixteenths(){const e=this._beatsToUnits(1);let n=this.valueOf()/e;n=parseFloat(n.toFixed(4));const s=Math.floor(n/this._getTimeSignature());let i=n%1*4;n=Math.floor(n)%this._getTimeSignature();const r=i.toString();return r.length>3&&(i=parseFloat(parseFloat(r).toFixed(3))),[s,n,i].join(":")}toTicks(){const e=this._beatsToUnits(1);return this.valueOf()/e*this._getPPQ()}toSeconds(){return this.valueOf()}toMidi(){return za(this.toFrequency())}_now(){return this.context.now()}}class Je extends at{constructor(){super(...arguments),this.name="Frequency",this.defaultUnits="hz"}static get A4(){return H_()}static set A4(e){Y_(e)}_getExpressions(){return Object.assign({},super._getExpressions(),{midi:{regexp:/^(\d+(?:\.\d+)?midi)/,method(e){return this.defaultUnits==="midi"?e:Je.mtof(e)}},note:{regexp:/^([a-g]{1}(?:b|#|##|x|bb|###|#x|x#|bbb)?)(-?[0-9]+)/i,method(e,n){const i=K_[e.toLowerCase()]+(parseInt(n,10)+1)*12;return this.defaultUnits==="midi"?i:Je.mtof(i)}},tr:{regexp:/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?/,method(e,n,s){let i=1;return e&&e!=="0"&&(i*=this._beatsToUnits(this._getTimeSignature()*parseFloat(e))),n&&n!=="0"&&(i*=this._beatsToUnits(parseFloat(n))),s&&s!=="0"&&(i*=this._beatsToUnits(parseFloat(s)/4)),i}}})}transpose(e){return new Je(this.context,this.valueOf()*$p(e))}harmonize(e){return e.map(n=>this.transpose(n))}toMidi(){return za(this.valueOf())}toNote(){const e=this.toFrequency(),n=Math.log2(e/Je.A4);let s=Math.round(12*n)+57;const i=Math.floor(s/12);return i<0&&(s+=-12*i),Z_[s%12]+i.toString()}toSeconds(){return 1/super.toSeconds()}toTicks(){const e=this._beatsToUnits(1),n=this.valueOf()/e;return Math.floor(n*this._getPPQ())}_noArg(){return 0}_frequencyToUnits(e){return e}_ticksToUnits(e){return 1/(e*60/(this._getBpm()*this._getPPQ()))}_beatsToUnits(e){return 1/super._beatsToUnits(e)}_secondsToUnits(e){return 1/e}static mtof(e){return X_(e)}static ftom(e){return za(e)}}const K_={cbbb:-3,cbb:-2,cb:-1,c:0,"c#":1,cx:2,"c##":2,"c###":3,"cx#":3,"c#x":3,dbbb:-1,dbb:0,db:1,d:2,"d#":3,dx:4,"d##":4,"d###":5,"dx#":5,"d#x":5,ebbb:1,ebb:2,eb:3,e:4,"e#":5,ex:6,"e##":6,"e###":7,"ex#":7,"e#x":7,fbbb:2,fbb:3,fb:4,f:5,"f#":6,fx:7,"f##":7,"f###":8,"fx#":8,"f#x":8,gbbb:4,gbb:5,gb:6,g:7,"g#":8,gx:9,"g##":9,"g###":10,"gx#":10,"g#x":10,abbb:6,abb:7,ab:8,a:9,"a#":10,ax:11,"a##":11,"a###":12,"ax#":12,"a#x":12,bbbb:8,bbb:9,bb:10,b:11,"b#":12,bx:13,"b##":13,"b###":14,"bx#":14,"b#x":14},Z_=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];class Hs extends at{constructor(){super(...arguments),this.name="TransportTime"}_now(){return this.context.transport.seconds}}class je extends Vt{constructor(){super();const e=V(je.getDefaults(),arguments,["context"]);this.defaultContext?this.context=this.defaultContext:this.context=e.context}static getDefaults(){return{context:qe()}}now(){return this.context.currentTime+this.context.lookAhead}immediate(){return this.context.currentTime}get sampleTime(){return 1/this.context.sampleRate}get blockTime(){return 128/this.context.sampleRate}toSeconds(e){return E_(e),new at(this.context,e).toSeconds()}toFrequency(e){return new Je(this.context,e).toFrequency()}toTicks(e){return new Hs(this.context,e).toTicks()}_getPartialProperties(e){const n=this.get();return Object.keys(n).forEach(s=>{tt(e[s])&&delete n[s]}),n}get(){const e=R_(this);return Object.keys(e).forEach(n=>{if(Reflect.has(this,n)){const s=this[n];Q(s)&&Q(s.value)&&Q(s.setValueAtTime)?e[n]=s.value:s instanceof je?e[n]=s._getPartialProperties(e[n]):lt(s)||en(s)||Pt(s)||k_(s)?e[n]=s:delete e[n]}}),e}set(e){return Object.keys(e).forEach(n=>{Reflect.has(this,n)&&Q(this[n])&&(this[n]&&Q(this[n].value)&&Q(this[n].setValueAtTime)?this[n].value!==e[n]&&(this[n].value=e[n]):this[n]instanceof je?this[n].set(e[n]):this[n]=e[n])}),this}}class Uc extends nt{constructor(e="stopped"){super(),this.name="StateTimeline",this._initial=e,this.setStateAtTime(this._initial,0)}getValueAtTime(e){const n=this.get(e);return n!==null?n.state:this._initial}setStateAtTime(e,n,s){return Qe(n,0),this.add(Object.assign({},s,{state:e,time:n})),this}getLastState(e,n){const s=this._search(n);for(let i=s;i>=0;i--){const r=this._timeline[i];if(r.state===e)return r}}getNextState(e,n){const s=this._search(n);if(s!==-1)for(let i=s;i<this._timeline.length;i++){const r=this._timeline[i];if(r.state===e)return r}}}class ne extends je{constructor(){const e=V(ne.getDefaults(),arguments,["param","units","convert"]);for(super(e),this.name="Param",this.overridden=!1,this._minOutput=1e-7,G(Q(e.param)&&(Pn(e.param)||e.param instanceof ne),"param must be an AudioParam");!Pn(e.param);)e.param=e.param._param;this._swappable=Q(e.swappable)?e.swappable:!1,this._swappable?(this.input=this.context.createGain(),this._param=e.param,this.input.connect(this._param)):this._param=this.input=e.param,this._events=new nt(1e3),this._initialValue=this._param.defaultValue,this.units=e.units,this.convert=e.convert,this._minValue=e.minValue,this._maxValue=e.maxValue,Q(e.value)&&e.value!==this._toType(this._initialValue)&&this.setValueAtTime(e.value,0)}static getDefaults(){return Object.assign(je.getDefaults(),{convert:!0,units:"number"})}get value(){const e=this.now();return this.getValueAtTime(e)}set value(e){this.cancelScheduledValues(this.now()),this.setValueAtTime(e,this.now())}get minValue(){return Q(this._minValue)?this._minValue:this.units==="time"||this.units==="frequency"||this.units==="normalRange"||this.units==="positive"||this.units==="transportTime"||this.units==="ticks"||this.units==="bpm"||this.units==="hertz"||this.units==="samples"?0:this.units==="audioRange"?-1:this.units==="decibels"?-1/0:this._param.minValue}get maxValue(){return Q(this._maxValue)?this._maxValue:this.units==="normalRange"||this.units==="audioRange"?1:this._param.maxValue}_is(e,n){return this.units===n}_assertRange(e){return Q(this.maxValue)&&Q(this.minValue)&&Qe(e,this._fromType(this.minValue),this._fromType(this.maxValue)),e}_fromType(e){return this.convert&&!this.overridden?this._is(e,"time")?this.toSeconds(e):this._is(e,"decibels")?U_(e):this._is(e,"frequency")?this.toFrequency(e):e:this.overridden?0:e}_toType(e){return this.convert&&this.units==="decibels"?G_(e):e}setValueAtTime(e,n){const s=this.toSeconds(n),i=this._fromType(e);return G(isFinite(i)&&isFinite(s),`Invalid argument(s) to setValueAtTime: ${JSON.stringify(e)}, ${JSON.stringify(n)}`),this._assertRange(i),this.log(this.units,"setValueAtTime",e,s),this._events.add({time:s,type:"setValueAtTime",value:i}),this._param.setValueAtTime(i,s),this}getValueAtTime(e){const n=Math.max(this.toSeconds(e),0),s=this._events.getAfter(n),i=this._events.get(n);let r=this._initialValue;if(i===null)r=this._initialValue;else if(i.type==="setTargetAtTime"&&(s===null||s.type==="setValueAtTime")){const o=this._events.getBefore(i.time);let a;o===null?a=this._initialValue:a=o.value,i.type==="setTargetAtTime"&&(r=this._exponentialApproach(i.time,a,i.value,i.constant,n))}else if(s===null)r=i.value;else if(s.type==="linearRampToValueAtTime"||s.type==="exponentialRampToValueAtTime"){let o=i.value;if(i.type==="setTargetAtTime"){const a=this._events.getBefore(i.time);a===null?o=this._initialValue:o=a.value}s.type==="linearRampToValueAtTime"?r=this._linearInterpolate(i.time,o,s.time,s.value,n):r=this._exponentialInterpolate(i.time,o,s.time,s.value,n)}else r=i.value;return this._toType(r)}setRampPoint(e){e=this.toSeconds(e);let n=this.getValueAtTime(e);return this.cancelAndHoldAtTime(e),this._fromType(n)===0&&(n=this._toType(this._minOutput)),this.setValueAtTime(n,e),this}linearRampToValueAtTime(e,n){const s=this._fromType(e),i=this.toSeconds(n);return G(isFinite(s)&&isFinite(i),`Invalid argument(s) to linearRampToValueAtTime: ${JSON.stringify(e)}, ${JSON.stringify(n)}`),this._assertRange(s),this._events.add({time:i,type:"linearRampToValueAtTime",value:s}),this.log(this.units,"linearRampToValueAtTime",e,i),this._param.linearRampToValueAtTime(s,i),this}exponentialRampToValueAtTime(e,n){let s=this._fromType(e);s=rt(s,0)?this._minOutput:s,this._assertRange(s);const i=this.toSeconds(n);return G(isFinite(s)&&isFinite(i),`Invalid argument(s) to exponentialRampToValueAtTime: ${JSON.stringify(e)}, ${JSON.stringify(n)}`),this._events.add({time:i,type:"exponentialRampToValueAtTime",value:s}),this.log(this.units,"exponentialRampToValueAtTime",e,i),this._param.exponentialRampToValueAtTime(s,i),this}exponentialRampTo(e,n,s){return s=this.toSeconds(s),this.setRampPoint(s),this.exponentialRampToValueAtTime(e,s+this.toSeconds(n)),this}linearRampTo(e,n,s){return s=this.toSeconds(s),this.setRampPoint(s),this.linearRampToValueAtTime(e,s+this.toSeconds(n)),this}targetRampTo(e,n,s){return s=this.toSeconds(s),this.setRampPoint(s),this.exponentialApproachValueAtTime(e,s,n),this}exponentialApproachValueAtTime(e,n,s){n=this.toSeconds(n),s=this.toSeconds(s);const i=Math.log(s+1)/Math.log(200);return this.setTargetAtTime(e,n,i),this.cancelAndHoldAtTime(n+s*.9),this.linearRampToValueAtTime(e,n+s),this}setTargetAtTime(e,n,s){const i=this._fromType(e);G(isFinite(s)&&s>0,"timeConstant must be a number greater than 0");const r=this.toSeconds(n);return this._assertRange(i),G(isFinite(i)&&isFinite(r),`Invalid argument(s) to setTargetAtTime: ${JSON.stringify(e)}, ${JSON.stringify(n)}`),this._events.add({constant:s,time:r,type:"setTargetAtTime",value:i}),this.log(this.units,"setTargetAtTime",e,r,s),this._param.setTargetAtTime(i,r,s),this}setValueCurveAtTime(e,n,s,i=1){s=this.toSeconds(s),n=this.toSeconds(n);const r=this._fromType(e[0])*i;this.setValueAtTime(this._toType(r),n);const o=s/(e.length-1);for(let a=1;a<e.length;a++){const c=this._fromType(e[a])*i;this.linearRampToValueAtTime(this._toType(c),n+a*o)}return this}cancelScheduledValues(e){const n=this.toSeconds(e);return G(isFinite(n),`Invalid argument to cancelScheduledValues: ${JSON.stringify(e)}`),this._events.cancel(n),this._param.cancelScheduledValues(n),this.log(this.units,"cancelScheduledValues",n),this}cancelAndHoldAtTime(e){const n=this.toSeconds(e),s=this._fromType(this.getValueAtTime(n));G(isFinite(n),`Invalid argument to cancelAndHoldAtTime: ${JSON.stringify(e)}`),this.log(this.units,"cancelAndHoldAtTime",n,"value="+s);const i=this._events.get(n),r=this._events.getAfter(n);return i&&rt(i.time,n)?r?(this._param.cancelScheduledValues(r.time),this._events.cancel(r.time)):(this._param.cancelAndHoldAtTime(n),this._events.cancel(n+this.sampleTime)):r&&(this._param.cancelScheduledValues(r.time),this._events.cancel(r.time),r.type==="linearRampToValueAtTime"?this.linearRampToValueAtTime(this._toType(s),n):r.type==="exponentialRampToValueAtTime"&&this.exponentialRampToValueAtTime(this._toType(s),n)),this._events.add({time:n,type:"setValueAtTime",value:s}),this._param.setValueAtTime(s,n),this}rampTo(e,n=.1,s){return this.units==="frequency"||this.units==="bpm"||this.units==="decibels"?this.exponentialRampTo(e,n,s):this.linearRampTo(e,n,s),this}apply(e){const n=this.context.currentTime;e.setValueAtTime(this.getValueAtTime(n),n);const s=this._events.get(n);if(s&&s.type==="setTargetAtTime"){const i=this._events.getAfter(s.time),r=i?i.time:n+2,o=(r-n)/10;for(let a=n;a<r;a+=o)e.linearRampToValueAtTime(this.getValueAtTime(a),a)}return this._events.forEachAfter(this.context.currentTime,i=>{i.type==="cancelScheduledValues"?e.cancelScheduledValues(i.time):i.type==="setTargetAtTime"?e.setTargetAtTime(i.value,i.time,i.constant):e[i.type](i.value,i.time)}),this}setParam(e){G(this._swappable,"The Param must be assigned as 'swappable' in the constructor");const n=this.input;return n.disconnect(this._param),this.apply(e),this._param=e,n.connect(this._param),this}dispose(){return super.dispose(),this._events.dispose(),this}get defaultValue(){return this._toType(this._param.defaultValue)}_exponentialApproach(e,n,s,i,r){return s+(n-s)*Math.exp(-(r-e)/i)}_linearInterpolate(e,n,s,i,r){return n+(i-n)*((r-e)/(s-e))}_exponentialInterpolate(e,n,s,i,r){return n*Math.pow(i/n,(r-e)/(s-e))}}class P extends je{constructor(){super(...arguments),this._internalChannels=[]}get numberOfInputs(){return Q(this.input)?Pn(this.input)||this.input instanceof ne?1:this.input.numberOfInputs:0}get numberOfOutputs(){return Q(this.output)?this.output.numberOfOutputs:0}_isAudioNode(e){return Q(e)&&(e instanceof P||Xt(e))}_getInternalNodes(){const e=this._internalChannels.slice(0);return this._isAudioNode(this.input)&&e.push(this.input),this._isAudioNode(this.output)&&this.input!==this.output&&e.push(this.output),e}_setChannelProperties(e){this._getInternalNodes().forEach(s=>{s.channelCount=e.channelCount,s.channelCountMode=e.channelCountMode,s.channelInterpretation=e.channelInterpretation})}_getChannelProperties(){const e=this._getInternalNodes();G(e.length>0,"ToneAudioNode does not have any internal nodes");const n=e[0];return{channelCount:n.channelCount,channelCountMode:n.channelCountMode,channelInterpretation:n.channelInterpretation}}get channelCount(){return this._getChannelProperties().channelCount}set channelCount(e){const n=this._getChannelProperties();this._setChannelProperties(Object.assign(n,{channelCount:e}))}get channelCountMode(){return this._getChannelProperties().channelCountMode}set channelCountMode(e){const n=this._getChannelProperties();this._setChannelProperties(Object.assign(n,{channelCountMode:e}))}get channelInterpretation(){return this._getChannelProperties().channelInterpretation}set channelInterpretation(e){const n=this._getChannelProperties();this._setChannelProperties(Object.assign(n,{channelInterpretation:e}))}connect(e,n=0,s=0){return tn(this,e,n,s),this}toDestination(){return this.connect(this.context.destination),this}toMaster(){return qc("toMaster() has been renamed toDestination()"),this.toDestination()}disconnect(e,n=0,s=0){return Q_(this,e,n,s),this}chain(...e){return li(this,...e),this}fan(...e){return e.forEach(n=>this.connect(n)),this}dispose(){return super.dispose(),Q(this.input)&&(this.input instanceof P?this.input.dispose():Xt(this.input)&&this.input.disconnect()),Q(this.output)&&(this.output instanceof P?this.output.dispose():Xt(this.output)&&this.output.disconnect()),this._internalChannels=[],this}}function li(...t){const e=t.shift();t.reduce((n,s)=>(n instanceof P?n.connect(s):Xt(n)&&tn(n,s),s),e)}function tn(t,e,n=0,s=0){for(G(Q(t),"Cannot connect from undefined node"),G(Q(e),"Cannot connect to undefined node"),(e instanceof P||Xt(e))&&G(e.numberOfInputs>0,"Cannot connect to node with no inputs"),G(t.numberOfOutputs>0,"Cannot connect from node with no outputs");e instanceof P||e instanceof ne;)Q(e.input)&&(e=e.input);for(;t instanceof P;)Q(t.output)&&(t=t.output);Pn(e)?t.connect(e,n):t.connect(e,n,s)}function Q_(t,e,n=0,s=0){if(Q(e))for(;e instanceof P;)e=e.input;for(;!Xt(t);)Q(t.output)&&(t=t.output);Pn(e)?t.disconnect(e,n):Xt(e)?t.disconnect(e,n,s):t.disconnect()}class X extends P{constructor(){const e=V(X.getDefaults(),arguments,["gain","units"]);super(e),this.name="Gain",this._gainNode=this.context.createGain(),this.input=this._gainNode,this.output=this._gainNode,this.gain=new ne({context:this.context,convert:e.convert,param:this._gainNode.gain,units:e.units,value:e.gain,minValue:e.minValue,maxValue:e.maxValue}),oe(this,"gain")}static getDefaults(){return Object.assign(P.getDefaults(),{convert:!0,gain:1,units:"gain"})}dispose(){return super.dispose(),this._gainNode.disconnect(),this.gain.dispose(),this}}class ms extends P{constructor(e){super(e),this.onended=ee,this._startTime=-1,this._stopTime=-1,this._timeout=-1,this.output=new X({context:this.context,gain:0}),this._gainNode=this.output,this.getStateAtTime=function(n){const s=this.toSeconds(n);return this._startTime!==-1&&s>=this._startTime&&(this._stopTime===-1||s<=this._stopTime)?"started":"stopped"},this._fadeIn=e.fadeIn,this._fadeOut=e.fadeOut,this._curve=e.curve,this.onended=e.onended}static getDefaults(){return Object.assign(P.getDefaults(),{curve:"linear",fadeIn:0,fadeOut:0,onended:ee})}_startGain(e,n=1){G(this._startTime===-1,"Source cannot be started more than once");const s=this.toSeconds(this._fadeIn);return this._startTime=e+s,this._startTime=Math.max(this._startTime,this.context.currentTime),s>0?(this._gainNode.gain.setValueAtTime(0,e),this._curve==="linear"?this._gainNode.gain.linearRampToValueAtTime(n,e+s):this._gainNode.gain.exponentialApproachValueAtTime(n,e,s)):this._gainNode.gain.setValueAtTime(n,e),this}stop(e){return this.log("stop",e),this._stopGain(this.toSeconds(e)),this}_stopGain(e){G(this._startTime!==-1,"'start' must be called before 'stop'"),this.cancelStop();const n=this.toSeconds(this._fadeOut);return this._stopTime=this.toSeconds(e)+n,this._stopTime=Math.max(this._stopTime,this.now()),n>0?this._curve==="linear"?this._gainNode.gain.linearRampTo(0,n,e):this._gainNode.gain.targetRampTo(0,n,e):(this._gainNode.gain.cancelAndHoldAtTime(e),this._gainNode.gain.setValueAtTime(0,e)),this.context.clearTimeout(this._timeout),this._timeout=this.context.setTimeout(()=>{const s=this._curve==="exponential"?n*2:0;this._stopSource(this.now()+s),this._onended()},this._stopTime-this.context.currentTime),this}_onended(){if(this.onended!==ee&&(this.onended(this),this.onended=ee,!this.context.isOffline)){const e=()=>this.dispose();typeof requestIdleCallback<"u"?requestIdleCallback(e):setTimeout(e,10)}}get state(){return this.getStateAtTime(this.now())}cancelStop(){return this.log("cancelStop"),G(this._startTime!==-1,"Source is not started"),this._gainNode.gain.cancelScheduledValues(this._startTime+this.sampleTime),this.context.clearTimeout(this._timeout),this._stopTime=-1,this}dispose(){return super.dispose(),this._gainNode.dispose(),this.onended=ee,this}}class Gc extends ms{constructor(){const e=V(Gc.getDefaults(),arguments,["offset"]);super(e),this.name="ToneConstantSource",this._source=this.context.createConstantSource(),tn(this._source,this._gainNode),this.offset=new ne({context:this.context,convert:e.convert,param:this._source.offset,units:e.units,value:e.offset,minValue:e.minValue,maxValue:e.maxValue})}static getDefaults(){return Object.assign(ms.getDefaults(),{convert:!0,offset:1,units:"number"})}start(e){const n=this.toSeconds(e);return this.log("start",n),this._startGain(n),this._source.start(n),this}_stopSource(e){this._source.stop(e)}dispose(){return super.dispose(),this.state==="started"&&this.stop(),this._source.disconnect(),this.offset.dispose(),this}}class ce extends P{constructor(){const e=V(ce.getDefaults(),arguments,["value","units"]);super(e),this.name="Signal",this.override=!0,this.output=this._constantSource=new Gc({context:this.context,convert:e.convert,offset:e.value,units:e.units,minValue:e.minValue,maxValue:e.maxValue}),this._constantSource.start(0),this.input=this._param=this._constantSource.offset}static getDefaults(){return Object.assign(P.getDefaults(),{convert:!0,units:"number",value:0})}connect(e,n=0,s=0){return Hc(this,e,n,s),this}dispose(){return super.dispose(),this._param.dispose(),this._constantSource.dispose(),this}setValueAtTime(e,n){return this._param.setValueAtTime(e,n),this}getValueAtTime(e){return this._param.getValueAtTime(e)}setRampPoint(e){return this._param.setRampPoint(e),this}linearRampToValueAtTime(e,n){return this._param.linearRampToValueAtTime(e,n),this}exponentialRampToValueAtTime(e,n){return this._param.exponentialRampToValueAtTime(e,n),this}exponentialRampTo(e,n,s){return this._param.exponentialRampTo(e,n,s),this}linearRampTo(e,n,s){return this._param.linearRampTo(e,n,s),this}targetRampTo(e,n,s){return this._param.targetRampTo(e,n,s),this}exponentialApproachValueAtTime(e,n,s){return this._param.exponentialApproachValueAtTime(e,n,s),this}setTargetAtTime(e,n,s){return this._param.setTargetAtTime(e,n,s),this}setValueCurveAtTime(e,n,s,i){return this._param.setValueCurveAtTime(e,n,s,i),this}cancelScheduledValues(e){return this._param.cancelScheduledValues(e),this}cancelAndHoldAtTime(e){return this._param.cancelAndHoldAtTime(e),this}rampTo(e,n,s){return this._param.rampTo(e,n,s),this}get value(){return this._param.value}set value(e){this._param.value=e}get convert(){return this._param.convert}set convert(e){this._param.convert=e}get units(){return this._param.units}get overridden(){return this._param.overridden}set overridden(e){this._param.overridden=e}get maxValue(){return this._param.maxValue}get minValue(){return this._param.minValue}apply(e){return this._param.apply(e),this}}function Hc(t,e,n,s){(e instanceof ne||Pn(e)||e instanceof ce&&e.override)&&(e.cancelScheduledValues(0),e.setValueAtTime(0,0),e instanceof ce&&(e.overridden=!0)),tn(t,e,n,s)}class Yc extends ne{constructor(){const e=V(Yc.getDefaults(),arguments,["value"]);super(e),this.name="TickParam",this._events=new nt(1/0),this._multiplier=1,this._multiplier=e.multiplier,this._events.cancel(0),this._events.add({ticks:0,time:0,type:"setValueAtTime",value:this._fromType(e.value)}),this.setValueAtTime(e.value,0)}static getDefaults(){return Object.assign(ne.getDefaults(),{multiplier:1,units:"hertz",value:1})}setTargetAtTime(e,n,s){n=this.toSeconds(n),this.setRampPoint(n);const i=this._fromType(e),r=this._events.get(n),o=Math.round(Math.max(1/s,1));for(let a=0;a<=o;a++){const c=s*a+n,l=this._exponentialApproach(r.time,r.value,i,s,c);this.linearRampToValueAtTime(this._toType(l),c)}return this}setValueAtTime(e,n){const s=this.toSeconds(n);super.setValueAtTime(e,n);const i=this._events.get(s),r=this._events.previousEvent(i),o=this._getTicksUntilEvent(r,s);return i.ticks=Math.max(o,0),this}linearRampToValueAtTime(e,n){const s=this.toSeconds(n);super.linearRampToValueAtTime(e,n);const i=this._events.get(s),r=this._events.previousEvent(i),o=this._getTicksUntilEvent(r,s);return i.ticks=Math.max(o,0),this}exponentialRampToValueAtTime(e,n){n=this.toSeconds(n);const s=this._fromType(e),i=this._events.get(n),r=Math.round(Math.max((n-i.time)*10,1)),o=(n-i.time)/r;for(let a=0;a<=r;a++){const c=o*a+i.time,l=this._exponentialInterpolate(i.time,i.value,n,s,c);this.linearRampToValueAtTime(this._toType(l),c)}return this}_getTicksUntilEvent(e,n){if(e===null)e={ticks:0,time:0,type:"setValueAtTime",value:0};else if(tt(e.ticks)){const o=this._events.previousEvent(e);e.ticks=this._getTicksUntilEvent(o,e.time)}const s=this._fromType(this.getValueAtTime(e.time));let i=this._fromType(this.getValueAtTime(n));const r=this._events.get(n);return r&&r.time===n&&r.type==="setValueAtTime"&&(i=this._fromType(this.getValueAtTime(n-this.sampleTime))),.5*(n-e.time)*(s+i)+e.ticks}getTicksAtTime(e){const n=this.toSeconds(e),s=this._events.get(n);return Math.max(this._getTicksUntilEvent(s,n),0)}getDurationOfTicks(e,n){const s=this.toSeconds(n),i=this.getTicksAtTime(n);return this.getTimeOfTick(i+e)-s}getTimeOfTick(e){const n=this._events.get(e,"ticks"),s=this._events.getAfter(e,"ticks");if(n&&n.ticks===e)return n.time;if(n&&s&&s.type==="linearRampToValueAtTime"&&n.value!==s.value){const i=this._fromType(this.getValueAtTime(n.time)),o=(this._fromType(this.getValueAtTime(s.time))-i)/(s.time-n.time),a=Math.sqrt(Math.pow(i,2)-2*o*(n.ticks-e)),c=(-i+a)/o,l=(-i-a)/o;return(c>0?c:l)+n.time}else return n?n.value===0?1/0:n.time+(e-n.ticks)/n.value:e/this._initialValue}ticksToTime(e,n){return this.getDurationOfTicks(e,n)}timeToTicks(e,n){const s=this.toSeconds(n),i=this.toSeconds(e),r=this.getTicksAtTime(s);return this.getTicksAtTime(s+i)-r}_fromType(e){return this.units==="bpm"&&this.multiplier?1/(60/e/this.multiplier):super._fromType(e)}_toType(e){return this.units==="bpm"&&this.multiplier?e/this.multiplier*60:super._toType(e)}get multiplier(){return this._multiplier}set multiplier(e){const n=this.value;this._multiplier=e,this.cancelScheduledValues(0),this.setValueAtTime(n,0)}}class Xc extends ce{constructor(){const e=V(Xc.getDefaults(),arguments,["value"]);super(e),this.name="TickSignal",this.input=this._param=new Yc({context:this.context,convert:e.convert,multiplier:e.multiplier,param:this._constantSource.offset,units:e.units,value:e.value})}static getDefaults(){return Object.assign(ce.getDefaults(),{multiplier:1,units:"hertz",value:1})}ticksToTime(e,n){return this._param.ticksToTime(e,n)}timeToTicks(e,n){return this._param.timeToTicks(e,n)}getTimeOfTick(e){return this._param.getTimeOfTick(e)}getDurationOfTicks(e,n){return this._param.getDurationOfTicks(e,n)}getTicksAtTime(e){return this._param.getTicksAtTime(e)}get multiplier(){return this._param.multiplier}set multiplier(e){this._param.multiplier=e}dispose(){return super.dispose(),this._param.dispose(),this}}class Kc extends je{constructor(){const e=V(Kc.getDefaults(),arguments,["frequency"]);super(e),this.name="TickSource",this._state=new Uc,this._tickOffset=new nt,this._ticksAtTime=new nt,this._secondsAtTime=new nt,this.frequency=new Xc({context:this.context,units:e.units,value:e.frequency}),oe(this,"frequency"),this._state.setStateAtTime("stopped",0),this.setTicksAtTime(0,0)}static getDefaults(){return Object.assign({frequency:1,units:"hertz"},je.getDefaults())}get state(){return this.getStateAtTime(this.now())}start(e,n){const s=this.toSeconds(e);return this._state.getValueAtTime(s)!=="started"&&(this._state.setStateAtTime("started",s),Q(n)&&this.setTicksAtTime(n,s),this._ticksAtTime.cancel(s),this._secondsAtTime.cancel(s)),this}stop(e){const n=this.toSeconds(e);if(this._state.getValueAtTime(n)==="stopped"){const s=this._state.get(n);s&&s.time>0&&(this._tickOffset.cancel(s.time),this._state.cancel(s.time))}return this._state.cancel(n),this._state.setStateAtTime("stopped",n),this.setTicksAtTime(0,n),this._ticksAtTime.cancel(n),this._secondsAtTime.cancel(n),this}pause(e){const n=this.toSeconds(e);return this._state.getValueAtTime(n)==="started"&&(this._state.setStateAtTime("paused",n),this._ticksAtTime.cancel(n),this._secondsAtTime.cancel(n)),this}cancel(e){return e=this.toSeconds(e),this._state.cancel(e),this._tickOffset.cancel(e),this._ticksAtTime.cancel(e),this._secondsAtTime.cancel(e),this}getTicksAtTime(e){const n=this.toSeconds(e),s=this._state.getLastState("stopped",n),i=this._ticksAtTime.get(n),r={state:"paused",time:n};this._state.add(r);let o=i||s,a=i?i.ticks:0,c=null;return this._state.forEachBetween(o.time,n+this.sampleTime,l=>{let u=o.time;const h=this._tickOffset.get(l.time);h&&h.time>=o.time&&(a=h.ticks,u=h.time),o.state==="started"&&l.state!=="started"&&(a+=this.frequency.getTicksAtTime(l.time)-this.frequency.getTicksAtTime(u),l.time!==r.time&&(c={state:l.state,time:l.time,ticks:a})),o=l}),this._state.remove(r),c&&this._ticksAtTime.add(c),a}get ticks(){return this.getTicksAtTime(this.now())}set ticks(e){this.setTicksAtTime(e,this.now())}get seconds(){return this.getSecondsAtTime(this.now())}set seconds(e){const n=this.now(),s=this.frequency.timeToTicks(e,n);this.setTicksAtTime(s,n)}getSecondsAtTime(e){e=this.toSeconds(e);const n=this._state.getLastState("stopped",e),s={state:"paused",time:e};this._state.add(s);const i=this._secondsAtTime.get(e);let r=i||n,o=i?i.seconds:0,a=null;return this._state.forEachBetween(r.time,e+this.sampleTime,c=>{let l=r.time;const u=this._tickOffset.get(c.time);u&&u.time>=r.time&&(o=u.seconds,l=u.time),r.state==="started"&&c.state!=="started"&&(o+=c.time-l,c.time!==s.time&&(a={state:c.state,time:c.time,seconds:o})),r=c}),this._state.remove(s),a&&this._secondsAtTime.add(a),o}setTicksAtTime(e,n){return n=this.toSeconds(n),this._tickOffset.cancel(n),this._tickOffset.add({seconds:this.frequency.getDurationOfTicks(e,n),ticks:e,time:n}),this._ticksAtTime.cancel(n),this._secondsAtTime.cancel(n),this}getStateAtTime(e){return e=this.toSeconds(e),this._state.getValueAtTime(e)}getTimeOfTick(e,n=this.now()){const s=this._tickOffset.get(n),i=this._state.get(n),r=Math.max(s.time,i.time),o=this.frequency.getTicksAtTime(r)+e-s.ticks;return this.frequency.getTimeOfTick(o)}forEachTickBetween(e,n,s){let i=this._state.get(e);this._state.forEachBetween(e,n,o=>{i&&i.state==="started"&&o.state!=="started"&&this.forEachTickBetween(Math.max(i.time,e),o.time-this.sampleTime,s),i=o});let r=null;if(i&&i.state==="started"){const o=Math.max(i.time,e),a=this.frequency.getTicksAtTime(o),c=this.frequency.getTicksAtTime(i.time),l=a-c;let u=Math.ceil(l)-l;u=rt(u,1)?0:u;let h=this.frequency.getTimeOfTick(a+u);for(;h<n;){try{s(h,Math.round(this.getTicksAtTime(h)))}catch(d){r=d;break}h+=this.frequency.getDurationOfTicks(1,h)}}if(r)throw r;return this}dispose(){return super.dispose(),this._state.dispose(),this._tickOffset.dispose(),this._ticksAtTime.dispose(),this._secondsAtTime.dispose(),this.frequency.dispose(),this}}class io extends je{constructor(){const e=V(io.getDefaults(),arguments,["callback","frequency"]);super(e),this.name="Clock",this.callback=ee,this._lastUpdate=0,this._state=new Uc("stopped"),this._boundLoop=this._loop.bind(this),this.callback=e.callback,this._tickSource=new Kc({context:this.context,frequency:e.frequency,units:e.units}),this._lastUpdate=0,this.frequency=this._tickSource.frequency,oe(this,"frequency"),this._state.setStateAtTime("stopped",0),this.context.on("tick",this._boundLoop)}static getDefaults(){return Object.assign(je.getDefaults(),{callback:ee,frequency:1,units:"hertz"})}get state(){return this._state.getValueAtTime(this.now())}start(e,n){Lp(this.context);const s=this.toSeconds(e);return this.log("start",s),this._state.getValueAtTime(s)!=="started"&&(this._state.setStateAtTime("started",s),this._tickSource.start(s,n),s<this._lastUpdate&&this.emit("start",s,n)),this}stop(e){const n=this.toSeconds(e);return this.log("stop",n),this._state.cancel(n),this._state.setStateAtTime("stopped",n),this._tickSource.stop(n),n<this._lastUpdate&&this.emit("stop",n),this}pause(e){const n=this.toSeconds(e);return this._state.getValueAtTime(n)==="started"&&(this._state.setStateAtTime("paused",n),this._tickSource.pause(n),n<this._lastUpdate&&this.emit("pause",n)),this}get ticks(){return Math.ceil(this.getTicksAtTime(this.now()))}set ticks(e){this._tickSource.ticks=e}get seconds(){return this._tickSource.seconds}set seconds(e){this._tickSource.seconds=e}getSecondsAtTime(e){return this._tickSource.getSecondsAtTime(e)}setTicksAtTime(e,n){return this._tickSource.setTicksAtTime(e,n),this}getTimeOfTick(e,n=this.now()){return this._tickSource.getTimeOfTick(e,n)}getTicksAtTime(e){return this._tickSource.getTicksAtTime(e)}nextTickTime(e,n){const s=this.toSeconds(n),i=this.getTicksAtTime(s);return this._tickSource.getTimeOfTick(i+e,s)}_loop(){const e=this._lastUpdate,n=this.now();this._lastUpdate=n,this.log("loop",e,n),e!==n&&(this._state.forEachBetween(e,n,s=>{switch(s.state){case"started":const i=this._tickSource.getTicksAtTime(s.time);this.emit("start",s.time,i);break;case"stopped":s.time!==0&&this.emit("stop",s.time);break;case"paused":this.emit("pause",s.time);break}}),this._tickSource.forEachTickBetween(e,n,(s,i)=>{this.callback(s,i)}))}getStateAtTime(e){const n=this.toSeconds(e);return this._state.getValueAtTime(n)}dispose(){return super.dispose(),this.context.off("tick",this._boundLoop),this._tickSource.dispose(),this._state.dispose(),this}}Fi.mixin(io);class Es extends P{constructor(){const e=V(Es.getDefaults(),arguments,["volume"]);super(e),this.name="Volume",this.input=this.output=new X({context:this.context,gain:e.volume,units:"decibels"}),this.volume=this.output.gain,oe(this,"volume"),this._unmutedVolume=e.volume,this.mute=e.mute}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,volume:0})}get mute(){return this.volume.value===-1/0}set mute(e){!this.mute&&e?(this._unmutedVolume=this.volume.value,this.volume.value=-1/0):this.mute&&!e&&(this.volume.value=this._unmutedVolume)}dispose(){return super.dispose(),this.input.dispose(),this.volume.dispose(),this}}class Zc extends P{constructor(){const e=V(Zc.getDefaults(),arguments);super(e),this.name="Destination",this.input=new Es({context:this.context}),this.output=new X({context:this.context}),this.volume=this.input.volume,li(this.input,this.output,this.context.rawContext.destination),this.mute=e.mute,this._internalChannels=[this.input,this.context.rawContext.destination,this.output]}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,volume:0})}get mute(){return this.input.mute}set mute(e){this.input.mute=e}chain(...e){return this.input.disconnect(),e.unshift(this.input),e.push(this.output),li(...e),this}get maxChannelCount(){return this.context.rawContext.destination.maxChannelCount}dispose(){return super.dispose(),this.volume.dispose(),this}}eo(t=>{t.destination=new Zc({context:t})});to(t=>{t.destination.dispose()});class J_ extends P{constructor(){super(...arguments),this.name="Listener",this.positionX=new ne({context:this.context,param:this.context.rawContext.listener.positionX}),this.positionY=new ne({context:this.context,param:this.context.rawContext.listener.positionY}),this.positionZ=new ne({context:this.context,param:this.context.rawContext.listener.positionZ}),this.forwardX=new ne({context:this.context,param:this.context.rawContext.listener.forwardX}),this.forwardY=new ne({context:this.context,param:this.context.rawContext.listener.forwardY}),this.forwardZ=new ne({context:this.context,param:this.context.rawContext.listener.forwardZ}),this.upX=new ne({context:this.context,param:this.context.rawContext.listener.upX}),this.upY=new ne({context:this.context,param:this.context.rawContext.listener.upY}),this.upZ=new ne({context:this.context,param:this.context.rawContext.listener.upZ})}static getDefaults(){return Object.assign(P.getDefaults(),{positionX:0,positionY:0,positionZ:0,forwardX:0,forwardY:0,forwardZ:-1,upX:0,upY:1,upZ:0})}dispose(){return super.dispose(),this.positionX.dispose(),this.positionY.dispose(),this.positionZ.dispose(),this.forwardX.dispose(),this.forwardY.dispose(),this.forwardZ.dispose(),this.upX.dispose(),this.upY.dispose(),this.upZ.dispose(),this}}eo(t=>{t.listener=new J_({context:t})});to(t=>{t.listener.dispose()});class Qc extends Vt{constructor(){super(),this.name="ToneAudioBuffers",this._buffers=new Map,this._loadingCount=0;const e=V(Qc.getDefaults(),arguments,["urls","onload","baseUrl"],"urls");this.baseUrl=e.baseUrl,Object.keys(e.urls).forEach(n=>{this._loadingCount++;const s=e.urls[n];this.add(n,s,this._bufferLoaded.bind(this,e.onload),e.onerror)})}static getDefaults(){return{baseUrl:"",onerror:ee,onload:ee,urls:{}}}has(e){return this._buffers.has(e.toString())}get(e){return G(this.has(e),`ToneAudioBuffers has no buffer named: ${e}`),this._buffers.get(e.toString())}_bufferLoaded(e){this._loadingCount--,this._loadingCount===0&&e&&e()}get loaded(){return Array.from(this._buffers).every(([e,n])=>n.loaded)}add(e,n,s=ee,i=ee){return Pt(n)?(this.baseUrl&&n.trim().substring(0,11).toLowerCase()==="data:audio/"&&(this.baseUrl=""),this._buffers.set(e.toString(),new ae(this.baseUrl+n,s,i))):this._buffers.set(e.toString(),new ae(n,s,i)),this}dispose(){return super.dispose(),this._buffers.forEach(e=>e.dispose()),this._buffers.clear(),this}}class is extends Hs{constructor(){super(...arguments),this.name="Ticks",this.defaultUnits="i"}_now(){return this.context.transport.ticks}_beatsToUnits(e){return this._getPPQ()*e}_secondsToUnits(e){return Math.floor(e/(60/this._getBpm())*this._getPPQ())}_ticksToUnits(e){return e}toTicks(){return this.valueOf()}toSeconds(){return this.valueOf()/this._getPPQ()*(60/this._getBpm())}}class e5 extends je{constructor(){super(...arguments),this.name="Draw",this.expiration=.25,this.anticipation=.008,this._events=new nt,this._boundDrawLoop=this._drawLoop.bind(this),this._animationFrame=-1}schedule(e,n){return this._events.add({callback:e,time:this.toSeconds(n)}),this._events.length===1&&(this._animationFrame=requestAnimationFrame(this._boundDrawLoop)),this}cancel(e){return this._events.cancel(this.toSeconds(e)),this}_drawLoop(){const e=this.context.currentTime;this._events.forEachBefore(e+this.anticipation,n=>{e-n.time<=this.expiration&&n.callback(),this._events.remove(n)}),this._events.length>0&&(this._animationFrame=requestAnimationFrame(this._boundDrawLoop))}dispose(){return super.dispose(),this._events.dispose(),cancelAnimationFrame(this._animationFrame),this}}eo(t=>{t.draw=new e5({context:t})});to(t=>{t.draw.dispose()});class t5 extends Vt{constructor(){super(...arguments),this.name="IntervalTimeline",this._root=null,this._length=0}add(e){G(Q(e.time),"Events must have a time property"),G(Q(e.duration),"Events must have a duration parameter"),e.time=e.time.valueOf();let n=new n5(e.time,e.time+e.duration,e);for(this._root===null?this._root=n:this._root.insert(n),this._length++;n!==null;)n.updateHeight(),n.updateMax(),this._rebalance(n),n=n.parent;return this}remove(e){if(this._root!==null){const n=[];this._root.search(e.time,n);for(const s of n)if(s.event===e){this._removeNode(s),this._length--;break}}return this}get length(){return this._length}cancel(e){return this.forEachFrom(e,n=>this.remove(n)),this}_setRoot(e){this._root=e,this._root!==null&&(this._root.parent=null)}_replaceNodeInParent(e,n){e.parent!==null?(e.isLeftChild()?e.parent.left=n:e.parent.right=n,this._rebalance(e.parent)):this._setRoot(n)}_removeNode(e){if(e.left===null&&e.right===null)this._replaceNodeInParent(e,null);else if(e.right===null)this._replaceNodeInParent(e,e.left);else if(e.left===null)this._replaceNodeInParent(e,e.right);else{const n=e.getBalance();let s,i=null;if(n>0)if(e.left.right===null)s=e.left,s.right=e.right,i=s;else{for(s=e.left.right;s.right!==null;)s=s.right;s.parent&&(s.parent.right=s.left,i=s.parent,s.left=e.left,s.right=e.right)}else if(e.right.left===null)s=e.right,s.left=e.left,i=s;else{for(s=e.right.left;s.left!==null;)s=s.left;s.parent&&(s.parent.left=s.right,i=s.parent,s.left=e.left,s.right=e.right)}e.parent!==null?e.isLeftChild()?e.parent.left=s:e.parent.right=s:this._setRoot(s),i&&this._rebalance(i)}e.dispose()}_rotateLeft(e){const n=e.parent,s=e.isLeftChild(),i=e.right;i&&(e.right=i.left,i.left=e),n!==null?s?n.left=i:n.right=i:this._setRoot(i)}_rotateRight(e){const n=e.parent,s=e.isLeftChild(),i=e.left;i&&(e.left=i.right,i.right=e),n!==null?s?n.left=i:n.right=i:this._setRoot(i)}_rebalance(e){const n=e.getBalance();n>1&&e.left?e.left.getBalance()<0?this._rotateLeft(e.left):this._rotateRight(e):n<-1&&e.right&&(e.right.getBalance()>0?this._rotateRight(e.right):this._rotateLeft(e))}get(e){if(this._root!==null){const n=[];if(this._root.search(e,n),n.length>0){let s=n[0];for(let i=1;i<n.length;i++)n[i].low>s.low&&(s=n[i]);return s.event}}return null}forEach(e){if(this._root!==null){const n=[];this._root.traverse(s=>n.push(s)),n.forEach(s=>{s.event&&e(s.event)})}return this}forEachAtTime(e,n){if(this._root!==null){const s=[];this._root.search(e,s),s.forEach(i=>{i.event&&n(i.event)})}return this}forEachFrom(e,n){if(this._root!==null){const s=[];this._root.searchAfter(e,s),s.forEach(i=>{i.event&&n(i.event)})}return this}dispose(){return super.dispose(),this._root!==null&&this._root.traverse(e=>e.dispose()),this._root=null,this}}class n5{constructor(e,n,s){this._left=null,this._right=null,this.parent=null,this.height=0,this.event=s,this.low=e,this.high=n,this.max=this.high}insert(e){e.low<=this.low?this.left===null?this.left=e:this.left.insert(e):this.right===null?this.right=e:this.right.insert(e)}search(e,n){e>this.max||(this.left!==null&&this.left.search(e,n),this.low<=e&&this.high>e&&n.push(this),!(this.low>e)&&this.right!==null&&this.right.search(e,n))}searchAfter(e,n){this.low>=e&&(n.push(this),this.left!==null&&this.left.searchAfter(e,n)),this.right!==null&&this.right.searchAfter(e,n)}traverse(e){e(this),this.left!==null&&this.left.traverse(e),this.right!==null&&this.right.traverse(e)}updateHeight(){this.left!==null&&this.right!==null?this.height=Math.max(this.left.height,this.right.height)+1:this.right!==null?this.height=this.right.height+1:this.left!==null?this.height=this.left.height+1:this.height=0}updateMax(){this.max=this.high,this.left!==null&&(this.max=Math.max(this.max,this.left.max)),this.right!==null&&(this.max=Math.max(this.max,this.right.max))}getBalance(){let e=0;return this.left!==null&&this.right!==null?e=this.left.height-this.right.height:this.left!==null?e=this.left.height+1:this.right!==null&&(e=-(this.right.height+1)),e}isLeftChild(){return this.parent!==null&&this.parent.left===this}get left(){return this._left}set left(e){this._left=e,e!==null&&(e.parent=this),this.updateHeight(),this.updateMax()}get right(){return this._right}set right(e){this._right=e,e!==null&&(e.parent=this),this.updateHeight(),this.updateMax()}dispose(){this.parent=null,this._left=null,this._right=null,this.event=null}}class s5 extends Vt{constructor(e){super(),this.name="TimelineValue",this._timeline=new nt({memory:10}),this._initialValue=e}set(e,n){return this._timeline.add({value:e,time:n}),this}get(e){const n=this._timeline.get(e);return n?n.value:this._initialValue}}class Rn extends P{constructor(){super(V(Rn.getDefaults(),arguments,["context"]))}connect(e,n=0,s=0){return Hc(this,e,n,s),this}}class Ms extends Rn{constructor(){const e=V(Ms.getDefaults(),arguments,["mapping","length"]);super(e),this.name="WaveShaper",this._shaper=this.context.createWaveShaper(),this.input=this._shaper,this.output=this._shaper,lt(e.mapping)||e.mapping instanceof Float32Array?this.curve=Float32Array.from(e.mapping):T_(e.mapping)&&this.setMap(e.mapping,e.length)}static getDefaults(){return Object.assign(ce.getDefaults(),{length:1024})}setMap(e,n=1024){const s=new Float32Array(n);for(let i=0,r=n;i<r;i++){const o=i/(r-1)*2-1;s[i]=e(o,i)}return this.curve=s,this}get curve(){return this._shaper.curve}set curve(e){this._shaper.curve=e}get oversample(){return this._shaper.oversample}set oversample(e){const n=["none","2x","4x"].some(s=>s.includes(e));G(n,"oversampling must be either 'none', '2x', or '4x'"),this._shaper.oversample=e}dispose(){return super.dispose(),this._shaper.disconnect(),this}}class Jc extends Rn{constructor(){const e=V(Jc.getDefaults(),arguments,["value"]);super(e),this.name="Pow",this._exponentScaler=this.input=this.output=new Ms({context:this.context,mapping:this._expFunc(e.value),length:8192}),this._exponent=e.value}static getDefaults(){return Object.assign(Rn.getDefaults(),{value:1})}_expFunc(e){return n=>Math.pow(Math.abs(n),e)}get value(){return this._exponent}set value(e){this._exponent=e,this._exponentScaler.setMap(this._expFunc(this._exponent))}dispose(){return super.dispose(),this._exponentScaler.dispose(),this}}class nn{constructor(e,n){this.id=nn._eventId++,this._remainderTime=0;const s=Object.assign(nn.getDefaults(),n);this.transport=e,this.callback=s.callback,this._once=s.once,this.time=Math.floor(s.time),this._remainderTime=s.time-this.time}static getDefaults(){return{callback:ee,once:!1,time:0}}get floatTime(){return this.time+this._remainderTime}invoke(e){if(this.callback){const n=this.transport.bpm.getDurationOfTicks(1,e);this.callback(e+this._remainderTime*n),this._once&&this.transport.clear(this.id)}}dispose(){return this.callback=void 0,this}}nn._eventId=0;class el extends nn{constructor(e,n){super(e,n),this._currentId=-1,this._nextId=-1,this._nextTick=this.time,this._boundRestart=this._restart.bind(this);const s=Object.assign(el.getDefaults(),n);this.duration=s.duration,this._interval=s.interval,this._nextTick=s.time,this.transport.on("start",this._boundRestart),this.transport.on("loopStart",this._boundRestart),this.transport.on("ticks",this._boundRestart),this.context=this.transport.context,this._restart()}static getDefaults(){return Object.assign({},nn.getDefaults(),{duration:1/0,interval:1,once:!1})}invoke(e){this._createEvents(e),super.invoke(e)}_createEvent(){return Fr(this._nextTick,this.floatTime+this.duration)?this.transport.scheduleOnce(this.invoke.bind(this),new is(this.context,this._nextTick).toSeconds()):-1}_createEvents(e){Fr(this._nextTick+this._interval,this.floatTime+this.duration)&&(this._nextTick+=this._interval,this._currentId=this._nextId,this._nextId=this.transport.scheduleOnce(this.invoke.bind(this),new is(this.context,this._nextTick).toSeconds()))}_restart(e){this.transport.clear(this._currentId),this.transport.clear(this._nextId),this._nextTick=this.floatTime;const n=this.transport.getTicksAtTime(e);ps(n,this.time)&&(this._nextTick=this.floatTime+Math.ceil((n-this.floatTime)/this._interval)*this._interval),this._currentId=this._createEvent(),this._nextTick+=this._interval,this._nextId=this._createEvent()}dispose(){return super.dispose(),this.transport.clear(this._currentId),this.transport.clear(this._nextId),this.transport.off("start",this._boundRestart),this.transport.off("loopStart",this._boundRestart),this.transport.off("ticks",this._boundRestart),this}}class ro extends je{constructor(){const e=V(ro.getDefaults(),arguments);super(e),this.name="Transport",this._loop=new s5(!1),this._loopStart=0,this._loopEnd=0,this._scheduledEvents={},this._timeline=new nt,this._repeatedEvents=new t5,this._syncedSignals=[],this._swingAmount=0,this._ppq=e.ppq,this._clock=new io({callback:this._processTick.bind(this),context:this.context,frequency:0,units:"bpm"}),this._bindClockEvents(),this.bpm=this._clock.frequency,this._clock.frequency.multiplier=e.ppq,this.bpm.setValueAtTime(e.bpm,0),oe(this,"bpm"),this._timeSignature=e.timeSignature,this._swingTicks=e.ppq/2}static getDefaults(){return Object.assign(je.getDefaults(),{bpm:120,loopEnd:"4m",loopStart:0,ppq:192,swing:0,swingSubdivision:"8n",timeSignature:4})}_processTick(e,n){if(this._loop.get(e)&&n>=this._loopEnd&&(this.emit("loopEnd",e),this._clock.setTicksAtTime(this._loopStart,e),n=this._loopStart,this.emit("loopStart",e,this._clock.getSecondsAtTime(e)),this.emit("loop",e)),this._swingAmount>0&&n%this._ppq!==0&&n%(this._swingTicks*2)!==0){const s=n%(this._swingTicks*2)/(this._swingTicks*2),i=Math.sin(s*Math.PI)*this._swingAmount;e+=new is(this.context,this._swingTicks*2/3).toSeconds()*i}Nu(!0),this._timeline.forEachAtTime(n,s=>s.invoke(e)),Nu(!1)}schedule(e,n){const s=new nn(this,{callback:e,time:new Hs(this.context,n).toTicks()});return this._addEvent(s,this._timeline)}scheduleRepeat(e,n,s,i=1/0){const r=new el(this,{callback:e,duration:new at(this.context,i).toTicks(),interval:new at(this.context,n).toTicks(),time:new Hs(this.context,s).toTicks()});return this._addEvent(r,this._repeatedEvents)}scheduleOnce(e,n){const s=new nn(this,{callback:e,once:!0,time:new Hs(this.context,n).toTicks()});return this._addEvent(s,this._timeline)}clear(e){if(this._scheduledEvents.hasOwnProperty(e)){const n=this._scheduledEvents[e.toString()];n.timeline.remove(n.event),n.event.dispose(),delete this._scheduledEvents[e.toString()]}return this}_addEvent(e,n){return this._scheduledEvents[e.id.toString()]={event:e,timeline:n},n.add(e),e.id}cancel(e=0){const n=this.toTicks(e);return this._timeline.forEachFrom(n,s=>this.clear(s.id)),this._repeatedEvents.forEachFrom(n,s=>this.clear(s.id)),this}_bindClockEvents(){this._clock.on("start",(e,n)=>{n=new is(this.context,n).toSeconds(),this.emit("start",e,n)}),this._clock.on("stop",e=>{this.emit("stop",e)}),this._clock.on("pause",e=>{this.emit("pause",e)})}get state(){return this._clock.getStateAtTime(this.now())}start(e,n){this.context.resume();let s;return Q(n)&&(s=this.toTicks(n)),this._clock.start(e,s),this}stop(e){return this._clock.stop(e),this}pause(e){return this._clock.pause(e),this}toggle(e){return e=this.toSeconds(e),this._clock.getStateAtTime(e)!=="started"?this.start(e):this.stop(e),this}get timeSignature(){return this._timeSignature}set timeSignature(e){lt(e)&&(e=e[0]/e[1]*4),this._timeSignature=e}get loopStart(){return new at(this.context,this._loopStart,"i").toSeconds()}set loopStart(e){this._loopStart=this.toTicks(e)}get loopEnd(){return new at(this.context,this._loopEnd,"i").toSeconds()}set loopEnd(e){this._loopEnd=this.toTicks(e)}get loop(){return this._loop.get(this.now())}set loop(e){this._loop.set(e,this.now())}setLoopPoints(e,n){return this.loopStart=e,this.loopEnd=n,this}get swing(){return this._swingAmount}set swing(e){this._swingAmount=e}get swingSubdivision(){return new is(this.context,this._swingTicks).toNotation()}set swingSubdivision(e){this._swingTicks=this.toTicks(e)}get position(){const e=this.now(),n=this._clock.getTicksAtTime(e);return new is(this.context,n).toBarsBeatsSixteenths()}set position(e){const n=this.toTicks(e);this.ticks=n}get seconds(){return this._clock.seconds}set seconds(e){const n=this.now(),s=this._clock.frequency.timeToTicks(e,n);this.ticks=s}get progress(){if(this.loop){const e=this.now();return(this._clock.getTicksAtTime(e)-this._loopStart)/(this._loopEnd-this._loopStart)}else return 0}get ticks(){return this._clock.ticks}set ticks(e){if(this._clock.ticks!==e){const n=this.now();if(this.state==="started"){const s=this._clock.getTicksAtTime(n),i=this._clock.frequency.getDurationOfTicks(Math.ceil(s)-s,n),r=n+i;this.emit("stop",r),this._clock.setTicksAtTime(e,r),this.emit("start",r,this._clock.getSecondsAtTime(r))}else this.emit("ticks",n),this._clock.setTicksAtTime(e,n)}}getTicksAtTime(e){return this._clock.getTicksAtTime(e)}getSecondsAtTime(e){return this._clock.getSecondsAtTime(e)}get PPQ(){return this._clock.frequency.multiplier}set PPQ(e){this._clock.frequency.multiplier=e}nextSubdivision(e){if(e=this.toTicks(e),this.state!=="started")return 0;{const n=this.now(),s=this.getTicksAtTime(n),i=e-s%e;return this._clock.nextTickTime(i,n)}}syncSignal(e,n){const s=this.now();let i=this.bpm,r=1/(60/i.getValueAtTime(s)/this.PPQ),o=[];if(e.units==="time"){const c=.015625/r,l=new X(c),u=new Jc(-1),h=new X(c);i.chain(l,u,h),i=h,r=1/r,o=[l,u,h]}n||(e.getValueAtTime(s)!==0?n=e.getValueAtTime(s)/r:n=0);const a=new X(n);return i.connect(a),a.connect(e._param),o.push(a),this._syncedSignals.push({initial:e.value,nodes:o,signal:e}),e.value=0,this}unsyncSignal(e){for(let n=this._syncedSignals.length-1;n>=0;n--){const s=this._syncedSignals[n];s.signal===e&&(s.nodes.forEach(i=>i.dispose()),s.signal.value=s.initial,this._syncedSignals.splice(n,1))}return this}dispose(){return super.dispose(),this._clock.dispose(),Li(this,"bpm"),this._timeline.dispose(),this._repeatedEvents.dispose(),this}}Fi.mixin(ro);eo(t=>{t.transport=new ro({context:t})});to(t=>{t.transport.dispose()});class Re extends P{constructor(e){super(e),this.input=void 0,this._state=new Uc("stopped"),this._synced=!1,this._scheduled=[],this._syncedStart=ee,this._syncedStop=ee,this._state.memory=100,this._state.increasing=!0,this._volume=this.output=new Es({context:this.context,mute:e.mute,volume:e.volume}),this.volume=this._volume.volume,oe(this,"volume"),this.onstop=e.onstop}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,onstop:ee,volume:0})}get state(){return this._synced?this.context.transport.state==="started"?this._state.getValueAtTime(this.context.transport.seconds):"stopped":this._state.getValueAtTime(this.now())}get mute(){return this._volume.mute}set mute(e){this._volume.mute=e}_clampToCurrentTime(e){return this._synced?e:Math.max(e,this.context.currentTime)}start(e,n,s){let i=tt(e)&&this._synced?this.context.transport.seconds:this.toSeconds(e);if(i=this._clampToCurrentTime(i),!this._synced&&this._state.getValueAtTime(i)==="started")G(ps(i,this._state.get(i).time),"Start time must be strictly greater than previous start time"),this._state.cancel(i),this._state.setStateAtTime("started",i),this.log("restart",i),this.restart(i,n,s);else if(this.log("start",i),this._state.setStateAtTime("started",i),this._synced){const r=this._state.get(i);r&&(r.offset=this.toSeconds(ls(n,0)),r.duration=s?this.toSeconds(s):void 0);const o=this.context.transport.schedule(a=>{this._start(a,n,s)},i);this._scheduled.push(o),this.context.transport.state==="started"&&this.context.transport.getSecondsAtTime(this.immediate())>i&&this._syncedStart(this.now(),this.context.transport.seconds)}else Lp(this.context),this._start(i,n,s);return this}stop(e){let n=tt(e)&&this._synced?this.context.transport.seconds:this.toSeconds(e);if(n=this._clampToCurrentTime(n),this._state.getValueAtTime(n)==="started"||Q(this._state.getNextState("started",n))){if(this.log("stop",n),!this._synced)this._stop(n);else{const s=this.context.transport.schedule(this._stop.bind(this),n);this._scheduled.push(s)}this._state.cancel(n),this._state.setStateAtTime("stopped",n)}return this}restart(e,n,s){return e=this.toSeconds(e),this._state.getValueAtTime(e)==="started"&&(this._state.cancel(e),this._restart(e,n,s)),this}sync(){return this._synced||(this._synced=!0,this._syncedStart=(e,n)=>{if(ps(n,0)){const s=this._state.get(n);if(s&&s.state==="started"&&s.time!==n){const i=n-this.toSeconds(s.time);let r;s.duration&&(r=this.toSeconds(s.duration)-i),this._start(e,this.toSeconds(s.offset)+i,r)}}},this._syncedStop=e=>{const n=this.context.transport.getSecondsAtTime(Math.max(e-this.sampleTime,0));this._state.getValueAtTime(n)==="started"&&this._stop(e)},this.context.transport.on("start",this._syncedStart),this.context.transport.on("loopStart",this._syncedStart),this.context.transport.on("stop",this._syncedStop),this.context.transport.on("pause",this._syncedStop),this.context.transport.on("loopEnd",this._syncedStop)),this}unsync(){return this._synced&&(this.context.transport.off("stop",this._syncedStop),this.context.transport.off("pause",this._syncedStop),this.context.transport.off("loopEnd",this._syncedStop),this.context.transport.off("start",this._syncedStart),this.context.transport.off("loopStart",this._syncedStart)),this._synced=!1,this._scheduled.forEach(e=>this.context.transport.clear(e)),this._scheduled=[],this._state.cancel(0),this._stop(0),this}dispose(){return super.dispose(),this.onstop=ee,this.unsync(),this._volume.dispose(),this._state.dispose(),this}}class Oi extends ms{constructor(){const e=V(Oi.getDefaults(),arguments,["url","onload"]);super(e),this.name="ToneBufferSource",this._source=this.context.createBufferSource(),this._internalChannels=[this._source],this._sourceStarted=!1,this._sourceStopped=!1,tn(this._source,this._gainNode),this._source.onended=()=>this._stopSource(),this.playbackRate=new ne({context:this.context,param:this._source.playbackRate,units:"positive",value:e.playbackRate}),this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this._buffer=new ae(e.url,e.onload,e.onerror),this._internalChannels.push(this._source)}static getDefaults(){return Object.assign(ms.getDefaults(),{url:new ae,loop:!1,loopEnd:0,loopStart:0,onload:ee,onerror:ee,playbackRate:1})}get fadeIn(){return this._fadeIn}set fadeIn(e){this._fadeIn=e}get fadeOut(){return this._fadeOut}set fadeOut(e){this._fadeOut=e}get curve(){return this._curve}set curve(e){this._curve=e}start(e,n,s,i=1){G(this.buffer.loaded,"buffer is either not set or not loaded");const r=this.toSeconds(e);this._startGain(r,i),this.loop?n=ls(n,this.loopStart):n=ls(n,0);let o=Math.max(this.toSeconds(n),0);if(this.loop){const a=this.toSeconds(this.loopEnd)||this.buffer.duration,c=this.toSeconds(this.loopStart),l=a-c;Na(o,a)&&(o=(o-c)%l+c),rt(o,this.buffer.duration)&&(o=0)}if(this._source.buffer=this.buffer.get(),this._source.loopEnd=this.toSeconds(this.loopEnd)||this.buffer.duration,Fr(o,this.buffer.duration)&&(this._sourceStarted=!0,this._source.start(r,o)),Q(s)){let a=this.toSeconds(s);a=Math.max(a,0),this.stop(r+a)}return this}_stopSource(e){!this._sourceStopped&&this._sourceStarted&&(this._sourceStopped=!0,this._source.stop(this.toSeconds(e)),this._onended())}get loopStart(){return this._source.loopStart}set loopStart(e){this._source.loopStart=this.toSeconds(e)}get loopEnd(){return this._source.loopEnd}set loopEnd(e){this._source.loopEnd=this.toSeconds(e)}get buffer(){return this._buffer}set buffer(e){this._buffer.set(e)}get loop(){return this._source.loop}set loop(e){this._source.loop=e,this._sourceStarted&&this.cancelStop()}dispose(){return super.dispose(),this._source.onended=null,this._source.disconnect(),this._buffer.dispose(),this.playbackRate.dispose(),this}}class ui extends Re{constructor(){const e=V(ui.getDefaults(),arguments,["type"]);super(e),this.name="Noise",this._source=null,this._playbackRate=e.playbackRate,this.type=e.type,this._fadeIn=e.fadeIn,this._fadeOut=e.fadeOut}static getDefaults(){return Object.assign(Re.getDefaults(),{fadeIn:0,fadeOut:0,playbackRate:1,type:"white"})}get type(){return this._type}set type(e){if(G(e in Pu,"Noise: invalid type: "+e),this._type!==e&&(this._type=e,this.state==="started")){const n=this.now();this._stop(n),this._start(n)}}get playbackRate(){return this._playbackRate}set playbackRate(e){this._playbackRate=e,this._source&&(this._source.playbackRate.value=e)}_start(e){const n=Pu[this._type];this._source=new Oi({url:n,context:this.context,fadeIn:this._fadeIn,fadeOut:this._fadeOut,loop:!0,onended:()=>this.onstop(this),playbackRate:this._playbackRate}).connect(this.output),this._source.start(this.toSeconds(e),Math.random()*(n.duration-.001))}_stop(e){this._source&&(this._source.stop(this.toSeconds(e)),this._source=null)}get fadeIn(){return this._fadeIn}set fadeIn(e){this._fadeIn=e,this._source&&(this._source.fadeIn=this._fadeIn)}get fadeOut(){return this._fadeOut}set fadeOut(e){this._fadeOut=e,this._source&&(this._source.fadeOut=this._fadeOut)}_restart(e){this._stop(e),this._start(e)}dispose(){return super.dispose(),this._source&&this._source.disconnect(),this}}const Qn=44100*5,Lo=2,kt={brown:null,pink:null,white:null},Pu={get brown(){if(!kt.brown){const t=[];for(let e=0;e<Lo;e++){const n=new Float32Array(Qn);t[e]=n;let s=0;for(let i=0;i<Qn;i++){const r=Math.random()*2-1;n[i]=(s+.02*r)/1.02,s=n[i],n[i]*=3.5}}kt.brown=new ae().fromArray(t)}return kt.brown},get pink(){if(!kt.pink){const t=[];for(let e=0;e<Lo;e++){const n=new Float32Array(Qn);t[e]=n;let s,i,r,o,a,c,l;s=i=r=o=a=c=l=0;for(let u=0;u<Qn;u++){const h=Math.random()*2-1;s=.99886*s+h*.0555179,i=.99332*i+h*.0750759,r=.969*r+h*.153852,o=.8665*o+h*.3104856,a=.55*a+h*.5329522,c=-.7616*c-h*.016898,n[u]=s+i+r+o+a+c+l+h*.5362,n[u]*=.11,l=h*.115926}}kt.pink=new ae().fromArray(t)}return kt.pink},get white(){if(!kt.white){const t=[];for(let e=0;e<Lo;e++){const n=new Float32Array(Qn);t[e]=n;for(let s=0;s<Qn;s++)n[s]=Math.random()*2-1}kt.white=new ae().fromArray(t)}return kt.white}};function Gn(t,e){return be(this,void 0,void 0,function*(){const n=e/t.context.sampleRate,s=new no(1,n,t.context.sampleRate);return new t.constructor(Object.assign(t.get(),{frequency:2/n,detune:0,context:s})).toDestination().start(0),(yield s.render()).getChannelData(0)})}class tl extends ms{constructor(){const e=V(tl.getDefaults(),arguments,["frequency","type"]);super(e),this.name="ToneOscillatorNode",this._oscillator=this.context.createOscillator(),this._internalChannels=[this._oscillator],tn(this._oscillator,this._gainNode),this.type=e.type,this.frequency=new ne({context:this.context,param:this._oscillator.frequency,units:"frequency",value:e.frequency}),this.detune=new ne({context:this.context,param:this._oscillator.detune,units:"cents",value:e.detune}),oe(this,["frequency","detune"])}static getDefaults(){return Object.assign(ms.getDefaults(),{detune:0,frequency:440,type:"sine"})}start(e){const n=this.toSeconds(e);return this.log("start",n),this._startGain(n),this._oscillator.start(n),this}_stopSource(e){this._oscillator.stop(e)}setPeriodicWave(e){return this._oscillator.setPeriodicWave(e),this}get type(){return this._oscillator.type}set type(e){this._oscillator.type=e}dispose(){return super.dispose(),this.state==="started"&&this.stop(),this._oscillator.disconnect(),this.frequency.dispose(),this.detune.dispose(),this}}class _e extends Re{constructor(){const e=V(_e.getDefaults(),arguments,["frequency","type"]);super(e),this.name="Oscillator",this._oscillator=null,this.frequency=new ce({context:this.context,units:"frequency",value:e.frequency}),oe(this,"frequency"),this.detune=new ce({context:this.context,units:"cents",value:e.detune}),oe(this,"detune"),this._partials=e.partials,this._partialCount=e.partialCount,this._type=e.type,e.partialCount&&e.type!=="custom"&&(this._type=this.baseType+e.partialCount.toString()),this.phase=e.phase}static getDefaults(){return Object.assign(Re.getDefaults(),{detune:0,frequency:440,partialCount:0,partials:[],phase:0,type:"sine"})}_start(e){const n=this.toSeconds(e),s=new tl({context:this.context,onended:()=>this.onstop(this)});this._oscillator=s,this._wave?this._oscillator.setPeriodicWave(this._wave):this._oscillator.type=this._type,this._oscillator.connect(this.output),this.frequency.connect(this._oscillator.frequency),this.detune.connect(this._oscillator.detune),this._oscillator.start(n)}_stop(e){const n=this.toSeconds(e);this._oscillator&&this._oscillator.stop(n)}_restart(e){const n=this.toSeconds(e);return this.log("restart",n),this._oscillator&&this._oscillator.cancelStop(),this._state.cancel(n),this}syncFrequency(){return this.context.transport.syncSignal(this.frequency),this}unsyncFrequency(){return this.context.transport.unsyncSignal(this.frequency),this}_getCachedPeriodicWave(){if(this._type==="custom")return _e._periodicWaveCache.find(n=>n.phase===this._phase&&P_(n.partials,this._partials));{const e=_e._periodicWaveCache.find(n=>n.type===this._type&&n.phase===this._phase);return this._partialCount=e?e.partialCount:this._partialCount,e}}get type(){return this._type}set type(e){this._type=e;const n=["sine","square","sawtooth","triangle"].indexOf(e)!==-1;if(this._phase===0&&n)this._wave=void 0,this._partialCount=0,this._oscillator!==null&&(this._oscillator.type=e);else{const s=this._getCachedPeriodicWave();if(Q(s)){const{partials:i,wave:r}=s;this._wave=r,this._partials=i,this._oscillator!==null&&this._oscillator.setPeriodicWave(this._wave)}else{const[i,r]=this._getRealImaginary(e,this._phase),o=this.context.createPeriodicWave(i,r);this._wave=o,this._oscillator!==null&&this._oscillator.setPeriodicWave(this._wave),_e._periodicWaveCache.push({imag:r,partialCount:this._partialCount,partials:this._partials,phase:this._phase,real:i,type:this._type,wave:this._wave}),_e._periodicWaveCache.length>100&&_e._periodicWaveCache.shift()}}}get baseType(){return this._type.replace(this.partialCount.toString(),"")}set baseType(e){this.partialCount&&this._type!=="custom"&&e!=="custom"?this.type=e+this.partialCount:this.type=e}get partialCount(){return this._partialCount}set partialCount(e){Qe(e,0);let n=this._type;const s=/^(sine|triangle|square|sawtooth)(\d+)$/.exec(this._type);if(s&&(n=s[1]),this._type!=="custom")e===0?this.type=n:this.type=n+e.toString();else{const i=new Float32Array(e);this._partials.forEach((r,o)=>i[o]=r),this._partials=Array.from(i),this.type=this._type}}_getRealImaginary(e,n){let i=2048;const r=new Float32Array(i),o=new Float32Array(i);let a=1;if(e==="custom"){if(a=this._partials.length+1,this._partialCount=this._partials.length,i=a,this._partials.length===0)return[r,o]}else{const c=/^(sine|triangle|square|sawtooth)(\d+)$/.exec(e);c?(a=parseInt(c[2],10)+1,this._partialCount=parseInt(c[2],10),e=c[1],a=Math.max(a,2),i=a):this._partialCount=0,this._partials=[]}for(let c=1;c<i;++c){const l=2/(c*Math.PI);let u;switch(e){case"sine":u=c<=a?1:0,this._partials[c-1]=u;break;case"square":u=c&1?2*l:0,this._partials[c-1]=u;break;case"sawtooth":u=l*(c&1?1:-1),this._partials[c-1]=u;break;case"triangle":c&1?u=2*(l*l)*(c-1>>1&1?-1:1):u=0,this._partials[c-1]=u;break;case"custom":u=this._partials[c-1];break;default:throw new TypeError("Oscillator: invalid type: "+e)}u!==0?(r[c]=-u*Math.sin(n*c),o[c]=u*Math.cos(n*c)):(r[c]=0,o[c]=0)}return[r,o]}_inverseFFT(e,n,s){let i=0;const r=e.length;for(let o=0;o<r;o++)i+=e[o]*Math.cos(o*s)+n[o]*Math.sin(o*s);return i}getInitialValue(){const[e,n]=this._getRealImaginary(this._type,0);let s=0;const i=Math.PI*2,r=32;for(let o=0;o<r;o++)s=Math.max(this._inverseFFT(e,n,o/r*i),s);return $_(-this._inverseFFT(e,n,this._phase)/s,-1,1)}get partials(){return this._partials.slice(0,this.partialCount)}set partials(e){this._partials=e,this._partialCount=this._partials.length,e.length&&(this.type="custom")}get phase(){return this._phase*(180/Math.PI)}set phase(e){this._phase=e*Math.PI/180,this.type=this._type}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this._oscillator!==null&&this._oscillator.dispose(),this._wave=void 0,this.frequency.dispose(),this.detune.dispose(),this}}_e._periodicWaveCache=[];class i5 extends Rn{constructor(){super(...arguments),this.name="AudioToGain",this._norm=new Ms({context:this.context,mapping:e=>(e+1)/2}),this.input=this._norm,this.output=this._norm}dispose(){return super.dispose(),this._norm.dispose(),this}}class gs extends ce{constructor(){const e=V(gs.getDefaults(),arguments,["value"]);super(e),this.name="Multiply",this.override=!1,this._mult=this.input=this.output=new X({context:this.context,minValue:e.minValue,maxValue:e.maxValue}),this.factor=this._param=this._mult.gain,this.factor.setValueAtTime(e.value,0)}static getDefaults(){return Object.assign(ce.getDefaults(),{value:0})}dispose(){return super.dispose(),this._mult.dispose(),this}}class oo extends Re{constructor(){const e=V(oo.getDefaults(),arguments,["frequency","type","modulationType"]);super(e),this.name="AMOscillator",this._modulationScale=new i5({context:this.context}),this._modulationNode=new X({context:this.context}),this._carrier=new _e({context:this.context,detune:e.detune,frequency:e.frequency,onstop:()=>this.onstop(this),phase:e.phase,type:e.type}),this.frequency=this._carrier.frequency,this.detune=this._carrier.detune,this._modulator=new _e({context:this.context,phase:e.phase,type:e.modulationType}),this.harmonicity=new gs({context:this.context,units:"positive",value:e.harmonicity}),this.frequency.chain(this.harmonicity,this._modulator.frequency),this._modulator.chain(this._modulationScale,this._modulationNode.gain),this._carrier.chain(this._modulationNode,this.output),oe(this,["frequency","detune","harmonicity"])}static getDefaults(){return Object.assign(_e.getDefaults(),{harmonicity:1,modulationType:"square"})}_start(e){this._modulator.start(e),this._carrier.start(e)}_stop(e){this._modulator.stop(e),this._carrier.stop(e)}_restart(e){this._modulator.restart(e),this._carrier.restart(e)}get type(){return this._carrier.type}set type(e){this._carrier.type=e}get baseType(){return this._carrier.baseType}set baseType(e){this._carrier.baseType=e}get partialCount(){return this._carrier.partialCount}set partialCount(e){this._carrier.partialCount=e}get modulationType(){return this._modulator.type}set modulationType(e){this._modulator.type=e}get phase(){return this._carrier.phase}set phase(e){this._carrier.phase=e,this._modulator.phase=e}get partials(){return this._carrier.partials}set partials(e){this._carrier.partials=e}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this.frequency.dispose(),this.detune.dispose(),this.harmonicity.dispose(),this._carrier.dispose(),this._modulator.dispose(),this._modulationNode.dispose(),this._modulationScale.dispose(),this}}class ao extends Re{constructor(){const e=V(ao.getDefaults(),arguments,["frequency","type","modulationType"]);super(e),this.name="FMOscillator",this._modulationNode=new X({context:this.context,gain:0}),this._carrier=new _e({context:this.context,detune:e.detune,frequency:0,onstop:()=>this.onstop(this),phase:e.phase,type:e.type}),this.detune=this._carrier.detune,this.frequency=new ce({context:this.context,units:"frequency",value:e.frequency}),this._modulator=new _e({context:this.context,phase:e.phase,type:e.modulationType}),this.harmonicity=new gs({context:this.context,units:"positive",value:e.harmonicity}),this.modulationIndex=new gs({context:this.context,units:"positive",value:e.modulationIndex}),this.frequency.connect(this._carrier.frequency),this.frequency.chain(this.harmonicity,this._modulator.frequency),this.frequency.chain(this.modulationIndex,this._modulationNode),this._modulator.connect(this._modulationNode.gain),this._modulationNode.connect(this._carrier.frequency),this._carrier.connect(this.output),this.detune.connect(this._modulator.detune),oe(this,["modulationIndex","frequency","detune","harmonicity"])}static getDefaults(){return Object.assign(_e.getDefaults(),{harmonicity:1,modulationIndex:2,modulationType:"square"})}_start(e){this._modulator.start(e),this._carrier.start(e)}_stop(e){this._modulator.stop(e),this._carrier.stop(e)}_restart(e){return this._modulator.restart(e),this._carrier.restart(e),this}get type(){return this._carrier.type}set type(e){this._carrier.type=e}get baseType(){return this._carrier.baseType}set baseType(e){this._carrier.baseType=e}get partialCount(){return this._carrier.partialCount}set partialCount(e){this._carrier.partialCount=e}get modulationType(){return this._modulator.type}set modulationType(e){this._modulator.type=e}get phase(){return this._carrier.phase}set phase(e){this._carrier.phase=e,this._modulator.phase=e}get partials(){return this._carrier.partials}set partials(e){this._carrier.partials=e}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this.frequency.dispose(),this.harmonicity.dispose(),this._carrier.dispose(),this._modulator.dispose(),this._modulationNode.dispose(),this.modulationIndex.dispose(),this}}class Di extends Re{constructor(){const e=V(Di.getDefaults(),arguments,["frequency","width"]);super(e),this.name="PulseOscillator",this._widthGate=new X({context:this.context,gain:0}),this._thresh=new Ms({context:this.context,mapping:n=>n<=0?-1:1}),this.width=new ce({context:this.context,units:"audioRange",value:e.width}),this._triangle=new _e({context:this.context,detune:e.detune,frequency:e.frequency,onstop:()=>this.onstop(this),phase:e.phase,type:"triangle"}),this.frequency=this._triangle.frequency,this.detune=this._triangle.detune,this._triangle.chain(this._thresh,this.output),this.width.chain(this._widthGate,this._thresh),oe(this,["width","frequency","detune"])}static getDefaults(){return Object.assign(Re.getDefaults(),{detune:0,frequency:440,phase:0,type:"pulse",width:.2})}_start(e){e=this.toSeconds(e),this._triangle.start(e),this._widthGate.gain.setValueAtTime(1,e)}_stop(e){e=this.toSeconds(e),this._triangle.stop(e),this._widthGate.gain.cancelScheduledValues(e),this._widthGate.gain.setValueAtTime(0,e)}_restart(e){this._triangle.restart(e),this._widthGate.gain.cancelScheduledValues(e),this._widthGate.gain.setValueAtTime(1,e)}get phase(){return this._triangle.phase}set phase(e){this._triangle.phase=e}get type(){return"pulse"}get baseType(){return"pulse"}get partials(){return[]}get partialCount(){return 0}set carrierType(e){this._triangle.type=e}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this._triangle.dispose(),this.width.dispose(),this._widthGate.dispose(),this._thresh.dispose(),this}}class co extends Re{constructor(){const e=V(co.getDefaults(),arguments,["frequency","type","spread"]);super(e),this.name="FatOscillator",this._oscillators=[],this.frequency=new ce({context:this.context,units:"frequency",value:e.frequency}),this.detune=new ce({context:this.context,units:"cents",value:e.detune}),this._spread=e.spread,this._type=e.type,this._phase=e.phase,this._partials=e.partials,this._partialCount=e.partialCount,this.count=e.count,oe(this,["frequency","detune"])}static getDefaults(){return Object.assign(_e.getDefaults(),{count:3,spread:20,type:"sawtooth"})}_start(e){e=this.toSeconds(e),this._forEach(n=>n.start(e))}_stop(e){e=this.toSeconds(e),this._forEach(n=>n.stop(e))}_restart(e){this._forEach(n=>n.restart(e))}_forEach(e){for(let n=0;n<this._oscillators.length;n++)e(this._oscillators[n],n)}get type(){return this._type}set type(e){this._type=e,this._forEach(n=>n.type=e)}get spread(){return this._spread}set spread(e){if(this._spread=e,this._oscillators.length>1){const n=-e/2,s=e/(this._oscillators.length-1);this._forEach((i,r)=>i.detune.value=n+s*r)}}get count(){return this._oscillators.length}set count(e){if(Qe(e,1),this._oscillators.length!==e){this._forEach(n=>n.dispose()),this._oscillators=[];for(let n=0;n<e;n++){const s=new _e({context:this.context,volume:-6-e*1.1,type:this._type,phase:this._phase+n/e*360,partialCount:this._partialCount,onstop:n===0?()=>this.onstop(this):ee});this.type==="custom"&&(s.partials=this._partials),this.frequency.connect(s.frequency),this.detune.connect(s.detune),s.detune.overridden=!1,s.connect(this.output),this._oscillators[n]=s}this.spread=this._spread,this.state==="started"&&this._forEach(n=>n.start())}}get phase(){return this._phase}set phase(e){this._phase=e,this._forEach((n,s)=>n.phase=this._phase+s/this.count*360)}get baseType(){return this._oscillators[0].baseType}set baseType(e){this._forEach(n=>n.baseType=e),this._type=this._oscillators[0].type}get partials(){return this._oscillators[0].partials}set partials(e){this._partials=e,this._partialCount=this._partials.length,e.length&&(this._type="custom",this._forEach(n=>n.partials=e))}get partialCount(){return this._oscillators[0].partialCount}set partialCount(e){this._partialCount=e,this._forEach(n=>n.partialCount=e),this._type=this._oscillators[0].type}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this.frequency.dispose(),this.detune.dispose(),this._forEach(e=>e.dispose()),this}}class lo extends Re{constructor(){const e=V(lo.getDefaults(),arguments,["frequency","modulationFrequency"]);super(e),this.name="PWMOscillator",this.sourceType="pwm",this._scale=new gs({context:this.context,value:2}),this._pulse=new Di({context:this.context,frequency:e.modulationFrequency}),this._pulse.carrierType="sine",this.modulationFrequency=this._pulse.frequency,this._modulator=new _e({context:this.context,detune:e.detune,frequency:e.frequency,onstop:()=>this.onstop(this),phase:e.phase}),this.frequency=this._modulator.frequency,this.detune=this._modulator.detune,this._modulator.chain(this._scale,this._pulse.width),this._pulse.connect(this.output),oe(this,["modulationFrequency","frequency","detune"])}static getDefaults(){return Object.assign(Re.getDefaults(),{detune:0,frequency:440,modulationFrequency:.4,phase:0,type:"pwm"})}_start(e){e=this.toSeconds(e),this._modulator.start(e),this._pulse.start(e)}_stop(e){e=this.toSeconds(e),this._modulator.stop(e),this._pulse.stop(e)}_restart(e){this._modulator.restart(e),this._pulse.restart(e)}get type(){return"pwm"}get baseType(){return"pwm"}get partials(){return[]}get partialCount(){return 0}get phase(){return this._modulator.phase}set phase(e){this._modulator.phase=e}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this._pulse.dispose(),this._scale.dispose(),this._modulator.dispose(),this}}const Ru={am:oo,fat:co,fm:ao,oscillator:_e,pulse:Di,pwm:lo};class Ir extends Re{constructor(){const e=V(Ir.getDefaults(),arguments,["frequency","type"]);super(e),this.name="OmniOscillator",this.frequency=new ce({context:this.context,units:"frequency",value:e.frequency}),this.detune=new ce({context:this.context,units:"cents",value:e.detune}),oe(this,["frequency","detune"]),this.set(e)}static getDefaults(){return Object.assign(_e.getDefaults(),ao.getDefaults(),oo.getDefaults(),co.getDefaults(),Di.getDefaults(),lo.getDefaults())}_start(e){this._oscillator.start(e)}_stop(e){this._oscillator.stop(e)}_restart(e){return this._oscillator.restart(e),this}get type(){let e="";return["am","fm","fat"].some(n=>this._sourceType===n)&&(e=this._sourceType),e+this._oscillator.type}set type(e){e.substr(0,2)==="fm"?(this._createNewOscillator("fm"),this._oscillator=this._oscillator,this._oscillator.type=e.substr(2)):e.substr(0,2)==="am"?(this._createNewOscillator("am"),this._oscillator=this._oscillator,this._oscillator.type=e.substr(2)):e.substr(0,3)==="fat"?(this._createNewOscillator("fat"),this._oscillator=this._oscillator,this._oscillator.type=e.substr(3)):e==="pwm"?(this._createNewOscillator("pwm"),this._oscillator=this._oscillator):e==="pulse"?this._createNewOscillator("pulse"):(this._createNewOscillator("oscillator"),this._oscillator=this._oscillator,this._oscillator.type=e)}get partials(){return this._oscillator.partials}set partials(e){!this._getOscType(this._oscillator,"pulse")&&!this._getOscType(this._oscillator,"pwm")&&(this._oscillator.partials=e)}get partialCount(){return this._oscillator.partialCount}set partialCount(e){!this._getOscType(this._oscillator,"pulse")&&!this._getOscType(this._oscillator,"pwm")&&(this._oscillator.partialCount=e)}set(e){return Reflect.has(e,"type")&&e.type&&(this.type=e.type),super.set(e),this}_createNewOscillator(e){if(e!==this._sourceType){this._sourceType=e;const n=Ru[e],s=this.now();if(this._oscillator){const i=this._oscillator;i.stop(s),this.context.setTimeout(()=>i.dispose(),this.blockTime)}this._oscillator=new n({context:this.context}),this.frequency.connect(this._oscillator.frequency),this.detune.connect(this._oscillator.detune),this._oscillator.connect(this.output),this._oscillator.onstop=()=>this.onstop(this),this.state==="started"&&this._oscillator.start(s)}}get phase(){return this._oscillator.phase}set phase(e){this._oscillator.phase=e}get sourceType(){return this._sourceType}set sourceType(e){let n="sine";this._oscillator.type!=="pwm"&&this._oscillator.type!=="pulse"&&(n=this._oscillator.type),e==="fm"?this.type="fm"+n:e==="am"?this.type="am"+n:e==="fat"?this.type="fat"+n:e==="oscillator"?this.type=n:e==="pulse"?this.type="pulse":e==="pwm"&&(this.type="pwm")}_getOscType(e,n){return e instanceof Ru[n]}get baseType(){return this._oscillator.baseType}set baseType(e){!this._getOscType(this._oscillator,"pulse")&&!this._getOscType(this._oscillator,"pwm")&&e!=="pulse"&&e!=="pwm"&&(this._oscillator.baseType=e)}get width(){if(this._getOscType(this._oscillator,"pulse"))return this._oscillator.width}get count(){if(this._getOscType(this._oscillator,"fat"))return this._oscillator.count}set count(e){this._getOscType(this._oscillator,"fat")&&en(e)&&(this._oscillator.count=e)}get spread(){if(this._getOscType(this._oscillator,"fat"))return this._oscillator.spread}set spread(e){this._getOscType(this._oscillator,"fat")&&en(e)&&(this._oscillator.spread=e)}get modulationType(){if(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))return this._oscillator.modulationType}set modulationType(e){(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))&&Pt(e)&&(this._oscillator.modulationType=e)}get modulationIndex(){if(this._getOscType(this._oscillator,"fm"))return this._oscillator.modulationIndex}get harmonicity(){if(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))return this._oscillator.harmonicity}get modulationFrequency(){if(this._getOscType(this._oscillator,"pwm"))return this._oscillator.modulationFrequency}asArray(){return be(this,arguments,void 0,function*(e=1024){return Gn(this,e)})}dispose(){return super.dispose(),this.detune.dispose(),this.frequency.dispose(),this._oscillator.dispose(),this}}function Vp(t,e=1/0){const n=new WeakMap;return function(s,i){Reflect.defineProperty(s,i,{configurable:!0,enumerable:!0,get:function(){return n.get(this)},set:function(r){Qe(r,t,e),n.set(this,r)}})}}function qt(t,e=1/0){const n=new WeakMap;return function(s,i){Reflect.defineProperty(s,i,{configurable:!0,enumerable:!0,get:function(){return n.get(this)},set:function(r){Qe(this.toSeconds(r),t,e),n.set(this,r)}})}}class uo extends Re{constructor(){const e=V(uo.getDefaults(),arguments,["url","onload"]);super(e),this.name="Player",this._activeSources=new Set,this._buffer=new ae({onload:this._onload.bind(this,e.onload),onerror:e.onerror,reverse:e.reverse,url:e.url}),this.autostart=e.autostart,this._loop=e.loop,this._loopStart=e.loopStart,this._loopEnd=e.loopEnd,this._playbackRate=e.playbackRate,this.fadeIn=e.fadeIn,this.fadeOut=e.fadeOut}static getDefaults(){return Object.assign(Re.getDefaults(),{autostart:!1,fadeIn:0,fadeOut:0,loop:!1,loopEnd:0,loopStart:0,onload:ee,onerror:ee,playbackRate:1,reverse:!1})}load(e){return be(this,void 0,void 0,function*(){return yield this._buffer.load(e),this._onload(),this})}_onload(e=ee){e(),this.autostart&&this.start()}_onSourceEnd(e){this.onstop(this),this._activeSources.delete(e),this._activeSources.size===0&&!this._synced&&this._state.getValueAtTime(this.now())==="started"&&(this._state.cancel(this.now()),this._state.setStateAtTime("stopped",this.now()))}start(e,n,s){return super.start(e,n,s),this}_start(e,n,s){this._loop?n=ls(n,this._loopStart):n=ls(n,0);const i=this.toSeconds(n),r=s;s=ls(s,Math.max(this._buffer.duration-i,0));let o=this.toSeconds(s);o=o/this._playbackRate,e=this.toSeconds(e);const a=new Oi({url:this._buffer,context:this.context,fadeIn:this.fadeIn,fadeOut:this.fadeOut,loop:this._loop,loopEnd:this._loopEnd,loopStart:this._loopStart,onended:this._onSourceEnd.bind(this),playbackRate:this._playbackRate}).connect(this.output);!this._loop&&!this._synced&&(this._state.cancel(e+o),this._state.setStateAtTime("stopped",e+o,{implicitEnd:!0})),this._activeSources.add(a),this._loop&&tt(r)?a.start(e,i):a.start(e,i,o-this.toSeconds(this.fadeOut))}_stop(e){const n=this.toSeconds(e);this._activeSources.forEach(s=>s.stop(n))}restart(e,n,s){return super.restart(e,n,s),this}_restart(e,n,s){var i;(i=[...this._activeSources].pop())===null||i===void 0||i.stop(e),this._start(e,n,s)}seek(e,n){const s=this.toSeconds(n);if(this._state.getValueAtTime(s)==="started"){const i=this.toSeconds(e);this._stop(s),this._start(s,i)}return this}setLoopPoints(e,n){return this.loopStart=e,this.loopEnd=n,this}get loopStart(){return this._loopStart}set loopStart(e){this._loopStart=e,this.buffer.loaded&&Qe(this.toSeconds(e),0,this.buffer.duration),this._activeSources.forEach(n=>{n.loopStart=e})}get loopEnd(){return this._loopEnd}set loopEnd(e){this._loopEnd=e,this.buffer.loaded&&Qe(this.toSeconds(e),0,this.buffer.duration),this._activeSources.forEach(n=>{n.loopEnd=e})}get buffer(){return this._buffer}set buffer(e){this._buffer.set(e)}get loop(){return this._loop}set loop(e){if(this._loop!==e&&(this._loop=e,this._activeSources.forEach(n=>{n.loop=e}),e)){const n=this._state.getNextState("stopped",this.now());n&&this._state.cancel(n.time)}}get playbackRate(){return this._playbackRate}set playbackRate(e){this._playbackRate=e;const n=this.now(),s=this._state.getNextState("stopped",n);s&&s.implicitEnd&&(this._state.cancel(s.time),this._activeSources.forEach(i=>i.cancelStop())),this._activeSources.forEach(i=>{i.playbackRate.setValueAtTime(e,n)})}get reverse(){return this._buffer.reverse}set reverse(e){this._buffer.reverse=e}get loaded(){return this._buffer.loaded}dispose(){return super.dispose(),this._activeSources.forEach(e=>e.dispose()),this._activeSources.clear(),this._buffer.dispose(),this}}mt([qt(0)],uo.prototype,"fadeIn",void 0);mt([qt(0)],uo.prototype,"fadeOut",void 0);class r5 extends Rn{constructor(){super(...arguments),this.name="GainToAudio",this._norm=new Ms({context:this.context,mapping:e=>Math.abs(e)*2-1}),this.input=this._norm,this.output=this._norm}dispose(){return super.dispose(),this._norm.dispose(),this}}class an extends P{constructor(){const e=V(an.getDefaults(),arguments,["attack","decay","sustain","release"]);super(e),this.name="Envelope",this._sig=new ce({context:this.context,value:0}),this.output=this._sig,this.input=void 0,this.attack=e.attack,this.decay=e.decay,this.sustain=e.sustain,this.release=e.release,this.attackCurve=e.attackCurve,this.releaseCurve=e.releaseCurve,this.decayCurve=e.decayCurve}static getDefaults(){return Object.assign(P.getDefaults(),{attack:.01,attackCurve:"linear",decay:.1,decayCurve:"exponential",release:1,releaseCurve:"exponential",sustain:.5})}get value(){return this.getValueAtTime(this.now())}_getCurve(e,n){if(Pt(e))return e;{let s;for(s in Hi)if(Hi[s][n]===e)return s;return e}}_setCurve(e,n,s){if(Pt(s)&&Reflect.has(Hi,s)){const i=Hi[s];Cn(i)?e!=="_decayCurve"&&(this[e]=i[n]):this[e]=i}else if(lt(s)&&e!=="_decayCurve")this[e]=s;else throw new Error("Envelope: invalid curve: "+s)}get attackCurve(){return this._getCurve(this._attackCurve,"In")}set attackCurve(e){this._setCurve("_attackCurve","In",e)}get releaseCurve(){return this._getCurve(this._releaseCurve,"Out")}set releaseCurve(e){this._setCurve("_releaseCurve","Out",e)}get decayCurve(){return this._getCurve(this._decayCurve,"Out")}set decayCurve(e){this._setCurve("_decayCurve","Out",e)}triggerAttack(e,n=1){this.log("triggerAttack",e,n),e=this.toSeconds(e);let i=this.toSeconds(this.attack);const r=this.toSeconds(this.decay),o=this.getValueAtTime(e);if(o>0){const a=1/i;i=(1-o)/a}if(i<this.sampleTime)this._sig.cancelScheduledValues(e),this._sig.setValueAtTime(n,e);else if(this._attackCurve==="linear")this._sig.linearRampTo(n,i,e);else if(this._attackCurve==="exponential")this._sig.targetRampTo(n,i,e);else{this._sig.cancelAndHoldAtTime(e);let a=this._attackCurve;for(let c=1;c<a.length;c++)if(a[c-1]<=o&&o<=a[c]){a=this._attackCurve.slice(c),a[0]=o;break}this._sig.setValueCurveAtTime(a,e,i,n)}if(r&&this.sustain<1){const a=n*this.sustain,c=e+i;this.log("decay",c),this._decayCurve==="linear"?this._sig.linearRampToValueAtTime(a,r+c):this._sig.exponentialApproachValueAtTime(a,c,r)}return this}triggerRelease(e){this.log("triggerRelease",e),e=this.toSeconds(e);const n=this.getValueAtTime(e);if(n>0){const s=this.toSeconds(this.release);s<this.sampleTime?this._sig.setValueAtTime(0,e):this._releaseCurve==="linear"?this._sig.linearRampTo(0,s,e):this._releaseCurve==="exponential"?this._sig.targetRampTo(0,s,e):(G(lt(this._releaseCurve),"releaseCurve must be either 'linear', 'exponential' or an array"),this._sig.cancelAndHoldAtTime(e),this._sig.setValueCurveAtTime(this._releaseCurve,e,s,n))}return this}getValueAtTime(e){return this._sig.getValueAtTime(e)}triggerAttackRelease(e,n,s=1){return n=this.toSeconds(n),this.triggerAttack(n,s),this.triggerRelease(n+this.toSeconds(e)),this}cancel(e){return this._sig.cancelScheduledValues(this.toSeconds(e)),this}connect(e,n=0,s=0){return Hc(this,e,n,s),this}asArray(){return be(this,arguments,void 0,function*(e=1024){const n=e/this.context.sampleRate,s=new no(1,n,this.context.sampleRate),i=this.toSeconds(this.attack)+this.toSeconds(this.decay),r=i+this.toSeconds(this.release),o=r*.1,a=r+o,c=new this.constructor(Object.assign(this.get(),{attack:n*this.toSeconds(this.attack)/a,decay:n*this.toSeconds(this.decay)/a,release:n*this.toSeconds(this.release)/a,context:s}));return c._sig.toDestination(),c.triggerAttackRelease(n*(i+o)/a,0),(yield s.render()).getChannelData(0)})}dispose(){return super.dispose(),this._sig.dispose(),this}}mt([qt(0)],an.prototype,"attack",void 0);mt([qt(0)],an.prototype,"decay",void 0);mt([Vp(0,1)],an.prototype,"sustain",void 0);mt([qt(0)],an.prototype,"release",void 0);const Hi=(()=>{let e,n;const s=[];for(e=0;e<128;e++)s[e]=Math.sin(e/127*(Math.PI/2));const i=[],r=6.4;for(e=0;e<127;e++){n=e/127;const d=Math.sin(n*(Math.PI*2)*r-Math.PI/2)+1;i[e]=d/10+n*.83}i[127]=1;const o=[],a=5;for(e=0;e<128;e++)o[e]=Math.ceil(e/127*a)/a;const c=[];for(e=0;e<128;e++)n=e/127,c[e]=.5*(1-Math.cos(Math.PI*n));const l=[];for(e=0;e<128;e++){n=e/127;const d=Math.pow(n,3)*4+.2,f=Math.cos(d*Math.PI*2*n);l[e]=Math.abs(f*(1-n))}function u(d){const f=new Array(d.length);for(let p=0;p<d.length;p++)f[p]=1-d[p];return f}function h(d){return d.slice(0).reverse()}return{bounce:{In:u(l),Out:l},cosine:{In:s,Out:h(s)},exponential:"exponential",linear:"linear",ripple:{In:i,Out:u(i)},sine:{In:c,Out:u(c)},step:{In:o,Out:u(o)}}})();class sn extends P{constructor(){const e=V(sn.getDefaults(),arguments);super(e),this._scheduledEvents=[],this._synced=!1,this._original_triggerAttack=this.triggerAttack,this._original_triggerRelease=this.triggerRelease,this._syncedRelease=n=>this._original_triggerRelease(n),this._volume=this.output=new Es({context:this.context,volume:e.volume}),this.volume=this._volume.volume,oe(this,"volume")}static getDefaults(){return Object.assign(P.getDefaults(),{volume:0})}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",0),this.context.transport.on("stop",this._syncedRelease),this.context.transport.on("pause",this._syncedRelease),this.context.transport.on("loopEnd",this._syncedRelease)),this}_syncState(){let e=!1;return this._synced||(this._synced=!0,e=!0),e}_syncMethod(e,n){const s=this["_original_"+e]=this[e];this[e]=(...i)=>{const r=i[n],o=this.context.transport.schedule(a=>{i[n]=a,s.apply(this,i)},r);this._scheduledEvents.push(o)}}unsync(){return this._scheduledEvents.forEach(e=>this.context.transport.clear(e)),this._scheduledEvents=[],this._synced&&(this._synced=!1,this.triggerAttack=this._original_triggerAttack,this.triggerRelease=this._original_triggerRelease,this.context.transport.off("stop",this._syncedRelease),this.context.transport.off("pause",this._syncedRelease),this.context.transport.off("loopEnd",this._syncedRelease)),this}triggerAttackRelease(e,n,s,i){const r=this.toSeconds(s),o=this.toSeconds(n);return this.triggerAttack(e,r,i),this.triggerRelease(r+o),this}dispose(){return super.dispose(),this._volume.dispose(),this.unsync(),this._scheduledEvents=[],this}}class vs extends sn{constructor(){const e=V(vs.getDefaults(),arguments);super(e),this.portamento=e.portamento,this.onsilence=e.onsilence}static getDefaults(){return Object.assign(sn.getDefaults(),{detune:0,onsilence:ee,portamento:0})}triggerAttack(e,n,s=1){this.log("triggerAttack",e,n,s);const i=this.toSeconds(n);return this._triggerEnvelopeAttack(i,s),this.setNote(e,i),this}triggerRelease(e){this.log("triggerRelease",e);const n=this.toSeconds(e);return this._triggerEnvelopeRelease(n),this}setNote(e,n){const s=this.toSeconds(n),i=e instanceof Je?e.toFrequency():e;if(this.portamento>0&&this.getLevelAtTime(s)>.05){const r=this.toSeconds(this.portamento);this.frequency.exponentialRampTo(i,r,s)}else this.frequency.setValueAtTime(i,s);return this}}mt([qt(0)],vs.prototype,"portamento",void 0);class nl extends an{constructor(){super(V(nl.getDefaults(),arguments,["attack","decay","sustain","release"])),this.name="AmplitudeEnvelope",this._gainNode=new X({context:this.context,gain:0}),this.output=this._gainNode,this.input=this._gainNode,this._sig.connect(this._gainNode.gain),this.output=this._gainNode,this.input=this._gainNode}dispose(){return super.dispose(),this._gainNode.dispose(),this}}class Lr extends vs{constructor(){const e=V(Lr.getDefaults(),arguments);super(e),this.name="Synth",this.oscillator=new Ir(Object.assign({context:this.context,detune:e.detune,onstop:()=>this.onsilence(this)},e.oscillator)),this.frequency=this.oscillator.frequency,this.detune=this.oscillator.detune,this.envelope=new nl(Object.assign({context:this.context},e.envelope)),this.oscillator.chain(this.envelope,this.output),oe(this,["oscillator","frequency","detune","envelope"])}static getDefaults(){return Object.assign(vs.getDefaults(),{envelope:Object.assign(zu(an.getDefaults(),Object.keys(P.getDefaults())),{attack:.005,decay:.1,release:1,sustain:.3}),oscillator:Object.assign(zu(Ir.getDefaults(),[...Object.keys(Re.getDefaults()),"frequency","detune"]),{type:"triangle"})})}_triggerEnvelopeAttack(e,n){if(this.envelope.triggerAttack(e,n),this.oscillator.start(e),this.envelope.sustain===0){const s=this.toSeconds(this.envelope.attack),i=this.toSeconds(this.envelope.decay);this.oscillator.stop(e+s+i)}}_triggerEnvelopeRelease(e){this.envelope.triggerRelease(e),this.oscillator.stop(e+this.toSeconds(this.envelope.release))}getLevelAtTime(e){return e=this.toSeconds(e),this.envelope.getValueAtTime(e)}dispose(){return super.dispose(),this.oscillator.dispose(),this.envelope.dispose(),this}}class hi extends P{constructor(){const e=V(hi.getDefaults(),arguments,["frequency","type"]);super(e),this.name="BiquadFilter",this._filter=this.context.createBiquadFilter(),this.input=this.output=this._filter,this.Q=new ne({context:this.context,units:"number",value:e.Q,param:this._filter.Q}),this.frequency=new ne({context:this.context,units:"frequency",value:e.frequency,param:this._filter.frequency}),this.detune=new ne({context:this.context,units:"cents",value:e.detune,param:this._filter.detune}),this.gain=new ne({context:this.context,units:"decibels",convert:!1,value:e.gain,param:this._filter.gain}),this.type=e.type}static getDefaults(){return Object.assign(P.getDefaults(),{Q:1,type:"lowpass",frequency:350,detune:0,gain:0})}get type(){return this._filter.type}set type(e){G(["lowpass","highpass","bandpass","lowshelf","highshelf","notch","allpass","peaking"].indexOf(e)!==-1,`Invalid filter type: ${e}`),this._filter.type=e}getFrequencyResponse(e=128){const n=new Float32Array(e);for(let o=0;o<e;o++){const c=Math.pow(o/e,2)*19980+20;n[o]=c}const s=new Float32Array(e),i=new Float32Array(e),r=this.context.createBiquadFilter();return r.type=this.type,r.Q.value=this.Q.value,r.frequency.value=this.frequency.value,r.gain.value=this.gain.value,r.getFrequencyResponse(n,s,i),s}dispose(){return super.dispose(),this._filter.disconnect(),this.Q.dispose(),this.frequency.dispose(),this.gain.dispose(),this.detune.dispose(),this}}class bn extends P{constructor(){const e=V(bn.getDefaults(),arguments,["frequency","type","rolloff"]);super(e),this.name="Filter",this.input=new X({context:this.context}),this.output=new X({context:this.context}),this._filters=[],this._filters=[],this.Q=new ce({context:this.context,units:"positive",value:e.Q}),this.frequency=new ce({context:this.context,units:"frequency",value:e.frequency}),this.detune=new ce({context:this.context,units:"cents",value:e.detune}),this.gain=new ce({context:this.context,units:"decibels",convert:!1,value:e.gain}),this._type=e.type,this.rolloff=e.rolloff,oe(this,["detune","frequency","gain","Q"])}static getDefaults(){return Object.assign(P.getDefaults(),{Q:1,detune:0,frequency:350,gain:0,rolloff:-12,type:"lowpass"})}get type(){return this._type}set type(e){G(["lowpass","highpass","bandpass","lowshelf","highshelf","notch","allpass","peaking"].indexOf(e)!==-1,`Invalid filter type: ${e}`),this._type=e,this._filters.forEach(s=>s.type=e)}get rolloff(){return this._rolloff}set rolloff(e){const n=en(e)?e:parseInt(e,10),s=[-12,-24,-48,-96];let i=s.indexOf(n);G(i!==-1,`rolloff can only be ${s.join(", ")}`),i+=1,this._rolloff=n,this.input.disconnect(),this._filters.forEach(r=>r.disconnect()),this._filters=new Array(i);for(let r=0;r<i;r++){const o=new hi({context:this.context});o.type=this._type,this.frequency.connect(o.frequency),this.detune.connect(o.detune),this.Q.connect(o.Q),this.gain.connect(o.gain),this._filters[r]=o}this._internalChannels=this._filters,li(this.input,...this._internalChannels,this.output)}getFrequencyResponse(e=128){const n=new hi({context:this.context,frequency:this.frequency.value,gain:this.gain.value,Q:this.Q.value,type:this._type,detune:this.detune.value}),s=new Float32Array(e).map(()=>1);return this._filters.forEach(()=>{n.getFrequencyResponse(e).forEach((r,o)=>s[o]*=r)}),n.dispose(),s}dispose(){return super.dispose(),this._filters.forEach(e=>{e.dispose()}),Li(this,["detune","frequency","gain","Q"]),this.frequency.dispose(),this.Q.dispose(),this.detune.dispose(),this.gain.dispose(),this}}class ho extends Lr{constructor(){const e=V(ho.getDefaults(),arguments);super(e),this.name="MembraneSynth",this.portamento=0,this.pitchDecay=e.pitchDecay,this.octaves=e.octaves,oe(this,["oscillator","envelope"])}static getDefaults(){return xn(vs.getDefaults(),Lr.getDefaults(),{envelope:{attack:.001,attackCurve:"exponential",decay:.4,release:1.4,sustain:.01},octaves:10,oscillator:{type:"sine"},pitchDecay:.05})}setNote(e,n){const s=this.toSeconds(n),i=this.toFrequency(e instanceof Je?e.toFrequency():e),r=i*this.octaves;return this.oscillator.frequency.setValueAtTime(r,s),this.oscillator.frequency.exponentialRampToValueAtTime(i,s+this.toSeconds(this.pitchDecay)),this}dispose(){return super.dispose(),this}}mt([Vp(0)],ho.prototype,"octaves",void 0);mt([qt(0)],ho.prototype,"pitchDecay",void 0);const sl=new Set;function il(t){sl.add(t)}function qp(t,e){const n=`registerProcessor("${t}", ${e})`;sl.add(n)}function o5(){return Array.from(sl).join(`
`)}class a5 extends P{constructor(e){super(e),this.name="ToneAudioWorklet",this.workletOptions={},this.onprocessorerror=ee;const n=URL.createObjectURL(new Blob([o5()],{type:"text/javascript"})),s=this._audioWorkletName();this._dummyGain=this.context.createGain(),this._dummyParam=this._dummyGain.gain,this.context.addAudioWorkletModule(n).then(()=>{this.disposed||(this._worklet=this.context.createAudioWorkletNode(s,this.workletOptions),this._worklet.onprocessorerror=this.onprocessorerror.bind(this),this.onReady(this._worklet))})}dispose(){return super.dispose(),this._dummyGain.disconnect(),this._worklet&&(this._worklet.port.postMessage("dispose"),this._worklet.disconnect()),this}}const c5=`
	/**
	 * The base AudioWorkletProcessor for use in Tone.js. Works with the {@link ToneAudioWorklet}. 
	 */
	class ToneAudioWorkletProcessor extends AudioWorkletProcessor {

		constructor(options) {
			
			super(options);
			/**
			 * If the processor was disposed or not. Keep alive until it's disposed.
			 */
			this.disposed = false;
		   	/** 
			 * The number of samples in the processing block
			 */
			this.blockSize = 128;
			/**
			 * the sample rate
			 */
			this.sampleRate = sampleRate;

			this.port.onmessage = (event) => {
				// when it receives a dispose 
				if (event.data === "dispose") {
					this.disposed = true;
				}
			};
		}
	}
`;il(c5);const l5=`
	/**
	 * Abstract class for a single input/output processor. 
	 * has a 'generate' function which processes one sample at a time
	 */
	class SingleIOProcessor extends ToneAudioWorkletProcessor {

		constructor(options) {
			super(Object.assign(options, {
				numberOfInputs: 1,
				numberOfOutputs: 1
			}));
			/**
			 * Holds the name of the parameter and a single value of that
			 * parameter at the current sample
			 * @type { [name: string]: number }
			 */
			this.params = {}
		}

		/**
		 * Generate an output sample from the input sample and parameters
		 * @abstract
		 * @param input number
		 * @param channel number
		 * @param parameters { [name: string]: number }
		 * @returns number
		 */
		generate(){}

		/**
		 * Update the private params object with the 
		 * values of the parameters at the given index
		 * @param parameters { [name: string]: Float32Array },
		 * @param index number
		 */
		updateParams(parameters, index) {
			for (const paramName in parameters) {
				const param = parameters[paramName];
				if (param.length > 1) {
					this.params[paramName] = parameters[paramName][index];
				} else {
					this.params[paramName] = parameters[paramName][0];
				}
			}
		}

		/**
		 * Process a single frame of the audio
		 * @param inputs Float32Array[][]
		 * @param outputs Float32Array[][]
		 */
		process(inputs, outputs, parameters) {
			const input = inputs[0];
			const output = outputs[0];
			// get the parameter values
			const channelCount = Math.max(input && input.length || 0, output.length);
			for (let sample = 0; sample < this.blockSize; sample++) {
				this.updateParams(parameters, sample);
				for (let channel = 0; channel < channelCount; channel++) {
					const inputSample = input && input.length ? input[channel][sample] : 0;
					output[channel][sample] = this.generate(inputSample, channel, this.params);
				}
			}
			return !this.disposed;
		}
	};
`;il(l5);const u5=`
	/**
	 * A multichannel buffer for use within an AudioWorkletProcessor as a delay line
	 */
	class DelayLine {
		
		constructor(size, channels) {
			this.buffer = [];
			this.writeHead = []
			this.size = size;

			// create the empty channels
			for (let i = 0; i < channels; i++) {
				this.buffer[i] = new Float32Array(this.size);
				this.writeHead[i] = 0;
			}
		}

		/**
		 * Push a value onto the end
		 * @param channel number
		 * @param value number
		 */
		push(channel, value) {
			this.writeHead[channel] += 1;
			if (this.writeHead[channel] > this.size) {
				this.writeHead[channel] = 0;
			}
			this.buffer[channel][this.writeHead[channel]] = value;
		}

		/**
		 * Get the recorded value of the channel given the delay
		 * @param channel number
		 * @param delay number delay samples
		 */
		get(channel, delay) {
			let readHead = this.writeHead[channel] - Math.floor(delay);
			if (readHead < 0) {
				readHead += this.size;
			}
			return this.buffer[channel][readHead];
		}
	}
`;il(u5);const jp="feedback-comb-filter",h5=`
	class FeedbackCombFilterWorklet extends SingleIOProcessor {

		constructor(options) {
			super(options);
			this.delayLine = new DelayLine(this.sampleRate, options.channelCount || 2);
		}

		static get parameterDescriptors() {
			return [{
				name: "delayTime",
				defaultValue: 0.1,
				minValue: 0,
				maxValue: 1,
				automationRate: "k-rate"
			}, {
				name: "feedback",
				defaultValue: 0.5,
				minValue: 0,
				maxValue: 0.9999,
				automationRate: "k-rate"
			}];
		}

		generate(input, channel, parameters) {
			const delayedSample = this.delayLine.get(channel, parameters.delayTime * this.sampleRate);
			this.delayLine.push(channel, input + delayedSample * parameters.feedback);
			return delayedSample;
		}
	}
`;qp(jp,h5);class rl extends a5{constructor(){const e=V(rl.getDefaults(),arguments,["delayTime","resonance"]);super(e),this.name="FeedbackCombFilter",this.input=new X({context:this.context}),this.output=new X({context:this.context}),this.delayTime=new ne({context:this.context,value:e.delayTime,units:"time",minValue:0,maxValue:1,param:this._dummyParam,swappable:!0}),this.resonance=new ne({context:this.context,value:e.resonance,units:"normalRange",param:this._dummyParam,swappable:!0}),oe(this,["resonance","delayTime"])}_audioWorkletName(){return jp}static getDefaults(){return Object.assign(P.getDefaults(),{delayTime:.1,resonance:.5})}onReady(e){li(this.input,e,this.output);const n=e.parameters.get("delayTime");this.delayTime.setParam(n);const s=e.parameters.get("feedback");this.resonance.setParam(s)}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this.delayTime.dispose(),this.resonance.dispose(),this}}class ol extends P{constructor(){const e=V(ol.getDefaults(),arguments,["frequency","type"]);super(e),this.name="OnePoleFilter",this._frequency=e.frequency,this._type=e.type,this.input=new X({context:this.context}),this.output=new X({context:this.context}),this._createFilter()}static getDefaults(){return Object.assign(P.getDefaults(),{frequency:880,type:"lowpass"})}_createFilter(){const e=this._filter,n=this.toFrequency(this._frequency),s=1/(2*Math.PI*n);if(this._type==="lowpass"){const i=1/(s*this.context.sampleRate),r=i-1;this._filter=this.context.createIIRFilter([i,0],[1,r])}else{const i=1/(s*this.context.sampleRate)-1;this._filter=this.context.createIIRFilter([1,-1],[1,i])}this.input.chain(this._filter,this.output),e&&this.context.setTimeout(()=>{this.disposed||(this.input.disconnect(e),e.disconnect())},this.blockTime)}get frequency(){return this._frequency}set frequency(e){this._frequency=e,this._createFilter()}get type(){return this._type}set type(e){this._type=e,this._createFilter()}getFrequencyResponse(e=128){const n=new Float32Array(e);for(let r=0;r<e;r++){const a=Math.pow(r/e,2)*19980+20;n[r]=a}const s=new Float32Array(e),i=new Float32Array(e);return this._filter.getFrequencyResponse(n,s,i),s}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this._filter.disconnect(),this}}class al extends P{constructor(){const e=V(al.getDefaults(),arguments,["delayTime","resonance","dampening"]);super(e),this.name="LowpassCombFilter",this._combFilter=this.output=new rl({context:this.context,delayTime:e.delayTime,resonance:e.resonance}),this.delayTime=this._combFilter.delayTime,this.resonance=this._combFilter.resonance,this._lowpass=this.input=new ol({context:this.context,frequency:e.dampening,type:"lowpass"}),this._lowpass.connect(this._combFilter)}static getDefaults(){return Object.assign(P.getDefaults(),{dampening:3e3,delayTime:.1,resonance:.5})}get dampening(){return this._lowpass.frequency}set dampening(e){this._lowpass.frequency=e}dispose(){return super.dispose(),this._combFilter.dispose(),this._lowpass.dispose(),this}}class cl extends sn{constructor(){const e=V(cl.getDefaults(),arguments);super(e),this.name="PluckSynth",this._noise=new ui({context:this.context,type:"pink"}),this.attackNoise=e.attackNoise,this._lfcf=new al({context:this.context,dampening:e.dampening,resonance:e.resonance}),this.resonance=e.resonance,this.release=e.release,this._noise.connect(this._lfcf),this._lfcf.connect(this.output)}static getDefaults(){return xn(sn.getDefaults(),{attackNoise:1,dampening:4e3,resonance:.7,release:1})}get dampening(){return this._lfcf.dampening}set dampening(e){this._lfcf.dampening=e}triggerAttack(e,n){const s=this.toFrequency(e);n=this.toSeconds(n);const i=1/s;return this._lfcf.delayTime.setValueAtTime(i,n),this._noise.start(n),this._noise.stop(n+i*this.attackNoise),this._lfcf.resonance.cancelScheduledValues(n),this._lfcf.resonance.setValueAtTime(this.resonance,n),this}triggerRelease(e){return this._lfcf.resonance.linearRampTo(0,this.release,e),this}dispose(){return super.dispose(),this._noise.dispose(),this._lfcf.dispose(),this}}class fo extends sn{constructor(){const e=V(fo.getDefaults(),arguments,["urls","onload","baseUrl"],"urls");super(e),this.name="Sampler",this._activeSources=new Map;const n={};Object.keys(e.urls).forEach(s=>{const i=parseInt(s,10);if(G(Gi(s)||en(i)&&isFinite(i),`url key is neither a note or midi pitch: ${s}`),Gi(s)){const r=new Je(this.context,s).toMidi();n[r]=e.urls[s]}else en(i)&&isFinite(i)&&(n[i]=e.urls[i])}),this._buffers=new Qc({urls:n,onload:e.onload,baseUrl:e.baseUrl,onerror:e.onerror}),this.attack=e.attack,this.release=e.release,this.curve=e.curve,this._buffers.loaded&&Promise.resolve().then(e.onload)}static getDefaults(){return Object.assign(sn.getDefaults(),{attack:0,baseUrl:"",curve:"exponential",onload:ee,onerror:ee,release:.1,urls:{}})}_findClosest(e){let s=0;for(;s<96;){if(this._buffers.has(e+s))return-s;if(this._buffers.has(e-s))return s;s++}throw new Error(`No available buffers for note: ${e}`)}triggerAttack(e,n,s=1){return this.log("triggerAttack",e,n,s),Array.isArray(e)||(e=[e]),e.forEach(i=>{const r=Bp(new Je(this.context,i).toFrequency()),o=Math.round(r),a=r-o,c=this._findClosest(o),l=o-c,u=this._buffers.get(l),h=$p(c+a),d=new Oi({url:u,context:this.context,curve:this.curve,fadeIn:this.attack,fadeOut:this.release,playbackRate:h}).connect(this.output);d.start(n,0,u.duration/h,s),lt(this._activeSources.get(o))||this._activeSources.set(o,[]),this._activeSources.get(o).push(d),d.onended=()=>{if(this._activeSources&&this._activeSources.has(o)){const f=this._activeSources.get(o),p=f.indexOf(d);p!==-1&&f.splice(p,1)}}}),this}triggerRelease(e,n){return this.log("triggerRelease",e,n),Array.isArray(e)||(e=[e]),e.forEach(s=>{const i=new Je(this.context,s).toMidi();if(this._activeSources.has(i)&&this._activeSources.get(i).length){const r=this._activeSources.get(i);n=this.toSeconds(n),r.forEach(o=>{o.stop(n)}),this._activeSources.set(i,[])}}),this}releaseAll(e){const n=this.toSeconds(e);return this._activeSources.forEach(s=>{for(;s.length;)s.shift().stop(n)}),this}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",1)),this}triggerAttackRelease(e,n,s,i=1){const r=this.toSeconds(s);return this.triggerAttack(e,r,i),lt(n)?(G(lt(e),"notes must be an array when duration is array"),e.forEach((o,a)=>{const c=n[Math.min(a,n.length-1)];this.triggerRelease(o,r+this.toSeconds(c))})):this.triggerRelease(e,r+this.toSeconds(n)),this}add(e,n,s){if(G(Gi(e)||isFinite(e),`note must be a pitch or midi: ${e}`),Gi(e)){const i=new Je(this.context,e).toMidi();this._buffers.add(i,n,s)}else this._buffers.add(e,n,s);return this}get loaded(){return this._buffers.loaded}dispose(){return super.dispose(),this._buffers.dispose(),this._activeSources.forEach(e=>{e.forEach(n=>n.dispose())}),this._activeSources.clear(),this}}mt([qt(0)],fo.prototype,"attack",void 0);mt([qt(0)],fo.prototype,"release",void 0);class ll extends P{constructor(){const e=V(ll.getDefaults(),arguments,["fade"]);super(e),this.name="CrossFade",this._panner=this.context.createStereoPanner(),this._split=this.context.createChannelSplitter(2),this._g2a=new r5({context:this.context}),this.a=new X({context:this.context,gain:0}),this.b=new X({context:this.context,gain:0}),this.output=new X({context:this.context}),this._internalChannels=[this.a,this.b],this.fade=new ce({context:this.context,units:"normalRange",value:e.fade}),oe(this,"fade"),this.context.getConstant(1).connect(this._panner),this._panner.connect(this._split),this._panner.channelCount=1,this._panner.channelCountMode="explicit",tn(this._split,this.a.gain,0),tn(this._split,this.b.gain,1),this.fade.chain(this._g2a,this._panner.pan),this.a.connect(this.output),this.b.connect(this.output)}static getDefaults(){return Object.assign(P.getDefaults(),{fade:.5})}dispose(){return super.dispose(),this.a.dispose(),this.b.dispose(),this.output.dispose(),this.fade.dispose(),this._g2a.dispose(),this._panner.disconnect(),this._split.disconnect(),this}}class $u extends P{constructor(e){super(e),this.name="Effect",this._dryWet=new ll({context:this.context}),this.wet=this._dryWet.fade,this.effectSend=new X({context:this.context}),this.effectReturn=new X({context:this.context}),this.input=new X({context:this.context}),this.output=this._dryWet,this.input.fan(this._dryWet.a,this.effectSend),this.effectReturn.connect(this._dryWet.b),this.wet.setValueAtTime(e.wet,0),this._internalChannels=[this.effectReturn,this.effectSend],oe(this,"wet")}static getDefaults(){return Object.assign(P.getDefaults(),{wet:1})}connectEffect(e){return this._internalChannels.push(e),this.effectSend.chain(e,this.effectReturn),this}dispose(){return super.dispose(),this._dryWet.dispose(),this.effectSend.dispose(),this.effectReturn.dispose(),this.wet.dispose(),this}}class po extends P{constructor(){const e=V(po.getDefaults(),arguments,["pan"]);super(e),this.name="Panner",this._panner=this.context.createStereoPanner(),this.input=this._panner,this.output=this._panner,this.pan=new ne({context:this.context,param:this._panner.pan,value:e.pan,minValue:-1,maxValue:1}),this._panner.channelCount=e.channelCount,this._panner.channelCountMode="explicit",oe(this,"pan")}static getDefaults(){return Object.assign(P.getDefaults(),{pan:0,channelCount:1})}dispose(){return super.dispose(),this._panner.disconnect(),this.pan.dispose(),this}}const d5="bit-crusher",f5=`
	class BitCrusherWorklet extends SingleIOProcessor {

		static get parameterDescriptors() {
			return [{
				name: "bits",
				defaultValue: 12,
				minValue: 1,
				maxValue: 16,
				automationRate: 'k-rate'
			}];
		}

		generate(input, _channel, parameters) {
			const step = Math.pow(0.5, parameters.bits - 1);
			const val = step * Math.floor(input / step + 0.5);
			return val;
		}
	}
`;qp(d5,f5);class ul extends P{constructor(){const e=V(ul.getDefaults(),arguments,["channels"]);super(e),this.name="Merge",this._merger=this.output=this.input=this.context.createChannelMerger(e.channels)}static getDefaults(){return Object.assign(P.getDefaults(),{channels:2})}dispose(){return super.dispose(),this._merger.disconnect(),this}}class hl extends $u{constructor(){const e=V(hl.getDefaults(),arguments,["decay"]);super(e),this.name="Reverb",this._convolver=this.context.createConvolver(),this.ready=Promise.resolve();const n=this.toSeconds(e.decay);Qe(n,.001),this._decay=n;const s=this.toSeconds(e.preDelay);Qe(s,0),this._preDelay=s,this.generate(),this.connectEffect(this._convolver)}static getDefaults(){return Object.assign($u.getDefaults(),{decay:1.5,preDelay:.01})}get decay(){return this._decay}set decay(e){e=this.toSeconds(e),Qe(e,.001),this._decay=e,this.generate()}get preDelay(){return this._preDelay}set preDelay(e){e=this.toSeconds(e),Qe(e,0),this._preDelay=e,this.generate()}generate(){return be(this,void 0,void 0,function*(){const e=this.ready,n=new no(2,this._decay+this._preDelay,this.context.sampleRate),s=new ui({context:n}),i=new ui({context:n}),r=new ul({context:n});s.connect(r,0,0),i.connect(r,0,1);const o=new X({context:n}).toDestination();r.connect(o),s.start(0),i.start(0),o.gain.setValueAtTime(0,0),o.gain.setValueAtTime(1,this._preDelay),o.gain.exponentialApproachValueAtTime(0,this._preDelay,this.decay);const a=n.render();return this.ready=a.then(ee),yield e,this._convolver.buffer=(yield a).get(),this})}dispose(){return super.dispose(),this._convolver.disconnect(),this}}class we extends P{constructor(){const e=V(we.getDefaults(),arguments,["solo"]);super(e),this.name="Solo",this.input=this.output=new X({context:this.context}),we._allSolos.has(this.context)||we._allSolos.set(this.context,new Set),we._allSolos.get(this.context).add(this),this.solo=e.solo}static getDefaults(){return Object.assign(P.getDefaults(),{solo:!1})}get solo(){return this._isSoloed()}set solo(e){e?this._addSolo():this._removeSolo(),we._allSolos.get(this.context).forEach(n=>n._updateSolo())}get muted(){return this.input.gain.value===0}_addSolo(){we._soloed.has(this.context)||we._soloed.set(this.context,new Set),we._soloed.get(this.context).add(this)}_removeSolo(){we._soloed.has(this.context)&&we._soloed.get(this.context).delete(this)}_isSoloed(){return we._soloed.has(this.context)&&we._soloed.get(this.context).has(this)}_noSolos(){return!we._soloed.has(this.context)||we._soloed.has(this.context)&&we._soloed.get(this.context).size===0}_updateSolo(){this._isSoloed()?this.input.gain.value=1:this._noSolos()?this.input.gain.value=1:this.input.gain.value=0}dispose(){return super.dispose(),we._allSolos.get(this.context).delete(this),this._removeSolo(),this}}we._allSolos=new Map;we._soloed=new Map;class dl extends P{constructor(){const e=V(dl.getDefaults(),arguments,["pan","volume"]);super(e),this.name="PanVol",this._panner=this.input=new po({context:this.context,pan:e.pan,channelCount:e.channelCount}),this.pan=this._panner.pan,this._volume=this.output=new Es({context:this.context,volume:e.volume}),this.volume=this._volume.volume,this._panner.connect(this._volume),this.mute=e.mute,oe(this,["pan","volume"])}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,pan:0,volume:0,channelCount:1})}get mute(){return this._volume.mute}set mute(e){this._volume.mute=e}dispose(){return super.dispose(),this._panner.dispose(),this.pan.dispose(),this._volume.dispose(),this.volume.dispose(),this}}class rs extends P{constructor(){const e=V(rs.getDefaults(),arguments,["volume","pan"]);super(e),this.name="Channel",this._solo=this.input=new we({solo:e.solo,context:this.context}),this._panVol=this.output=new dl({context:this.context,pan:e.pan,volume:e.volume,mute:e.mute,channelCount:e.channelCount}),this.pan=this._panVol.pan,this.volume=this._panVol.volume,this._solo.connect(this._panVol),oe(this,["pan","volume"])}static getDefaults(){return Object.assign(P.getDefaults(),{pan:0,volume:0,mute:!1,solo:!1,channelCount:1})}get solo(){return this._solo.solo}set solo(e){this._solo.solo=e}get muted(){return this._solo.muted||this.mute}get mute(){return this._panVol.mute}set mute(e){this._panVol.mute=e}_getBus(e){return rs.buses.has(e)||rs.buses.set(e,new X({context:this.context})),rs.buses.get(e)}send(e,n=0){const s=this._getBus(e),i=new X({context:this.context,units:"decibels",gain:n});return this.connect(i),i.connect(s),i}receive(e){return this._getBus(e).connect(this),this}dispose(){return super.dispose(),this._panVol.dispose(),this.pan.dispose(),this.volume.dispose(),this._solo.dispose(),this}}rs.buses=new Map;class fl extends P{constructor(){const e=V(fl.getDefaults(),arguments,["lowFrequency","highFrequency"]);super(e),this.name="MultibandSplit",this.input=new X({context:this.context}),this.output=void 0,this.low=new bn({context:this.context,frequency:0,type:"lowpass"}),this._lowMidFilter=new bn({context:this.context,frequency:0,type:"highpass"}),this.mid=new bn({context:this.context,frequency:0,type:"lowpass"}),this.high=new bn({context:this.context,frequency:0,type:"highpass"}),this._internalChannels=[this.low,this.mid,this.high],this.lowFrequency=new ce({context:this.context,units:"frequency",value:e.lowFrequency}),this.highFrequency=new ce({context:this.context,units:"frequency",value:e.highFrequency}),this.Q=new ce({context:this.context,units:"positive",value:e.Q}),this.input.fan(this.low,this.high),this.input.chain(this._lowMidFilter,this.mid),this.lowFrequency.fan(this.low.frequency,this._lowMidFilter.frequency),this.highFrequency.fan(this.mid.frequency,this.high.frequency),this.Q.connect(this.low.Q),this.Q.connect(this._lowMidFilter.Q),this.Q.connect(this.mid.Q),this.Q.connect(this.high.Q),oe(this,["high","mid","low","highFrequency","lowFrequency"])}static getDefaults(){return Object.assign(P.getDefaults(),{Q:1,highFrequency:2500,lowFrequency:400})}dispose(){return super.dispose(),Li(this,["high","mid","low","highFrequency","lowFrequency"]),this.low.dispose(),this._lowMidFilter.dispose(),this.mid.dispose(),this.high.dispose(),this.lowFrequency.dispose(),this.highFrequency.dispose(),this.Q.dispose(),this}}class pl extends P{constructor(){const e=V(pl.getDefaults(),arguments,["low","mid","high"]);super(e),this.name="EQ3",this.output=new X({context:this.context}),this._internalChannels=[],this.input=this._multibandSplit=new fl({context:this.context,highFrequency:e.highFrequency,lowFrequency:e.lowFrequency}),this._lowGain=new X({context:this.context,gain:e.low,units:"decibels"}),this._midGain=new X({context:this.context,gain:e.mid,units:"decibels"}),this._highGain=new X({context:this.context,gain:e.high,units:"decibels"}),this.low=this._lowGain.gain,this.mid=this._midGain.gain,this.high=this._highGain.gain,this.Q=this._multibandSplit.Q,this.lowFrequency=this._multibandSplit.lowFrequency,this.highFrequency=this._multibandSplit.highFrequency,this._multibandSplit.low.chain(this._lowGain,this.output),this._multibandSplit.mid.chain(this._midGain,this.output),this._multibandSplit.high.chain(this._highGain,this.output),oe(this,["low","mid","high","lowFrequency","highFrequency"]),this._internalChannels=[this._multibandSplit]}static getDefaults(){return Object.assign(P.getDefaults(),{high:0,highFrequency:2500,low:0,lowFrequency:400,mid:0})}dispose(){return super.dispose(),Li(this,["low","mid","high","lowFrequency","highFrequency"]),this._multibandSplit.dispose(),this.lowFrequency.dispose(),this.highFrequency.dispose(),this._lowGain.dispose(),this._midGain.dispose(),this._highGain.dispose(),this.low.dispose(),this.mid.dispose(),this.high.dispose(),this.Q.dispose(),this}}function p5(){return qe().now()}function ml(){return qe().immediate()}qe().transport;qe().destination;qe().destination;qe().listener;qe().draw;qe();const Fe={volume:-2,lookAhead:.05,attackNoise:1.2,baseDampening:1e3,resonance:.99,release:.5,bodyFreq:550,bodyGain:6,reverbDecay:1.4,reverbWet:.18,strumSpeed:.035,scaleSpeed:.3,couplingLevel:.7,couplingDecay:.14},Wp=[{dampOffset:100,pan:-.15},{dampOffset:-400,pan:-.05},{dampOffset:0,pan:.05},{dampOffset:400,pan:.15}];let Rs,ar=null,Pa=0;const Bu=[];function Vu(){return W_().then(Ra)}function m5(){const t=new X(1).toDestination(),e=new bn({type:"peaking",frequency:Fe.bodyFreq,Q:2.5,gain:Fe.bodyGain}),n=new pl({low:-5,mid:2,high:-2,lowFrequency:250,highFrequency:3500}),s=new hl({decay:Fe.reverbDecay,wet:Fe.reverbWet}).connect(t);e.chain(n,s);const i=[e,n,s,t];return s.ready.then(()=>({input:e,output:t,nodes:i}),r=>{throw i.forEach(o=>o.dispose()),r})}function g5(){const t=new X(0),e=Wp.map(({dampOffset:n,pan:s})=>{const i=new po(s).connect(t),r=new cl({attackNoise:Fe.attackNoise,dampening:Fe.baseDampening+n,resonance:Fe.resonance,release:Fe.release}).connect(i);return r.volume.value=Fe.volume,r});return{bus:t,strings:e,coupling:null,busyUntil:0}}function v5(t){const e=new X(0).connect(t.bus),n=new hi({type:"bandpass",frequency:440,Q:20}).connect(e),s=t.strings.map(i=>{const r=new X(0).connect(n);return i.connect(r),r});return{output:e,filter:n,sends:s}}function Ra(){return Rs||(qe().lookAhead=Fe.lookAhead,Rs=m5().catch(t=>{throw Rs=null,t})),Rs}function Up(t,e){for(const n of t.strings){const s=n.release;n.release=.01,n.triggerRelease(e),n.release=s}}function cr(){if(Pa++,!ar)return;const{room:t,voice:e}=ar;ar=null;const n=ml();for(const{gain:s}of[t.output,e.bus])s.cancelAndHoldAtTime(n),s.linearRampToValueAtTime(0,n+.01);Up(e,n),e.busyUntil=Math.max(e.busyUntil,n+.02),setTimeout(()=>t.nodes.forEach(s=>s.dispose()),50)}function b5(){const t=ml();let e=Bu.find(n=>n.busyUntil<t);return e||(e=g5(),Bu.push(e)),Up(e,t),e}async function Gp(t,e,n=!1,s=!1){cr();const i=Pa,r=await Ra();if(i!==Pa)return;Rs=null,Ra().catch(u=>console.error("Unable to prepare reverb:",u));const o=s?gv(t):null,a=b5();a.bus.disconnect(),a.bus.connect(r.input),ar={room:r,voice:a},o&&!a.coupling&&(a.coupling=v5(a));const c=p5(),l=ml();if(a.bus.gain.cancelScheduledValues(l),a.bus.gain.setValueAtTime(0,l),a.bus.gain.setValueAtTime(0,c),a.bus.gain.linearRampToValueAtTime(1,c+.01),a.coupling){const{output:u,filter:h,sends:d}=a.coupling;u.gain.cancelScheduledValues(l),u.gain.setValueAtTime(0,l),d.forEach((f,p)=>{f.gain.cancelScheduledValues(l),f.gain.setValueAtTime((o==null?void 0:o.sourceIndex)===p?1:0,l)}),o&&(h.frequency.cancelScheduledValues(l),h.Q.cancelScheduledValues(l),h.frequency.setValueAtTime(o.frequency,c),h.Q.setValueAtTime(Math.PI*o.frequency*Fe.couplingDecay/Math.log(1e3),c),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(Fe.couplingLevel,c+.01))}vv(t,e,n).forEach(u=>{const h=a.strings[u.stringIndex];a.busyUntil=Math.max(a.busyUntil,c+u.time+.1);const d=(Fe.baseDampening+Wp[u.stringIndex].dampOffset)*u.brightness;h.attackNoise=Fe.attackNoise*u.attack,h.dampening!==d&&(h.dampening=d),h.resonance=Math.min(.9999,Math.max(0,Fe.resonance+u.resonance)),h.triggerAttack(440*2**((u.pitch-69)/12),c+.02+u.time)})}function Oo(t){return Gp(t,Fe.scaleSpeed)}function y5(t,e=!1){return Gp(t,Fe.strumSpeed,e,!0)}function w5(t,e=!1){const n=t.matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui), (display-mode: window-controls-overlay)"),s=["localhost","127.0.0.1","[::1]"].includes(t.location.hostname);t.document.documentElement.classList.toggle("local-app",s&&!e);const i=()=>{t.document.documentElement.classList.toggle("pwa",n.matches||t.navigator.standalone===!0)};return n.addEventListener("change",i),i(),n}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const lr=globalThis,gl=lr.ShadowRoot&&(lr.ShadyCSS===void 0||lr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,vl=Symbol(),qu=new WeakMap;let Hp=class{constructor(e,n,s){if(this._$cssResult$=!0,s!==vl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=n}get styleSheet(){let e=this.o;const n=this.t;if(gl&&e===void 0){const s=n!==void 0&&n.length===1;s&&(e=qu.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&qu.set(n,e))}return e}toString(){return this.cssText}};const _5=t=>new Hp(typeof t=="string"?t:t+"",void 0,vl),gt=(t,...e)=>{const n=t.length===1?t[0]:e.reduce((s,i,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new Hp(n,t,vl)},C5=(t,e)=>{if(gl)t.adoptedStyleSheets=e.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(const n of e){const s=document.createElement("style"),i=lr.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=n.cssText,t.appendChild(s)}},ju=gl?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let n="";for(const s of e.cssRules)n+=s.cssText;return _5(n)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:x5,defineProperty:S5,getOwnPropertyDescriptor:A5,getOwnPropertyNames:T5,getOwnPropertySymbols:k5,getPrototypeOf:E5}=Object,Kt=globalThis,Wu=Kt.trustedTypes,M5=Wu?Wu.emptyScript:"",Do=Kt.reactiveElementPolyfillSupport,Ys=(t,e)=>t,Or={toAttribute(t,e){switch(e){case Boolean:t=t?M5:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let n=t;switch(e){case Boolean:n=t!==null;break;case Number:n=t===null?null:Number(t);break;case Object:case Array:try{n=JSON.parse(t)}catch{n=null}}return n}},bl=(t,e)=>!x5(t,e),Uu={attribute:!0,type:String,converter:Or,reflect:!1,useDefault:!1,hasChanged:bl};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Kt.litPropertyMetadata??(Kt.litPropertyMetadata=new WeakMap);let ts=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,n=Uu){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(e,n),!n.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(e,s,n);i!==void 0&&S5(this.prototype,e,i)}}static getPropertyDescriptor(e,n,s){const{get:i,set:r}=A5(this.prototype,e)??{get(){return this[n]},set(o){this[n]=o}};return{get:i,set(o){const a=i==null?void 0:i.call(this);r==null||r.call(this,o),this.requestUpdate(e,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Uu}static _$Ei(){if(this.hasOwnProperty(Ys("elementProperties")))return;const e=E5(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ys("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ys("properties"))){const n=this.properties,s=[...T5(n),...k5(n)];for(const i of s)this.createProperty(i,n[i])}const e=this[Symbol.metadata];if(e!==null){const n=litPropertyMetadata.get(e);if(n!==void 0)for(const[s,i]of n)this.elementProperties.set(s,i)}this._$Eh=new Map;for(const[n,s]of this.elementProperties){const i=this._$Eu(n,s);i!==void 0&&this._$Eh.set(i,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const n=[];if(Array.isArray(e)){const s=new Set(e.flat(1/0).reverse());for(const i of s)n.unshift(ju(i))}else e!==void 0&&n.push(ju(e));return n}static _$Eu(e,n){const s=n.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(n=>n(this))}addController(e){var n;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((n=e.hostConnected)==null||n.call(e))}removeController(e){var n;(n=this._$EO)==null||n.delete(e)}_$E_(){const e=new Map,n=this.constructor.elementProperties;for(const s of n.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return C5(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(n=>{var s;return(s=n.hostConnected)==null?void 0:s.call(n)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(n=>{var s;return(s=n.hostDisconnected)==null?void 0:s.call(n)})}attributeChangedCallback(e,n,s){this._$AK(e,s)}_$ET(e,n){var r;const s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){const o=(((r=s.converter)==null?void 0:r.toAttribute)!==void 0?s.converter:Or).toAttribute(n,s.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,n){var r,o;const s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const a=s.getPropertyOptions(i),c=typeof a.converter=="function"?{fromAttribute:a.converter}:((r=a.converter)==null?void 0:r.fromAttribute)!==void 0?a.converter:Or;this._$Em=i;const l=c.fromAttribute(n,a.type);this[i]=l??((o=this._$Ej)==null?void 0:o.get(i))??l,this._$Em=null}}requestUpdate(e,n,s,i=!1,r){var o;if(e!==void 0){const a=this.constructor;if(i===!1&&(r=this[e]),s??(s=a.getPropertyOptions(e)),!((s.hasChanged??bl)(r,n)||s.useDefault&&s.reflect&&r===((o=this._$Ej)==null?void 0:o.get(e))&&!this.hasAttribute(a._$Eu(e,s))))return;this.C(e,n,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,n,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,o??n??this[e]),r!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(n=void 0),this._$AL.set(e,n)),i===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var s;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,o]of i){const{wrapped:a}=o,c=this[r];a!==!0||this._$AL.has(r)||c===void 0||this.C(r,void 0,o,c)}}let e=!1;const n=this._$AL;try{e=this.shouldUpdate(n),e?(this.willUpdate(n),(s=this._$EO)==null||s.forEach(i=>{var r;return(r=i.hostUpdate)==null?void 0:r.call(i)}),this.update(n)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(n)}willUpdate(e){}_$AE(e){var n;(n=this._$EO)==null||n.forEach(s=>{var i;return(i=s.hostUpdated)==null?void 0:i.call(s)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(n=>this._$ET(n,this[n]))),this._$EM()}updated(e){}firstUpdated(e){}};ts.elementStyles=[],ts.shadowRootOptions={mode:"open"},ts[Ys("elementProperties")]=new Map,ts[Ys("finalized")]=new Map,Do==null||Do({ReactiveElement:ts}),(Kt.reactiveElementVersions??(Kt.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Xs=globalThis,Gu=t=>t,Dr=Xs.trustedTypes,Hu=Dr?Dr.createPolicy("lit-html",{createHTML:t=>t}):void 0,Yp="$lit$",Yt=`lit$${Math.random().toFixed(9).slice(2)}$`,Xp="?"+Yt,F5=`<${Xp}>`,$n=document,di=()=>$n.createComment(""),fi=t=>t===null||typeof t!="object"&&typeof t!="function",yl=Array.isArray,I5=t=>yl(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",No=`[ 	
\f\r]`,Ds=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Yu=/-->/g,Xu=/>/g,dn=RegExp(`>|${No}(?:([^\\s"'>=/]+)(${No}*=${No}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ku=/'/g,Zu=/"/g,Kp=/^(?:script|style|textarea|title)$/i,L5=t=>(e,...n)=>({_$litType$:t,strings:e,values:n}),Ct=L5(1),Bn=Symbol.for("lit-noChange"),Te=Symbol.for("lit-nothing"),Qu=new WeakMap,yn=$n.createTreeWalker($n,129);function Zp(t,e){if(!yl(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Hu!==void 0?Hu.createHTML(e):e}const O5=(t,e)=>{const n=t.length-1,s=[];let i,r=e===2?"<svg>":e===3?"<math>":"",o=Ds;for(let a=0;a<n;a++){const c=t[a];let l,u,h=-1,d=0;for(;d<c.length&&(o.lastIndex=d,u=o.exec(c),u!==null);)d=o.lastIndex,o===Ds?u[1]==="!--"?o=Yu:u[1]!==void 0?o=Xu:u[2]!==void 0?(Kp.test(u[2])&&(i=RegExp("</"+u[2],"g")),o=dn):u[3]!==void 0&&(o=dn):o===dn?u[0]===">"?(o=i??Ds,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,l=u[1],o=u[3]===void 0?dn:u[3]==='"'?Zu:Ku):o===Zu||o===Ku?o=dn:o===Yu||o===Xu?o=Ds:(o=dn,i=void 0);const f=o===dn&&t[a+1].startsWith("/>")?" ":"";r+=o===Ds?c+F5:h>=0?(s.push(l),c.slice(0,h)+Yp+c.slice(h)+Yt+f):c+Yt+(h===-2?a:f)}return[Zp(t,r+(t[n]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]};class pi{constructor({strings:e,_$litType$:n},s){let i;this.parts=[];let r=0,o=0;const a=e.length-1,c=this.parts,[l,u]=O5(e,n);if(this.el=pi.createElement(l,s),yn.currentNode=this.el.content,n===2||n===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=yn.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(const h of i.getAttributeNames())if(h.endsWith(Yp)){const d=u[o++],f=i.getAttribute(h).split(Yt),p=/([.?@])?(.*)/.exec(d);c.push({type:1,index:r,name:p[2],strings:f,ctor:p[1]==="."?N5:p[1]==="?"?z5:p[1]==="@"?P5:mo}),i.removeAttribute(h)}else h.startsWith(Yt)&&(c.push({type:6,index:r}),i.removeAttribute(h));if(Kp.test(i.tagName)){const h=i.textContent.split(Yt),d=h.length-1;if(d>0){i.textContent=Dr?Dr.emptyScript:"";for(let f=0;f<d;f++)i.append(h[f],di()),yn.nextNode(),c.push({type:2,index:++r});i.append(h[d],di())}}}else if(i.nodeType===8)if(i.data===Xp)c.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(Yt,h+1))!==-1;)c.push({type:7,index:r}),h+=Yt.length-1}r++}}static createElement(e,n){const s=$n.createElement("template");return s.innerHTML=e,s}}function bs(t,e,n=t,s){var o,a;if(e===Bn)return e;let i=s!==void 0?(o=n._$Co)==null?void 0:o[s]:n._$Cl;const r=fi(e)?void 0:e._$litDirective$;return(i==null?void 0:i.constructor)!==r&&((a=i==null?void 0:i._$AO)==null||a.call(i,!1),r===void 0?i=void 0:(i=new r(t),i._$AT(t,n,s)),s!==void 0?(n._$Co??(n._$Co=[]))[s]=i:n._$Cl=i),i!==void 0&&(e=bs(t,i._$AS(t,e.values),i,s)),e}class D5{constructor(e,n){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:n},parts:s}=this._$AD,i=((e==null?void 0:e.creationScope)??$n).importNode(n,!0);yn.currentNode=i;let r=yn.nextNode(),o=0,a=0,c=s[0];for(;c!==void 0;){if(o===c.index){let l;c.type===2?l=new Ni(r,r.nextSibling,this,e):c.type===1?l=new c.ctor(r,c.name,c.strings,this,e):c.type===6&&(l=new R5(r,this,e)),this._$AV.push(l),c=s[++a]}o!==(c==null?void 0:c.index)&&(r=yn.nextNode(),o++)}return yn.currentNode=$n,i}p(e){let n=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,n),n+=s.strings.length-2):s._$AI(e[n])),n++}}class Ni{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,n,s,i){this.type=2,this._$AH=Te,this._$AN=void 0,this._$AA=e,this._$AB=n,this._$AM=s,this.options=i,this._$Cv=(i==null?void 0:i.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const n=this._$AM;return n!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=n.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,n=this){e=bs(this,e,n),fi(e)?e===Te||e==null||e===""?(this._$AH!==Te&&this._$AR(),this._$AH=Te):e!==this._$AH&&e!==Bn&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):I5(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Te&&fi(this._$AH)?this._$AA.nextSibling.data=e:this.T($n.createTextNode(e)),this._$AH=e}$(e){var r;const{values:n,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=pi.createElement(Zp(s.h,s.h[0]),this.options)),s);if(((r=this._$AH)==null?void 0:r._$AD)===i)this._$AH.p(n);else{const o=new D5(i,this),a=o.u(this.options);o.p(n),this.T(a),this._$AH=o}}_$AC(e){let n=Qu.get(e.strings);return n===void 0&&Qu.set(e.strings,n=new pi(e)),n}k(e){yl(this._$AH)||(this._$AH=[],this._$AR());const n=this._$AH;let s,i=0;for(const r of e)i===n.length?n.push(s=new Ni(this.O(di()),this.O(di()),this,this.options)):s=n[i],s._$AI(r),i++;i<n.length&&(this._$AR(s&&s._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,n){var s;for((s=this._$AP)==null?void 0:s.call(this,!1,!0,n);e!==this._$AB;){const i=Gu(e).nextSibling;Gu(e).remove(),e=i}}setConnected(e){var n;this._$AM===void 0&&(this._$Cv=e,(n=this._$AP)==null||n.call(this,e))}}class mo{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,n,s,i,r){this.type=1,this._$AH=Te,this._$AN=void 0,this.element=e,this.name=n,this._$AM=i,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=Te}_$AI(e,n=this,s,i){const r=this.strings;let o=!1;if(r===void 0)e=bs(this,e,n,0),o=!fi(e)||e!==this._$AH&&e!==Bn,o&&(this._$AH=e);else{const a=e;let c,l;for(e=r[0],c=0;c<r.length-1;c++)l=bs(this,a[s+c],n,c),l===Bn&&(l=this._$AH[c]),o||(o=!fi(l)||l!==this._$AH[c]),l===Te?e=Te:e!==Te&&(e+=(l??"")+r[c+1]),this._$AH[c]=l}o&&!i&&this.j(e)}j(e){e===Te?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class N5 extends mo{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Te?void 0:e}}class z5 extends mo{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Te)}}class P5 extends mo{constructor(e,n,s,i,r){super(e,n,s,i,r),this.type=5}_$AI(e,n=this){if((e=bs(this,e,n,0)??Te)===Bn)return;const s=this._$AH,i=e===Te&&s!==Te||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,r=e!==Te&&(s===Te||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var n;typeof this._$AH=="function"?this._$AH.call(((n=this.options)==null?void 0:n.host)??this.element,e):this._$AH.handleEvent(e)}}class R5{constructor(e,n,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=n,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){bs(this,e)}}const zo=Xs.litHtmlPolyfillSupport;zo==null||zo(pi,Ni),(Xs.litHtmlVersions??(Xs.litHtmlVersions=[])).push("3.3.3");const $5=(t,e,n)=>{const s=(n==null?void 0:n.renderBefore)??e;let i=s._$litPart$;if(i===void 0){const r=(n==null?void 0:n.renderBefore)??null;s._$litPart$=i=new Ni(e.insertBefore(di(),r),r,void 0,n??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Sn=globalThis;let Ks=class extends ts{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var n;const e=super.createRenderRoot();return(n=this.renderOptions).renderBefore??(n.renderBefore=e.firstChild),e}update(e){const n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=$5(n,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return Bn}};var ch;Ks._$litElement$=!0,Ks.finalized=!0,(ch=Sn.litElementHydrateSupport)==null||ch.call(Sn,{LitElement:Ks});const Po=Sn.litElementPolyfillSupport;Po==null||Po({LitElement:Ks});(Sn.litElementVersions??(Sn.litElementVersions=[])).push("4.2.2");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp=gt`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B5=gt`
  :host {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.375em 0.625em;
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    font-size: max(var(--wa-font-size-3xs), 0.75em);
    font-weight: var(--wa-font-weight-semibold);
    line-height: 1;
    vertical-align: middle;
    white-space: nowrap;
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
    border-radius: var(--wa-border-radius-s);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;

    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) {
    --pulse-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));

    color: var(--wa-color-on-quiet, var(--wa-color-brand-on-quiet));
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance='filled']) {
    --pulse-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    --pulse-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));
  }

  :host([appearance='accent']) {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
  }

  /* Pill modifier */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }

  /* Pulse attention */
  :host([attention='pulse']) {
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  /* Bounce attention */
  :host([attention='bounce']) {
    animation: bounce 1s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
  }

  @keyframes bounce {
    0%,
    20%,
    50%,
    80%,
    100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-5px);
    }
    60% {
      transform: translateY(-2px);
    }
  }

  /* Prevents vertical space when icons with vertical-align are slotted in - https://github.com/shoelace-style/webawesome/issues/2280 */
  [part='start'],
  [part='end'] {
    line-height: 0;
  }

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.375em;
  }

  slot[name='end']::slotted(*) {
    margin-inline-start: 0.375em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V5=Object.defineProperty,q5=Object.getOwnPropertyDescriptor,Jp=t=>{throw TypeError(t)},k=(t,e,n,s)=>{for(var i=s>1?void 0:s?q5(e,n):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(i=(s?o(e,n,i):o(i))||i);return s&&i&&V5(e,n,i),i},em=(t,e,n)=>e.has(t)||Jp("Cannot "+n),j5=(t,e,n)=>(em(t,e,"read from private field"),e.get(t)),W5=(t,e,n)=>e.has(t)?Jp("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,n),U5=(t,e,n,s)=>(em(t,e,"write to private field"),e.set(t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Hn=t=>(e,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const G5={attribute:!0,type:String,converter:Or,reflect:!1,hasChanged:bl},H5=(t=G5,e,n)=>{const{kind:s,metadata:i}=n;let r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),s==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(n.name,t),s==="accessor"){const{name:o}=n;return{set(a){const c=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,c,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(s==="setter"){const{name:o}=n;return function(a){const c=this[o];e.call(this,a),this.requestUpdate(o,c,t,!0,a)}}throw Error("Unsupported decorator location: "+s)};function I(t){return(e,n)=>typeof n=="object"?H5(t,e,n):((s,i,r)=>{const o=i.hasOwnProperty(r);return i.constructor.createProperty(r,s),o?Object.getOwnPropertyDescriptor(i,r):void 0})(t,e,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Fs(t){return I({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Y5=(t,e,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function go(t,e){return(n,s,i)=>{const r=o=>{var a;return((a=o.renderRoot)==null?void 0:a.querySelector(t))??null};return Y5(n,s,{get(){return r(this)}})}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var X5=gt`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,K5=/;\s+$/;function Z5(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Ju(t){const{property:e,value:n,element:s}=t;if(n){let i=s.getAttribute("style")||"";i&&(i.match(K5)||(i+=";"),i+=" ");const r=`${e}: ${n}`;return i.includes(r)?void 0:`${i}${r};`}return null}var ur,cn=class extends Ks{constructor(){super(),W5(this,ur,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,n)=>{var s;if((s=this.internals)!=null&&s.states)try{n?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{var n;if(!((n=this.internals)!=null&&n.states))return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,n]of t.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${n.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[X5,...t]}connectedCallback(){var t;super.connectedCallback(),this.didSSR||(t=this.shadowRoot)==null||t.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{var e;(e=this.shadowRoot)==null||e.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,n){j5(this,ur)||(this.constructor.elementProperties.forEach((s,i)=>{s.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),U5(this,ur,!0)),super.attributeChangedCallback(t,e,n)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,n)=>{t.has(n)&&this[n]==null&&(this[n]=e)})}firstUpdated(t){var e;super.firstUpdated(t),this.didSSR&&((e=this.shadowRoot)==null||e.querySelectorAll("slot").forEach(n=>{n.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))}))}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=e,this.dispatchEvent(n)}throw e}}setStyle(t,e){if(!this.style){const n=Ju({property:Z5(t),value:e,element:this});n&&this.setAttribute("style",n);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const n=Ju({property:t,value:e,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};ur=new WeakMap;k([I()],cn.prototype,"dir",2);k([I()],cn.prototype,"lang",2);k([I({type:Boolean,reflect:!0,attribute:"did-ssr"})],cn.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vn=class extends cn{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return Ct`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};Vn.css=[Qp,B5];k([I({reflect:!0})],Vn.prototype,"variant",2);k([I({reflect:!0})],Vn.prototype,"appearance",2);k([I({type:Boolean,reflect:!0})],Vn.prototype,"pill",2);k([I({reflect:!0})],Vn.prototype,"attention",2);Vn=k([Hn("wa-badge")],Vn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Q5=()=>({checkValidity(t){const e=t.input,n={message:"",isValid:!0,invalidKeys:[]};if(!e)return n;let s=!0;if("checkValidity"in e&&(s=e.checkValidity()),s)return n;if(n.isValid=!1,"validationMessage"in e&&(n.message=e.validationMessage),!("validity"in e))return n.invalidKeys.push("customError"),n;for(const i in e.validity){if(i==="valid")continue;const r=i;e.validity[r]&&n.invalidKeys.push(r)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tm=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var J5=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),it=class extends cn{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new tm))},this.handleInteraction=t=>{var n;const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===((n=this.assumeInteractionOn)==null?void 0:n.length)&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[J5()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const n of e.observedAttributes)t.add(n);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{var e;(e=this.addEventListener)==null||e.call(this,t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const n of t)e.append(this.name,n);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],n=t[1];let s=t[2];s||(s=this.validationTarget),this.internals.setValidity(e,n,s||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&n),this.customStates.set("user-valid",e&&n)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,n]=t;this.internals.setFormValue(e,n)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!(t!=null&&t.length))return;const e={customError:!!this.customError},n=this.validationTarget||this.input||void 0;let s="";for(const i of t){const{isValid:r,message:o,invalidKeys:a}=i.checkValidity(this);r||(s||(s=o),(a==null?void 0:a.length)>=0&&a.forEach(c=>e[c]=!0))}s||(s=this.validationMessage),this.setValidity(e,s,n)}};it.formAssociated=!0;k([I({reflect:!0})],it.prototype,"name",2);k([I({type:Boolean})],it.prototype,"disabled",2);k([I({state:!0,attribute:!1})],it.prototype,"valueHasChanged",2);k([I({state:!0,attribute:!1})],it.prototype,"hasInteracted",2);k([I({attribute:"custom-error",reflect:!0})],it.prototype,"customError",2);k([I({attribute:!1,state:!0,type:Object})],it.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eh={small:"s",medium:"m",large:"l"},th=new Set;function wl(t,e){e in eh&&!th.has(`${t}:${e}`)&&(th.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${eh[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _l=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=n=>{const s=n.target;(this.slotNames.includes("[default]")&&!s.name||s.name&&this.slotNames.includes(s.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){var e,n;return((n=(e=this.host).querySelector)==null?void 0:n.call(e,`:scope > [slot="${t}"]`))!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cl=gt`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var e8=gt`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function jt(t,e){const n={waitUntilFirstUpdate:!1,...e};return(s,i)=>{const{update:r}=s,o=Array.isArray(t)?t:[t];s.update=function(a){o.forEach(c=>{const l=c;if(a.has(l)){const u=a.get(l),h=this[l];u!==h&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[i](u,h)}}),r.call(this,a)}}}const $a=new Set,os=new Map;let Ft,xl="ltr",Sl="en";const nm=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(nm){const t=new MutationObserver(im);xl=document.documentElement.dir||"ltr",Sl=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function sm(...t){t.map(e=>{const n=e.$code.toLowerCase();os.has(n)?os.set(n,Object.assign(Object.assign({},os.get(n)),e)):os.set(n,e),Ft||(Ft=e)}),im()}function im(){nm&&(xl=document.documentElement.dir||"ltr",Sl=document.documentElement.lang||navigator.language),[...$a.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let t8=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){$a.add(this.host)}hostDisconnected(){$a.delete(this.host)}dir(){return`${this.host.dir||xl}`.toLowerCase()}lang(){const e=`${this.host.lang||Sl}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Ft?Ft.$code.toLowerCase():"en"}}getTranslationData(e){var n,s;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const r=i.language.toLowerCase(),o=(s=(n=i.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&s!==void 0?s:"",a=os.get(`${r}-${o}`),c=os.get(r);return{locale:i,language:r,region:o,primary:a,secondary:c}}exists(e,n){var s;const{primary:i,secondary:r}=this.getTranslationData((s=n.lang)!==null&&s!==void 0?s:this.lang());return n=Object.assign({includeFallback:!1},n),!!(i&&i[e]||r&&r[e]||n.includeFallback&&Ft&&Ft[e])}term(e,...n){const{primary:s,secondary:i}=this.getTranslationData(this.lang());let r;if(s&&s[e])r=s[e];else if(i&&i[e])r=i[e];else if(Ft&&Ft[e])r=Ft[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...n):r}date(e,n){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),n).format(e)}number(e,n){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),n).format(e)}relativeTime(e,n,s){return new Intl.RelativeTimeFormat(this.lang(),s).format(e,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rm={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,n)=>`${t} moved to position ${e} of ${n}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,n)=>`${t}, ${e} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,n)=>`${t}–${e} of ${n}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};sm(rm);var n8=rm;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Al=class extends t8{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};sm(n8);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s8={ATTRIBUTE:1},i8=t=>(...e)=>({_$litDirective$:t,values:e});let r8=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,n,s){this._$Ct=e,this._$AM=n,this._$Ci=s}_$AS(e,n){return this.update(e,n)}update(e,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Zs=i8(class extends r8{constructor(t){var e;if(super(t),t.type!==s8.ATTRIBUTE||t.name!=="class"||((e=t.strings)==null?void 0:e.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){var s,i;if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!((s=this.nt)!=null&&s.has(r))&&this.st.add(r);return this.render(e)}const n=t.element.classList;for(const r of this.st)r in e||(n.remove(r),this.st.delete(r));for(const r in e){const o=!!e[r];o===this.st.has(r)||(i=this.nt)!=null&&i.has(r)||(o?(n.add(r),this.st.add(r)):(n.remove(r),this.st.delete(r)))}return Bn}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ze=t=>t??Te;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const om=Symbol.for(""),o8=t=>{if((t==null?void 0:t.r)===om)return t==null?void 0:t._$litStatic$},nh=(t,...e)=>({_$litStatic$:e.reduce((n,s,i)=>n+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(s)+t[i+1],t[0]),r:om}),sh=new Map,a8=t=>(e,...n)=>{const s=n.length;let i,r;const o=[],a=[];let c,l=0,u=!1;for(;l<s;){for(c=e[l];l<s&&(r=n[l],(i=o8(r))!==void 0);)c+=i+e[++l],u=!0;l!==s&&a.push(r),o.push(c),l++}if(l===s&&o.push(e[s]),u){const h=o.join("$$lit$$");(e=sh.get(h))===void 0&&(o.raw=o,sh.set(h,e=o)),n=a}return t(e,...n)},Ro=a8(Ct);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var K=class extends it{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new _l(this,"[default]","start","end"),this.localize=new Al(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Q5()]}handleSizeChange(){wl(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1;const s=()=>{var o;if(n||(n=!0,window.removeEventListener("click",i),t.defaultPrevented))return;const r=this.constructLightDOMButton();(o=this.parentElement)==null||o.append(r),r.click(),r.remove()},i=r=>{r===t&&s()};window.addEventListener("click",i),setTimeout(s)}handleInvalid(){this.dispatchEvent(new tm)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,n=!1,s=!1,i=!1;[...t].forEach(r=>{var o;if(r.nodeType===Node.ELEMENT_NODE){const a=r;a.localName==="wa-icon"?(n=!0,e||(e=a.label!==void 0)):i=!0}else r.nodeType===Node.TEXT_NODE&&(((o=r.textContent)==null?void 0:o.trim())||"").length>0&&(s=!0)}),this.isIconButton=n&&!s&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?nh`a`:nh`button`;return Ro`
      <${e}
        part="base button"
        class=${Zs({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Ze(t?void 0:this.disabled)}
        type=${Ze(t?void 0:this.type)}
        title=${this.title}
        name=${Ze(t?void 0:this.name)}
        value=${Ze(t?void 0:this.value)}
        href=${Ze(t?this.href:void 0)}
        target=${Ze(t?this.target:void 0)}
        download=${Ze(t?this.download:void 0)}
        rel=${Ze(t&&this.rel?this.rel:void 0)}
        role=${Ze(t?void 0:"button")}
        aria-disabled=${Ze(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Ro`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Ro`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};K.shadowRootOptions={...it.shadowRootOptions,delegatesFocus:!0};K.css=[e8,Qp,Cl];k([go(".button")],K.prototype,"button",2);k([go("slot:not([name])")],K.prototype,"labelSlot",2);k([Fs()],K.prototype,"invalid",2);k([Fs()],K.prototype,"isIconButton",2);k([I()],K.prototype,"title",2);k([I({reflect:!0})],K.prototype,"variant",2);k([I({reflect:!0})],K.prototype,"appearance",2);k([I({reflect:!0})],K.prototype,"size",2);k([jt("size")],K.prototype,"handleSizeChange",1);k([I({attribute:"with-caret",type:Boolean,reflect:!0})],K.prototype,"withCaret",2);k([I({attribute:"with-start",type:Boolean})],K.prototype,"withStart",2);k([I({attribute:"with-end",type:Boolean})],K.prototype,"withEnd",2);k([I({type:Boolean})],K.prototype,"disabled",2);k([I({type:Boolean,reflect:!0})],K.prototype,"loading",2);k([I({type:Boolean,reflect:!0})],K.prototype,"pill",2);k([I()],K.prototype,"type",2);k([I({reflect:!0})],K.prototype,"name",2);k([I({reflect:!0})],K.prototype,"value",2);k([I({reflect:!0})],K.prototype,"href",2);k([I()],K.prototype,"target",2);k([I()],K.prototype,"rel",2);k([I()],K.prototype,"download",2);k([I({attribute:"formaction"})],K.prototype,"formAction",2);k([I({attribute:"formenctype"})],K.prototype,"formEnctype",2);k([I({attribute:"formmethod"})],K.prototype,"formMethod",2);k([I({attribute:"formnovalidate",type:Boolean})],K.prototype,"formNoValidate",2);k([I({attribute:"formtarget"})],K.prototype,"formTarget",2);k([jt("disabled",{waitUntilFirstUpdate:!0})],K.prototype,"handleDisabledChange",1);k([jt("href")],K.prototype,"handleHrefChange",1);k([jt("loading",{waitUntilFirstUpdate:!0})],K.prototype,"handleLoadingChange",1);K=k([Hn("wa-button")],K);var lh;(lh=K.disableWarning)==null||lh.call(K,"change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var c8=gt`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ba=class extends cn{constructor(){super(...arguments),this.localize=new Al(this)}render(){return Ct`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};Ba.css=c8;Ba=k([Hn("wa-spinner")],Ba);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var l8=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var u8=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var h8=gt`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $o="",Bo="";function Nr(){var t;return $o||($o=((t=document.querySelector("[data-fa-family]"))==null?void 0:t.getAttribute("data-fa-family"))||"classic"),$o}function am(){var t;return Bo||(Bo=((t=document.querySelector("[data-fa-variant]"))==null?void 0:t.getAttribute("data-fa-variant"))||"solid"),Bo}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var d8="",Va="";function f8(){return d8.replace(/\/$/,"")}function p8(t){Va=t}function m8(){if(!Va){const t=document.querySelector("[data-fa-kit-code]");t&&p8(t.getAttribute("data-fa-kit-code")||"")}return Va}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ih="7.3.0";function cm(t,e,n){let s="solid";return e==="chisel"&&(s="chisel-regular"),e==="etch"&&(s="etch-solid"),e==="graphite"&&(s="graphite-thin"),e==="jelly"&&(s="jelly-regular",n==="duo-regular"&&(s="jelly-duo-regular"),n==="fill-regular"&&(s="jelly-fill-regular")),e==="jelly-duo"&&(s="jelly-duo-regular"),e==="jelly-fill"&&(s="jelly-fill-regular"),e==="notdog"&&(n==="solid"&&(s="notdog-solid"),n==="duo-solid"&&(s="notdog-duo-solid")),e==="notdog-duo"&&(s="notdog-duo-solid"),e==="slab"&&((n==="solid"||n==="regular")&&(s="slab-regular"),n==="press-regular"&&(s="slab-press-regular")),e==="slab-press"&&(s="slab-press-regular"),e==="slab-duo"&&(s="slab-duo-regular"),e==="slab-press-duo"&&(s="slab-press-duo-regular"),e==="thumbprint"&&(s="thumbprint-light"),e==="utility"&&(s="utility-semibold"),e==="utility-duo"&&(s="utility-duo-semibold"),e==="utility-fill"&&(s="utility-fill-semibold"),e==="whiteboard"&&(s="whiteboard-semibold"),e==="mosaic"&&(s="mosaic-solid"),e==="pixel"&&(s="pixel-regular"),e==="vellum"&&(s="vellum-solid"),e==="classic"&&(n==="thin"&&(s="thin"),n==="light"&&(s="light"),n==="regular"&&(s="regular"),n==="solid"&&(s="solid")),e==="duotone"&&(n==="thin"&&(s="duotone-thin"),n==="light"&&(s="duotone-light"),n==="regular"&&(s="duotone-regular"),n==="solid"&&(s="duotone")),e==="sharp"&&(n==="thin"&&(s="sharp-thin"),n==="light"&&(s="sharp-light"),n==="regular"&&(s="sharp-regular"),n==="solid"&&(s="sharp-solid")),e==="sharp-duotone"&&(n==="thin"&&(s="sharp-duotone-thin"),n==="light"&&(s="sharp-duotone-light"),n==="regular"&&(s="sharp-duotone-regular"),n==="solid"&&(s="sharp-duotone-solid")),e==="brands"&&(s="brands"),s}function g8(t,e,n){const s=cm(t,e,n),i=f8();if(i)return`${i}/${s}/${t}.svg`;const r=m8();return r.length>0?`https://ka-p.fontawesome.com/releases/v${ih}/svgs/${s}/${t}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${ih}/svgs/${s}/${t}.svg`}var v8={name:"default",resolver:(t,e,n)=>g8(t,e||Nr(),n||am()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const n=e.family||Nr(),{variant:s}=e;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&s==="duo-solid"||n==="jelly-duo"||n==="jelly"&&s==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){const i=[...t.querySelectorAll("path")],r=i.find(a=>!a.hasAttribute("opacity")),o=i.find(a=>a.hasAttribute("opacity"));if(!r||!o)return;if(r.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&r&&o){const a=o.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},b8=v8;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var y8={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function w8(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Yi={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},rh=new Map,_8={name:"system",resolver:(t,e="classic",n="solid")=>{const s=a=>{var l;const c=((l=a==null?void 0:a[n])==null?void 0:l[t])??(Yi[n]??Yi.solid)[t]??Yi.regular[t]??Yi.regular["circle-question"];return c?w8(c):""},i=cm(t,Nr(),am()),r=y8[i];if(!r)return s();let o=rh.get(i);return o||(o=r().then(a=>a.default,()=>{}),rh.set(i,o)),o.then(s)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},C8=_8;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var x8=[b8,C8],lm=new Set;function S8(t){lm.add(t)}function A8(t){lm.delete(t)}function Vo(t){return x8.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T8=(t,e)=>(t==null?void 0:t._$litType$)!==void 0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ns=Symbol(),Xi=Symbol(),qo,jo=new Map,Me=class extends cn{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{var s;let n;if(e!=null&&e.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=Ct`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(n=await fetch(t,{mode:"cors"}),!n.ok)return n.status===410?Ns:Xi}catch{return Xi}try{const i=document.createElement("div");i.innerHTML=await n.text();const r=i.firstElementChild;if(((s=r==null?void 0:r.tagName)==null?void 0:s.toLowerCase())!=="svg")return Ns;qo||(qo=new DOMParser);const a=qo.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):Ns}catch{return Ns}}}connectedCallback(){super.connectedCallback(),S8(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),A8(this)}async getIconSource(){const t=Vo(this.library),e=this.family||Nr();if(this.name&&t){const n=this.canvas==="auto"||this.autoWidth;let s;try{s=await t.resolver(this.name,e,this.variant,n)}catch{s=void 0}return{url:s,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var o;const{url:t,fromLibrary:e}=await this.getIconSource(),n=e?Vo(this.library):void 0;if(!t){this.svg=null;return}let s=jo.get(t);s||(s=this.resolveIcon(t,n),jo.set(t,s));const i=await s;i===Xi&&jo.delete(t);const r=await this.getIconSource();if(t===r.url){if(T8(i)){this.svg=i;return}switch(i){case Xi:case Ns:this.svg=null,this.dispatchEvent(new l8);break;default:this.svg=i.cloneNode(!0),(o=n==null?void 0:n.mutator)==null||o.call(n,this.svg,this),this.dispatchEvent(new u8)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){var s,i;super.updated(t);const e=Vo(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const n=(s=this.shadowRoot)==null?void 0:s.querySelector("svg");n&&((i=e==null?void 0:e.mutator)==null||i.call(e,n,this))}render(){return this.hasUpdated?this.svg:Ct`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Me.css=h8;k([Fs()],Me.prototype,"svg",2);k([I({reflect:!0})],Me.prototype,"name",2);k([I({reflect:!0})],Me.prototype,"family",2);k([I({reflect:!0})],Me.prototype,"variant",2);k([I({reflect:!0})],Me.prototype,"canvas",2);k([I({attribute:"auto-width",type:Boolean,reflect:!0})],Me.prototype,"autoWidth",2);k([I({attribute:"swap-opacity",type:Boolean,reflect:!0})],Me.prototype,"swapOpacity",2);k([I()],Me.prototype,"src",2);k([I()],Me.prototype,"label",2);k([I({reflect:!0})],Me.prototype,"library",2);k([I({type:Number,reflect:!0})],Me.prototype,"rotate",2);k([I({type:String,reflect:!0})],Me.prototype,"flip",2);k([I({type:String,reflect:!0})],Me.prototype,"animation",2);k([jt("label")],Me.prototype,"handleLabelChange",1);k([jt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Me.prototype,"setIcon",1);Me=k([Hn("wa-icon")],Me);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var k8=gt`
  :host {
    --size: 25rem;
    --spacing: var(--wa-space-l);
    --backdrop-color: var(--wa-color-overlay-modal);
    --backdrop-filter: none;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: none;
  }

  :host([open]) {
    display: block;
  }

  .drawer {
    display: flex;
    flex-direction: column;
    top: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    max-width: 100%;
    max-height: 100%;
    overflow: hidden;
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border: none;
    box-shadow: var(--wa-shadow-l);
    overflow: auto;
    padding: 0;
    margin: 0;
    animation-duration: var(--show-duration);
    animation-timing-function: ease;

    &.show::backdrop {
      animation: show-backdrop var(--show-duration, 200ms) ease;
    }

    &.hide::backdrop {
      animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
    }

    &.show.top {
      animation: show-drawer-from-top var(--show-duration) ease;
    }

    &.hide.top {
      animation: show-drawer-from-top var(--hide-duration) ease reverse;
    }

    &.show.end {
      animation: show-drawer-from-end var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.hide.end {
      animation: show-drawer-from-end var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-start;
      }
    }

    &.show.bottom {
      animation: show-drawer-from-bottom var(--show-duration) ease;
    }

    &.hide.bottom {
      animation: show-drawer-from-bottom var(--hide-duration) ease reverse;
    }

    &.show.start {
      animation: show-drawer-from-start var(--show-duration) ease;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.hide.start {
      animation: show-drawer-from-start var(--hide-duration) ease reverse;

      &:dir(rtl) {
        animation-name: show-drawer-from-end;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .drawer:focus {
    outline: none;
  }

  .top {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .end {
    top: 0;
    inset-inline-end: 0;
    bottom: auto;
    inset-inline-start: auto;
    width: var(--size);
    height: 100%;
  }

  .bottom {
    top: auto;
    inset-inline-end: auto;
    bottom: 0;
    inset-inline-start: 0;
    width: 100%;
    height: var(--size);
  }

  .start {
    top: 0;
    inset-inline-end: auto;
    bottom: auto;
    inset-inline-start: 0;
    width: var(--size);
    height: 100%;
  }

  .header {
    display: flex;
    flex-wrap: nowrap;
    padding-inline-start: var(--spacing);
    padding-block-end: 0;

    /* Subtract the close button's padding so that the X is visually aligned with the edges of the dialog content */
    padding-inline-end: calc(var(--spacing) - var(--wa-form-control-padding-block));
    padding-block-start: calc(var(--spacing) - var(--wa-form-control-padding-block));
  }

  .title {
    align-self: center;
    flex: 1 1 auto;
    font: inherit;
    font-size: var(--wa-font-size-l);
    font-weight: var(--wa-font-weight-heading);
    line-height: var(--wa-line-height-condensed);
    margin: 0;
  }

  .header-actions {
    align-self: start;
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--wa-space-2xs);
    padding-inline-start: var(--spacing);
  }

  .header-actions wa-button,
  .header-actions ::slotted(wa-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .body {
    flex: 1 1 auto;
    display: block;
    padding: var(--spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:last-of-type)) {
    margin-inline-end: var(--wa-spacing-xs);
  }

  .drawer::backdrop {
    /*
        NOTE: the ::backdrop element doesn't inherit properly in Safari yet, but it will in 17.4! At that time, we can
        remove the fallback values here.
      */
    background-color: var(--backdrop-color, rgb(0 0 0 / 0.25));
    backdrop-filter: var(--backdrop-filter);
  }

  @keyframes pulse {
    0% {
      scale: 1;
    }
    50% {
      scale: 1.01;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-drawer {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-drawer-from-top {
    from {
      opacity: 0;
      translate: 0 -100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-end {
    from {
      opacity: 0;
      translate: 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-bottom {
    from {
      opacity: 0;
      translate: 0 100%;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-drawer-from-start {
    from {
      opacity: 0;
      translate: -100% 0;
    }
    to {
      opacity: 1;
      translate: 0 0;
    }
  }

  @keyframes show-backdrop {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (forced-colors: active) {
    .drawer {
      border: solid 1px white;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var E8=class{constructor(t,e){this.element=t,this.callback=e}start(...t){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(const e of t)this.observer.observe(e);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}stop(){var t;this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),(t=this.observer)==null||t.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function M8(t,e){const n=e.getBoundingClientRect();return t.clientX>=n.left&&t.clientX<=n.right&&t.clientY>=n.top&&t.clientY<=n.bottom}var qa=new Set;function F8(){const t=document.documentElement.clientWidth;return Math.abs(window.innerWidth-t)}function I8(){const t=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(t)||!t?0:t}function Wo(t){if(qa.add(t),!document.documentElement.classList.contains("wa-scroll-lock")){const e=F8()+I8();let n=getComputedStyle(document.documentElement).scrollbarGutter;(!n||n==="auto")&&(n="stable"),e<2&&(n=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",n),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${e}px`)}}function Uo(t){qa.delete(t),qa.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function L8(t){return t.split(" ").map(e=>e.trim()).filter(e=>e!=="")}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O8=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var D8=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var N8=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var z8=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var An=[];function P8(t){um(t),An.push(t)}function um(t){for(let e=An.length-1;e>=0;e--)if(An[e]===t){An.splice(e,1);break}}function oh(t){return An.length>0&&An[An.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ki(t,e){var s;t.getAnimations(),t.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));const n=[];for(const i of t.getAnimations())i instanceof CSSAnimation&&((s=i.effect)==null?void 0:s.getComputedTiming().endTime)!==1/0&&n.push(i.finished);await Promise.allSettled(n),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var st=class extends cn{constructor(){super(...arguments),this.localize=new Al(this),this.hasSlotController=new _l(this,"footer","header-actions","label"),this.renderedWatcher=new E8(this,t=>this.handleRenderedChange(t)),this.open=!1,this.label="",this.placement="end",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.open&&oh(this)&&(t.preventDefault(),t.stopPropagation(),this.requestClose(this.drawer))}}firstUpdated(t){super.firstUpdated(t),this.open&&(this.addOpenListeners(),this.drawer.showModal(),Wo(this),this.renderedWatcher.start(this.drawer))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),Uo(this),this.removeOpenListeners()}async requestClose(t){const e=new D8({source:t});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0,Ki(this.drawer,"pulse");return}this.removeOpenListeners(),await Ki(this.drawer,"hide"),this.open=!1,this.drawer.close(),Uo(this),this.renderedWatcher.stop();const n=this.originalTrigger;typeof(n==null?void 0:n.focus)=="function"&&setTimeout(()=>n.focus()),this.dispatchEvent(new N8)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),P8(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),um(this)}handleDialogCancel(t){t.preventDefault(),!this.drawer.classList.contains("hide")&&t.target===this.drawer&&oh(this)&&this.requestClose(this.drawer)}handleDialogClick(t){const n=t.target.closest('[data-drawer="close"]');n&&(t.stopPropagation(),this.requestClose(n))}async handleDialogPointerDown(t){t.target===this.drawer&&!M8(t,this.drawer)&&(this.lightDismiss?this.requestClose(this.drawer):await Ki(this.drawer,"pulse"))}handleRenderedChange(t){if(!this.open){this.renderedWatcher.stop();return}!t&&this.drawer.open?(this.removeOpenListeners(),this.drawer.close(),Uo(this)):t&&!this.drawer.open&&(this.addOpenListeners(),this.drawer.showModal(),Wo(this))}handleOpenChange(){this.open&&!this.drawer.open?this.show():this.drawer.open?(this.open=!0,this.requestClose(this.drawer)):this.open||this.renderedWatcher.stop()}async show(){const t=new O8;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.drawer.showModal(),Wo(this),this.renderedWatcher.start(this.drawer),requestAnimationFrame(()=>{const e=this.querySelector("[autofocus]");e&&typeof e.focus=="function"?e.focus():this.drawer.focus()}),await Ki(this.drawer,"show"),this.dispatchEvent(new z8)}render(){const t=!this.withoutHeader,e=this.hasSlotController.test("footer","withFooter"),n=this.label.length>0||this.hasSlotController.test("label","withLabel");return Ct`
      <dialog
        part="dialog"
        aria-labelledby=${Ze(t&&n?"title":void 0)}
        aria-label=${Ze(!t&&this.label?this.label:void 0)}
        class=${Zs({drawer:!0,open:this.open,top:this.placement==="top",end:this.placement==="end",bottom:this.placement==="bottom",start:this.placement==="start"})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${t?Ct`
              <div part="header" class="header">
                <h2 part="title" class="title" id="title">
                  <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                  <slot name="label"> ${this.label.length>0?this.label:"​"} </slot>
                </h2>
                <div part="header-actions" class="header-actions">
                  <slot name="header-actions"></slot>
                  <wa-button
                    part="close-button"
                    exportparts="base:close-button__base, button:close-button__button"
                    class="close"
                    appearance="plain"
                    @click="${s=>this.requestClose(s.target)}"
                  >
                    <wa-icon
                      name="xmark"
                      label=${this.localize.term("close")}
                      library="system"
                      variant="solid"
                    ></wa-icon>
                  </wa-button>
                </div>
              </div>
            `:""}

        <div part="body" class="body"><slot></slot></div>

        <div part="footer" class="footer" ?hidden=${!e}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}};st.css=k8;k([go(".drawer")],st.prototype,"drawer",2);k([I({type:Boolean,reflect:!0})],st.prototype,"open",2);k([I({reflect:!0})],st.prototype,"label",2);k([I({reflect:!0})],st.prototype,"placement",2);k([I({attribute:"without-header",type:Boolean,reflect:!0})],st.prototype,"withoutHeader",2);k([I({attribute:"light-dismiss",type:Boolean})],st.prototype,"lightDismiss",2);k([I({attribute:"with-footer",type:Boolean})],st.prototype,"withFooter",2);k([I({attribute:"with-label",type:Boolean})],st.prototype,"withLabel",2);k([jt("open",{waitUntilFirstUpdate:!0})],st.prototype,"handleOpenChange",1);st=k([Hn("wa-drawer")],st);document.addEventListener("click",t=>{const e=t.target.closest("[data-drawer]");if(e instanceof Element){const[n,s]=L8(e.getAttribute("data-drawer")||"");if(n==="open"&&(s!=null&&s.length)){const r=e.getRootNode().getElementById(s);(r==null?void 0:r.localName)==="wa-drawer"?r.open=!0:console.warn(`A drawer with an ID of "${s}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var R8=gt`
  :host {
    --checked-icon-color: var(--wa-form-control-activated-color);
    --checked-icon-scale: 0.7;

    color: var(--wa-form-control-value-color);
    display: inline-flex;
    flex-direction: row;
    align-items: top;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  /* When the control isn't checked, hide the circle for Windows High Contrast mode a11y */
  :host(:not(:state(checked))) svg circle {
    opacity: 0;
  }

  [part~='label'] {
    display: inline;
  }

  [part~='hint'] {
    margin-block-start: 0.5em;
  }

  /* Default spacing for default appearance radios */
  :host([appearance='default']) {
    margin-block: 0.375em; /* Half of the original 0.75em gap on each side */
  }

  :host([appearance='default'][data-wa-radio-horizontal]) {
    margin-block: 0;
    margin-inline: 0.5em; /* Half of the original 1em gap on each side */
  }

  /* Remove margin from first/last items to prevent extra space */
  :host([appearance='default'][data-wa-radio-first]) {
    margin-block-start: 0;
    margin-inline-start: 0;
  }

  :host([appearance='default'][data-wa-radio-last]) {
    margin-block-end: 0;
    margin-inline-end: 0;
  }

  /* Button appearance have no spacing, they get handled by the overlap margins below */
  :host([appearance='button']) {
    margin: 0;
    align-items: center;
    min-height: var(--wa-form-control-height);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
    border-radius: var(--wa-border-radius-m);
    padding: 0 var(--wa-form-control-padding-inline);
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast);
  }

  /* Default appearance */
  :host([appearance='default']) {
    .control {
      flex: 0 0 auto;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      border-color: var(--wa-form-control-border-color);
      border-radius: 50%;
      border-style: var(--wa-form-control-border-style);
      border-width: var(--wa-form-control-border-width);
      background-color: var(--wa-form-control-background-color);
      color: transparent;
      transition:
        background var(--wa-transition-normal),
        border-color var(--wa-transition-fast),
        box-shadow var(--wa-transition-fast),
        color var(--wa-transition-fast);
      transition-timing-function: var(--wa-transition-easing);

      margin-inline-end: 0.5em;
    }

    .checked-icon {
      display: flex;
      fill: currentColor;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      scale: var(--checked-icon-scale);
    }
  }

  /* Button appearance */
  :host([appearance='button']) {
    .control {
      display: none;
    }
  }

  /* Checked */
  :host(:state(checked)) .control {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-background-color);
  }

  /* Focus */
  :host(:focus-visible) .control {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host(:state(disabled)) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Horizontal grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-first]) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Vertical grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-first]) {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
  }

  @media (hover: hover) {
    :host([appearance='button']:hover:not(:state(disabled), :state(checked))) {
      background-color: color-mix(in srgb, var(--wa-color-surface-default) 95%, var(--wa-color-mix-hover));
    }
  }

  :host([appearance='button']:focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([appearance='button']:state(checked)) {
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-color-brand-fill-quiet);
  }

  :host([appearance='button']:state(checked):focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Button overlap margins */
  :host([appearance='button'][data-wa-radio-horizontal]:not([data-wa-radio-first])) {
    margin-inline-start: calc(-1 * var(--wa-form-control-border-width));
  }

  :host([appearance='button'][data-wa-radio-vertical]:not([data-wa-radio-first])) {
    margin-block-start: calc(-1 * var(--wa-form-control-border-width));
  }

  /* Ensure interactive states are visible above adjacent buttons */
  :host([appearance='button']:hover),
  :host([appearance='button']:state(checked)) {
    position: relative;
    z-index: 1;
  }

  :host([appearance='button']:focus-visible) {
    z-index: 2;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hm=gt`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ye=class extends it{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){wl(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){const e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return Ct`
      <span part="control" class="control">
        ${this.checked?Ct`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};Ye.css=[hm,Cl,R8];k([Fs()],Ye.prototype,"checked",2);k([Fs()],Ye.prototype,"forceDisabled",2);k([I({reflect:!0})],Ye.prototype,"value",2);k([I({reflect:!0})],Ye.prototype,"appearance",2);k([I({reflect:!0})],Ye.prototype,"size",2);k([jt("size")],Ye.prototype,"handleSizeChange",1);k([I({type:Boolean})],Ye.prototype,"disabled",2);Ye=k([Hn("wa-radio")],Ye);var uh;(uh=Ye.disableWarning)==null||uh.call(Ye,"change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $8=gt`
  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .label {
    padding: 0;
  }

  .radio-group-required .label::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  [part~='form-control-input'] {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 0; /* Radios handle their own spacing */
  }

  /* Horizontal */
  :host([orientation='horizontal']) [part~='form-control-input'] {
    flex-direction: row;
  }

  /* Help text */
  [part~='hint'] {
    margin-block-start: 0.5em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B8=(t={})=>{let{validationElement:e,validationProperty:n}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");const s={observedAttributes:["required"],message:e==null?void 0:e.validationMessage,checkValidity(i){const r={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[n]&&(r.message=typeof s.message=="function"?s.message(i):s.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return s};let V8="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",q8=(t=21)=>{let e="",n=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=V8[n[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function j8(t=""){return`${t}${q8()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ce=class extends it{constructor(){super(),this.hasSlotController=new _l(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{const e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;const n=this.value;this.value=e.value,e.checked=!0;const s=this.getAllRadios();for(const i of s)e!==i&&(i.checked=!1,i.setAttribute("tabindex","-1"));this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const t=[B8({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:j8("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){wl(this.localName,this.size)}get validationTarget(){const t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const t=this.getAllRadios();if(t.forEach((e,n)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",n===0),e.toggleAttribute("data-wa-radio-inner",n!==0&&n!==t.length-1),e.toggleAttribute("data-wa-radio-last",n===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{const e=t.filter(s=>!s.disabled),n=e.find(s=>s.checked);e.length>0&&(n?e.forEach(s=>{s.tabIndex=s.checked?0:-1}):e.forEach((s,i)=>{s.tabIndex=i===0?0:-1})),t.filter(s=>s.disabled).forEach(s=>{s.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;const e=this.getAllRadios().filter(a=>!a.disabled);if(e.length<=0)return;t.preventDefault();const n=this.value,s=e.find(a=>a.checked)??e[0],i=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1;let r=e.indexOf(s)+i;r||(r=0),r<0&&(r=e.length-1),r>e.length-1&&(r=0);const o=e.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=e[r].value,e[r].checked=!0,o?e[r].shadowRoot.querySelector("button").focus():(e[r].setAttribute("tabindex","0"),e[r].focus()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;const e=this.getAllRadios(),n=e.find(r=>r.checked&&!r.disabled),s=e.find(r=>!r.disabled),i=n||s;i&&i.focus(t)}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!t,s=this.hint?!0:!!e;return Ct`
      <fieldset
        part="form-control"
        class=${Zs({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":n})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${Zs({label:!0,"has-label":n})}
          aria-hidden=${n?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${Zs({"has-slotted":s})}
          aria-hidden=${s?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Ce.css=[Cl,hm,$8];Ce.shadowRootOptions={...it.shadowRootOptions,delegatesFocus:!0};k([go("slot:not([name])")],Ce.prototype,"defaultSlot",2);k([I()],Ce.prototype,"label",2);k([I({attribute:"hint"})],Ce.prototype,"hint",2);k([I({reflect:!0})],Ce.prototype,"name",2);k([I({type:Boolean})],Ce.prototype,"disabled",2);k([I({reflect:!0})],Ce.prototype,"orientation",2);k([Fs()],Ce.prototype,"value",1);k([I({attribute:"value",reflect:!0})],Ce.prototype,"defaultValue",2);k([I({reflect:!0})],Ce.prototype,"size",2);k([jt("size")],Ce.prototype,"handleSizeChange",1);k([I({type:Boolean,reflect:!0})],Ce.prototype,"required",2);k([I({type:Boolean,attribute:"with-label"})],Ce.prototype,"withLabel",2);k([I({type:Boolean,attribute:"with-hint"})],Ce.prototype,"withHint",2);Ce=k([Hn("wa-radio-group")],Ce);var hh;(hh=Ce.disableWarning)==null||hh.call(Ce,"change-in-update");const W8=!1;w5(window,W8);const $s={C:0,"B#":0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,Fb:4,"E#":5,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11,Cb:11},ah=t=>Object.keys(t).sort((e,n)=>($s[e]-$s.A+12)%12-($s[n]-$s.A+12)%12),Zi=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"],ja=Object.values(_i).flat(),U8=new Map(ja.map(t=>[t.extension,t])),Go=new Map,Ae=t=>`data:image/svg+xml,${encodeURIComponent(C4(t,{attributes:{xmlns:"http://www.w3.org/2000/svg"}}).html.join(""))}`,G8={list:Ae(z4),magnifyingGlass:Ae(A4),ellipsisVertical:Ae(k4),rotate:Ae(x4),rightLeft:Ae(D4),circleHalfStroke:Ae(E4),xmark:Ae(N4),circleInfo:Ae(V4),circleQuestion:Ae(I4),grip:Ae(B4),hand:Ae(F4),handPointRight:Ae(L4),keyboard:Ae($4),squareCheck:Ae(M4),guitar:Ae(O4),sound:Ae(R4),minus:Ae(S4),plus:Ae(P4),trash:Ae(T4)},H8={unreadable:"My chords could not be read from browser storage. Your saved chords have not been changed.",damaged:"The saved My chords are damaged. Use the trash button in My chords to reset them."},Y8=[{value:"gCEA",label:"Standard"},{value:"aDF#B",label:"D-Tuning"},{value:"DGBE",label:"Baritone"}];let Qi=0;Td.data("data",()=>{let t,e;return{toolbar:"explore",keySelectionReturnToolbar:"explore",returnToolbar:"explore",finderReturnToolbar:"explore",comparisonReturnToolbar:"explore",tuningReturnToolbar:"explore",soundMuted:!1,fretboardVisible:!0,categoriesVisible:!0,mychordsIds:[],mychordsError:null,draggedChord:null,dragTarget:null,touchChordDrag:null,pointerChordDrag:null,suppressChordClick:!1,icons:G8,settings:{scale:"Major",key:"C",dots:[5,7,10],theme:"default",leftHanded:!1,stringVariation:!0},comparison:{key:"Bb",scale:"Major"},comparisonInitialized:!1,selectedCategory:"Basic",selectedTuning:"gCEA",tuningOptions:Y8,selectedFinder:"Chords",finderCMajor:!1,selectedChord:null,selectedChordMode:null,comparisonSelectedChord:null,chordSelectionLevel:0,selectedFrets:[null,null,null,null],selectedScaleFrets:[[],[],[],[]],selectedFinderScale:null,finderChords:[],scales:Pf,tunings:ji,chordTypes:_i,chordIndices:H4,scaleChordSuggestions:pv,init(){this.readMychords(),this.onStorageChange=({key:n})=>{(n===xc||n===null)&&this.readMychords()},window.addEventListener("storage",this.onStorageChange)},destroy(){window.removeEventListener("storage",this.onStorageChange),this.cancelChordTouch(),this.finishChordPointer()},openMychords(){this.returnToolbar=this.toolbar,this.toolbar="mychords",this.mychordsError&&this.readMychords()},closeMychords(){this.toolbar=this.returnToolbar},openKeySelection(){this.keySelectionReturnToolbar=this.toolbar,this.toolbar="keys"},openFinder(){this.toolbar!=="chordfinder"&&(this.finderReturnToolbar=this.toolbar,this.toolbar="chordfinder")},openTuning(){this.toolbar!=="tunings"&&(this.tuningReturnToolbar=this.toolbar,this.toolbar="tunings")},closeTuning(){this.toolbar=this.tuningReturnToolbar},mychordsId(n){return wr(n)},get mychordsErrorMessage(){return H8[this.mychordsError]??""},get mychordsCount(){return this.mychordsError?"!":this.mychordsIds.length},get mychordsButtonLabel(){const n=this.mychordsIds.length;return`Open My chords (${this.mychordsError?"unavailable":`${n} ${n===1?"chord":"chords"}`})`},readMychords(){try{this.mychordsIds=J4(window.localStorage),this.mychordsError=null}catch(n){console.error("Unable to load My chords from local storage:",n),this.mychordsError=n instanceof SyntaxError?"damaged":"unreadable"}return!this.mychordsError},alertMychords(n){setTimeout(()=>window.alert(n))},canChangeMychords(){return this.readMychords()?!0:(this.alertMychords(this.mychordsErrorMessage),!1)},saveMychordsIds(n){const s=zf(n);try{ev(window.localStorage,s)}catch(i){console.error("Unable to save My chords to local storage:",i),this.alertMychords("Unable to save My chords. Your change has not been kept.");return}this.mychordsIds=s,this.mychordsError=null},addMychordsChord(n){if(!this.canChangeMychords())return;const s=tv(this.mychordsIds,n);s!==this.mychordsIds&&this.saveMychordsIds(s)},addMychordsId(n){const s=Ta(n);if(!s){console.error("Unable to add an invalid chord ID to My chords:",n);return}this.addMychordsChord({root:Zi[s.rootPitchClass],type:s.type})},removeMychordsChord(n){if(!this.canChangeMychords())return;const s=nv(this.mychordsIds,n);s.length!==this.mychordsIds.length&&this.saveMychordsIds(s)},reorderMychordsChord(n,s,i){if(!this.canChangeMychords())return;const r=sv(this.mychordsIds,n,s,i);r!==this.mychordsIds&&this.saveMychordsIds(r)},...rv,get activeChordDragPreview(){var n,s;return(n=this.touchChordDrag)!=null&&n.active?this.touchChordDrag:(s=this.pointerChordDrag)!=null&&s.active?this.pointerChordDrag:null},get explorerDropAction(){var n;return this.mychordsIds.includes((n=this.draggedChord)==null?void 0:n.id)?"remove":"add"},dropChordOnMychords(n){if(!(!this.draggedChord||this.toolbar!=="mychords")){if(!this.canChangeMychords()){this.dragTarget=null;return}if(this.draggedChord.source==="mychords")this.reorderMychordsChord(this.draggedChord.id,n);else{const s=!this.mychordsIds.includes(this.draggedChord.id);this.addMychordsId(this.draggedChord.id),s&&this.draggedChord.id!==n&&this.reorderMychordsChord(this.draggedChord.id,n,!1)}this.dragTarget=null}},get tuning(){return yv(ji[this.selectedTuning])},get selectedFretCount(){return this.selectedFrets.filter(n=>n!==null).length},get selectedFretPitchClasses(){return[...new Set(this.selectedFrets.flatMap((n,s)=>n===null?[]:[(this.noteIndex(this.tuning[s])+n)%12]))]},get selectedScalePitchClasses(){return[...new Set(this.selectedScaleFrets.flatMap((n,s)=>n.map(i=>(this.noteIndex(this.tuning[s])+i)%12)))]},get finderScales(){return fv(this.selectedScalePitchClasses)},get activeFinderScale(){if(!this.selectedFinderScale)return null;const{key:n,scale:s}=this.selectedFinderScale,i=this.scales[s][n],r=this.selectedScalePitchClasses,o=i.map(a=>this.noteIndex(a));return r.length>=3&&r.every(a=>o.includes(a))?{key:n,scale:s,notes:i}:null},get findingScales(){return this.toolbar==="chordfinder"&&this.selectedFinder==="Scales"},get showChordCategories(){return this.categoriesVisible&&this.toolbar!=="mychords"&&!this.findingScales},get chordDragDisabled(){return!this.categoriesVisible&&this.toolbar!=="mychords"},toggleCategories(){this.categoriesVisible=!this.categoriesVisible,this.categoriesVisible||(this.selectedCategory="All")},get displayedChords(){if(this.toolbar==="mychords")return this.mychordsChords;if(this.toolbar==="chordfinder")return this.findingScales?[]:U4(this.finderChords,this.selectedCategory);const n=this.comparingScales,s=JSON.stringify([this.selectedCategory,this.selectedTuning,this.settings.scale,this.scaleKey,n,n?this.comparison.scale:null,n?this.comparisonKey:null]);return s!==t&&(e=n?Y4(this.chordsForScale(this.scaleNotes,this.settings.scale),this.chordsForScale(this.comparisonNotes,this.comparison.scale)):this.primaryChords,t=s),e},get mychordsChords(){return this.mychordsIds.flatMap(n=>{const s=Ta(n);if(!s)return[];const i=Zi[s.rootPitchClass],r=U8.get(s.type);if(!r)return[];const o=i+r.extension,a=this.getChordShapes(i,r),c=this.getChordShapeIndex(o);return[{name:o,root:i,type:r.extension,intervals:r.intervals,shape:a[c]??a[0]??null,mychordsId:n}]})},get fretboardShown(){return this.fretboardVisible||["chordfinder","tunings","comparison-keys","comparison-scales"].includes(this.toolbar)},get hasSelectedChordInCurrentMode(){return this.fretboardShown?this.comparingScales?this.comparisonSelectedChord!==null&&this.displayedChords.some(n=>n.name===this.comparisonSelectedChord):this.selectedChord!==null&&this.selectedChordMode==="chordfinder"==(this.toolbar==="chordfinder")&&this.displayedChords.some(n=>n.name===this.selectedChord):!1},get activeSelectedChord(){return this.comparingScales?this.comparisonSelectedChord:this.selectedChord},get availableScales(){return Object.keys(this.scales)},get availableKeys(){return ah(this.scales[this.settings.scale])},get comparisonKeys(){return ah(this.scales[this.comparison.scale])},get chordCategories(){return[...Object.keys(this.chordTypes),"All"]},get selectedChordIndex(){return this.hasSelectedChordInCurrentMode?this.displayedChords.findIndex(n=>n.name===this.activeSelectedChord):-1},get selectedChordShape(){var n;return((n=this.displayedChords.find(s=>s.name===this.activeSelectedChord))==null?void 0:n.shape)??null},get selectedChordPitchClasses(){const n=this.displayedChords.find(i=>i.name===this.activeSelectedChord);if(!n)return[];const s=this.noteIndex(n.root);return n.intervals.map(i=>(s+i)%12)},get selectedChordTonePitchClasses(){return[...new Set(this.selectedChordPitchClasses)]},get scaleKey(){return this.keyForScale(this.settings)},get comparisonKey(){return this.keyForScale(this.comparison)},get comparingScales(){return this.toolbar==="comparison-keys"||this.toolbar==="comparison-scales"},get scaleNotes(){return this.scales[this.settings.scale][this.scaleKey]},get referenceNotes(){return this.toolbar==="chordfinder"&&this.finderCMajor?this.scales.Major.C:this.scaleNotes},get scaleIndices(){return this.scaleNotes.map(n=>this.noteIndex(n))},get comparisonNotes(){return this.scales[this.comparison.scale][this.comparisonKey]},get comparisonIndices(){return this.comparisonNotes.map(n=>this.noteIndex(n))},noteIndex(n){return $s[n]},keyForScale(n){const s=this.scales[n.scale];if(n.key in s)return n.key;const i=this.noteIndex(n.key);return Object.keys(s).find(r=>this.noteIndex(r)===i)},openComparison(n){this.comparisonInitialized||(this.comparison={key:this.settings.key,scale:this.settings.scale},this.comparisonInitialized=!0),this.comparisonReturnToolbar=this.toolbar,this.toolbar=n},swapScales(){const n={key:this.settings.key,scale:this.settings.scale};this.settings.key=this.comparison.key,this.settings.scale=this.comparison.scale,this.comparison=n,this.comparisonSelectedChord=null,this.clearSelectedChordIfUnavailable()},toggleSound(){this.soundMuted=!this.soundMuted,this.soundMuted&&(Qi++,cr())},preview(n,s){if(this.soundMuted)return;const i=++Qi;cr(),n&&Vu().then(()=>{if(i===Qi)return s(n)}).catch(r=>console.error("Unable to play notes:",r))},prepareAudio(){this.soundMuted||Vu().catch(n=>console.error("Unable to start audio:",n))},selectKey(n){const s=n!==this.scaleKey;s&&(this.comparisonSelectedChord=null),this.settings.key=n,s&&this.clearSelectedChordIfUnavailable(),this.previewScale()},selectScale(n){const s=n!==this.settings.scale;s&&(this.comparisonSelectedChord=null),this.settings.scale=n,s&&this.clearSelectedChordIfUnavailable(),this.previewScale()},clearSelectedChordIfUnavailable(){this.selectedChord!==null&&!this.chordsForScale(this.scaleNotes,this.settings.scale,"All").some(n=>n.name===this.selectedChord)&&(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0)},selectComparisonKey(n){n!==this.comparisonKey&&(this.comparisonSelectedChord=null),this.comparison.key=n,this.previewComparison()},selectComparisonScale(n){n!==this.comparison.scale&&(this.comparisonSelectedChord=null),this.comparison.scale=n,this.previewComparison()},selectTuning(n){if(n===this.selectedTuning)return;Qi++,cr();const s=this.tuning;this.selectedTuning=n,s.some((i,r)=>i!==this.tuning[r])&&(this.selectedChord=null,this.selectedChordMode=null,this.comparisonSelectedChord=null,this.chordSelectionLevel=0,this.selectedFrets=Array(this.tuning.length).fill(null),this.selectedScaleFrets=Array.from({length:this.tuning.length},()=>[]),this.selectedFinderScale=null,this.finderChords=[]),this.previewTuning()},previewTuning(){this.preview(ji[this.selectedTuning],Oo)},previewScale(){this.preview(gu(this.scaleNotes),Oo)},previewComparison(){this.preview(gu(this.comparisonNotes),Oo)},previewChord(n){this.preview(n.shape?mv(n.shape,ji[this.selectedTuning]):null,s=>y5(s,this.settings.stringVariation))},get notesPerString(){const n=this.findingScales&&this.activeFinderScale?this.activeFinderScale.notes:this.referenceNotes,s=n.map(r=>this.noteIndex(r)),i=this.comparingScales&&this.hasSelectedChordInCurrentMode?this.selectedChordShape:null;return this.tuning.map((r,o)=>{const a=this.noteIndex(r);return Array.from({length:13},(c,l)=>{const u=(a+l)%12,h=s.indexOf(u);return h===-1&&(i==null?void 0:i[o])===l?this.comparisonNotes.find(d=>this.noteIndex(d)===u)??Zi[u]:h===-1?"":n[h]})}).reverse()},isInScale(n,s){const r=(this.noteIndex(this.tuning[n])+s)%12;return this.referenceNotes.some(o=>this.noteIndex(o)===r)},isInSelectedChord(n,s){var r;if(!this.hasSelectedChordInCurrentMode)return!1;if(this.comparingScales||this.chordSelectionLevel===1)return((r=this.selectedChordShape)==null?void 0:r[n])===s;if(this.chordSelectionLevel!==2)return!1;const i=this.noteIndex(this.tuning[n]);return this.selectedChordPitchClasses.includes((i+s)%12)},chordToneClass(n,s){const i=n.indexOf(s);return i>=0&&i<4?`note${i}`:""},selectedChordToneClass(n,s){if(!this.isInSelectedChord(n,s))return"";const i=this.noteIndex(this.tuning[n]);return this.chordToneClass(this.selectedChordTonePitchClasses,(i+s)%12)},getFretNoteClasses(n,s){var o;if(this.findingScales){const a=this.isInScale(n,s),c=(this.noteIndex(this.tuning[n])+s)%12,l=this.activeFinderScale,u=l==null?void 0:l.notes.some(h=>this.noteIndex(h)===c);return{"in-scale":!l&&a,"scale-reference":!l&&a,"found-scale":u,selected:this.selectedScaleFrets[n].includes(s)}}if(this.comparingScales){const a=(this.noteIndex(this.tuning[n])+s)%12,c=this.scaleIndices.includes(a),l=this.comparisonIndices.includes(a),u=this.hasSelectedChordInCurrentMode,h=u&&((o=this.selectedChordShape)==null?void 0:o[n])===s;return{"comparison-primary":c&&!l,"comparison-secondary":l&&!c,"comparison-overlap":c&&l,"comparison-chord":h,"scale-reference":u&&!h&&(c||l)}}const i=this.isInScale(n,s),r=this.selectedChordToneClass(n,s);return{"in-scale":i,"scale-reference":i&&(this.toolbar==="chordfinder"||this.hasSelectedChordInCurrentMode),"in-chord":this.isInSelectedChord(n,s),selected:this.toolbar==="chordfinder"&&!this.hasSelectedChordInCurrentMode&&this.selectedFrets[n]===s,...r?{[r]:!0}:{}}},chordDiagramSvg(n){if(!n.shape)return"";const s=this.noteIndex(n.root),i=[...new Set(n.intervals.map(o=>(s+o)%12))],r=n.shape.map((o,a)=>{if(o<0)return;const c=(this.noteIndex(this.tuning[a])+o)%12;return i.indexOf(c)});return hv(n.shape,r)},selectChord(n){const s=this.selectedChord!==n.name||!this.hasSelectedChordInCurrentMode;this.selectedChord=n.name,this.selectedChordMode=this.toolbar==="chordfinder"?"chordfinder":"normal",this.chordSelectionLevel=1,s&&this.previewChord(n)},toggleFinderScale(n){var s,i;this.selectedFinderScale=((s=this.activeFinderScale)==null?void 0:s.key)===n.key&&((i=this.activeFinderScale)==null?void 0:i.scale)===n.scale?null:{key:n.key,scale:n.scale}},isEquivalentFinderScale(n){const s=this.activeFinderScale;return s!==null&&(s.key!==n.key||s.scale!==n.scale)&&dv(s.notes,n.notes)},applyFinderScale(){const n=this.activeFinderScale;n&&((n.key!==this.scaleKey||n.scale!==this.settings.scale)&&(this.comparisonSelectedChord=null),this.settings.key=n.key,this.settings.scale=n.scale,this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0,this.toolbar="explore",this.previewScale())},handleFretClick(n,s){if(["explore","keys","scales","tunings"].includes(this.toolbar)&&(this.selectedFrets=Array(this.tuning.length).fill(null),this.selectedScaleFrets=Array.from({length:this.tuning.length},()=>[]),this.selectedFinderScale=null,this.finderChords=[],this.selectedChordMode==="chordfinder"&&(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0),this.openFinder()),this.findingScales){const i=this.selectedScaleFrets[n];this.selectedScaleFrets[n]=i.includes(s)?i.filter(r=>r!==s):[...i,s],this.activeFinderScale||(this.selectedFinderScale=null)}else this.toolbar==="chordfinder"&&(this.selectedFrets[n]=this.selectedFrets[n]===s?null:s,this.finderChords=this.findChordsForSelectedNotes(),this.selectedChordMode==="chordfinder"&&!this.finderChords.some(i=>i.name===this.selectedChord)&&(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0))},playChordWithFlash(n,s){this.previewChord(n),s==null||s.animate({backgroundColor:["var(--theme-app-focus)","transparent"]},300)},toggleChord(n,s){if(!this.fretboardShown){this.playChordWithFlash(n,s);return}if(this.comparingScales){this.comparisonSelectedChord===n.name?this.comparisonSelectedChord=null:(this.comparisonSelectedChord=n.name,this.previewChord(n));return}this.selectedChord!==n.name||!this.hasSelectedChordInCurrentMode?this.selectChord(n):this.chordSelectionLevel===1?this.chordSelectionLevel=2:(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0)},handleChordKeydown(n,s){if(n.key.toLowerCase()==="f"&&this.toolbar!=="mychords"&&!this.comparingScales){const c=this.displayedChords.find(l=>l.name===s);c&&this.addMychordsChord(c),n.preventDefault();return}if(this.toolbar==="mychords"){const c=this.displayedChords.find(u=>u.name===s),l=c?wr(c):null;if(l&&(n.key==="Delete"||n.key==="Backspace")){this.removeMychordsChord(l),n.preventDefault();return}if(l&&n.altKey&&["ArrowLeft","ArrowRight"].includes(n.key)){n.preventDefault();const h=this.mychordsIds.indexOf(l)+(n.key==="ArrowRight"?1:-1),d=this.mychordsIds[h];d&&this.reorderMychordsChord(l,d,n.key==="ArrowRight");return}}const i=this.displayedChords,r=i.findIndex(c=>c.name===s);let o;switch(n.key){case" ":case"Enter":n.preventDefault(),this.toggleChord(i[r],n.currentTarget);return;case"ArrowDown":case"ArrowRight":o=(r+1)%i.length;break;case"ArrowUp":case"ArrowLeft":o=(r-1+i.length)%i.length;break;case"Home":o=0;break;case"End":o=i.length-1;break;default:return}n.preventDefault();const a=n.currentTarget.parentElement.querySelectorAll(".chord")[o];this.fretboardShown?this.comparingScales?this.previewChord(i[o]):this.selectChord(i[o]):this.playChordWithFlash(i[o],a),a==null||a.focus()},getChordShapes(n,s){const i=JSON.stringify([this.tuning,n,s.intervals]);return Go.has(i)||Go.set(i,Z4({tuning:this.tuning,root:n,intervals:s.intervals})),Go.get(i)},getChordShapeIndex(n){return["gCEA","GCEA"].includes(this.selectedTuning)?this.chordIndices[n]??0:0},findChordsForSelectedNotes(){if(this.selectedFretCount<2)return[];const n=new Set(this.selectedFretPitchClasses),s=new Set(this.scaleIndices),i=this.scaleChordSuggestions[this.settings.scale],r=new Set(this.scaleNotes.flatMap((a,c)=>{const l=this.noteIndex(a),u=i==null?void 0:i[c];return ja.flatMap(h=>(u?u.includes(h.extension):h.intervals.every(f=>s.has((l+f)%12)))?[`${l}:${h.extension}`]:[])}));return Zi.flatMap(a=>{const c=this.noteIndex(a);return ja.flatMap(l=>{const u=[...new Set(l.intervals.map(m=>(c+m)%12))];if(!Nf(u,n))return[];const h=a+l.extension,d=this.getChordShapes(a,l),f=this.getChordShapeIndex(h),p=d[f]??d[0]??null;return[{chord:{name:h,root:a,type:l.extension,intervals:l.intervals,shape:p},matchRank:X4(p,this.selectedFrets,u,n),inScale:r.has(`${c}:${l.extension}`)}]})}).sort((a,c)=>c.matchRank-a.matchRank||Number(c.inScale)-Number(a.inScale)).map(({chord:a})=>a)},get primaryChords(){return this.chordsForScale(this.scaleNotes,this.settings.scale)},chordsForScale(n,s,i=this.selectedCategory){const r=i==="All"?Object.values(this.chordTypes):[this.chordTypes[i]],o=new Set(n.map(c=>this.noteIndex(c))),a=this.scaleChordSuggestions[s];return n.flatMap((c,l)=>{const u=this.noteIndex(c),h=a==null?void 0:a[l];return r.flatMap(d=>d.flatMap(f=>{if(!(h?h.includes(f.extension):f.intervals.every(_=>o.has((u+_)%12))))return[];const m=c+f.extension,g=this.getChordShapes(c,f);if(!g.length)return[];const v=this.getChordShapeIndex(m);return[{name:m,root:c,type:f.extension,intervals:f.intervals,shape:g[v]??g[0]??null}]}))})}}});Td.start();
