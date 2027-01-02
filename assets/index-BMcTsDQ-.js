(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();var Vo=!1,qo=!1,Me=[],jo=-1,ci=!1,Pa=!1;function cm(e){hm(e)}function lm(){Pa=!0}function um(){Pa=!1,sh()}function hm(e){Me.includes(e)||(Me.push(e),e._x_schedulerPriority!==void 0&&(ci=!0)),sh()}function Ra(e){let t=Me.indexOf(e);t!==-1&&t>jo&&Me.splice(t,1)}function sh(){if(!qo&&!Vo){if(Pa)return;Vo=!0,queueMicrotask(dm)}}function dm(){Vo=!1,qo=!0;for(let e=0;e<Me.length;e++)ci&&fm(e),Me[e](),jo=e;Me.length=0,jo=-1,ci=!1,qo=!1}function fm(e){let t=new Map,n=Me.slice(e).sort((s,r)=>pm(s,r,t));for(let s=0;s<n.length;s++)Me[e+s]=n[s];ci=!1}function pm(e,t,n){return po(e)?po(t)?bl(e._x_schedulerPriority.el,n)-bl(t._x_schedulerPriority.el,n)||e._x_schedulerPriority.order-t._x_schedulerPriority.order:-1:po(t)?1:0}function po(e){return e._x_schedulerPriority!==void 0}function bl(e,t){if(t.has(e))return t.get(e);let n=0,s=e;for(;e;)n++,e._x_teleportBack?e=e._x_teleportBack:typeof ShadowRoot=="function"&&e.parentNode instanceof ShadowRoot?e=e.parentNode.host:e=e.parentElement;return t.set(s,n),n}var gs,$n,vs,rh,mm=0,Wo=!0;function gm(e){Wo=!1,e(),Wo=!0}function vm(e){gs=e.reactive,vs=e.release,$n=t=>e.effect(t,{scheduler:n=>{Wo?cm(n):n()}}),rh=e.raw}function yl(e){$n=e}function bm(e){let t=()=>{};return[(s,r)=>{let i=(r==null?void 0:r.priority)==="structural"?mm++:void 0,o=$n(s);return i!==void 0&&o!==void 0&&(o._x_schedulerPriority={el:e,order:i}),e._x_effects||(e._x_effects=new Set,e._x_runEffects=()=>{e._x_effects.forEach(a=>a())}),e._x_effects.add(o),t=()=>{o!==void 0&&(e._x_effects.delete(o),vs(o))},o},()=>{t()}]}function ih(e,t){let n=!0,s,r,i=$n(()=>{let o=e(),a=JSON.stringify(o);if(!n&&(typeof o=="object"||o!==s)){let c=typeof s=="object"?JSON.parse(r):s;queueMicrotask(()=>{t(o,c)})}s=o,r=a,n=!1});return()=>{Ra(i),vs(i)}}async function ym(e){lm();try{await e(),await Promise.resolve()}finally{um()}}var oh=[],ah=[],ch=[];function wm(e){ch.push(e)}function $a(e,t){typeof t=="function"?(e._x_cleanups||(e._x_cleanups=[]),e._x_cleanups.push(t)):(t=e,ah.push(t))}function lh(e){oh.push(e)}function uh(e,t,n){e._x_attributeCleanups||(e._x_attributeCleanups={}),e._x_attributeCleanups[t]||(e._x_attributeCleanups[t]=[]),e._x_attributeCleanups[t].push(n)}function hh(e,t){e._x_attributeCleanups&&Object.entries(e._x_attributeCleanups).forEach(([n,s])=>{(t===void 0||t.includes(n))&&(s.forEach(r=>r()),delete e._x_attributeCleanups[n])})}function _m(e){var t,n;for((t=e._x_effects)==null||t.forEach(Ra);(n=e._x_cleanups)!=null&&n.length;)e._x_cleanups.pop()()}var Oi=new MutationObserver(Ni),Ba=!1;function Va(){Oi.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Ba=!0}function dh(){Cm(),Oi.disconnect(),Ba=!1}var hn=[];function Cm(){let e=Oi.takeRecords();hn.push(()=>e.length>0&&Ni(e));let t=hn.length;queueMicrotask(()=>{if(hn.length===t)for(;hn.length>0;)hn.shift()()})}function xm(){for(;hn.length>0;)hn.shift()();let e=Oi.takeRecords();e.length>0&&Ni(e)}function vt(e){if(!Ba)return e();dh();try{return e()}finally{Va()}}var qa=!1,li=[];function Sm(){qa=!0}function Am(){qa=!1,Ni(li),li=[]}function Ni(e){if(qa){li=li.concat(e);return}let t=[],n=new Set,s=new Map,r=new Map;for(let i=0;i<e.length;i++)if(!e[i].target._x_ignoreMutationObserver&&(e[i].type==="childList"&&(e[i].removedNodes.forEach(o=>{o.nodeType===1&&o._x_marker&&n.add(o)}),e[i].addedNodes.forEach(o=>{if(o.nodeType===1){if(n.has(o)){n.delete(o);return}o._x_marker||t.push(o)}})),e[i].type==="attributes")){let o=e[i].target,a=e[i].attributeName,c=e[i].oldValue,l=()=>{s.has(o)||s.set(o,[]),s.get(o).push({name:a,value:o.getAttribute(a)})},u=()=>{r.has(o)||r.set(o,[]),r.get(o).push(a)};o.hasAttribute(a)&&c===null?l():o.hasAttribute(a)?(u(),l()):u()}r.forEach((i,o)=>{hh(o,i)}),s.forEach((i,o)=>{oh.forEach(a=>a(o,i))});for(let i of n)t.some(o=>o.contains(i))||ah.forEach(o=>o(i));for(let i of t)i.isConnected&&ch.forEach(o=>o(i));t=null,n=null,s=null,r=null}function fh(e){return Sn(xn(e))}function dr(e,t,n){return e._x_dataStack=[t,...xn(n||e)],()=>{e._x_dataStack=e._x_dataStack.filter(s=>s!==t)}}function xn(e){return e._x_dataStack?e._x_dataStack:typeof ShadowRoot=="function"&&e instanceof ShadowRoot?xn(e.host):e.parentNode?xn(e.parentNode):[]}function Sn(e){return new Proxy({objects:e},Tm)}function ph(e,t){return e===null||e===Object.prototype?null:Object.prototype.hasOwnProperty.call(e,t)?e:ph(Object.getPrototypeOf(e),t)}var Tm={ownKeys({objects:e}){return Array.from(new Set(e.flatMap(t=>Object.keys(t))))},has({objects:e},t){return t==Symbol.unscopables?!1:e.some(n=>Object.prototype.hasOwnProperty.call(n,t)||Reflect.has(n,t))},get({objects:e},t,n){return t=="toJSON"?km:Reflect.get(e.find(s=>Reflect.has(s,t))||{},t,n)},set({objects:e},t,n,s){let r;for(const o of e)if(r=ph(o,t),r)break;r||(r=e[e.length-1]);const i=Object.getOwnPropertyDescriptor(r,t);return i!=null&&i.set&&(i!=null&&i.get)?i.set.call(s,n)||!0:Reflect.set(r,t,n)}};function km(){return Reflect.ownKeys(this).reduce((t,n)=>(t[n]=Reflect.get(this,n),t),{})}function ja(e,t=()=>{}){let n=r=>typeof r=="object"&&!Array.isArray(r)&&r!==null,s=(r,i="")=>{Object.entries(Object.getOwnPropertyDescriptors(r)).forEach(([o,{value:a,enumerable:c}])=>{if(c===!1||a===void 0||typeof a=="object"&&a!==null&&a.__v_skip)return;let l=i===""?o:`${i}.${o}`;typeof a=="object"&&a!==null&&a._x_interceptor?r[o]=a.initialize(e,l,o,t):n(a)&&a!==r&&!(a instanceof Element)&&s(a,l)})};return s(e)}function mh(e,t=()=>{}){let n={initialValue:void 0,_x_interceptor:!0,initialize(s,r,i,o){return e(this.initialValue,()=>Em(s,r),a=>Uo(s,r,a),r,i,o)}};return t(n),s=>{if(typeof s=="object"&&s!==null&&s._x_interceptor){let r=n.initialize.bind(n);n.initialize=(i,o,a,c)=>{let l=s.initialize(i,o,a,c);return n.initialValue=l,r(i,o,a,c)}}else n.initialValue=s;return n}}function Em(e,t){return t.split(".").reduce((n,s)=>n[s],e)}function Uo(e,t,n){if(typeof t=="string"&&(t=t.split(".")),t.length===1)e[t[0]]=n;else{if(t.length===0)throw error;return e[t[0]]||(e[t[0]]={}),Uo(e[t[0]],t.slice(1),n)}}var gh={};function ue(e,t){gh[e]=t}function Xs(e,t){let n=Mm(t);return Object.entries(gh).forEach(([s,r])=>{Object.defineProperty(e,`$${s}`,{get(){return r(t,n)},enumerable:!1})}),e}function Mm(e){let[t,n]=xh(e),s={interceptor:mh,...t};return $a(e,n),s}function Im(e,t,n,...s){try{return n(...s)}catch(r){as(r,e,t)}}function as(...e){return vh(...e)}var vh=Lm;function Fm(e){vh=e}function Lm(e,t,n=void 0){e=Object.assign(e??{message:"No error message given."},{el:t,expression:n}),console.warn(`Alpine Expression Error: ${e.message}

${n?'Expression: "'+n+`"

`:""}`,t),setTimeout(()=>{throw e},0)}var rs=!0;function bh(e){let t=rs;rs=!1;let n=e();return rs=t,n}function bn(e,t,n={}){let s;return Pt(e,t)(r=>s=r,n),s}function Pt(...e){return yh(...e)}var yh=()=>{};function Om(e){yh=e}var wh;function Nm(e){wh=e}function Dm(e,t){let n={};Xs(n,e);let s=[n,...xn(e)],r=typeof t=="function"?zm(s,t):Rm(s,t,e);return Im.bind(null,e,t,r)}function zm(e,t){return(n=()=>{},{scope:s={},params:r=[],context:i}={})=>{if(!rs){Ks(n,t,Sn([s,...e]),r);return}let o=t.apply(Sn([s,...e]),r);Ks(n,o)}}var mo={};function Pm(e,t){if(mo[e])return mo[e];let n=Object.getPrototypeOf(async function(){}).constructor,s=/^[\n\s]*if.*\(.*\)/.test(e.trim())||/^(let|const)\s/.test(e.trim())?`(async()=>{ ${e} })()`:e,i=(()=>{try{let o=new n(["__self","scope"],`with (scope) { __self.result = ${s} }; __self.finished = true; return __self.result;`);return Object.defineProperty(o,"name",{value:`[Alpine] ${e}`}),o}catch(o){return as(o,t,e),Promise.resolve()}})();return mo[e]=i,i}function Rm(e,t,n){let s=Pm(t,n);return(r=()=>{},{scope:i={},params:o=[],context:a}={})=>{s.result=void 0,s.finished=!1;let c=Sn([i,...e]);if(typeof s=="function"){let l=s.call(a,s,c).catch(u=>as(u,n,t));s.finished?(Ks(r,s.result,c,o,n),s.result=void 0):l.then(u=>{Ks(r,u,c,o,n)}).catch(u=>as(u,n,t)).finally(()=>s.result=void 0)}}}function Ks(e,t,n,s,r){if(rs&&typeof t=="function"){let i=t.apply(n,s);i instanceof Promise?i.then(o=>Ks(e,o,n,s)).catch(o=>as(o,r,t)):e(i)}else typeof t=="object"&&t instanceof Promise?t.then(i=>e(i)):e(t)}function $m(...e){return wh(...e)}function Bm(e,t,n={}){let s={};Xs(s,e);let r=[s,...xn(e)],i=Sn([n.scope??{},...r]),o=n.params??[];if(t.includes("await")){let a=Object.getPrototypeOf(async function(){}).constructor,c=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(async()=>{ ${t} })()`:t;return new a(["scope"],`with (scope) { let __result = ${c}; return __result }`).call(n.context,i)}else{let a=/^[\n\s]*if.*\(.*\)/.test(t.trim())||/^(let|const)\s/.test(t.trim())?`(()=>{ ${t} })()`:t,l=new Function(["scope"],`with (scope) { let __result = ${a}; return __result }`).call(n.context,i);return typeof l=="function"&&rs?l.apply(i,o):l}}var Wa="x-";function An(e=""){return Wa+e}function Vm(e){Wa=e}var ui={};function xt(e,t){return ui[e]=t,{before(n){if(!ui[n]){console.warn(String.raw`Cannot find directive \`${n}\`. \`${e}\` will use the default order of execution`);return}const s=fn.indexOf(n);fn.splice(s>=0?s:fn.indexOf("DEFAULT"),0,e)}}}function qm(e){return Object.keys(ui).includes(e)}function Di(e,t,n){if(t=Array.from(t),e._x_virtualDirectives){let i=Object.entries(e._x_virtualDirectives).map(([a,c])=>({name:a,value:c})),o=_h(i);i=i.map(a=>o.find(c=>c.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),t=t.concat(i)}let s={};return t.map(Th((i,o)=>s[i]=o)).filter(Eh).map(Um(s,n)).sort(Gm).map(i=>Wm(e,i))}function _h(e){return Array.from(e).map(Th()).filter(t=>!Eh(t))}var Go=!1,Ns=new Map,Ch=Symbol();function jm(e){Go=!0;let t=Symbol();Ch=t,Ns.set(t,[]);let n=()=>{for(;Ns.get(t).length;)Ns.get(t).shift()();Ns.delete(t)},s=()=>{Go=!1,n()};e(n),s()}function xh(e){let t=[],n=a=>t.push(a),[s,r]=bm(e);return t.push(r),[{Alpine:bs,effect:s,cleanup:n,evaluateLater:Pt.bind(Pt,e),evaluate:bn.bind(bn,e)},()=>t.forEach(a=>a())]}function Wm(e,t){let n=()=>{},s=ui[t.type]||n,[r,i]=xh(e);uh(e,t.original,i);let o=()=>{e._x_ignore||e._x_ignoreSelf||(s.inline&&s.inline(e,t,r),s=s.bind(s,e,t,r),Go?Ns.get(Ch).push(s):s())};return o.runCleanups=i,o}var Sh=(e,t)=>({name:n,value:s})=>(n.startsWith(e)&&(n=n.replace(e,t)),{name:n,value:s}),Ah=e=>e;function Th(e=()=>{}){return({name:t,value:n})=>{let{name:s,value:r}=kh.reduce((i,o)=>o(i),{name:t,value:n});return s!==t&&e(s,t),{name:s,value:r}}}var kh=[];function Ua(e){kh.push(e)}function Eh({name:e}){return Mh().test(e)}var Mh=()=>new RegExp(`^${Wa}([^:^.]+)\\b`);function Um(e,t){return({name:n,value:s})=>{n===s&&(s="");let r=n.match(Mh()),i=n.match(/:([a-zA-Z0-9\-_:]+)/),o=n.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],a=t||e[n]||n;return{type:r?r[1]:null,value:i?i[1]:null,modifiers:o.map(c=>c.replace(".","")),expression:s,original:a}}}var Ho="DEFAULT",fn=["ignore","ref","id","data","anchor","bind","init","for","model","modelable","transition","show","if",Ho,"teleport"];function Gm(e,t){let n=fn.indexOf(e.type)===-1?Ho:e.type,s=fn.indexOf(t.type)===-1?Ho:t.type;return fn.indexOf(n)-fn.indexOf(s)}function Tn(e,t){if(typeof ShadowRoot=="function"&&e instanceof ShadowRoot){Array.from(e.children).forEach(r=>Tn(r,t));return}let n=!1;if(t(e,()=>n=!0),n)return;let s=e.firstElementChild;for(;s;)Tn(s,t),s=s.nextElementSibling}var Le=!1;function ze(e,t=()=>{}){return(...n)=>Le?t(...n):e(...n)}function Hm(e){return(...t)=>Le&&e(...t)}var Ih=[];function fr(e){Ih.push(e)}function Ym(e,t){Ih.forEach(n=>n(e,t)),Le=!0,Fh(()=>{be(t,(n,s)=>{s(n,()=>{})})}),Le=!1}var Yo=!1;function Xm(e,t){t._x_dataStack||(t._x_dataStack=e._x_dataStack),Le=!0,Yo=!0,Fh(()=>{Km(t)}),Le=!1,Yo=!1}function Km(e){let t=!1;be(e,(s,r)=>{Tn(s,(i,o)=>{if(t&&n0(i))return o();t=!0,r(i,o)})})}function Fh(e){let t=$n;yl((n,s)=>{let r=t(n);return vs(r),()=>{}}),e(),yl(t)}var zi=0;function Zm(e,t){let n=e._x_deferInit;n||(n=e._x_deferInit={pending:0,ownsIgnore:!e._x_ignore,queuedAttributes:new Map},n.ownsIgnore&&(e._x_ignore=!0),zi++),n.pending++,Promise.resolve(t).catch(s=>{try{as(s,e)}catch(r){setTimeout(()=>{throw r},0)}}).then(()=>Qm(e,n))}function Qm(e,t){t.pending--,!(t.pending>0)&&(xm(),!(t.pending>0)&&e._x_deferInit===t&&(delete e._x_deferInit,t.ownsIgnore&&delete e._x_ignore,zi--,e.isConnected&&(t0(t),be(e))))}function Jm(e,t){if(zi===0)return!1;let n=Jt(e,s=>s._x_deferInit);return n?(Lh(n._x_deferInit,e,t.map(({name:s})=>s)),!0):!1}function Lh(e,t,n){let s=e.queuedAttributes.get(t);(!s||s.marker!==t._x_marker)&&(s={marker:t._x_marker,names:new Set},e.queuedAttributes.set(t,s)),n.forEach(r=>s.names.add(r))}function t0(e){e.queuedAttributes.forEach((t,n)=>{if(!n.isConnected||!n._x_marker||n._x_marker!==t.marker)return;let s=Jt(n,i=>i._x_deferInit);if(s){Lh(s._x_deferInit,n,Array.from(t.names));return}let r=Array.from(t.names).filter(i=>n.hasAttribute(i)).map(i=>({name:i,value:n.getAttribute(i)}));r.length!==0&&Di(n,r).forEach(i=>i())})}fr((e,t)=>{zi!==0&&(!e||e.nodeType!==1||!t||t.nodeType!==1||Jt(e,n=>n._x_deferInit)&&(t._x_ignore=!0))});function Rs(e,t,n={},s={}){return e.dispatchEvent(new CustomEvent(t,{detail:n,bubbles:!0,composed:!0,cancelable:!0,...s}))}function ve(e,...t){console.warn(`Alpine Warning: ${e}`,...t)}var wl=!1;function e0(){wl&&ve("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),wl=!0,document.body||ve("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Rs(document,"alpine:init"),Rs(document,"alpine:initializing"),Va(),wm(t=>be(t,Tn)),$a(t=>Bn(t)),lh((t,n)=>{Jm(t,n)||Di(t,n).forEach(s=>s())});let e=t=>!Pi(t.parentElement,!0);Array.from(document.querySelectorAll(Dh().join(","))).filter(e).forEach(t=>{be(t)}),Rs(document,"alpine:initialized"),setTimeout(()=>{i0()})}var Ga=[],Oh=[];function Nh(){return Ga.map(e=>e())}function Dh(){return Ga.concat(Oh).map(e=>e())}function zh(e){Ga.push(e)}function Ph(e){Oh.push(e)}function Pi(e,t=!1){return Jt(e,n=>{if((t?Dh():Nh()).some(r=>n.matches(r)))return!0})}function Jt(e,t){if(e){if(t(e))return e;if(e._x_teleportBack)return Jt(e._x_teleportBack,t);if(e.parentNode instanceof ShadowRoot)return Jt(e.parentNode.host,t);if(e.parentElement)return Jt(e.parentElement,t)}}function n0(e){return Nh().some(t=>e.matches(t))}var Rh=[];function s0(e){Rh.push(e)}var r0=1;function be(e,t=Tn,n=()=>{}){Jt(e,s=>s._x_ignore)||jm(()=>{t(e,(s,r)=>{s._x_marker||(n(s,r),Rh.forEach(i=>i(s,r)),Di(s,s.attributes).forEach(i=>i()),s._x_ignore||(s._x_marker=r0++),s._x_ignore&&r())})})}function Bn(e,t=Tn){t(e,n=>{_m(n),hh(n),delete n._x_marker})}function i0(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([t,n,s])=>{qm(n)||s.some(r=>{if(document.querySelector(r))return ve(`found "${r}", but missing ${t} plugin`),!0})})}var Xo=[],Ha=!1;function Ya(e=()=>{}){return queueMicrotask(()=>{Ha||setTimeout(()=>{Ko()})}),new Promise(t=>{Xo.push(()=>{e(),t()})})}function Ko(){for(Ha=!1;Xo.length;)Xo.shift()()}function o0(){Ha=!0}function Xa(e,t){return Array.isArray(t)?_l(e,t.join(" ")):typeof t=="object"&&t!==null?a0(e,t):typeof t=="function"?Xa(e,t()):_l(e,t)}function Zo(e){return e.split(/\s/).filter(Boolean)}function _l(e,t){let n=r=>Zo(r).filter(i=>!e.classList.contains(i)).filter(Boolean),s=r=>(e.classList.add(...r),()=>{e.classList.remove(...r)});return t=t===!0?t="":t||"",s(n(t))}function a0(e,t){let n=Object.entries(t).flatMap(([o,a])=>a?Zo(o):!1).filter(Boolean),s=Object.entries(t).flatMap(([o,a])=>a?!1:Zo(o)).filter(Boolean),r=[],i=[];return s.forEach(o=>{e.classList.contains(o)&&(e.classList.remove(o),i.push(o))}),n.forEach(o=>{e.classList.contains(o)||(e.classList.add(o),r.push(o))}),()=>{i.forEach(o=>e.classList.add(o)),r.forEach(o=>e.classList.remove(o))}}function Ri(e,t){return typeof t=="object"&&t!==null?c0(e,t):l0(e,t)}function c0(e,t){let n={};return Object.entries(t).forEach(([s,r])=>{n[s]=e.style[s],s.startsWith("--")||(s=u0(s)),e.style.setProperty(s,r)}),setTimeout(()=>{e.style.length===0&&e.removeAttribute("style")}),()=>{Ri(e,n)}}function l0(e,t){let n=e.getAttribute("style",t);return e.setAttribute("style",t),()=>{e.setAttribute("style",n||"")}}function u0(e){return e.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function Qo(e,t=()=>{}){let n=!1;return function(){n?t.apply(this,arguments):(n=!0,e.apply(this,arguments))}}xt("transition",(e,{value:t,modifiers:n,expression:s},{evaluate:r})=>{typeof s=="function"&&(s=r(s)),s!==!1&&(!s||typeof s=="boolean"?d0(e,n,t):h0(e,s,t))});function h0(e,t,n){$h(e,Xa,""),{enter:r=>{e._x_transition.enter.during=r},"enter-start":r=>{e._x_transition.enter.start=r},"enter-end":r=>{e._x_transition.enter.end=r},leave:r=>{e._x_transition.leave.during=r},"leave-start":r=>{e._x_transition.leave.start=r},"leave-end":r=>{e._x_transition.leave.end=r}}[n](t)}function d0(e,t,n){$h(e,Ri);let s=!t.includes("in")&&!t.includes("out")&&!n,r=s||t.includes("in")||["enter"].includes(n),i=s||t.includes("out")||["leave"].includes(n);t.includes("in")&&!s&&(t=t.filter((v,_)=>_<t.indexOf("out"))),t.includes("out")&&!s&&(t=t.filter((v,_)=>_>t.indexOf("out")));let o=!t.includes("opacity")&&!t.includes("scale"),a=o||t.includes("opacity"),c=o||t.includes("scale"),l=a?0:1,u=c?Is(t,"scale",95)/100:1,h=Is(t,"delay",0)/1e3,d=Is(t,"origin","center"),f="opacity, transform",p=Is(t,"duration",150)/1e3,m=Is(t,"duration",75)/1e3,g="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(e._x_transition.enter.during={transformOrigin:d,transitionDelay:`${h}s`,transitionProperty:f,transitionDuration:`${p}s`,transitionTimingFunction:g},e._x_transition.enter.start={opacity:l,transform:`scale(${u})`},e._x_transition.enter.end={opacity:1,transform:"scale(1)"}),i&&(e._x_transition.leave.during={transformOrigin:d,transitionDelay:`${h}s`,transitionProperty:f,transitionDuration:`${m}s`,transitionTimingFunction:g},e._x_transition.leave.start={opacity:1,transform:"scale(1)"},e._x_transition.leave.end={opacity:l,transform:`scale(${u})`})}function $h(e,t,n={}){e._x_transition||(e._x_transition={enter:{during:n,start:n,end:n},leave:{during:n,start:n,end:n},in(s=()=>{},r=()=>{}){Jo(e,t,{during:this.enter.during,start:this.enter.start,end:this.enter.end},s,r)},out(s=()=>{},r=()=>{}){Jo(e,t,{during:this.leave.during,start:this.leave.start,end:this.leave.end},s,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(e,t,n,s){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let i=()=>r(n);if(t){e._x_transition&&(e._x_transition.enter||e._x_transition.leave)?e._x_transition.enter&&(Object.entries(e._x_transition.enter.during).length||Object.entries(e._x_transition.enter.start).length||Object.entries(e._x_transition.enter.end).length)?e._x_transition.in(n):i():e._x_transition?e._x_transition.in(n):i();return}e._x_hidePromise=e._x_transition?new Promise((o,a)=>{e._x_transition.out(()=>{},()=>o(s)),e._x_transitioning&&e._x_transitioning.beforeCancel(()=>a({isFromCancelledTransition:!0}))}):Promise.resolve(s),queueMicrotask(()=>{let o=Bh(e);o?(o._x_hideChildren||(o._x_hideChildren=[]),o._x_hideChildren.push(e)):r(()=>{let a=c=>{let l=Promise.all([c._x_hidePromise,...(c._x_hideChildren||[]).map(a)]).then(([u])=>u==null?void 0:u());return delete c._x_hidePromise,delete c._x_hideChildren,l};a(e).catch(c=>{if(!c.isFromCancelledTransition)throw c})})})};function Bh(e){let t=e.parentNode;if(t)return t._x_hidePromise?t:Bh(t)}function Jo(e,t,{during:n,start:s,end:r}={},i=()=>{},o=()=>{}){if(e._x_transitioning&&e._x_transitioning.cancel(),Object.keys(n).length===0&&Object.keys(s).length===0&&Object.keys(r).length===0){i(),o();return}let a,c,l;f0(e,{start(){a=t(e,s)},during(){c=t(e,n)},before:i,end(){a(),l=t(e,r)},after:o,cleanup(){c(),l()}})}function f0(e,t){let n,s,r,i=Qo(()=>{vt(()=>{n=!0,s||t.before(),r||(t.end(),Ko()),t.after(),e.isConnected&&t.cleanup(),delete e._x_transitioning})});e._x_transitioning={beforeCancels:[],beforeCancel(o){this.beforeCancels.push(o)},cancel:Qo(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();i()}),finish:i},vt(()=>{t.start(),t.during()}),o0(),requestAnimationFrame(()=>{if(n)return;let o=Number(getComputedStyle(e).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,a=Number(getComputedStyle(e).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;o===0&&(o=Number(getComputedStyle(e).animationDuration.replace("s",""))*1e3),vt(()=>{t.before()}),s=!0,requestAnimationFrame(()=>{n||(vt(()=>{t.end()}),Ko(),setTimeout(e._x_transitioning.finish,o+a),r=!0)})})}function Is(e,t,n){if(e.indexOf(t)===-1)return n;const s=e[e.indexOf(t)+1];if(!s||t==="scale"&&isNaN(s))return n;if(t==="duration"||t==="delay"){let r=s.match(/([0-9]+)ms/);if(r)return r[1]}return t==="origin"&&["top","right","left","center","bottom"].includes(e[e.indexOf(t)+2])?[s,e[e.indexOf(t)+2]].join(" "):s}function Vh(e,t,n,s=[]){switch(e._x_bindings||(e._x_bindings=gs({})),e._x_bindings[t]=n,t=s.includes("camel")?_0(t):t,t){case"value":p0(e,n);break;case"style":g0(e,n);break;case"class":m0(e,n);break;case"selected":case"checked":v0(e,t,n);break;default:Ka(e,t,n);break}}function p0(e,t){if(Za(e))e.attributes.value===void 0&&(e.value=t);else if(hi(e))Number.isInteger(t)?e.value=t:!Array.isArray(t)&&typeof t!="boolean"&&![null,void 0].includes(t)?e.value=String(t):Array.isArray(t)?e.checked=t.some(n=>C0(n,e.value)):e.checked=!!t;else if(e.tagName==="SELECT")w0(e,t);else if(e.tagName==="OPTION")Ka(e,"value",t);else{if(e.value===t&&(typeof t!="object"||t===null))return;e.value=t===void 0?"":t}}function m0(e,t){e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedClasses=Xa(e,t)}function g0(e,t){e._x_undoAddedStyles&&e._x_undoAddedStyles(),e._x_undoAddedStyles=Ri(e,t)}function v0(e,t,n){Ka(e,t,n),y0(e,t,n)}function Ka(e,t,n){[null,void 0,!1].includes(n)&&S0(t)?e.removeAttribute(t):(qh(t)&&(n=t),A0(n)&&(n=JSON.stringify(n)),b0(e,t,n))}function b0(e,t,n){e.getAttribute(t)!=n&&e.setAttribute(t,n)}function y0(e,t,n){e[t]!==n&&(e[t]=n)}function w0(e,t){const n=[].concat(t).map(s=>s+"");Array.from(e.options).forEach(s=>{s.selected=n.includes(s.value)})}function _0(e){return e.toLowerCase().replace(/-(\w)/g,(t,n)=>n.toUpperCase())}function C0(e,t){return e==t}function Xr(e){return[1,"1","true","on","yes",!0].includes(e)?!0:[0,"0","false","off","no",!1].includes(e)?!1:e?!!e:null}var x0=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function qh(e){return x0.has(e)}function S0(e){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(e)}function A0(e){return typeof e=="object"&&e!==null}function T0(e,t,n){return e._x_bindings&&e._x_bindings[t]!==void 0?e._x_bindings[t]:jh(e,t,n)}function k0(e,t,n,s=!0){if(e._x_bindings&&e._x_bindings[t]!==void 0)return e._x_bindings[t];if(e._x_inlineBindings&&e._x_inlineBindings[t]!==void 0){let r=e._x_inlineBindings[t];return r.extract=s,bh(()=>bn(e,r.expression))}return jh(e,t,n)}function jh(e,t,n){let s=e.getAttribute(t);return s===null?typeof n=="function"?n():n:s===""?!0:qh(t)?!![t,"true"].includes(s):s}function hi(e){return e.type==="checkbox"||e.localName==="ui-checkbox"||e.localName==="ui-switch"}function Za(e){return e.type==="radio"||e.localName==="ui-radio"}function Wh(e,t){let n;return function(){const s=this,r=arguments,i=function(){n=null,e.apply(s,r)};clearTimeout(n),n=setTimeout(i,t)}}function Uh(e,t){let n;return function(){let s=this,r=arguments;n||(e.apply(s,r),n=!0,setTimeout(()=>n=!1,t))}}function Gh({get:e,set:t},{get:n,set:s}){let r=!0,i,o=$n(()=>{let a=e(),c=n();if(r)s(go(a)),r=!1;else{let l=JSON.stringify(a),u=JSON.stringify(c);l!==i?s(go(a)):l!==u&&t(go(c))}i=JSON.stringify(e()),JSON.stringify(n())});return()=>{Ra(o),vs(o)}}function go(e){return typeof e=="object"?JSON.parse(JSON.stringify(e)):e}function E0(e){(Array.isArray(e)?e:[e]).forEach(n=>n(bs))}var Te={},Cl=!1;function M0(e,t){if(Cl||(Te=gs(Te),Cl=!0),t===void 0)return Te[e];Te[e]=t,typeof t=="object"&&t!==null&&t._x_interceptor?Te[e]=t.initialize(Te,e,e,()=>{}):ja(Te[e]),typeof t=="object"&&t!==null&&t.hasOwnProperty("init")&&typeof t.init=="function"&&Te[e].init()}function I0(){return Te}var Hh={};function F0(e,t){let n=typeof t!="function"?()=>t:t;return e instanceof Element?Yh(e,n()):(Hh[e]=n,()=>{})}function L0(e){return Object.entries(Hh).forEach(([t,n])=>{Object.defineProperty(e,t,{get(){return(...s)=>n(...s)}})}),e}function Yh(e,t,n){let s=[];for(;s.length;)s.pop()();let r=Object.entries(t).map(([o,a])=>({name:o,value:a})),i=_h(r);return r=r.map(o=>i.find(a=>a.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),Di(e,r,n).map(o=>{s.push(o.runCleanups),o()}),()=>{for(;s.length;)s.pop()()}}var Xh={};function O0(e,t){Xh[e]=t}function N0(e,t){return Object.entries(Xh).forEach(([n,s])=>{Object.defineProperty(e,n,{get(){return(...r)=>s.bind(t)(...r)},enumerable:!1})}),e}var D0={get reactive(){return gs},get release(){return vs},get effect(){return $n},get raw(){return rh},get transaction(){return ym},version:"3.17.5",flushAndStopDeferringMutations:Am,dontAutoEvaluateFunctions:bh,disableEffectScheduling:gm,startObservingMutations:Va,stopObservingMutations:dh,setReactivityEngine:vm,onAttributeRemoved:uh,onAttributesAdded:lh,closestDataStack:xn,skipDuringClone:ze,onlyDuringClone:Hm,addRootSelector:zh,addInitSelector:Ph,setErrorHandler:Fm,interceptClone:fr,addScopeToNode:dr,deferMutations:Sm,mapAttributes:Ua,evaluateLater:Pt,interceptInit:s0,initInterceptors:ja,injectMagics:Xs,setEvaluator:Om,setRawEvaluator:Nm,mergeProxies:Sn,extractProp:k0,findClosest:Jt,onElRemoved:$a,closestRoot:Pi,destroyTree:Bn,interceptor:mh,transition:Jo,setStyles:Ri,mutateDom:vt,deferInit:Zm,directive:xt,entangle:Gh,throttle:Uh,debounce:Wh,evaluate:bn,evaluateRaw:$m,initTree:be,nextTick:Ya,prefixed:An,prefix:Vm,plugin:E0,magic:ue,store:M0,start:e0,clone:Xm,cloneNode:Ym,bound:T0,$data:fh,watch:ih,walk:Tn,data:O0,bind:F0},bs=D0;function z0(e){const t=Object.create(null);for(const n of e.split(","))t[n]=1;return n=>n in t}var Zs=Object.assign,P0=Object.prototype.hasOwnProperty,ta=(e,t)=>P0.call(e,t),Qs=Array.isArray,$s=e=>Kh(e)==="[object Map]",R0=e=>typeof e=="string",pr=e=>typeof e=="symbol",Js=e=>e!==null&&typeof e=="object",$0=Object.prototype.toString,Kh=e=>$0.call(e),Zh=e=>Kh(e).slice(8,-1),Qa=e=>R0(e)&&e!=="NaN"&&e[0]!=="-"&&""+parseInt(e,10)===e,B0=e=>{const t=Object.create(null);return n=>t[n]||(t[n]=e(n))},V0=B0(e=>e.charAt(0).toUpperCase()+e.slice(1)),dn=(e,t)=>!Object.is(e,t);function kn(e,...t){console.warn(`[Vue warn] ${e}`,...t)}var et,vo=new WeakSet,xl=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,vo.has(this)&&(vo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||q0(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Sl(this),Jh(this);const e=et,t=oe;et=this,oe=!0;try{return this.fn()}finally{et!==this&&kn("Active effect was not restored correctly - this is likely a Vue internal bug."),td(this),et=e,oe=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ec(e);this.deps=this.depsTail=void 0,Sl(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?vo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ea(this)&&this.run()}get dirty(){return ea(this)}},Qh=0,Bs,Vs;function q0(e,t=!1){if(e.flags|=8,t){e.next=Vs,Vs=e;return}e.next=Bs,Bs=e}function Ja(){Qh++}function tc(){if(--Qh>0)return;if(Vs){let t=Vs;for(Vs=void 0;t;){const n=t.next;t.next=void 0,t.flags&=-9,t=n}}let e;for(;Bs;){let t=Bs;for(Bs=void 0;t;){const n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(s){e||(e=s)}t=n}}if(e)throw e}function Jh(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function td(e){let t,n=e.depsTail,s=n;for(;s;){const r=s.prevDep;s.version===-1?(s===n&&(n=r),ec(s),W0(s)):t=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r}e.deps=t,e.depsTail=n}function ea(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(j0(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function j0(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===di)||(e.globalVersion=di,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ea(e))))return;e.flags|=2;const t=e.dep,n=et,s=oe;et=e,oe=!0;try{Jh(e);const r=e.fn(e._value);(t.version===0||dn(r,e._value))&&(e.flags|=128,e._value=r,t.version++)}catch(r){throw t.version++,r}finally{et=n,oe=s,td(e),e.flags&=-3}}function ec(e,t=!1){const{dep:n,prevSub:s,nextSub:r}=e;if(s&&(s.nextSub=r,e.prevSub=void 0),r&&(r.prevSub=s,e.nextSub=void 0),n.subsHead===e&&(n.subsHead=r),n.subs===e&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let i=n.computed.deps;i;i=i.nextDep)ec(i,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function W0(e){const{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}function U0(e,t){e.effect instanceof xl&&(e=e.effect.fn);const n=new xl(e);t&&Zs(n,t);try{n.run()}catch(r){throw n.stop(),r}const s=n.run.bind(n);return s.effect=n,s}function G0(e){e.effect.stop()}var oe=!0,ed=[];function H0(){ed.push(oe),oe=!1}function Y0(){const e=ed.pop();oe=e===void 0?!0:e}function Sl(e){const{cleanup:t}=e;if(e.cleanup=void 0,t){const n=et;et=void 0;try{t()}finally{et=n}}}var di=0,X0=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},K0=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0,this.subsHead=void 0}track(e){if(!et||!oe||et===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==et)t=this.activeLink=new X0(et,this),et.deps?(t.prevDep=et.depsTail,et.depsTail.nextDep=t,et.depsTail=t):et.deps=et.depsTail=t,nd(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const n=t.nextDep;n.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=n),t.prevDep=et.depsTail,t.nextDep=void 0,et.depsTail.nextDep=t,et.depsTail=t,et.deps===t&&(et.deps=n)}return et.onTrack&&et.onTrack(Zs({effect:et},e)),t}trigger(e){this.version++,di++,this.notify(e)}notify(e){Ja();try{for(let t=this.subsHead;t;t=t.nextSub)t.sub.onTrigger&&!(t.sub.flags&8)&&t.sub.onTrigger(Zs({effect:t.sub},e));for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{tc()}}};function nd(e){if(e.dep.sc++,e.sub.flags&4){const t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let s=t.deps;s;s=s.nextDep)nd(s)}const n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subsHead===void 0&&(e.dep.subsHead=e),e.dep.subs=e}}var na=new WeakMap,yn=Symbol("Object iterate"),sa=Symbol("Map keys iterate"),tr=Symbol("Array iterate");function Bt(e,t,n){if(oe&&et){let s=na.get(e);s||na.set(e,s=new Map);let r=s.get(n);r||(s.set(n,r=new K0),r.map=s,r.key=n),r.track({target:e,type:t,key:n})}}function We(e,t,n,s,r,i){const o=na.get(e);if(!o){di++;return}const a=c=>{c&&c.trigger({target:e,type:t,key:n,newValue:s,oldValue:r,oldTarget:i})};if(Ja(),t==="clear")o.forEach(a);else{const c=Qs(e),l=c&&Qa(n);if(c&&n==="length"){const u=Number(s);o.forEach((h,d)=>{(d==="length"||d===tr||!pr(d)&&d>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),l&&a(o.get(tr)),t){case"add":c?l&&a(o.get("length")):(a(o.get(yn)),$s(e)&&a(o.get(sa)));break;case"delete":c||(a(o.get(yn)),$s(e)&&a(o.get(sa)));break;case"set":$s(e)&&a(o.get(yn));break}}tc()}function Hn(e){const t=rt(e);return t===e?t:(Bt(t,"iterate",tr),Mn(e)?t:t.map(In))}function nc(e){return Bt(e=rt(e),"iterate",tr),e}function me(e,t){return En(e)?ld(e)?er(In(t)):er(t):In(t)}var Z0={__proto__:null,[Symbol.iterator](){return bo(this,Symbol.iterator,e=>me(this,e))},concat(...e){return Hn(this).concat(...e.map(t=>Qs(t)?Hn(t):t))},entries(){return bo(this,"entries",e=>(e[1]=me(this,e[1]),e))},every(e,t){return Se(this,"every",e,t,void 0,arguments)},filter(e,t){return Se(this,"filter",e,t,n=>n.map(s=>me(this,s)),arguments)},find(e,t){return Se(this,"find",e,t,n=>me(this,n),arguments)},findIndex(e,t){return Se(this,"findIndex",e,t,void 0,arguments)},findLast(e,t){return Se(this,"findLast",e,t,n=>me(this,n),arguments)},findLastIndex(e,t){return Se(this,"findLastIndex",e,t,void 0,arguments)},forEach(e,t){return Se(this,"forEach",e,t,void 0,arguments)},includes(...e){return yo(this,"includes",e)},indexOf(...e){return yo(this,"indexOf",e)},join(e){return Hn(this).join(e)},lastIndexOf(...e){return yo(this,"lastIndexOf",e)},map(e,t){return Se(this,"map",e,t,void 0,arguments)},pop(){return Fs(this,"pop")},push(...e){return Fs(this,"push",e)},reduce(e,...t){return Al(this,"reduce",e,t)},reduceRight(e,...t){return Al(this,"reduceRight",e,t)},shift(){return Fs(this,"shift")},some(e,t){return Se(this,"some",e,t,void 0,arguments)},splice(...e){return Fs(this,"splice",e)},toReversed(){return Hn(this).toReversed()},toSorted(e){return Hn(this).toSorted(e)},toSpliced(...e){return Hn(this).toSpliced(...e)},unshift(...e){return Fs(this,"unshift",e)},values(){return bo(this,"values",e=>me(this,e))}};function bo(e,t,n){const s=nc(e),r=s[t]();return s!==e&&!Mn(e)&&(r._next=r.next,r.next=()=>{const i=r._next();return i.done||(i.value=n(i.value)),i}),r}var Q0=Array.prototype;function Se(e,t,n,s,r,i){const o=nc(e),a=o!==e&&!Mn(e),c=o[t];if(c!==Q0[t]){const h=c.apply(e,i);return a?In(h):h}let l=n;o!==e&&(a?l=function(h,d){return n.call(this,me(e,h),d,e)}:n.length>2&&(l=function(h,d){return n.call(this,h,d,e)}));const u=c.call(o,l,s);return a&&r?r(u):u}function Al(e,t,n,s){const r=nc(e),i=r!==e&&!Mn(e);let o=n,a=!1;r!==e&&(i?(a=s.length===0,o=function(l,u,h){return a&&(a=!1,l=me(e,l)),n.call(this,l,me(e,u),h,e)}):n.length>3&&(o=function(l,u,h){return n.call(this,l,u,h,e)}));const c=r[t](o,...s);return a?me(e,c):c}function yo(e,t,n){const s=rt(e);Bt(s,"iterate",tr);const r=s[t](...n);return(r===-1||r===!1)&&d1(n[0])?(n[0]=rt(n[0]),s[t](...n)):r}function Fs(e,t,n=[]){H0(),Ja();const s=rt(e)[t].apply(e,n);return tc(),Y0(),s}var J0=z0("__proto__,__v_isRef,__isVue"),sd=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!=="arguments"&&e!=="caller").map(e=>Symbol[e]).filter(pr));function t1(e){pr(e)||(e=String(e));const t=rt(this);return Bt(t,"has",e),t.hasOwnProperty(e)}var rd=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(t==="__v_isReactive")return!s;if(t==="__v_isReadonly")return s;if(t==="__v_isShallow")return r;if(t==="__v_raw")return n===(s?r?u1:ad:r?l1:od).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;const i=Qs(e);if(!s){let a;if(i&&(a=Z0[t]))return a;if(t==="hasOwnProperty")return t1}const o=Reflect.get(e,t,qs(e)?e:n);if((pr(t)?sd.has(t):J0(t))||(s||Bt(e,"get",t),r))return o;if(qs(o)){const a=i&&Qa(t)?o:o.value;return s&&Js(a)?ra(a):a}return Js(o)?s?ra(o):sc(o):o}},e1=class extends rd{constructor(e=!1){super(!1,e)}set(e,t,n,s){let r=e[t];const i=Qs(e)&&Qa(t);if(!this._isShallow){const c=En(r);if(!Mn(n)&&!En(n)&&(r=rt(r),n=rt(n)),!i&&qs(r)&&!qs(n))return c?(kn(`Set operation on key "${String(t)}" failed: target is readonly.`,e[t]),!0):(r.value=n,!0)}const o=i?Number(t)<e.length:ta(e,t),a=Reflect.set(e,t,n,qs(e)?e:s);return e===rt(s)&&a&&(o?dn(n,r)&&We(e,"set",t,n,r):We(e,"add",t,n)),a}deleteProperty(e,t){const n=ta(e,t),s=e[t],r=Reflect.deleteProperty(e,t);return r&&n&&We(e,"delete",t,void 0,s),r}has(e,t){const n=Reflect.has(e,t);return(!pr(t)||!sd.has(t))&&Bt(e,"has",t),n}ownKeys(e){return Bt(e,"iterate",Qs(e)?"length":yn),Reflect.ownKeys(e)}},n1=class extends rd{constructor(e=!1){super(!0,e)}set(e,t){return kn(`Set operation on key "${String(t)}" failed: target is readonly.`,e),!0}deleteProperty(e,t){return kn(`Delete operation on key "${String(t)}" failed: target is readonly.`,e),!0}},s1=new e1,r1=new n1,Or=e=>Reflect.getPrototypeOf(e);function i1(e,t,n){return function(...s){const r=this.__v_raw,i=rt(r),o=$s(i),a=e==="entries"||e===Symbol.iterator&&o,c=e==="keys"&&o,l=r[e](...s),u=t?er:In;return!t&&Bt(i,"iterate",c?sa:yn),Zs(Object.create(l),{next(){const{value:h,done:d}=l.next();return d?{value:h,done:d}:{value:a?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function Nr(e){return function(...t){{const n=t[0]?`on key "${t[0]}" `:"";kn(`${V0(e)} operation ${n}failed: target is readonly.`,rt(this))}return e==="delete"?!1:e==="clear"?void 0:this}}function o1(e,t){const n={get(r){const i=this.__v_raw,o=rt(i),a=rt(r);e||(dn(r,a)&&Bt(o,"get",r),Bt(o,"get",a));const{has:c}=Or(o),l=e?er:In;if(c.call(o,r))return l(i.get(r));if(c.call(o,a))return l(i.get(a));i!==o&&i.get(r)},get size(){const r=this.__v_raw;return!e&&Bt(rt(r),"iterate",yn),r.size},has(r){const i=this.__v_raw,o=rt(i),a=rt(r);return e||(dn(r,a)&&Bt(o,"has",r),Bt(o,"has",a)),r===a?i.has(r):i.has(r)||i.has(a)},forEach(r,i){const o=this,a=o.__v_raw,c=rt(a),l=e?er:In;return!e&&Bt(c,"iterate",yn),a.forEach((u,h)=>r.call(i,l(u),l(h),o))}};return Zs(n,e?{add:Nr("add"),set:Nr("set"),delete:Nr("delete"),clear:Nr("clear")}:{add(r){const i=rt(this),o=Or(i),a=rt(r),c=!Mn(r)&&!En(r)?a:r;return o.has.call(i,c)||dn(r,c)&&o.has.call(i,r)||dn(a,c)&&o.has.call(i,a)||(i.add(c),We(i,"add",c,c)),this},set(r,i){!Mn(i)&&!En(i)&&(i=rt(i));const o=rt(this),{has:a,get:c}=Or(o);let l=a.call(o,r);l?Tl(o,a,r):(r=rt(r),l=a.call(o,r));const u=c.call(o,r);return o.set(r,i),l?dn(i,u)&&We(o,"set",r,i,u):We(o,"add",r,i),this},delete(r){const i=rt(this),{has:o,get:a}=Or(i);let c=o.call(i,r);c?Tl(i,o,r):(r=rt(r),c=o.call(i,r));const l=a?a.call(i,r):void 0,u=i.delete(r);return c&&We(i,"delete",r,void 0,l),u},clear(){const r=rt(this),i=r.size!==0,o=$s(r)?new Map(r):new Set(r),a=r.clear();return i&&We(r,"clear",void 0,void 0,o),a}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=i1(r,e)}),n}function id(e,t){const n=o1(e);return(s,r,i)=>r==="__v_isReactive"?!e:r==="__v_isReadonly"?e:r==="__v_raw"?s:Reflect.get(ta(n,r)&&r in s?n:s,r,i)}var a1={get:id(!1)},c1={get:id(!0)};function Tl(e,t,n){const s=rt(n);if(s!==n&&t.call(e,s)){const r=Zh(e);kn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var od=new WeakMap,l1=new WeakMap,ad=new WeakMap,u1=new WeakMap;function h1(e){switch(e){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function sc(e){return En(e)?e:cd(e,!1,s1,a1,od)}function ra(e){return cd(e,!0,r1,c1,ad)}function cd(e,t,n,s,r){if(!Js(e))return kn(`value cannot be made ${t?"readonly":"reactive"}: ${String(e)}`),e;if(e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;const i=r.get(e);if(i)return i;const o=h1(Zh(e));if(o===0)return e;const a=new Proxy(e,o===2?s:n);return r.set(e,a),a}function ld(e){return En(e)?ld(e.__v_raw):!!(e&&e.__v_isReactive)}function En(e){return!!(e&&e.__v_isReadonly)}function Mn(e){return!!(e&&e.__v_isShallow)}function d1(e){return e?!!e.__v_raw:!1}function rt(e){const t=e&&e.__v_raw;return t?rt(t):e}var In=e=>Js(e)?sc(e):e,er=e=>Js(e)?ra(e):e;function qs(e){return e?e.__v_isRef===!0:!1}ue("nextTick",()=>Ya);ue("dispatch",e=>Rs.bind(Rs,e));ue("watch",(e,{evaluateLater:t,cleanup:n})=>(s,r)=>{let i=t(s),a=ih(()=>{let c;return i(l=>c=l),c},r);n(a)});ue("store",I0);ue("data",e=>fh(e));ue("root",e=>Pi(e));ue("refs",e=>(e._x_refs_proxy||(e._x_refs_proxy=Sn(f1(e))),e._x_refs_proxy));function f1(e){let t=[];return Jt(e,n=>{n._x_refs&&t.push(n._x_refs)}),t}var wo={};function ud(e){return wo[e]||(wo[e]=0),++wo[e]}function p1(e,t){return Jt(e,n=>{if(n._x_ids&&n._x_ids[t])return!0})}function m1(e,t){e._x_ids||(e._x_ids={}),e._x_ids[t]||(e._x_ids[t]=ud(t))}ue("id",(e,{cleanup:t})=>(n,s=null)=>{let r=`${n}${s?`-${s}`:""}`;return g1(e,r,t,()=>{let i=p1(e,n),o=i?i._x_ids[n]:ud(n);return s?`${n}-${o}-${s}`:`${n}-${o}`})});fr((e,t)=>{e._x_id&&(t._x_id=e._x_id)});function g1(e,t,n,s){if(e._x_id||(e._x_id={}),e._x_id[t])return e._x_id[t];let r=s();return e._x_id[t]=r,n(()=>{delete e._x_id[t]}),r}ue("el",e=>e);hd("Focus","focus","focus");hd("Persist","persist","persist");function hd(e,t,n){ue(t,s=>ve(`You can't use [$${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${n}`,s))}xt("modelable",(e,{expression:t},{effect:n,evaluateLater:s,cleanup:r})=>{let i=s(t),o=()=>{let u;return i(h=>u=h),u},a=s(`${t} = __placeholder`),c=u=>a(()=>{},{scope:{__placeholder:u}}),l=o();c(l),queueMicrotask(()=>{if(!e._x_model)return;e._x_removeModelListeners.default();let u=e._x_model.get,h=e._x_model.setWithModifiers,d=Gh({get(){return u()},set(f){h(f)}},{get(){return o()},set(f){c(f)}});r(d)})});xt("teleport",(e,{modifiers:t,expression:n},{cleanup:s})=>{e.tagName.toLowerCase()!=="template"&&ve("x-teleport can only be used on a <template> tag",e);let r=kl(n),i=e.content.cloneNode(!0).firstElementChild;e._x_teleport=i,i._x_teleportBack=e,e.setAttribute("data-teleport-template",!0),i.setAttribute("data-teleport-target",!0),e._x_forwardEvents&&e._x_forwardEvents.forEach(a=>{i.addEventListener(a,c=>{c.stopPropagation(),e.dispatchEvent(new c.constructor(c.type,c))})}),dr(i,{},e);let o=(a,c,l)=>{l.includes("prepend")?c.parentNode.insertBefore(a,c):l.includes("append")?c.parentNode.insertBefore(a,c.nextSibling):c.appendChild(a)};vt(()=>{ze(()=>{o(i,r,t),be(i)})()}),e._x_teleportPutBack=()=>{let a=kl(n);vt(()=>{o(e._x_teleport,a,t)})},s(()=>vt(()=>{i.remove(),Bn(i)}))});var v1=document.createElement("div");function kl(e){let t=ze(()=>document.querySelector(e),()=>v1)();return t||ve(`Cannot find x-teleport element for selector: "${e}"`),t}var dd=()=>{};dd.inline=(e,{modifiers:t},{cleanup:n})=>{t.includes("self")?e._x_ignoreSelf=!0:e._x_ignore=!0,n(()=>{t.includes("self")?delete e._x_ignoreSelf:delete e._x_ignore})};xt("ignore",dd);xt("effect",ze((e,{expression:t},{effect:n})=>{n(Pt(e,t))}));function Kn(e,t,n,s){let r=e,i=c=>s(c),o={},a=(c,l)=>u=>l(c,u);return n.includes("dot")&&(t=b1(t)),n.includes("camel")&&(t=y1(t)),n.includes("capture")&&(o.capture=!0),n.includes("window")&&(r=window),n.includes("document")&&(r=document),n.includes("passive")&&(o.passive=n[n.indexOf("passive")+1]!=="false"),i=fd(n,i),n.includes("prevent")&&(i=a(i,(c,l)=>{l.preventDefault(),c(l)})),n.includes("stop")&&(i=a(i,(c,l)=>{l.stopPropagation(),c(l)})),n.includes("once")&&(i=a(i,(c,l)=>{c(l),r.removeEventListener(t,i,o)})),(n.includes("away")||n.includes("outside"))&&(r=document,i=a(i,(c,l)=>{e.contains(l.target)||l.target.isConnected!==!1&&(e.offsetWidth<1&&e.offsetHeight<1||e._x_isShown!==!1&&c(l))})),n.includes("self")&&(i=a(i,(c,l)=>{l.target===e&&c(l)})),t==="submit"&&(i=a(i,(c,l)=>{l.target._x_pendingModelUpdates&&l.target._x_pendingModelUpdates.forEach(u=>u()),c(l)})),(_1(t)||pd(t))&&(i=a(i,(c,l)=>{x1(l,n)||c(l)})),r.addEventListener(t,i,o),()=>{r.removeEventListener(t,i,o)}}function fd(e,t){if(e.includes("debounce")){let n=e[e.indexOf("debounce")+1]||"invalid-wait",s=fi(n.split("ms")[0])?Number(n.split("ms")[0]):250;t=Wh(t,s)}if(e.includes("throttle")){let n=e[e.indexOf("throttle")+1]||"invalid-wait",s=fi(n.split("ms")[0])?Number(n.split("ms")[0]):250;t=Uh(t,s)}return t}function b1(e){return e.replace(/-/g,".")}function y1(e){return e.toLowerCase().replace(/-(\w)/g,(t,n)=>n.toUpperCase())}function fi(e){return!Array.isArray(e)&&!isNaN(e)}function w1(e){return[" ","_"].includes(e)?e:e.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function _1(e){return["keydown","keyup"].includes(e)}function pd(e){return["contextmenu","click","mouse"].some(t=>e.includes(t))}var C1=["window","document","prevent","stop","once","capture","self","away","outside","passive","dot","camel","preserve-scroll","blur","change","lazy","number","boolean","trim","fill","unintrusive","parent"];function x1(e,t){let n=t.filter((i,o)=>i==="false"&&t[o-1]==="passive"?!1:!C1.includes(i));if(n.includes("debounce")){let i=n.indexOf("debounce");n.splice(i,fi((n[i+1]||"invalid-wait").split("ms")[0])?2:1)}if(n.includes("throttle")){let i=n.indexOf("throttle");n.splice(i,fi((n[i+1]||"invalid-wait").split("ms")[0])?2:1)}if(n.length===0||n.length===1&&El(e.key).includes(n[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(i=>n.includes(i));return n=n.filter(i=>!r.includes(i)),!(r.length>0&&r.filter(o=>((o==="cmd"||o==="super")&&(o="meta"),e[`${o}Key`])).length===r.length&&(pd(e.type)||El(e.key).includes(n[0])))}function El(e){if(!e)return[];e=w1(e);let t={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return t[e]=e,Object.keys(t).map(n=>{if(t[n]===e)return n}).filter(n=>n)}xt("model",(e,{modifiers:t,expression:n},{effect:s,cleanup:r})=>{let i=e;t.includes("parent")&&(i=Jt(e,m=>m!==e));let o=Pt(i,n),a;typeof n=="string"?a=Pt(i,`${n} = __placeholder`):typeof n=="function"&&typeof n()=="string"?a=Pt(i,`${n()} = __placeholder`):a=()=>{};let c=()=>{let m;return o(g=>m=g),Ml(m)?m.get():m},l=m=>{let g;o(v=>g=v),Ml(g)?g.set(m):a(()=>{},{scope:{__placeholder:m}})};typeof n=="string"&&e.type==="radio"&&vt(()=>{e.hasAttribute("name")||e.setAttribute("name",n)});let u=t.includes("change")||t.includes("lazy"),h=t.includes("blur"),d=t.includes("enter"),f=u||h||d,p;if(Le)p=()=>{};else if(f){let m=[],g=v=>l(Dr(e,t,v,c()));if(u&&m.push(Kn(e,"change",t,g)),h&&(m.push(Kn(e,"blur",t,g)),e.form)){let v=e.form,_=()=>g({target:e});v._x_pendingModelUpdates||(v._x_pendingModelUpdates=[]),v._x_pendingModelUpdates.push(_),r(()=>{v._x_pendingModelUpdates&&v._x_pendingModelUpdates.splice(v._x_pendingModelUpdates.indexOf(_),1)})}d&&m.push(Kn(e,"keydown",t,v=>{v.key==="Enter"&&g(v)})),p=()=>m.forEach(v=>v())}else{let m=e.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(e.type)?"change":"input";p=Kn(e,m,t,g=>{l(Dr(e,t,g,c()))})}if(t.includes("fill")&&([void 0,null,""].includes(c())||hi(e)&&Array.isArray(c())||e.tagName.toLowerCase()==="select"&&e.multiple)&&l(Dr(e,t,{target:e},c())),e._x_removeModelListeners||(e._x_removeModelListeners={}),e._x_removeModelListeners.default=p,r(()=>e._x_removeModelListeners.default()),e.form){let m=Kn(e.form,"reset",[],g=>{Ya(()=>e._x_model&&e._x_model.set(Dr(e,t,{target:e},c())))});r(()=>m())}if(e._x_model={get(){return c()},set(m){l(m)},setWithModifiers:fd(t,l)},e._x_forceModelUpdate=m=>{m===void 0&&typeof n=="string"&&n.match(/\./)&&(m=""),vt(()=>{hi(e)?Array.isArray(m)?e.checked=m.some(g=>g==e.value):e.checked=!!m:Za(e)?typeof m=="boolean"?e.checked=Xr(e.value)===m:e.checked=e.value==m:Vh(e,"value",m)})},e.tagName==="SELECT"){let m=new MutationObserver(()=>{e._x_forceModelUpdate(c())});m.observe(e,{childList:!0}),r(()=>m.disconnect())}s(()=>{let m=c();t.includes("unintrusive")&&document.activeElement.isSameNode(e)||e._x_forceModelUpdate(m)})});function Dr(e,t,n,s){return vt(()=>{if(n instanceof CustomEvent&&n.detail!==void 0)return n.detail!==null&&n.detail!==void 0?n.detail:n.target.value;if(hi(e))if(Array.isArray(s)){let r=null;return t.includes("number")?r=_o(n.target.value):t.includes("boolean")?r=Xr(n.target.value):r=n.target.value,n.target.checked?s.includes(r)?s:s.concat([r]):s.filter(i=>!S1(i,r))}else return n.target.checked;else{if(e.tagName.toLowerCase()==="select"&&e.multiple)return t.includes("number")?Array.from(n.target.selectedOptions).map(r=>{let i=r.value||r.text;return _o(i)}):t.includes("boolean")?Array.from(n.target.selectedOptions).map(r=>{let i=r.value||r.text;return Xr(i)}):Array.from(n.target.selectedOptions).map(r=>r.value||r.text);{let r;return Za(e)?n.target.checked?r=n.target.value:r=s:r=n.target.value,t.includes("number")?_o(r):t.includes("boolean")?Xr(r):t.includes("trim")?r.trim():r}}})}function _o(e){let t=e?parseFloat(e):null;return A1(t)?t:e}function S1(e,t){return e==t}function A1(e){return!Array.isArray(e)&&!isNaN(e)}function Ml(e){return e!==null&&typeof e=="object"&&typeof e.get=="function"&&typeof e.set=="function"}xt("cloak",e=>{if(Le)return e.removeAttribute(An("cloak"));queueMicrotask(()=>vt(()=>e.removeAttribute(An("cloak"))))});Ph(()=>`[${An("init")}]`);xt("init",ze((e,{expression:t},{evaluate:n})=>typeof t=="string"?!!t.trim()&&n(t,{},!1):n(t,{},!1)));xt("text",(e,{expression:t},{effect:n,evaluateLater:s})=>{let r=s(t);n(()=>{r(i=>{vt(()=>{e.textContent=i})})})});xt("html",(e,{expression:t},{effect:n,evaluateLater:s})=>{let r=s(t);n(()=>{r(i=>{vt(()=>{Array.from(e.children).forEach(o=>Bn(o)),e.innerHTML=i??"",e._x_ignoreSelf=!0,be(e),delete e._x_ignoreSelf})})},{priority:"structural"})});Ua(Sh(":",Ah(An("bind:"))));var md=(e,{value:t,modifiers:n,expression:s,original:r},{effect:i,cleanup:o})=>{if(!t){let c={};L0(c),Pt(e,s)(u=>{Yh(e,u,r)},{scope:c});return}if(t==="key")return T1(e,s);if(e._x_inlineBindings&&e._x_inlineBindings[t]&&e._x_inlineBindings[t].extract)return;let a=Pt(e,s);i(()=>a(c=>{c===void 0&&typeof s=="string"&&s.match(/\./)&&(c=""),vt(()=>Vh(e,t,c,n))})),o(()=>{e._x_undoAddedClasses&&e._x_undoAddedClasses(),e._x_undoAddedStyles&&e._x_undoAddedStyles()})};md.inline=(e,{value:t,modifiers:n,expression:s})=>{t&&(e._x_inlineBindings||(e._x_inlineBindings={}),e._x_inlineBindings[t]={expression:s,extract:!1})};xt("bind",md);function T1(e,t){e._x_keyExpression=t}zh(()=>`[${An("data")}]`);var ln=Symbol();xt("data",(e,{expression:t},{cleanup:n})=>{if(E1(e))return;let s=e[ln];if((s==null?void 0:s.expression)===t)return;t=t===""?"{}":t;let r={};Xs(r,e);let i={};N0(i,r);let o=bn(e,t,{scope:i});(o===void 0||o===!0)&&(o={}),Xs(o,e);let a;if(s!=null&&s.reactiveData){a=s.reactiveData,k1(a,o);let l={expression:t};e[ln]=l,queueMicrotask(()=>{e[ln]===l&&delete e[ln]})}else a=gs(o);ja(a,n);let c=dr(e,a);ze(()=>{a.init&&bn(e,a.init)})(),n(()=>{a.destroy&&bn(e,a.destroy),c();let l={reactiveData:a};e[ln]=l,queueMicrotask(()=>{e[ln]===l&&delete e[ln]})})});function k1(e,t){Object.keys(t).forEach(n=>{let s=Object.getOwnPropertyDescriptor(t,n),r=Object.getOwnPropertyDescriptor(e,n);s.get||s.set||r!=null&&r.get||r!=null&&r.set?(r&&delete e[n],r||(e[n]=void 0),s.get||s.set?Object.defineProperty(e,n,s):e[n]=t[n]):e[n]=t[n]}),Object.keys(e).filter(n=>!Object.prototype.hasOwnProperty.call(t,n)).forEach(n=>delete e[n])}fr((e,t)=>{e._x_dataStack&&(t._x_dataStack=e._x_dataStack,t.setAttribute("data-has-alpine-state",!0))});function E1(e){return Le?Yo?!0:e.hasAttribute("data-has-alpine-state"):!1}xt("show",(e,{modifiers:t,expression:n},{effect:s})=>{let r=Pt(e,n);e._x_doHide||(e._x_doHide=()=>{vt(()=>{e.style.setProperty("display","none",t.includes("important")?"important":void 0)})}),e._x_doShow||(e._x_doShow=()=>{vt(()=>{e.style.length===1&&e.style.display==="none"?e.removeAttribute("style"):e.style.removeProperty("display")})});let i=()=>{e._x_doHide(),e._x_isShown=!1},o=()=>{e._x_doShow(),e._x_isShown=!0},a=()=>setTimeout(o),c=Qo(h=>h?o():i(),h=>{typeof e._x_toggleAndCascadeWithTransitions=="function"?e._x_toggleAndCascadeWithTransitions(e,h,o,i):h?a():i()}),l,u=!0;s(()=>r(h=>{!u&&h===l||(t.includes("immediate")&&(h?a():i()),c(h),l=h,u=!1)}))});xt("for",ze((e,{expression:t},{effect:n,cleanup:s})=>{let r=F1(t),i=Pt(e,r.items),o=Pt(e,e._x_keyExpression||"index");e._x_lookup=new Map,n(()=>I1(e,r,i,o),{priority:"structural"}),s(()=>{e._x_lookup.forEach(a=>vt(()=>{Bn(a),a.remove()})),delete e._x_lookup,delete e._x_lastRenderedEl})}));function M1(e){return t=>{Object.entries(t).forEach(([n,s])=>{e[n]=s})}}function I1(e,t,n,s){n(r=>{O1(r)&&(r=Array.from({length:r},(l,u)=>u+1)),r==null&&(r=[]),r instanceof Set&&(r=Array.from(r)),r instanceof Map&&(r=Array.from(r));let i=e._x_lookup,o=new Map;e._x_lookup=o;let a=N1(r),c=Object.entries(r).map(([l,u])=>{a||(l=parseInt(l));let h=L1(t,u,l,r),d;return s(f=>{typeof f=="object"&&ve("x-for key cannot be an object, it must be a string or an integer",e),i.has(f)&&(o.set(f,i.get(f)),i.delete(f)),d=f},{scope:{index:l,...h}}),[d,h]});vt(()=>{i.forEach(h=>{Bn(h),h.remove()});let l=new Set,u=e;c.forEach(([h,d])=>{if(o.has(h)){let m=o.get(h);m._x_refreshXForScope(d),u.nextElementSibling!==m&&(u.nextElementSibling&&m.replaceWith(u.nextElementSibling),u.after(m)),u=m,m._x_currentIfEl&&(m.nextElementSibling!==m._x_currentIfEl&&u.after(m._x_currentIfEl),u=m._x_currentIfEl);return}e.content.children.length>1&&ve("x-for templates require a single root element, additional elements will be ignored.",e);let f=document.importNode(e.content,!0).firstElementChild,p=gs(d);dr(f,p,e),f._x_refreshXForScope=M1(p),o.set(h,f),l.add(f),u.after(f),u=f}),l.forEach(h=>be(h)),u!==e?e._x_lastRenderedEl=u:delete e._x_lastRenderedEl})})}function F1(e){let t=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,n=/^\s*\(|\)\s*$/g,s=/([\s\S]*?)\b(?:in|of)\b([\s\S]*)/,r=e.match(s);if(!r)return;let i={};i.items=r[2].trim();let o=r[1].replace(n,"").trim(),a=o.match(t);return a?(i.item=o.replace(t,"").trim(),i.index=a[1].trim(),a[2]&&(i.collection=a[2].trim())):i.item=o,i}function L1(e,t,n,s){let r={};return/^\[.*\]$/.test(e.item)&&Array.isArray(t)?e.item.replace("[","").replace("]","").split(",").map(o=>o.trim()).forEach((o,a)=>{r[o]=t[a]}):/^\{.*\}$/.test(e.item)&&!Array.isArray(t)&&typeof t=="object"?e.item.replace("{","").replace("}","").split(",").map(o=>o.trim()).forEach(o=>{r[o]=t[o]}):r[e.item]=t,e.index&&(r[e.index]=n),e.collection&&(r[e.collection]=s),r}function O1(e){return typeof e!="object"&&!isNaN(e)}function N1(e){return typeof e=="object"&&!Array.isArray(e)}function gd(){}gd.inline=(e,{expression:t},{cleanup:n})=>{let s=Pi(e);s&&(s._x_refs||(s._x_refs={}),s._x_refs[t]=e,n(()=>delete s._x_refs[t]))};xt("ref",gd);xt("if",ze((e,{expression:t},{effect:n,cleanup:s})=>{e.tagName.toLowerCase()!=="template"&&ve("x-if can only be used on a <template> tag",e);let r=Pt(e,t),i=()=>{if(e._x_currentIfEl)return e._x_currentIfEl;let a=e.content.cloneNode(!0).firstElementChild;return dr(a,{},e),vt(()=>{e.after(a),be(a)}),e._x_currentIfEl=a,e._x_lastRenderedEl=a,e._x_undoIf=()=>{vt(()=>{Bn(a),a.remove()}),delete e._x_currentIfEl,delete e._x_lastRenderedEl},a},o=()=>{e._x_undoIf&&(e._x_undoIf(),delete e._x_undoIf)};n(()=>r(a=>{a?i():o()}),{priority:"structural"}),s(()=>e._x_undoIf&&e._x_undoIf())}));xt("id",(e,{expression:t},{evaluate:n})=>{n(t).forEach(r=>m1(e,r))});fr((e,t)=>{e._x_ids&&(t._x_ids=e._x_ids)});Ua(Sh("@",Ah(An("on:"))));xt("on",ze((e,{value:t,modifiers:n,expression:s},{cleanup:r})=>{let i=s?Pt(e,s):()=>{};e.tagName.toLowerCase()==="template"&&(e._x_forwardEvents||(e._x_forwardEvents=[]),e._x_forwardEvents.includes(t)||e._x_forwardEvents.push(t));let o=Kn(e,t,n,a=>{i(()=>{},{scope:{$event:a},params:[a]})});r(()=>o())}));$i("Collapse","collapse","collapse");$i("Intersect","intersect","intersect");$i("Focus","trap","focus");$i("Mask","mask","mask");function $i(e,t,n){xt(t,s=>ve(`You can't use [x-${t}] without first installing the "${e}" plugin here: https://alpinejs.dev/plugins/${n}`,s))}bs.setEvaluator(Dm);bs.setRawEvaluator(Bm);bs.setReactivityEngine({reactive:sc,effect:(e,t={})=>{let n;return n=U0(e,{scheduler:()=>{n&&(t.scheduler?t.scheduler(n):n())}}),n},release:G0,raw:rt});var D1=bs,vd=D1;/*! Bundled license information:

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
 */function ia(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,s=Array(t);n<t;n++)s[n]=e[n];return s}function z1(e){if(Array.isArray(e))return e}function P1(e){if(Array.isArray(e))return ia(e)}function R1(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function $1(e,t){for(var n=0;n<t.length;n++){var s=t[n];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(e,bd(s.key),s)}}function B1(e,t,n){return t&&$1(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Kr(e,t){var n=typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=rc(e))||t){n&&(e=n);var s=0,r=function(){};return{s:r,n:function(){return s>=e.length?{done:!0}:{done:!1,value:e[s++]}},e:function(c){throw c},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var i,o=!0,a=!1;return{s:function(){n=n.call(e)},n:function(){var c=n.next();return o=c.done,c},e:function(c){a=!0,i=c},f:function(){try{o||n.return==null||n.return()}finally{if(a)throw i}}}}function B(e,t,n){return(t=bd(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function V1(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function q1(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var s,r,i,o,a=[],c=!0,l=!1;try{if(i=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(s=i.call(n)).done)&&(a.push(s.value),a.length!==t);c=!0);}catch(u){l=!0,r=u}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw r}}return a}}function j1(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function W1(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Il(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);t&&(s=s.filter(function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable})),n.push.apply(n,s)}return n}function M(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Il(Object(n),!0).forEach(function(s){B(e,s,n[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Il(Object(n)).forEach(function(s){Object.defineProperty(e,s,Object.getOwnPropertyDescriptor(n,s))})}return e}function Bi(e,t){return z1(e)||q1(e,t)||rc(e,t)||j1()}function ce(e){return P1(e)||V1(e)||rc(e)||W1()}function U1(e,t){if(typeof e!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var s=n.call(e,t);if(typeof s!="object")return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function bd(e){var t=U1(e,"string");return typeof t=="symbol"?t:t+""}function pi(e){"@babel/helpers - typeof";return pi=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},pi(e)}function rc(e,t){if(e){if(typeof e=="string")return ia(e,t);var n={}.toString.call(e).slice(8,-1);return n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set"?Array.from(e):n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?ia(e,t):void 0}}var Fl=function(){},ic={},yd={},wd=null,_d={mark:Fl,measure:Fl};try{typeof window<"u"&&(ic=window),typeof document<"u"&&(yd=document),typeof MutationObserver<"u"&&(wd=MutationObserver),typeof performance<"u"&&(_d=performance)}catch{}var G1=ic.navigator||{},Ll=G1.userAgent,Ol=Ll===void 0?"":Ll,Ye=ic,ut=yd,Nl=wd,zr=_d;Ye.document;var Pe=!!ut.documentElement&&!!ut.head&&typeof ut.addEventListener=="function"&&typeof ut.createElement=="function",Cd=~Ol.indexOf("MSIE")||~Ol.indexOf("Trident/"),Pr,H1=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,Y1=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,xd={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"},slab:{"fa-regular":"regular",faslr:"regular"},"slab-press":{"fa-regular":"regular",faslpr:"regular"},"slab-duo":{"fa-regular":"regular",fasldr:"regular"},"slab-press-duo":{"fa-regular":"regular",faslpdr:"regular"},thumbprint:{"fa-light":"light",fatl:"light"},vellum:{"fa-solid":"solid",favs:"solid"},pixel:{"fa-regular":"regular",fapr:"regular"},mosaic:{"fa-solid":"solid",fams:"solid"},whiteboard:{"fa-semibold":"semibold",fawsb:"semibold"},notdog:{"fa-solid":"solid",fans:"solid"},"notdog-duo":{"fa-solid":"solid",fands:"solid"},etch:{"fa-solid":"solid",faes:"solid"},graphite:{"fa-thin":"thin",fagt:"thin"},jelly:{"fa-regular":"regular",fajr:"regular"},"jelly-fill":{"fa-regular":"regular",fajfr:"regular"},"jelly-duo":{"fa-regular":"regular",fajdr:"regular"},chisel:{"fa-regular":"regular",facr:"regular"},utility:{"fa-semibold":"semibold",fausb:"semibold"},"utility-duo":{"fa-semibold":"semibold",faudsb:"semibold"},"utility-fill":{"fa-semibold":"semibold",faufsb:"semibold"}},X1={GROUP:"duotone-group",PRIMARY:"primary",SECONDARY:"secondary"},Sd=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],Ft="classic",mr="duotone",Ad="sharp",Td="sharp-duotone",kd="chisel",Ed="etch",Md="graphite",Id="jelly",Fd="jelly-duo",Ld="jelly-fill",Od="mosaic",Nd="notdog",Dd="notdog-duo",zd="pixel",Pd="slab",Rd="slab-duo",$d="slab-press",Bd="slab-press-duo",Vd="thumbprint",qd="utility",jd="utility-duo",Wd="utility-fill",Ud="vellum",Gd="whiteboard",K1="Classic",Z1="Duotone",Q1="Sharp",J1="Sharp Duotone",t2="Chisel",e2="Etch",n2="Graphite",s2="Jelly",r2="Jelly Duo",i2="Jelly Fill",o2="Mosaic",a2="Notdog",c2="Notdog Duo",l2="Pixel",u2="Slab",h2="Slab Duo",d2="Slab Press",f2="Slab Press Duo",p2="Thumbprint",m2="Utility",g2="Utility Duo",v2="Utility Fill",b2="Vellum",y2="Whiteboard",Hd=[Ft,mr,Ad,Td,kd,Ed,Md,Id,Fd,Ld,Od,Nd,Dd,zd,Pd,Rd,$d,Bd,Vd,qd,jd,Wd,Ud,Gd];Pr={},B(B(B(B(B(B(B(B(B(B(Pr,Ft,K1),mr,Z1),Ad,Q1),Td,J1),kd,t2),Ed,e2),Md,n2),Id,s2),Fd,r2),Ld,i2),B(B(B(B(B(B(B(B(B(B(Pr,Od,o2),Nd,a2),Dd,c2),zd,l2),Pd,u2),Rd,h2),$d,d2),Bd,f2),Vd,p2),qd,m2),B(B(B(B(Pr,jd,g2),Wd,v2),Ud,b2),Gd,y2);var w2={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"},slab:{400:"faslr"},"slab-press":{400:"faslpr"},"slab-duo":{400:"fasldr"},"slab-press-duo":{400:"faslpdr"},vellum:{900:"favs"},mosaic:{900:"fams"},pixel:{400:"fapr"},whiteboard:{600:"fawsb"},thumbprint:{300:"fatl"},notdog:{900:"fans"},"notdog-duo":{900:"fands"},etch:{900:"faes"},graphite:{100:"fagt"},chisel:{400:"facr"},jelly:{400:"fajr"},"jelly-fill":{400:"fajfr"},"jelly-duo":{400:"fajdr"},utility:{600:"fausb"},"utility-duo":{600:"faudsb"},"utility-fill":{600:"faufsb"}},_2={"Font Awesome 7 Free":{900:"fas",400:"far"},"Font Awesome 7 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 7 Brands":{400:"fab",normal:"fab"},"Font Awesome 7 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 7 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 7 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"},"Font Awesome 7 Jelly":{400:"fajr",normal:"fajr"},"Font Awesome 7 Jelly Fill":{400:"fajfr",normal:"fajfr"},"Font Awesome 7 Jelly Duo":{400:"fajdr",normal:"fajdr"},"Font Awesome 7 Slab":{400:"faslr",normal:"faslr"},"Font Awesome 7 Slab Press":{400:"faslpr",normal:"faslpr"},"Font Awesome 7 Slab Duo":{400:"fasldr",normal:"fasldr"},"Font Awesome 7 Slab Press Duo":{400:"faslpdr",normal:"faslpdr"},"Font Awesome 7 Pixel":{400:"fapr",normal:"fapr"},"Font Awesome 7 Mosaic":{900:"fams",normal:"fams"},"Font Awesome 7 Vellum":{900:"favs",normal:"favs"},"Font Awesome 7 Thumbprint":{300:"fatl",normal:"fatl"},"Font Awesome 7 Notdog":{900:"fans",normal:"fans"},"Font Awesome 7 Notdog Duo":{900:"fands",normal:"fands"},"Font Awesome 7 Etch":{900:"faes",normal:"faes"},"Font Awesome 7 Graphite":{100:"fagt",normal:"fagt"},"Font Awesome 7 Chisel":{400:"facr",normal:"facr"},"Font Awesome 7 Whiteboard":{600:"fawsb",normal:"fawsb"},"Font Awesome 7 Utility":{600:"fausb",normal:"fausb"},"Font Awesome 7 Utility Duo":{600:"faudsb",normal:"faudsb"},"Font Awesome 7 Utility Fill":{600:"faufsb",normal:"faufsb"}},C2=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["chisel",{defaultShortPrefixId:"facr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["etch",{defaultShortPrefixId:"faes",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["graphite",{defaultShortPrefixId:"fagt",defaultStyleId:"thin",styleIds:["thin"],futureStyleIds:[],defaultFontWeight:100}],["jelly",{defaultShortPrefixId:"fajr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-duo",{defaultShortPrefixId:"fajdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-fill",{defaultShortPrefixId:"fajfr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["mosaic",{defaultShortPrefixId:"fams",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog",{defaultShortPrefixId:"fans",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog-duo",{defaultShortPrefixId:"fands",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["pixel",{defaultShortPrefixId:"fapr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab",{defaultShortPrefixId:"faslr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-duo",{defaultShortPrefixId:"fasldr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press",{defaultShortPrefixId:"faslpr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press-duo",{defaultShortPrefixId:"faslpdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["thumbprint",{defaultShortPrefixId:"fatl",defaultStyleId:"light",styleIds:["light"],futureStyleIds:[],defaultFontWeight:300}],["utility",{defaultShortPrefixId:"fausb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-duo",{defaultShortPrefixId:"faudsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-fill",{defaultShortPrefixId:"faufsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["vellum",{defaultShortPrefixId:"favs",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["whiteboard",{defaultShortPrefixId:"fawsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}]]),x2={chisel:{regular:"facr"},classic:{brands:"fab",light:"fal",regular:"far",solid:"fas",thin:"fat"},duotone:{light:"fadl",regular:"fadr",solid:"fad",thin:"fadt"},etch:{solid:"faes"},graphite:{thin:"fagt"},jelly:{regular:"fajr"},"jelly-duo":{regular:"fajdr"},"jelly-fill":{regular:"fajfr"},mosaic:{solid:"fams"},notdog:{solid:"fans"},"notdog-duo":{solid:"fands"},pixel:{regular:"fapr"},sharp:{light:"fasl",regular:"fasr",solid:"fass",thin:"fast"},"sharp-duotone":{light:"fasdl",regular:"fasdr",solid:"fasds",thin:"fasdt"},slab:{regular:"faslr"},"slab-duo":{regular:"fasldr"},"slab-press":{regular:"faslpr"},"slab-press-duo":{regular:"faslpdr"},thumbprint:{light:"fatl"},utility:{semibold:"fausb"},"utility-duo":{semibold:"faudsb"},"utility-fill":{semibold:"faufsb"},vellum:{solid:"favs"},whiteboard:{semibold:"fawsb"}},Yd=["fak","fa-kit","fakd","fa-kit-duotone"],Dl={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},S2=["kit"],A2="kit",T2="kit-duotone",k2="Kit",E2="Kit Duotone";B(B({},A2,k2),T2,E2);var M2={kit:{"fa-kit":"fak"}},I2={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},F2={kit:{fak:"fa-kit"}},zl={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},Rr,$r={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},L2=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],O2="classic",N2="duotone",D2="sharp",z2="sharp-duotone",P2="chisel",R2="etch",$2="graphite",B2="jelly",V2="jelly-duo",q2="jelly-fill",j2="mosaic",W2="notdog",U2="notdog-duo",G2="pixel",H2="slab",Y2="slab-duo",X2="slab-press",K2="slab-press-duo",Z2="thumbprint",Q2="utility",J2="utility-duo",tg="utility-fill",eg="vellum",ng="whiteboard",sg="Classic",rg="Duotone",ig="Sharp",og="Sharp Duotone",ag="Chisel",cg="Etch",lg="Graphite",ug="Jelly",hg="Jelly Duo",dg="Jelly Fill",fg="Mosaic",pg="Notdog",mg="Notdog Duo",gg="Pixel",vg="Slab",bg="Slab Duo",yg="Slab Press",wg="Slab Press Duo",_g="Thumbprint",Cg="Utility",xg="Utility Duo",Sg="Utility Fill",Ag="Vellum",Tg="Whiteboard";Rr={},B(B(B(B(B(B(B(B(B(B(Rr,O2,sg),N2,rg),D2,ig),z2,og),P2,ag),R2,cg),$2,lg),B2,ug),V2,hg),q2,dg),B(B(B(B(B(B(B(B(B(B(Rr,j2,fg),W2,pg),U2,mg),G2,gg),H2,vg),Y2,bg),X2,yg),K2,wg),Z2,_g),Q2,Cg),B(B(B(B(Rr,J2,xg),tg,Sg),eg,Ag),ng,Tg);var kg="kit",Eg="kit-duotone",Mg="Kit",Ig="Kit Duotone";B(B({},kg,Mg),Eg,Ig);var Fg={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"},slab:{"fa-regular":"faslr"},"slab-press":{"fa-regular":"faslpr"},"slab-duo":{"fa-regular":"fasldr"},"slab-press-duo":{"fa-regular":"faslpdr"},pixel:{"fa-regular":"fapr"},mosaic:{"fa-solid":"fams"},vellum:{"fa-solid":"favs"},whiteboard:{"fa-semibold":"fawsb"},thumbprint:{"fa-light":"fatl"},notdog:{"fa-solid":"fans"},"notdog-duo":{"fa-solid":"fands"},etch:{"fa-solid":"faes"},graphite:{"fa-thin":"fagt"},jelly:{"fa-regular":"fajr"},"jelly-fill":{"fa-regular":"fajfr"},"jelly-duo":{"fa-regular":"fajdr"},chisel:{"fa-regular":"facr"},utility:{"fa-semibold":"fausb"},"utility-duo":{"fa-semibold":"faudsb"},"utility-fill":{"fa-semibold":"faufsb"}},Lg={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"],slab:["faslr"],"slab-press":["faslpr"],"slab-duo":["fasldr"],"slab-press-duo":["faslpdr"],pixel:["fapr"],mosaic:["fams"],vellum:["favs"],whiteboard:["fawsb"],thumbprint:["fatl"],notdog:["fans"],"notdog-duo":["fands"],etch:["faes"],graphite:["fagt"],jelly:["fajr"],"jelly-fill":["fajfr"],"jelly-duo":["fajdr"],chisel:["facr"],utility:["fausb"],"utility-duo":["faudsb"],"utility-fill":["faufsb"]},oa={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"},slab:{faslr:"fa-regular"},"slab-press":{faslpr:"fa-regular"},"slab-duo":{fasldr:"fa-regular"},"slab-press-duo":{faslpdr:"fa-regular"},pixel:{fapr:"fa-regular"},mosaic:{fams:"fa-solid"},vellum:{favs:"fa-solid"},whiteboard:{fawsb:"fa-semibold"},thumbprint:{fatl:"fa-light"},notdog:{fans:"fa-solid"},"notdog-duo":{fands:"fa-solid"},etch:{faes:"fa-solid"},graphite:{fagt:"fa-thin"},jelly:{fajr:"fa-regular"},"jelly-fill":{fajfr:"fa-regular"},"jelly-duo":{fajdr:"fa-regular"},chisel:{facr:"fa-regular"},utility:{fausb:"fa-semibold"},"utility-duo":{faudsb:"fa-semibold"},"utility-fill":{faufsb:"fa-semibold"}},Og=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands","fa-semibold"],Xd=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt","faslr","faslpr","fasldr","faslpdr","fapr","fams","favs","fawsb","fatl","fans","fands","faes","fagt","fajr","fajfr","fajdr","facr","fausb","faudsb","faufsb"].concat(L2,Og),Ng=["solid","regular","light","thin","duotone","brands","semibold"],Kd=[1,2,3,4,5,6,7,8,9,10],Dg=Kd.concat([11,12,13,14,15,16,17,18,19,20]),zg=["aw","fw","pull-left","pull-right"],Pg=[].concat(ce(Object.keys(Lg)),Ng,zg,["2xs","xs","sm","lg","xl","2xl","beat","beat-fade","border","bounce","buzz","canvas-square","canvas-roomy","fade","flip-360","flip-both","flip-horizontal","flip-vertical","flip","float","inverse","jello","layers","layers-bottom-left","layers-bottom-right","layers-counter","layers-text","layers-top-left","layers-top-right","li","pull-end","pull-start","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","spin-snap","spin-snap-4","spin-snap-8","stack-1x","stack-2x","stack","swing","ul","wag","width-auto","width-fixed",$r.GROUP,$r.SWAP_OPACITY,$r.PRIMARY,$r.SECONDARY]).concat(Kd.map(function(e){return"".concat(e,"x")})).concat(Dg.map(function(e){return"w-".concat(e)})),Rg={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},Oe="___FONT_AWESOME___",aa=16,Zd="fa",Qd="svg-inline--fa",Fn="data-fa-i2svg",ca="data-fa-pseudo-element",$g="data-fa-pseudo-element-pending",oc="data-prefix",ac="data-icon",Pl="fontawesome-i2svg",Bg="async",Vg=["HTML","HEAD","STYLE","SCRIPT"],Jd=["::before","::after",":before",":after"],tf=(function(){try{return!0}catch{return!1}})();function gr(e){return new Proxy(e,{get:function(n,s){return s in n?n[s]:n[Ft]}})}var ef=M({},xd);ef[Ft]=M(M(M(M({},{"fa-duotone":"duotone"}),xd[Ft]),Dl.kit),Dl["kit-duotone"]);var qg=gr(ef),la=M({},x2);la[Ft]=M(M(M(M({},{duotone:"fad"}),la[Ft]),zl.kit),zl["kit-duotone"]);var Rl=gr(la),ua=M({},oa);ua[Ft]=M(M({},ua[Ft]),F2.kit);var cc=gr(ua),ha=M({},Fg);ha[Ft]=M(M({},ha[Ft]),M2.kit);gr(ha);var jg=H1,nf="fa-layers-text",Wg=Y1,Ug=M({},w2);gr(Ug);var Gg=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],Co=X1,Hg=[].concat(ce(S2),ce(Pg)),js=Ye.FontAwesomeConfig||{};function Yg(e){var t=ut.querySelector("script["+e+"]");if(t)return t.getAttribute(e)}function Xg(e){return e===""?!0:e==="false"?!1:e==="true"?!0:e}if(ut&&typeof ut.querySelector=="function"){var Kg=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-search-pseudo-elements","searchPseudoElements"],["data-search-pseudo-elements-warnings","searchPseudoElementsWarnings"],["data-search-pseudo-elements-full-scan","searchPseudoElementsFullScan"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];Kg.forEach(function(e){var t=Bi(e,2),n=t[0],s=t[1],r=Xg(Yg(n));r!=null&&(js[s]=r)})}var sf={styleDefault:"solid",familyDefault:Ft,cssPrefix:Zd,replacementClass:Qd,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};js.familyPrefix&&(js.cssPrefix=js.familyPrefix);var cs=M(M({},sf),js);cs.autoReplaceSvg||(cs.observeMutations=!1);var R={};Object.keys(sf).forEach(function(e){Object.defineProperty(R,e,{enumerable:!0,set:function(n){cs[e]=n,Ws.forEach(function(s){return s(R)})},get:function(){return cs[e]}})});Object.defineProperty(R,"familyPrefix",{enumerable:!0,set:function(t){cs.cssPrefix=t,Ws.forEach(function(n){return n(R)})},get:function(){return cs.cssPrefix}});Ye.FontAwesomeConfig=R;var Ws=[];function Zg(e){return Ws.push(e),function(){Ws.splice(Ws.indexOf(e),1)}}var Yn=aa,ge={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function Qg(e){if(!(!e||!Pe)){var t=ut.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e;for(var n=ut.head.childNodes,s=null,r=n.length-1;r>-1;r--){var i=n[r],o=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(s=i)}return ut.head.insertBefore(t,s),e}}var Jg="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function $l(){for(var e=12,t="";e-- >0;)t+=Jg[Math.random()*62|0];return t}function ys(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function lc(e){return e.classList?ys(e.classList):(e.getAttribute("class")||"").split(" ").filter(function(t){return t})}function rf(e){return"".concat(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function t3(e){return Object.keys(e||{}).reduce(function(t,n){return t+"".concat(n,'="').concat(rf(e[n]),'" ')},"").trim()}function Vi(e){return Object.keys(e||{}).reduce(function(t,n){return t+"".concat(n,": ").concat(e[n].trim(),";")},"")}function uc(e){return e.size!==ge.size||e.x!==ge.x||e.y!==ge.y||e.rotate!==ge.rotate||e.flipX||e.flipY}function e3(e){var t=e.transform,n=e.containerWidth,s=e.iconWidth,r={transform:"translate(".concat(n/2," 256)")},i="translate(".concat(t.x*32,", ").concat(t.y*32,") "),o="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),a="rotate(".concat(t.rotate," 0 0)"),c={transform:"".concat(i," ").concat(o," ").concat(a)},l={transform:"translate(".concat(s/2*-1," -256)")};return{outer:r,inner:c,path:l}}function n3(e){var t=e.transform,n=e.width,s=n===void 0?aa:n,r=e.height,i=r===void 0?aa:r,o="";return Cd?o+="translate(".concat(t.x/Yn-s/2,"em, ").concat(t.y/Yn-i/2,"em) "):o+="translate(calc(-50% + ".concat(t.x/Yn,"em), calc(-50% + ").concat(t.y/Yn,"em)) "),o+="scale(".concat(t.size/Yn*(t.flipX?-1:1),", ").concat(t.size/Yn*(t.flipY?-1:1),") "),o+="rotate(".concat(t.rotate,"deg) "),o}var s3=`:root, :host {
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
}`;function of(){var e=Zd,t=Qd,n=R.cssPrefix,s=R.replacementClass,r=s3;if(n!==e||s!==t){var i=new RegExp("\\.".concat(e,"\\-"),"g"),o=new RegExp("\\--".concat(e,"\\-"),"g"),a=new RegExp("\\.".concat(t),"g");r=r.replace(i,".".concat(n,"-")).replace(o,"--".concat(n,"-")).replace(a,".".concat(s))}return r}var Bl=!1;function xo(){R.autoAddCss&&!Bl&&(Qg(of()),Bl=!0)}var r3={mixout:function(){return{dom:{css:of,insertCss:xo}}},hooks:function(){return{beforeDOMElementCreation:function(){xo()},beforeI2svg:function(){xo()}}}},Ne=Ye||{};Ne[Oe]||(Ne[Oe]={});Ne[Oe].styles||(Ne[Oe].styles={});Ne[Oe].hooks||(Ne[Oe].hooks={});Ne[Oe].shims||(Ne[Oe].shims=[]);var re=Ne[Oe],af=[],cf=function(){ut.removeEventListener("DOMContentLoaded",cf),mi=1,af.map(function(t){return t()})},mi=!1;Pe&&(mi=(ut.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(ut.readyState),mi||ut.addEventListener("DOMContentLoaded",cf));function i3(e){Pe&&(mi?setTimeout(e,0):af.push(e))}function vr(e){var t=e.tag,n=e.attributes,s=n===void 0?{}:n,r=e.children,i=r===void 0?[]:r;return typeof e=="string"?rf(e):"<".concat(t," ").concat(t3(s),">").concat(i.map(vr).join(""),"</").concat(t,">")}function Vl(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var So=function(t,n,s,r){var i=Object.keys(t),o=i.length,a=n,c,l,u;for(s===void 0?(c=1,u=t[i[0]]):(c=0,u=s);c<o;c++)l=i[c],u=a(u,t[l],l,t);return u};function lf(e){return ce(e).length!==1?null:e.codePointAt(0).toString(16)}function ql(e){return Object.keys(e).reduce(function(t,n){var s=e[n],r=!!s.icon;return r?t[s.iconName]=s.icon:t[n]=s,t},{})}function da(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},s=n.skipHooks,r=s===void 0?!1:s,i=ql(t);typeof re.hooks.addPack=="function"&&!r?re.hooks.addPack(e,ql(t)):re.styles[e]=M(M({},re.styles[e]||{}),i),e==="fas"&&da("fa",t)}var nr=re.styles,o3=re.shims,uf=Object.keys(cc),a3=uf.reduce(function(e,t){return e[t]=Object.keys(cc[t]),e},{}),hc=null,hf={},df={},ff={},pf={},mf={};function c3(e){return~Hg.indexOf(e)}function l3(e,t){var n=t.split("-"),s=n[0],r=n.slice(1).join("-");return s===e&&r!==""&&!c3(r)?r:null}var gf=function(){var t=function(i){return So(nr,function(o,a,c){return o[c]=So(a,i,{}),o},{})};hf=t(function(r,i,o){if(i[3]&&(r[i[3]]=o),i[2]){var a=i[2].filter(function(c){return typeof c=="number"});a.forEach(function(c){r[c.toString(16)]=o})}return r}),df=t(function(r,i,o){if(r[o]=o,i[2]){var a=i[2].filter(function(c){return typeof c=="string"});a.forEach(function(c){r[c]=o})}return r}),mf=t(function(r,i,o){var a=i[2];return r[o]=o,a.forEach(function(c){r[c]=o}),r});var n="far"in nr||R.autoFetchSvg,s=So(o3,function(r,i){var o=i[0],a=i[1],c=i[2];return a==="far"&&!n&&(a="fas"),typeof o=="string"&&(r.names[o]={prefix:a,iconName:c}),typeof o=="number"&&(r.unicodes[o.toString(16)]={prefix:a,iconName:c}),r},{names:{},unicodes:{}});ff=s.names,pf=s.unicodes,hc=qi(R.styleDefault,{family:R.familyDefault})};Zg(function(e){hc=qi(e.styleDefault,{family:R.familyDefault})});gf();function dc(e,t){return(hf[e]||{})[t]}function u3(e,t){return(df[e]||{})[t]}function pn(e,t){return(mf[e]||{})[t]}function vf(e){return ff[e]||{prefix:null,iconName:null}}function h3(e){var t=pf[e],n=dc("fas",e);return t||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function Xe(){return hc}var bf=function(){return{prefix:null,iconName:null,rest:[]}};function d3(e){var t=Ft,n=uf.reduce(function(s,r){return s[r]="".concat(R.cssPrefix,"-").concat(r),s},{});return Hd.forEach(function(s){(e.includes(n[s])||e.some(function(r){return a3[s].includes(r)}))&&(t=s)}),t}function qi(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.family,s=n===void 0?Ft:n,r=qg[s][e];if(s===mr&&!e)return"fad";var i=Rl[s][e]||Rl[s][r],o=e in re.styles?e:null,a=i||o||null;return a}function f3(e){var t=[],n=null;return e.forEach(function(s){var r=l3(R.cssPrefix,s);r?n=r:s&&t.push(s)}),{iconName:n,rest:t}}function jl(e){return e.sort().filter(function(t,n,s){return s.indexOf(t)===n})}var Wl=Xd.concat(Yd);function ji(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.skipLookups,s=n===void 0?!1:n,r=null,i=jl(e.filter(function(f){return Wl.includes(f)})),o=jl(e.filter(function(f){return!Wl.includes(f)})),a=i.filter(function(f){return r=f,!Sd.includes(f)}),c=Bi(a,1),l=c[0],u=l===void 0?null:l,h=d3(i),d=M(M({},f3(o)),{},{prefix:qi(u,{family:h})});return M(M(M({},d),v3({values:e,family:h,styles:nr,config:R,canonical:d,givenPrefix:r})),p3(s,r,d))}function p3(e,t,n){var s=n.prefix,r=n.iconName;if(e||!s||!r)return{prefix:s,iconName:r};var i=t==="fa"?vf(r):{},o=pn(s,r);return r=i.iconName||o||r,s=i.prefix||s,s==="far"&&!nr.far&&nr.fas&&!R.autoFetchSvg&&(s="fas"),{prefix:s,iconName:r}}var m3=Hd.filter(function(e){return e!==Ft||e!==mr}),g3=Object.keys(oa).filter(function(e){return e!==Ft}).map(function(e){return Object.keys(oa[e])}).flat();function v3(e){var t=e.values,n=e.family,s=e.canonical,r=e.givenPrefix,i=r===void 0?"":r,o=e.styles,a=o===void 0?{}:o,c=e.config,l=c===void 0?{}:c,u=n===mr,h=t.includes("fa-duotone")||t.includes("fad"),d=l.familyDefault==="duotone",f=s.prefix==="fad"||s.prefix==="fa-duotone";if(!u&&(h||d||f)&&(s.prefix="fad"),(t.includes("fa-brands")||t.includes("fab"))&&(s.prefix="fab"),!s.prefix&&m3.includes(n)){var p=Object.keys(a).find(function(g){return g3.includes(g)});if(p||l.autoFetchSvg){var m=C2.get(n).defaultShortPrefixId;s.prefix=m,s.iconName=pn(s.prefix,s.iconName)||s.iconName}}return(s.prefix==="fa"||i==="fa")&&(s.prefix=Xe()||"fas"),s}var b3=(function(){function e(){R1(this,e),this.definitions={}}return B1(e,[{key:"add",value:function(){for(var n=this,s=arguments.length,r=new Array(s),i=0;i<s;i++)r[i]=arguments[i];var o=r.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(a){n.definitions[a]=M(M({},n.definitions[a]||{}),o[a]),da(a,o[a]);var c=cc[Ft][a];c&&da(c,o[a]),gf()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(n,s){var r=s.prefix&&s.iconName&&s.icon?{0:s}:s;return Object.keys(r).map(function(i){var o=r[i],a=o.prefix,c=o.iconName,l=o.icon,u=l[2];n[a]||(n[a]={}),u.length>0&&u.forEach(function(h){typeof h=="string"&&(n[a][h]=l)}),n[a][c]=l}),n}}])})(),Ul=[],Jn={},is={},y3=Object.keys(is);function w3(e,t){var n=t.mixoutsTo;return Ul=e,Jn={},Object.keys(is).forEach(function(s){y3.indexOf(s)===-1&&delete is[s]}),Ul.forEach(function(s){var r=s.mixout?s.mixout():{};if(Object.keys(r).forEach(function(o){typeof r[o]=="function"&&(n[o]=r[o]),pi(r[o])==="object"&&Object.keys(r[o]).forEach(function(a){n[o]||(n[o]={}),n[o][a]=r[o][a]})}),s.hooks){var i=s.hooks();Object.keys(i).forEach(function(o){Jn[o]||(Jn[o]=[]),Jn[o].push(i[o])})}s.provides&&s.provides(is)}),n}function fa(e,t){for(var n=arguments.length,s=new Array(n>2?n-2:0),r=2;r<n;r++)s[r-2]=arguments[r];var i=Jn[e]||[];return i.forEach(function(o){t=o.apply(null,[t].concat(s))}),t}function Ln(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),s=1;s<t;s++)n[s-1]=arguments[s];var r=Jn[e]||[];r.forEach(function(i){i.apply(null,n)})}function Ke(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return is[e]?is[e].apply(null,t):void 0}function pa(e){e.prefix==="fa"&&(e.prefix="fas");var t=e.iconName,n=e.prefix||Xe();if(t)return t=pn(n,t)||t,Vl(yf.definitions,n,t)||Vl(re.styles,n,t)}var yf=new b3,_3=function(){R.autoReplaceSvg=!1,R.observeMutations=!1,Ln("noAuto")},C3={i2svg:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return Pe?(Ln("beforeI2svg",t),Ke("pseudoElements2svg",t),Ke("i2svg",t)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot;R.autoReplaceSvg===!1&&(R.autoReplaceSvg=!0),R.observeMutations=!0,i3(function(){S3({autoReplaceSvgRoot:n}),Ln("watch",t)})}},x3={icon:function(t){if(t===null)return null;if(pi(t)==="object"&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:pn(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){var n=t[1].indexOf("fa-")===0?t[1].slice(3):t[1],s=qi(t[0]);return{prefix:s,iconName:pn(s,n)||n}}if(typeof t=="string"&&(t.indexOf("".concat(R.cssPrefix,"-"))>-1||t.match(jg))){var r=ji(t.split(" "),{skipLookups:!0});return{prefix:r.prefix||Xe(),iconName:pn(r.prefix,r.iconName)||r.iconName}}if(typeof t=="string"){var i=Xe();return{prefix:i,iconName:pn(i,t)||t}}}},Xt={noAuto:_3,config:R,dom:C3,parse:x3,library:yf,findIconDefinition:pa,toHtml:vr},S3=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot,s=n===void 0?ut:n;(Object.keys(re.styles).length>0||R.autoFetchSvg)&&Pe&&R.autoReplaceSvg&&Xt.dom.i2svg({node:s})};function Wi(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(s){return vr(s)})}}),Object.defineProperty(e,"node",{get:function(){if(Pe){var s=ut.createElement("div");return s.innerHTML=e.html,s.children}}}),e}function A3(e){var t=e.children,n=e.main,s=e.mask,r=e.attributes,i=e.styles,o=e.transform;if(uc(o)&&n.found&&!s.found){var a=n.width,c=n.height,l={x:a/c/2,y:.5};r.style=Vi(M(M({},i),{},{"transform-origin":"".concat(l.x+o.x/16,"em ").concat(l.y+o.y/16,"em")}))}return[{tag:"svg",attributes:r,children:t}]}function T3(e){var t=e.prefix,n=e.iconName,s=e.children,r=e.attributes,i=e.symbol,o=i===!0?"".concat(t,"-").concat(R.cssPrefix,"-").concat(n):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:M(M({},r),{},{id:o}),children:s}]}]}function k3(e){var t=["aria-label","aria-labelledby","title","role"];return t.some(function(n){return n in e})}function fc(e){var t=e.icons,n=t.main,s=t.mask,r=e.prefix,i=e.iconName,o=e.transform,a=e.symbol,c=e.maskId,l=e.extra,u=e.watchable,h=u===void 0?!1:u,d=s.found?s:n,f=d.width,p=d.height,m=[R.replacementClass,i?"".concat(R.cssPrefix,"-").concat(i):""].filter(function(b){return l.classes.indexOf(b)===-1}).filter(function(b){return b!==""||!!b}).concat(l.classes).join(" "),g={children:[],attributes:M(M({},l.attributes),{},{"data-prefix":r,"data-icon":i,class:m,role:l.attributes.role||"img",viewBox:"0 0 ".concat(f," ").concat(p)})};!k3(l.attributes)&&!l.attributes["aria-hidden"]&&(g.attributes["aria-hidden"]="true"),h&&(g.attributes[Fn]="");var v=M(M({},g),{},{prefix:r,iconName:i,main:n,mask:s,maskId:c,transform:o,symbol:a,styles:M({},l.styles)}),_=s.found&&n.found?Ke("generateAbstractMask",v)||{children:[],attributes:{}}:Ke("generateAbstractIcon",v)||{children:[],attributes:{}},C=_.children,S=_.attributes;return v.children=C,v.attributes=S,a?T3(v):A3(v)}function Gl(e){var t=e.content,n=e.width,s=e.height,r=e.transform,i=e.extra,o=e.watchable,a=o===void 0?!1:o,c=M(M({},i.attributes),{},{class:i.classes.join(" ")});a&&(c[Fn]="");var l=M({},i.styles);uc(r)&&(l.transform=n3({transform:r,width:n,height:s}),l["-webkit-transform"]=l.transform);var u=Vi(l);u.length>0&&(c.style=u);var h=[];return h.push({tag:"span",attributes:c,children:[t]}),h}function E3(e){var t=e.content,n=e.extra,s=M(M({},n.attributes),{},{class:n.classes.join(" ")}),r=Vi(n.styles);r.length>0&&(s.style=r);var i=[];return i.push({tag:"span",attributes:s,children:[t]}),i}var Ao=re.styles;function ma(e){var t=e[0],n=e[1],s=e.slice(4),r=Bi(s,1),i=r[0],o=null;return Array.isArray(i)?o={tag:"g",attributes:{class:"".concat(R.cssPrefix,"-").concat(Co.GROUP)},children:[{tag:"path",attributes:{class:"".concat(R.cssPrefix,"-").concat(Co.SECONDARY),fill:"currentColor",d:i[0]}},{tag:"path",attributes:{class:"".concat(R.cssPrefix,"-").concat(Co.PRIMARY),fill:"currentColor",d:i[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:i}},{found:!0,width:t,height:n,icon:o}}var M3={found:!1,width:512,height:512};function I3(e,t){!tf&&!R.showMissingIcons&&e&&console.error('Icon with name "'.concat(e,'" and prefix "').concat(t,'" is missing.'))}function ga(e,t){var n=t;return t==="fa"&&R.styleDefault!==null&&(t=Xe()),new Promise(function(s,r){if(n==="fa"){var i=vf(e)||{};e=i.iconName||e,t=i.prefix||t}if(e&&t&&Ao[t]&&Ao[t][e]){var o=Ao[t][e];return s(ma(o))}I3(e,t),s(M(M({},M3),{},{icon:R.showMissingIcons&&e?Ke("missingIconAbstract")||{}:{}}))})}var Hl=function(){},va=R.measurePerformance&&zr&&zr.mark&&zr.measure?zr:{mark:Hl,measure:Hl},Ds='FA "7.3.1"',F3=function(t){return va.mark("".concat(Ds," ").concat(t," begins")),function(){return wf(t)}},wf=function(t){va.mark("".concat(Ds," ").concat(t," ends")),va.measure("".concat(Ds," ").concat(t),"".concat(Ds," ").concat(t," begins"),"".concat(Ds," ").concat(t," ends"))},pc={begin:F3,end:wf},Zr=function(){};function Yl(e){var t=e.getAttribute?e.getAttribute(Fn):null;return typeof t=="string"}function L3(e){var t=e.getAttribute?e.getAttribute(oc):null,n=e.getAttribute?e.getAttribute(ac):null;return t&&n}function O3(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(R.replacementClass)}function N3(){if(R.autoReplaceSvg===!0)return Qr.replace;var e=Qr[R.autoReplaceSvg];return e||Qr.replace}function D3(e){return ut.createElementNS("http://www.w3.org/2000/svg",e)}function z3(e){return ut.createElement(e)}function _f(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.ceFn,s=n===void 0?e.tag==="svg"?D3:z3:n;if(typeof e=="string")return ut.createTextNode(e);var r=s(e.tag);Object.keys(e.attributes||[]).forEach(function(o){r.setAttribute(o,e.attributes[o])});var i=e.children||[];return i.forEach(function(o){r.appendChild(_f(o,{ceFn:s}))}),r}function P3(e){var t=" ".concat(e.outerHTML," ");return t="".concat(t,"Font Awesome fontawesome.com "),t}var Qr={replace:function(t){var n=t[0];if(n.parentNode)if(t[1].forEach(function(r){n.parentNode.insertBefore(_f(r),n)}),n.getAttribute(Fn)===null&&R.keepOriginalSource){var s=ut.createComment(P3(n));n.parentNode.replaceChild(s,n)}else n.remove()},nest:function(t){var n=t[0],s=t[1];if(~lc(n).indexOf(R.replacementClass))return Qr.replace(t);var r=new RegExp("".concat(R.cssPrefix,"-.*"));if(delete s[0].attributes.id,s[0].attributes.class){var i=s[0].attributes.class.split(" ").reduce(function(a,c){return c===R.replacementClass||c.match(r)?a.toSvg.push(c):a.toNode.push(c),a},{toNode:[],toSvg:[]});s[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?n.removeAttribute("class"):n.setAttribute("class",i.toNode.join(" "))}var o=s.map(function(a){return vr(a)}).join(`
`);n.setAttribute(Fn,""),n.innerHTML=o}};function Xl(e){e()}function Cf(e,t){var n=typeof t=="function"?t:Zr;if(e.length===0)n();else{var s=Xl;R.mutateApproach===Bg&&(s=Ye.requestAnimationFrame||Xl),s(function(){var r=N3(),i=pc.begin("mutate");e.map(r),i(),n()})}}var mc=!1;function xf(){mc=!0}function ba(){mc=!1}var gi=null;function Kl(e){if(Nl&&R.observeMutations){var t=e.treeCallback,n=t===void 0?Zr:t,s=e.nodeCallback,r=s===void 0?Zr:s,i=e.pseudoElementsCallback,o=i===void 0?Zr:i,a=e.observeMutationsRoot,c=a===void 0?ut:a;gi=new Nl(function(l){if(!mc){var u=Xe();ys(l).forEach(function(h){if(h.type==="childList"&&h.addedNodes.length>0&&!Yl(h.addedNodes[0])&&(R.searchPseudoElements&&o(h.target),n(h.target)),h.type==="attributes"&&h.target.parentNode&&R.searchPseudoElements&&o([h.target],!0),h.type==="attributes"&&Yl(h.target)&&~Gg.indexOf(h.attributeName))if(h.attributeName==="class"&&L3(h.target)){var d=ji(lc(h.target)),f=d.prefix,p=d.iconName;h.target.setAttribute(oc,f||u),p&&h.target.setAttribute(ac,p)}else O3(h.target)&&r(h.target)})}}),Pe&&gi.observe(c,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function R3(){gi&&gi.disconnect()}function $3(e){var t=e.getAttribute("style"),n=[];return t&&(n=t.split(";").reduce(function(s,r){var i=r.split(":"),o=i[0],a=i.slice(1);return o&&a.length>0&&(s[o]=a.join(":").trim()),s},{})),n}function B3(e){var t=e.getAttribute("data-prefix"),n=e.getAttribute("data-icon"),s=e.innerText!==void 0?e.innerText.trim():"",r=ji(lc(e));return r.prefix||(r.prefix=Xe()),t&&n&&(r.prefix=t,r.iconName=n),r.iconName&&r.prefix||(r.prefix&&s.length>0&&(r.iconName=u3(r.prefix,e.innerText)||dc(r.prefix,lf(e.innerText))),!r.iconName&&R.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=e.firstChild.data)),r}function V3(e){var t=ys(e.attributes).reduce(function(n,s){return n.name!=="class"&&n.name!=="style"&&(n[s.name]=s.value),n},{});return t}function q3(){return{iconName:null,prefix:null,transform:ge,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function Zl(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=B3(e),s=n.iconName,r=n.prefix,i=n.rest,o=V3(e),a=fa("parseNodeAttributes",{},e),c=t.styleParser?$3(e):[];return M({iconName:s,prefix:r,transform:ge,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:c,attributes:o}},a)}var j3=re.styles;function Sf(e){var t=R.autoReplaceSvg==="nest"?Zl(e,{styleParser:!1}):Zl(e);return~t.extra.classes.indexOf(nf)?Ke("generateLayersText",e,t):Ke("generateSvgReplacementMutation",e,t)}function W3(){return[].concat(ce(Yd),ce(Xd))}function Ql(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!Pe)return Promise.resolve();var n=ut.documentElement.classList,s=function(h){return n.add("".concat(Pl,"-").concat(h))},r=function(h){return n.remove("".concat(Pl,"-").concat(h))},i=R.autoFetchSvg?W3():Sd.concat(Object.keys(j3));i.includes("fa")||i.push("fa");var o=[".".concat(nf,":not([").concat(Fn,"])")].concat(i.map(function(u){return".".concat(u,":not([").concat(Fn,"])")})).join(", ");if(o.length===0)return Promise.resolve();var a=[];try{a=ys(e.querySelectorAll(o))}catch{}if(a.length>0)s("pending"),r("complete");else return Promise.resolve();var c=pc.begin("onTree"),l=a.reduce(function(u,h){try{var d=Sf(h);d&&u.push(d)}catch(f){tf||f.name==="MissingIcon"&&console.error(f)}return u},[]);return new Promise(function(u,h){Promise.all(l).then(function(d){Cf(d,function(){s("active"),s("complete"),r("pending"),typeof t=="function"&&t(),c(),u()})}).catch(function(d){c(),h(d)})})}function U3(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Sf(e).then(function(n){n&&Cf([n],t)})}function G3(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},s=(t||{}).icon?t:pa(t||{}),r=n.mask;return r&&(r=(r||{}).icon?r:pa(r||{})),e(s,M(M({},n),{},{mask:r}))}}var H3=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},s=n.transform,r=s===void 0?ge:s,i=n.symbol,o=i===void 0?!1:i,a=n.mask,c=a===void 0?null:a,l=n.maskId,u=l===void 0?null:l,h=n.classes,d=h===void 0?[]:h,f=n.attributes,p=f===void 0?{}:f,m=n.styles,g=m===void 0?{}:m;if(t){var v=t.prefix,_=t.iconName,C=t.icon;return Wi(M({type:"icon"},t),function(){return Ln("beforeDOMElementCreation",{iconDefinition:t,params:n}),fc({icons:{main:ma(C),mask:c?ma(c.icon):{found:!1,width:null,height:null,icon:{}}},prefix:v,iconName:_,transform:M(M({},ge),r),symbol:o,maskId:u,extra:{attributes:p,styles:g,classes:d}})})}},Y3={mixout:function(){return{icon:G3(H3)}},hooks:function(){return{mutationObserverCallbacks:function(n){return n.treeCallback=Ql,n.nodeCallback=U3,n}}},provides:function(t){t.i2svg=function(n){var s=n.node,r=s===void 0?ut:s,i=n.callback,o=i===void 0?function(){}:i;return Ql(r,o)},t.generateSvgReplacementMutation=function(n,s){var r=s.iconName,i=s.prefix,o=s.transform,a=s.symbol,c=s.mask,l=s.maskId,u=s.extra;return new Promise(function(h,d){Promise.all([ga(r,i),c.iconName?ga(c.iconName,c.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(f){var p=Bi(f,2),m=p[0],g=p[1];h([n,fc({icons:{main:m,mask:g},prefix:i,iconName:r,transform:o,symbol:a,maskId:l,extra:u,watchable:!0})])}).catch(d)})},t.generateAbstractIcon=function(n){var s=n.children,r=n.attributes,i=n.main,o=n.transform,a=n.styles,c=Vi(a);c.length>0&&(r.style=c);var l;return uc(o)&&(l=Ke("generateAbstractTransformGrouping",{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),s.push(l||i.icon),{children:s,attributes:r}}}},X3={mixout:function(){return{layer:function(n){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=s.classes,i=r===void 0?[]:r;return Wi({type:"layer"},function(){Ln("beforeDOMElementCreation",{assembler:n,params:s});var o=[];return n(function(a){Array.isArray(a)?a.map(function(c){o=o.concat(c.abstract)}):o=o.concat(a.abstract)}),[{tag:"span",attributes:{class:["".concat(R.cssPrefix,"-layers")].concat(ce(i)).join(" ")},children:o}]})}}}},K3={mixout:function(){return{counter:function(n){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};s.title;var r=s.classes,i=r===void 0?[]:r,o=s.attributes,a=o===void 0?{}:o,c=s.styles,l=c===void 0?{}:c;return Wi({type:"counter",content:n},function(){return Ln("beforeDOMElementCreation",{content:n,params:s}),E3({content:n.toString(),extra:{attributes:a,styles:l,classes:["".concat(R.cssPrefix,"-layers-counter")].concat(ce(i))}})})}}}},Z3={mixout:function(){return{text:function(n){var s=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=s.transform,i=r===void 0?ge:r,o=s.classes,a=o===void 0?[]:o,c=s.attributes,l=c===void 0?{}:c,u=s.styles,h=u===void 0?{}:u;return Wi({type:"text",content:n},function(){return Ln("beforeDOMElementCreation",{content:n,params:s}),Gl({content:n,transform:M(M({},ge),i),extra:{attributes:l,styles:h,classes:["".concat(R.cssPrefix,"-layers-text")].concat(ce(a))}})})}}},provides:function(t){t.generateLayersText=function(n,s){var r=s.transform,i=s.extra,o=null,a=null;if(Cd){var c=parseInt(getComputedStyle(n).fontSize,10),l=n.getBoundingClientRect();o=l.width/c,a=l.height/c}return Promise.resolve([n,Gl({content:n.innerHTML,width:o,height:a,transform:r,extra:i,watchable:!0})])}}},Af=new RegExp('"',"ug"),Jl=[1105920,1112319],tu=M(M(M(M({},{FontAwesome:{normal:"fas",400:"fas"}}),_2),Rg),I2),ya=Object.keys(tu).reduce(function(e,t){return e[t.toLowerCase()]=tu[t],e},{}),Q3=Object.keys(ya).reduce(function(e,t){var n=ya[t];return e[t]=n[900]||ce(Object.entries(n))[0][1],e},{});function J3(e){var t=e.replace(Af,"");return lf(ce(t)[0]||"")}function t4(e){var t=e.getPropertyValue("font-feature-settings").includes("ss01"),n=e.getPropertyValue("content"),s=n.replace(Af,""),r=s.codePointAt(0),i=r>=Jl[0]&&r<=Jl[1],o=s.length===2?s[0]===s[1]:!1;return i||o||t}function e4(e,t){var n=e.replace(/^['"]|['"]$/g,"").toLowerCase(),s=parseInt(t),r=isNaN(s)?"normal":s;return(ya[n]||{})[r]||Q3[n]}function eu(e,t){var n="".concat($g).concat(t.replace(":","-"));return new Promise(function(s,r){if(e.getAttribute(n)!==null)return s();var i=ys(e.children),o=i.filter(function(w){return w.getAttribute(ca)===t})[0],a=Ye.getComputedStyle(e,t),c=a.getPropertyValue("font-family"),l=c.match(Wg),u=a.getPropertyValue("font-weight"),h=a.getPropertyValue("content");if(o&&!l)return e.removeChild(o),s();if(l&&h!=="none"&&h!==""){var d=a.getPropertyValue("content"),f=e4(c,u),p=J3(d),m=l[0].startsWith("FontAwesome"),g=t4(a),v=dc(f,p),_=v;if(m){var C=h3(p);C.iconName&&C.prefix&&(v=C.iconName,f=C.prefix)}if(v&&!g&&(!o||o.getAttribute(oc)!==f||o.getAttribute(ac)!==_)){e.setAttribute(n,_),o&&e.removeChild(o);var S=q3(),b=S.extra;b.attributes[ca]=t,ga(v,f).then(function(w){var x=fc(M(M({},S),{},{icons:{main:w,mask:bf()},prefix:f,iconName:_,extra:b,watchable:!0})),y=ut.createElementNS("http://www.w3.org/2000/svg","svg");t==="::before"?e.insertBefore(y,e.firstChild):e.appendChild(y),y.outerHTML=x.map(function(E){return vr(E)}).join(`
`),e.removeAttribute(n),s()}).catch(r)}else s()}else s()})}function n4(e){return Promise.all([eu(e,"::before"),eu(e,"::after")])}function s4(e){return e.parentNode!==document.head&&!~Vg.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(ca)&&(!e.parentNode||e.parentNode.tagName!=="svg")}var r4=function(t){return!!t&&Jd.some(function(n){return t.includes(n)})},i4=function(t){if(!t)return[];var n=new Set,s=t.split(/,(?![^()]*\))/).map(function(c){return c.trim()});s=s.flatMap(function(c){return c.includes("(")?c:c.split(",").map(function(l){return l.trim()})});var r=Kr(s),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;if(r4(o)){var a=Jd.reduce(function(c,l){return c.replace(l,"")},o);a!==""&&a!=="*"&&n.add(a)}}}catch(c){r.e(c)}finally{r.f()}return n};function nu(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(Pe){var n;if(t)n=e;else if(R.searchPseudoElementsFullScan)n=e.querySelectorAll("*");else{var s=new Set,r=Kr(document.styleSheets),i;try{for(r.s();!(i=r.n()).done;){var o=i.value;try{var a=Kr(o.cssRules),c;try{for(a.s();!(c=a.n()).done;){var l=c.value,u=i4(l.selectorText),h=Kr(u),d;try{for(h.s();!(d=h.n()).done;){var f=d.value;s.add(f)}}catch(m){h.e(m)}finally{h.f()}}}catch(m){a.e(m)}finally{a.f()}}catch(m){R.searchPseudoElementsWarnings&&console.warn("Font Awesome: cannot parse stylesheet: ".concat(o.href," (").concat(m.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(m){r.e(m)}finally{r.f()}if(!s.size)return;var p=Array.from(s).join(", ");try{n=e.querySelectorAll(p)}catch{}}return new Promise(function(m,g){var v=ys(n).filter(s4).map(n4),_=pc.begin("searchPseudoElements");xf(),Promise.all(v).then(function(){_(),ba(),m()}).catch(function(){_(),ba(),g()})})}}var o4={hooks:function(){return{mutationObserverCallbacks:function(n){return n.pseudoElementsCallback=nu,n}}},provides:function(t){t.pseudoElements2svg=function(n){var s=n.node,r=s===void 0?ut:s;R.searchPseudoElements&&nu(r)}}},su=!1,a4={mixout:function(){return{dom:{unwatch:function(){xf(),su=!0}}}},hooks:function(){return{bootstrap:function(){Kl(fa("mutationObserverCallbacks",{}))},noAuto:function(){R3()},watch:function(n){var s=n.observeMutationsRoot;su?ba():Kl(fa("mutationObserverCallbacks",{observeMutationsRoot:s}))}}}},ru=function(t){var n={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return t.toLowerCase().split(" ").reduce(function(s,r){var i=r.toLowerCase().split("-"),o=i[0],a=i.slice(1).join("-");if(o&&a==="h")return s.flipX=!0,s;if(o&&a==="v")return s.flipY=!0,s;if(a=parseFloat(a),isNaN(a))return s;switch(o){case"grow":s.size=s.size+a;break;case"shrink":s.size=s.size-a;break;case"left":s.x=s.x-a;break;case"right":s.x=s.x+a;break;case"up":s.y=s.y-a;break;case"down":s.y=s.y+a;break;case"rotate":s.rotate=s.rotate+a;break}return s},n)},c4={mixout:function(){return{parse:{transform:function(n){return ru(n)}}}},hooks:function(){return{parseNodeAttributes:function(n,s){var r=s.getAttribute("data-fa-transform");return r&&(n.transform=ru(r)),n}}},provides:function(t){t.generateAbstractTransformGrouping=function(n){var s=n.main,r=n.transform,i=n.containerWidth,o=n.iconWidth,a={transform:"translate(".concat(i/2," 256)")},c="translate(".concat(r.x*32,", ").concat(r.y*32,") "),l="scale(".concat(r.size/16*(r.flipX?-1:1),", ").concat(r.size/16*(r.flipY?-1:1),") "),u="rotate(".concat(r.rotate," 0 0)"),h={transform:"".concat(c," ").concat(l," ").concat(u)},d={transform:"translate(".concat(o/2*-1," -256)")},f={outer:a,inner:h,path:d};return{tag:"g",attributes:M({},f.outer),children:[{tag:"g",attributes:M({},f.inner),children:[{tag:s.icon.tag,children:s.icon.children,attributes:M(M({},s.icon.attributes),f.path)}]}]}}}},To={x:0,y:0,width:"100%",height:"100%"};function iu(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill="black"),e}function l4(e){return e.tag==="g"?e.children:[e]}var u4={hooks:function(){return{parseNodeAttributes:function(n,s){var r=s.getAttribute("data-fa-mask"),i=r?ji(r.split(" ").map(function(o){return o.trim()})):bf();return i.prefix||(i.prefix=Xe()),n.mask=i,n.maskId=s.getAttribute("data-fa-mask-id"),n}}},provides:function(t){t.generateAbstractMask=function(n){var s=n.children,r=n.attributes,i=n.main,o=n.mask,a=n.maskId,c=n.transform,l=i.width,u=i.icon,h=o.width,d=o.icon,f=e3({transform:c,containerWidth:h,iconWidth:l}),p={tag:"rect",attributes:M(M({},To),{},{fill:"white"})},m=u.children?{children:u.children.map(iu)}:{},g={tag:"g",attributes:M({},f.inner),children:[iu(M({tag:u.tag,attributes:M(M({},u.attributes),f.path)},m))]},v={tag:"g",attributes:M({},f.outer),children:[g]},_="mask-".concat(a||$l()),C="clip-".concat(a||$l()),S={tag:"mask",attributes:M(M({},To),{},{id:_,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[p,v]},b={tag:"defs",children:[{tag:"clipPath",attributes:{id:C},children:l4(d)},S]};return s.push(b,{tag:"rect",attributes:M({fill:"currentColor","clip-path":"url(#".concat(C,")"),mask:"url(#".concat(_,")")},To)}),{children:s,attributes:r}}}},h4={provides:function(t){var n=!1;Ye.matchMedia&&(n=Ye.matchMedia("(prefers-reduced-motion: reduce)").matches),t.missingIconAbstract=function(){var s=[],r={fill:"currentColor"},i={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};s.push({tag:"path",attributes:M(M({},r),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=M(M({},i),{},{attributeName:"opacity"}),a={tag:"circle",attributes:M(M({},r),{},{cx:"256",cy:"364",r:"28"}),children:[]};return n||a.children.push({tag:"animate",attributes:M(M({},i),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:M(M({},o),{},{values:"1;0;1;1;0;1;"})}),s.push(a),s.push({tag:"path",attributes:M(M({},r),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:n?[]:[{tag:"animate",attributes:M(M({},o),{},{values:"1;0;0;0;0;1;"})}]}),n||s.push({tag:"path",attributes:M(M({},r),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:M(M({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:s}}}},d4={hooks:function(){return{parseNodeAttributes:function(n,s){var r=s.getAttribute("data-fa-symbol"),i=r===null?!1:r===""?!0:r;return n.symbol=i,n}}}},f4=[r3,Y3,X3,K3,Z3,o4,a4,c4,u4,h4,d4];w3(f4,{mixoutsTo:Xt});Xt.noAuto;Xt.config;Xt.library;Xt.dom;Xt.parse;Xt.findIconDefinition;Xt.toHtml;var p4=Xt.icon;Xt.layer;Xt.text;Xt.counter;/*!
 * Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License)
 * Copyright 2026 Fonticons, Inc.
 */var m4={prefix:"fas",iconName:"rotate",icon:[512,512,[128260,"sync-alt"],"f2f1","M480.1 192l7.9 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2S477.9 .2 471 7L419.3 58.8C375 22.1 318 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1C79.2 135.5 159.3 64 256 64 300.4 64 341.2 79 373.7 104.3L327 151c-6.9 6.9-8.9 17.2-5.2 26.2S334.3 192 344 192l136.1 0zm29.4 100.5c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-44.4 0-85.2-15-117.7-40.3L185 361c6.9-6.9 8.9-17.2 5.2-26.2S177.7 320 168 320L24 320c-13.3 0-24 10.7-24 24L0 488c0 9.7 5.8 18.5 14.8 22.2S34.1 511.8 41 505l51.8-51.8C137 489.9 194 512 256 512 385 512 491.7 416.6 509.4 292.5z"]},g4={prefix:"fas",iconName:"minus",icon:[448,512,[8211,8722,10134,"subtract"],"f068","M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"]},v4={prefix:"fas",iconName:"magnifying-glass",icon:[512,512,[128269,"search"],"f002","M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"]},b4={prefix:"fas",iconName:"key",icon:[512,512,[128273],"f084","M336 352c97.2 0 176-78.8 176-176S433.2 0 336 0 160 78.8 160 176c0 18.7 2.9 36.8 8.3 53.7L7 391c-4.5 4.5-7 10.6-7 17l0 80c0 13.3 10.7 24 24 24l80 0c13.3 0 24-10.7 24-24l0-40 40 0c13.3 0 24-10.7 24-24l0-40 40 0c6.4 0 12.5-2.5 17-7l33.3-33.3c16.9 5.4 35 8.3 53.7 8.3zM376 96a40 40 0 1 1 0 80 40 40 0 1 1 0-80z"]},y4={prefix:"fas",iconName:"trash",icon:[448,512,[],"f1f8","M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"]},w4={prefix:"fas",iconName:"ellipsis-vertical",icon:[128,512,["ellipsis-v"],"f142","M64 144a56 56 0 1 1 0-112 56 56 0 1 1 0 112zm0 224c30.9 0 56 25.1 56 56s-25.1 56-56 56-56-25.1-56-56 25.1-56 56-56zm56-112c0 30.9-25.1 56-56 56s-56-25.1-56-56 25.1-56 56-56 56 25.1 56 56z"]},_4={prefix:"fas",iconName:"circle-half-stroke",icon:[512,512,[9680,"adjust"],"f042","M448 256c0-106-86-192-192-192l0 384c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"]},C4={prefix:"fas",iconName:"square-check",icon:[448,512,[9745,9989,61510,"check-square"],"f14a","M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0zM342 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L189.1 315.2 137 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.9 7.5 18.8 7s13.4-4.1 17.5-9.8L347.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"]},x4={prefix:"fas",iconName:"hand",icon:[512,512,[129306,9995,"hand-paper"],"f256","M288 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 208c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-176c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 272c0 1.5 0 3.1 .1 4.6L67.6 283c-16-15.2-41.3-14.6-56.6 1.4S-3.6 325.7 12.4 341L124.8 448c43.1 41.1 100.4 64 160 64l19.2 0c97.2 0 176-78.8 176-176l0-208c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 112c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-176c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 176c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-208z"]},S4={prefix:"fas",iconName:"hand-point-right",icon:[512,512,[],"f0a4","M480 96c17.7 0 32 14.3 32 32s-14.3 32-32 32l-208 0 0-64 208 0zM320 288c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0zm64-64c0 17.7-14.3 32-32 32l-48 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l48 0c17.7 0 32 14.3 32 32zM288 384c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0zm-88-96l.6 0c-5.4 9.4-8.6 20.3-8.6 32 0 13.2 4 25.4 10.8 35.6-24.9 8.7-42.8 32.5-42.8 60.4 0 11.7 3.1 22.6 8.6 32l-8.6 0C71.6 448 0 376.4 0 288l0-61.7c0-42.4 16.9-83.1 46.9-113.1l11.6-11.6C82.5 77.5 115.1 64 149 64l27 0c35.3 0 64 28.7 64 64l0 88c0 22.1-17.9 40-40 40s-40-17.9-40-40l0-56c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 56c0 39.8 32.2 72 72 72z"]},A4={prefix:"fas",iconName:"guitar",icon:[512,512,[],"f7a6","M465 7c-9.4-9.4-24.6-9.4-33.9 0L383 55c-2.4 2.4-4.3 5.3-5.5 8.5l-15.4 41-77.5 77.6c-45.1-29.4-99.3-30.2-131 1.6-11 11-18 24.6-21.4 39.6-3.7 16.6-19.1 30.7-36.1 31.6-25.6 1.3-49.3 10.7-67.3 28.6-44.8 44.8-36.4 125.8 18.7 180.9S183.6 528 228.4 483.2c17.9-17.9 27.4-41.7 28.6-67.3 .9-17 15-32.3 31.6-36.1 15-3.4 28.6-10.5 39.6-21.4 31.8-31.8 31-85.9 1.6-131l77.6-77.6 41-15.4c3.2-1.2 6.1-3.1 8.5-5.5l48-48c9.4-9.4 9.4-24.6 0-33.9L465 7zM208 256a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"]},T4={prefix:"fas",iconName:"right-left",icon:[512,512,["exchange-alt"],"f362","M502.6 150.6l-96 96c-9.2 9.2-22.9 11.9-34.9 6.9S352 236.9 352 224l0-64-320 0c-17.7 0-32-14.3-32-32S14.3 96 32 96l320 0 0-64c0-12.9 7.8-24.6 19.8-29.6s25.7-2.2 34.9 6.9l96 96c12.5 12.5 12.5 32.8 0 45.3zm-397.3 352l-96-96c-12.5-12.5-12.5-32.8 0-45.3l96-96c9.2-9.2 22.9-11.9 34.9-6.9S160 275.1 160 288l0 64 320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-320 0 0 64c0 12.9-7.8 24.6-19.8 29.6s-25.7 2.2-34.9-6.9z"]},k4={prefix:"fas",iconName:"xmark",icon:[384,512,[128473,10005,10006,10060,215,"close","multiply","remove","times"],"f00d","M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"]},E4={prefix:"fas",iconName:"list",icon:[512,512,["list-squares"],"f03a","M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"]},M4={prefix:"fas",iconName:"plus",icon:[448,512,[10133,61543,"add"],"2b","M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"]},I4={prefix:"fas",iconName:"volume",icon:[512,512,[128265,"volume-medium"],"f6a8","M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"]},F4={prefix:"fas",iconName:"compass",icon:[512,512,[129517],"f14e","M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm50.7-186.9L162.4 380.6c-19.4 7.5-38.5-11.6-31-31l55.5-144.3c3.3-8.5 9.9-15.1 18.4-18.4l144.3-55.5c19.4-7.5 38.5 11.6 31 31L325.1 306.7c-3.2 8.5-9.9 15.1-18.4 18.4zM288 256a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"]},L4={prefix:"fas",iconName:"keyboard",icon:[576,512,[9e3],"f11c","M64 64C28.7 64 0 92.7 0 128L0 384c0 35.3 28.7 64 64 64l448 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L64 64zm16 64l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM64 240c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zM176 128l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zM160 240c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l224 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-224 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm80-176c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm80-80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16zm80-80c0-8.8 7.2-16 16-16l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32zm16 80l32 0c8.8 0 16 7.2 16 16l0 32c0 8.8-7.2 16-16 16l-32 0c-8.8 0-16-7.2-16-16l0-32c0-8.8 7.2-16 16-16z"]},O4={prefix:"fas",iconName:"circle-info",icon:[512,512,["info-circle"],"f05a","M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z"]};const N4={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Jr=12,D4=10,ti=6,br={Basic:[{name:"Major",extension:"",intervals:[0,4,7]},{name:"Minor",extension:"m",intervals:[0,3,7]},{name:"Power",extension:"5",intervals:[0,7]}],Open:[{name:"Sus2",extension:"sus2",intervals:[0,2,7]},{name:"Sus4",extension:"sus4",intervals:[0,5,7]},{name:"Sus2 Dominant 7",extension:"7sus2",intervals:[0,2,7,10]},{name:"Sus4 Dominant 7",extension:"7sus4",intervals:[0,5,7,10]}],Warm:[{name:"6th",extension:"6",intervals:[0,4,7,9]},{name:"Minor 6th",extension:"m6",intervals:[0,3,7,9]},{name:"Add 9",extension:"add9",intervals:[0,4,7,14]},{name:"Minor Add 9",extension:"madd9",intervals:[0,3,7,14]},{name:"Major 9",extension:"maj9",intervals:[0,4,11,14]},{name:"Minor 9",extension:"m9",intervals:[0,3,10,14]}],Soul:[{name:"Dominant 7",extension:"7",intervals:[0,4,7,10]},{name:"Minor 7",extension:"m7",intervals:[0,3,7,10]},{name:"Major 7",extension:"maj7",intervals:[0,4,7,11]},{name:"Minor Major 7",extension:"mM7",intervals:[0,3,7,11]},{name:"Half-Diminished",extension:"m7b5",intervals:[0,3,6,10]},{name:"Minor Major 7 b5",extension:"mM7b5",intervals:[0,3,6,11]},{name:"Major 7 b5",extension:"maj7b5",intervals:[0,4,6,11]},{name:"Major 7 #5",extension:"maj7#5",intervals:[0,4,8,11]},{name:"9",extension:"9",intervals:[0,4,10,14]},{name:"11",extension:"11",intervals:[0,4,10,17]},{name:"13",extension:"13",intervals:[0,4,10,21]},{name:"Minor 11",extension:"m11",intervals:[0,3,10,17]},{name:"Minor 13",extension:"m13",intervals:[0,3,9,21]}],Tense:[{name:"Diminished",extension:"dim",intervals:[0,3,6]},{name:"Diminished 7",extension:"dim7",intervals:[0,3,6,9]},{name:"Augmented",extension:"aug",intervals:[0,4,8]},{name:"Augmented 7",extension:"aug7",intervals:[0,4,8,10]},{name:"Dominant 7 b5",extension:"7b5",intervals:[0,4,6,10]},{name:"Dominant 7 b9",extension:"7b9",intervals:[0,4,7,13]},{name:"Dominant 7 b9 #5",extension:"7b9#5",intervals:[0,4,8,13]},{name:"Dominant 7 #9",extension:"7#9",intervals:[0,4,10,15]}]},z4=Object.values(br).flat();function P4(e,t){if(t==="All")return e;const n=new Set(br[t].map(s=>s.extension));return e.filter(s=>n.has(s.type))}const R4={};z4.forEach(e=>{R4[e.extension]=e.intervals});const $4={"C#":1,"C#dim":2,"C#m":3,Cdim:1,Cm9:1,E6:1,Edim:1,Em:2};function Ie(e){const t=e.match(/^([A-Ga-g])([#b]*)(-?\d+)?$/);if(!t)throw new Error(`Invalid note: ${e}`);const[,n,s]=t;let r=N4[n.toUpperCase()];for(const i of s)r+=i==="#"?1:-1;return(r%12+12)%12}function B4(e,t){const n=new Map,s=r=>`${Ie(r.root)}:${r.type}`;for(const r of e){const i=s(r);n.has(i)||n.set(i,{...r,comparisonClass:"comparison-primary"})}for(const r of t){const i=s(r),o=n.get(i);o?o.comparisonClass==="comparison-primary"&&(o.comparisonClass="comparison-overlap"):n.set(i,{...r,comparisonClass:"comparison-secondary"})}return[...n.values()].sort((r,i)=>r.name.localeCompare(i.name))}function Tf(e,t){return t.size>0&&[...t].every(n=>e.includes(n))}function V4(e,t,n,s){return e&&e.length===t.length&&e.every((r,i)=>r===(t[i]??-1))?2:n.length===s.size?1:0}function q4({tuning:e=["G4","C4","E4","A4"],root:t="C",intervals:n=[0,4,7],maxFret:s=12,limit:r=20}){const i=Ie(t),o=new Set(n.map(h=>(i+h)%12)),a=e.map(h=>{const d=Ie(h),f=[];for(let p=0;p<=s;p++)o.has((d+p)%12)&&f.push(p);return f.unshift(-1),f}),c=[];function l(h,d){if(h===a.length){const f=new Set(d.map((C,S)=>C<0?null:(Ie(e[S])+C)%12).filter(C=>C!==null));if(![...o].every(C=>f.has(C)))return;const p=d.filter(C=>C>0),m=p.length?Math.max(...p):0,g=p.length?Math.min(...p):0,v=m-g,_=m*4+v*2+d.reduce((C,S)=>C+Math.max(0,S),0)+p.length+d.filter(C=>C===-1).length*20;c.push({frets:[...d],score:_});return}for(const f of a[h])l(h+1,[...d,f])}l(0,[]),c.sort((h,d)=>h.score-d.score);const u=new Set;return c.filter(h=>{const d=h.frets.join(",");return u.has(d)?!1:(u.add(d),!0)}).slice(0,r).map(h=>h.frets)}function j4({tuning:e,root:t,intervals:n}){return q4({tuning:e,root:t,intervals:n,maxFret:Jr,limit:1/0}).filter(s=>{const r=s.filter(i=>i>0);return r.length===0||Math.max(...r)-Math.min(...r)<ti-1}).slice(0,D4)}const W4=new Set(Object.values(br).flat().map(({extension:e})=>e)),gc="fretchord.favourites.v1";function U4(e){const t=e.getItem(gc);if(t===null)return[];const n=JSON.parse(t);if(!Array.isArray(n))throw new SyntaxError("Stored My chords must be an array.");const s=kf(n);return s.length!==n.length&&console.error("Stored My chords contain invalid or duplicate chord IDs."),s}function G4(e,t){e.setItem(gc,JSON.stringify(t))}function vi(e){return`${Ie(e.root)}:${e.type}`}function wa(e){if(typeof e!="string")return null;const t=e.indexOf(":");if(t<1)return null;const n=Number(e.slice(0,t)),s=e.slice(t+1);return!Number.isInteger(n)||n<0||n>11||!W4.has(s)?null:{rootPitchClass:n,type:s}}function kf(e){if(!Array.isArray(e))return[];const t=[];for(const n of e){const s=wa(n);if(!s)continue;const r=`${s.rootPitchClass}:${s.type}`;t.includes(r)||t.push(r)}return t}function H4(e,t){const n=vi(t);return e.includes(n)?e:[...e,n]}function Y4(e,t){return e.filter(n=>n!==t)}function X4(e,t,n,s){if(t===n)return e;const r=e.indexOf(t),i=e.indexOf(n);if(r===-1||i===-1)return e;const o=[...e];o.splice(r,1);const a=o.indexOf(n)+Number(s??r<i);return o.splice(a,0,t),o}function K4(e,t,n){const s=e.querySelector(".diagram").getBoundingClientRect();return{x:t.clientX,y:t.clientY,offsetX:t.clientX-s.left,offsetY:t.clientY-s.top,width:s.width,height:s.height,name:n.name}}const Z4={createChordDrag(e,t,n){return{startX:t.clientX,startY:t.clientY,...K4(e,t,n),id:vi(n),source:this.toolbar==="mychords"?"mychords":"explore",active:!1}},activateChordDrag(e){e.active=!0,this.draggedChord={id:e.id,source:e.source}},chordDragTarget(e){const t=document.elementFromPoint(e.clientX,e.clientY);if(!t)return null;const n=t.closest("nav.drop-toolbar [data-drop-action]");if(n)return{type:"drop-section",element:n};const s=t.closest("#chords .chord");return s&&this.toolbar==="mychords"?{type:"chord",element:s}:null},moveActiveChordDrag(e,t){e.x=t.clientX,e.y=t.clientY;const n=this.chordDragTarget(t),s=(n==null?void 0:n.type)==="chord"?n.element.dataset.chordId:null;this.dragTarget=(n==null?void 0:n.type)==="drop-section"?`drop:${n.element.dataset.dropAction}`:s===e.id?null:s,e.source==="mychords"&&this.scrollChordDrag(e)},scrollChordDrag(e){e.scrollFrame==null&&(e.scrollFrame=requestAnimationFrame(()=>{if(e.scrollFrame=null,!e.active)return;const t=document.getElementById("chords"),n=t.getBoundingClientRect();if(e.x<n.left||e.x>=n.right||e.y<n.top||e.y>=n.bottom)return;const s=Math.min(40,n.width/4,n.height/4),r=(l,u,h)=>l<u+s?-10:l>h-s?10:0,i=r(e.x,n.left,n.right),o=r(e.y,n.top,n.bottom),a=t.scrollLeft,c=t.scrollTop;t.scrollBy(i,o),(t.scrollLeft!==a||t.scrollTop!==c)&&this.moveActiveChordDrag(e,{clientX:e.x,clientY:e.y})}))},dropActiveChordDrag(e){var n;const t=this.chordDragTarget(e);(t==null?void 0:t.type)==="drop-section"?t.element.dataset.dropAction==="add"&&((n=this.draggedChord)==null?void 0:n.source)==="explore"?this.addMychordsId(this.draggedChord.id):t.element.dataset.dropAction==="remove"&&this.draggedChord&&(this.draggedChord.source==="explore"||this.toolbar==="mychords"&&this.draggedChord.source==="mychords")?this.removeMychordsChord(this.draggedChord.id):console.error("Unable to handle chord drop action:",t.element.dataset.dropAction):(t==null?void 0:t.type)==="chord"&&this.dropChordOnMychords(t.element.dataset.chordId)},clearChordDrag(){this.draggedChord=null,this.dragTarget=null},stopChordDrag(e){e.active=!1,e.scrollFrame!=null&&cancelAnimationFrame(e.scrollFrame),this.clearChordDrag()},startChordPointer(e,t){e.pointerType==="touch"||!e.isPrimary||e.button!==0||this.pointerChordDrag||this.touchChordDrag||(this.pointerChordDrag={...this.createChordDrag(e.currentTarget,e,t),pointerId:e.pointerId,element:e.currentTarget,cancelled:!1},e.currentTarget.setPointerCapture(e.pointerId))},moveChordPointer(e){const t=this.pointerChordDrag;if(!(!t||t.pointerId!==e.pointerId||t.cancelled)){if(!t.active){if(Math.hypot(e.clientX-t.startX,e.clientY-t.startY)<5)return;this.activateChordDrag(t)}this.moveActiveChordDrag(t,e)}},clickChord(e){this.suppressChordClick||this.toggleChord(e)},suppressNextChordClick(){this.suppressChordClick=!0,setTimeout(()=>{this.suppressChordClick=!1},0)},endChordPointer(e){const t=this.pointerChordDrag;!t||t.pointerId!==e.pointerId||((t.active||t.cancelled)&&(this.suppressNextChordClick(),t.active&&this.dropActiveChordDrag(e)),this.finishChordPointer())},cancelChordPointer(){const e=this.pointerChordDrag;e&&(e.active?(e.cancelled=!0,this.stopChordDrag(e)):e.cancelled||this.finishChordPointer())},finishChordPointer(){const e=this.pointerChordDrag;e&&(this.pointerChordDrag=null,e.element.hasPointerCapture(e.pointerId)&&e.element.releasePointerCapture(e.pointerId),this.stopChordDrag(e))},startChordTouch(e,t){if(this.pointerChordDrag)return;if(e.touches.length!==1||this.touchChordDrag){this.cancelChordTouch();return}const n=e.changedTouches[0];this.touchChordDrag={...this.createChordDrag(e.currentTarget,n,t),identifier:n.identifier,timer:null},this.touchChordDrag.timer=setTimeout(()=>{!this.touchChordDrag||this.touchChordDrag.identifier!==n.identifier||this.activateChordDrag(this.touchChordDrag)},350)},moveChordTouch(e){const t=this.touchChordDrag;if(!t)return;const n=Array.from(e.changedTouches).find(s=>s.identifier===t.identifier);if(n){if(!t.active){if(Math.hypot(n.clientX-t.startX,n.clientY-t.startY)>10){this.cancelChordTouch();return}t.x=n.clientX,t.y=n.clientY;return}e.preventDefault(),this.moveActiveChordDrag(t,n)}},endChordTouch(e){const t=this.touchChordDrag;if(!t)return;const n=Array.from(e.changedTouches).find(s=>s.identifier===t.identifier);n&&(t.active&&(e.preventDefault(),this.suppressNextChordClick(),this.dropActiveChordDrag(n)),this.cancelChordTouch())},cancelChordTouch(){const e=this.touchChordDrag;e&&(clearTimeout(e.timer),this.touchChordDrag=null,this.stopChordDrag(e))}};function Q4(e){if(e.some(c=>!Number.isInteger(c)||c<-1||c>Jr))throw new RangeError(`Chord frets must be integers between -1 and ${Jr}`);const t=e.filter(c=>c>0),n=t.length?Math.max(...t):0,s=t.length?Math.min(...t):0,r=ti-1,i=Jr-r+1,o=n>=ti?Math.min(s,i):0,a=Array.from({length:ti},(c,l)=>e.map(u=>l===0&&u===-1?"mute":l===0&&u===0?"open":l>0&&u>0&&u===(o||1)+l-1?"dot":"empty"));return{firstFret:o,rows:a}}const ou=.1,J4=.7,tv=.3,ev=.25,nv=.2;function sv(e,t=[]){const{firstFret:n,rows:s}=Q4(e),r=e.length,i=s.length,o=l=>Number.isInteger(t[l])&&t[l]>=0&&t[l]<=3?` note${t[l]}`:"",a=[`<rect class="bg" width="${r}" height="${i}"/>`,n===0?`<rect class="zero" width="${r}" height="1"/>`:"",`<path class="grid" d="${Array.from({length:i-1},(l,u)=>`M0 ${u+1}H${r}`).join("")}"/>`];return s.forEach((l,u)=>l.forEach((h,d)=>{const f=d+.5,p=u+.5;if(h==="dot")a.push(`<circle class="down${o(d)}" cx="${f}" cy="${p}" r="${tv}"/>`);else if(h==="open")a.push(`<circle class="open${o(d)}" cx="${f}" cy="${p}" r="${ev}"/>`);else if(h==="mute"){const m=nv;a.push(`<path class="mute" d="M${f-m} ${p-m}L${f+m} ${p+m}M${f+m} ${p-m}L${f-m} ${p+m}"/>`)}})),n>0&&a.push(`<text class="fret-number" x="${r+ou}" y="1.5">${n}</text>`),`<svg viewBox="0 0 ${r+ou+J4} ${i}" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">${a.join("")}</svg>`}const Ef={Major:{C:["C","D","E","F","G","A","B"],Db:["Db","Eb","F","Gb","Ab","Bb","C"],D:["D","E","F#","G","A","B","C#"],Eb:["Eb","F","G","Ab","Bb","C","D"],E:["E","F#","G#","A","B","C#","D#"],F:["F","G","A","Bb","C","D","E"],Gb:["Gb","Ab","Bb","Cb","Db","Eb","F"],G:["G","A","B","C","D","E","F#"],Ab:["Ab","Bb","C","Db","Eb","F","G"],A:["A","B","C#","D","E","F#","G#"],Bb:["Bb","C","D","Eb","F","G","A"],B:["B","C#","D#","E","F#","G#","A#"]},Minor:{C:["C","D","Eb","F","G","Ab","Bb"],"C#":["C#","D#","E","F#","G#","A","B"],D:["D","E","F","G","A","Bb","C"],Eb:["Eb","F","Gb","Ab","Bb","Cb","Db"],E:["E","F#","G","A","B","C","D"],F:["F","G","Ab","Bb","C","Db","Eb"],"F#":["F#","G#","A","B","C#","D","E"],G:["G","A","Bb","C","D","Eb","F"],"G#":["G#","A#","B","C#","D#","E","F#"],A:["A","B","C","D","E","F","G"],Bb:["Bb","C","Db","Eb","F","Gb","Ab"],B:["B","C#","D","E","F#","G","A"]},"Harm. Min.":{C:["C","D","Eb","F","G","Ab","B"],"C#":["C#","D#","E","F#","G#","A","B#"],D:["D","E","F","G","A","Bb","C#"],Eb:["Eb","F","Gb","Ab","Bb","Cb","D"],E:["E","F#","G","A","B","C","D#"],F:["F","G","Ab","Bb","C","Db","E"],"F#":["F#","G#","A","B","C#","D","E#"],G:["G","A","Bb","C","D","Eb","F#"],Ab:["Ab","Bb","Cb","Db","Eb","Fb","G"],A:["A","B","C","D","E","F","G#"],Bb:["Bb","C","Db","Eb","F","Gb","A"],B:["B","C#","D","E","F#","G","A#"]},"Mel. Min.":{C:["C","D","Eb","F","G","A","B"],"C#":["C#","D#","E","F#","G#","A#","B#"],D:["D","E","F","G","A","B","C#"],Eb:["Eb","F","Gb","Ab","Bb","C","D"],E:["E","F#","G","A","B","C#","D#"],F:["F","G","Ab","Bb","C","D","E"],"F#":["F#","G#","A","B","C#","D#","E#"],G:["G","A","Bb","C","D","E","F#"],Ab:["Ab","Bb","Cb","Db","Eb","F","G"],A:["A","B","C","D","E","F#","G#"],Bb:["Bb","C","Db","Eb","F","G","A"],B:["B","C#","D","E","F#","G#","A#"]},"Minor Pent.":{C:["C","Eb","F","G","Bb"],"C#":["C#","E","F#","G#","B"],D:["D","F","G","A","C"],Eb:["Eb","Gb","Ab","Bb","Db"],E:["E","G","A","B","D"],F:["F","Ab","Bb","C","Eb"],"F#":["F#","A","B","C#","E"],G:["G","Bb","C","D","F"],"G#":["G#","B","C#","D#","F#"],A:["A","C","D","E","G"],Bb:["Bb","Db","Eb","F","Ab"],B:["B","D","E","F#","A"]},"Major Pent.":{C:["C","D","E","G","A"],Db:["Db","Eb","F","Ab","Bb"],D:["D","E","F#","A","B"],Eb:["Eb","F","G","Bb","C"],E:["E","F#","G#","B","C#"],F:["F","G","A","C","D"],Gb:["Gb","Ab","Bb","Db","Eb"],G:["G","A","B","D","E"],Ab:["Ab","Bb","C","Eb","F"],A:["A","B","C#","E","F#"],Bb:["Bb","C","D","F","G"],B:["B","C#","D#","F#","G#"]},Blues:{C:["C","Eb","F","F#","G","Bb"],"C#":["C#","E","F#","G","G#","B"],D:["D","F","G","G#","A","C"],Eb:["Eb","Gb","Ab","A","Bb","Db"],E:["E","G","A","A#","B","D"],F:["F","Ab","Bb","B","C","Eb"],"F#":["F#","A","B","C","C#","E"],G:["G","Bb","C","C#","D","F"],Ab:["Ab","Cb","Db","D","Eb","Gb"],A:["A","C","D","D#","E","G"],Bb:["Bb","Db","Eb","E","F","Ab"],B:["B","D","E","F","F#","A"]},Dorian:{C:["C","D","Eb","F","G","A","Bb"],"C#":["C#","D#","E","F#","G#","A#","B"],D:["D","E","F","G","A","B","C"],Eb:["Eb","F","Gb","Ab","Bb","C","Db"],E:["E","F#","G","A","B","C#","D"],F:["F","G","Ab","Bb","C","D","Eb"],"F#":["F#","G#","A","B","C#","D#","E"],G:["G","A","Bb","C","D","E","F"],Ab:["Ab","Bb","Cb","Db","Eb","F","Gb"],A:["A","B","C","D","E","F#","G"],Bb:["Bb","C","Db","Eb","F","G","Ab"],B:["B","C#","D","E","F#","G#","A"]},Mixolydian:{C:["C","D","E","F","G","A","Bb"],Db:["Db","Eb","F","Gb","Ab","Bb","Cb"],D:["D","E","F#","G","A","B","C"],Eb:["Eb","F","G","Ab","Bb","C","Db"],E:["E","F#","G#","A","B","C#","D"],F:["F","G","A","Bb","C","D","Eb"],Gb:["Gb","Ab","Bb","Cb","Db","Eb","Fb"],G:["G","A","B","C","D","E","F"],Ab:["Ab","Bb","C","Db","Eb","F","Gb"],A:["A","B","C#","D","E","F#","G"],Bb:["Bb","C","D","Eb","F","G","Ab"],B:["B","C#","D#","E","F#","G#","A"]},Lydian:{C:["C","D","E","F#","G","A","B"],Db:["Db","Eb","F","G","Ab","Bb","C"],D:["D","E","F#","G#","A","B","C#"],Eb:["Eb","F","G","A","Bb","C","D"],E:["E","F#","G#","A#","B","C#","D#"],F:["F","G","A","B","C","D","E"],Gb:["Gb","Ab","Bb","C","Db","Eb","F"],G:["G","A","B","C#","D","E","F#"],Ab:["Ab","Bb","C","D","Eb","F","G"],A:["A","B","C#","D#","E","F#","G#"],Bb:["Bb","C","D","E","F","G","A"],B:["B","C#","D#","E#","F#","G#","A#"]},Phrygian:{C:["C","Db","Eb","F","G","Ab","Bb"],"C#":["C#","D","E","F#","G#","A","B"],D:["D","Eb","F","G","A","Bb","C"],Eb:["Eb","Fb","Gb","Ab","Bb","Cb","Db"],E:["E","F","G","A","B","C","D"],F:["F","Gb","Ab","Bb","C","Db","Eb"],"F#":["F#","G","A","B","C#","D","E"],G:["G","Ab","Bb","C","D","Eb","F"],"G#":["G#","A","B","C#","D#","E","F#"],A:["A","Bb","C","D","E","F","G"],Bb:["Bb","Cb","Db","Eb","F","Gb","Ab"],B:["B","C","D","E","F#","G","A"]}};function rv(e,t){const n=new Set(e.map(Ie)),s=new Set(t.map(Ie));return n.size===s.size&&[...n].every(r=>s.has(r))}function iv(e){const t=new Set(e);return t.size<3?[]:Object.entries(Ef).flatMap(([n,s])=>Object.entries(s).flatMap(([r,i])=>Tf(i.map(Ie),t)?[{key:r,scale:n,notes:i}]:[]))}const ov={"Minor Pent.":[["m","m7","m11","madd9"],["","6","maj7","add9"],["m","m7","m11","sus2","sus4"],["m","","7","7b9"],["","6","add9","7"]],"Major Pent.":[["","maj7","6","add9","maj9","sus2","5"],["m","m7","m11","sus2","sus4"],["m","m7","m11"],["","7","9","13","7sus2","7sus4","5"],["m","m7","m9","m11","madd9"]],Blues:[["7","9","13","7#9","7b9","7b5","7b9#5"],["","6","add9","sus2"],["7","9","13","7#9","7b5","7b9#5","7sus2","7sus4"],["dim","dim7"],["7","9","13","7#9","7b9","7b5","7b9#5"],["","7","9","13"]]},au=[{attack:.94,brightness:1.06,resonance:-45e-5,timing:0},{attack:1.06,brightness:.94,resonance:3e-4,timing:-.003},{attack:.97,brightness:1.045,resonance:-3e-4,timing:.0045},{attack:1.03,brightness:.955,resonance:45e-5,timing:-.0015}];function cu(e){let t=59;const n=e.map(s=>{let r=60+Ie(s);for(;r<=t;)r+=12;return t=r,r});return n.length&&n.push(n[0]+12),n}function av(e,t){return e.map((n,s)=>n<0?null:t[s]+n)}function cv(e){let t=null,n=0;for(let s=0;s<e.length;s++){if(e[s]===null)continue;const r=440*2**((e[s]-69)/12);for(let i=s+1;i<e.length;i++){if(e[i]===null)continue;const o=440*2**((e[i]-69)/12);for(let a=1;a<=5;a++)for(let c=1;c<=5;c++){const l=o*c;if(l>3e3)continue;const u=Math.abs(1200*Math.log2(r*a/l));if(u>=18)continue;const h=(1-u/18)/(a*c);h>n&&(n=h,t={sourceIndex:s,targetIndex:i,frequency:l})}}}return t}function lv(e,t,n=!1){return e.flatMap((s,r)=>{if(s===null)return[];const i=r%au.length,o=n?au[i]:null;return[{pitch:s,stringIndex:i,time:r*t+((o==null?void 0:o.timing)??0),attack:(o==null?void 0:o.attack)??1,brightness:(o==null?void 0:o.brightness)??1,resonance:(o==null?void 0:o.resonance)??0}]})}const Br={gCEA:[67,60,64,69],GCEA:[55,60,64,69],"aDF#B":[69,62,66,71],DGBE:[50,55,59,64]},uv=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];function hv(e){return e.map(t=>uv[t%12])}const Mf="15.1.22",lu=(e,t,n)=>({endTime:t,insertTime:n,type:"exponentialRampToValue",value:e}),uu=(e,t,n)=>({endTime:t,insertTime:n,type:"linearRampToValue",value:e}),_a=(e,t)=>({startTime:t,type:"setValue",value:e}),If=(e,t,n)=>({duration:n,startTime:t,type:"setValueCurve",values:e}),Ff=(e,t,{startTime:n,target:s,timeConstant:r})=>s+(t-s)*Math.exp((n-e)/r),ts=e=>e.type==="exponentialRampToValue",bi=e=>e.type==="linearRampToValue",je=e=>ts(e)||bi(e),vc=e=>e.type==="setValue",ke=e=>e.type==="setValueCurve",yi=(e,t,n,s)=>{const r=e[t];return r===void 0?s:je(r)||vc(r)?r.value:ke(r)?r.values[r.values.length-1]:Ff(n,yi(e,t-1,r.startTime,s),r)},hu=(e,t,n,s,r)=>n===void 0?[s.insertTime,r]:je(n)?[n.endTime,n.value]:vc(n)?[n.startTime,n.value]:ke(n)?[n.startTime+n.duration,n.values[n.values.length-1]]:[n.startTime,yi(e,t-1,n.startTime,r)],Ca=e=>e.type==="cancelAndHold",xa=e=>e.type==="cancelScheduledValues",qe=e=>Ca(e)||xa(e)?e.cancelTime:ts(e)||bi(e)?e.endTime:e.startTime,du=(e,t,n,{endTime:s,value:r})=>n===r?r:0<n&&0<r||n<0&&r<0?n*(r/n)**((e-t)/(s-t)):e<s?n:r,fu=(e,t,n,{endTime:s,value:r})=>n+(e-t)/(s-t)*(r-n),Lf=(e,t)=>{const n=Math.floor(t);if(n===t)return e[n];const s=Math.ceil(t);return(1-(t-n))*e[n]+(1-(s-t))*e[s]},dv=(e,{duration:t,startTime:n,values:s})=>{const r=(e-n)/t*(s.length-1);return Lf(s,r)},fv=(e,t,n)=>{const s=e.length,r=Math.max(1,Math.floor(n/t*s))+1,i=e instanceof Float32Array?new Float32Array(r):e.slice(0,r);for(let o=0;o<r;o+=1){const c=o/(r-1)*n/t*(s-1);i[o]=Lf(e,c)}return i},Vr=e=>e.type==="setTarget";class pv{constructor(t){this._automationEvents=[],this._currenTime=0,this._defaultValue=t}[Symbol.iterator](){return this._automationEvents[Symbol.iterator]()}add(t){const n=qe(t);if(Ca(t)||xa(t)){const s=this._automationEvents.findIndex(i=>xa(t)&&ke(i)?i.startTime+i.duration>=n:qe(i)>=n),r=this._automationEvents[s];if(s!==-1&&(this._automationEvents=this._automationEvents.slice(0,s)),Ca(t)){const i=this._automationEvents[this._automationEvents.length-1];if(r!==void 0&&je(r)){if(i!==void 0&&Vr(i))throw new Error("The internal list is malformed.");const o=i===void 0?r.insertTime:ke(i)?i.startTime+i.duration:qe(i),a=i===void 0?this._defaultValue:ke(i)?i.values[i.values.length-1]:i.value,c=ts(r)?du(n,o,a,r):fu(n,o,a,r),l=ts(r)?lu(c,n,this._currenTime):uu(c,n,this._currenTime);this._automationEvents.push(l)}if(i!==void 0&&Vr(i)&&this._automationEvents.push(_a(this.getValue(n),n)),i!==void 0&&ke(i)&&i.startTime+i.duration>n){const o=n-i.startTime;this._automationEvents[this._automationEvents.length-1]=If(fv(i.values,i.duration,o),i.startTime,o)}}}else{const s=this._automationEvents.findIndex(o=>qe(o)>n),r=s===-1?this._automationEvents[this._automationEvents.length-1]:this._automationEvents[s-1];if(r!==void 0&&ke(r)&&qe(r)+r.duration>n)return!1;const i=ts(t)?lu(t.value,t.endTime,this._currenTime):bi(t)?uu(t.value,n,this._currenTime):t;if(s===-1)this._automationEvents.push(i);else{if(ke(t)&&n+t.duration>qe(this._automationEvents[s]))return!1;this._automationEvents.splice(s,0,i)}}return!0}flush(t){const n=this._automationEvents.findIndex(s=>qe(s)>t);if(n>1){const s=this._automationEvents.slice(n-1),r=s[0];Vr(r)&&s.unshift(_a(yi(this._automationEvents,n-2,r.startTime,this._defaultValue),r.startTime)),this._automationEvents=s}}getValue(t){if(this._automationEvents.length===0)return this._defaultValue;const n=this._automationEvents.findIndex(o=>qe(o)>t),s=this._automationEvents[n],r=(n===-1?this._automationEvents.length:n)-1,i=this._automationEvents[r];if(i!==void 0&&Vr(i)&&(s===void 0||!je(s)||s.insertTime>t))return Ff(t,yi(this._automationEvents,r-1,i.startTime,this._defaultValue),i);if(i!==void 0&&vc(i)&&(s===void 0||!je(s)))return i.value;if(i!==void 0&&ke(i)&&(s===void 0||!je(s)||i.startTime+i.duration>t))return t<i.startTime+i.duration?dv(t,i):i.values[i.values.length-1];if(i!==void 0&&je(i)&&(s===void 0||!je(s)))return i.value;if(s!==void 0&&ts(s)){const[o,a]=hu(this._automationEvents,r,i,s,this._defaultValue);return du(t,o,a,s)}if(s!==void 0&&bi(s)){const[o,a]=hu(this._automationEvents,r,i,s,this._defaultValue);return fu(t,o,a,s)}return this._defaultValue}}const mv=e=>({cancelTime:e,type:"cancelAndHold"}),gv=e=>({cancelTime:e,type:"cancelScheduledValues"}),vv=(e,t)=>({endTime:t,type:"exponentialRampToValue",value:e}),bv=(e,t)=>({endTime:t,type:"linearRampToValue",value:e}),yv=(e,t,n)=>({startTime:t,target:e,timeConstant:n,type:"setTarget"}),wv=()=>new DOMException("","AbortError"),_v=e=>(t,n,[s,r,i],o)=>{e(t[r],[n,s,i],a=>a[0]===n&&a[1]===s,o)},Cv=e=>(t,n,s)=>{const r=[];for(let i=0;i<s.numberOfInputs;i+=1)r.push(new Set);e.set(t,{activeInputs:r,outputs:new Set,passiveInputs:new WeakMap,renderer:n})},xv=e=>(t,n)=>{e.set(t,{activeInputs:new Set,passiveInputs:new WeakMap,renderer:n})},ls=new WeakSet,Of=new WeakMap,bc=new WeakMap,Nf=new WeakMap,yc=new WeakMap,Ui=new WeakMap,Df=new WeakMap,Sa=new WeakMap,Aa=new WeakMap,Ta=new WeakMap,zf={construct(){return zf}},Sv=e=>{try{const t=new Proxy(e,zf);new t}catch{return!1}return!0},pu=/^import(?:(?:[\s]+[\w]+|(?:[\s]+[\w]+[\s]*,)?[\s]*\{[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?(?:[\s]*,[\s]*[\w]+(?:[\s]+as[\s]+[\w]+)?)*[\s]*}|(?:[\s]+[\w]+[\s]*,)?[\s]*\*[\s]+as[\s]+[\w]+)[\s]+from)?(?:[\s]*)("([^"\\]|\\.)+"|'([^'\\]|\\.)+')(?:[\s]*);?/,mu=(e,t)=>{const n=[];let s=e.replace(/^[\s]+/,""),r=s.match(pu);for(;r!==null;){const i=r[1].slice(1,-1),o=r[0].replace(/([\s]+)?;?$/,"").replace(i,new URL(i,t).toString());n.push(o),s=s.slice(r[0].length).replace(/^[\s]+/,""),r=s.match(pu)}return[n.join(";"),s]},gu=e=>{if(e!==void 0&&!Array.isArray(e))throw new TypeError("The parameterDescriptors property of given value for processorCtor is not an array.")},vu=e=>{if(!Sv(e))throw new TypeError("The given value for processorCtor should be a constructor.");if(e.prototype===null||typeof e.prototype!="object")throw new TypeError("The given value for processorCtor should have a prototype.")},Av=(e,t,n,s,r,i,o,a,c,l,u,h,d)=>{let f=0;return(p,m,g={credentials:"omit"})=>{const v=u.get(p);if(v!==void 0&&v.has(m))return Promise.resolve();const _=l.get(p);if(_!==void 0){const b=_.get(m);if(b!==void 0)return b}const C=i(p),S=C.audioWorklet===void 0?r(m).then(([b,w])=>{const[x,y]=mu(b,w),E=`${x};((a,b)=>{(a[b]=a[b]||[]).push((AudioWorkletProcessor,global,registerProcessor,sampleRate,self,window)=>{${y}
})})(window,'_AWGS')`;return n(E)}).then(()=>{const b=d._AWGS.pop();if(b===void 0)throw new SyntaxError;s(C.currentTime,C.sampleRate,()=>b(class{},void 0,(w,x)=>{if(w.trim()==="")throw t();const y=Aa.get(C);if(y!==void 0){if(y.has(w))throw t();vu(x),gu(x.parameterDescriptors),y.set(w,x)}else vu(x),gu(x.parameterDescriptors),Aa.set(C,new Map([[w,x]]))},C.sampleRate,void 0,void 0))}):Promise.all([r(m),Promise.resolve(e(h,h))]).then(([[b,w],x])=>{const y=f+1;f=y;const[E,k]=mu(b,w),L=`${E};((AudioWorkletProcessor,registerProcessor)=>{${k}
})(${x?"AudioWorkletProcessor":"class extends AudioWorkletProcessor {__b=new WeakSet();constructor(){super();(p=>p.postMessage=(q=>(m,t)=>q.call(p,m,t?t.filter(u=>!this.__b.has(u)):t))(p.postMessage))(this.port)}}"},(n,p)=>registerProcessor(n,class extends p{${x?"":"__c = (a) => a.forEach(e=>this.__b.add(e.buffer));"}process(i,o,p){${x?"":"i.forEach(this.__c);o.forEach(this.__c);this.__c(Object.values(p));"}return super.process(i.map(j=>j.some(k=>k.length===0)?[]:j),o,p)}}));registerProcessor('__sac${y}',class extends AudioWorkletProcessor{process(){return !1}})`,q=new Blob([L],{type:"application/javascript; charset=utf-8"}),D=URL.createObjectURL(q);return C.audioWorklet.addModule(D,g).then(()=>{if(a(C))return C;const z=o(C);return z.audioWorklet.addModule(D,g).then(()=>z)}).then(z=>{if(c===null)throw new SyntaxError;try{new c(z,`__sac${y}`)}catch{throw new SyntaxError}}).finally(()=>URL.revokeObjectURL(D))});return _===void 0?l.set(p,new Map([[m,S]])):_.set(m,S),S.then(()=>{const b=u.get(p);b===void 0?u.set(p,new Set([m])):b.add(m)}).finally(()=>{const b=l.get(p);b!==void 0&&b.delete(m)}),S}},le=(e,t)=>{const n=e.get(t);if(n===void 0)throw new Error("A value with the given key could not be found.");return n},Gi=(e,t)=>{const n=Array.from(e).filter(t);if(n.length>1)throw Error("More than one element was found.");if(n.length===0)throw Error("No element was found.");const[s]=n;return e.delete(s),s},Pf=(e,t,n,s)=>{const r=le(e,t),i=Gi(r,o=>o[0]===n&&o[1]===s);return r.size===0&&e.delete(t),i},yr=e=>le(Df,e),us=e=>{if(ls.has(e))throw new Error("The AudioNode is already stored.");ls.add(e),yr(e).forEach(t=>t(!0))},Rf=e=>"port"in e,wr=e=>{if(!ls.has(e))throw new Error("The AudioNode is not stored.");ls.delete(e),yr(e).forEach(t=>t(!1))},ka=(e,t)=>{!Rf(e)&&t.every(n=>n.size===0)&&wr(e)},Tv=(e,t,n,s,r,i,o,a,c,l,u,h,d)=>{const f=new WeakMap;return(p,m,g,v,_)=>{const{activeInputs:C,passiveInputs:S}=i(m),{outputs:b}=i(p),w=a(p),x=y=>{const E=c(m),k=c(p);if(y){const T=Pf(S,p,g,v);e(C,p,T,!1),!_&&!h(p)&&n(k,E,g,v),d(m)&&us(m)}else{const T=s(C,p,g,v);t(S,v,T,!1),!_&&!h(p)&&r(k,E,g,v);const A=o(m);if(A===0)u(m)&&ka(m,C);else{const O=f.get(m);O!==void 0&&clearTimeout(O),f.set(m,setTimeout(()=>{u(m)&&ka(m,C)},A*1e3))}}};return l(b,[m,g,v],y=>y[0]===m&&y[1]===g&&y[2]===v,!0)?(w.add(x),u(p)?e(C,p,[g,v,x],!0):t(S,v,[p,g,x],!0),!0):!1}},kv=e=>(t,n,[s,r,i],o)=>{const a=t.get(s);a===void 0?t.set(s,new Set([[r,n,i]])):e(a,[r,n,i],c=>c[0]===r&&c[1]===n,o)},Ev=e=>(t,n)=>{const s=e(t,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});n.connect(s).connect(t.destination);const r=()=>{n.removeEventListener("ended",r),n.disconnect(s),s.disconnect()};n.addEventListener("ended",r)},Mv=e=>(t,n)=>{e(t).add(n)},Iv={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",fftSize:2048,maxDecibels:-30,minDecibels:-100,smoothingTimeConstant:.8},Fv=(e,t,n,s,r,i)=>class extends e{constructor(a,c){const l=r(a),u={...Iv,...c},h=s(l,u),d=i(l)?t():null;super(a,!1,h,d),this._nativeAnalyserNode=h}get fftSize(){return this._nativeAnalyserNode.fftSize}set fftSize(a){this._nativeAnalyserNode.fftSize=a}get frequencyBinCount(){return this._nativeAnalyserNode.frequencyBinCount}get maxDecibels(){return this._nativeAnalyserNode.maxDecibels}set maxDecibels(a){const c=this._nativeAnalyserNode.maxDecibels;if(this._nativeAnalyserNode.maxDecibels=a,!(a>this._nativeAnalyserNode.minDecibels))throw this._nativeAnalyserNode.maxDecibels=c,n()}get minDecibels(){return this._nativeAnalyserNode.minDecibels}set minDecibels(a){const c=this._nativeAnalyserNode.minDecibels;if(this._nativeAnalyserNode.minDecibels=a,!(this._nativeAnalyserNode.maxDecibels>a))throw this._nativeAnalyserNode.minDecibels=c,n()}get smoothingTimeConstant(){return this._nativeAnalyserNode.smoothingTimeConstant}set smoothingTimeConstant(a){this._nativeAnalyserNode.smoothingTimeConstant=a}getByteFrequencyData(a){this._nativeAnalyserNode.getByteFrequencyData(a)}getByteTimeDomainData(a){this._nativeAnalyserNode.getByteTimeDomainData(a)}getFloatFrequencyData(a){this._nativeAnalyserNode.getFloatFrequencyData(a)}getFloatTimeDomainData(a){this._nativeAnalyserNode.getFloatTimeDomainData(a)}},Ot=(e,t)=>e.context===t,Lv=(e,t,n)=>()=>{const s=new WeakMap,r=async(i,o)=>{let a=t(i);if(!Ot(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,fftSize:a.fftSize,maxDecibels:a.maxDecibels,minDecibels:a.minDecibels,smoothingTimeConstant:a.smoothingTimeConstant};a=e(o,l)}return s.set(o,a),await n(i,o,a),a};return{render(i,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):r(i,o)}}},wi=e=>{try{e.copyToChannel(new Float32Array(1),0,-1)}catch{return!1}return!0},we=()=>new DOMException("","IndexSizeError"),wc=e=>{e.getChannelData=(t=>n=>{try{return t.call(e,n)}catch(s){throw s.code===12?we():s}})(e.getChannelData)},Ov={numberOfChannels:1},Nv=(e,t,n,s,r,i,o,a)=>{let c=null;return class $f{constructor(u){if(r===null)throw new Error("Missing the native OfflineAudioContext constructor.");const{length:h,numberOfChannels:d,sampleRate:f}={...Ov,...u};c===null&&(c=new r(1,1,44100));const p=s!==null&&t(i,i)?new s({length:h,numberOfChannels:d,sampleRate:f}):c.createBuffer(d,h,f);if(p.numberOfChannels===0)throw n();return typeof p.copyFromChannel!="function"?(o(p),wc(p)):t(wi,()=>wi(p))||a(p),e.add(p),p}static[Symbol.hasInstance](u){return u!==null&&typeof u=="object"&&Object.getPrototypeOf(u)===$f.prototype||e.has(u)}}},Vt=-34028234663852886e22,Dt=-Vt,Fe=e=>ls.has(e),Dv={buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1},zv=(e,t,n,s,r,i,o,a)=>class extends e{constructor(l,u){const h=i(l),d={...Dv,...u},f=r(h,d),p=o(h),m=p?t():null;super(l,!1,f,m),this._audioBufferSourceNodeRenderer=m,this._isBufferNullified=!1,this._isBufferSet=d.buffer!==null,this._nativeAudioBufferSourceNode=f,this._onended=null,this._playbackRate=n(this,p,f.playbackRate,Dt,Vt)}get buffer(){return this._isBufferNullified?null:this._nativeAudioBufferSourceNode.buffer}set buffer(l){if(this._nativeAudioBufferSourceNode.buffer=l,l!==null){if(this._isBufferSet)throw s();this._isBufferSet=!0}}get loop(){return this._nativeAudioBufferSourceNode.loop}set loop(l){this._nativeAudioBufferSourceNode.loop=l}get loopEnd(){return this._nativeAudioBufferSourceNode.loopEnd}set loopEnd(l){this._nativeAudioBufferSourceNode.loopEnd=l}get loopStart(){return this._nativeAudioBufferSourceNode.loopStart}set loopStart(l){this._nativeAudioBufferSourceNode.loopStart=l}get onended(){return this._onended}set onended(l){const u=typeof l=="function"?a(this,l):null;this._nativeAudioBufferSourceNode.onended=u;const h=this._nativeAudioBufferSourceNode.onended;this._onended=h!==null&&h===u?l:h}get playbackRate(){return this._playbackRate}start(l=0,u=0,h){if(this._nativeAudioBufferSourceNode.start(l,u,h),this._audioBufferSourceNodeRenderer!==null&&(this._audioBufferSourceNodeRenderer.start=h===void 0?[l,u]:[l,u,h]),this.context.state!=="closed"){us(this);const d=()=>{this._nativeAudioBufferSourceNode.removeEventListener("ended",d),Fe(this)&&wr(this)};this._nativeAudioBufferSourceNode.addEventListener("ended",d)}}stop(l=0){this._nativeAudioBufferSourceNode.stop(l),this._audioBufferSourceNodeRenderer!==null&&(this._audioBufferSourceNodeRenderer.stop=l)}},Pv=(e,t,n,s,r)=>()=>{const i=new WeakMap;let o=null,a=null;const c=async(l,u)=>{let h=n(l);const d=Ot(h,u);if(!d){const f={buffer:h.buffer,channelCount:h.channelCount,channelCountMode:h.channelCountMode,channelInterpretation:h.channelInterpretation,loop:h.loop,loopEnd:h.loopEnd,loopStart:h.loopStart,playbackRate:h.playbackRate.value};h=t(u,f),o!==null&&h.start(...o),a!==null&&h.stop(a)}return i.set(u,h),d?await e(u,l.playbackRate,h.playbackRate):await s(u,l.playbackRate,h.playbackRate),await r(l,u,h),h};return{set start(l){o=l},set stop(l){a=l},render(l,u){const h=i.get(u);return h!==void 0?Promise.resolve(h):c(l,u)}}},Rv=e=>"playbackRate"in e,$v=e=>"frequency"in e&&"gain"in e,Bv=e=>"offset"in e,Vv=e=>!("frequency"in e)&&"gain"in e,qv=e=>"detune"in e&&"frequency"in e&&!("gain"in e),jv=e=>"pan"in e,zt=e=>le(Of,e),_r=e=>le(Nf,e),Ea=(e,t)=>{const{activeInputs:n}=zt(e);n.forEach(r=>r.forEach(([i])=>{t.includes(e)||Ea(i,[...t,e])}));const s=Rv(e)?[e.playbackRate]:Rf(e)?Array.from(e.parameters.values()):$v(e)?[e.Q,e.detune,e.frequency,e.gain]:Bv(e)?[e.offset]:Vv(e)?[e.gain]:qv(e)?[e.detune,e.frequency]:jv(e)?[e.pan]:[];for(const r of s){const i=_r(r);i!==void 0&&i.activeInputs.forEach(([o])=>Ea(o,t))}Fe(e)&&wr(e)},Bf=e=>{Ea(e.destination,[])},Wv=e=>e===void 0||typeof e=="number"||typeof e=="string"&&(e==="balanced"||e==="interactive"||e==="playback"),Uv=(e,t,n,s,r,i,o,a,c)=>class extends e{constructor(u={}){if(c===null)throw new Error("Missing the native AudioContext constructor.");let h;try{h=new c(u)}catch(p){throw p.code===12&&p.message==="sampleRate is not in range"?n():p}if(h===null)throw s();if(!Wv(u.latencyHint))throw new TypeError(`The provided value '${u.latencyHint}' is not a valid enum value of type AudioContextLatencyCategory.`);if(u.sampleRate!==void 0&&h.sampleRate!==u.sampleRate)throw n();super(h,2);const{latencyHint:d}=u,{sampleRate:f}=h;if(this._baseLatency=typeof h.baseLatency=="number"?h.baseLatency:d==="balanced"?512/f:d==="interactive"||d===void 0?256/f:d==="playback"?1024/f:Math.max(2,Math.min(128,Math.round(d*f/128)))*128/f,this._nativeAudioContext=h,c.name==="webkitAudioContext"?(this._nativeGainNode=h.createGain(),this._nativeOscillatorNode=h.createOscillator(),this._nativeGainNode.gain.value=1e-37,this._nativeOscillatorNode.connect(this._nativeGainNode).connect(h.destination),this._nativeOscillatorNode.start()):(this._nativeGainNode=null,this._nativeOscillatorNode=null),this._state=null,h.state==="running"){this._state="suspended";const p=()=>{this._state==="suspended"&&(this._state=null),h.removeEventListener("statechange",p)};h.addEventListener("statechange",p)}}get baseLatency(){return this._baseLatency}get state(){return this._state!==null?this._state:this._nativeAudioContext.state}close(){return this.state==="closed"?this._nativeAudioContext.close().then(()=>{throw t()}):(this._state==="suspended"&&(this._state=null),this._nativeAudioContext.close().then(()=>{this._nativeGainNode!==null&&this._nativeOscillatorNode!==null&&(this._nativeOscillatorNode.stop(),this._nativeGainNode.disconnect(),this._nativeOscillatorNode.disconnect()),Bf(this)}))}createMediaElementSource(u){return new r(this,{mediaElement:u})}createMediaStreamDestination(){return new i(this)}createMediaStreamSource(u){return new o(this,{mediaStream:u})}createMediaStreamTrackSource(u){return new a(this,{mediaStreamTrack:u})}resume(){return this._state==="suspended"?new Promise((u,h)=>{const d=()=>{this._nativeAudioContext.removeEventListener("statechange",d),this._nativeAudioContext.state==="running"?u():this.resume().then(u,h)};this._nativeAudioContext.addEventListener("statechange",d)}):this._nativeAudioContext.resume().catch(u=>{throw u===void 0||u.code===15?t():u})}suspend(){return this._nativeAudioContext.suspend().catch(u=>{throw u===void 0?t():u})}},Gv=(e,t,n,s,r,i,o,a)=>class extends e{constructor(l,u){const h=i(l),d=o(h),f=r(h,u,d),p=d?t(a):null;super(l,!1,f,p),this._isNodeOfNativeOfflineAudioContext=d,this._nativeAudioDestinationNode=f}get channelCount(){return this._nativeAudioDestinationNode.channelCount}set channelCount(l){if(this._isNodeOfNativeOfflineAudioContext)throw s();if(l>this._nativeAudioDestinationNode.maxChannelCount)throw n();this._nativeAudioDestinationNode.channelCount=l}get channelCountMode(){return this._nativeAudioDestinationNode.channelCountMode}set channelCountMode(l){if(this._isNodeOfNativeOfflineAudioContext)throw s();this._nativeAudioDestinationNode.channelCountMode=l}get maxChannelCount(){return this._nativeAudioDestinationNode.maxChannelCount}},Hv=e=>{const t=new WeakMap,n=async(s,r)=>{const i=r.destination;return t.set(r,i),await e(s,r,i),i};return{render(s,r){const i=t.get(r);return i!==void 0?Promise.resolve(i):n(s,r)}}},Yv=(e,t,n,s,r,i,o,a)=>(c,l)=>{const u=l.listener,h=()=>{const b=new Float32Array(1),w=t(l,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:9}),x=o(l);let y=!1,E=[0,0,-1,0,1,0],k=[0,0,0];const T=()=>{if(y)return;y=!0;const q=s(l,256,9,0);q.onaudioprocess=({inputBuffer:D})=>{const z=[i(D,b,0),i(D,b,1),i(D,b,2),i(D,b,3),i(D,b,4),i(D,b,5)];z.some((j,H)=>j!==E[H])&&(u.setOrientation(...z),E=z);const Y=[i(D,b,6),i(D,b,7),i(D,b,8)];Y.some((j,H)=>j!==k[H])&&(u.setPosition(...Y),k=Y)},w.connect(q)},A=q=>D=>{D!==E[q]&&(E[q]=D,u.setOrientation(...E))},O=q=>D=>{D!==k[q]&&(k[q]=D,u.setPosition(...k))},L=(q,D,z)=>{const Y=n(l,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:D});Y.connect(w,0,q),Y.start(),Object.defineProperty(Y.offset,"defaultValue",{get(){return D}});const j=e({context:c},x,Y.offset,Dt,Vt);return a(j,"value",H=>()=>H.call(j),H=>U=>{try{H.call(j,U)}catch(st){if(st.code!==9)throw st}T(),x&&z(U)}),j.cancelAndHoldAtTime=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.cancelAndHoldAtTime),j.cancelScheduledValues=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.cancelScheduledValues),j.exponentialRampToValueAtTime=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.exponentialRampToValueAtTime),j.linearRampToValueAtTime=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.linearRampToValueAtTime),j.setTargetAtTime=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.setTargetAtTime),j.setValueAtTime=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.setValueAtTime),j.setValueCurveAtTime=(H=>x?()=>{throw r()}:(...U)=>{const st=H.apply(j,U);return T(),st})(j.setValueCurveAtTime),j};return{forwardX:L(0,0,A(0)),forwardY:L(1,0,A(1)),forwardZ:L(2,-1,A(2)),positionX:L(6,0,O(0)),positionY:L(7,0,O(1)),positionZ:L(8,0,O(2)),upX:L(3,0,A(3)),upY:L(4,1,A(4)),upZ:L(5,0,A(5))}},{forwardX:d,forwardY:f,forwardZ:p,positionX:m,positionY:g,positionZ:v,upX:_,upY:C,upZ:S}=u.forwardX===void 0?h():u;return{get forwardX(){return d},get forwardY(){return f},get forwardZ(){return p},get positionX(){return m},get positionY(){return g},get positionZ(){return v},get upX(){return _},get upY(){return C},get upZ(){return S}}},_i=e=>"context"in e,Cr=e=>_i(e[0]),Vn=(e,t,n,s)=>{for(const r of e)if(n(r)){if(s)return!1;throw Error("The set contains at least one similar element.")}return e.add(t),!0},bu=(e,t,[n,s],r)=>{Vn(e,[t,n,s],i=>i[0]===t&&i[1]===n,r)},yu=(e,[t,n,s],r)=>{const i=e.get(t);i===void 0?e.set(t,new Set([[n,s]])):Vn(i,[n,s],o=>o[0]===n,r)},ws=e=>"inputs"in e,Ci=(e,t,n,s)=>{if(ws(t)){const r=t.inputs[s];return e.connect(r,n,0),[r,n,0]}return e.connect(t,n,s),[t,n,s]},Vf=(e,t,n)=>{for(const s of e)if(s[0]===t&&s[1]===n)return e.delete(s),s;return null},Xv=(e,t,n)=>Gi(e,s=>s[0]===t&&s[1]===n),qf=(e,t)=>{if(!yr(e).delete(t))throw new Error("Missing the expected event listener.")},jf=(e,t,n)=>{const s=le(e,t),r=Gi(s,i=>i[0]===n);return s.size===0&&e.delete(t),r},xi=(e,t,n,s)=>{ws(t)?e.disconnect(t.inputs[s],n,0):e.disconnect(t,n,s)},ht=e=>le(bc,e),sr=e=>le(yc,e),On=e=>Sa.has(e),ei=e=>!ls.has(e),wu=(e,t)=>new Promise(n=>{if(t!==null)n(!0);else{const s=e.createScriptProcessor(256,1,1),r=e.createGain(),i=e.createBuffer(1,2,44100),o=i.getChannelData(0);o[0]=1,o[1]=1;const a=e.createBufferSource();a.buffer=i,a.loop=!0,a.connect(s).connect(e.destination),a.connect(r),a.disconnect(r),s.onaudioprocess=c=>{const l=c.inputBuffer.getChannelData(0);Array.prototype.some.call(l,u=>u===1)?n(!0):n(!1),a.stop(),s.onaudioprocess=null,a.disconnect(s),s.disconnect(e.destination)},a.start()}}),ko=(e,t)=>{const n=new Map;for(const s of e)for(const r of s){const i=n.get(r);n.set(r,i===void 0?1:i+1)}n.forEach((s,r)=>t(r,s))},Si=e=>"context"in e,Kv=e=>{const t=new Map;e.connect=(n=>(s,r=0,i=0)=>{const o=Si(s)?n(s,r,i):n(s,r),a=t.get(s);return a===void 0?t.set(s,[{input:i,output:r}]):a.every(c=>c.input!==i||c.output!==r)&&a.push({input:i,output:r}),o})(e.connect.bind(e)),e.disconnect=(n=>(s,r,i)=>{if(n.apply(e),s===void 0)t.clear();else if(typeof s=="number")for(const[o,a]of t){const c=a.filter(l=>l.output!==s);c.length===0?t.delete(o):t.set(o,c)}else if(t.has(s))if(r===void 0)t.delete(s);else{const o=t.get(s);if(o!==void 0){const a=o.filter(c=>c.output!==r&&(c.input!==i||i===void 0));a.length===0?t.delete(s):t.set(s,a)}}for(const[o,a]of t)a.forEach(c=>{Si(o)?e.connect(o,c.output,c.input):e.connect(o,c.output)})})(e.disconnect)},Zv=(e,t,n,s)=>{const{activeInputs:r,passiveInputs:i}=_r(t),{outputs:o}=zt(e),a=yr(e),c=l=>{const u=ht(e),h=sr(t);if(l){const d=jf(i,e,n);bu(r,e,d,!1),!s&&!On(e)&&u.connect(h,n)}else{const d=Xv(r,e,n);yu(i,d,!1),!s&&!On(e)&&u.disconnect(h,n)}};return Vn(o,[t,n],l=>l[0]===t&&l[1]===n,!0)?(a.add(c),Fe(e)?bu(r,e,[n,c],!0):yu(i,[e,n,c],!0),!0):!1},Qv=(e,t,n,s)=>{const{activeInputs:r,passiveInputs:i}=zt(t),o=Vf(r[s],e,n);return o===null?[Pf(i,e,n,s)[2],!1]:[o[2],!0]},Jv=(e,t,n)=>{const{activeInputs:s,passiveInputs:r}=_r(t),i=Vf(s,e,n);return i===null?[jf(r,e,n)[1],!1]:[i[2],!0]},_c=(e,t,n,s,r)=>{const[i,o]=Qv(e,n,s,r);if(i!==null&&(qf(e,i),o&&!t&&!On(e)&&xi(ht(e),ht(n),s,r)),Fe(n)){const{activeInputs:a}=zt(n);ka(n,a)}},Cc=(e,t,n,s)=>{const[r,i]=Jv(e,n,s);r!==null&&(qf(e,r),i&&!t&&!On(e)&&ht(e).disconnect(sr(n),s))},tb=(e,t)=>{const n=zt(e),s=[];for(const r of n.outputs)Cr(r)?_c(e,t,...r):Cc(e,t,...r),s.push(r[0]);return n.outputs.clear(),s},eb=(e,t,n)=>{const s=zt(e),r=[];for(const i of s.outputs)i[1]===n&&(Cr(i)?_c(e,t,...i):Cc(e,t,...i),r.push(i[0]),s.outputs.delete(i));return r},nb=(e,t,n,s,r)=>{const i=zt(e);return Array.from(i.outputs).filter(o=>o[0]===n&&(s===void 0||o[1]===s)&&(r===void 0||o[2]===r)).map(o=>(Cr(o)?_c(e,t,...o):Cc(e,t,...o),i.outputs.delete(o),o[0]))},sb=(e,t,n,s,r,i,o,a,c,l,u,h,d,f,p,m)=>class extends l{constructor(v,_,C,S){super(C),this._context=v,this._nativeAudioNode=C;const b=u(v);h(b)&&n(wu,()=>wu(b,m))!==!0&&Kv(C),bc.set(this,C),Df.set(this,new Set),v.state!=="closed"&&_&&us(this),e(this,S,C)}get channelCount(){return this._nativeAudioNode.channelCount}set channelCount(v){this._nativeAudioNode.channelCount=v}get channelCountMode(){return this._nativeAudioNode.channelCountMode}set channelCountMode(v){this._nativeAudioNode.channelCountMode=v}get channelInterpretation(){return this._nativeAudioNode.channelInterpretation}set channelInterpretation(v){this._nativeAudioNode.channelInterpretation=v}get context(){return this._context}get numberOfInputs(){return this._nativeAudioNode.numberOfInputs}get numberOfOutputs(){return this._nativeAudioNode.numberOfOutputs}connect(v,_=0,C=0){if(_<0||_>=this._nativeAudioNode.numberOfOutputs)throw r();const S=u(this._context),b=p(S);if(d(v)||f(v))throw i();if(_i(v)){const y=ht(v);try{const k=Ci(this._nativeAudioNode,y,_,C),T=ei(this);(b||T)&&this._nativeAudioNode.disconnect(...k),this.context.state!=="closed"&&!T&&ei(v)&&us(v)}catch(k){throw k.code===12?i():k}if(t(this,v,_,C,b)){const k=c([this],v);ko(k,s(b))}return v}const w=sr(v);if(w.name==="playbackRate"&&w.maxValue===1024)throw o();try{this._nativeAudioNode.connect(w,_),(b||ei(this))&&this._nativeAudioNode.disconnect(w,_)}catch(y){throw y.code===12?i():y}if(Zv(this,v,_,b)){const y=c([this],v);ko(y,s(b))}}disconnect(v,_,C){let S;const b=u(this._context),w=p(b);if(v===void 0)S=tb(this,w);else if(typeof v=="number"){if(v<0||v>=this.numberOfOutputs)throw r();S=eb(this,w,v)}else{if(_!==void 0&&(_<0||_>=this.numberOfOutputs)||_i(v)&&C!==void 0&&(C<0||C>=v.numberOfInputs))throw r();if(S=nb(this,w,v,_,C),S.length===0)throw i()}for(const x of S){const y=c([this],x);ko(y,a)}}},rb=(e,t,n,s,r,i,o,a,c,l,u,h,d)=>(f,p,m,g=null,v=null)=>{const _=m.value,C=new pv(_),S=p?s(C):null,b={get defaultValue(){return _},get maxValue(){return g===null?m.maxValue:g},get minValue(){return v===null?m.minValue:v},get value(){return m.value},set value(w){m.value=w,b.setValueAtTime(w,f.context.currentTime)},cancelAndHoldAtTime(w){if(typeof m.cancelAndHoldAtTime=="function")S===null&&C.flush(f.context.currentTime),C.add(r(w)),m.cancelAndHoldAtTime(w);else{const x=Array.from(C).pop();S===null&&C.flush(f.context.currentTime),C.add(r(w));const y=Array.from(C).pop();m.cancelScheduledValues(w),x!==y&&y!==void 0&&(y.type==="exponentialRampToValue"?m.exponentialRampToValueAtTime(y.value,y.endTime):y.type==="linearRampToValue"?m.linearRampToValueAtTime(y.value,y.endTime):y.type==="setValue"?m.setValueAtTime(y.value,y.startTime):y.type==="setValueCurve"&&m.setValueCurveAtTime(y.values,y.startTime,y.duration))}return b},cancelScheduledValues(w){return S===null&&C.flush(f.context.currentTime),C.add(i(w)),m.cancelScheduledValues(w),b},exponentialRampToValueAtTime(w,x){if(w===0)throw new RangeError;if(!Number.isFinite(x)||x<0)throw new RangeError;const y=f.context.currentTime;return S===null&&C.flush(y),Array.from(C).length===0&&(C.add(l(_,y)),m.setValueAtTime(_,y)),C.add(o(w,x)),m.exponentialRampToValueAtTime(w,x),b},linearRampToValueAtTime(w,x){const y=f.context.currentTime;return S===null&&C.flush(y),Array.from(C).length===0&&(C.add(l(_,y)),m.setValueAtTime(_,y)),C.add(a(w,x)),m.linearRampToValueAtTime(w,x),b},setTargetAtTime(w,x,y){return S===null&&C.flush(f.context.currentTime),C.add(c(w,x,y)),m.setTargetAtTime(w,x,y),b},setValueAtTime(w,x){return S===null&&C.flush(f.context.currentTime),C.add(l(w,x)),m.setValueAtTime(w,x),b},setValueCurveAtTime(w,x,y){const E=w instanceof Float32Array?w:new Float32Array(w);if(h!==null&&h.name==="webkitAudioContext"){const k=x+y,T=f.context.sampleRate,A=Math.ceil(x*T),O=Math.floor(k*T),L=O-A,q=new Float32Array(L);for(let z=0;z<L;z+=1){const Y=(E.length-1)/y*((A+z)/T-x),j=Math.floor(Y),H=Math.ceil(Y);q[z]=j===H?E[j]:(1-(Y-j))*E[j]+(1-(H-Y))*E[H]}S===null&&C.flush(f.context.currentTime),C.add(u(q,x,y)),m.setValueCurveAtTime(q,x,y);const D=O/T;D<k&&d(b,q[q.length-1],D),d(b,E[E.length-1],k)}else S===null&&C.flush(f.context.currentTime),C.add(u(E,x,y)),m.setValueCurveAtTime(E,x,y);return b}};return n.set(b,m),t.set(b,f),e(b,S),b},ib=e=>({replay(t){for(const n of e)if(n.type==="exponentialRampToValue"){const{endTime:s,value:r}=n;t.exponentialRampToValueAtTime(r,s)}else if(n.type==="linearRampToValue"){const{endTime:s,value:r}=n;t.linearRampToValueAtTime(r,s)}else if(n.type==="setTarget"){const{startTime:s,target:r,timeConstant:i}=n;t.setTargetAtTime(r,s,i)}else if(n.type==="setValue"){const{startTime:s,value:r}=n;t.setValueAtTime(r,s)}else if(n.type==="setValueCurve"){const{duration:s,startTime:r,values:i}=n;t.setValueCurveAtTime(i,r,s)}else throw new Error("Can't apply an unknown automation.")}});class Wf{constructor(t){this._map=new Map(t)}get size(){return this._map.size}entries(){return this._map.entries()}forEach(t,n=null){return this._map.forEach((s,r)=>t.call(n,s,r,this))}get(t){return this._map.get(t)}has(t){return this._map.has(t)}keys(){return this._map.keys()}values(){return this._map.values()}}const ob={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:1,numberOfOutputs:1,parameterData:{},processorOptions:{}},ab=(e,t,n,s,r,i,o,a,c,l,u,h,d,f)=>class extends t{constructor(m,g,v){var _;const C=a(m),S=c(C),b=u({...ob,...v});d(b);const w=Aa.get(C),x=w==null?void 0:w.get(g),y=S||C.state!=="closed"?C:(_=o(C))!==null&&_!==void 0?_:C,E=r(y,S?null:m.baseLatency,l,g,x,b),k=S?s(g,b,x):null;super(m,!0,E,k);const T=[];E.parameters.forEach((O,L)=>{const q=n(this,S,O);T.push([L,q])}),this._nativeAudioWorkletNode=E,this._onprocessorerror=null,this._parameters=new Wf(T),S&&e(C,this);const{activeInputs:A}=i(this);h(E,A)}get onprocessorerror(){return this._onprocessorerror}set onprocessorerror(m){const g=typeof m=="function"?f(this,m):null;this._nativeAudioWorkletNode.onprocessorerror=g;const v=this._nativeAudioWorkletNode.onprocessorerror;this._onprocessorerror=v!==null&&v===g?m:v}get parameters(){return this._parameters===null?this._nativeAudioWorkletNode.parameters:this._parameters}get port(){return this._nativeAudioWorkletNode.port}};function Ai(e,t,n,s,r){if(typeof e.copyFromChannel=="function")t[n].byteLength===0&&(t[n]=new Float32Array(128)),e.copyFromChannel(t[n],s,r);else{const i=e.getChannelData(s);if(t[n].byteLength===0)t[n]=i.slice(r,r+128);else{const o=new Float32Array(i.buffer,r*Float32Array.BYTES_PER_ELEMENT,128);t[n].set(o)}}}const Uf=(e,t,n,s,r)=>{typeof e.copyToChannel=="function"?t[n].byteLength!==0&&e.copyToChannel(t[n],s,r):t[n].byteLength!==0&&e.getChannelData(s).set(t[n],r)},Ti=(e,t)=>{const n=[];for(let s=0;s<e;s+=1){const r=[],i=typeof t=="number"?t:t[s];for(let o=0;o<i;o+=1)r.push(new Float32Array(128));n.push(r)}return n},cb=(e,t)=>{const n=le(Ta,e),s=ht(t);return le(n,s)},lb=async(e,t,n,s,r,i,o)=>{const a=t===null?Math.ceil(e.context.length/128)*128:t.length,c=s.channelCount*s.numberOfInputs,l=r.reduce((g,v)=>g+v,0),u=l===0?null:n.createBuffer(l,a,n.sampleRate);if(i===void 0)throw new Error("Missing the processor constructor.");const h=zt(e),d=await cb(n,e),f=Ti(s.numberOfInputs,s.channelCount),p=Ti(s.numberOfOutputs,r),m=Array.from(e.parameters.keys()).reduce((g,v)=>({...g,[v]:new Float32Array(128)}),{});for(let g=0;g<a;g+=128){if(s.numberOfInputs>0&&t!==null)for(let v=0;v<s.numberOfInputs;v+=1)for(let _=0;_<s.channelCount;_+=1)Ai(t,f[v],_,_,g);i.parameterDescriptors!==void 0&&t!==null&&i.parameterDescriptors.forEach(({name:v},_)=>{Ai(t,m,v,c+_,g)});for(let v=0;v<s.numberOfInputs;v+=1)for(let _=0;_<r[v];_+=1)p[v][_].byteLength===0&&(p[v][_]=new Float32Array(128));try{const v=f.map((C,S)=>h.activeInputs[S].size===0?[]:C),_=o(g/n.sampleRate,n.sampleRate,()=>d.process(v,p,m));if(u!==null)for(let C=0,S=0;C<s.numberOfOutputs;C+=1){for(let b=0;b<r[C];b+=1)Uf(u,p[C],b,S+b,g);S+=r[C]}if(!_)break}catch(v){e.dispatchEvent(new ErrorEvent("processorerror",{colno:v.colno,filename:v.filename,lineno:v.lineno,message:v.message}));break}}return u},ub=(e,t,n,s,r,i,o,a,c,l,u,h,d,f,p,m)=>(g,v,_)=>{const C=new WeakMap;let S=null;const b=async(w,x)=>{let y=u(w),E=null;const k=Ot(y,x),T=Array.isArray(v.outputChannelCount)?v.outputChannelCount:Array.from(v.outputChannelCount);if(h===null){const A=T.reduce((D,z)=>D+z,0),O=r(x,{channelCount:Math.max(1,A),channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:Math.max(1,A)}),L=[];for(let D=0;D<w.numberOfOutputs;D+=1)L.push(s(x,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:T[D]}));const q=o(x,{channelCount:v.channelCount,channelCountMode:v.channelCountMode,channelInterpretation:v.channelInterpretation,gain:1});q.connect=t.bind(null,L),q.disconnect=c.bind(null,L),E=[O,L,q]}else k||(y=new h(x,g));if(C.set(x,E===null?y:E[2]),E!==null){if(S===null){if(_===void 0)throw new Error("Missing the processor constructor.");if(d===null)throw new Error("Missing the native OfflineAudioContext constructor.");const z=w.channelCount*w.numberOfInputs,Y=_.parameterDescriptors===void 0?0:_.parameterDescriptors.length,j=z+Y;S=lb(w,j===0?null:await(async()=>{const U=new d(j,Math.ceil(w.context.length/128)*128,x.sampleRate),st=[],Ut=[];for(let dt=0;dt<v.numberOfInputs;dt+=1)st.push(o(U,{channelCount:v.channelCount,channelCountMode:v.channelCountMode,channelInterpretation:v.channelInterpretation,gain:1})),Ut.push(r(U,{channelCount:v.channelCount,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:v.channelCount}));const Gt=await Promise.all(Array.from(w.parameters.values()).map(async dt=>{const Nt=i(U,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:dt.value});return await f(U,dt,Nt.offset),Nt})),Z=s(U,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:Math.max(1,z+Y)});for(let dt=0;dt<v.numberOfInputs;dt+=1){st[dt].connect(Ut[dt]);for(let Nt=0;Nt<v.channelCount;Nt+=1)Ut[dt].connect(Z,Nt,dt*v.channelCount+Nt)}for(const[dt,Nt]of Gt.entries())Nt.connect(Z,0,z+dt),Nt.start(0);return Z.connect(U.destination),await Promise.all(st.map(dt=>p(w,U,dt))),m(U)})(),x,v,T,_,l)}const A=await S,O=n(x,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),[L,q,D]=E;A!==null&&(O.buffer=A,O.start(0)),O.connect(L);for(let z=0,Y=0;z<w.numberOfOutputs;z+=1){const j=q[z];for(let H=0;H<T[z];H+=1)L.connect(j,Y+H,H);Y+=T[z]}return D}if(k)for(const[A,O]of w.parameters.entries())await e(x,O,y.parameters.get(A));else for(const[A,O]of w.parameters.entries())await f(x,O,y.parameters.get(A));return await p(w,x,y),y};return{render(w,x){a(x,w);const y=C.get(x);return y!==void 0?Promise.resolve(y):b(w,x)}}},hb=(e,t,n,s,r,i,o,a,c,l,u,h,d,f,p,m,g,v,_,C)=>class extends p{constructor(b,w){super(b,w),this._nativeContext=b,this._audioWorklet=e===void 0?void 0:{addModule:(x,y)=>e(this,x,y)}}get audioWorklet(){return this._audioWorklet}createAnalyser(){return new t(this)}createBiquadFilter(){return new r(this)}createBuffer(b,w,x){return new n({length:w,numberOfChannels:b,sampleRate:x})}createBufferSource(){return new s(this)}createChannelMerger(b=6){return new i(this,{numberOfInputs:b})}createChannelSplitter(b=6){return new o(this,{numberOfOutputs:b})}createConstantSource(){return new a(this)}createConvolver(){return new c(this)}createDelay(b=1){return new u(this,{maxDelayTime:b})}createDynamicsCompressor(){return new h(this)}createGain(){return new d(this)}createIIRFilter(b,w){return new f(this,{feedback:w,feedforward:b})}createOscillator(){return new m(this)}createPanner(){return new g(this)}createPeriodicWave(b,w,x={disableNormalization:!1}){return new v(this,{...x,imag:w,real:b})}createStereoPanner(){return new _(this)}createWaveShaper(){return new C(this)}decodeAudioData(b,w,x){return l(this._nativeContext,b).then(y=>(typeof w=="function"&&w(y),y),y=>{throw typeof x=="function"&&x(y),y})}},db={Q:1,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",detune:0,frequency:350,gain:0,type:"lowpass"},fb=(e,t,n,s,r,i,o,a)=>class extends e{constructor(l,u){const h=i(l),d={...db,...u},f=r(h,d),p=o(h),m=p?n():null;super(l,!1,f,m),this._Q=t(this,p,f.Q,Dt,Vt),this._detune=t(this,p,f.detune,1200*Math.log2(Dt),-1200*Math.log2(Dt)),this._frequency=t(this,p,f.frequency,l.sampleRate/2,0),this._gain=t(this,p,f.gain,40*Math.log10(Dt),Vt),this._nativeBiquadFilterNode=f,a(this,1)}get detune(){return this._detune}get frequency(){return this._frequency}get gain(){return this._gain}get Q(){return this._Q}get type(){return this._nativeBiquadFilterNode.type}set type(l){this._nativeBiquadFilterNode.type=l}getFrequencyResponse(l,u,h){try{this._nativeBiquadFilterNode.getFrequencyResponse(l,u,h)}catch(d){throw d.code===11?s():d}if(l.length!==u.length||u.length!==h.length)throw s()}},pb=(e,t,n,s,r)=>()=>{const i=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Ot(l,c);if(!u){const h={Q:l.Q.value,channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,detune:l.detune.value,frequency:l.frequency.value,gain:l.gain.value,type:l.type};l=t(c,h)}return i.set(c,l),u?(await e(c,a.Q,l.Q),await e(c,a.detune,l.detune),await e(c,a.frequency,l.frequency),await e(c,a.gain,l.gain)):(await s(c,a.Q,l.Q),await s(c,a.detune,l.detune),await s(c,a.frequency,l.frequency),await s(c,a.gain,l.gain)),await r(a,c,l),l};return{render(a,c){const l=i.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},mb=(e,t)=>(n,s)=>{const r=t.get(n);if(r!==void 0)return r;const i=e.get(n);if(i!==void 0)return i;try{const o=s();return o instanceof Promise?(e.set(n,o),o.catch(()=>!1).then(a=>(e.delete(n),t.set(n,a),a))):(t.set(n,o),o)}catch{return t.set(n,!1),!1}},gb={channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:6},vb=(e,t,n,s,r)=>class extends e{constructor(o,a){const c=s(o),l={...gb,...a},u=n(c,l),h=r(c)?t():null;super(o,!1,u,h)}},bb=(e,t,n)=>()=>{const s=new WeakMap,r=async(i,o)=>{let a=t(i);if(!Ot(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,numberOfInputs:a.numberOfInputs};a=e(o,l)}return s.set(o,a),await n(i,o,a),a};return{render(i,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):r(i,o)}}},yb={channelCount:6,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:6},wb=(e,t,n,s,r,i)=>class extends e{constructor(a,c){const l=s(a),u=i({...yb,...c}),h=n(l,u),d=r(l)?t():null;super(a,!1,h,d)}},_b=(e,t,n)=>()=>{const s=new WeakMap,r=async(i,o)=>{let a=t(i);if(!Ot(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,numberOfOutputs:a.numberOfOutputs};a=e(o,l)}return s.set(o,a),await n(i,o,a),a};return{render(i,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):r(i,o)}}},Cb=e=>(t,n,s)=>e(n,t,s),xb=e=>(t,n,s=0,r=0)=>{const i=t[s];if(i===void 0)throw e();return Si(n)?i.connect(n,0,r):i.connect(n,0)},Sb=e=>(t,n)=>{const s=e(t,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),r=t.createBuffer(1,2,44100);return s.buffer=r,s.loop=!0,s.connect(n),s.start(),()=>{s.stop(),s.disconnect(n)}},Ab={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",offset:1},Tb=(e,t,n,s,r,i,o)=>class extends e{constructor(c,l){const u=r(c),h={...Ab,...l},d=s(u,h),f=i(u),p=f?n():null;super(c,!1,d,p),this._constantSourceNodeRenderer=p,this._nativeConstantSourceNode=d,this._offset=t(this,f,d.offset,Dt,Vt),this._onended=null}get offset(){return this._offset}get onended(){return this._onended}set onended(c){const l=typeof c=="function"?o(this,c):null;this._nativeConstantSourceNode.onended=l;const u=this._nativeConstantSourceNode.onended;this._onended=u!==null&&u===l?c:u}start(c=0){if(this._nativeConstantSourceNode.start(c),this._constantSourceNodeRenderer!==null&&(this._constantSourceNodeRenderer.start=c),this.context.state!=="closed"){us(this);const l=()=>{this._nativeConstantSourceNode.removeEventListener("ended",l),Fe(this)&&wr(this)};this._nativeConstantSourceNode.addEventListener("ended",l)}}stop(c=0){this._nativeConstantSourceNode.stop(c),this._constantSourceNodeRenderer!==null&&(this._constantSourceNodeRenderer.stop=c)}},kb=(e,t,n,s,r)=>()=>{const i=new WeakMap;let o=null,a=null;const c=async(l,u)=>{let h=n(l);const d=Ot(h,u);if(!d){const f={channelCount:h.channelCount,channelCountMode:h.channelCountMode,channelInterpretation:h.channelInterpretation,offset:h.offset.value};h=t(u,f),o!==null&&h.start(o),a!==null&&h.stop(a)}return i.set(u,h),d?await e(u,l.offset,h.offset):await s(u,l.offset,h.offset),await r(l,u,h),h};return{set start(l){o=l},set stop(l){a=l},render(l,u){const h=i.get(u);return h!==void 0?Promise.resolve(h):c(l,u)}}},Eb=e=>t=>(e[0]=t,e[0]),Mb={buffer:null,channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",disableNormalization:!1},Ib=(e,t,n,s,r,i)=>class extends e{constructor(a,c){const l=s(a),u={...Mb,...c},h=n(l,u),f=r(l)?t():null;super(a,!1,h,f),this._isBufferNullified=!1,this._nativeConvolverNode=h,u.buffer!==null&&i(this,u.buffer.duration)}get buffer(){return this._isBufferNullified?null:this._nativeConvolverNode.buffer}set buffer(a){if(this._nativeConvolverNode.buffer=a,a===null&&this._nativeConvolverNode.buffer!==null){const c=this._nativeConvolverNode.context;this._nativeConvolverNode.buffer=c.createBuffer(1,1,c.sampleRate),this._isBufferNullified=!0,i(this,0)}else this._isBufferNullified=!1,i(this,this._nativeConvolverNode.buffer===null?0:this._nativeConvolverNode.buffer.duration)}get normalize(){return this._nativeConvolverNode.normalize}set normalize(a){this._nativeConvolverNode.normalize=a}},Fb=(e,t,n)=>()=>{const s=new WeakMap,r=async(i,o)=>{let a=t(i);if(!Ot(a,o)){const l={buffer:a.buffer,channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,disableNormalization:!a.normalize};a=e(o,l)}return s.set(o,a),ws(a)?await n(i,o,a.inputs[0]):await n(i,o,a),a};return{render(i,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):r(i,o)}}},Lb=(e,t)=>(n,s,r)=>{if(t===null)throw new Error("Missing the native OfflineAudioContext constructor.");try{return new t(n,s,r)}catch(i){throw i.name==="SyntaxError"?e():i}},Ob=()=>new DOMException("","DataCloneError"),_u=e=>{const{port1:t,port2:n}=new MessageChannel;return new Promise(s=>{const r=()=>{n.onmessage=null,t.close(),n.close(),s()};n.onmessage=()=>r();try{t.postMessage(e,[e])}catch{}finally{r()}})},Nb=(e,t,n,s,r,i,o,a,c,l,u)=>(h,d)=>{const f=o(h)?h:i(h);if(r.has(d)){const p=n();return Promise.reject(p)}try{r.add(d)}catch{}return t(c,()=>c(f))?f.decodeAudioData(d).then(p=>(_u(d).catch(()=>{}),t(a,()=>a(p))||u(p),e.add(p),p)):new Promise((p,m)=>{const g=async()=>{try{await _u(d)}catch{}},v=_=>{m(_),g()};try{f.decodeAudioData(d,_=>{typeof _.copyFromChannel!="function"&&(l(_),wc(_)),e.add(_),g().then(()=>p(_))},_=>{v(_===null?s():_)})}catch(_){v(_)}})},Db=(e,t,n,s,r,i,o,a)=>(c,l)=>{const u=t.get(c);if(u===void 0)throw new Error("Missing the expected cycle count.");const h=i(c.context),d=a(h);if(u===l){if(t.delete(c),!d&&o(c)){const f=s(c),{outputs:p}=n(c);for(const m of p)if(Cr(m)){const g=s(m[0]);e(f,g,m[1],m[2])}else{const g=r(m[0]);f.connect(g,m[1])}}}else t.set(c,u-l)},zb={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",delayTime:0,maxDelayTime:1},Pb=(e,t,n,s,r,i,o)=>class extends e{constructor(c,l){const u=r(c),h={...zb,...l},d=s(u,h),f=i(u),p=f?n(h.maxDelayTime):null;super(c,!1,d,p),this._delayTime=t(this,f,d.delayTime),o(this,h.maxDelayTime)}get delayTime(){return this._delayTime}},Rb=(e,t,n,s,r)=>i=>{const o=new WeakMap,a=async(c,l)=>{let u=n(c);const h=Ot(u,l);if(!h){const d={channelCount:u.channelCount,channelCountMode:u.channelCountMode,channelInterpretation:u.channelInterpretation,delayTime:u.delayTime.value,maxDelayTime:i};u=t(l,d)}return o.set(l,u),h?await e(l,c.delayTime,u.delayTime):await s(l,c.delayTime,u.delayTime),await r(c,l,u),u};return{render(c,l){const u=o.get(l);return u!==void 0?Promise.resolve(u):a(c,l)}}},$b=e=>(t,n,s,r)=>e(t[r],i=>i[0]===n&&i[1]===s),Bb=e=>(t,n)=>{e(t).delete(n)},Vb=e=>"delayTime"in e,qb=(e,t,n)=>function s(r,i){const o=_i(i)?i:n(e,i);if(Vb(o))return[];if(r[0]===o)return[r];if(r.includes(o))return[];const{outputs:a}=t(o);return Array.from(a).map(c=>s([...r,o],c[0])).reduce((c,l)=>c.concat(l),[])},qr=(e,t,n)=>{const s=t[n];if(s===void 0)throw e();return s},jb=e=>(t,n=void 0,s=void 0,r=0)=>n===void 0?t.forEach(i=>i.disconnect()):typeof n=="number"?qr(e,t,n).disconnect():Si(n)?s===void 0?t.forEach(i=>i.disconnect(n)):r===void 0?qr(e,t,s).disconnect(n,0):qr(e,t,s).disconnect(n,0,r):s===void 0?t.forEach(i=>i.disconnect(n)):qr(e,t,s).disconnect(n,0),Wb={attack:.003,channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",knee:30,ratio:12,release:.25,threshold:-24},Ub=(e,t,n,s,r,i,o,a)=>class extends e{constructor(l,u){const h=i(l),d={...Wb,...u},f=s(h,d),p=o(h),m=p?n():null;super(l,!1,f,m),this._attack=t(this,p,f.attack),this._knee=t(this,p,f.knee),this._nativeDynamicsCompressorNode=f,this._ratio=t(this,p,f.ratio),this._release=t(this,p,f.release),this._threshold=t(this,p,f.threshold),a(this,.006)}get attack(){return this._attack}get channelCount(){return this._nativeDynamicsCompressorNode.channelCount}set channelCount(l){const u=this._nativeDynamicsCompressorNode.channelCount;if(this._nativeDynamicsCompressorNode.channelCount=l,l>2)throw this._nativeDynamicsCompressorNode.channelCount=u,r()}get channelCountMode(){return this._nativeDynamicsCompressorNode.channelCountMode}set channelCountMode(l){const u=this._nativeDynamicsCompressorNode.channelCountMode;if(this._nativeDynamicsCompressorNode.channelCountMode=l,l==="max")throw this._nativeDynamicsCompressorNode.channelCountMode=u,r()}get knee(){return this._knee}get ratio(){return this._ratio}get reduction(){return typeof this._nativeDynamicsCompressorNode.reduction.value=="number"?this._nativeDynamicsCompressorNode.reduction.value:this._nativeDynamicsCompressorNode.reduction}get release(){return this._release}get threshold(){return this._threshold}},Gb=(e,t,n,s,r)=>()=>{const i=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Ot(l,c);if(!u){const h={attack:l.attack.value,channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,knee:l.knee.value,ratio:l.ratio.value,release:l.release.value,threshold:l.threshold.value};l=t(c,h)}return i.set(c,l),u?(await e(c,a.attack,l.attack),await e(c,a.knee,l.knee),await e(c,a.ratio,l.ratio),await e(c,a.release,l.release),await e(c,a.threshold,l.threshold)):(await s(c,a.attack,l.attack),await s(c,a.knee,l.knee),await s(c,a.ratio,l.ratio),await s(c,a.release,l.release),await s(c,a.threshold,l.threshold)),await r(a,c,l),l};return{render(a,c){const l=i.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},Hb=()=>new DOMException("","EncodingError"),Yb=e=>t=>new Promise((n,s)=>{if(e===null){s(new SyntaxError);return}const r=e.document.head;if(r===null)s(new SyntaxError);else{const i=e.document.createElement("script"),o=new Blob([t],{type:"application/javascript"}),a=URL.createObjectURL(o),c=e.onerror,l=()=>{e.onerror=c,URL.revokeObjectURL(a)};e.onerror=(u,h,d,f,p)=>{if(h===a||h===e.location.href&&d===1&&f===1)return l(),s(p),!1;if(c!==null)return c(u,h,d,f,p)},i.onerror=()=>{l(),s(new SyntaxError)},i.onload=()=>{l(),n()},i.src=a,i.type="module",r.appendChild(i)}}),Xb=e=>class{constructor(n){this._nativeEventTarget=n,this._listeners=new WeakMap}addEventListener(n,s,r){if(s!==null){let i=this._listeners.get(s);i===void 0&&(i=e(this,s),typeof s=="function"&&this._listeners.set(s,i)),this._nativeEventTarget.addEventListener(n,i,r)}}dispatchEvent(n){return this._nativeEventTarget.dispatchEvent(n)}removeEventListener(n,s,r){const i=s===null?void 0:this._listeners.get(s);this._nativeEventTarget.removeEventListener(n,i===void 0?null:i,r)}},Kb=e=>(t,n,s)=>{Object.defineProperties(e,{currentFrame:{configurable:!0,get(){return Math.round(t*n)}},currentTime:{configurable:!0,get(){return t}}});try{return s()}finally{e!==null&&(delete e.currentFrame,delete e.currentTime)}},Zb=e=>async t=>{try{const n=await fetch(t);if(n.ok)return[await n.text(),n.url]}catch{}throw e()},Qb={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",gain:1},Jb=(e,t,n,s,r,i)=>class extends e{constructor(a,c){const l=r(a),u={...Qb,...c},h=s(l,u),d=i(l),f=d?n():null;super(a,!1,h,f),this._gain=t(this,d,h.gain,Dt,Vt)}get gain(){return this._gain}},ty=(e,t,n,s,r)=>()=>{const i=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Ot(l,c);if(!u){const h={channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,gain:l.gain.value};l=t(c,h)}return i.set(c,l),u?await e(c,a.gain,l.gain):await s(c,a.gain,l.gain),await r(a,c,l),l};return{render(a,c){const l=i.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},ey=(e,t)=>n=>t(e,n),ny=e=>t=>{const n=e(t);if(n.renderer===null)throw new Error("Missing the renderer of the given AudioNode in the audio graph.");return n.renderer},sy=e=>t=>{var n;return(n=e.get(t))!==null&&n!==void 0?n:0},ry=e=>t=>{const n=e(t);if(n.renderer===null)throw new Error("Missing the renderer of the given AudioParam in the audio graph.");return n.renderer},iy=e=>t=>e.get(t),Et=()=>new DOMException("","InvalidStateError"),oy=e=>t=>{const n=e.get(t);if(n===void 0)throw Et();return n},ay=(e,t)=>n=>{let s=e.get(n);if(s!==void 0)return s;if(t===null)throw new Error("Missing the native OfflineAudioContext constructor.");return s=new t(1,1,44100),e.set(n,s),s},cy=e=>t=>{const n=e.get(t);if(n===void 0)throw new Error("The context has no set of AudioWorkletNodes.");return n},Hi=()=>new DOMException("","InvalidAccessError"),ly=e=>{e.getFrequencyResponse=(t=>(n,s,r)=>{if(n.length!==s.length||s.length!==r.length)throw Hi();return t.call(e,n,s,r)})(e.getFrequencyResponse)},uy={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers"},hy=(e,t,n,s,r,i)=>class extends e{constructor(a,c){const l=s(a),u=r(l),h={...uy,...c},d=t(l,u?null:a.baseLatency,h),f=u?n(h.feedback,h.feedforward):null;super(a,!1,d,f),ly(d),this._nativeIIRFilterNode=d,i(this,1)}getFrequencyResponse(a,c,l){return this._nativeIIRFilterNode.getFrequencyResponse(a,c,l)}},Gf=(e,t,n,s,r,i,o,a,c,l,u)=>{const h=l.length;let d=a;for(let f=0;f<h;f+=1){let p=n[0]*l[f];for(let m=1;m<r;m+=1){const g=d-m&c-1;p+=n[m]*i[g],p-=e[m]*o[g]}for(let m=r;m<s;m+=1)p+=n[m]*i[d-m&c-1];for(let m=r;m<t;m+=1)p-=e[m]*o[d-m&c-1];i[d]=l[f],o[d]=p,d=d+1&c-1,u[f]=p}return d},dy=(e,t,n,s)=>{const r=n instanceof Float64Array?n:new Float64Array(n),i=s instanceof Float64Array?s:new Float64Array(s),o=r.length,a=i.length,c=Math.min(o,a);if(r[0]!==1){for(let p=0;p<o;p+=1)i[p]/=r[0];for(let p=1;p<a;p+=1)r[p]/=r[0]}const l=32,u=new Float32Array(l),h=new Float32Array(l),d=t.createBuffer(e.numberOfChannels,e.length,e.sampleRate),f=e.numberOfChannels;for(let p=0;p<f;p+=1){const m=e.getChannelData(p),g=d.getChannelData(p);u.fill(0),h.fill(0),Gf(r,o,i,a,c,u,h,0,l,m,g)}return d},fy=(e,t,n,s,r)=>(i,o)=>{const a=new WeakMap;let c=null;const l=async(u,h)=>{let d=null,f=t(u);const p=Ot(f,h);if(h.createIIRFilter===void 0?d=e(h,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}):p||(f=h.createIIRFilter(o,i)),a.set(h,d===null?f:d),d!==null){if(c===null){if(n===null)throw new Error("Missing the native OfflineAudioContext constructor.");const g=new n(u.context.destination.channelCount,u.context.length,h.sampleRate);c=(async()=>{await s(u,g,g.destination);const v=await r(g);return dy(v,h,i,o)})()}const m=await c;return d.buffer=m,d.start(0),d}return await s(u,h,f),f};return{render(u,h){const d=a.get(h);return d!==void 0?Promise.resolve(d):l(u,h)}}},py=(e,t,n,s,r,i)=>o=>(a,c)=>{const l=e.get(a);if(l===void 0){if(!o&&i(a)){const u=s(a),{outputs:h}=n(a);for(const d of h)if(Cr(d)){const f=s(d[0]);t(u,f,d[1],d[2])}else{const f=r(d[0]);u.disconnect(f,d[1])}}e.set(a,c)}else e.set(a,l+c)},my=(e,t)=>n=>{const s=e.get(n);return t(s)||t(n)},gy=(e,t)=>n=>e.has(n)||t(n),vy=(e,t)=>n=>e.has(n)||t(n),by=(e,t)=>n=>{const s=e.get(n);return t(s)||t(n)},yy=e=>t=>e!==null&&t instanceof e,wy=e=>t=>e!==null&&typeof e.AudioNode=="function"&&t instanceof e.AudioNode,_y=e=>t=>e!==null&&typeof e.AudioParam=="function"&&t instanceof e.AudioParam,Cy=(e,t)=>n=>e(n)||t(n),xy=e=>t=>e!==null&&t instanceof e,Sy=e=>e!==null&&e.isSecureContext,Ay=(e,t,n,s)=>class extends e{constructor(i,o){const a=n(i),c=t(a,o);if(s(a))throw TypeError();super(i,!0,c,null),this._nativeMediaElementAudioSourceNode=c}get mediaElement(){return this._nativeMediaElementAudioSourceNode.mediaElement}},Ty={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"},ky=(e,t,n,s)=>class extends e{constructor(i,o){const a=n(i);if(s(a))throw new TypeError;const c={...Ty,...o},l=t(a,c);super(i,!1,l,null),this._nativeMediaStreamAudioDestinationNode=l}get stream(){return this._nativeMediaStreamAudioDestinationNode.stream}},Ey=(e,t,n,s)=>class extends e{constructor(i,o){const a=n(i),c=t(a,o);if(s(a))throw new TypeError;super(i,!0,c,null),this._nativeMediaStreamAudioSourceNode=c}get mediaStream(){return this._nativeMediaStreamAudioSourceNode.mediaStream}},My=(e,t,n)=>class extends e{constructor(r,i){const o=n(r),a=t(o,i);super(r,!0,a,null)}},Iy=(e,t,n,s,r,i)=>class extends n{constructor(a,c){super(a),this._nativeContext=a,Ui.set(this,a),s(a)&&r.set(a,new Set),this._destination=new e(this,c),this._listener=t(this,a),this._onstatechange=null}get currentTime(){return this._nativeContext.currentTime}get destination(){return this._destination}get listener(){return this._listener}get onstatechange(){return this._onstatechange}set onstatechange(a){const c=typeof a=="function"?i(this,a):null;this._nativeContext.onstatechange=c;const l=this._nativeContext.onstatechange;this._onstatechange=l!==null&&l===c?a:l}get sampleRate(){return this._nativeContext.sampleRate}get state(){return this._nativeContext.state}},rr=e=>{const t=new Uint32Array([1179011410,40,1163280727,544501094,16,131073,44100,176400,1048580,1635017060,4,0]);try{const n=e.decodeAudioData(t.buffer,()=>{});return n===void 0?!1:(n.catch(()=>{}),!0)}catch{}return!1},Fy=(e,t)=>(n,s,r)=>{const i=new Set;return n.connect=(o=>(a,c=0,l=0)=>{const u=i.size===0;if(t(a))return o.call(n,a,c,l),e(i,[a,c,l],h=>h[0]===a&&h[1]===c&&h[2]===l,!0),u&&s(),a;o.call(n,a,c),e(i,[a,c],h=>h[0]===a&&h[1]===c,!0),u&&s()})(n.connect),n.disconnect=(o=>(a,c,l)=>{const u=i.size>0;if(a===void 0)o.apply(n),i.clear();else if(typeof a=="number"){o.call(n,a);for(const d of i)d[1]===a&&i.delete(d)}else{t(a)?o.call(n,a,c,l):o.call(n,a,c);for(const d of i)d[0]===a&&(c===void 0||d[1]===c)&&(l===void 0||d[2]===l)&&i.delete(d)}const h=i.size===0;u&&h&&r()})(n.disconnect),n},ft=(e,t,n)=>{const s=t[n];s!==void 0&&s!==e[n]&&(e[n]=s)},kt=(e,t)=>{ft(e,t,"channelCount"),ft(e,t,"channelCountMode"),ft(e,t,"channelInterpretation")},Cu=e=>typeof e.getFloatTimeDomainData=="function",Ly=e=>{e.getFloatTimeDomainData=t=>{const n=new Uint8Array(t.length);e.getByteTimeDomainData(n);const s=Math.max(n.length,e.fftSize);for(let r=0;r<s;r+=1)t[r]=(n[r]-128)*.0078125;return t}},Oy=(e,t)=>(n,s)=>{const r=n.createAnalyser();if(kt(r,s),!(s.maxDecibels>s.minDecibels))throw t();return ft(r,s,"fftSize"),ft(r,s,"maxDecibels"),ft(r,s,"minDecibels"),ft(r,s,"smoothingTimeConstant"),e(Cu,()=>Cu(r))||Ly(r),r},Ny=e=>e===null?null:e.hasOwnProperty("AudioBuffer")?e.AudioBuffer:null,gt=(e,t,n)=>{const s=t[n];s!==void 0&&s!==e[n].value&&(e[n].value=s)},Dy=e=>{e.start=(t=>{let n=!1;return(s=0,r=0,i)=>{if(n)throw Et();t.call(e,s,r,i),n=!0}})(e.start)},xc=e=>{e.start=(t=>(n=0,s=0,r)=>{if(typeof r=="number"&&r<0||s<0||n<0)throw new RangeError("The parameters can't be negative.");t.call(e,n,s,r)})(e.start)},Sc=e=>{e.stop=(t=>(n=0)=>{if(n<0)throw new RangeError("The parameter can't be negative.");t.call(e,n)})(e.stop)},zy=(e,t,n,s,r,i,o,a,c,l,u)=>(h,d)=>{const f=h.createBufferSource();return kt(f,d),gt(f,d,"playbackRate"),ft(f,d,"buffer"),ft(f,d,"loop"),ft(f,d,"loopEnd"),ft(f,d,"loopStart"),t(n,()=>n(h))||Dy(f),t(s,()=>s(h))||c(f),t(r,()=>r(h))||l(f,h),t(i,()=>i(h))||xc(f),t(o,()=>o(h))||u(f,h),t(a,()=>a(h))||Sc(f),e(h,f),f},Py=e=>e===null?null:e.hasOwnProperty("AudioContext")?e.AudioContext:e.hasOwnProperty("webkitAudioContext")?e.webkitAudioContext:null,Ry=(e,t)=>(n,s,r)=>{const i=n.destination;if(i.channelCount!==s)try{i.channelCount=s}catch{}r&&i.channelCountMode!=="explicit"&&(i.channelCountMode="explicit"),i.maxChannelCount===0&&Object.defineProperty(i,"maxChannelCount",{value:s});const o=e(n,{channelCount:s,channelCountMode:i.channelCountMode,channelInterpretation:i.channelInterpretation,gain:1});return t(o,"channelCount",a=>()=>a.call(o),a=>c=>{a.call(o,c);try{i.channelCount=c}catch(l){if(c>i.maxChannelCount)throw l}}),t(o,"channelCountMode",a=>()=>a.call(o),a=>c=>{a.call(o,c),i.channelCountMode=c}),t(o,"channelInterpretation",a=>()=>a.call(o),a=>c=>{a.call(o,c),i.channelInterpretation=c}),Object.defineProperty(o,"maxChannelCount",{get:()=>i.maxChannelCount}),o.connect(i),o},$y=e=>e===null?null:e.hasOwnProperty("AudioWorkletNode")?e.AudioWorkletNode:null,By=e=>{const{port1:t}=new MessageChannel;try{t.postMessage(e)}finally{t.close()}},Vy=(e,t,n,s,r)=>(i,o,a,c,l,u)=>{if(a!==null)try{const h=new a(i,c,u),d=new Map;let f=null;if(Object.defineProperties(h,{channelCount:{get:()=>u.channelCount,set:()=>{throw e()}},channelCountMode:{get:()=>"explicit",set:()=>{throw e()}},onprocessorerror:{get:()=>f,set:p=>{typeof f=="function"&&h.removeEventListener("processorerror",f),f=typeof p=="function"?p:null,typeof f=="function"&&h.addEventListener("processorerror",f)}}}),h.addEventListener=(p=>(...m)=>{if(m[0]==="processorerror"){const g=typeof m[1]=="function"?m[1]:typeof m[1]=="object"&&m[1]!==null&&typeof m[1].handleEvent=="function"?m[1].handleEvent:null;if(g!==null){const v=d.get(m[1]);v!==void 0?m[1]=v:(m[1]=_=>{_.type==="error"?(Object.defineProperties(_,{type:{value:"processorerror"}}),g(_)):g(new ErrorEvent(m[0],{..._}))},d.set(g,m[1]))}}return p.call(h,"error",m[1],m[2]),p.call(h,...m)})(h.addEventListener),h.removeEventListener=(p=>(...m)=>{if(m[0]==="processorerror"){const g=d.get(m[1]);g!==void 0&&(d.delete(m[1]),m[1]=g)}return p.call(h,"error",m[1],m[2]),p.call(h,m[0],m[1],m[2])})(h.removeEventListener),u.numberOfOutputs!==0){const p=n(i,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});return h.connect(p).connect(i.destination),r(h,()=>p.disconnect(),()=>p.connect(i.destination))}return h}catch(h){throw h.code===11?s():h}if(l===void 0)throw s();return By(u),t(i,o,l,u)},Hf=(e,t)=>e===null?512:Math.max(512,Math.min(16384,Math.pow(2,Math.round(Math.log2(e*t))))),qy=e=>new Promise((t,n)=>{const{port1:s,port2:r}=new MessageChannel;s.onmessage=({data:i})=>{s.close(),r.close(),t(i)},s.onmessageerror=({data:i})=>{s.close(),r.close(),n(i)},r.postMessage(e)}),jy=async(e,t)=>{const n=await qy(t);return new e(n)},Wy=(e,t,n,s)=>{let r=Ta.get(e);r===void 0&&(r=new WeakMap,Ta.set(e,r));const i=jy(n,s);return r.set(t,i),i},Uy=(e,t,n,s,r,i,o,a,c,l,u,h,d)=>(f,p,m,g)=>{if(g.numberOfInputs===0&&g.numberOfOutputs===0)throw c();const v=Array.isArray(g.outputChannelCount)?g.outputChannelCount:Array.from(g.outputChannelCount);if(v.some(F=>F<1))throw c();if(v.length!==g.numberOfOutputs)throw t();if(g.channelCountMode!=="explicit")throw c();const _=g.channelCount*g.numberOfInputs,C=v.reduce((F,W)=>F+W,0),S=m.parameterDescriptors===void 0?0:m.parameterDescriptors.length;if(_+S>6||C>6)throw c();const b=new MessageChannel,w=[],x=[];for(let F=0;F<g.numberOfInputs;F+=1)w.push(o(f,{channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation,gain:1})),x.push(r(f,{channelCount:g.channelCount,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:g.channelCount}));const y=[];if(m.parameterDescriptors!==void 0)for(const{defaultValue:F,maxValue:W,minValue:St,name:pt}of m.parameterDescriptors){const J=i(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:g.parameterData[pt]!==void 0?g.parameterData[pt]:F===void 0?0:F});Object.defineProperties(J.offset,{defaultValue:{get:()=>F===void 0?0:F},maxValue:{get:()=>W===void 0?Dt:W},minValue:{get:()=>St===void 0?Vt:St}}),y.push(J)}const E=s(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:Math.max(1,_+S)}),k=Hf(p,f.sampleRate),T=a(f,k,_+S,Math.max(1,C)),A=r(f,{channelCount:Math.max(1,C),channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:Math.max(1,C)}),O=[];for(let F=0;F<g.numberOfOutputs;F+=1)O.push(s(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:v[F]}));for(let F=0;F<g.numberOfInputs;F+=1){w[F].connect(x[F]);for(let W=0;W<g.channelCount;W+=1)x[F].connect(E,W,F*g.channelCount+W)}const L=new Wf(m.parameterDescriptors===void 0?[]:m.parameterDescriptors.map(({name:F},W)=>{const St=y[W];return St.connect(E,0,_+W),St.start(0),[F,St.offset]}));E.connect(T);let q=g.channelInterpretation,D=null;const z=g.numberOfOutputs===0?[T]:O,Y={get bufferSize(){return k},get channelCount(){return g.channelCount},set channelCount(F){throw n()},get channelCountMode(){return g.channelCountMode},set channelCountMode(F){throw n()},get channelInterpretation(){return q},set channelInterpretation(F){for(const W of w)W.channelInterpretation=F;q=F},get context(){return T.context},get inputs(){return w},get numberOfInputs(){return g.numberOfInputs},get numberOfOutputs(){return g.numberOfOutputs},get onprocessorerror(){return D},set onprocessorerror(F){typeof D=="function"&&Y.removeEventListener("processorerror",D),D=typeof F=="function"?F:null,typeof D=="function"&&Y.addEventListener("processorerror",D)},get parameters(){return L},get port(){return b.port2},addEventListener(...F){return T.addEventListener(F[0],F[1],F[2])},connect:e.bind(null,z),disconnect:l.bind(null,z),dispatchEvent(...F){return T.dispatchEvent(F[0])},removeEventListener(...F){return T.removeEventListener(F[0],F[1],F[2])}},j=new Map;b.port1.addEventListener=(F=>(...W)=>{if(W[0]==="message"){const St=typeof W[1]=="function"?W[1]:typeof W[1]=="object"&&W[1]!==null&&typeof W[1].handleEvent=="function"?W[1].handleEvent:null;if(St!==null){const pt=j.get(W[1]);pt!==void 0?W[1]=pt:(W[1]=J=>{u(f.currentTime,f.sampleRate,()=>St(J))},j.set(St,W[1]))}}return F.call(b.port1,W[0],W[1],W[2])})(b.port1.addEventListener),b.port1.removeEventListener=(F=>(...W)=>{if(W[0]==="message"){const St=j.get(W[1]);St!==void 0&&(j.delete(W[1]),W[1]=St)}return F.call(b.port1,W[0],W[1],W[2])})(b.port1.removeEventListener);let H=null;Object.defineProperty(b.port1,"onmessage",{get:()=>H,set:F=>{typeof H=="function"&&b.port1.removeEventListener("message",H),H=typeof F=="function"?F:null,typeof H=="function"&&(b.port1.addEventListener("message",H),b.port1.start())}}),m.prototype.port=b.port1;let U=null;Wy(f,Y,m,g).then(F=>U=F);const Ut=Ti(g.numberOfInputs,g.channelCount),Gt=Ti(g.numberOfOutputs,v),Z=m.parameterDescriptors===void 0?[]:m.parameterDescriptors.reduce((F,{name:W})=>({...F,[W]:new Float32Array(128)}),{});let dt=!0;const Nt=()=>{g.numberOfOutputs>0&&T.disconnect(A);for(let F=0,W=0;F<g.numberOfOutputs;F+=1){const St=O[F];for(let pt=0;pt<v[F];pt+=1)A.disconnect(St,W+pt,pt);W+=v[F]}},$=new Map;T.onaudioprocess=({inputBuffer:F,outputBuffer:W})=>{if(U!==null){const St=h(Y);for(let pt=0;pt<k;pt+=128){for(let J=0;J<g.numberOfInputs;J+=1)for(let mt=0;mt<g.channelCount;mt+=1)Ai(F,Ut[J],mt,mt,pt);m.parameterDescriptors!==void 0&&m.parameterDescriptors.forEach(({name:J},mt)=>{Ai(F,Z,J,_+mt,pt)});for(let J=0;J<g.numberOfInputs;J+=1)for(let mt=0;mt<v[J];mt+=1)Gt[J][mt].byteLength===0&&(Gt[J][mt]=new Float32Array(128));try{const J=Ut.map((Kt,Ve)=>{if(St[Ve].size>0)return $.set(Ve,k/128),Kt;const fo=$.get(Ve);return fo===void 0?[]:(Kt.every(om=>om.every(am=>am===0))&&(fo===1?$.delete(Ve):$.set(Ve,fo-1)),Kt)});dt=u(f.currentTime+pt/f.sampleRate,f.sampleRate,()=>U.process(J,Gt,Z));for(let Kt=0,Ve=0;Kt<g.numberOfOutputs;Kt+=1){for(let Ms=0;Ms<v[Kt];Ms+=1)Uf(W,Gt[Kt],Ms,Ve+Ms,pt);Ve+=v[Kt]}}catch(J){dt=!1,Y.dispatchEvent(new ErrorEvent("processorerror",{colno:J.colno,filename:J.filename,lineno:J.lineno,message:J.message}))}if(!dt){for(let J=0;J<g.numberOfInputs;J+=1){w[J].disconnect(x[J]);for(let mt=0;mt<g.channelCount;mt+=1)x[pt].disconnect(E,mt,J*g.channelCount+mt)}if(m.parameterDescriptors!==void 0){const J=m.parameterDescriptors.length;for(let mt=0;mt<J;mt+=1){const Kt=y[mt];Kt.disconnect(E,0,_+mt),Kt.stop()}}E.disconnect(T),T.onaudioprocess=null,an?Nt():Gn();break}}}};let an=!1;const cn=o(f,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0}),Un=()=>T.connect(cn).connect(f.destination),Gn=()=>{T.disconnect(cn),cn.disconnect()},rm=()=>{if(dt){Gn(),g.numberOfOutputs>0&&T.connect(A);for(let F=0,W=0;F<g.numberOfOutputs;F+=1){const St=O[F];for(let pt=0;pt<v[F];pt+=1)A.connect(St,W+pt,pt);W+=v[F]}}an=!0},im=()=>{dt&&(Un(),Nt()),an=!1};return Un(),d(Y,rm,im)},Yf=(e,t)=>{const n=e.createBiquadFilter();return kt(n,t),gt(n,t,"Q"),gt(n,t,"detune"),gt(n,t,"frequency"),gt(n,t,"gain"),ft(n,t,"type"),n},Gy=(e,t)=>(n,s)=>{const r=n.createChannelMerger(s.numberOfInputs);return e!==null&&e.name==="webkitAudioContext"&&t(n,r),kt(r,s),r},Hy=e=>{const t=e.numberOfOutputs;Object.defineProperty(e,"channelCount",{get:()=>t,set:n=>{if(n!==t)throw Et()}}),Object.defineProperty(e,"channelCountMode",{get:()=>"explicit",set:n=>{if(n!=="explicit")throw Et()}}),Object.defineProperty(e,"channelInterpretation",{get:()=>"discrete",set:n=>{if(n!=="discrete")throw Et()}})},xr=(e,t)=>{const n=e.createChannelSplitter(t.numberOfOutputs);return kt(n,t),Hy(n),n},Yy=(e,t,n,s,r)=>(i,o)=>{if(i.createConstantSource===void 0)return n(i,o);const a=i.createConstantSource();return kt(a,o),gt(a,o,"offset"),t(s,()=>s(i))||xc(a),t(r,()=>r(i))||Sc(a),e(i,a),a},_s=(e,t)=>(e.connect=t.connect.bind(t),e.disconnect=t.disconnect.bind(t),e),Xy=(e,t,n,s)=>(r,{offset:i,...o})=>{const a=r.createBuffer(1,2,44100),c=t(r,{buffer:null,channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",loop:!1,loopEnd:0,loopStart:0,playbackRate:1}),l=n(r,{...o,gain:i}),u=a.getChannelData(0);u[0]=1,u[1]=1,c.buffer=a,c.loop=!0;const h={get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(p){l.channelCount=p},get channelCountMode(){return l.channelCountMode},set channelCountMode(p){l.channelCountMode=p},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(p){l.channelInterpretation=p},get context(){return l.context},get inputs(){return[]},get numberOfInputs(){return c.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get offset(){return l.gain},get onended(){return c.onended},set onended(p){c.onended=p},addEventListener(...p){return c.addEventListener(p[0],p[1],p[2])},dispatchEvent(...p){return c.dispatchEvent(p[0])},removeEventListener(...p){return c.removeEventListener(p[0],p[1],p[2])},start(p=0){c.start.call(c,p)},stop(p=0){c.stop.call(c,p)}},d=()=>c.connect(l),f=()=>c.disconnect(l);return e(r,c),s(_s(h,l),d,f)},Ky=(e,t)=>(n,s)=>{const r=n.createConvolver();if(kt(r,s),s.disableNormalization===r.normalize&&(r.normalize=!s.disableNormalization),ft(r,s,"buffer"),s.channelCount>2||(t(r,"channelCount",i=>()=>i.call(r),i=>o=>{if(o>2)throw e();return i.call(r,o)}),s.channelCountMode==="max"))throw e();return t(r,"channelCountMode",i=>()=>i.call(r),i=>o=>{if(o==="max")throw e();return i.call(r,o)}),r},Xf=(e,t)=>{const n=e.createDelay(t.maxDelayTime);return kt(n,t),gt(n,t,"delayTime"),n},Zy=e=>(t,n)=>{const s=t.createDynamicsCompressor();if(kt(s,n),n.channelCount>2||n.channelCountMode==="max")throw e();return gt(s,n,"attack"),gt(s,n,"knee"),gt(s,n,"ratio"),gt(s,n,"release"),gt(s,n,"threshold"),s},Wt=(e,t)=>{const n=e.createGain();return kt(n,t),gt(n,t,"gain"),n},Qy=e=>(t,n,s)=>{if(t.createIIRFilter===void 0)return e(t,n,s);const r=t.createIIRFilter(s.feedforward,s.feedback);return kt(r,s),r};function Jy(e,t){const n=t[0]*t[0]+t[1]*t[1];return[(e[0]*t[0]+e[1]*t[1])/n,(e[1]*t[0]-e[0]*t[1])/n]}function t6(e,t){return[e[0]*t[0]-e[1]*t[1],e[0]*t[1]+e[1]*t[0]]}function xu(e,t){let n=[0,0];for(let s=e.length-1;s>=0;s-=1)n=t6(n,t),n[0]+=e[s];return n}const e6=(e,t,n,s)=>(r,i,{channelCount:o,channelCountMode:a,channelInterpretation:c,feedback:l,feedforward:u})=>{const h=Hf(i,r.sampleRate),d=l instanceof Float64Array?l:new Float64Array(l),f=u instanceof Float64Array?u:new Float64Array(u),p=d.length,m=f.length,g=Math.min(p,m);if(p===0||p>20)throw s();if(d[0]===0)throw t();if(m===0||m>20)throw s();if(f[0]===0)throw t();if(d[0]!==1){for(let y=0;y<m;y+=1)f[y]/=d[0];for(let y=1;y<p;y+=1)d[y]/=d[0]}const v=n(r,h,o,o);v.channelCount=o,v.channelCountMode=a,v.channelInterpretation=c;const _=32,C=[],S=[],b=[];for(let y=0;y<o;y+=1){C.push(0);const E=new Float32Array(_),k=new Float32Array(_);E.fill(0),k.fill(0),S.push(E),b.push(k)}v.onaudioprocess=y=>{const E=y.inputBuffer,k=y.outputBuffer,T=E.numberOfChannels;for(let A=0;A<T;A+=1){const O=E.getChannelData(A),L=k.getChannelData(A);C[A]=Gf(d,p,f,m,g,S[A],b[A],C[A],_,O,L)}};const w=r.sampleRate/2;return _s({get bufferSize(){return h},get channelCount(){return v.channelCount},set channelCount(y){v.channelCount=y},get channelCountMode(){return v.channelCountMode},set channelCountMode(y){v.channelCountMode=y},get channelInterpretation(){return v.channelInterpretation},set channelInterpretation(y){v.channelInterpretation=y},get context(){return v.context},get inputs(){return[v]},get numberOfInputs(){return v.numberOfInputs},get numberOfOutputs(){return v.numberOfOutputs},addEventListener(...y){return v.addEventListener(y[0],y[1],y[2])},dispatchEvent(...y){return v.dispatchEvent(y[0])},getFrequencyResponse(y,E,k){if(y.length!==E.length||E.length!==k.length)throw e();const T=y.length;for(let A=0;A<T;A+=1){const O=-Math.PI*(y[A]/w),L=[Math.cos(O),Math.sin(O)],q=xu(f,L),D=xu(d,L),z=Jy(q,D);E[A]=Math.sqrt(z[0]*z[0]+z[1]*z[1]),k[A]=Math.atan2(z[1],z[0])}},removeEventListener(...y){return v.removeEventListener(y[0],y[1],y[2])}},v)},n6=(e,t)=>e.createMediaElementSource(t.mediaElement),s6=(e,t)=>{const n=e.createMediaStreamDestination();return kt(n,t),n.numberOfOutputs===1&&Object.defineProperty(n,"numberOfOutputs",{get:()=>0}),n},r6=(e,{mediaStream:t})=>{const n=t.getAudioTracks();n.sort((i,o)=>i.id<o.id?-1:i.id>o.id?1:0);const s=n.slice(0,1),r=e.createMediaStreamSource(new MediaStream(s));return Object.defineProperty(r,"mediaStream",{value:t}),r},i6=(e,t)=>(n,{mediaStreamTrack:s})=>{if(typeof n.createMediaStreamTrackSource=="function")return n.createMediaStreamTrackSource(s);const r=new MediaStream([s]),i=n.createMediaStreamSource(r);if(s.kind!=="audio")throw e();if(t(n))throw new TypeError;return i},o6=e=>e===null?null:e.hasOwnProperty("OfflineAudioContext")?e.OfflineAudioContext:e.hasOwnProperty("webkitOfflineAudioContext")?e.webkitOfflineAudioContext:null,a6=(e,t,n,s,r,i)=>(o,a)=>{const c=o.createOscillator();return kt(c,a),gt(c,a,"detune"),gt(c,a,"frequency"),a.periodicWave!==void 0?c.setPeriodicWave(a.periodicWave):ft(c,a,"type"),t(n,()=>n(o))||xc(c),t(s,()=>s(o))||i(c,o),t(r,()=>r(o))||Sc(c),e(o,c),c},c6=e=>(t,n)=>{const s=t.createPanner();return s.orientationX===void 0?e(t,n):(kt(s,n),gt(s,n,"orientationX"),gt(s,n,"orientationY"),gt(s,n,"orientationZ"),gt(s,n,"positionX"),gt(s,n,"positionY"),gt(s,n,"positionZ"),ft(s,n,"coneInnerAngle"),ft(s,n,"coneOuterAngle"),ft(s,n,"coneOuterGain"),ft(s,n,"distanceModel"),ft(s,n,"maxDistance"),ft(s,n,"panningModel"),ft(s,n,"refDistance"),ft(s,n,"rolloffFactor"),s)},l6=(e,t,n,s,r,i,o,a,c,l)=>(u,{coneInnerAngle:h,coneOuterAngle:d,coneOuterGain:f,distanceModel:p,maxDistance:m,orientationX:g,orientationY:v,orientationZ:_,panningModel:C,positionX:S,positionY:b,positionZ:w,refDistance:x,rolloffFactor:y,...E})=>{const k=u.createPanner();if(E.channelCount>2||E.channelCountMode==="max")throw o();kt(k,E);const T={channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"},A=n(u,{...T,channelInterpretation:"speakers",numberOfInputs:6}),O=s(u,{...E,gain:1}),L=s(u,{...T,gain:1}),q=s(u,{...T,gain:0}),D=s(u,{...T,gain:0}),z=s(u,{...T,gain:0}),Y=s(u,{...T,gain:0}),j=s(u,{...T,gain:0}),H=r(u,256,6,1),U=i(u,{...T,curve:new Float32Array([1,1]),oversample:"none"});let st=[g,v,_],Ut=[S,b,w];const Gt=new Float32Array(1);H.onaudioprocess=({inputBuffer:$})=>{const an=[c($,Gt,0),c($,Gt,1),c($,Gt,2)];an.some((Un,Gn)=>Un!==st[Gn])&&(k.setOrientation(...an),st=an);const cn=[c($,Gt,3),c($,Gt,4),c($,Gt,5)];cn.some((Un,Gn)=>Un!==Ut[Gn])&&(k.setPosition(...cn),Ut=cn)},Object.defineProperty(q.gain,"defaultValue",{get:()=>0}),Object.defineProperty(D.gain,"defaultValue",{get:()=>0}),Object.defineProperty(z.gain,"defaultValue",{get:()=>0}),Object.defineProperty(Y.gain,"defaultValue",{get:()=>0}),Object.defineProperty(j.gain,"defaultValue",{get:()=>0});const Z={get bufferSize(){},get channelCount(){return k.channelCount},set channelCount($){if($>2)throw o();O.channelCount=$,k.channelCount=$},get channelCountMode(){return k.channelCountMode},set channelCountMode($){if($==="max")throw o();O.channelCountMode=$,k.channelCountMode=$},get channelInterpretation(){return k.channelInterpretation},set channelInterpretation($){O.channelInterpretation=$,k.channelInterpretation=$},get coneInnerAngle(){return k.coneInnerAngle},set coneInnerAngle($){k.coneInnerAngle=$},get coneOuterAngle(){return k.coneOuterAngle},set coneOuterAngle($){k.coneOuterAngle=$},get coneOuterGain(){return k.coneOuterGain},set coneOuterGain($){if($<0||$>1)throw t();k.coneOuterGain=$},get context(){return k.context},get distanceModel(){return k.distanceModel},set distanceModel($){k.distanceModel=$},get inputs(){return[O]},get maxDistance(){return k.maxDistance},set maxDistance($){if($<0)throw new RangeError;k.maxDistance=$},get numberOfInputs(){return k.numberOfInputs},get numberOfOutputs(){return k.numberOfOutputs},get orientationX(){return L.gain},get orientationY(){return q.gain},get orientationZ(){return D.gain},get panningModel(){return k.panningModel},set panningModel($){k.panningModel=$},get positionX(){return z.gain},get positionY(){return Y.gain},get positionZ(){return j.gain},get refDistance(){return k.refDistance},set refDistance($){if($<0)throw new RangeError;k.refDistance=$},get rolloffFactor(){return k.rolloffFactor},set rolloffFactor($){if($<0)throw new RangeError;k.rolloffFactor=$},addEventListener(...$){return O.addEventListener($[0],$[1],$[2])},dispatchEvent(...$){return O.dispatchEvent($[0])},removeEventListener(...$){return O.removeEventListener($[0],$[1],$[2])}};h!==Z.coneInnerAngle&&(Z.coneInnerAngle=h),d!==Z.coneOuterAngle&&(Z.coneOuterAngle=d),f!==Z.coneOuterGain&&(Z.coneOuterGain=f),p!==Z.distanceModel&&(Z.distanceModel=p),m!==Z.maxDistance&&(Z.maxDistance=m),g!==Z.orientationX.value&&(Z.orientationX.value=g),v!==Z.orientationY.value&&(Z.orientationY.value=v),_!==Z.orientationZ.value&&(Z.orientationZ.value=_),C!==Z.panningModel&&(Z.panningModel=C),S!==Z.positionX.value&&(Z.positionX.value=S),b!==Z.positionY.value&&(Z.positionY.value=b),w!==Z.positionZ.value&&(Z.positionZ.value=w),x!==Z.refDistance&&(Z.refDistance=x),y!==Z.rolloffFactor&&(Z.rolloffFactor=y),(st[0]!==1||st[1]!==0||st[2]!==0)&&k.setOrientation(...st),(Ut[0]!==0||Ut[1]!==0||Ut[2]!==0)&&k.setPosition(...Ut);const dt=()=>{O.connect(k),e(O,U,0,0),U.connect(L).connect(A,0,0),U.connect(q).connect(A,0,1),U.connect(D).connect(A,0,2),U.connect(z).connect(A,0,3),U.connect(Y).connect(A,0,4),U.connect(j).connect(A,0,5),A.connect(H).connect(u.destination)},Nt=()=>{O.disconnect(k),a(O,U,0,0),U.disconnect(L),L.disconnect(A),U.disconnect(q),q.disconnect(A),U.disconnect(D),D.disconnect(A),U.disconnect(z),z.disconnect(A),U.disconnect(Y),Y.disconnect(A),U.disconnect(j),j.disconnect(A),A.disconnect(H),H.disconnect(u.destination)};return l(_s(Z,k),dt,Nt)},u6=e=>(t,{disableNormalization:n,imag:s,real:r})=>{const i=s instanceof Float32Array?s:new Float32Array(s),o=r instanceof Float32Array?r:new Float32Array(r),a=t.createPeriodicWave(o,i,{disableNormalization:n});if(Array.from(s).length<2)throw e();return a},Sr=(e,t,n,s)=>e.createScriptProcessor(t,n,s),h6=(e,t)=>(n,s)=>{const r=s.channelCountMode;if(r==="clamped-max")throw t();if(n.createStereoPanner===void 0)return e(n,s);const i=n.createStereoPanner();return kt(i,s),gt(i,s,"pan"),Object.defineProperty(i,"channelCountMode",{get:()=>r,set:o=>{if(o!==r)throw t()}}),i},d6=(e,t,n,s,r,i)=>{const a=new Float32Array([1,1]),c=Math.PI/2,l={channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete"},u={...l,oversample:"none"},h=(p,m,g,v)=>{const _=new Float32Array(16385),C=new Float32Array(16385);for(let E=0;E<16385;E+=1){const k=E/16384*c;_[E]=Math.cos(k),C[E]=Math.sin(k)}const S=n(p,{...l,gain:0}),b=s(p,{...u,curve:_}),w=s(p,{...u,curve:a}),x=n(p,{...l,gain:0}),y=s(p,{...u,curve:C});return{connectGraph(){m.connect(S),m.connect(w.inputs===void 0?w:w.inputs[0]),m.connect(x),w.connect(g),g.connect(b.inputs===void 0?b:b.inputs[0]),g.connect(y.inputs===void 0?y:y.inputs[0]),b.connect(S.gain),y.connect(x.gain),S.connect(v,0,0),x.connect(v,0,1)},disconnectGraph(){m.disconnect(S),m.disconnect(w.inputs===void 0?w:w.inputs[0]),m.disconnect(x),w.disconnect(g),g.disconnect(b.inputs===void 0?b:b.inputs[0]),g.disconnect(y.inputs===void 0?y:y.inputs[0]),b.disconnect(S.gain),y.disconnect(x.gain),S.disconnect(v,0,0),x.disconnect(v,0,1)}}},d=(p,m,g,v)=>{const _=new Float32Array(16385),C=new Float32Array(16385),S=new Float32Array(16385),b=new Float32Array(16385),w=Math.floor(16385/2);for(let z=0;z<16385;z+=1)if(z>w){const Y=(z-w)/(16384-w)*c;_[z]=Math.cos(Y),C[z]=Math.sin(Y),S[z]=0,b[z]=1}else{const Y=z/(16384-w)*c;_[z]=1,C[z]=0,S[z]=Math.cos(Y),b[z]=Math.sin(Y)}const x=t(p,{channelCount:2,channelCountMode:"explicit",channelInterpretation:"discrete",numberOfOutputs:2}),y=n(p,{...l,gain:0}),E=s(p,{...u,curve:_}),k=n(p,{...l,gain:0}),T=s(p,{...u,curve:C}),A=s(p,{...u,curve:a}),O=n(p,{...l,gain:0}),L=s(p,{...u,curve:S}),q=n(p,{...l,gain:0}),D=s(p,{...u,curve:b});return{connectGraph(){m.connect(x),m.connect(A.inputs===void 0?A:A.inputs[0]),x.connect(y,0),x.connect(k,0),x.connect(O,1),x.connect(q,1),A.connect(g),g.connect(E.inputs===void 0?E:E.inputs[0]),g.connect(T.inputs===void 0?T:T.inputs[0]),g.connect(L.inputs===void 0?L:L.inputs[0]),g.connect(D.inputs===void 0?D:D.inputs[0]),E.connect(y.gain),T.connect(k.gain),L.connect(O.gain),D.connect(q.gain),y.connect(v,0,0),O.connect(v,0,0),k.connect(v,0,1),q.connect(v,0,1)},disconnectGraph(){m.disconnect(x),m.disconnect(A.inputs===void 0?A:A.inputs[0]),x.disconnect(y,0),x.disconnect(k,0),x.disconnect(O,1),x.disconnect(q,1),A.disconnect(g),g.disconnect(E.inputs===void 0?E:E.inputs[0]),g.disconnect(T.inputs===void 0?T:T.inputs[0]),g.disconnect(L.inputs===void 0?L:L.inputs[0]),g.disconnect(D.inputs===void 0?D:D.inputs[0]),E.disconnect(y.gain),T.disconnect(k.gain),L.disconnect(O.gain),D.disconnect(q.gain),y.disconnect(v,0,0),O.disconnect(v,0,0),k.disconnect(v,0,1),q.disconnect(v,0,1)}}},f=(p,m,g,v,_)=>{if(m===1)return h(p,g,v,_);if(m===2)return d(p,g,v,_);throw r()};return(p,{channelCount:m,channelCountMode:g,pan:v,..._})=>{if(g==="max")throw r();const C=e(p,{..._,channelCount:1,channelCountMode:g,numberOfInputs:2}),S=n(p,{..._,channelCount:m,channelCountMode:g,gain:1}),b=n(p,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:v});let{connectGraph:w,disconnectGraph:x}=f(p,m,S,b,C);Object.defineProperty(b.gain,"defaultValue",{get:()=>0}),Object.defineProperty(b.gain,"maxValue",{get:()=>1}),Object.defineProperty(b.gain,"minValue",{get:()=>-1});const y={get bufferSize(){},get channelCount(){return S.channelCount},set channelCount(A){S.channelCount!==A&&(E&&x(),{connectGraph:w,disconnectGraph:x}=f(p,A,S,b,C),E&&w()),S.channelCount=A},get channelCountMode(){return S.channelCountMode},set channelCountMode(A){if(A==="clamped-max"||A==="max")throw r();S.channelCountMode=A},get channelInterpretation(){return S.channelInterpretation},set channelInterpretation(A){S.channelInterpretation=A},get context(){return S.context},get inputs(){return[S]},get numberOfInputs(){return S.numberOfInputs},get numberOfOutputs(){return S.numberOfOutputs},get pan(){return b.gain},addEventListener(...A){return S.addEventListener(A[0],A[1],A[2])},dispatchEvent(...A){return S.dispatchEvent(A[0])},removeEventListener(...A){return S.removeEventListener(A[0],A[1],A[2])}};let E=!1;const k=()=>{w(),E=!0},T=()=>{x(),E=!1};return i(_s(y,C),k,T)}},f6=(e,t,n,s,r,i,o)=>(a,c)=>{const l=a.createWaveShaper();if(i!==null&&i.name==="webkitAudioContext"&&a.createGain().gain.automationRate===void 0)return n(a,c);kt(l,c);const u=c.curve===null||c.curve instanceof Float32Array?c.curve:new Float32Array(c.curve);if(u!==null&&u.length<2)throw t();ft(l,{curve:u},"curve"),ft(l,c,"oversample");let h=null,d=!1;return o(l,"curve",m=>()=>m.call(l),m=>g=>(m.call(l,g),d&&(s(g)&&h===null?h=e(a,l):!s(g)&&h!==null&&(h(),h=null)),g)),r(l,()=>{d=!0,s(l.curve)&&(h=e(a,l))},()=>{d=!1,h!==null&&(h(),h=null)})},p6=(e,t,n,s,r)=>(i,{curve:o,oversample:a,...c})=>{const l=i.createWaveShaper(),u=i.createWaveShaper();kt(l,c),kt(u,c);const h=n(i,{...c,gain:1}),d=n(i,{...c,gain:-1}),f=n(i,{...c,gain:1}),p=n(i,{...c,gain:-1});let m=null,g=!1,v=null;const _={get bufferSize(){},get channelCount(){return l.channelCount},set channelCount(b){h.channelCount=b,d.channelCount=b,l.channelCount=b,f.channelCount=b,u.channelCount=b,p.channelCount=b},get channelCountMode(){return l.channelCountMode},set channelCountMode(b){h.channelCountMode=b,d.channelCountMode=b,l.channelCountMode=b,f.channelCountMode=b,u.channelCountMode=b,p.channelCountMode=b},get channelInterpretation(){return l.channelInterpretation},set channelInterpretation(b){h.channelInterpretation=b,d.channelInterpretation=b,l.channelInterpretation=b,f.channelInterpretation=b,u.channelInterpretation=b,p.channelInterpretation=b},get context(){return l.context},get curve(){return v},set curve(b){if(b!==null&&b.length<2)throw t();if(b===null)l.curve=b,u.curve=b;else{const w=b.length,x=new Float32Array(w+2-w%2),y=new Float32Array(w+2-w%2);x[0]=b[0],y[0]=-b[w-1];const E=Math.ceil((w+1)/2),k=(w+1)/2-1;for(let T=1;T<E;T+=1){const A=T/E*k,O=Math.floor(A),L=Math.ceil(A);x[T]=O===L?b[O]:(1-(A-O))*b[O]+(1-(L-A))*b[L],y[T]=O===L?-b[w-1-O]:-((1-(A-O))*b[w-1-O])-(1-(L-A))*b[w-1-L]}x[E]=w%2===1?b[E-1]:(b[E-2]+b[E-1])/2,l.curve=x,u.curve=y}v=b,g&&(s(v)&&m===null?m=e(i,h):m!==null&&(m(),m=null))},get inputs(){return[h]},get numberOfInputs(){return l.numberOfInputs},get numberOfOutputs(){return l.numberOfOutputs},get oversample(){return l.oversample},set oversample(b){l.oversample=b,u.oversample=b},addEventListener(...b){return h.addEventListener(b[0],b[1],b[2])},dispatchEvent(...b){return h.dispatchEvent(b[0])},removeEventListener(...b){return h.removeEventListener(b[0],b[1],b[2])}};o!==null&&(_.curve=o instanceof Float32Array?o:new Float32Array(o)),a!==_.oversample&&(_.oversample=a);const C=()=>{h.connect(l).connect(f),h.connect(d).connect(u).connect(p).connect(f),g=!0,s(v)&&(m=e(i,h))},S=()=>{h.disconnect(l),l.disconnect(f),h.disconnect(d),d.disconnect(u),u.disconnect(p),p.disconnect(f),g=!1,m!==null&&(m(),m=null)};return r(_s(_,f),C,S)},$t=()=>new DOMException("","NotSupportedError"),m6={numberOfChannels:1},g6=(e,t,n,s,r)=>class extends e{constructor(o,a,c){let l;if(typeof o=="number"&&a!==void 0&&c!==void 0)l={length:a,numberOfChannels:o,sampleRate:c};else if(typeof o=="object")l=o;else throw new Error("The given parameters are not valid.");const{length:u,numberOfChannels:h,sampleRate:d}={...m6,...l},f=s(h,u,d);t(rr,()=>rr(f))||f.addEventListener("statechange",(()=>{let p=0;const m=g=>{this._state==="running"&&(p>0?(f.removeEventListener("statechange",m),g.stopImmediatePropagation(),this._waitForThePromiseToSettle(g)):p+=1)};return m})()),super(f,h),this._length=u,this._nativeOfflineAudioContext=f,this._state=null}get length(){return this._nativeOfflineAudioContext.length===void 0?this._length:this._nativeOfflineAudioContext.length}get state(){return this._state===null?this._nativeOfflineAudioContext.state:this._state}startRendering(){return this._state==="running"?Promise.reject(n()):(this._state="running",r(this.destination,this._nativeOfflineAudioContext).finally(()=>{this._state=null,Bf(this)}))}_waitForThePromiseToSettle(o){this._state===null?this._nativeOfflineAudioContext.dispatchEvent(o):setTimeout(()=>this._waitForThePromiseToSettle(o))}},v6={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",detune:0,frequency:440,periodicWave:void 0,type:"sine"},b6=(e,t,n,s,r,i,o)=>class extends e{constructor(c,l){const u=r(c),h={...v6,...l},d=n(u,h),f=i(u),p=f?s():null,m=c.sampleRate/2;super(c,!1,d,p),this._detune=t(this,f,d.detune,153600,-153600),this._frequency=t(this,f,d.frequency,m,-m),this._nativeOscillatorNode=d,this._onended=null,this._oscillatorNodeRenderer=p,this._oscillatorNodeRenderer!==null&&h.periodicWave!==void 0&&(this._oscillatorNodeRenderer.periodicWave=h.periodicWave)}get detune(){return this._detune}get frequency(){return this._frequency}get onended(){return this._onended}set onended(c){const l=typeof c=="function"?o(this,c):null;this._nativeOscillatorNode.onended=l;const u=this._nativeOscillatorNode.onended;this._onended=u!==null&&u===l?c:u}get type(){return this._nativeOscillatorNode.type}set type(c){this._nativeOscillatorNode.type=c,this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.periodicWave=null)}setPeriodicWave(c){this._nativeOscillatorNode.setPeriodicWave(c),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.periodicWave=c)}start(c=0){if(this._nativeOscillatorNode.start(c),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.start=c),this.context.state!=="closed"){us(this);const l=()=>{this._nativeOscillatorNode.removeEventListener("ended",l),Fe(this)&&wr(this)};this._nativeOscillatorNode.addEventListener("ended",l)}}stop(c=0){this._nativeOscillatorNode.stop(c),this._oscillatorNodeRenderer!==null&&(this._oscillatorNodeRenderer.stop=c)}},y6=(e,t,n,s,r)=>()=>{const i=new WeakMap;let o=null,a=null,c=null;const l=async(u,h)=>{let d=n(u);const f=Ot(d,h);if(!f){const p={channelCount:d.channelCount,channelCountMode:d.channelCountMode,channelInterpretation:d.channelInterpretation,detune:d.detune.value,frequency:d.frequency.value,periodicWave:o===null?void 0:o,type:d.type};d=t(h,p),a!==null&&d.start(a),c!==null&&d.stop(c)}return i.set(h,d),f?(await e(h,u.detune,d.detune),await e(h,u.frequency,d.frequency)):(await s(h,u.detune,d.detune),await s(h,u.frequency,d.frequency)),await r(u,h,d),d};return{set periodicWave(u){o=u},set start(u){a=u},set stop(u){c=u},render(u,h){const d=i.get(h);return d!==void 0?Promise.resolve(d):l(u,h)}}},w6={channelCount:2,channelCountMode:"clamped-max",channelInterpretation:"speakers",coneInnerAngle:360,coneOuterAngle:360,coneOuterGain:0,distanceModel:"inverse",maxDistance:1e4,orientationX:1,orientationY:0,orientationZ:0,panningModel:"equalpower",positionX:0,positionY:0,positionZ:0,refDistance:1,rolloffFactor:1},_6=(e,t,n,s,r,i,o)=>class extends e{constructor(c,l){const u=r(c),h={...w6,...l},d=n(u,h),f=i(u),p=f?s():null;super(c,!1,d,p),this._nativePannerNode=d,this._orientationX=t(this,f,d.orientationX,Dt,Vt),this._orientationY=t(this,f,d.orientationY,Dt,Vt),this._orientationZ=t(this,f,d.orientationZ,Dt,Vt),this._positionX=t(this,f,d.positionX,Dt,Vt),this._positionY=t(this,f,d.positionY,Dt,Vt),this._positionZ=t(this,f,d.positionZ,Dt,Vt),o(this,1)}get coneInnerAngle(){return this._nativePannerNode.coneInnerAngle}set coneInnerAngle(c){this._nativePannerNode.coneInnerAngle=c}get coneOuterAngle(){return this._nativePannerNode.coneOuterAngle}set coneOuterAngle(c){this._nativePannerNode.coneOuterAngle=c}get coneOuterGain(){return this._nativePannerNode.coneOuterGain}set coneOuterGain(c){this._nativePannerNode.coneOuterGain=c}get distanceModel(){return this._nativePannerNode.distanceModel}set distanceModel(c){this._nativePannerNode.distanceModel=c}get maxDistance(){return this._nativePannerNode.maxDistance}set maxDistance(c){this._nativePannerNode.maxDistance=c}get orientationX(){return this._orientationX}get orientationY(){return this._orientationY}get orientationZ(){return this._orientationZ}get panningModel(){return this._nativePannerNode.panningModel}set panningModel(c){this._nativePannerNode.panningModel=c}get positionX(){return this._positionX}get positionY(){return this._positionY}get positionZ(){return this._positionZ}get refDistance(){return this._nativePannerNode.refDistance}set refDistance(c){this._nativePannerNode.refDistance=c}get rolloffFactor(){return this._nativePannerNode.rolloffFactor}set rolloffFactor(c){this._nativePannerNode.rolloffFactor=c}},C6=(e,t,n,s,r,i,o,a,c,l)=>()=>{const u=new WeakMap;let h=null;const d=async(f,p)=>{let m=null,g=i(f);const v={channelCount:g.channelCount,channelCountMode:g.channelCountMode,channelInterpretation:g.channelInterpretation},_={...v,coneInnerAngle:g.coneInnerAngle,coneOuterAngle:g.coneOuterAngle,coneOuterGain:g.coneOuterGain,distanceModel:g.distanceModel,maxDistance:g.maxDistance,panningModel:g.panningModel,refDistance:g.refDistance,rolloffFactor:g.rolloffFactor},C=Ot(g,p);if("bufferSize"in g)m=s(p,{...v,gain:1});else if(!C){const S={..._,orientationX:g.orientationX.value,orientationY:g.orientationY.value,orientationZ:g.orientationZ.value,positionX:g.positionX.value,positionY:g.positionY.value,positionZ:g.positionZ.value};g=r(p,S)}if(u.set(p,m===null?g:m),m!==null){if(h===null){if(o===null)throw new Error("Missing the native OfflineAudioContext constructor.");const T=new o(6,f.context.length,p.sampleRate),A=t(T,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"speakers",numberOfInputs:6});A.connect(T.destination),h=(async()=>{const O=await Promise.all([f.orientationX,f.orientationY,f.orientationZ,f.positionX,f.positionY,f.positionZ].map(async(L,q)=>{const D=n(T,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",offset:q===0?1:0});return await a(T,L,D.offset),D}));for(let L=0;L<6;L+=1)O[L].connect(A,0,L),O[L].start(0);return l(T)})()}const S=await h,b=s(p,{...v,gain:1});await c(f,p,b);const w=[];for(let T=0;T<S.numberOfChannels;T+=1)w.push(S.getChannelData(T));let x=[w[0][0],w[1][0],w[2][0]],y=[w[3][0],w[4][0],w[5][0]],E=s(p,{...v,gain:1}),k=r(p,{..._,orientationX:x[0],orientationY:x[1],orientationZ:x[2],positionX:y[0],positionY:y[1],positionZ:y[2]});b.connect(E).connect(k.inputs[0]),k.connect(m);for(let T=128;T<S.length;T+=128){const A=[w[0][T],w[1][T],w[2][T]],O=[w[3][T],w[4][T],w[5][T]];if(A.some((L,q)=>L!==x[q])||O.some((L,q)=>L!==y[q])){x=A,y=O;const L=T/p.sampleRate;E.gain.setValueAtTime(0,L),E=s(p,{...v,gain:0}),k=r(p,{..._,orientationX:x[0],orientationY:x[1],orientationZ:x[2],positionX:y[0],positionY:y[1],positionZ:y[2]}),E.gain.setValueAtTime(1,L),b.connect(E).connect(k.inputs[0]),k.connect(m)}}return m}return C?(await e(p,f.orientationX,g.orientationX),await e(p,f.orientationY,g.orientationY),await e(p,f.orientationZ,g.orientationZ),await e(p,f.positionX,g.positionX),await e(p,f.positionY,g.positionY),await e(p,f.positionZ,g.positionZ)):(await a(p,f.orientationX,g.orientationX),await a(p,f.orientationY,g.orientationY),await a(p,f.orientationZ,g.orientationZ),await a(p,f.positionX,g.positionX),await a(p,f.positionY,g.positionY),await a(p,f.positionZ,g.positionZ)),ws(g)?await c(f,p,g.inputs[0]):await c(f,p,g),g};return{render(f,p){const m=u.get(p);return m!==void 0?Promise.resolve(m):d(f,p)}}},x6={disableNormalization:!1},S6=(e,t,n,s)=>class Kf{constructor(i,o){const a=t(i),c=s({...x6,...o}),l=e(a,c);return n.add(l),l}static[Symbol.hasInstance](i){return i!==null&&typeof i=="object"&&Object.getPrototypeOf(i)===Kf.prototype||n.has(i)}},A6=(e,t)=>(n,s,r)=>(e(s).replay(r),t(s,n,r)),T6=(e,t,n)=>async(s,r,i)=>{const o=e(s);await Promise.all(o.activeInputs.map((a,c)=>Array.from(a).map(async([l,u])=>{const d=await t(l).render(l,r),f=s.context.destination;!n(l)&&(s!==f||!n(s))&&d.connect(i,u,c)})).reduce((a,c)=>[...a,...c],[]))},k6=(e,t,n)=>async(s,r,i)=>{const o=t(s);await Promise.all(Array.from(o.activeInputs).map(async([a,c])=>{const u=await e(a).render(a,r);n(a)||u.connect(i,c)}))},E6=(e,t,n,s)=>r=>e(rr,()=>rr(r))?Promise.resolve(e(s,s)).then(i=>{if(!i){const o=n(r,512,0,1);r.oncomplete=()=>{o.onaudioprocess=null,o.disconnect()},o.onaudioprocess=()=>r.currentTime,o.connect(r.destination)}return r.startRendering()}):new Promise(i=>{const o=t(r,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});r.oncomplete=a=>{o.disconnect(),i(a.renderedBuffer)},o.connect(r.destination),r.startRendering()}),M6=e=>(t,n)=>{e.set(t,n)},I6=e=>(t,n)=>e.set(t,n),F6=(e,t,n,s,r,i,o,a)=>(c,l)=>n(c).render(c,l).then(()=>Promise.all(Array.from(s(l)).map(u=>n(u).render(u,l)))).then(()=>r(l)).then(u=>(typeof u.copyFromChannel!="function"?(o(u),wc(u)):t(i,()=>i(u))||a(u),e.add(u),u)),L6={channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",pan:0},O6=(e,t,n,s,r,i)=>class extends e{constructor(a,c){const l=r(a),u={...L6,...c},h=n(l,u),d=i(l),f=d?s():null;super(a,!1,h,f),this._pan=t(this,d,h.pan)}get pan(){return this._pan}},N6=(e,t,n,s,r)=>()=>{const i=new WeakMap,o=async(a,c)=>{let l=n(a);const u=Ot(l,c);if(!u){const h={channelCount:l.channelCount,channelCountMode:l.channelCountMode,channelInterpretation:l.channelInterpretation,pan:l.pan.value};l=t(c,h)}return i.set(c,l),u?await e(c,a.pan,l.pan):await s(c,a.pan,l.pan),ws(l)?await r(a,c,l.inputs[0]):await r(a,c,l),l};return{render(a,c){const l=i.get(c);return l!==void 0?Promise.resolve(l):o(a,c)}}},D6=e=>()=>{if(e===null)return!1;try{new e({length:1,sampleRate:44100})}catch{return!1}return!0},z6=(e,t)=>async()=>{if(e===null)return!0;if(t===null)return!1;const n=new Blob(['class A extends AudioWorkletProcessor{process(i){this.port.postMessage(i,[i[0][0].buffer])}}registerProcessor("a",A)'],{type:"application/javascript; charset=utf-8"}),s=new t(1,128,44100),r=URL.createObjectURL(n);let i=!1,o=!1;try{await s.audioWorklet.addModule(r);const a=new e(s,"a",{numberOfOutputs:0}),c=s.createOscillator();a.port.onmessage=()=>i=!0,a.onprocessorerror=()=>o=!0,c.connect(a),c.start(0),await s.startRendering(),await new Promise(l=>setTimeout(l))}catch{}finally{URL.revokeObjectURL(r)}return i&&!o},P6=(e,t)=>()=>{if(t===null)return Promise.resolve(!1);const n=new t(1,1,44100),s=e(n,{channelCount:1,channelCountMode:"explicit",channelInterpretation:"discrete",gain:0});return new Promise(r=>{n.oncomplete=()=>{s.disconnect(),r(n.currentTime!==0)},n.startRendering()})},R6=()=>new DOMException("","UnknownError"),$6={channelCount:2,channelCountMode:"max",channelInterpretation:"speakers",curve:null,oversample:"none"},B6=(e,t,n,s,r,i,o)=>class extends e{constructor(c,l){const u=r(c),h={...$6,...l},d=n(u,h),p=i(u)?s():null;super(c,!0,d,p),this._isCurveNullified=!1,this._nativeWaveShaperNode=d,o(this,1)}get curve(){return this._isCurveNullified?null:this._nativeWaveShaperNode.curve}set curve(c){if(c===null)this._isCurveNullified=!0,this._nativeWaveShaperNode.curve=new Float32Array([0,0]);else{if(c.length<2)throw t();this._isCurveNullified=!1,this._nativeWaveShaperNode.curve=c}}get oversample(){return this._nativeWaveShaperNode.oversample}set oversample(c){this._nativeWaveShaperNode.oversample=c}},V6=(e,t,n)=>()=>{const s=new WeakMap,r=async(i,o)=>{let a=t(i);if(!Ot(a,o)){const l={channelCount:a.channelCount,channelCountMode:a.channelCountMode,channelInterpretation:a.channelInterpretation,curve:a.curve,oversample:a.oversample};a=e(o,l)}return s.set(o,a),ws(a)?await n(i,o,a.inputs[0]):await n(i,o,a),a};return{render(i,o){const a=s.get(o);return a!==void 0?Promise.resolve(a):r(i,o)}}},q6=()=>typeof window>"u"?null:window,j6=(e,t)=>n=>{n.copyFromChannel=(s,r,i=0)=>{const o=e(i),a=e(r);if(a>=n.numberOfChannels)throw t();const c=n.length,l=n.getChannelData(a),u=s.length;for(let h=o<0?-o:0;h+o<c&&h<u;h+=1)s[h]=l[h+o]},n.copyToChannel=(s,r,i=0)=>{const o=e(i),a=e(r);if(a>=n.numberOfChannels)throw t();const c=n.length,l=n.getChannelData(a),u=s.length;for(let h=o<0?-o:0;h+o<c&&h<u;h+=1)l[h+o]=s[h]}},W6=e=>t=>{t.copyFromChannel=(n=>(s,r,i=0)=>{const o=e(i),a=e(r);if(o<t.length)return n.call(t,s,a,o)})(t.copyFromChannel),t.copyToChannel=(n=>(s,r,i=0)=>{const o=e(i),a=e(r);if(o<t.length)return n.call(t,s,a,o)})(t.copyToChannel)},U6=e=>(t,n)=>{const s=n.createBuffer(1,1,44100);t.buffer===null&&(t.buffer=s),e(t,"buffer",r=>()=>{const i=r.call(t);return i===s?null:i},r=>i=>r.call(t,i===null?s:i))},G6=(e,t)=>(n,s)=>{s.channelCount=1,s.channelCountMode="explicit",Object.defineProperty(s,"channelCount",{get:()=>1,set:()=>{throw e()}}),Object.defineProperty(s,"channelCountMode",{get:()=>"explicit",set:()=>{throw e()}});const r=n.createBufferSource();t(s,()=>{const a=s.numberOfInputs;for(let c=0;c<a;c+=1)r.connect(s,0,c)},()=>r.disconnect(s))},Zf=(e,t,n)=>e.copyFromChannel===void 0?e.getChannelData(n)[0]:(e.copyFromChannel(t,n),t[0]),Qf=e=>{if(e===null)return!1;const t=e.length;return t%2!==0?e[Math.floor(t/2)]!==0:e[t/2-1]+e[t/2]!==0},Ar=(e,t,n,s)=>{let r=e;for(;!r.hasOwnProperty(t);)r=Object.getPrototypeOf(r);const{get:i,set:o}=Object.getOwnPropertyDescriptor(r,t);Object.defineProperty(e,t,{get:n(i),set:s(o)})},H6=e=>({...e,outputChannelCount:e.outputChannelCount!==void 0?e.outputChannelCount:e.numberOfInputs===1&&e.numberOfOutputs===1?[e.channelCount]:Array.from({length:e.numberOfOutputs},()=>1)}),Y6=e=>({...e,channelCount:e.numberOfOutputs}),X6=e=>{const{imag:t,real:n}=e;return t===void 0?n===void 0?{...e,imag:[0,0],real:[0,0]}:{...e,imag:Array.from(n,()=>0),real:n}:n===void 0?{...e,imag:t,real:Array.from(t,()=>0)}:{...e,imag:t,real:n}},Jf=(e,t,n)=>{try{e.setValueAtTime(t,n)}catch(s){if(s.code!==9)throw s;Jf(e,t,n+1e-7)}},K6=e=>{const t=e.createBufferSource();t.start();try{t.start()}catch{return!0}return!1},Z6=e=>{const t=e.createBufferSource(),n=e.createBuffer(1,1,44100);t.buffer=n;try{t.start(0,1)}catch{return!1}return!0},Q6=e=>{const t=e.createBufferSource();t.start();try{t.stop()}catch{return!1}return!0},Ac=e=>{const t=e.createOscillator();try{t.start(-1)}catch(n){return n instanceof RangeError}return!1},tp=e=>{const t=e.createBuffer(1,1,44100),n=e.createBufferSource();n.buffer=t,n.start(),n.stop();try{return n.stop(),!0}catch{return!1}},Tc=e=>{const t=e.createOscillator();try{t.stop(-1)}catch(n){return n instanceof RangeError}return!1},J6=e=>{const{port1:t,port2:n}=new MessageChannel;try{t.postMessage(e)}finally{t.close(),n.close()}},tw=e=>{e.start=(t=>(n=0,s=0,r)=>{const i=e.buffer,o=i===null?s:Math.min(i.duration,s);i!==null&&o>i.duration-.5/e.context.sampleRate?t.call(e,n,0,0):t.call(e,n,o,r)})(e.start)},ep=(e,t)=>{const n=t.createGain();e.connect(n);const s=(r=>()=>{r.call(e,n),e.removeEventListener("ended",s)})(e.disconnect);e.addEventListener("ended",s),_s(e,n),e.stop=(r=>{let i=!1;return(o=0)=>{if(i)try{r.call(e,o)}catch{n.gain.setValueAtTime(0,o)}else r.call(e,o),i=!0}})(e.stop)},Cs=(e,t)=>n=>{const s={value:e};return Object.defineProperties(n,{currentTarget:s,target:s}),typeof t=="function"?t.call(e,n):t.handleEvent.call(e,n)},ew=_v(Vn),nw=kv(Vn),sw=$b(Gi),np=new WeakMap,rw=sy(np),he=mb(new Map,new WeakMap),ye=q6(),sp=Oy(he,we),kc=ny(zt),Lt=T6(zt,kc,On),iw=Lv(sp,ht,Lt),lt=oy(Ui),Re=o6(ye),it=xy(Re),rp=new WeakMap,ip=Xb(Cs),Tr=Py(ye),Ec=yy(Tr),Mc=wy(ye),op=_y(ye),ir=$y(ye),yt=sb(Cv(Of),Tv(ew,nw,Ci,sw,xi,zt,rw,yr,ht,Vn,Fe,On,ei),he,py(Sa,xi,zt,ht,sr,Fe),we,Hi,$t,Db(Ci,Sa,zt,ht,sr,lt,Fe,it),qb(rp,zt,le),ip,lt,Ec,Mc,op,it,ir),ow=Fv(yt,iw,we,sp,lt,it),Ic=new WeakSet,Su=Ny(ye),ap=Eb(new Uint32Array(1)),Fc=j6(ap,we),Lc=W6(ap),cp=Nv(Ic,he,$t,Su,Re,D6(Su),Fc,Lc),Yi=Ev(Wt),lp=k6(kc,_r,On),_e=Cb(lp),xs=zy(Yi,he,K6,Z6,Q6,Ac,tp,Tc,tw,U6(Ar),ep),Ce=A6(ry(_r),lp),aw=Pv(_e,xs,ht,Ce,Lt),de=rb(xv(Nf),rp,yc,ib,mv,gv,vv,bv,yv,_a,If,Tr,Jf),cw=zv(yt,aw,de,Et,xs,lt,it,Cs),lw=Gv(yt,Hv,we,Et,Ry(Wt,Ar),lt,it,Lt),uw=pb(_e,Yf,ht,Ce,Lt),qn=I6(np),hw=fb(yt,de,uw,Hi,Yf,lt,it,qn),nn=Fy(Vn,Mc),dw=G6(Et,nn),sn=Gy(Tr,dw),fw=bb(sn,ht,Lt),pw=vb(yt,fw,sn,lt,it),mw=_b(xr,ht,Lt),gw=wb(yt,mw,xr,lt,it,Y6),vw=Xy(Yi,xs,Wt,nn),Ss=Yy(Yi,he,vw,Ac,Tc),bw=kb(_e,Ss,ht,Ce,Lt),yw=Tb(yt,de,bw,Ss,lt,it,Cs),up=Ky($t,Ar),ww=Fb(up,ht,Lt),_w=Ib(yt,ww,up,lt,it,qn),Cw=Rb(_e,Xf,ht,Ce,Lt),xw=Pb(yt,de,Cw,Xf,lt,it,qn),hp=Zy($t),Sw=Gb(_e,hp,ht,Ce,Lt),Aw=Ub(yt,de,Sw,hp,$t,lt,it,qn),Tw=ty(_e,Wt,ht,Ce,Lt),kw=Jb(yt,de,Tw,Wt,lt,it),Ew=e6(Hi,Et,Sr,$t),Xi=E6(he,Wt,Sr,P6(Wt,Re)),Mw=fy(xs,ht,Re,Lt,Xi),Iw=Qy(Ew),Fw=hy(yt,Iw,Mw,lt,it,qn),Lw=Yv(de,sn,Ss,Sr,$t,Zf,it,Ar),dp=new WeakMap,Ow=Iy(lw,Lw,ip,it,dp,Cs),fp=a6(Yi,he,Ac,tp,Tc,ep),Nw=y6(_e,fp,ht,Ce,Lt),Dw=b6(yt,de,fp,Nw,lt,it,Cs),pp=Sb(xs),zw=p6(pp,Et,Wt,Qf,nn),Ki=f6(pp,Et,zw,Qf,nn,Tr,Ar),Pw=l6(Ci,Et,sn,Wt,Sr,Ki,$t,xi,Zf,nn),mp=c6(Pw),Rw=C6(_e,sn,Ss,Wt,mp,ht,Re,Ce,Lt,Xi),$w=_6(yt,de,mp,Rw,lt,it,qn),Bw=u6(we),Vw=S6(Bw,lt,new WeakSet,X6),qw=d6(sn,xr,Wt,Ki,$t,nn),gp=h6(qw,$t),jw=N6(_e,gp,ht,Ce,Lt),Ww=O6(yt,de,gp,jw,lt,it),Uw=V6(Ki,ht,Lt),Gw=B6(yt,Et,Ki,Uw,lt,it,qn),vp=Sy(ye),Oc=Kb(ye),bp=new WeakMap,Hw=ay(bp,Re),Yw=vp?Av(he,$t,Yb(ye),Oc,Zb(wv),lt,Hw,it,ir,new WeakMap,new WeakMap,z6(ir,Re),ye):void 0,Xw=Cy(Ec,it),Kw=Nb(Ic,he,Ob,Hb,new WeakSet,lt,Xw,wi,rr,Fc,Lc),yp=hb(Yw,ow,cp,cw,hw,pw,gw,yw,_w,Kw,xw,Aw,kw,Fw,Ow,Dw,$w,Vw,Ww,Gw),Zw=Ay(yt,n6,lt,it),Qw=ky(yt,s6,lt,it),Jw=Ey(yt,r6,lt,it),t_=i6(Et,it),e_=My(yt,t_,lt),n_=Uv(yp,Et,$t,R6,Zw,Qw,Jw,e_,Tr),Nc=cy(dp),s_=Mv(Nc),wp=xb(we),r_=Bb(Nc),_p=jb(we),Cp=new WeakMap,i_=ey(Cp,le),o_=Uy(wp,we,Et,sn,xr,Ss,Wt,Sr,$t,_p,Oc,i_,nn),a_=Vy(Et,o_,Wt,$t,nn),c_=ub(_e,wp,xs,sn,xr,Ss,Wt,r_,_p,Oc,ht,ir,Re,Ce,Lt,Xi),l_=iy(bp),u_=M6(Cp),Au=vp?ab(s_,yt,de,c_,a_,zt,l_,lt,it,ir,H6,u_,J6,Cs):void 0,h_=Lb($t,Re),d_=F6(Ic,he,kc,Nc,Xi,wi,Fc,Lc),f_=g6(yp,he,Et,h_,d_),p_=my(Ui,Ec),m_=gy(bc,Mc),g_=vy(yc,op),v_=by(Ui,it);function te(e){return e===void 0}function Q(e){return e!==void 0}function b_(e){return typeof e=="function"}function Ze(e){return typeof e=="number"}function wn(e){return Object.prototype.toString.call(e)==="[object Object]"&&e.constructor===Object}function y_(e){return typeof e=="boolean"}function ae(e){return Array.isArray(e)}function De(e){return typeof e=="string"}function jr(e){return De(e)&&/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i.test(e)}function G(e,t){if(!e)throw new Error(t)}function Zt(e,t,n=1/0){if(!(t<=e&&e<=n))throw new RangeError(`Value must be within [${t}, ${n}], got: ${e}`)}function xp(e){!e.isOffline&&e.state!=="running"&&Dc('The AudioContext is "suspended". Invoke Tone.start() from a user action to start the audio.')}let Sp=!1,Tu=!1;function ku(e){Sp=e}function w_(e){te(e)&&Sp&&!Tu&&(Tu=!0,Dc("Events scheduled inside of scheduled callbacks should use the passed in scheduling time. See https://github.com/Tonejs/Tone.js/wiki/Accurate-Timing"))}let Ap=console;function __(...e){Ap.log(...e)}function Dc(...e){Ap.warn(...e)}function C_(e){return new n_(e)}function x_(e,t,n){return new f_(e,t,n)}const Ht=typeof self=="object"?self:null,S_=Ht&&(Ht.hasOwnProperty("AudioContext")||Ht.hasOwnProperty("webkitAudioContext"));function A_(e,t,n){return G(Q(Au),"AudioWorkletNode only works in a secure context (https or localhost)"),new(e instanceof(Ht==null?void 0:Ht.BaseAudioContext)?Ht==null?void 0:Ht.AudioWorkletNode:Au)(e,t,n)}function fe(e,t,n,s){var r=arguments.length,i=r<3?t:s===null?s=Object.getOwnPropertyDescriptor(t,n):s,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(e,t,n,s);else for(var a=e.length-1;a>=0;a--)(o=e[a])&&(i=(r<3?o(i):r>3?o(t,n,i):o(t,n))||i);return r>3&&i&&Object.defineProperty(t,n,i),i}function bt(e,t,n,s){function r(i){return i instanceof n?i:new n(function(o){o(i)})}return new(n||(n=Promise))(function(i,o){function a(u){try{l(s.next(u))}catch(h){o(h)}}function c(u){try{l(s.throw(u))}catch(h){o(h)}}function l(u){u.done?i(u.value):r(u.value).then(a,c)}l((s=s.apply(e,t||[])).next())})}class T_{constructor(t,n,s,r){this._callback=t,this._type=n,this._minimumUpdateInterval=Math.max(128/(r||44100),.001),this.updateInterval=s,this._createClock()}_createWorker(){const t=new Blob([`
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
			`],{type:"text/javascript"}),n=URL.createObjectURL(t),s=new Worker(n);s.onmessage=this._callback.bind(this),this._worker=s}_createTimeout(){this._timeout=setTimeout(()=>{this._createTimeout(),this._callback()},this._updateInterval*1e3)}_createClock(){if(this._type==="worker")try{this._createWorker()}catch{this._type="timeout",this._createClock()}else this._type==="timeout"&&this._createTimeout()}_disposeClock(){this._timeout&&clearTimeout(this._timeout),this._worker&&(this._worker.terminate(),this._worker.onmessage=null)}get updateInterval(){return this._updateInterval}set updateInterval(t){var n;this._updateInterval=Math.max(t,this._minimumUpdateInterval),this._type==="worker"&&((n=this._worker)===null||n===void 0||n.postMessage(this._updateInterval*1e3))}get type(){return this._type}set type(t){this._disposeClock(),this._type=t,this._createClock()}dispose(){this._disposeClock()}}function Nn(e){return g_(e)}function Ge(e){return m_(e)}function ni(e){return v_(e)}function Zn(e){return p_(e)}function k_(e){return e instanceof cp}function E_(e,t){return e==="value"||Nn(t)||Ge(t)||k_(t)}function _n(e,...t){if(!t.length)return e;const n=t.shift();if(wn(e)&&wn(n))for(const s in n)E_(s,n[s])?e[s]=n[s]:wn(n[s])?(e[s]||Object.assign(e,{[s]:{}}),_n(e[s],n[s])):Object.assign(e,{[s]:n[s]});return _n(e,...t)}function M_(e,t){return e.length===t.length&&e.every((n,s)=>t[s]===n)}function V(e,t,n=[],s){const r={},i=Array.from(t);if(wn(i[0])&&s&&!Reflect.has(i[0],s)&&(Object.keys(i[0]).some(a=>Reflect.has(e,a))||(_n(r,{[s]:i[0]}),n.splice(n.indexOf(s),1),i.shift())),i.length===1&&wn(i[0]))_n(r,i[0]);else for(let o=0;o<n.length;o++)Q(i[o])&&(r[n[o]]=i[o]);return _n(e,r)}function I_(e){return e.constructor.getDefaults()}function os(e,t){return te(e)?t:e}function Eu(e,t){return t.forEach(n=>{Reflect.has(e,n)&&delete e[n]}),e}/**
 * Tone.js
 * @author Yotam Mann
 * @license http://opensource.org/licenses/MIT MIT License
 * @copyright 2014-2024 Yotam Mann
 */class $e{constructor(){this.debug=!1,this._wasDisposed=!1}static getDefaults(){return{}}log(...t){(this.debug||Ht&&this.toString()===Ht.TONE_DEBUG_CLASS)&&__(this,...t)}dispose(){return this._wasDisposed=!0,this}get disposed(){return this._wasDisposed}toString(){return this.name}}$e.version=Mf;const zc=1e-6;function hs(e,t){return e>t+zc}function Ma(e,t){return hs(e,t)||se(e,t)}function ki(e,t){return e+zc<t}function se(e,t){return Math.abs(e-t)<zc}function F_(e,t,n){return Math.max(Math.min(e,n),t)}class ee extends $e{constructor(){super(),this.name="Timeline",this._timeline=[];const t=V(ee.getDefaults(),arguments,["memory"]);this.memory=t.memory,this.increasing=t.increasing}static getDefaults(){return{memory:1/0,increasing:!1}}get length(){return this._timeline.length}add(t){if(G(Reflect.has(t,"time"),"Timeline: events must have a time attribute"),t.time=t.time.valueOf(),this.increasing&&this.length){const n=this._timeline[this.length-1];G(Ma(t.time,n.time),"The time must be greater than or equal to the last scheduled time"),this._timeline.push(t)}else{const n=this._search(t.time);this._timeline.splice(n+1,0,t)}if(this.length>this.memory){const n=this.length-this.memory;this._timeline.splice(0,n)}return this}remove(t){const n=this._timeline.indexOf(t);return n!==-1&&this._timeline.splice(n,1),this}get(t,n="time"){const s=this._search(t,n);return s!==-1?this._timeline[s]:null}peek(){return this._timeline[0]}shift(){return this._timeline.shift()}getAfter(t,n="time"){const s=this._search(t,n);return s+1<this._timeline.length?this._timeline[s+1]:null}getBefore(t){const n=this._timeline.length;if(n>0&&this._timeline[n-1].time<t)return this._timeline[n-1];const s=this._search(t);return s-1>=0?this._timeline[s-1]:null}cancel(t){if(this._timeline.length>1){let n=this._search(t);if(n>=0)if(se(this._timeline[n].time,t)){for(let s=n;s>=0&&se(this._timeline[s].time,t);s--)n=s;this._timeline=this._timeline.slice(0,n)}else this._timeline=this._timeline.slice(0,n+1);else this._timeline=[]}else this._timeline.length===1&&Ma(this._timeline[0].time,t)&&(this._timeline=[]);return this}cancelBefore(t){const n=this._search(t);return n>=0&&(this._timeline=this._timeline.slice(n+1)),this}previousEvent(t){const n=this._timeline.indexOf(t);return n>0?this._timeline[n-1]:null}_search(t,n="time"){if(this._timeline.length===0)return-1;let s=0;const r=this._timeline.length;let i=r;if(r>0&&this._timeline[r-1][n]<=t)return r-1;for(;s<i;){let o=Math.floor(s+(i-s)/2);const a=this._timeline[o],c=this._timeline[o+1];if(se(a[n],t)){for(let l=o;l<this._timeline.length;l++){const u=this._timeline[l];if(se(u[n],t))o=l;else break}return o}else{if(ki(a[n],t)&&hs(c[n],t))return o;hs(a[n],t)?i=o:s=o+1}}return-1}_iterate(t,n=0,s=this._timeline.length-1){this._timeline.slice(n,s+1).forEach(t)}forEach(t){return this._iterate(t),this}forEachBefore(t,n){const s=this._search(t);return s!==-1&&this._iterate(n,0,s),this}forEachAfter(t,n){const s=this._search(t);return this._iterate(n,s+1),this}forEachBetween(t,n,s){let r=this._search(t),i=this._search(n);return r!==-1&&i!==-1?(this._timeline[r].time!==t&&(r+=1),this._timeline[i].time===n&&(i-=1),this._iterate(s,r,i)):r===-1&&this._iterate(s,0,i),this}forEachFrom(t,n){let s=this._search(t);for(;s>=0&&this._timeline[s].time>=t;)s--;return this._iterate(n,s+1),this}forEachAtTime(t,n){const s=this._search(t);if(s!==-1&&se(this._timeline[s].time,t)){let r=s;for(let i=s;i>=0&&se(this._timeline[i].time,t);i--)r=i;this._iterate(i=>{n(i)},r,s)}return this}dispose(){return super.dispose(),this._timeline=[],this}}const Tp=[];function Zi(e){Tp.push(e)}function L_(e){Tp.forEach(t=>t(e))}const kp=[];function Qi(e){kp.push(e)}function O_(e){kp.forEach(t=>t(e))}class kr extends $e{constructor(){super(...arguments),this.name="Emitter"}on(t,n){return t.split(/\W+/).forEach(r=>{te(this._events)&&(this._events={}),this._events.hasOwnProperty(r)||(this._events[r]=[]),this._events[r].push(n)}),this}once(t,n){const s=(...r)=>{n(...r),this.off(t,s)};return this.on(t,s),this}off(t,n){return t.split(/\W+/).forEach(r=>{if(te(this._events)&&(this._events={}),this._events.hasOwnProperty(r))if(te(n))this._events[r]=[];else{const i=this._events[r];for(let o=i.length-1;o>=0;o--)i[o]===n&&i.splice(o,1)}}),this}emit(t,...n){if(this._events&&this._events.hasOwnProperty(t)){const s=this._events[t].slice(0);for(let r=0,i=s.length;r<i;r++)s[r].apply(this,n)}return this}static mixin(t){["on","once","off","emit"].forEach(n=>{const s=Object.getOwnPropertyDescriptor(kr.prototype,n);Object.defineProperty(t.prototype,n,s)})}dispose(){return super.dispose(),this._events=void 0,this}}class Ep extends kr{constructor(){super(...arguments),this.isOffline=!1}toJSON(){return{}}}class Er extends Ep{constructor(){var t,n;super(),this.name="Context",this._constants=new Map,this._timeouts=new ee,this._timeoutIds=0,this._initialized=!1,this._closeStarted=!1,this.isOffline=!1,this._workletPromise=null;const s=V(Er.getDefaults(),arguments,["context"]);s.context?(this._context=s.context,this._latencyHint=((t=arguments[0])===null||t===void 0?void 0:t.latencyHint)||""):(this._context=C_({latencyHint:s.latencyHint}),this._latencyHint=s.latencyHint),this._ticker=new T_(this.emit.bind(this,"tick"),s.clockSource,s.updateInterval,this._context.sampleRate),this.on("tick",this._timeoutLoop.bind(this)),this._context.onstatechange=()=>{this.emit("statechange",this.state)},this[!((n=arguments[0])===null||n===void 0)&&n.hasOwnProperty("updateInterval")?"_lookAhead":"lookAhead"]=s.lookAhead}static getDefaults(){return{clockSource:"worker",latencyHint:"interactive",lookAhead:.1,updateInterval:.05}}initialize(){return this._initialized||(L_(this),this._initialized=!0),this}createAnalyser(){return this._context.createAnalyser()}createOscillator(){return this._context.createOscillator()}createBufferSource(){return this._context.createBufferSource()}createBiquadFilter(){return this._context.createBiquadFilter()}createBuffer(t,n,s){return this._context.createBuffer(t,n,s)}createChannelMerger(t){return this._context.createChannelMerger(t)}createChannelSplitter(t){return this._context.createChannelSplitter(t)}createConstantSource(){return this._context.createConstantSource()}createConvolver(){return this._context.createConvolver()}createDelay(t){return this._context.createDelay(t)}createDynamicsCompressor(){return this._context.createDynamicsCompressor()}createGain(){return this._context.createGain()}createIIRFilter(t,n){return this._context.createIIRFilter(t,n)}createPanner(){return this._context.createPanner()}createPeriodicWave(t,n,s){return this._context.createPeriodicWave(t,n,s)}createStereoPanner(){return this._context.createStereoPanner()}createWaveShaper(){return this._context.createWaveShaper()}createMediaStreamSource(t){return G(Zn(this._context),"Not available if OfflineAudioContext"),this._context.createMediaStreamSource(t)}createMediaElementSource(t){return G(Zn(this._context),"Not available if OfflineAudioContext"),this._context.createMediaElementSource(t)}createMediaStreamDestination(){return G(Zn(this._context),"Not available if OfflineAudioContext"),this._context.createMediaStreamDestination()}decodeAudioData(t){return this._context.decodeAudioData(t)}get currentTime(){return this._context.currentTime}get state(){return this._context.state}get sampleRate(){return this._context.sampleRate}get listener(){return this.initialize(),this._listener}set listener(t){G(!this._initialized,"The listener cannot be set after initialization."),this._listener=t}get transport(){return this.initialize(),this._transport}set transport(t){G(!this._initialized,"The transport cannot be set after initialization."),this._transport=t}get draw(){return this.initialize(),this._draw}set draw(t){G(!this._initialized,"Draw cannot be set after initialization."),this._draw=t}get destination(){return this.initialize(),this._destination}set destination(t){G(!this._initialized,"The destination cannot be set after initialization."),this._destination=t}createAudioWorkletNode(t,n){return A_(this.rawContext,t,n)}addAudioWorkletModule(t){return bt(this,void 0,void 0,function*(){G(Q(this.rawContext.audioWorklet),"AudioWorkletNode is only available in a secure context (https or localhost)"),this._workletPromise||(this._workletPromise=this.rawContext.audioWorklet.addModule(t)),yield this._workletPromise})}workletsAreReady(){return bt(this,void 0,void 0,function*(){(yield this._workletPromise)?this._workletPromise:Promise.resolve()})}get updateInterval(){return this._ticker.updateInterval}set updateInterval(t){this._ticker.updateInterval=t}get clockSource(){return this._ticker.type}set clockSource(t){this._ticker.type=t}get lookAhead(){return this._lookAhead}set lookAhead(t){this._lookAhead=t,this.updateInterval=t?t/2:.01}get latencyHint(){return this._latencyHint}get rawContext(){return this._context}now(){return this._context.currentTime+this._lookAhead}immediate(){return this._context.currentTime}resume(){return Zn(this._context)?this._context.resume():Promise.resolve()}close(){return bt(this,void 0,void 0,function*(){Zn(this._context)&&this.state!=="closed"&&!this._closeStarted&&(this._closeStarted=!0,yield this._context.close()),this._initialized&&O_(this)})}getConstant(t){if(this._constants.has(t))return this._constants.get(t);{const n=this._context.createBuffer(1,128,this._context.sampleRate),s=n.getChannelData(0);for(let i=0;i<s.length;i++)s[i]=t;const r=this._context.createBufferSource();return r.channelCount=1,r.channelCountMode="explicit",r.buffer=n,r.loop=!0,r.start(0),this._constants.set(t,r),r}}dispose(){return super.dispose(),this._ticker.dispose(),this._timeouts.dispose(),Object.keys(this._constants).map(t=>this._constants[t].disconnect()),this.close(),this}_timeoutLoop(){const t=this.now();this._timeouts.forEachBefore(t,n=>{n.callback(),this._timeouts.remove(n)})}setTimeout(t,n){this._timeoutIds++;const s=this.now();return this._timeouts.add({callback:t,id:this._timeoutIds,time:s+n}),this._timeoutIds}clearTimeout(t){return this._timeouts.forEach(n=>{n.id===t&&this._timeouts.remove(n)}),this}clearInterval(t){return this.clearTimeout(t)}setInterval(t,n){const s=++this._timeoutIds,r=()=>{const i=this.now();this._timeouts.add({callback:()=>{t(),r()},id:s,time:i+n})};return r(),s}}class N_ extends Ep{constructor(){super(...arguments),this.lookAhead=0,this.latencyHint=0,this.isOffline=!1}createAnalyser(){return{}}createOscillator(){return{}}createBufferSource(){return{}}createBiquadFilter(){return{}}createBuffer(t,n,s){return{}}createChannelMerger(t){return{}}createChannelSplitter(t){return{}}createConstantSource(){return{}}createConvolver(){return{}}createDelay(t){return{}}createDynamicsCompressor(){return{}}createGain(){return{}}createIIRFilter(t,n){return{}}createPanner(){return{}}createPeriodicWave(t,n,s){return{}}createStereoPanner(){return{}}createWaveShaper(){return{}}createMediaStreamSource(t){return{}}createMediaElementSource(t){return{}}createMediaStreamDestination(){return{}}decodeAudioData(t){return Promise.resolve({})}createAudioWorkletNode(t,n){return{}}get rawContext(){return{}}addAudioWorkletModule(t){return bt(this,void 0,void 0,function*(){return Promise.resolve()})}resume(){return Promise.resolve()}setTimeout(t,n){return 0}clearTimeout(t){return this}setInterval(t,n){return 0}clearInterval(t){return this}getConstant(t){return{}}get currentTime(){return 0}get state(){return{}}get sampleRate(){return 0}get listener(){return{}}get transport(){return{}}get draw(){return{}}set draw(t){}get destination(){return{}}set destination(t){}now(){return 0}immediate(){return 0}}function ot(e,t){ae(t)?t.forEach(n=>ot(e,n)):Object.defineProperty(e,t,{enumerable:!0,writable:!1})}function Mr(e,t){ae(t)?t.forEach(n=>Mr(e,n)):Object.defineProperty(e,t,{writable:!0})}const tt=()=>{};class at extends $e{constructor(){super(),this.name="ToneAudioBuffer",this.onload=tt;const t=V(at.getDefaults(),arguments,["url","onload","onerror"]);this.reverse=t.reverse,this.onload=t.onload,De(t.url)?this.load(t.url).catch(t.onerror):t.url&&this.set(t.url)}static getDefaults(){return{onerror:tt,onload:tt,reverse:!1}}get sampleRate(){return this._buffer?this._buffer.sampleRate:qt().sampleRate}set(t){return t instanceof at?t.loaded?this._buffer=t.get():t.onload=()=>{this.set(t),this.onload(this)}:this._buffer=t,this._reversed&&this._reverse(),this}get(){return this._buffer}load(t){return bt(this,void 0,void 0,function*(){const n=at.load(t).then(s=>{this.set(s),this.onload(this)});at.downloads.push(n);try{yield n}finally{const s=at.downloads.indexOf(n);at.downloads.splice(s,1)}return this})}dispose(){return super.dispose(),this._buffer=void 0,this}fromArray(t){const n=ae(t)&&t[0].length>0,s=n?t.length:1,r=n?t[0].length:t.length,i=qt(),o=i.createBuffer(s,r,i.sampleRate),a=!n&&s===1?[t]:t;for(let c=0;c<s;c++)o.copyToChannel(a[c],c);return this._buffer=o,this}toMono(t){if(Ze(t))this.fromArray(this.toArray(t));else{let n=new Float32Array(this.length);const s=this.numberOfChannels;for(let r=0;r<s;r++){const i=this.toArray(r);for(let o=0;o<i.length;o++)n[o]+=i[o]}n=n.map(r=>r/s),this.fromArray(n)}return this}toArray(t){if(Ze(t))return this.getChannelData(t);if(this.numberOfChannels===1)return this.toArray(0);{const n=[];for(let s=0;s<this.numberOfChannels;s++)n[s]=this.getChannelData(s);return n}}getChannelData(t){return this._buffer?this._buffer.getChannelData(t):new Float32Array(0)}slice(t,n=this.duration){G(this.loaded,"Buffer is not loaded");const s=Math.floor(t*this.sampleRate),r=Math.floor(n*this.sampleRate);G(s<r,"The start time must be less than the end time");const i=r-s,o=qt().createBuffer(this.numberOfChannels,i,this.sampleRate);for(let a=0;a<this.numberOfChannels;a++)o.copyToChannel(this.getChannelData(a).subarray(s,r),a);return new at(o)}_reverse(){if(this.loaded)for(let t=0;t<this.numberOfChannels;t++)this.getChannelData(t).reverse();return this}get loaded(){return this.length>0}get duration(){return this._buffer?this._buffer.duration:0}get length(){return this._buffer?this._buffer.length:0}get numberOfChannels(){return this._buffer?this._buffer.numberOfChannels:0}get reverse(){return this._reversed}set reverse(t){this._reversed!==t&&(this._reversed=t,this._reverse())}static fromArray(t){return new at().fromArray(t)}static fromUrl(t){return bt(this,void 0,void 0,function*(){return yield new at().load(t)})}static load(t){return bt(this,void 0,void 0,function*(){const n=at.baseUrl===""||at.baseUrl.endsWith("/")?at.baseUrl:at.baseUrl+"/",s=yield fetch(n+t);if(!s.ok)throw new Error(`could not load url: ${t}`);const r=yield s.arrayBuffer();return yield qt().decodeAudioData(r)})}static supportsType(t){const n=t.split("."),s=n[n.length-1];return document.createElement("audio").canPlayType("audio/"+s)!==""}static loaded(){return bt(this,void 0,void 0,function*(){for(yield Promise.resolve();at.downloads.length;)yield at.downloads[0]})}}at.baseUrl="";at.downloads=[];class Ji extends Er{constructor(){super({clockSource:"offline",context:ni(arguments[0])?arguments[0]:x_(arguments[0],arguments[1]*arguments[2],arguments[2]),lookAhead:0,updateInterval:ni(arguments[0])?128/arguments[0].sampleRate:128/arguments[2]}),this.name="OfflineContext",this._currentTime=0,this.isOffline=!0,this._duration=ni(arguments[0])?arguments[0].length/arguments[0].sampleRate:arguments[1]}now(){return this._currentTime}get currentTime(){return this._currentTime}_renderClock(t){return bt(this,void 0,void 0,function*(){let n=0;for(;this._duration-this._currentTime>=0;){this.emit("tick"),this._currentTime+=128/this.sampleRate,n++;const s=Math.floor(this.sampleRate/128);t&&n%s===0&&(yield new Promise(r=>setTimeout(r,1)))}})}render(){return bt(this,arguments,void 0,function*(t=!0){yield this.workletsAreReady(),yield this._renderClock(t);const n=yield this._context.startRendering();return new at(n)})}close(){return Promise.resolve()}}const Mp=new N_;let mn=Mp;function qt(){return mn===Mp&&S_&&D_(new Er),mn}function D_(e,t=!1){t&&mn.dispose(),Zn(e)?mn=new Er(e):ni(e)?mn=new Ji(e):mn=e}function z_(){return mn.resume()}if(Ht&&!Ht.TONE_SILENCE_LOGGING){const t=` * Tone.js v${Mf} * `;console.log(`%c${t}`,"background: #000; color: #fff")}function P_(e){return Math.pow(10,e/20)}function R_(e){return 20*(Math.log(e)/Math.LN10)}function Ip(e){return Math.pow(2,e/12)}let to=440;function $_(){return to}function B_(e){to=e}function Ia(e){return Math.round(Fp(e))}function Fp(e){return 69+12*Math.log2(e/to)}function V_(e){return to*Math.pow(2,(e-69)/12)}class Pc extends $e{constructor(t,n,s){super(),this.defaultUnits="s",this._val=n,this._units=s,this.context=t,this._expressions=this._getExpressions()}_getExpressions(){return{hz:{method:t=>this._frequencyToUnits(parseFloat(t)),regexp:/^(\d+(?:\.\d+)?)hz$/i},i:{method:t=>this._ticksToUnits(parseInt(t,10)),regexp:/^(\d+)i$/i},m:{method:t=>this._beatsToUnits(parseInt(t,10)*this._getTimeSignature()),regexp:/^(\d+)m$/i},n:{method:(t,n)=>{const s=parseInt(t,10),r=n==="."?1.5:1;return s===1?this._beatsToUnits(this._getTimeSignature())*r:this._beatsToUnits(4/s)*r},regexp:/^(\d+)n(\.?)$/i},number:{method:t=>this._expressions[this.defaultUnits].method.call(this,t),regexp:/^(\d+(?:\.\d+)?)$/},s:{method:t=>this._secondsToUnits(parseFloat(t)),regexp:/^(\d+(?:\.\d+)?)s$/},samples:{method:t=>parseInt(t,10)/this.context.sampleRate,regexp:/^(\d+)samples$/},t:{method:t=>{const n=parseInt(t,10);return this._beatsToUnits(8/(Math.floor(n)*3))},regexp:/^(\d+)t$/i},tr:{method:(t,n,s)=>{let r=0;return t&&t!=="0"&&(r+=this._beatsToUnits(this._getTimeSignature()*parseFloat(t))),n&&n!=="0"&&(r+=this._beatsToUnits(parseFloat(n))),s&&s!=="0"&&(r+=this._beatsToUnits(parseFloat(s)/4)),r},regexp:/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?$/}}}valueOf(){if(this._val instanceof Pc&&this.fromType(this._val),te(this._val))return this._noArg();if(De(this._val)&&te(this._units)){for(const t in this._expressions)if(this._expressions[t].regexp.test(this._val.trim())){this._units=t;break}}else if(wn(this._val)){let t=0;for(const n in this._val)if(Q(this._val[n])){const s=this._val[n],r=new this.constructor(this.context,n).valueOf()*s;t+=r}return t}if(Q(this._units)){const t=this._expressions[this._units],n=this._val.toString().trim().match(t.regexp);return n?t.method.apply(this,n.slice(1)):t.method.call(this,this._val)}else return De(this._val)?parseFloat(this._val):this._val}_frequencyToUnits(t){return 1/t}_beatsToUnits(t){return 60/this._getBpm()*t}_secondsToUnits(t){return t}_ticksToUnits(t){return t*this._beatsToUnits(1)/this._getPPQ()}_noArg(){return this._now()}_getBpm(){return this.context.transport.bpm.value}_getTimeSignature(){return this.context.transport.timeSignature}_getPPQ(){return this.context.transport.PPQ}fromType(t){switch(this._units=void 0,this.defaultUnits){case"s":this._val=t.toSeconds();break;case"i":this._val=t.toTicks();break;case"hz":this._val=t.toFrequency();break;case"midi":this._val=t.toMidi();break}return this}toFrequency(){return 1/this.toSeconds()}toSamples(){return this.toSeconds()*this.context.sampleRate}toMilliseconds(){return this.toSeconds()*1e3}}class ie extends Pc{constructor(){super(...arguments),this.name="TimeClass"}_getExpressions(){return Object.assign(super._getExpressions(),{now:{method:t=>this._now()+new this.constructor(this.context,t).valueOf(),regexp:/^\+(.+)/},quantize:{method:t=>{const n=new ie(this.context,t).valueOf();return this._secondsToUnits(this.context.transport.nextSubdivision(n))},regexp:/^@(.+)/}})}quantize(t,n=1){const s=new this.constructor(this.context,t).valueOf(),r=this.valueOf(),a=Math.round(r/s)*s-r;return r+a*n}toNotation(){const t=this.toSeconds(),n=["1m"];for(let i=1;i<9;i++){const o=Math.pow(2,i);n.push(o+"n."),n.push(o+"n"),n.push(o+"t")}n.push("0");let s=n[0],r=new ie(this.context,n[0]).toSeconds();return n.forEach(i=>{const o=new ie(this.context,i).toSeconds();Math.abs(o-t)<Math.abs(r-t)&&(s=i,r=o)}),s}toBarsBeatsSixteenths(){const t=this._beatsToUnits(1);let n=this.valueOf()/t;n=parseFloat(n.toFixed(4));const s=Math.floor(n/this._getTimeSignature());let r=n%1*4;n=Math.floor(n)%this._getTimeSignature();const i=r.toString();return i.length>3&&(r=parseFloat(parseFloat(i).toFixed(3))),[s,n,r].join(":")}toTicks(){const t=this._beatsToUnits(1);return this.valueOf()/t*this._getPPQ()}toSeconds(){return this.valueOf()}toMidi(){return Ia(this.toFrequency())}_now(){return this.context.now()}}class Qt extends ie{constructor(){super(...arguments),this.name="Frequency",this.defaultUnits="hz"}static get A4(){return $_()}static set A4(t){B_(t)}_getExpressions(){return Object.assign({},super._getExpressions(),{midi:{regexp:/^(\d+(?:\.\d+)?midi)/,method(t){return this.defaultUnits==="midi"?t:Qt.mtof(t)}},note:{regexp:/^([a-g]{1}(?:b|#|##|x|bb|###|#x|x#|bbb)?)(-?[0-9]+)/i,method(t,n){const r=q_[t.toLowerCase()]+(parseInt(n,10)+1)*12;return this.defaultUnits==="midi"?r:Qt.mtof(r)}},tr:{regexp:/^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):?(\d+(?:\.\d+)?)?/,method(t,n,s){let r=1;return t&&t!=="0"&&(r*=this._beatsToUnits(this._getTimeSignature()*parseFloat(t))),n&&n!=="0"&&(r*=this._beatsToUnits(parseFloat(n))),s&&s!=="0"&&(r*=this._beatsToUnits(parseFloat(s)/4)),r}}})}transpose(t){return new Qt(this.context,this.valueOf()*Ip(t))}harmonize(t){return t.map(n=>this.transpose(n))}toMidi(){return Ia(this.valueOf())}toNote(){const t=this.toFrequency(),n=Math.log2(t/Qt.A4);let s=Math.round(12*n)+57;const r=Math.floor(s/12);return r<0&&(s+=-12*r),j_[s%12]+r.toString()}toSeconds(){return 1/super.toSeconds()}toTicks(){const t=this._beatsToUnits(1),n=this.valueOf()/t;return Math.floor(n*this._getPPQ())}_noArg(){return 0}_frequencyToUnits(t){return t}_ticksToUnits(t){return 1/(t*60/(this._getBpm()*this._getPPQ()))}_beatsToUnits(t){return 1/super._beatsToUnits(t)}_secondsToUnits(t){return 1/t}static mtof(t){return V_(t)}static ftom(t){return Ia(t)}}const q_={cbbb:-3,cbb:-2,cb:-1,c:0,"c#":1,cx:2,"c##":2,"c###":3,"cx#":3,"c#x":3,dbbb:-1,dbb:0,db:1,d:2,"d#":3,dx:4,"d##":4,"d###":5,"dx#":5,"d#x":5,ebbb:1,ebb:2,eb:3,e:4,"e#":5,ex:6,"e##":6,"e###":7,"ex#":7,"e#x":7,fbbb:2,fbb:3,fb:4,f:5,"f#":6,fx:7,"f##":7,"f###":8,"fx#":8,"f#x":8,gbbb:4,gbb:5,gb:6,g:7,"g#":8,gx:9,"g##":9,"g###":10,"gx#":10,"g#x":10,abbb:6,abb:7,ab:8,a:9,"a#":10,ax:11,"a##":11,"a###":12,"ax#":12,"a#x":12,bbbb:8,bbb:9,bb:10,b:11,"b#":12,bx:13,"b##":13,"b###":14,"bx#":14,"b#x":14},j_=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];class Us extends ie{constructor(){super(...arguments),this.name="TransportTime"}_now(){return this.context.transport.seconds}}class jt extends $e{constructor(){super();const t=V(jt.getDefaults(),arguments,["context"]);this.defaultContext?this.context=this.defaultContext:this.context=t.context}static getDefaults(){return{context:qt()}}now(){return this.context.currentTime+this.context.lookAhead}immediate(){return this.context.currentTime}get sampleTime(){return 1/this.context.sampleRate}get blockTime(){return 128/this.context.sampleRate}toSeconds(t){return w_(t),new ie(this.context,t).toSeconds()}toFrequency(t){return new Qt(this.context,t).toFrequency()}toTicks(t){return new Us(this.context,t).toTicks()}_getPartialProperties(t){const n=this.get();return Object.keys(n).forEach(s=>{te(t[s])&&delete n[s]}),n}get(){const t=I_(this);return Object.keys(t).forEach(n=>{if(Reflect.has(this,n)){const s=this[n];Q(s)&&Q(s.value)&&Q(s.setValueAtTime)?t[n]=s.value:s instanceof jt?t[n]=s._getPartialProperties(t[n]):ae(s)||Ze(s)||De(s)||y_(s)?t[n]=s:delete t[n]}}),t}set(t){return Object.keys(t).forEach(n=>{Reflect.has(this,n)&&Q(this[n])&&(this[n]&&Q(this[n].value)&&Q(this[n].setValueAtTime)?this[n].value!==t[n]&&(this[n].value=t[n]):this[n]instanceof jt?this[n].set(t[n]):this[n]=t[n])}),this}}class Rc extends ee{constructor(t="stopped"){super(),this.name="StateTimeline",this._initial=t,this.setStateAtTime(this._initial,0)}getValueAtTime(t){const n=this.get(t);return n!==null?n.state:this._initial}setStateAtTime(t,n,s){return Zt(n,0),this.add(Object.assign({},s,{state:t,time:n})),this}getLastState(t,n){const s=this._search(n);for(let r=s;r>=0;r--){const i=this._timeline[r];if(i.state===t)return i}}getNextState(t,n){const s=this._search(n);if(s!==-1)for(let r=s;r<this._timeline.length;r++){const i=this._timeline[r];if(i.state===t)return i}}}class nt extends jt{constructor(){const t=V(nt.getDefaults(),arguments,["param","units","convert"]);for(super(t),this.name="Param",this.overridden=!1,this._minOutput=1e-7,G(Q(t.param)&&(Nn(t.param)||t.param instanceof nt),"param must be an AudioParam");!Nn(t.param);)t.param=t.param._param;this._swappable=Q(t.swappable)?t.swappable:!1,this._swappable?(this.input=this.context.createGain(),this._param=t.param,this.input.connect(this._param)):this._param=this.input=t.param,this._events=new ee(1e3),this._initialValue=this._param.defaultValue,this.units=t.units,this.convert=t.convert,this._minValue=t.minValue,this._maxValue=t.maxValue,Q(t.value)&&t.value!==this._toType(this._initialValue)&&this.setValueAtTime(t.value,0)}static getDefaults(){return Object.assign(jt.getDefaults(),{convert:!0,units:"number"})}get value(){const t=this.now();return this.getValueAtTime(t)}set value(t){this.cancelScheduledValues(this.now()),this.setValueAtTime(t,this.now())}get minValue(){return Q(this._minValue)?this._minValue:this.units==="time"||this.units==="frequency"||this.units==="normalRange"||this.units==="positive"||this.units==="transportTime"||this.units==="ticks"||this.units==="bpm"||this.units==="hertz"||this.units==="samples"?0:this.units==="audioRange"?-1:this.units==="decibels"?-1/0:this._param.minValue}get maxValue(){return Q(this._maxValue)?this._maxValue:this.units==="normalRange"||this.units==="audioRange"?1:this._param.maxValue}_is(t,n){return this.units===n}_assertRange(t){return Q(this.maxValue)&&Q(this.minValue)&&Zt(t,this._fromType(this.minValue),this._fromType(this.maxValue)),t}_fromType(t){return this.convert&&!this.overridden?this._is(t,"time")?this.toSeconds(t):this._is(t,"decibels")?P_(t):this._is(t,"frequency")?this.toFrequency(t):t:this.overridden?0:t}_toType(t){return this.convert&&this.units==="decibels"?R_(t):t}setValueAtTime(t,n){const s=this.toSeconds(n),r=this._fromType(t);return G(isFinite(r)&&isFinite(s),`Invalid argument(s) to setValueAtTime: ${JSON.stringify(t)}, ${JSON.stringify(n)}`),this._assertRange(r),this.log(this.units,"setValueAtTime",t,s),this._events.add({time:s,type:"setValueAtTime",value:r}),this._param.setValueAtTime(r,s),this}getValueAtTime(t){const n=Math.max(this.toSeconds(t),0),s=this._events.getAfter(n),r=this._events.get(n);let i=this._initialValue;if(r===null)i=this._initialValue;else if(r.type==="setTargetAtTime"&&(s===null||s.type==="setValueAtTime")){const o=this._events.getBefore(r.time);let a;o===null?a=this._initialValue:a=o.value,r.type==="setTargetAtTime"&&(i=this._exponentialApproach(r.time,a,r.value,r.constant,n))}else if(s===null)i=r.value;else if(s.type==="linearRampToValueAtTime"||s.type==="exponentialRampToValueAtTime"){let o=r.value;if(r.type==="setTargetAtTime"){const a=this._events.getBefore(r.time);a===null?o=this._initialValue:o=a.value}s.type==="linearRampToValueAtTime"?i=this._linearInterpolate(r.time,o,s.time,s.value,n):i=this._exponentialInterpolate(r.time,o,s.time,s.value,n)}else i=r.value;return this._toType(i)}setRampPoint(t){t=this.toSeconds(t);let n=this.getValueAtTime(t);return this.cancelAndHoldAtTime(t),this._fromType(n)===0&&(n=this._toType(this._minOutput)),this.setValueAtTime(n,t),this}linearRampToValueAtTime(t,n){const s=this._fromType(t),r=this.toSeconds(n);return G(isFinite(s)&&isFinite(r),`Invalid argument(s) to linearRampToValueAtTime: ${JSON.stringify(t)}, ${JSON.stringify(n)}`),this._assertRange(s),this._events.add({time:r,type:"linearRampToValueAtTime",value:s}),this.log(this.units,"linearRampToValueAtTime",t,r),this._param.linearRampToValueAtTime(s,r),this}exponentialRampToValueAtTime(t,n){let s=this._fromType(t);s=se(s,0)?this._minOutput:s,this._assertRange(s);const r=this.toSeconds(n);return G(isFinite(s)&&isFinite(r),`Invalid argument(s) to exponentialRampToValueAtTime: ${JSON.stringify(t)}, ${JSON.stringify(n)}`),this._events.add({time:r,type:"exponentialRampToValueAtTime",value:s}),this.log(this.units,"exponentialRampToValueAtTime",t,r),this._param.exponentialRampToValueAtTime(s,r),this}exponentialRampTo(t,n,s){return s=this.toSeconds(s),this.setRampPoint(s),this.exponentialRampToValueAtTime(t,s+this.toSeconds(n)),this}linearRampTo(t,n,s){return s=this.toSeconds(s),this.setRampPoint(s),this.linearRampToValueAtTime(t,s+this.toSeconds(n)),this}targetRampTo(t,n,s){return s=this.toSeconds(s),this.setRampPoint(s),this.exponentialApproachValueAtTime(t,s,n),this}exponentialApproachValueAtTime(t,n,s){n=this.toSeconds(n),s=this.toSeconds(s);const r=Math.log(s+1)/Math.log(200);return this.setTargetAtTime(t,n,r),this.cancelAndHoldAtTime(n+s*.9),this.linearRampToValueAtTime(t,n+s),this}setTargetAtTime(t,n,s){const r=this._fromType(t);G(isFinite(s)&&s>0,"timeConstant must be a number greater than 0");const i=this.toSeconds(n);return this._assertRange(r),G(isFinite(r)&&isFinite(i),`Invalid argument(s) to setTargetAtTime: ${JSON.stringify(t)}, ${JSON.stringify(n)}`),this._events.add({constant:s,time:i,type:"setTargetAtTime",value:r}),this.log(this.units,"setTargetAtTime",t,i,s),this._param.setTargetAtTime(r,i,s),this}setValueCurveAtTime(t,n,s,r=1){s=this.toSeconds(s),n=this.toSeconds(n);const i=this._fromType(t[0])*r;this.setValueAtTime(this._toType(i),n);const o=s/(t.length-1);for(let a=1;a<t.length;a++){const c=this._fromType(t[a])*r;this.linearRampToValueAtTime(this._toType(c),n+a*o)}return this}cancelScheduledValues(t){const n=this.toSeconds(t);return G(isFinite(n),`Invalid argument to cancelScheduledValues: ${JSON.stringify(t)}`),this._events.cancel(n),this._param.cancelScheduledValues(n),this.log(this.units,"cancelScheduledValues",n),this}cancelAndHoldAtTime(t){const n=this.toSeconds(t),s=this._fromType(this.getValueAtTime(n));G(isFinite(n),`Invalid argument to cancelAndHoldAtTime: ${JSON.stringify(t)}`),this.log(this.units,"cancelAndHoldAtTime",n,"value="+s);const r=this._events.get(n),i=this._events.getAfter(n);return r&&se(r.time,n)?i?(this._param.cancelScheduledValues(i.time),this._events.cancel(i.time)):(this._param.cancelAndHoldAtTime(n),this._events.cancel(n+this.sampleTime)):i&&(this._param.cancelScheduledValues(i.time),this._events.cancel(i.time),i.type==="linearRampToValueAtTime"?this.linearRampToValueAtTime(this._toType(s),n):i.type==="exponentialRampToValueAtTime"&&this.exponentialRampToValueAtTime(this._toType(s),n)),this._events.add({time:n,type:"setValueAtTime",value:s}),this._param.setValueAtTime(s,n),this}rampTo(t,n=.1,s){return this.units==="frequency"||this.units==="bpm"||this.units==="decibels"?this.exponentialRampTo(t,n,s):this.linearRampTo(t,n,s),this}apply(t){const n=this.context.currentTime;t.setValueAtTime(this.getValueAtTime(n),n);const s=this._events.get(n);if(s&&s.type==="setTargetAtTime"){const r=this._events.getAfter(s.time),i=r?r.time:n+2,o=(i-n)/10;for(let a=n;a<i;a+=o)t.linearRampToValueAtTime(this.getValueAtTime(a),a)}return this._events.forEachAfter(this.context.currentTime,r=>{r.type==="cancelScheduledValues"?t.cancelScheduledValues(r.time):r.type==="setTargetAtTime"?t.setTargetAtTime(r.value,r.time,r.constant):t[r.type](r.value,r.time)}),this}setParam(t){G(this._swappable,"The Param must be assigned as 'swappable' in the constructor");const n=this.input;return n.disconnect(this._param),this.apply(t),this._param=t,n.connect(this._param),this}dispose(){return super.dispose(),this._events.dispose(),this}get defaultValue(){return this._toType(this._param.defaultValue)}_exponentialApproach(t,n,s,r,i){return s+(n-s)*Math.exp(-(i-t)/r)}_linearInterpolate(t,n,s,r,i){return n+(r-n)*((i-t)/(s-t))}_exponentialInterpolate(t,n,s,r,i){return n*Math.pow(r/n,(i-t)/(s-t))}}class P extends jt{constructor(){super(...arguments),this._internalChannels=[]}get numberOfInputs(){return Q(this.input)?Nn(this.input)||this.input instanceof nt?1:this.input.numberOfInputs:0}get numberOfOutputs(){return Q(this.output)?this.output.numberOfOutputs:0}_isAudioNode(t){return Q(t)&&(t instanceof P||Ge(t))}_getInternalNodes(){const t=this._internalChannels.slice(0);return this._isAudioNode(this.input)&&t.push(this.input),this._isAudioNode(this.output)&&this.input!==this.output&&t.push(this.output),t}_setChannelProperties(t){this._getInternalNodes().forEach(s=>{s.channelCount=t.channelCount,s.channelCountMode=t.channelCountMode,s.channelInterpretation=t.channelInterpretation})}_getChannelProperties(){const t=this._getInternalNodes();G(t.length>0,"ToneAudioNode does not have any internal nodes");const n=t[0];return{channelCount:n.channelCount,channelCountMode:n.channelCountMode,channelInterpretation:n.channelInterpretation}}get channelCount(){return this._getChannelProperties().channelCount}set channelCount(t){const n=this._getChannelProperties();this._setChannelProperties(Object.assign(n,{channelCount:t}))}get channelCountMode(){return this._getChannelProperties().channelCountMode}set channelCountMode(t){const n=this._getChannelProperties();this._setChannelProperties(Object.assign(n,{channelCountMode:t}))}get channelInterpretation(){return this._getChannelProperties().channelInterpretation}set channelInterpretation(t){const n=this._getChannelProperties();this._setChannelProperties(Object.assign(n,{channelInterpretation:t}))}connect(t,n=0,s=0){return Qe(this,t,n,s),this}toDestination(){return this.connect(this.context.destination),this}toMaster(){return Dc("toMaster() has been renamed toDestination()"),this.toDestination()}disconnect(t,n=0,s=0){return W_(this,t,n,s),this}chain(...t){return or(this,...t),this}fan(...t){return t.forEach(n=>this.connect(n)),this}dispose(){return super.dispose(),Q(this.input)&&(this.input instanceof P?this.input.dispose():Ge(this.input)&&this.input.disconnect()),Q(this.output)&&(this.output instanceof P?this.output.dispose():Ge(this.output)&&this.output.disconnect()),this._internalChannels=[],this}}function or(...e){const t=e.shift();e.reduce((n,s)=>(n instanceof P?n.connect(s):Ge(n)&&Qe(n,s),s),t)}function Qe(e,t,n=0,s=0){for(G(Q(e),"Cannot connect from undefined node"),G(Q(t),"Cannot connect to undefined node"),(t instanceof P||Ge(t))&&G(t.numberOfInputs>0,"Cannot connect to node with no inputs"),G(e.numberOfOutputs>0,"Cannot connect from node with no outputs");t instanceof P||t instanceof nt;)Q(t.input)&&(t=t.input);for(;e instanceof P;)Q(e.output)&&(e=e.output);Nn(t)?e.connect(t,n):e.connect(t,n,s)}function W_(e,t,n=0,s=0){if(Q(t))for(;t instanceof P;)t=t.input;for(;!Ge(e);)Q(e.output)&&(e=e.output);Nn(t)?e.disconnect(t,n):Ge(t)?e.disconnect(t,n,s):e.disconnect()}class X extends P{constructor(){const t=V(X.getDefaults(),arguments,["gain","units"]);super(t),this.name="Gain",this._gainNode=this.context.createGain(),this.input=this._gainNode,this.output=this._gainNode,this.gain=new nt({context:this.context,convert:t.convert,param:this._gainNode.gain,units:t.units,value:t.gain,minValue:t.minValue,maxValue:t.maxValue}),ot(this,"gain")}static getDefaults(){return Object.assign(P.getDefaults(),{convert:!0,gain:1,units:"gain"})}dispose(){return super.dispose(),this._gainNode.disconnect(),this.gain.dispose(),this}}class ds extends P{constructor(t){super(t),this.onended=tt,this._startTime=-1,this._stopTime=-1,this._timeout=-1,this.output=new X({context:this.context,gain:0}),this._gainNode=this.output,this.getStateAtTime=function(n){const s=this.toSeconds(n);return this._startTime!==-1&&s>=this._startTime&&(this._stopTime===-1||s<=this._stopTime)?"started":"stopped"},this._fadeIn=t.fadeIn,this._fadeOut=t.fadeOut,this._curve=t.curve,this.onended=t.onended}static getDefaults(){return Object.assign(P.getDefaults(),{curve:"linear",fadeIn:0,fadeOut:0,onended:tt})}_startGain(t,n=1){G(this._startTime===-1,"Source cannot be started more than once");const s=this.toSeconds(this._fadeIn);return this._startTime=t+s,this._startTime=Math.max(this._startTime,this.context.currentTime),s>0?(this._gainNode.gain.setValueAtTime(0,t),this._curve==="linear"?this._gainNode.gain.linearRampToValueAtTime(n,t+s):this._gainNode.gain.exponentialApproachValueAtTime(n,t,s)):this._gainNode.gain.setValueAtTime(n,t),this}stop(t){return this.log("stop",t),this._stopGain(this.toSeconds(t)),this}_stopGain(t){G(this._startTime!==-1,"'start' must be called before 'stop'"),this.cancelStop();const n=this.toSeconds(this._fadeOut);return this._stopTime=this.toSeconds(t)+n,this._stopTime=Math.max(this._stopTime,this.now()),n>0?this._curve==="linear"?this._gainNode.gain.linearRampTo(0,n,t):this._gainNode.gain.targetRampTo(0,n,t):(this._gainNode.gain.cancelAndHoldAtTime(t),this._gainNode.gain.setValueAtTime(0,t)),this.context.clearTimeout(this._timeout),this._timeout=this.context.setTimeout(()=>{const s=this._curve==="exponential"?n*2:0;this._stopSource(this.now()+s),this._onended()},this._stopTime-this.context.currentTime),this}_onended(){if(this.onended!==tt&&(this.onended(this),this.onended=tt,!this.context.isOffline)){const t=()=>this.dispose();typeof requestIdleCallback<"u"?requestIdleCallback(t):setTimeout(t,10)}}get state(){return this.getStateAtTime(this.now())}cancelStop(){return this.log("cancelStop"),G(this._startTime!==-1,"Source is not started"),this._gainNode.gain.cancelScheduledValues(this._startTime+this.sampleTime),this.context.clearTimeout(this._timeout),this._stopTime=-1,this}dispose(){return super.dispose(),this._gainNode.dispose(),this.onended=tt,this}}class $c extends ds{constructor(){const t=V($c.getDefaults(),arguments,["offset"]);super(t),this.name="ToneConstantSource",this._source=this.context.createConstantSource(),Qe(this._source,this._gainNode),this.offset=new nt({context:this.context,convert:t.convert,param:this._source.offset,units:t.units,value:t.offset,minValue:t.minValue,maxValue:t.maxValue})}static getDefaults(){return Object.assign(ds.getDefaults(),{convert:!0,offset:1,units:"number"})}start(t){const n=this.toSeconds(t);return this.log("start",n),this._startGain(n),this._source.start(n),this}_stopSource(t){this._source.stop(t)}dispose(){return super.dispose(),this.state==="started"&&this.stop(),this._source.disconnect(),this.offset.dispose(),this}}class ct extends P{constructor(){const t=V(ct.getDefaults(),arguments,["value","units"]);super(t),this.name="Signal",this.override=!0,this.output=this._constantSource=new $c({context:this.context,convert:t.convert,offset:t.value,units:t.units,minValue:t.minValue,maxValue:t.maxValue}),this._constantSource.start(0),this.input=this._param=this._constantSource.offset}static getDefaults(){return Object.assign(P.getDefaults(),{convert:!0,units:"number",value:0})}connect(t,n=0,s=0){return Bc(this,t,n,s),this}dispose(){return super.dispose(),this._param.dispose(),this._constantSource.dispose(),this}setValueAtTime(t,n){return this._param.setValueAtTime(t,n),this}getValueAtTime(t){return this._param.getValueAtTime(t)}setRampPoint(t){return this._param.setRampPoint(t),this}linearRampToValueAtTime(t,n){return this._param.linearRampToValueAtTime(t,n),this}exponentialRampToValueAtTime(t,n){return this._param.exponentialRampToValueAtTime(t,n),this}exponentialRampTo(t,n,s){return this._param.exponentialRampTo(t,n,s),this}linearRampTo(t,n,s){return this._param.linearRampTo(t,n,s),this}targetRampTo(t,n,s){return this._param.targetRampTo(t,n,s),this}exponentialApproachValueAtTime(t,n,s){return this._param.exponentialApproachValueAtTime(t,n,s),this}setTargetAtTime(t,n,s){return this._param.setTargetAtTime(t,n,s),this}setValueCurveAtTime(t,n,s,r){return this._param.setValueCurveAtTime(t,n,s,r),this}cancelScheduledValues(t){return this._param.cancelScheduledValues(t),this}cancelAndHoldAtTime(t){return this._param.cancelAndHoldAtTime(t),this}rampTo(t,n,s){return this._param.rampTo(t,n,s),this}get value(){return this._param.value}set value(t){this._param.value=t}get convert(){return this._param.convert}set convert(t){this._param.convert=t}get units(){return this._param.units}get overridden(){return this._param.overridden}set overridden(t){this._param.overridden=t}get maxValue(){return this._param.maxValue}get minValue(){return this._param.minValue}apply(t){return this._param.apply(t),this}}function Bc(e,t,n,s){(t instanceof nt||Nn(t)||t instanceof ct&&t.override)&&(t.cancelScheduledValues(0),t.setValueAtTime(0,0),t instanceof ct&&(t.overridden=!0)),Qe(e,t,n,s)}class Vc extends nt{constructor(){const t=V(Vc.getDefaults(),arguments,["value"]);super(t),this.name="TickParam",this._events=new ee(1/0),this._multiplier=1,this._multiplier=t.multiplier,this._events.cancel(0),this._events.add({ticks:0,time:0,type:"setValueAtTime",value:this._fromType(t.value)}),this.setValueAtTime(t.value,0)}static getDefaults(){return Object.assign(nt.getDefaults(),{multiplier:1,units:"hertz",value:1})}setTargetAtTime(t,n,s){n=this.toSeconds(n),this.setRampPoint(n);const r=this._fromType(t),i=this._events.get(n),o=Math.round(Math.max(1/s,1));for(let a=0;a<=o;a++){const c=s*a+n,l=this._exponentialApproach(i.time,i.value,r,s,c);this.linearRampToValueAtTime(this._toType(l),c)}return this}setValueAtTime(t,n){const s=this.toSeconds(n);super.setValueAtTime(t,n);const r=this._events.get(s),i=this._events.previousEvent(r),o=this._getTicksUntilEvent(i,s);return r.ticks=Math.max(o,0),this}linearRampToValueAtTime(t,n){const s=this.toSeconds(n);super.linearRampToValueAtTime(t,n);const r=this._events.get(s),i=this._events.previousEvent(r),o=this._getTicksUntilEvent(i,s);return r.ticks=Math.max(o,0),this}exponentialRampToValueAtTime(t,n){n=this.toSeconds(n);const s=this._fromType(t),r=this._events.get(n),i=Math.round(Math.max((n-r.time)*10,1)),o=(n-r.time)/i;for(let a=0;a<=i;a++){const c=o*a+r.time,l=this._exponentialInterpolate(r.time,r.value,n,s,c);this.linearRampToValueAtTime(this._toType(l),c)}return this}_getTicksUntilEvent(t,n){if(t===null)t={ticks:0,time:0,type:"setValueAtTime",value:0};else if(te(t.ticks)){const o=this._events.previousEvent(t);t.ticks=this._getTicksUntilEvent(o,t.time)}const s=this._fromType(this.getValueAtTime(t.time));let r=this._fromType(this.getValueAtTime(n));const i=this._events.get(n);return i&&i.time===n&&i.type==="setValueAtTime"&&(r=this._fromType(this.getValueAtTime(n-this.sampleTime))),.5*(n-t.time)*(s+r)+t.ticks}getTicksAtTime(t){const n=this.toSeconds(t),s=this._events.get(n);return Math.max(this._getTicksUntilEvent(s,n),0)}getDurationOfTicks(t,n){const s=this.toSeconds(n),r=this.getTicksAtTime(n);return this.getTimeOfTick(r+t)-s}getTimeOfTick(t){const n=this._events.get(t,"ticks"),s=this._events.getAfter(t,"ticks");if(n&&n.ticks===t)return n.time;if(n&&s&&s.type==="linearRampToValueAtTime"&&n.value!==s.value){const r=this._fromType(this.getValueAtTime(n.time)),o=(this._fromType(this.getValueAtTime(s.time))-r)/(s.time-n.time),a=Math.sqrt(Math.pow(r,2)-2*o*(n.ticks-t)),c=(-r+a)/o,l=(-r-a)/o;return(c>0?c:l)+n.time}else return n?n.value===0?1/0:n.time+(t-n.ticks)/n.value:t/this._initialValue}ticksToTime(t,n){return this.getDurationOfTicks(t,n)}timeToTicks(t,n){const s=this.toSeconds(n),r=this.toSeconds(t),i=this.getTicksAtTime(s);return this.getTicksAtTime(s+r)-i}_fromType(t){return this.units==="bpm"&&this.multiplier?1/(60/t/this.multiplier):super._fromType(t)}_toType(t){return this.units==="bpm"&&this.multiplier?t/this.multiplier*60:super._toType(t)}get multiplier(){return this._multiplier}set multiplier(t){const n=this.value;this._multiplier=t,this.cancelScheduledValues(0),this.setValueAtTime(n,0)}}class qc extends ct{constructor(){const t=V(qc.getDefaults(),arguments,["value"]);super(t),this.name="TickSignal",this.input=this._param=new Vc({context:this.context,convert:t.convert,multiplier:t.multiplier,param:this._constantSource.offset,units:t.units,value:t.value})}static getDefaults(){return Object.assign(ct.getDefaults(),{multiplier:1,units:"hertz",value:1})}ticksToTime(t,n){return this._param.ticksToTime(t,n)}timeToTicks(t,n){return this._param.timeToTicks(t,n)}getTimeOfTick(t){return this._param.getTimeOfTick(t)}getDurationOfTicks(t,n){return this._param.getDurationOfTicks(t,n)}getTicksAtTime(t){return this._param.getTicksAtTime(t)}get multiplier(){return this._param.multiplier}set multiplier(t){this._param.multiplier=t}dispose(){return super.dispose(),this._param.dispose(),this}}class jc extends jt{constructor(){const t=V(jc.getDefaults(),arguments,["frequency"]);super(t),this.name="TickSource",this._state=new Rc,this._tickOffset=new ee,this._ticksAtTime=new ee,this._secondsAtTime=new ee,this.frequency=new qc({context:this.context,units:t.units,value:t.frequency}),ot(this,"frequency"),this._state.setStateAtTime("stopped",0),this.setTicksAtTime(0,0)}static getDefaults(){return Object.assign({frequency:1,units:"hertz"},jt.getDefaults())}get state(){return this.getStateAtTime(this.now())}start(t,n){const s=this.toSeconds(t);return this._state.getValueAtTime(s)!=="started"&&(this._state.setStateAtTime("started",s),Q(n)&&this.setTicksAtTime(n,s),this._ticksAtTime.cancel(s),this._secondsAtTime.cancel(s)),this}stop(t){const n=this.toSeconds(t);if(this._state.getValueAtTime(n)==="stopped"){const s=this._state.get(n);s&&s.time>0&&(this._tickOffset.cancel(s.time),this._state.cancel(s.time))}return this._state.cancel(n),this._state.setStateAtTime("stopped",n),this.setTicksAtTime(0,n),this._ticksAtTime.cancel(n),this._secondsAtTime.cancel(n),this}pause(t){const n=this.toSeconds(t);return this._state.getValueAtTime(n)==="started"&&(this._state.setStateAtTime("paused",n),this._ticksAtTime.cancel(n),this._secondsAtTime.cancel(n)),this}cancel(t){return t=this.toSeconds(t),this._state.cancel(t),this._tickOffset.cancel(t),this._ticksAtTime.cancel(t),this._secondsAtTime.cancel(t),this}getTicksAtTime(t){const n=this.toSeconds(t),s=this._state.getLastState("stopped",n),r=this._ticksAtTime.get(n),i={state:"paused",time:n};this._state.add(i);let o=r||s,a=r?r.ticks:0,c=null;return this._state.forEachBetween(o.time,n+this.sampleTime,l=>{let u=o.time;const h=this._tickOffset.get(l.time);h&&h.time>=o.time&&(a=h.ticks,u=h.time),o.state==="started"&&l.state!=="started"&&(a+=this.frequency.getTicksAtTime(l.time)-this.frequency.getTicksAtTime(u),l.time!==i.time&&(c={state:l.state,time:l.time,ticks:a})),o=l}),this._state.remove(i),c&&this._ticksAtTime.add(c),a}get ticks(){return this.getTicksAtTime(this.now())}set ticks(t){this.setTicksAtTime(t,this.now())}get seconds(){return this.getSecondsAtTime(this.now())}set seconds(t){const n=this.now(),s=this.frequency.timeToTicks(t,n);this.setTicksAtTime(s,n)}getSecondsAtTime(t){t=this.toSeconds(t);const n=this._state.getLastState("stopped",t),s={state:"paused",time:t};this._state.add(s);const r=this._secondsAtTime.get(t);let i=r||n,o=r?r.seconds:0,a=null;return this._state.forEachBetween(i.time,t+this.sampleTime,c=>{let l=i.time;const u=this._tickOffset.get(c.time);u&&u.time>=i.time&&(o=u.seconds,l=u.time),i.state==="started"&&c.state!=="started"&&(o+=c.time-l,c.time!==s.time&&(a={state:c.state,time:c.time,seconds:o})),i=c}),this._state.remove(s),a&&this._secondsAtTime.add(a),o}setTicksAtTime(t,n){return n=this.toSeconds(n),this._tickOffset.cancel(n),this._tickOffset.add({seconds:this.frequency.getDurationOfTicks(t,n),ticks:t,time:n}),this._ticksAtTime.cancel(n),this._secondsAtTime.cancel(n),this}getStateAtTime(t){return t=this.toSeconds(t),this._state.getValueAtTime(t)}getTimeOfTick(t,n=this.now()){const s=this._tickOffset.get(n),r=this._state.get(n),i=Math.max(s.time,r.time),o=this.frequency.getTicksAtTime(i)+t-s.ticks;return this.frequency.getTimeOfTick(o)}forEachTickBetween(t,n,s){let r=this._state.get(t);this._state.forEachBetween(t,n,o=>{r&&r.state==="started"&&o.state!=="started"&&this.forEachTickBetween(Math.max(r.time,t),o.time-this.sampleTime,s),r=o});let i=null;if(r&&r.state==="started"){const o=Math.max(r.time,t),a=this.frequency.getTicksAtTime(o),c=this.frequency.getTicksAtTime(r.time),l=a-c;let u=Math.ceil(l)-l;u=se(u,1)?0:u;let h=this.frequency.getTimeOfTick(a+u);for(;h<n;){try{s(h,Math.round(this.getTicksAtTime(h)))}catch(d){i=d;break}h+=this.frequency.getDurationOfTicks(1,h)}}if(i)throw i;return this}dispose(){return super.dispose(),this._state.dispose(),this._tickOffset.dispose(),this._ticksAtTime.dispose(),this._secondsAtTime.dispose(),this.frequency.dispose(),this}}class eo extends jt{constructor(){const t=V(eo.getDefaults(),arguments,["callback","frequency"]);super(t),this.name="Clock",this.callback=tt,this._lastUpdate=0,this._state=new Rc("stopped"),this._boundLoop=this._loop.bind(this),this.callback=t.callback,this._tickSource=new jc({context:this.context,frequency:t.frequency,units:t.units}),this._lastUpdate=0,this.frequency=this._tickSource.frequency,ot(this,"frequency"),this._state.setStateAtTime("stopped",0),this.context.on("tick",this._boundLoop)}static getDefaults(){return Object.assign(jt.getDefaults(),{callback:tt,frequency:1,units:"hertz"})}get state(){return this._state.getValueAtTime(this.now())}start(t,n){xp(this.context);const s=this.toSeconds(t);return this.log("start",s),this._state.getValueAtTime(s)!=="started"&&(this._state.setStateAtTime("started",s),this._tickSource.start(s,n),s<this._lastUpdate&&this.emit("start",s,n)),this}stop(t){const n=this.toSeconds(t);return this.log("stop",n),this._state.cancel(n),this._state.setStateAtTime("stopped",n),this._tickSource.stop(n),n<this._lastUpdate&&this.emit("stop",n),this}pause(t){const n=this.toSeconds(t);return this._state.getValueAtTime(n)==="started"&&(this._state.setStateAtTime("paused",n),this._tickSource.pause(n),n<this._lastUpdate&&this.emit("pause",n)),this}get ticks(){return Math.ceil(this.getTicksAtTime(this.now()))}set ticks(t){this._tickSource.ticks=t}get seconds(){return this._tickSource.seconds}set seconds(t){this._tickSource.seconds=t}getSecondsAtTime(t){return this._tickSource.getSecondsAtTime(t)}setTicksAtTime(t,n){return this._tickSource.setTicksAtTime(t,n),this}getTimeOfTick(t,n=this.now()){return this._tickSource.getTimeOfTick(t,n)}getTicksAtTime(t){return this._tickSource.getTicksAtTime(t)}nextTickTime(t,n){const s=this.toSeconds(n),r=this.getTicksAtTime(s);return this._tickSource.getTimeOfTick(r+t,s)}_loop(){const t=this._lastUpdate,n=this.now();this._lastUpdate=n,this.log("loop",t,n),t!==n&&(this._state.forEachBetween(t,n,s=>{switch(s.state){case"started":const r=this._tickSource.getTicksAtTime(s.time);this.emit("start",s.time,r);break;case"stopped":s.time!==0&&this.emit("stop",s.time);break;case"paused":this.emit("pause",s.time);break}}),this._tickSource.forEachTickBetween(t,n,(s,r)=>{this.callback(s,r)}))}getStateAtTime(t){const n=this.toSeconds(t);return this._state.getValueAtTime(n)}dispose(){return super.dispose(),this.context.off("tick",this._boundLoop),this._tickSource.dispose(),this._state.dispose(),this}}kr.mixin(eo);class As extends P{constructor(){const t=V(As.getDefaults(),arguments,["volume"]);super(t),this.name="Volume",this.input=this.output=new X({context:this.context,gain:t.volume,units:"decibels"}),this.volume=this.output.gain,ot(this,"volume"),this._unmutedVolume=t.volume,this.mute=t.mute}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,volume:0})}get mute(){return this.volume.value===-1/0}set mute(t){!this.mute&&t?(this._unmutedVolume=this.volume.value,this.volume.value=-1/0):this.mute&&!t&&(this.volume.value=this._unmutedVolume)}dispose(){return super.dispose(),this.input.dispose(),this.volume.dispose(),this}}class Wc extends P{constructor(){const t=V(Wc.getDefaults(),arguments);super(t),this.name="Destination",this.input=new As({context:this.context}),this.output=new X({context:this.context}),this.volume=this.input.volume,or(this.input,this.output,this.context.rawContext.destination),this.mute=t.mute,this._internalChannels=[this.input,this.context.rawContext.destination,this.output]}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,volume:0})}get mute(){return this.input.mute}set mute(t){this.input.mute=t}chain(...t){return this.input.disconnect(),t.unshift(this.input),t.push(this.output),or(...t),this}get maxChannelCount(){return this.context.rawContext.destination.maxChannelCount}dispose(){return super.dispose(),this.volume.dispose(),this}}Zi(e=>{e.destination=new Wc({context:e})});Qi(e=>{e.destination.dispose()});class U_ extends P{constructor(){super(...arguments),this.name="Listener",this.positionX=new nt({context:this.context,param:this.context.rawContext.listener.positionX}),this.positionY=new nt({context:this.context,param:this.context.rawContext.listener.positionY}),this.positionZ=new nt({context:this.context,param:this.context.rawContext.listener.positionZ}),this.forwardX=new nt({context:this.context,param:this.context.rawContext.listener.forwardX}),this.forwardY=new nt({context:this.context,param:this.context.rawContext.listener.forwardY}),this.forwardZ=new nt({context:this.context,param:this.context.rawContext.listener.forwardZ}),this.upX=new nt({context:this.context,param:this.context.rawContext.listener.upX}),this.upY=new nt({context:this.context,param:this.context.rawContext.listener.upY}),this.upZ=new nt({context:this.context,param:this.context.rawContext.listener.upZ})}static getDefaults(){return Object.assign(P.getDefaults(),{positionX:0,positionY:0,positionZ:0,forwardX:0,forwardY:0,forwardZ:-1,upX:0,upY:1,upZ:0})}dispose(){return super.dispose(),this.positionX.dispose(),this.positionY.dispose(),this.positionZ.dispose(),this.forwardX.dispose(),this.forwardY.dispose(),this.forwardZ.dispose(),this.upX.dispose(),this.upY.dispose(),this.upZ.dispose(),this}}Zi(e=>{e.listener=new U_({context:e})});Qi(e=>{e.listener.dispose()});class Uc extends $e{constructor(){super(),this.name="ToneAudioBuffers",this._buffers=new Map,this._loadingCount=0;const t=V(Uc.getDefaults(),arguments,["urls","onload","baseUrl"],"urls");this.baseUrl=t.baseUrl,Object.keys(t.urls).forEach(n=>{this._loadingCount++;const s=t.urls[n];this.add(n,s,this._bufferLoaded.bind(this,t.onload),t.onerror)})}static getDefaults(){return{baseUrl:"",onerror:tt,onload:tt,urls:{}}}has(t){return this._buffers.has(t.toString())}get(t){return G(this.has(t),`ToneAudioBuffers has no buffer named: ${t}`),this._buffers.get(t.toString())}_bufferLoaded(t){this._loadingCount--,this._loadingCount===0&&t&&t()}get loaded(){return Array.from(this._buffers).every(([t,n])=>n.loaded)}add(t,n,s=tt,r=tt){return De(n)?(this.baseUrl&&n.trim().substring(0,11).toLowerCase()==="data:audio/"&&(this.baseUrl=""),this._buffers.set(t.toString(),new at(this.baseUrl+n,s,r))):this._buffers.set(t.toString(),new at(n,s,r)),this}dispose(){return super.dispose(),this._buffers.forEach(t=>t.dispose()),this._buffers.clear(),this}}class es extends Us{constructor(){super(...arguments),this.name="Ticks",this.defaultUnits="i"}_now(){return this.context.transport.ticks}_beatsToUnits(t){return this._getPPQ()*t}_secondsToUnits(t){return Math.floor(t/(60/this._getBpm())*this._getPPQ())}_ticksToUnits(t){return t}toTicks(){return this.valueOf()}toSeconds(){return this.valueOf()/this._getPPQ()*(60/this._getBpm())}}class G_ extends jt{constructor(){super(...arguments),this.name="Draw",this.expiration=.25,this.anticipation=.008,this._events=new ee,this._boundDrawLoop=this._drawLoop.bind(this),this._animationFrame=-1}schedule(t,n){return this._events.add({callback:t,time:this.toSeconds(n)}),this._events.length===1&&(this._animationFrame=requestAnimationFrame(this._boundDrawLoop)),this}cancel(t){return this._events.cancel(this.toSeconds(t)),this}_drawLoop(){const t=this.context.currentTime;this._events.forEachBefore(t+this.anticipation,n=>{t-n.time<=this.expiration&&n.callback(),this._events.remove(n)}),this._events.length>0&&(this._animationFrame=requestAnimationFrame(this._boundDrawLoop))}dispose(){return super.dispose(),this._events.dispose(),cancelAnimationFrame(this._animationFrame),this}}Zi(e=>{e.draw=new G_({context:e})});Qi(e=>{e.draw.dispose()});class H_ extends $e{constructor(){super(...arguments),this.name="IntervalTimeline",this._root=null,this._length=0}add(t){G(Q(t.time),"Events must have a time property"),G(Q(t.duration),"Events must have a duration parameter"),t.time=t.time.valueOf();let n=new Y_(t.time,t.time+t.duration,t);for(this._root===null?this._root=n:this._root.insert(n),this._length++;n!==null;)n.updateHeight(),n.updateMax(),this._rebalance(n),n=n.parent;return this}remove(t){if(this._root!==null){const n=[];this._root.search(t.time,n);for(const s of n)if(s.event===t){this._removeNode(s),this._length--;break}}return this}get length(){return this._length}cancel(t){return this.forEachFrom(t,n=>this.remove(n)),this}_setRoot(t){this._root=t,this._root!==null&&(this._root.parent=null)}_replaceNodeInParent(t,n){t.parent!==null?(t.isLeftChild()?t.parent.left=n:t.parent.right=n,this._rebalance(t.parent)):this._setRoot(n)}_removeNode(t){if(t.left===null&&t.right===null)this._replaceNodeInParent(t,null);else if(t.right===null)this._replaceNodeInParent(t,t.left);else if(t.left===null)this._replaceNodeInParent(t,t.right);else{const n=t.getBalance();let s,r=null;if(n>0)if(t.left.right===null)s=t.left,s.right=t.right,r=s;else{for(s=t.left.right;s.right!==null;)s=s.right;s.parent&&(s.parent.right=s.left,r=s.parent,s.left=t.left,s.right=t.right)}else if(t.right.left===null)s=t.right,s.left=t.left,r=s;else{for(s=t.right.left;s.left!==null;)s=s.left;s.parent&&(s.parent.left=s.right,r=s.parent,s.left=t.left,s.right=t.right)}t.parent!==null?t.isLeftChild()?t.parent.left=s:t.parent.right=s:this._setRoot(s),r&&this._rebalance(r)}t.dispose()}_rotateLeft(t){const n=t.parent,s=t.isLeftChild(),r=t.right;r&&(t.right=r.left,r.left=t),n!==null?s?n.left=r:n.right=r:this._setRoot(r)}_rotateRight(t){const n=t.parent,s=t.isLeftChild(),r=t.left;r&&(t.left=r.right,r.right=t),n!==null?s?n.left=r:n.right=r:this._setRoot(r)}_rebalance(t){const n=t.getBalance();n>1&&t.left?t.left.getBalance()<0?this._rotateLeft(t.left):this._rotateRight(t):n<-1&&t.right&&(t.right.getBalance()>0?this._rotateRight(t.right):this._rotateLeft(t))}get(t){if(this._root!==null){const n=[];if(this._root.search(t,n),n.length>0){let s=n[0];for(let r=1;r<n.length;r++)n[r].low>s.low&&(s=n[r]);return s.event}}return null}forEach(t){if(this._root!==null){const n=[];this._root.traverse(s=>n.push(s)),n.forEach(s=>{s.event&&t(s.event)})}return this}forEachAtTime(t,n){if(this._root!==null){const s=[];this._root.search(t,s),s.forEach(r=>{r.event&&n(r.event)})}return this}forEachFrom(t,n){if(this._root!==null){const s=[];this._root.searchAfter(t,s),s.forEach(r=>{r.event&&n(r.event)})}return this}dispose(){return super.dispose(),this._root!==null&&this._root.traverse(t=>t.dispose()),this._root=null,this}}class Y_{constructor(t,n,s){this._left=null,this._right=null,this.parent=null,this.height=0,this.event=s,this.low=t,this.high=n,this.max=this.high}insert(t){t.low<=this.low?this.left===null?this.left=t:this.left.insert(t):this.right===null?this.right=t:this.right.insert(t)}search(t,n){t>this.max||(this.left!==null&&this.left.search(t,n),this.low<=t&&this.high>t&&n.push(this),!(this.low>t)&&this.right!==null&&this.right.search(t,n))}searchAfter(t,n){this.low>=t&&(n.push(this),this.left!==null&&this.left.searchAfter(t,n)),this.right!==null&&this.right.searchAfter(t,n)}traverse(t){t(this),this.left!==null&&this.left.traverse(t),this.right!==null&&this.right.traverse(t)}updateHeight(){this.left!==null&&this.right!==null?this.height=Math.max(this.left.height,this.right.height)+1:this.right!==null?this.height=this.right.height+1:this.left!==null?this.height=this.left.height+1:this.height=0}updateMax(){this.max=this.high,this.left!==null&&(this.max=Math.max(this.max,this.left.max)),this.right!==null&&(this.max=Math.max(this.max,this.right.max))}getBalance(){let t=0;return this.left!==null&&this.right!==null?t=this.left.height-this.right.height:this.left!==null?t=this.left.height+1:this.right!==null&&(t=-(this.right.height+1)),t}isLeftChild(){return this.parent!==null&&this.parent.left===this}get left(){return this._left}set left(t){this._left=t,t!==null&&(t.parent=this),this.updateHeight(),this.updateMax()}get right(){return this._right}set right(t){this._right=t,t!==null&&(t.parent=this),this.updateHeight(),this.updateMax()}dispose(){this.parent=null,this._left=null,this._right=null,this.event=null}}class X_ extends $e{constructor(t){super(),this.name="TimelineValue",this._timeline=new ee({memory:10}),this._initialValue=t}set(t,n){return this._timeline.add({value:t,time:n}),this}get(t){const n=this._timeline.get(t);return n?n.value:this._initialValue}}class Dn extends P{constructor(){super(V(Dn.getDefaults(),arguments,["context"]))}connect(t,n=0,s=0){return Bc(this,t,n,s),this}}class Ts extends Dn{constructor(){const t=V(Ts.getDefaults(),arguments,["mapping","length"]);super(t),this.name="WaveShaper",this._shaper=this.context.createWaveShaper(),this.input=this._shaper,this.output=this._shaper,ae(t.mapping)||t.mapping instanceof Float32Array?this.curve=Float32Array.from(t.mapping):b_(t.mapping)&&this.setMap(t.mapping,t.length)}static getDefaults(){return Object.assign(ct.getDefaults(),{length:1024})}setMap(t,n=1024){const s=new Float32Array(n);for(let r=0,i=n;r<i;r++){const o=r/(i-1)*2-1;s[r]=t(o,r)}return this.curve=s,this}get curve(){return this._shaper.curve}set curve(t){this._shaper.curve=t}get oversample(){return this._shaper.oversample}set oversample(t){const n=["none","2x","4x"].some(s=>s.includes(t));G(n,"oversampling must be either 'none', '2x', or '4x'"),this._shaper.oversample=t}dispose(){return super.dispose(),this._shaper.disconnect(),this}}class Gc extends Dn{constructor(){const t=V(Gc.getDefaults(),arguments,["value"]);super(t),this.name="Pow",this._exponentScaler=this.input=this.output=new Ts({context:this.context,mapping:this._expFunc(t.value),length:8192}),this._exponent=t.value}static getDefaults(){return Object.assign(Dn.getDefaults(),{value:1})}_expFunc(t){return n=>Math.pow(Math.abs(n),t)}get value(){return this._exponent}set value(t){this._exponent=t,this._exponentScaler.setMap(this._expFunc(this._exponent))}dispose(){return super.dispose(),this._exponentScaler.dispose(),this}}class Je{constructor(t,n){this.id=Je._eventId++,this._remainderTime=0;const s=Object.assign(Je.getDefaults(),n);this.transport=t,this.callback=s.callback,this._once=s.once,this.time=Math.floor(s.time),this._remainderTime=s.time-this.time}static getDefaults(){return{callback:tt,once:!1,time:0}}get floatTime(){return this.time+this._remainderTime}invoke(t){if(this.callback){const n=this.transport.bpm.getDurationOfTicks(1,t);this.callback(t+this._remainderTime*n),this._once&&this.transport.clear(this.id)}}dispose(){return this.callback=void 0,this}}Je._eventId=0;class Hc extends Je{constructor(t,n){super(t,n),this._currentId=-1,this._nextId=-1,this._nextTick=this.time,this._boundRestart=this._restart.bind(this);const s=Object.assign(Hc.getDefaults(),n);this.duration=s.duration,this._interval=s.interval,this._nextTick=s.time,this.transport.on("start",this._boundRestart),this.transport.on("loopStart",this._boundRestart),this.transport.on("ticks",this._boundRestart),this.context=this.transport.context,this._restart()}static getDefaults(){return Object.assign({},Je.getDefaults(),{duration:1/0,interval:1,once:!1})}invoke(t){this._createEvents(t),super.invoke(t)}_createEvent(){return ki(this._nextTick,this.floatTime+this.duration)?this.transport.scheduleOnce(this.invoke.bind(this),new es(this.context,this._nextTick).toSeconds()):-1}_createEvents(t){ki(this._nextTick+this._interval,this.floatTime+this.duration)&&(this._nextTick+=this._interval,this._currentId=this._nextId,this._nextId=this.transport.scheduleOnce(this.invoke.bind(this),new es(this.context,this._nextTick).toSeconds()))}_restart(t){this.transport.clear(this._currentId),this.transport.clear(this._nextId),this._nextTick=this.floatTime;const n=this.transport.getTicksAtTime(t);hs(n,this.time)&&(this._nextTick=this.floatTime+Math.ceil((n-this.floatTime)/this._interval)*this._interval),this._currentId=this._createEvent(),this._nextTick+=this._interval,this._nextId=this._createEvent()}dispose(){return super.dispose(),this.transport.clear(this._currentId),this.transport.clear(this._nextId),this.transport.off("start",this._boundRestart),this.transport.off("loopStart",this._boundRestart),this.transport.off("ticks",this._boundRestart),this}}class no extends jt{constructor(){const t=V(no.getDefaults(),arguments);super(t),this.name="Transport",this._loop=new X_(!1),this._loopStart=0,this._loopEnd=0,this._scheduledEvents={},this._timeline=new ee,this._repeatedEvents=new H_,this._syncedSignals=[],this._swingAmount=0,this._ppq=t.ppq,this._clock=new eo({callback:this._processTick.bind(this),context:this.context,frequency:0,units:"bpm"}),this._bindClockEvents(),this.bpm=this._clock.frequency,this._clock.frequency.multiplier=t.ppq,this.bpm.setValueAtTime(t.bpm,0),ot(this,"bpm"),this._timeSignature=t.timeSignature,this._swingTicks=t.ppq/2}static getDefaults(){return Object.assign(jt.getDefaults(),{bpm:120,loopEnd:"4m",loopStart:0,ppq:192,swing:0,swingSubdivision:"8n",timeSignature:4})}_processTick(t,n){if(this._loop.get(t)&&n>=this._loopEnd&&(this.emit("loopEnd",t),this._clock.setTicksAtTime(this._loopStart,t),n=this._loopStart,this.emit("loopStart",t,this._clock.getSecondsAtTime(t)),this.emit("loop",t)),this._swingAmount>0&&n%this._ppq!==0&&n%(this._swingTicks*2)!==0){const s=n%(this._swingTicks*2)/(this._swingTicks*2),r=Math.sin(s*Math.PI)*this._swingAmount;t+=new es(this.context,this._swingTicks*2/3).toSeconds()*r}ku(!0),this._timeline.forEachAtTime(n,s=>s.invoke(t)),ku(!1)}schedule(t,n){const s=new Je(this,{callback:t,time:new Us(this.context,n).toTicks()});return this._addEvent(s,this._timeline)}scheduleRepeat(t,n,s,r=1/0){const i=new Hc(this,{callback:t,duration:new ie(this.context,r).toTicks(),interval:new ie(this.context,n).toTicks(),time:new Us(this.context,s).toTicks()});return this._addEvent(i,this._repeatedEvents)}scheduleOnce(t,n){const s=new Je(this,{callback:t,once:!0,time:new Us(this.context,n).toTicks()});return this._addEvent(s,this._timeline)}clear(t){if(this._scheduledEvents.hasOwnProperty(t)){const n=this._scheduledEvents[t.toString()];n.timeline.remove(n.event),n.event.dispose(),delete this._scheduledEvents[t.toString()]}return this}_addEvent(t,n){return this._scheduledEvents[t.id.toString()]={event:t,timeline:n},n.add(t),t.id}cancel(t=0){const n=this.toTicks(t);return this._timeline.forEachFrom(n,s=>this.clear(s.id)),this._repeatedEvents.forEachFrom(n,s=>this.clear(s.id)),this}_bindClockEvents(){this._clock.on("start",(t,n)=>{n=new es(this.context,n).toSeconds(),this.emit("start",t,n)}),this._clock.on("stop",t=>{this.emit("stop",t)}),this._clock.on("pause",t=>{this.emit("pause",t)})}get state(){return this._clock.getStateAtTime(this.now())}start(t,n){this.context.resume();let s;return Q(n)&&(s=this.toTicks(n)),this._clock.start(t,s),this}stop(t){return this._clock.stop(t),this}pause(t){return this._clock.pause(t),this}toggle(t){return t=this.toSeconds(t),this._clock.getStateAtTime(t)!=="started"?this.start(t):this.stop(t),this}get timeSignature(){return this._timeSignature}set timeSignature(t){ae(t)&&(t=t[0]/t[1]*4),this._timeSignature=t}get loopStart(){return new ie(this.context,this._loopStart,"i").toSeconds()}set loopStart(t){this._loopStart=this.toTicks(t)}get loopEnd(){return new ie(this.context,this._loopEnd,"i").toSeconds()}set loopEnd(t){this._loopEnd=this.toTicks(t)}get loop(){return this._loop.get(this.now())}set loop(t){this._loop.set(t,this.now())}setLoopPoints(t,n){return this.loopStart=t,this.loopEnd=n,this}get swing(){return this._swingAmount}set swing(t){this._swingAmount=t}get swingSubdivision(){return new es(this.context,this._swingTicks).toNotation()}set swingSubdivision(t){this._swingTicks=this.toTicks(t)}get position(){const t=this.now(),n=this._clock.getTicksAtTime(t);return new es(this.context,n).toBarsBeatsSixteenths()}set position(t){const n=this.toTicks(t);this.ticks=n}get seconds(){return this._clock.seconds}set seconds(t){const n=this.now(),s=this._clock.frequency.timeToTicks(t,n);this.ticks=s}get progress(){if(this.loop){const t=this.now();return(this._clock.getTicksAtTime(t)-this._loopStart)/(this._loopEnd-this._loopStart)}else return 0}get ticks(){return this._clock.ticks}set ticks(t){if(this._clock.ticks!==t){const n=this.now();if(this.state==="started"){const s=this._clock.getTicksAtTime(n),r=this._clock.frequency.getDurationOfTicks(Math.ceil(s)-s,n),i=n+r;this.emit("stop",i),this._clock.setTicksAtTime(t,i),this.emit("start",i,this._clock.getSecondsAtTime(i))}else this.emit("ticks",n),this._clock.setTicksAtTime(t,n)}}getTicksAtTime(t){return this._clock.getTicksAtTime(t)}getSecondsAtTime(t){return this._clock.getSecondsAtTime(t)}get PPQ(){return this._clock.frequency.multiplier}set PPQ(t){this._clock.frequency.multiplier=t}nextSubdivision(t){if(t=this.toTicks(t),this.state!=="started")return 0;{const n=this.now(),s=this.getTicksAtTime(n),r=t-s%t;return this._clock.nextTickTime(r,n)}}syncSignal(t,n){const s=this.now();let r=this.bpm,i=1/(60/r.getValueAtTime(s)/this.PPQ),o=[];if(t.units==="time"){const c=.015625/i,l=new X(c),u=new Gc(-1),h=new X(c);r.chain(l,u,h),r=h,i=1/i,o=[l,u,h]}n||(t.getValueAtTime(s)!==0?n=t.getValueAtTime(s)/i:n=0);const a=new X(n);return r.connect(a),a.connect(t._param),o.push(a),this._syncedSignals.push({initial:t.value,nodes:o,signal:t}),t.value=0,this}unsyncSignal(t){for(let n=this._syncedSignals.length-1;n>=0;n--){const s=this._syncedSignals[n];s.signal===t&&(s.nodes.forEach(r=>r.dispose()),s.signal.value=s.initial,this._syncedSignals.splice(n,1))}return this}dispose(){return super.dispose(),this._clock.dispose(),Mr(this,"bpm"),this._timeline.dispose(),this._repeatedEvents.dispose(),this}}kr.mixin(no);Zi(e=>{e.transport=new no({context:e})});Qi(e=>{e.transport.dispose()});class Rt extends P{constructor(t){super(t),this.input=void 0,this._state=new Rc("stopped"),this._synced=!1,this._scheduled=[],this._syncedStart=tt,this._syncedStop=tt,this._state.memory=100,this._state.increasing=!0,this._volume=this.output=new As({context:this.context,mute:t.mute,volume:t.volume}),this.volume=this._volume.volume,ot(this,"volume"),this.onstop=t.onstop}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,onstop:tt,volume:0})}get state(){return this._synced?this.context.transport.state==="started"?this._state.getValueAtTime(this.context.transport.seconds):"stopped":this._state.getValueAtTime(this.now())}get mute(){return this._volume.mute}set mute(t){this._volume.mute=t}_clampToCurrentTime(t){return this._synced?t:Math.max(t,this.context.currentTime)}start(t,n,s){let r=te(t)&&this._synced?this.context.transport.seconds:this.toSeconds(t);if(r=this._clampToCurrentTime(r),!this._synced&&this._state.getValueAtTime(r)==="started")G(hs(r,this._state.get(r).time),"Start time must be strictly greater than previous start time"),this._state.cancel(r),this._state.setStateAtTime("started",r),this.log("restart",r),this.restart(r,n,s);else if(this.log("start",r),this._state.setStateAtTime("started",r),this._synced){const i=this._state.get(r);i&&(i.offset=this.toSeconds(os(n,0)),i.duration=s?this.toSeconds(s):void 0);const o=this.context.transport.schedule(a=>{this._start(a,n,s)},r);this._scheduled.push(o),this.context.transport.state==="started"&&this.context.transport.getSecondsAtTime(this.immediate())>r&&this._syncedStart(this.now(),this.context.transport.seconds)}else xp(this.context),this._start(r,n,s);return this}stop(t){let n=te(t)&&this._synced?this.context.transport.seconds:this.toSeconds(t);if(n=this._clampToCurrentTime(n),this._state.getValueAtTime(n)==="started"||Q(this._state.getNextState("started",n))){if(this.log("stop",n),!this._synced)this._stop(n);else{const s=this.context.transport.schedule(this._stop.bind(this),n);this._scheduled.push(s)}this._state.cancel(n),this._state.setStateAtTime("stopped",n)}return this}restart(t,n,s){return t=this.toSeconds(t),this._state.getValueAtTime(t)==="started"&&(this._state.cancel(t),this._restart(t,n,s)),this}sync(){return this._synced||(this._synced=!0,this._syncedStart=(t,n)=>{if(hs(n,0)){const s=this._state.get(n);if(s&&s.state==="started"&&s.time!==n){const r=n-this.toSeconds(s.time);let i;s.duration&&(i=this.toSeconds(s.duration)-r),this._start(t,this.toSeconds(s.offset)+r,i)}}},this._syncedStop=t=>{const n=this.context.transport.getSecondsAtTime(Math.max(t-this.sampleTime,0));this._state.getValueAtTime(n)==="started"&&this._stop(t)},this.context.transport.on("start",this._syncedStart),this.context.transport.on("loopStart",this._syncedStart),this.context.transport.on("stop",this._syncedStop),this.context.transport.on("pause",this._syncedStop),this.context.transport.on("loopEnd",this._syncedStop)),this}unsync(){return this._synced&&(this.context.transport.off("stop",this._syncedStop),this.context.transport.off("pause",this._syncedStop),this.context.transport.off("loopEnd",this._syncedStop),this.context.transport.off("start",this._syncedStart),this.context.transport.off("loopStart",this._syncedStart)),this._synced=!1,this._scheduled.forEach(t=>this.context.transport.clear(t)),this._scheduled=[],this._state.cancel(0),this._stop(0),this}dispose(){return super.dispose(),this.onstop=tt,this.unsync(),this._volume.dispose(),this._state.dispose(),this}}class Ir extends ds{constructor(){const t=V(Ir.getDefaults(),arguments,["url","onload"]);super(t),this.name="ToneBufferSource",this._source=this.context.createBufferSource(),this._internalChannels=[this._source],this._sourceStarted=!1,this._sourceStopped=!1,Qe(this._source,this._gainNode),this._source.onended=()=>this._stopSource(),this.playbackRate=new nt({context:this.context,param:this._source.playbackRate,units:"positive",value:t.playbackRate}),this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this._buffer=new at(t.url,t.onload,t.onerror),this._internalChannels.push(this._source)}static getDefaults(){return Object.assign(ds.getDefaults(),{url:new at,loop:!1,loopEnd:0,loopStart:0,onload:tt,onerror:tt,playbackRate:1})}get fadeIn(){return this._fadeIn}set fadeIn(t){this._fadeIn=t}get fadeOut(){return this._fadeOut}set fadeOut(t){this._fadeOut=t}get curve(){return this._curve}set curve(t){this._curve=t}start(t,n,s,r=1){G(this.buffer.loaded,"buffer is either not set or not loaded");const i=this.toSeconds(t);this._startGain(i,r),this.loop?n=os(n,this.loopStart):n=os(n,0);let o=Math.max(this.toSeconds(n),0);if(this.loop){const a=this.toSeconds(this.loopEnd)||this.buffer.duration,c=this.toSeconds(this.loopStart),l=a-c;Ma(o,a)&&(o=(o-c)%l+c),se(o,this.buffer.duration)&&(o=0)}if(this._source.buffer=this.buffer.get(),this._source.loopEnd=this.toSeconds(this.loopEnd)||this.buffer.duration,ki(o,this.buffer.duration)&&(this._sourceStarted=!0,this._source.start(i,o)),Q(s)){let a=this.toSeconds(s);a=Math.max(a,0),this.stop(i+a)}return this}_stopSource(t){!this._sourceStopped&&this._sourceStarted&&(this._sourceStopped=!0,this._source.stop(this.toSeconds(t)),this._onended())}get loopStart(){return this._source.loopStart}set loopStart(t){this._source.loopStart=this.toSeconds(t)}get loopEnd(){return this._source.loopEnd}set loopEnd(t){this._source.loopEnd=this.toSeconds(t)}get buffer(){return this._buffer}set buffer(t){this._buffer.set(t)}get loop(){return this._source.loop}set loop(t){this._source.loop=t,this._sourceStarted&&this.cancelStop()}dispose(){return super.dispose(),this._source.onended=null,this._source.disconnect(),this._buffer.dispose(),this.playbackRate.dispose(),this}}class ar extends Rt{constructor(){const t=V(ar.getDefaults(),arguments,["type"]);super(t),this.name="Noise",this._source=null,this._playbackRate=t.playbackRate,this.type=t.type,this._fadeIn=t.fadeIn,this._fadeOut=t.fadeOut}static getDefaults(){return Object.assign(Rt.getDefaults(),{fadeIn:0,fadeOut:0,playbackRate:1,type:"white"})}get type(){return this._type}set type(t){if(G(t in Mu,"Noise: invalid type: "+t),this._type!==t&&(this._type=t,this.state==="started")){const n=this.now();this._stop(n),this._start(n)}}get playbackRate(){return this._playbackRate}set playbackRate(t){this._playbackRate=t,this._source&&(this._source.playbackRate.value=t)}_start(t){const n=Mu[this._type];this._source=new Ir({url:n,context:this.context,fadeIn:this._fadeIn,fadeOut:this._fadeOut,loop:!0,onended:()=>this.onstop(this),playbackRate:this._playbackRate}).connect(this.output),this._source.start(this.toSeconds(t),Math.random()*(n.duration-.001))}_stop(t){this._source&&(this._source.stop(this.toSeconds(t)),this._source=null)}get fadeIn(){return this._fadeIn}set fadeIn(t){this._fadeIn=t,this._source&&(this._source.fadeIn=this._fadeIn)}get fadeOut(){return this._fadeOut}set fadeOut(t){this._fadeOut=t,this._source&&(this._source.fadeOut=this._fadeOut)}_restart(t){this._stop(t),this._start(t)}dispose(){return super.dispose(),this._source&&this._source.disconnect(),this}}const Xn=44100*5,Eo=2,Ae={brown:null,pink:null,white:null},Mu={get brown(){if(!Ae.brown){const e=[];for(let t=0;t<Eo;t++){const n=new Float32Array(Xn);e[t]=n;let s=0;for(let r=0;r<Xn;r++){const i=Math.random()*2-1;n[r]=(s+.02*i)/1.02,s=n[r],n[r]*=3.5}}Ae.brown=new at().fromArray(e)}return Ae.brown},get pink(){if(!Ae.pink){const e=[];for(let t=0;t<Eo;t++){const n=new Float32Array(Xn);e[t]=n;let s,r,i,o,a,c,l;s=r=i=o=a=c=l=0;for(let u=0;u<Xn;u++){const h=Math.random()*2-1;s=.99886*s+h*.0555179,r=.99332*r+h*.0750759,i=.969*i+h*.153852,o=.8665*o+h*.3104856,a=.55*a+h*.5329522,c=-.7616*c-h*.016898,n[u]=s+r+i+o+a+c+l+h*.5362,n[u]*=.11,l=h*.115926}}Ae.pink=new at().fromArray(e)}return Ae.pink},get white(){if(!Ae.white){const e=[];for(let t=0;t<Eo;t++){const n=new Float32Array(Xn);e[t]=n;for(let s=0;s<Xn;s++)n[s]=Math.random()*2-1}Ae.white=new at().fromArray(e)}return Ae.white}};function jn(e,t){return bt(this,void 0,void 0,function*(){const n=t/e.context.sampleRate,s=new Ji(1,n,e.context.sampleRate);return new e.constructor(Object.assign(e.get(),{frequency:2/n,detune:0,context:s})).toDestination().start(0),(yield s.render()).getChannelData(0)})}class Yc extends ds{constructor(){const t=V(Yc.getDefaults(),arguments,["frequency","type"]);super(t),this.name="ToneOscillatorNode",this._oscillator=this.context.createOscillator(),this._internalChannels=[this._oscillator],Qe(this._oscillator,this._gainNode),this.type=t.type,this.frequency=new nt({context:this.context,param:this._oscillator.frequency,units:"frequency",value:t.frequency}),this.detune=new nt({context:this.context,param:this._oscillator.detune,units:"cents",value:t.detune}),ot(this,["frequency","detune"])}static getDefaults(){return Object.assign(ds.getDefaults(),{detune:0,frequency:440,type:"sine"})}start(t){const n=this.toSeconds(t);return this.log("start",n),this._startGain(n),this._oscillator.start(n),this}_stopSource(t){this._oscillator.stop(t)}setPeriodicWave(t){return this._oscillator.setPeriodicWave(t),this}get type(){return this._oscillator.type}set type(t){this._oscillator.type=t}dispose(){return super.dispose(),this.state==="started"&&this.stop(),this._oscillator.disconnect(),this.frequency.dispose(),this.detune.dispose(),this}}class _t extends Rt{constructor(){const t=V(_t.getDefaults(),arguments,["frequency","type"]);super(t),this.name="Oscillator",this._oscillator=null,this.frequency=new ct({context:this.context,units:"frequency",value:t.frequency}),ot(this,"frequency"),this.detune=new ct({context:this.context,units:"cents",value:t.detune}),ot(this,"detune"),this._partials=t.partials,this._partialCount=t.partialCount,this._type=t.type,t.partialCount&&t.type!=="custom"&&(this._type=this.baseType+t.partialCount.toString()),this.phase=t.phase}static getDefaults(){return Object.assign(Rt.getDefaults(),{detune:0,frequency:440,partialCount:0,partials:[],phase:0,type:"sine"})}_start(t){const n=this.toSeconds(t),s=new Yc({context:this.context,onended:()=>this.onstop(this)});this._oscillator=s,this._wave?this._oscillator.setPeriodicWave(this._wave):this._oscillator.type=this._type,this._oscillator.connect(this.output),this.frequency.connect(this._oscillator.frequency),this.detune.connect(this._oscillator.detune),this._oscillator.start(n)}_stop(t){const n=this.toSeconds(t);this._oscillator&&this._oscillator.stop(n)}_restart(t){const n=this.toSeconds(t);return this.log("restart",n),this._oscillator&&this._oscillator.cancelStop(),this._state.cancel(n),this}syncFrequency(){return this.context.transport.syncSignal(this.frequency),this}unsyncFrequency(){return this.context.transport.unsyncSignal(this.frequency),this}_getCachedPeriodicWave(){if(this._type==="custom")return _t._periodicWaveCache.find(n=>n.phase===this._phase&&M_(n.partials,this._partials));{const t=_t._periodicWaveCache.find(n=>n.type===this._type&&n.phase===this._phase);return this._partialCount=t?t.partialCount:this._partialCount,t}}get type(){return this._type}set type(t){this._type=t;const n=["sine","square","sawtooth","triangle"].indexOf(t)!==-1;if(this._phase===0&&n)this._wave=void 0,this._partialCount=0,this._oscillator!==null&&(this._oscillator.type=t);else{const s=this._getCachedPeriodicWave();if(Q(s)){const{partials:r,wave:i}=s;this._wave=i,this._partials=r,this._oscillator!==null&&this._oscillator.setPeriodicWave(this._wave)}else{const[r,i]=this._getRealImaginary(t,this._phase),o=this.context.createPeriodicWave(r,i);this._wave=o,this._oscillator!==null&&this._oscillator.setPeriodicWave(this._wave),_t._periodicWaveCache.push({imag:i,partialCount:this._partialCount,partials:this._partials,phase:this._phase,real:r,type:this._type,wave:this._wave}),_t._periodicWaveCache.length>100&&_t._periodicWaveCache.shift()}}}get baseType(){return this._type.replace(this.partialCount.toString(),"")}set baseType(t){this.partialCount&&this._type!=="custom"&&t!=="custom"?this.type=t+this.partialCount:this.type=t}get partialCount(){return this._partialCount}set partialCount(t){Zt(t,0);let n=this._type;const s=/^(sine|triangle|square|sawtooth)(\d+)$/.exec(this._type);if(s&&(n=s[1]),this._type!=="custom")t===0?this.type=n:this.type=n+t.toString();else{const r=new Float32Array(t);this._partials.forEach((i,o)=>r[o]=i),this._partials=Array.from(r),this.type=this._type}}_getRealImaginary(t,n){let r=2048;const i=new Float32Array(r),o=new Float32Array(r);let a=1;if(t==="custom"){if(a=this._partials.length+1,this._partialCount=this._partials.length,r=a,this._partials.length===0)return[i,o]}else{const c=/^(sine|triangle|square|sawtooth)(\d+)$/.exec(t);c?(a=parseInt(c[2],10)+1,this._partialCount=parseInt(c[2],10),t=c[1],a=Math.max(a,2),r=a):this._partialCount=0,this._partials=[]}for(let c=1;c<r;++c){const l=2/(c*Math.PI);let u;switch(t){case"sine":u=c<=a?1:0,this._partials[c-1]=u;break;case"square":u=c&1?2*l:0,this._partials[c-1]=u;break;case"sawtooth":u=l*(c&1?1:-1),this._partials[c-1]=u;break;case"triangle":c&1?u=2*(l*l)*(c-1>>1&1?-1:1):u=0,this._partials[c-1]=u;break;case"custom":u=this._partials[c-1];break;default:throw new TypeError("Oscillator: invalid type: "+t)}u!==0?(i[c]=-u*Math.sin(n*c),o[c]=u*Math.cos(n*c)):(i[c]=0,o[c]=0)}return[i,o]}_inverseFFT(t,n,s){let r=0;const i=t.length;for(let o=0;o<i;o++)r+=t[o]*Math.cos(o*s)+n[o]*Math.sin(o*s);return r}getInitialValue(){const[t,n]=this._getRealImaginary(this._type,0);let s=0;const r=Math.PI*2,i=32;for(let o=0;o<i;o++)s=Math.max(this._inverseFFT(t,n,o/i*r),s);return F_(-this._inverseFFT(t,n,this._phase)/s,-1,1)}get partials(){return this._partials.slice(0,this.partialCount)}set partials(t){this._partials=t,this._partialCount=this._partials.length,t.length&&(this.type="custom")}get phase(){return this._phase*(180/Math.PI)}set phase(t){this._phase=t*Math.PI/180,this.type=this._type}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this._oscillator!==null&&this._oscillator.dispose(),this._wave=void 0,this.frequency.dispose(),this.detune.dispose(),this}}_t._periodicWaveCache=[];class K_ extends Dn{constructor(){super(...arguments),this.name="AudioToGain",this._norm=new Ts({context:this.context,mapping:t=>(t+1)/2}),this.input=this._norm,this.output=this._norm}dispose(){return super.dispose(),this._norm.dispose(),this}}class fs extends ct{constructor(){const t=V(fs.getDefaults(),arguments,["value"]);super(t),this.name="Multiply",this.override=!1,this._mult=this.input=this.output=new X({context:this.context,minValue:t.minValue,maxValue:t.maxValue}),this.factor=this._param=this._mult.gain,this.factor.setValueAtTime(t.value,0)}static getDefaults(){return Object.assign(ct.getDefaults(),{value:0})}dispose(){return super.dispose(),this._mult.dispose(),this}}class so extends Rt{constructor(){const t=V(so.getDefaults(),arguments,["frequency","type","modulationType"]);super(t),this.name="AMOscillator",this._modulationScale=new K_({context:this.context}),this._modulationNode=new X({context:this.context}),this._carrier=new _t({context:this.context,detune:t.detune,frequency:t.frequency,onstop:()=>this.onstop(this),phase:t.phase,type:t.type}),this.frequency=this._carrier.frequency,this.detune=this._carrier.detune,this._modulator=new _t({context:this.context,phase:t.phase,type:t.modulationType}),this.harmonicity=new fs({context:this.context,units:"positive",value:t.harmonicity}),this.frequency.chain(this.harmonicity,this._modulator.frequency),this._modulator.chain(this._modulationScale,this._modulationNode.gain),this._carrier.chain(this._modulationNode,this.output),ot(this,["frequency","detune","harmonicity"])}static getDefaults(){return Object.assign(_t.getDefaults(),{harmonicity:1,modulationType:"square"})}_start(t){this._modulator.start(t),this._carrier.start(t)}_stop(t){this._modulator.stop(t),this._carrier.stop(t)}_restart(t){this._modulator.restart(t),this._carrier.restart(t)}get type(){return this._carrier.type}set type(t){this._carrier.type=t}get baseType(){return this._carrier.baseType}set baseType(t){this._carrier.baseType=t}get partialCount(){return this._carrier.partialCount}set partialCount(t){this._carrier.partialCount=t}get modulationType(){return this._modulator.type}set modulationType(t){this._modulator.type=t}get phase(){return this._carrier.phase}set phase(t){this._carrier.phase=t,this._modulator.phase=t}get partials(){return this._carrier.partials}set partials(t){this._carrier.partials=t}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this.frequency.dispose(),this.detune.dispose(),this.harmonicity.dispose(),this._carrier.dispose(),this._modulator.dispose(),this._modulationNode.dispose(),this._modulationScale.dispose(),this}}class ro extends Rt{constructor(){const t=V(ro.getDefaults(),arguments,["frequency","type","modulationType"]);super(t),this.name="FMOscillator",this._modulationNode=new X({context:this.context,gain:0}),this._carrier=new _t({context:this.context,detune:t.detune,frequency:0,onstop:()=>this.onstop(this),phase:t.phase,type:t.type}),this.detune=this._carrier.detune,this.frequency=new ct({context:this.context,units:"frequency",value:t.frequency}),this._modulator=new _t({context:this.context,phase:t.phase,type:t.modulationType}),this.harmonicity=new fs({context:this.context,units:"positive",value:t.harmonicity}),this.modulationIndex=new fs({context:this.context,units:"positive",value:t.modulationIndex}),this.frequency.connect(this._carrier.frequency),this.frequency.chain(this.harmonicity,this._modulator.frequency),this.frequency.chain(this.modulationIndex,this._modulationNode),this._modulator.connect(this._modulationNode.gain),this._modulationNode.connect(this._carrier.frequency),this._carrier.connect(this.output),this.detune.connect(this._modulator.detune),ot(this,["modulationIndex","frequency","detune","harmonicity"])}static getDefaults(){return Object.assign(_t.getDefaults(),{harmonicity:1,modulationIndex:2,modulationType:"square"})}_start(t){this._modulator.start(t),this._carrier.start(t)}_stop(t){this._modulator.stop(t),this._carrier.stop(t)}_restart(t){return this._modulator.restart(t),this._carrier.restart(t),this}get type(){return this._carrier.type}set type(t){this._carrier.type=t}get baseType(){return this._carrier.baseType}set baseType(t){this._carrier.baseType=t}get partialCount(){return this._carrier.partialCount}set partialCount(t){this._carrier.partialCount=t}get modulationType(){return this._modulator.type}set modulationType(t){this._modulator.type=t}get phase(){return this._carrier.phase}set phase(t){this._carrier.phase=t,this._modulator.phase=t}get partials(){return this._carrier.partials}set partials(t){this._carrier.partials=t}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this.frequency.dispose(),this.harmonicity.dispose(),this._carrier.dispose(),this._modulator.dispose(),this._modulationNode.dispose(),this.modulationIndex.dispose(),this}}class Fr extends Rt{constructor(){const t=V(Fr.getDefaults(),arguments,["frequency","width"]);super(t),this.name="PulseOscillator",this._widthGate=new X({context:this.context,gain:0}),this._thresh=new Ts({context:this.context,mapping:n=>n<=0?-1:1}),this.width=new ct({context:this.context,units:"audioRange",value:t.width}),this._triangle=new _t({context:this.context,detune:t.detune,frequency:t.frequency,onstop:()=>this.onstop(this),phase:t.phase,type:"triangle"}),this.frequency=this._triangle.frequency,this.detune=this._triangle.detune,this._triangle.chain(this._thresh,this.output),this.width.chain(this._widthGate,this._thresh),ot(this,["width","frequency","detune"])}static getDefaults(){return Object.assign(Rt.getDefaults(),{detune:0,frequency:440,phase:0,type:"pulse",width:.2})}_start(t){t=this.toSeconds(t),this._triangle.start(t),this._widthGate.gain.setValueAtTime(1,t)}_stop(t){t=this.toSeconds(t),this._triangle.stop(t),this._widthGate.gain.cancelScheduledValues(t),this._widthGate.gain.setValueAtTime(0,t)}_restart(t){this._triangle.restart(t),this._widthGate.gain.cancelScheduledValues(t),this._widthGate.gain.setValueAtTime(1,t)}get phase(){return this._triangle.phase}set phase(t){this._triangle.phase=t}get type(){return"pulse"}get baseType(){return"pulse"}get partials(){return[]}get partialCount(){return 0}set carrierType(t){this._triangle.type=t}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this._triangle.dispose(),this.width.dispose(),this._widthGate.dispose(),this._thresh.dispose(),this}}class io extends Rt{constructor(){const t=V(io.getDefaults(),arguments,["frequency","type","spread"]);super(t),this.name="FatOscillator",this._oscillators=[],this.frequency=new ct({context:this.context,units:"frequency",value:t.frequency}),this.detune=new ct({context:this.context,units:"cents",value:t.detune}),this._spread=t.spread,this._type=t.type,this._phase=t.phase,this._partials=t.partials,this._partialCount=t.partialCount,this.count=t.count,ot(this,["frequency","detune"])}static getDefaults(){return Object.assign(_t.getDefaults(),{count:3,spread:20,type:"sawtooth"})}_start(t){t=this.toSeconds(t),this._forEach(n=>n.start(t))}_stop(t){t=this.toSeconds(t),this._forEach(n=>n.stop(t))}_restart(t){this._forEach(n=>n.restart(t))}_forEach(t){for(let n=0;n<this._oscillators.length;n++)t(this._oscillators[n],n)}get type(){return this._type}set type(t){this._type=t,this._forEach(n=>n.type=t)}get spread(){return this._spread}set spread(t){if(this._spread=t,this._oscillators.length>1){const n=-t/2,s=t/(this._oscillators.length-1);this._forEach((r,i)=>r.detune.value=n+s*i)}}get count(){return this._oscillators.length}set count(t){if(Zt(t,1),this._oscillators.length!==t){this._forEach(n=>n.dispose()),this._oscillators=[];for(let n=0;n<t;n++){const s=new _t({context:this.context,volume:-6-t*1.1,type:this._type,phase:this._phase+n/t*360,partialCount:this._partialCount,onstop:n===0?()=>this.onstop(this):tt});this.type==="custom"&&(s.partials=this._partials),this.frequency.connect(s.frequency),this.detune.connect(s.detune),s.detune.overridden=!1,s.connect(this.output),this._oscillators[n]=s}this.spread=this._spread,this.state==="started"&&this._forEach(n=>n.start())}}get phase(){return this._phase}set phase(t){this._phase=t,this._forEach((n,s)=>n.phase=this._phase+s/this.count*360)}get baseType(){return this._oscillators[0].baseType}set baseType(t){this._forEach(n=>n.baseType=t),this._type=this._oscillators[0].type}get partials(){return this._oscillators[0].partials}set partials(t){this._partials=t,this._partialCount=this._partials.length,t.length&&(this._type="custom",this._forEach(n=>n.partials=t))}get partialCount(){return this._oscillators[0].partialCount}set partialCount(t){this._partialCount=t,this._forEach(n=>n.partialCount=t),this._type=this._oscillators[0].type}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this.frequency.dispose(),this.detune.dispose(),this._forEach(t=>t.dispose()),this}}class oo extends Rt{constructor(){const t=V(oo.getDefaults(),arguments,["frequency","modulationFrequency"]);super(t),this.name="PWMOscillator",this.sourceType="pwm",this._scale=new fs({context:this.context,value:2}),this._pulse=new Fr({context:this.context,frequency:t.modulationFrequency}),this._pulse.carrierType="sine",this.modulationFrequency=this._pulse.frequency,this._modulator=new _t({context:this.context,detune:t.detune,frequency:t.frequency,onstop:()=>this.onstop(this),phase:t.phase}),this.frequency=this._modulator.frequency,this.detune=this._modulator.detune,this._modulator.chain(this._scale,this._pulse.width),this._pulse.connect(this.output),ot(this,["modulationFrequency","frequency","detune"])}static getDefaults(){return Object.assign(Rt.getDefaults(),{detune:0,frequency:440,modulationFrequency:.4,phase:0,type:"pwm"})}_start(t){t=this.toSeconds(t),this._modulator.start(t),this._pulse.start(t)}_stop(t){t=this.toSeconds(t),this._modulator.stop(t),this._pulse.stop(t)}_restart(t){this._modulator.restart(t),this._pulse.restart(t)}get type(){return"pwm"}get baseType(){return"pwm"}get partials(){return[]}get partialCount(){return 0}get phase(){return this._modulator.phase}set phase(t){this._modulator.phase=t}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this._pulse.dispose(),this._scale.dispose(),this._modulator.dispose(),this}}const Iu={am:so,fat:io,fm:ro,oscillator:_t,pulse:Fr,pwm:oo};class Ei extends Rt{constructor(){const t=V(Ei.getDefaults(),arguments,["frequency","type"]);super(t),this.name="OmniOscillator",this.frequency=new ct({context:this.context,units:"frequency",value:t.frequency}),this.detune=new ct({context:this.context,units:"cents",value:t.detune}),ot(this,["frequency","detune"]),this.set(t)}static getDefaults(){return Object.assign(_t.getDefaults(),ro.getDefaults(),so.getDefaults(),io.getDefaults(),Fr.getDefaults(),oo.getDefaults())}_start(t){this._oscillator.start(t)}_stop(t){this._oscillator.stop(t)}_restart(t){return this._oscillator.restart(t),this}get type(){let t="";return["am","fm","fat"].some(n=>this._sourceType===n)&&(t=this._sourceType),t+this._oscillator.type}set type(t){t.substr(0,2)==="fm"?(this._createNewOscillator("fm"),this._oscillator=this._oscillator,this._oscillator.type=t.substr(2)):t.substr(0,2)==="am"?(this._createNewOscillator("am"),this._oscillator=this._oscillator,this._oscillator.type=t.substr(2)):t.substr(0,3)==="fat"?(this._createNewOscillator("fat"),this._oscillator=this._oscillator,this._oscillator.type=t.substr(3)):t==="pwm"?(this._createNewOscillator("pwm"),this._oscillator=this._oscillator):t==="pulse"?this._createNewOscillator("pulse"):(this._createNewOscillator("oscillator"),this._oscillator=this._oscillator,this._oscillator.type=t)}get partials(){return this._oscillator.partials}set partials(t){!this._getOscType(this._oscillator,"pulse")&&!this._getOscType(this._oscillator,"pwm")&&(this._oscillator.partials=t)}get partialCount(){return this._oscillator.partialCount}set partialCount(t){!this._getOscType(this._oscillator,"pulse")&&!this._getOscType(this._oscillator,"pwm")&&(this._oscillator.partialCount=t)}set(t){return Reflect.has(t,"type")&&t.type&&(this.type=t.type),super.set(t),this}_createNewOscillator(t){if(t!==this._sourceType){this._sourceType=t;const n=Iu[t],s=this.now();if(this._oscillator){const r=this._oscillator;r.stop(s),this.context.setTimeout(()=>r.dispose(),this.blockTime)}this._oscillator=new n({context:this.context}),this.frequency.connect(this._oscillator.frequency),this.detune.connect(this._oscillator.detune),this._oscillator.connect(this.output),this._oscillator.onstop=()=>this.onstop(this),this.state==="started"&&this._oscillator.start(s)}}get phase(){return this._oscillator.phase}set phase(t){this._oscillator.phase=t}get sourceType(){return this._sourceType}set sourceType(t){let n="sine";this._oscillator.type!=="pwm"&&this._oscillator.type!=="pulse"&&(n=this._oscillator.type),t==="fm"?this.type="fm"+n:t==="am"?this.type="am"+n:t==="fat"?this.type="fat"+n:t==="oscillator"?this.type=n:t==="pulse"?this.type="pulse":t==="pwm"&&(this.type="pwm")}_getOscType(t,n){return t instanceof Iu[n]}get baseType(){return this._oscillator.baseType}set baseType(t){!this._getOscType(this._oscillator,"pulse")&&!this._getOscType(this._oscillator,"pwm")&&t!=="pulse"&&t!=="pwm"&&(this._oscillator.baseType=t)}get width(){if(this._getOscType(this._oscillator,"pulse"))return this._oscillator.width}get count(){if(this._getOscType(this._oscillator,"fat"))return this._oscillator.count}set count(t){this._getOscType(this._oscillator,"fat")&&Ze(t)&&(this._oscillator.count=t)}get spread(){if(this._getOscType(this._oscillator,"fat"))return this._oscillator.spread}set spread(t){this._getOscType(this._oscillator,"fat")&&Ze(t)&&(this._oscillator.spread=t)}get modulationType(){if(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))return this._oscillator.modulationType}set modulationType(t){(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))&&De(t)&&(this._oscillator.modulationType=t)}get modulationIndex(){if(this._getOscType(this._oscillator,"fm"))return this._oscillator.modulationIndex}get harmonicity(){if(this._getOscType(this._oscillator,"fm")||this._getOscType(this._oscillator,"am"))return this._oscillator.harmonicity}get modulationFrequency(){if(this._getOscType(this._oscillator,"pwm"))return this._oscillator.modulationFrequency}asArray(){return bt(this,arguments,void 0,function*(t=1024){return jn(this,t)})}dispose(){return super.dispose(),this.detune.dispose(),this.frequency.dispose(),this._oscillator.dispose(),this}}function Lp(e,t=1/0){const n=new WeakMap;return function(s,r){Reflect.defineProperty(s,r,{configurable:!0,enumerable:!0,get:function(){return n.get(this)},set:function(i){Zt(i,e,t),n.set(this,i)}})}}function Be(e,t=1/0){const n=new WeakMap;return function(s,r){Reflect.defineProperty(s,r,{configurable:!0,enumerable:!0,get:function(){return n.get(this)},set:function(i){Zt(this.toSeconds(i),e,t),n.set(this,i)}})}}class ao extends Rt{constructor(){const t=V(ao.getDefaults(),arguments,["url","onload"]);super(t),this.name="Player",this._activeSources=new Set,this._buffer=new at({onload:this._onload.bind(this,t.onload),onerror:t.onerror,reverse:t.reverse,url:t.url}),this.autostart=t.autostart,this._loop=t.loop,this._loopStart=t.loopStart,this._loopEnd=t.loopEnd,this._playbackRate=t.playbackRate,this.fadeIn=t.fadeIn,this.fadeOut=t.fadeOut}static getDefaults(){return Object.assign(Rt.getDefaults(),{autostart:!1,fadeIn:0,fadeOut:0,loop:!1,loopEnd:0,loopStart:0,onload:tt,onerror:tt,playbackRate:1,reverse:!1})}load(t){return bt(this,void 0,void 0,function*(){return yield this._buffer.load(t),this._onload(),this})}_onload(t=tt){t(),this.autostart&&this.start()}_onSourceEnd(t){this.onstop(this),this._activeSources.delete(t),this._activeSources.size===0&&!this._synced&&this._state.getValueAtTime(this.now())==="started"&&(this._state.cancel(this.now()),this._state.setStateAtTime("stopped",this.now()))}start(t,n,s){return super.start(t,n,s),this}_start(t,n,s){this._loop?n=os(n,this._loopStart):n=os(n,0);const r=this.toSeconds(n),i=s;s=os(s,Math.max(this._buffer.duration-r,0));let o=this.toSeconds(s);o=o/this._playbackRate,t=this.toSeconds(t);const a=new Ir({url:this._buffer,context:this.context,fadeIn:this.fadeIn,fadeOut:this.fadeOut,loop:this._loop,loopEnd:this._loopEnd,loopStart:this._loopStart,onended:this._onSourceEnd.bind(this),playbackRate:this._playbackRate}).connect(this.output);!this._loop&&!this._synced&&(this._state.cancel(t+o),this._state.setStateAtTime("stopped",t+o,{implicitEnd:!0})),this._activeSources.add(a),this._loop&&te(i)?a.start(t,r):a.start(t,r,o-this.toSeconds(this.fadeOut))}_stop(t){const n=this.toSeconds(t);this._activeSources.forEach(s=>s.stop(n))}restart(t,n,s){return super.restart(t,n,s),this}_restart(t,n,s){var r;(r=[...this._activeSources].pop())===null||r===void 0||r.stop(t),this._start(t,n,s)}seek(t,n){const s=this.toSeconds(n);if(this._state.getValueAtTime(s)==="started"){const r=this.toSeconds(t);this._stop(s),this._start(s,r)}return this}setLoopPoints(t,n){return this.loopStart=t,this.loopEnd=n,this}get loopStart(){return this._loopStart}set loopStart(t){this._loopStart=t,this.buffer.loaded&&Zt(this.toSeconds(t),0,this.buffer.duration),this._activeSources.forEach(n=>{n.loopStart=t})}get loopEnd(){return this._loopEnd}set loopEnd(t){this._loopEnd=t,this.buffer.loaded&&Zt(this.toSeconds(t),0,this.buffer.duration),this._activeSources.forEach(n=>{n.loopEnd=t})}get buffer(){return this._buffer}set buffer(t){this._buffer.set(t)}get loop(){return this._loop}set loop(t){if(this._loop!==t&&(this._loop=t,this._activeSources.forEach(n=>{n.loop=t}),t)){const n=this._state.getNextState("stopped",this.now());n&&this._state.cancel(n.time)}}get playbackRate(){return this._playbackRate}set playbackRate(t){this._playbackRate=t;const n=this.now(),s=this._state.getNextState("stopped",n);s&&s.implicitEnd&&(this._state.cancel(s.time),this._activeSources.forEach(r=>r.cancelStop())),this._activeSources.forEach(r=>{r.playbackRate.setValueAtTime(t,n)})}get reverse(){return this._buffer.reverse}set reverse(t){this._buffer.reverse=t}get loaded(){return this._buffer.loaded}dispose(){return super.dispose(),this._activeSources.forEach(t=>t.dispose()),this._activeSources.clear(),this._buffer.dispose(),this}}fe([Be(0)],ao.prototype,"fadeIn",void 0);fe([Be(0)],ao.prototype,"fadeOut",void 0);class Z_ extends Dn{constructor(){super(...arguments),this.name="GainToAudio",this._norm=new Ts({context:this.context,mapping:t=>Math.abs(t)*2-1}),this.input=this._norm,this.output=this._norm}dispose(){return super.dispose(),this._norm.dispose(),this}}class rn extends P{constructor(){const t=V(rn.getDefaults(),arguments,["attack","decay","sustain","release"]);super(t),this.name="Envelope",this._sig=new ct({context:this.context,value:0}),this.output=this._sig,this.input=void 0,this.attack=t.attack,this.decay=t.decay,this.sustain=t.sustain,this.release=t.release,this.attackCurve=t.attackCurve,this.releaseCurve=t.releaseCurve,this.decayCurve=t.decayCurve}static getDefaults(){return Object.assign(P.getDefaults(),{attack:.01,attackCurve:"linear",decay:.1,decayCurve:"exponential",release:1,releaseCurve:"exponential",sustain:.5})}get value(){return this.getValueAtTime(this.now())}_getCurve(t,n){if(De(t))return t;{let s;for(s in Wr)if(Wr[s][n]===t)return s;return t}}_setCurve(t,n,s){if(De(s)&&Reflect.has(Wr,s)){const r=Wr[s];wn(r)?t!=="_decayCurve"&&(this[t]=r[n]):this[t]=r}else if(ae(s)&&t!=="_decayCurve")this[t]=s;else throw new Error("Envelope: invalid curve: "+s)}get attackCurve(){return this._getCurve(this._attackCurve,"In")}set attackCurve(t){this._setCurve("_attackCurve","In",t)}get releaseCurve(){return this._getCurve(this._releaseCurve,"Out")}set releaseCurve(t){this._setCurve("_releaseCurve","Out",t)}get decayCurve(){return this._getCurve(this._decayCurve,"Out")}set decayCurve(t){this._setCurve("_decayCurve","Out",t)}triggerAttack(t,n=1){this.log("triggerAttack",t,n),t=this.toSeconds(t);let r=this.toSeconds(this.attack);const i=this.toSeconds(this.decay),o=this.getValueAtTime(t);if(o>0){const a=1/r;r=(1-o)/a}if(r<this.sampleTime)this._sig.cancelScheduledValues(t),this._sig.setValueAtTime(n,t);else if(this._attackCurve==="linear")this._sig.linearRampTo(n,r,t);else if(this._attackCurve==="exponential")this._sig.targetRampTo(n,r,t);else{this._sig.cancelAndHoldAtTime(t);let a=this._attackCurve;for(let c=1;c<a.length;c++)if(a[c-1]<=o&&o<=a[c]){a=this._attackCurve.slice(c),a[0]=o;break}this._sig.setValueCurveAtTime(a,t,r,n)}if(i&&this.sustain<1){const a=n*this.sustain,c=t+r;this.log("decay",c),this._decayCurve==="linear"?this._sig.linearRampToValueAtTime(a,i+c):this._sig.exponentialApproachValueAtTime(a,c,i)}return this}triggerRelease(t){this.log("triggerRelease",t),t=this.toSeconds(t);const n=this.getValueAtTime(t);if(n>0){const s=this.toSeconds(this.release);s<this.sampleTime?this._sig.setValueAtTime(0,t):this._releaseCurve==="linear"?this._sig.linearRampTo(0,s,t):this._releaseCurve==="exponential"?this._sig.targetRampTo(0,s,t):(G(ae(this._releaseCurve),"releaseCurve must be either 'linear', 'exponential' or an array"),this._sig.cancelAndHoldAtTime(t),this._sig.setValueCurveAtTime(this._releaseCurve,t,s,n))}return this}getValueAtTime(t){return this._sig.getValueAtTime(t)}triggerAttackRelease(t,n,s=1){return n=this.toSeconds(n),this.triggerAttack(n,s),this.triggerRelease(n+this.toSeconds(t)),this}cancel(t){return this._sig.cancelScheduledValues(this.toSeconds(t)),this}connect(t,n=0,s=0){return Bc(this,t,n,s),this}asArray(){return bt(this,arguments,void 0,function*(t=1024){const n=t/this.context.sampleRate,s=new Ji(1,n,this.context.sampleRate),r=this.toSeconds(this.attack)+this.toSeconds(this.decay),i=r+this.toSeconds(this.release),o=i*.1,a=i+o,c=new this.constructor(Object.assign(this.get(),{attack:n*this.toSeconds(this.attack)/a,decay:n*this.toSeconds(this.decay)/a,release:n*this.toSeconds(this.release)/a,context:s}));return c._sig.toDestination(),c.triggerAttackRelease(n*(r+o)/a,0),(yield s.render()).getChannelData(0)})}dispose(){return super.dispose(),this._sig.dispose(),this}}fe([Be(0)],rn.prototype,"attack",void 0);fe([Be(0)],rn.prototype,"decay",void 0);fe([Lp(0,1)],rn.prototype,"sustain",void 0);fe([Be(0)],rn.prototype,"release",void 0);const Wr=(()=>{let t,n;const s=[];for(t=0;t<128;t++)s[t]=Math.sin(t/127*(Math.PI/2));const r=[],i=6.4;for(t=0;t<127;t++){n=t/127;const d=Math.sin(n*(Math.PI*2)*i-Math.PI/2)+1;r[t]=d/10+n*.83}r[127]=1;const o=[],a=5;for(t=0;t<128;t++)o[t]=Math.ceil(t/127*a)/a;const c=[];for(t=0;t<128;t++)n=t/127,c[t]=.5*(1-Math.cos(Math.PI*n));const l=[];for(t=0;t<128;t++){n=t/127;const d=Math.pow(n,3)*4+.2,f=Math.cos(d*Math.PI*2*n);l[t]=Math.abs(f*(1-n))}function u(d){const f=new Array(d.length);for(let p=0;p<d.length;p++)f[p]=1-d[p];return f}function h(d){return d.slice(0).reverse()}return{bounce:{In:u(l),Out:l},cosine:{In:s,Out:h(s)},exponential:"exponential",linear:"linear",ripple:{In:r,Out:u(r)},sine:{In:c,Out:u(c)},step:{In:o,Out:u(o)}}})();class tn extends P{constructor(){const t=V(tn.getDefaults(),arguments);super(t),this._scheduledEvents=[],this._synced=!1,this._original_triggerAttack=this.triggerAttack,this._original_triggerRelease=this.triggerRelease,this._syncedRelease=n=>this._original_triggerRelease(n),this._volume=this.output=new As({context:this.context,volume:t.volume}),this.volume=this._volume.volume,ot(this,"volume")}static getDefaults(){return Object.assign(P.getDefaults(),{volume:0})}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",0),this.context.transport.on("stop",this._syncedRelease),this.context.transport.on("pause",this._syncedRelease),this.context.transport.on("loopEnd",this._syncedRelease)),this}_syncState(){let t=!1;return this._synced||(this._synced=!0,t=!0),t}_syncMethod(t,n){const s=this["_original_"+t]=this[t];this[t]=(...r)=>{const i=r[n],o=this.context.transport.schedule(a=>{r[n]=a,s.apply(this,r)},i);this._scheduledEvents.push(o)}}unsync(){return this._scheduledEvents.forEach(t=>this.context.transport.clear(t)),this._scheduledEvents=[],this._synced&&(this._synced=!1,this.triggerAttack=this._original_triggerAttack,this.triggerRelease=this._original_triggerRelease,this.context.transport.off("stop",this._syncedRelease),this.context.transport.off("pause",this._syncedRelease),this.context.transport.off("loopEnd",this._syncedRelease)),this}triggerAttackRelease(t,n,s,r){const i=this.toSeconds(s),o=this.toSeconds(n);return this.triggerAttack(t,i,r),this.triggerRelease(i+o),this}dispose(){return super.dispose(),this._volume.dispose(),this.unsync(),this._scheduledEvents=[],this}}class ps extends tn{constructor(){const t=V(ps.getDefaults(),arguments);super(t),this.portamento=t.portamento,this.onsilence=t.onsilence}static getDefaults(){return Object.assign(tn.getDefaults(),{detune:0,onsilence:tt,portamento:0})}triggerAttack(t,n,s=1){this.log("triggerAttack",t,n,s);const r=this.toSeconds(n);return this._triggerEnvelopeAttack(r,s),this.setNote(t,r),this}triggerRelease(t){this.log("triggerRelease",t);const n=this.toSeconds(t);return this._triggerEnvelopeRelease(n),this}setNote(t,n){const s=this.toSeconds(n),r=t instanceof Qt?t.toFrequency():t;if(this.portamento>0&&this.getLevelAtTime(s)>.05){const i=this.toSeconds(this.portamento);this.frequency.exponentialRampTo(r,i,s)}else this.frequency.setValueAtTime(r,s);return this}}fe([Be(0)],ps.prototype,"portamento",void 0);class Xc extends rn{constructor(){super(V(Xc.getDefaults(),arguments,["attack","decay","sustain","release"])),this.name="AmplitudeEnvelope",this._gainNode=new X({context:this.context,gain:0}),this.output=this._gainNode,this.input=this._gainNode,this._sig.connect(this._gainNode.gain),this.output=this._gainNode,this.input=this._gainNode}dispose(){return super.dispose(),this._gainNode.dispose(),this}}class Mi extends ps{constructor(){const t=V(Mi.getDefaults(),arguments);super(t),this.name="Synth",this.oscillator=new Ei(Object.assign({context:this.context,detune:t.detune,onstop:()=>this.onsilence(this)},t.oscillator)),this.frequency=this.oscillator.frequency,this.detune=this.oscillator.detune,this.envelope=new Xc(Object.assign({context:this.context},t.envelope)),this.oscillator.chain(this.envelope,this.output),ot(this,["oscillator","frequency","detune","envelope"])}static getDefaults(){return Object.assign(ps.getDefaults(),{envelope:Object.assign(Eu(rn.getDefaults(),Object.keys(P.getDefaults())),{attack:.005,decay:.1,release:1,sustain:.3}),oscillator:Object.assign(Eu(Ei.getDefaults(),[...Object.keys(Rt.getDefaults()),"frequency","detune"]),{type:"triangle"})})}_triggerEnvelopeAttack(t,n){if(this.envelope.triggerAttack(t,n),this.oscillator.start(t),this.envelope.sustain===0){const s=this.toSeconds(this.envelope.attack),r=this.toSeconds(this.envelope.decay);this.oscillator.stop(t+s+r)}}_triggerEnvelopeRelease(t){this.envelope.triggerRelease(t),this.oscillator.stop(t+this.toSeconds(this.envelope.release))}getLevelAtTime(t){return t=this.toSeconds(t),this.envelope.getValueAtTime(t)}dispose(){return super.dispose(),this.oscillator.dispose(),this.envelope.dispose(),this}}class cr extends P{constructor(){const t=V(cr.getDefaults(),arguments,["frequency","type"]);super(t),this.name="BiquadFilter",this._filter=this.context.createBiquadFilter(),this.input=this.output=this._filter,this.Q=new nt({context:this.context,units:"number",value:t.Q,param:this._filter.Q}),this.frequency=new nt({context:this.context,units:"frequency",value:t.frequency,param:this._filter.frequency}),this.detune=new nt({context:this.context,units:"cents",value:t.detune,param:this._filter.detune}),this.gain=new nt({context:this.context,units:"decibels",convert:!1,value:t.gain,param:this._filter.gain}),this.type=t.type}static getDefaults(){return Object.assign(P.getDefaults(),{Q:1,type:"lowpass",frequency:350,detune:0,gain:0})}get type(){return this._filter.type}set type(t){G(["lowpass","highpass","bandpass","lowshelf","highshelf","notch","allpass","peaking"].indexOf(t)!==-1,`Invalid filter type: ${t}`),this._filter.type=t}getFrequencyResponse(t=128){const n=new Float32Array(t);for(let o=0;o<t;o++){const c=Math.pow(o/t,2)*19980+20;n[o]=c}const s=new Float32Array(t),r=new Float32Array(t),i=this.context.createBiquadFilter();return i.type=this.type,i.Q.value=this.Q.value,i.frequency.value=this.frequency.value,i.gain.value=this.gain.value,i.getFrequencyResponse(n,s,r),s}dispose(){return super.dispose(),this._filter.disconnect(),this.Q.dispose(),this.frequency.dispose(),this.gain.dispose(),this.detune.dispose(),this}}class gn extends P{constructor(){const t=V(gn.getDefaults(),arguments,["frequency","type","rolloff"]);super(t),this.name="Filter",this.input=new X({context:this.context}),this.output=new X({context:this.context}),this._filters=[],this._filters=[],this.Q=new ct({context:this.context,units:"positive",value:t.Q}),this.frequency=new ct({context:this.context,units:"frequency",value:t.frequency}),this.detune=new ct({context:this.context,units:"cents",value:t.detune}),this.gain=new ct({context:this.context,units:"decibels",convert:!1,value:t.gain}),this._type=t.type,this.rolloff=t.rolloff,ot(this,["detune","frequency","gain","Q"])}static getDefaults(){return Object.assign(P.getDefaults(),{Q:1,detune:0,frequency:350,gain:0,rolloff:-12,type:"lowpass"})}get type(){return this._type}set type(t){G(["lowpass","highpass","bandpass","lowshelf","highshelf","notch","allpass","peaking"].indexOf(t)!==-1,`Invalid filter type: ${t}`),this._type=t,this._filters.forEach(s=>s.type=t)}get rolloff(){return this._rolloff}set rolloff(t){const n=Ze(t)?t:parseInt(t,10),s=[-12,-24,-48,-96];let r=s.indexOf(n);G(r!==-1,`rolloff can only be ${s.join(", ")}`),r+=1,this._rolloff=n,this.input.disconnect(),this._filters.forEach(i=>i.disconnect()),this._filters=new Array(r);for(let i=0;i<r;i++){const o=new cr({context:this.context});o.type=this._type,this.frequency.connect(o.frequency),this.detune.connect(o.detune),this.Q.connect(o.Q),this.gain.connect(o.gain),this._filters[i]=o}this._internalChannels=this._filters,or(this.input,...this._internalChannels,this.output)}getFrequencyResponse(t=128){const n=new cr({context:this.context,frequency:this.frequency.value,gain:this.gain.value,Q:this.Q.value,type:this._type,detune:this.detune.value}),s=new Float32Array(t).map(()=>1);return this._filters.forEach(()=>{n.getFrequencyResponse(t).forEach((i,o)=>s[o]*=i)}),n.dispose(),s}dispose(){return super.dispose(),this._filters.forEach(t=>{t.dispose()}),Mr(this,["detune","frequency","gain","Q"]),this.frequency.dispose(),this.Q.dispose(),this.detune.dispose(),this.gain.dispose(),this}}class co extends Mi{constructor(){const t=V(co.getDefaults(),arguments);super(t),this.name="MembraneSynth",this.portamento=0,this.pitchDecay=t.pitchDecay,this.octaves=t.octaves,ot(this,["oscillator","envelope"])}static getDefaults(){return _n(ps.getDefaults(),Mi.getDefaults(),{envelope:{attack:.001,attackCurve:"exponential",decay:.4,release:1.4,sustain:.01},octaves:10,oscillator:{type:"sine"},pitchDecay:.05})}setNote(t,n){const s=this.toSeconds(n),r=this.toFrequency(t instanceof Qt?t.toFrequency():t),i=r*this.octaves;return this.oscillator.frequency.setValueAtTime(i,s),this.oscillator.frequency.exponentialRampToValueAtTime(r,s+this.toSeconds(this.pitchDecay)),this}dispose(){return super.dispose(),this}}fe([Lp(0)],co.prototype,"octaves",void 0);fe([Be(0)],co.prototype,"pitchDecay",void 0);const Kc=new Set;function Zc(e){Kc.add(e)}function Op(e,t){const n=`registerProcessor("${e}", ${t})`;Kc.add(n)}function Q_(){return Array.from(Kc).join(`
`)}class J_ extends P{constructor(t){super(t),this.name="ToneAudioWorklet",this.workletOptions={},this.onprocessorerror=tt;const n=URL.createObjectURL(new Blob([Q_()],{type:"text/javascript"})),s=this._audioWorkletName();this._dummyGain=this.context.createGain(),this._dummyParam=this._dummyGain.gain,this.context.addAudioWorkletModule(n).then(()=>{this.disposed||(this._worklet=this.context.createAudioWorkletNode(s,this.workletOptions),this._worklet.onprocessorerror=this.onprocessorerror.bind(this),this.onReady(this._worklet))})}dispose(){return super.dispose(),this._dummyGain.disconnect(),this._worklet&&(this._worklet.port.postMessage("dispose"),this._worklet.disconnect()),this}}const t5=`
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
`;Zc(t5);const e5=`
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
`;Zc(e5);const n5=`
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
`;Zc(n5);const Np="feedback-comb-filter",s5=`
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
`;Op(Np,s5);class Qc extends J_{constructor(){const t=V(Qc.getDefaults(),arguments,["delayTime","resonance"]);super(t),this.name="FeedbackCombFilter",this.input=new X({context:this.context}),this.output=new X({context:this.context}),this.delayTime=new nt({context:this.context,value:t.delayTime,units:"time",minValue:0,maxValue:1,param:this._dummyParam,swappable:!0}),this.resonance=new nt({context:this.context,value:t.resonance,units:"normalRange",param:this._dummyParam,swappable:!0}),ot(this,["resonance","delayTime"])}_audioWorkletName(){return Np}static getDefaults(){return Object.assign(P.getDefaults(),{delayTime:.1,resonance:.5})}onReady(t){or(this.input,t,this.output);const n=t.parameters.get("delayTime");this.delayTime.setParam(n);const s=t.parameters.get("feedback");this.resonance.setParam(s)}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this.delayTime.dispose(),this.resonance.dispose(),this}}class Jc extends P{constructor(){const t=V(Jc.getDefaults(),arguments,["frequency","type"]);super(t),this.name="OnePoleFilter",this._frequency=t.frequency,this._type=t.type,this.input=new X({context:this.context}),this.output=new X({context:this.context}),this._createFilter()}static getDefaults(){return Object.assign(P.getDefaults(),{frequency:880,type:"lowpass"})}_createFilter(){const t=this._filter,n=this.toFrequency(this._frequency),s=1/(2*Math.PI*n);if(this._type==="lowpass"){const r=1/(s*this.context.sampleRate),i=r-1;this._filter=this.context.createIIRFilter([r,0],[1,i])}else{const r=1/(s*this.context.sampleRate)-1;this._filter=this.context.createIIRFilter([1,-1],[1,r])}this.input.chain(this._filter,this.output),t&&this.context.setTimeout(()=>{this.disposed||(this.input.disconnect(t),t.disconnect())},this.blockTime)}get frequency(){return this._frequency}set frequency(t){this._frequency=t,this._createFilter()}get type(){return this._type}set type(t){this._type=t,this._createFilter()}getFrequencyResponse(t=128){const n=new Float32Array(t);for(let i=0;i<t;i++){const a=Math.pow(i/t,2)*19980+20;n[i]=a}const s=new Float32Array(t),r=new Float32Array(t);return this._filter.getFrequencyResponse(n,s,r),s}dispose(){return super.dispose(),this.input.dispose(),this.output.dispose(),this._filter.disconnect(),this}}class tl extends P{constructor(){const t=V(tl.getDefaults(),arguments,["delayTime","resonance","dampening"]);super(t),this.name="LowpassCombFilter",this._combFilter=this.output=new Qc({context:this.context,delayTime:t.delayTime,resonance:t.resonance}),this.delayTime=this._combFilter.delayTime,this.resonance=this._combFilter.resonance,this._lowpass=this.input=new Jc({context:this.context,frequency:t.dampening,type:"lowpass"}),this._lowpass.connect(this._combFilter)}static getDefaults(){return Object.assign(P.getDefaults(),{dampening:3e3,delayTime:.1,resonance:.5})}get dampening(){return this._lowpass.frequency}set dampening(t){this._lowpass.frequency=t}dispose(){return super.dispose(),this._combFilter.dispose(),this._lowpass.dispose(),this}}class el extends tn{constructor(){const t=V(el.getDefaults(),arguments);super(t),this.name="PluckSynth",this._noise=new ar({context:this.context,type:"pink"}),this.attackNoise=t.attackNoise,this._lfcf=new tl({context:this.context,dampening:t.dampening,resonance:t.resonance}),this.resonance=t.resonance,this.release=t.release,this._noise.connect(this._lfcf),this._lfcf.connect(this.output)}static getDefaults(){return _n(tn.getDefaults(),{attackNoise:1,dampening:4e3,resonance:.7,release:1})}get dampening(){return this._lfcf.dampening}set dampening(t){this._lfcf.dampening=t}triggerAttack(t,n){const s=this.toFrequency(t);n=this.toSeconds(n);const r=1/s;return this._lfcf.delayTime.setValueAtTime(r,n),this._noise.start(n),this._noise.stop(n+r*this.attackNoise),this._lfcf.resonance.cancelScheduledValues(n),this._lfcf.resonance.setValueAtTime(this.resonance,n),this}triggerRelease(t){return this._lfcf.resonance.linearRampTo(0,this.release,t),this}dispose(){return super.dispose(),this._noise.dispose(),this._lfcf.dispose(),this}}class lo extends tn{constructor(){const t=V(lo.getDefaults(),arguments,["urls","onload","baseUrl"],"urls");super(t),this.name="Sampler",this._activeSources=new Map;const n={};Object.keys(t.urls).forEach(s=>{const r=parseInt(s,10);if(G(jr(s)||Ze(r)&&isFinite(r),`url key is neither a note or midi pitch: ${s}`),jr(s)){const i=new Qt(this.context,s).toMidi();n[i]=t.urls[s]}else Ze(r)&&isFinite(r)&&(n[r]=t.urls[r])}),this._buffers=new Uc({urls:n,onload:t.onload,baseUrl:t.baseUrl,onerror:t.onerror}),this.attack=t.attack,this.release=t.release,this.curve=t.curve,this._buffers.loaded&&Promise.resolve().then(t.onload)}static getDefaults(){return Object.assign(tn.getDefaults(),{attack:0,baseUrl:"",curve:"exponential",onload:tt,onerror:tt,release:.1,urls:{}})}_findClosest(t){let s=0;for(;s<96;){if(this._buffers.has(t+s))return-s;if(this._buffers.has(t-s))return s;s++}throw new Error(`No available buffers for note: ${t}`)}triggerAttack(t,n,s=1){return this.log("triggerAttack",t,n,s),Array.isArray(t)||(t=[t]),t.forEach(r=>{const i=Fp(new Qt(this.context,r).toFrequency()),o=Math.round(i),a=i-o,c=this._findClosest(o),l=o-c,u=this._buffers.get(l),h=Ip(c+a),d=new Ir({url:u,context:this.context,curve:this.curve,fadeIn:this.attack,fadeOut:this.release,playbackRate:h}).connect(this.output);d.start(n,0,u.duration/h,s),ae(this._activeSources.get(o))||this._activeSources.set(o,[]),this._activeSources.get(o).push(d),d.onended=()=>{if(this._activeSources&&this._activeSources.has(o)){const f=this._activeSources.get(o),p=f.indexOf(d);p!==-1&&f.splice(p,1)}}}),this}triggerRelease(t,n){return this.log("triggerRelease",t,n),Array.isArray(t)||(t=[t]),t.forEach(s=>{const r=new Qt(this.context,s).toMidi();if(this._activeSources.has(r)&&this._activeSources.get(r).length){const i=this._activeSources.get(r);n=this.toSeconds(n),i.forEach(o=>{o.stop(n)}),this._activeSources.set(r,[])}}),this}releaseAll(t){const n=this.toSeconds(t);return this._activeSources.forEach(s=>{for(;s.length;)s.shift().stop(n)}),this}sync(){return this._syncState()&&(this._syncMethod("triggerAttack",1),this._syncMethod("triggerRelease",1)),this}triggerAttackRelease(t,n,s,r=1){const i=this.toSeconds(s);return this.triggerAttack(t,i,r),ae(n)?(G(ae(t),"notes must be an array when duration is array"),t.forEach((o,a)=>{const c=n[Math.min(a,n.length-1)];this.triggerRelease(o,i+this.toSeconds(c))})):this.triggerRelease(t,i+this.toSeconds(n)),this}add(t,n,s){if(G(jr(t)||isFinite(t),`note must be a pitch or midi: ${t}`),jr(t)){const r=new Qt(this.context,t).toMidi();this._buffers.add(r,n,s)}else this._buffers.add(t,n,s);return this}get loaded(){return this._buffers.loaded}dispose(){return super.dispose(),this._buffers.dispose(),this._activeSources.forEach(t=>{t.forEach(n=>n.dispose())}),this._activeSources.clear(),this}}fe([Be(0)],lo.prototype,"attack",void 0);fe([Be(0)],lo.prototype,"release",void 0);class nl extends P{constructor(){const t=V(nl.getDefaults(),arguments,["fade"]);super(t),this.name="CrossFade",this._panner=this.context.createStereoPanner(),this._split=this.context.createChannelSplitter(2),this._g2a=new Z_({context:this.context}),this.a=new X({context:this.context,gain:0}),this.b=new X({context:this.context,gain:0}),this.output=new X({context:this.context}),this._internalChannels=[this.a,this.b],this.fade=new ct({context:this.context,units:"normalRange",value:t.fade}),ot(this,"fade"),this.context.getConstant(1).connect(this._panner),this._panner.connect(this._split),this._panner.channelCount=1,this._panner.channelCountMode="explicit",Qe(this._split,this.a.gain,0),Qe(this._split,this.b.gain,1),this.fade.chain(this._g2a,this._panner.pan),this.a.connect(this.output),this.b.connect(this.output)}static getDefaults(){return Object.assign(P.getDefaults(),{fade:.5})}dispose(){return super.dispose(),this.a.dispose(),this.b.dispose(),this.output.dispose(),this.fade.dispose(),this._g2a.dispose(),this._panner.disconnect(),this._split.disconnect(),this}}class Fu extends P{constructor(t){super(t),this.name="Effect",this._dryWet=new nl({context:this.context}),this.wet=this._dryWet.fade,this.effectSend=new X({context:this.context}),this.effectReturn=new X({context:this.context}),this.input=new X({context:this.context}),this.output=this._dryWet,this.input.fan(this._dryWet.a,this.effectSend),this.effectReturn.connect(this._dryWet.b),this.wet.setValueAtTime(t.wet,0),this._internalChannels=[this.effectReturn,this.effectSend],ot(this,"wet")}static getDefaults(){return Object.assign(P.getDefaults(),{wet:1})}connectEffect(t){return this._internalChannels.push(t),this.effectSend.chain(t,this.effectReturn),this}dispose(){return super.dispose(),this._dryWet.dispose(),this.effectSend.dispose(),this.effectReturn.dispose(),this.wet.dispose(),this}}class uo extends P{constructor(){const t=V(uo.getDefaults(),arguments,["pan"]);super(t),this.name="Panner",this._panner=this.context.createStereoPanner(),this.input=this._panner,this.output=this._panner,this.pan=new nt({context:this.context,param:this._panner.pan,value:t.pan,minValue:-1,maxValue:1}),this._panner.channelCount=t.channelCount,this._panner.channelCountMode="explicit",ot(this,"pan")}static getDefaults(){return Object.assign(P.getDefaults(),{pan:0,channelCount:1})}dispose(){return super.dispose(),this._panner.disconnect(),this.pan.dispose(),this}}const r5="bit-crusher",i5=`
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
`;Op(r5,i5);class sl extends P{constructor(){const t=V(sl.getDefaults(),arguments,["channels"]);super(t),this.name="Merge",this._merger=this.output=this.input=this.context.createChannelMerger(t.channels)}static getDefaults(){return Object.assign(P.getDefaults(),{channels:2})}dispose(){return super.dispose(),this._merger.disconnect(),this}}class rl extends Fu{constructor(){const t=V(rl.getDefaults(),arguments,["decay"]);super(t),this.name="Reverb",this._convolver=this.context.createConvolver(),this.ready=Promise.resolve();const n=this.toSeconds(t.decay);Zt(n,.001),this._decay=n;const s=this.toSeconds(t.preDelay);Zt(s,0),this._preDelay=s,this.generate(),this.connectEffect(this._convolver)}static getDefaults(){return Object.assign(Fu.getDefaults(),{decay:1.5,preDelay:.01})}get decay(){return this._decay}set decay(t){t=this.toSeconds(t),Zt(t,.001),this._decay=t,this.generate()}get preDelay(){return this._preDelay}set preDelay(t){t=this.toSeconds(t),Zt(t,0),this._preDelay=t,this.generate()}generate(){return bt(this,void 0,void 0,function*(){const t=this.ready,n=new Ji(2,this._decay+this._preDelay,this.context.sampleRate),s=new ar({context:n}),r=new ar({context:n}),i=new sl({context:n});s.connect(i,0,0),r.connect(i,0,1);const o=new X({context:n}).toDestination();i.connect(o),s.start(0),r.start(0),o.gain.setValueAtTime(0,0),o.gain.setValueAtTime(1,this._preDelay),o.gain.exponentialApproachValueAtTime(0,this._preDelay,this.decay);const a=n.render();return this.ready=a.then(tt),yield t,this._convolver.buffer=(yield a).get(),this})}dispose(){return super.dispose(),this._convolver.disconnect(),this}}class wt extends P{constructor(){const t=V(wt.getDefaults(),arguments,["solo"]);super(t),this.name="Solo",this.input=this.output=new X({context:this.context}),wt._allSolos.has(this.context)||wt._allSolos.set(this.context,new Set),wt._allSolos.get(this.context).add(this),this.solo=t.solo}static getDefaults(){return Object.assign(P.getDefaults(),{solo:!1})}get solo(){return this._isSoloed()}set solo(t){t?this._addSolo():this._removeSolo(),wt._allSolos.get(this.context).forEach(n=>n._updateSolo())}get muted(){return this.input.gain.value===0}_addSolo(){wt._soloed.has(this.context)||wt._soloed.set(this.context,new Set),wt._soloed.get(this.context).add(this)}_removeSolo(){wt._soloed.has(this.context)&&wt._soloed.get(this.context).delete(this)}_isSoloed(){return wt._soloed.has(this.context)&&wt._soloed.get(this.context).has(this)}_noSolos(){return!wt._soloed.has(this.context)||wt._soloed.has(this.context)&&wt._soloed.get(this.context).size===0}_updateSolo(){this._isSoloed()?this.input.gain.value=1:this._noSolos()?this.input.gain.value=1:this.input.gain.value=0}dispose(){return super.dispose(),wt._allSolos.get(this.context).delete(this),this._removeSolo(),this}}wt._allSolos=new Map;wt._soloed=new Map;class il extends P{constructor(){const t=V(il.getDefaults(),arguments,["pan","volume"]);super(t),this.name="PanVol",this._panner=this.input=new uo({context:this.context,pan:t.pan,channelCount:t.channelCount}),this.pan=this._panner.pan,this._volume=this.output=new As({context:this.context,volume:t.volume}),this.volume=this._volume.volume,this._panner.connect(this._volume),this.mute=t.mute,ot(this,["pan","volume"])}static getDefaults(){return Object.assign(P.getDefaults(),{mute:!1,pan:0,volume:0,channelCount:1})}get mute(){return this._volume.mute}set mute(t){this._volume.mute=t}dispose(){return super.dispose(),this._panner.dispose(),this.pan.dispose(),this._volume.dispose(),this.volume.dispose(),this}}class ns extends P{constructor(){const t=V(ns.getDefaults(),arguments,["volume","pan"]);super(t),this.name="Channel",this._solo=this.input=new wt({solo:t.solo,context:this.context}),this._panVol=this.output=new il({context:this.context,pan:t.pan,volume:t.volume,mute:t.mute,channelCount:t.channelCount}),this.pan=this._panVol.pan,this.volume=this._panVol.volume,this._solo.connect(this._panVol),ot(this,["pan","volume"])}static getDefaults(){return Object.assign(P.getDefaults(),{pan:0,volume:0,mute:!1,solo:!1,channelCount:1})}get solo(){return this._solo.solo}set solo(t){this._solo.solo=t}get muted(){return this._solo.muted||this.mute}get mute(){return this._panVol.mute}set mute(t){this._panVol.mute=t}_getBus(t){return ns.buses.has(t)||ns.buses.set(t,new X({context:this.context})),ns.buses.get(t)}send(t,n=0){const s=this._getBus(t),r=new X({context:this.context,units:"decibels",gain:n});return this.connect(r),r.connect(s),r}receive(t){return this._getBus(t).connect(this),this}dispose(){return super.dispose(),this._panVol.dispose(),this.pan.dispose(),this.volume.dispose(),this._solo.dispose(),this}}ns.buses=new Map;class ol extends P{constructor(){const t=V(ol.getDefaults(),arguments,["lowFrequency","highFrequency"]);super(t),this.name="MultibandSplit",this.input=new X({context:this.context}),this.output=void 0,this.low=new gn({context:this.context,frequency:0,type:"lowpass"}),this._lowMidFilter=new gn({context:this.context,frequency:0,type:"highpass"}),this.mid=new gn({context:this.context,frequency:0,type:"lowpass"}),this.high=new gn({context:this.context,frequency:0,type:"highpass"}),this._internalChannels=[this.low,this.mid,this.high],this.lowFrequency=new ct({context:this.context,units:"frequency",value:t.lowFrequency}),this.highFrequency=new ct({context:this.context,units:"frequency",value:t.highFrequency}),this.Q=new ct({context:this.context,units:"positive",value:t.Q}),this.input.fan(this.low,this.high),this.input.chain(this._lowMidFilter,this.mid),this.lowFrequency.fan(this.low.frequency,this._lowMidFilter.frequency),this.highFrequency.fan(this.mid.frequency,this.high.frequency),this.Q.connect(this.low.Q),this.Q.connect(this._lowMidFilter.Q),this.Q.connect(this.mid.Q),this.Q.connect(this.high.Q),ot(this,["high","mid","low","highFrequency","lowFrequency"])}static getDefaults(){return Object.assign(P.getDefaults(),{Q:1,highFrequency:2500,lowFrequency:400})}dispose(){return super.dispose(),Mr(this,["high","mid","low","highFrequency","lowFrequency"]),this.low.dispose(),this._lowMidFilter.dispose(),this.mid.dispose(),this.high.dispose(),this.lowFrequency.dispose(),this.highFrequency.dispose(),this.Q.dispose(),this}}class al extends P{constructor(){const t=V(al.getDefaults(),arguments,["low","mid","high"]);super(t),this.name="EQ3",this.output=new X({context:this.context}),this._internalChannels=[],this.input=this._multibandSplit=new ol({context:this.context,highFrequency:t.highFrequency,lowFrequency:t.lowFrequency}),this._lowGain=new X({context:this.context,gain:t.low,units:"decibels"}),this._midGain=new X({context:this.context,gain:t.mid,units:"decibels"}),this._highGain=new X({context:this.context,gain:t.high,units:"decibels"}),this.low=this._lowGain.gain,this.mid=this._midGain.gain,this.high=this._highGain.gain,this.Q=this._multibandSplit.Q,this.lowFrequency=this._multibandSplit.lowFrequency,this.highFrequency=this._multibandSplit.highFrequency,this._multibandSplit.low.chain(this._lowGain,this.output),this._multibandSplit.mid.chain(this._midGain,this.output),this._multibandSplit.high.chain(this._highGain,this.output),ot(this,["low","mid","high","lowFrequency","highFrequency"]),this._internalChannels=[this._multibandSplit]}static getDefaults(){return Object.assign(P.getDefaults(),{high:0,highFrequency:2500,low:0,lowFrequency:400,mid:0})}dispose(){return super.dispose(),Mr(this,["low","mid","high","lowFrequency","highFrequency"]),this._multibandSplit.dispose(),this.lowFrequency.dispose(),this.highFrequency.dispose(),this._lowGain.dispose(),this._midGain.dispose(),this._highGain.dispose(),this.low.dispose(),this.mid.dispose(),this.high.dispose(),this.Q.dispose(),this}}function o5(){return qt().now()}function cl(){return qt().immediate()}qt().transport;qt().destination;qt().destination;qt().listener;qt().draw;qt();const It={volume:-2,lookAhead:.05,attackNoise:1.2,baseDampening:1e3,resonance:.99,release:.5,bodyFreq:550,bodyGain:6,reverbDecay:1.4,reverbWet:.18,strumSpeed:.035,scaleSpeed:.3,couplingLevel:.7,couplingDecay:.14},Dp=[{dampOffset:100,pan:-.15},{dampOffset:-400,pan:-.05},{dampOffset:0,pan:.05},{dampOffset:400,pan:.15}];let zs,si=null,Fa=0;const Lu=[];function Ou(){return z_().then(La)}function a5(){const e=new X(1).toDestination(),t=new gn({type:"peaking",frequency:It.bodyFreq,Q:2.5,gain:It.bodyGain}),n=new al({low:-5,mid:2,high:-2,lowFrequency:250,highFrequency:3500}),s=new rl({decay:It.reverbDecay,wet:It.reverbWet}).connect(e);t.chain(n,s);const r=[t,n,s,e];return s.ready.then(()=>({input:t,output:e,nodes:r}),i=>{throw r.forEach(o=>o.dispose()),i})}function c5(){const e=new X(0),t=Dp.map(({dampOffset:n,pan:s})=>{const r=new uo(s).connect(e),i=new el({attackNoise:It.attackNoise,dampening:It.baseDampening+n,resonance:It.resonance,release:It.release}).connect(r);return i.volume.value=It.volume,i});return{bus:e,strings:t,coupling:null,busyUntil:0}}function l5(e){const t=new X(0).connect(e.bus),n=new cr({type:"bandpass",frequency:440,Q:20}).connect(t),s=e.strings.map(r=>{const i=new X(0).connect(n);return r.connect(i),i});return{output:t,filter:n,sends:s}}function La(){return zs||(qt().lookAhead=It.lookAhead,zs=a5().catch(e=>{throw zs=null,e})),zs}function zp(e,t){for(const n of e.strings){const s=n.release;n.release=.01,n.triggerRelease(t),n.release=s}}function ri(){if(Fa++,!si)return;const{room:e,voice:t}=si;si=null;const n=cl();for(const{gain:s}of[e.output,t.bus])s.cancelAndHoldAtTime(n),s.linearRampToValueAtTime(0,n+.01);zp(t,n),t.busyUntil=Math.max(t.busyUntil,n+.02),setTimeout(()=>e.nodes.forEach(s=>s.dispose()),50)}function u5(){const e=cl();let t=Lu.find(n=>n.busyUntil<e);return t||(t=c5(),Lu.push(t)),zp(t,e),t}async function Pp(e,t,n=!1,s=!1){ri();const r=Fa,i=await La();if(r!==Fa)return;zs=null,La().catch(u=>console.error("Unable to prepare reverb:",u));const o=s?cv(e):null,a=u5();a.bus.disconnect(),a.bus.connect(i.input),si={room:i,voice:a},o&&!a.coupling&&(a.coupling=l5(a));const c=o5(),l=cl();if(a.bus.gain.cancelScheduledValues(l),a.bus.gain.setValueAtTime(0,l),a.bus.gain.setValueAtTime(0,c),a.bus.gain.linearRampToValueAtTime(1,c+.01),a.coupling){const{output:u,filter:h,sends:d}=a.coupling;u.gain.cancelScheduledValues(l),u.gain.setValueAtTime(0,l),d.forEach((f,p)=>{f.gain.cancelScheduledValues(l),f.gain.setValueAtTime((o==null?void 0:o.sourceIndex)===p?1:0,l)}),o&&(h.frequency.cancelScheduledValues(l),h.Q.cancelScheduledValues(l),h.frequency.setValueAtTime(o.frequency,c),h.Q.setValueAtTime(Math.PI*o.frequency*It.couplingDecay/Math.log(1e3),c),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(It.couplingLevel,c+.01))}lv(e,t,n).forEach(u=>{const h=a.strings[u.stringIndex];a.busyUntil=Math.max(a.busyUntil,c+u.time+.1);const d=(It.baseDampening+Dp[u.stringIndex].dampOffset)*u.brightness;h.attackNoise=It.attackNoise*u.attack,h.dampening!==d&&(h.dampening=d),h.resonance=Math.min(.9999,Math.max(0,It.resonance+u.resonance)),h.triggerAttack(440*2**((u.pitch-69)/12),c+.02+u.time)})}function Mo(e){return Pp(e,It.scaleSpeed)}function h5(e,t=!1){return Pp(e,It.strumSpeed,t,!0)}function d5(e,t=!1){const n=e.matchMedia("(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui), (display-mode: window-controls-overlay)"),s=["localhost","127.0.0.1","[::1]"].includes(e.location.hostname);e.document.documentElement.classList.toggle("local-app",s&&!t);const r=()=>{e.document.documentElement.classList.toggle("pwa",n.matches||e.navigator.standalone===!0)};return n.addEventListener("change",r),r(),n}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ii=globalThis,ll=ii.ShadowRoot&&(ii.ShadyCSS===void 0||ii.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ul=Symbol(),Nu=new WeakMap;let Rp=class{constructor(t,n,s){if(this._$cssResult$=!0,s!==ul)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=n}get styleSheet(){let t=this.o;const n=this.t;if(ll&&t===void 0){const s=n!==void 0&&n.length===1;s&&(t=Nu.get(n)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&Nu.set(n,t))}return t}toString(){return this.cssText}};const f5=e=>new Rp(typeof e=="string"?e:e+"",void 0,ul),xe=(e,...t)=>{const n=e.length===1?e[0]:t.reduce((s,r,i)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new Rp(n,e,ul)},p5=(e,t)=>{if(ll)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(const n of t){const s=document.createElement("style"),r=ii.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=n.cssText,e.appendChild(s)}},Du=ll?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(const s of t.cssRules)n+=s.cssText;return f5(n)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:m5,defineProperty:g5,getOwnPropertyDescriptor:v5,getOwnPropertyNames:b5,getOwnPropertySymbols:y5,getPrototypeOf:w5}=Object,He=globalThis,zu=He.trustedTypes,_5=zu?zu.emptyScript:"",Io=He.reactiveElementPolyfillSupport,Gs=(e,t)=>e,Ii={toAttribute(e,t){switch(t){case Boolean:e=e?_5:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},hl=(e,t)=>!m5(e,t),Pu={attribute:!0,type:String,converter:Ii,reflect:!1,useDefault:!1,hasChanged:hl};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),He.litPropertyMetadata??(He.litPropertyMetadata=new WeakMap);let Qn=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,n=Pu){if(n.state&&(n.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((n=Object.create(n)).wrapped=!0),this.elementProperties.set(t,n),!n.noAccessor){const s=Symbol(),r=this.getPropertyDescriptor(t,s,n);r!==void 0&&g5(this.prototype,t,r)}}static getPropertyDescriptor(t,n,s){const{get:r,set:i}=v5(this.prototype,t)??{get(){return this[n]},set(o){this[n]=o}};return{get:r,set(o){const a=r==null?void 0:r.call(this);i==null||i.call(this,o),this.requestUpdate(t,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Pu}static _$Ei(){if(this.hasOwnProperty(Gs("elementProperties")))return;const t=w5(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Gs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Gs("properties"))){const n=this.properties,s=[...b5(n),...y5(n)];for(const r of s)this.createProperty(r,n[r])}const t=this[Symbol.metadata];if(t!==null){const n=litPropertyMetadata.get(t);if(n!==void 0)for(const[s,r]of n)this.elementProperties.set(s,r)}this._$Eh=new Map;for(const[n,s]of this.elementProperties){const r=this._$Eu(n,s);r!==void 0&&this._$Eh.set(r,n)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const n=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const r of s)n.unshift(Du(r))}else t!==void 0&&n.push(Du(t));return n}static _$Eu(t,n){const s=n.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(n=>n(this))}addController(t){var n;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((n=t.hostConnected)==null||n.call(t))}removeController(t){var n;(n=this._$EO)==null||n.delete(t)}_$E_(){const t=new Map,n=this.constructor.elementProperties;for(const s of n.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return p5(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(n=>{var s;return(s=n.hostConnected)==null?void 0:s.call(n)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(n=>{var s;return(s=n.hostDisconnected)==null?void 0:s.call(n)})}attributeChangedCallback(t,n,s){this._$AK(t,s)}_$ET(t,n){var i;const s=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,s);if(r!==void 0&&s.reflect===!0){const o=(((i=s.converter)==null?void 0:i.toAttribute)!==void 0?s.converter:Ii).toAttribute(n,s.type);this._$Em=t,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(t,n){var i,o;const s=this.constructor,r=s._$Eh.get(t);if(r!==void 0&&this._$Em!==r){const a=s.getPropertyOptions(r),c=typeof a.converter=="function"?{fromAttribute:a.converter}:((i=a.converter)==null?void 0:i.fromAttribute)!==void 0?a.converter:Ii;this._$Em=r;const l=c.fromAttribute(n,a.type);this[r]=l??((o=this._$Ej)==null?void 0:o.get(r))??l,this._$Em=null}}requestUpdate(t,n,s,r=!1,i){var o;if(t!==void 0){const a=this.constructor;if(r===!1&&(i=this[t]),s??(s=a.getPropertyOptions(t)),!((s.hasChanged??hl)(i,n)||s.useDefault&&s.reflect&&i===((o=this._$Ej)==null?void 0:o.get(t))&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,n,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,n,{useDefault:s,reflect:r,wrapped:i},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??n??this[t]),i!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(n=void 0),this._$AL.set(t,n)),r===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(n){Promise.reject(n)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var s;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,o]of r){const{wrapped:a}=o,c=this[i];a!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,o,c)}}let t=!1;const n=this._$AL;try{t=this.shouldUpdate(n),t?(this.willUpdate(n),(s=this._$EO)==null||s.forEach(r=>{var i;return(i=r.hostUpdate)==null?void 0:i.call(r)}),this.update(n)):this._$EM()}catch(r){throw t=!1,this._$EM(),r}t&&this._$AE(n)}willUpdate(t){}_$AE(t){var n;(n=this._$EO)==null||n.forEach(s=>{var r;return(r=s.hostUpdated)==null?void 0:r.call(s)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(n=>this._$ET(n,this[n]))),this._$EM()}updated(t){}firstUpdated(t){}};Qn.elementStyles=[],Qn.shadowRootOptions={mode:"open"},Qn[Gs("elementProperties")]=new Map,Qn[Gs("finalized")]=new Map,Io==null||Io({ReactiveElement:Qn}),(He.reactiveElementVersions??(He.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Hs=globalThis,Ru=e=>e,Fi=Hs.trustedTypes,$u=Fi?Fi.createPolicy("lit-html",{createHTML:e=>e}):void 0,$p="$lit$",Ue=`lit$${Math.random().toFixed(9).slice(2)}$`,Bp="?"+Ue,C5=`<${Bp}>`,zn=document,lr=()=>zn.createComment(""),ur=e=>e===null||typeof e!="object"&&typeof e!="function",dl=Array.isArray,x5=e=>dl(e)||typeof(e==null?void 0:e[Symbol.iterator])=="function",Fo=`[ 	
\f\r]`,Ls=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Bu=/-->/g,Vu=/>/g,un=RegExp(`>|${Fo}(?:([^\\s"'>=/]+)(${Fo}*=${Fo}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qu=/'/g,ju=/"/g,Vp=/^(?:script|style|textarea|title)$/i,S5=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),en=S5(1),Pn=Symbol.for("lit-noChange"),Tt=Symbol.for("lit-nothing"),Wu=new WeakMap,vn=zn.createTreeWalker(zn,129);function qp(e,t){if(!dl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return $u!==void 0?$u.createHTML(t):t}const A5=(e,t)=>{const n=e.length-1,s=[];let r,i=t===2?"<svg>":t===3?"<math>":"",o=Ls;for(let a=0;a<n;a++){const c=e[a];let l,u,h=-1,d=0;for(;d<c.length&&(o.lastIndex=d,u=o.exec(c),u!==null);)d=o.lastIndex,o===Ls?u[1]==="!--"?o=Bu:u[1]!==void 0?o=Vu:u[2]!==void 0?(Vp.test(u[2])&&(r=RegExp("</"+u[2],"g")),o=un):u[3]!==void 0&&(o=un):o===un?u[0]===">"?(o=r??Ls,h=-1):u[1]===void 0?h=-2:(h=o.lastIndex-u[2].length,l=u[1],o=u[3]===void 0?un:u[3]==='"'?ju:qu):o===ju||o===qu?o=un:o===Bu||o===Vu?o=Ls:(o=un,r=void 0);const f=o===un&&e[a+1].startsWith("/>")?" ":"";i+=o===Ls?c+C5:h>=0?(s.push(l),c.slice(0,h)+$p+c.slice(h)+Ue+f):c+Ue+(h===-2?a:f)}return[qp(e,i+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]};class hr{constructor({strings:t,_$litType$:n},s){let r;this.parts=[];let i=0,o=0;const a=t.length-1,c=this.parts,[l,u]=A5(t,n);if(this.el=hr.createElement(l,s),vn.currentNode=this.el.content,n===2||n===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=vn.nextNode())!==null&&c.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(const h of r.getAttributeNames())if(h.endsWith($p)){const d=u[o++],f=r.getAttribute(h).split(Ue),p=/([.?@])?(.*)/.exec(d);c.push({type:1,index:i,name:p[2],strings:f,ctor:p[1]==="."?k5:p[1]==="?"?E5:p[1]==="@"?M5:ho}),r.removeAttribute(h)}else h.startsWith(Ue)&&(c.push({type:6,index:i}),r.removeAttribute(h));if(Vp.test(r.tagName)){const h=r.textContent.split(Ue),d=h.length-1;if(d>0){r.textContent=Fi?Fi.emptyScript:"";for(let f=0;f<d;f++)r.append(h[f],lr()),vn.nextNode(),c.push({type:2,index:++i});r.append(h[d],lr())}}}else if(r.nodeType===8)if(r.data===Bp)c.push({type:2,index:i});else{let h=-1;for(;(h=r.data.indexOf(Ue,h+1))!==-1;)c.push({type:7,index:i}),h+=Ue.length-1}i++}}static createElement(t,n){const s=zn.createElement("template");return s.innerHTML=t,s}}function ms(e,t,n=e,s){var o,a;if(t===Pn)return t;let r=s!==void 0?(o=n._$Co)==null?void 0:o[s]:n._$Cl;const i=ur(t)?void 0:t._$litDirective$;return(r==null?void 0:r.constructor)!==i&&((a=r==null?void 0:r._$AO)==null||a.call(r,!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,n,s)),s!==void 0?(n._$Co??(n._$Co=[]))[s]=r:n._$Cl=r),r!==void 0&&(t=ms(e,r._$AS(e,t.values),r,s)),t}class T5{constructor(t,n){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=n}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:n},parts:s}=this._$AD,r=((t==null?void 0:t.creationScope)??zn).importNode(n,!0);vn.currentNode=r;let i=vn.nextNode(),o=0,a=0,c=s[0];for(;c!==void 0;){if(o===c.index){let l;c.type===2?l=new Lr(i,i.nextSibling,this,t):c.type===1?l=new c.ctor(i,c.name,c.strings,this,t):c.type===6&&(l=new I5(i,this,t)),this._$AV.push(l),c=s[++a]}o!==(c==null?void 0:c.index)&&(i=vn.nextNode(),o++)}return vn.currentNode=zn,r}p(t){let n=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,n),n+=s.strings.length-2):s._$AI(t[n])),n++}}class Lr{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,n,s,r){this.type=2,this._$AH=Tt,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=s,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const n=this._$AM;return n!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=ms(this,t,n),ur(t)?t===Tt||t==null||t===""?(this._$AH!==Tt&&this._$AR(),this._$AH=Tt):t!==this._$AH&&t!==Pn&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):x5(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Tt&&ur(this._$AH)?this._$AA.nextSibling.data=t:this.T(zn.createTextNode(t)),this._$AH=t}$(t){var i;const{values:n,_$litType$:s}=t,r=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=hr.createElement(qp(s.h,s.h[0]),this.options)),s);if(((i=this._$AH)==null?void 0:i._$AD)===r)this._$AH.p(n);else{const o=new T5(r,this),a=o.u(this.options);o.p(n),this.T(a),this._$AH=o}}_$AC(t){let n=Wu.get(t.strings);return n===void 0&&Wu.set(t.strings,n=new hr(t)),n}k(t){dl(this._$AH)||(this._$AH=[],this._$AR());const n=this._$AH;let s,r=0;for(const i of t)r===n.length?n.push(s=new Lr(this.O(lr()),this.O(lr()),this,this.options)):s=n[r],s._$AI(i),r++;r<n.length&&(this._$AR(s&&s._$AB.nextSibling,r),n.length=r)}_$AR(t=this._$AA.nextSibling,n){var s;for((s=this._$AP)==null?void 0:s.call(this,!1,!0,n);t!==this._$AB;){const r=Ru(t).nextSibling;Ru(t).remove(),t=r}}setConnected(t){var n;this._$AM===void 0&&(this._$Cv=t,(n=this._$AP)==null||n.call(this,t))}}class ho{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,n,s,r,i){this.type=1,this._$AH=Tt,this._$AN=void 0,this.element=t,this.name=n,this._$AM=r,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=Tt}_$AI(t,n=this,s,r){const i=this.strings;let o=!1;if(i===void 0)t=ms(this,t,n,0),o=!ur(t)||t!==this._$AH&&t!==Pn,o&&(this._$AH=t);else{const a=t;let c,l;for(t=i[0],c=0;c<i.length-1;c++)l=ms(this,a[s+c],n,c),l===Pn&&(l=this._$AH[c]),o||(o=!ur(l)||l!==this._$AH[c]),l===Tt?t=Tt:t!==Tt&&(t+=(l??"")+i[c+1]),this._$AH[c]=l}o&&!r&&this.j(t)}j(t){t===Tt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class k5 extends ho{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Tt?void 0:t}}class E5 extends ho{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Tt)}}class M5 extends ho{constructor(t,n,s,r,i){super(t,n,s,r,i),this.type=5}_$AI(t,n=this){if((t=ms(this,t,n,0)??Tt)===Pn)return;const s=this._$AH,r=t===Tt&&s!==Tt||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,i=t!==Tt&&(s===Tt||r);r&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var n;typeof this._$AH=="function"?this._$AH.call(((n=this.options)==null?void 0:n.host)??this.element,t):this._$AH.handleEvent(t)}}class I5{constructor(t,n,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=n,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){ms(this,t)}}const Lo=Hs.litHtmlPolyfillSupport;Lo==null||Lo(hr,Lr),(Hs.litHtmlVersions??(Hs.litHtmlVersions=[])).push("3.3.3");const F5=(e,t,n)=>{const s=(n==null?void 0:n.renderBefore)??t;let r=s._$litPart$;if(r===void 0){const i=(n==null?void 0:n.renderBefore)??null;s._$litPart$=r=new Lr(t.insertBefore(lr(),i),i,void 0,n??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Cn=globalThis;let Ys=class extends Qn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var n;const t=super.createRenderRoot();return(n=this.renderOptions).renderBefore??(n.renderBefore=t.firstChild),t}update(t){const n=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=F5(n,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return Pn}};var Ju;Ys._$litElement$=!0,Ys.finalized=!0,(Ju=Cn.litElementHydrateSupport)==null||Ju.call(Cn,{LitElement:Ys});const Oo=Cn.litElementPolyfillSupport;Oo==null||Oo({LitElement:Ys});(Cn.litElementVersions??(Cn.litElementVersions=[])).push("4.2.2");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jp=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var L5=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O5=Object.defineProperty,N5=Object.getOwnPropertyDescriptor,Wp=e=>{throw TypeError(e)},I=(e,t,n,s)=>{for(var r=s>1?void 0:s?N5(t,n):t,i=e.length-1,o;i>=0;i--)(o=e[i])&&(r=(s?o(t,n,r):o(r))||r);return s&&r&&O5(t,n,r),r},Up=(e,t,n)=>t.has(e)||Wp("Cannot "+n),D5=(e,t,n)=>(Up(e,t,"read from private field"),t.get(e)),z5=(e,t,n)=>t.has(e)?Wp("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,n),P5=(e,t,n,s)=>(Up(e,t,"write to private field"),t.set(e,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ks=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const R5={attribute:!0,type:String,converter:Ii,reflect:!1,hasChanged:hl},$5=(e=R5,t,n)=>{const{kind:s,metadata:r}=n;let i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),s==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(n.name,e),s==="accessor"){const{name:o}=n;return{set(a){const c=t.get.call(this);t.set.call(this,a),this.requestUpdate(o,c,e,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,e,a),a}}}if(s==="setter"){const{name:o}=n;return function(a){const c=this[o];t.call(this,a),this.requestUpdate(o,c,e,!0,a)}}throw Error("Unsupported decorator location: "+s)};function N(e){return(t,n)=>typeof n=="object"?$5(e,t,n):((s,r,i)=>{const o=r.hasOwnProperty(i);return r.constructor.createProperty(i,s),o?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Es(e){return N({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const B5=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function fl(e,t){return(n,s,r)=>{const i=o=>{var a;return((a=o.renderRoot)==null?void 0:a.querySelector(e))??null};return B5(n,s,{get(){return i(this)}})}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V5=xe`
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
`,q5=/;\s+$/;function j5(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Uu(e){const{property:t,value:n,element:s}=e;if(n){let r=s.getAttribute("style")||"";r&&(r.match(q5)||(r+=";"),r+=" ");const i=`${t}: ${n}`;return r.includes(i)?void 0:`${r}${i};`}return null}var oi,Wn=class extends Ys{constructor(){super(),z5(this,oi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,n)=>{var s;if((s=this.internals)!=null&&s.states)try{n?this.internals.states.add(t):this.internals.states.delete(t)}catch(r){if(String(r).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw r}},has:t=>{var n;if(!((n=this.internals)!=null&&n.states))return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,n]of e.elementProperties)n.default==="inherit"&&n.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${n.initial}`,!0)}static get styles(){const e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[V5,...e]}connectedCallback(){var e;super.connectedCallback(),this.didSSR||(e=this.shadowRoot)==null||e.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{var t;(t=this.shadowRoot)==null||t.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,n){D5(this,oi)||(this.constructor.elementProperties.forEach((s,r)=>{s.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),P5(this,oi,!0)),super.attributeChangedCallback(e,t,n)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{e.has(n)&&this[n]==null&&(this[n]=t)})}firstUpdated(e){var t;super.firstUpdated(e),this.didSSR&&((t=this.shadowRoot)==null||t.querySelectorAll("slot").forEach(n=>{n.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))}))}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){const n=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});n.error=t,this.dispatchEvent(n)}throw t}}setStyle(e,t){if(!this.style){const n=Uu({property:j5(e),value:t,element:this});n&&this.setAttribute("style",n);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){const n=Uu({property:e,value:t,element:this});n&&this.setAttribute("style",n);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};oi=new WeakMap;I([N()],Wn.prototype,"dir",2);I([N()],Wn.prototype,"lang",2);I([N({type:Boolean,reflect:!0,attribute:"did-ssr"})],Wn.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rn=class extends Wn{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return en`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};Rn.css=[jp,L5];I([N({reflect:!0})],Rn.prototype,"variant",2);I([N({reflect:!0})],Rn.prototype,"appearance",2);I([N({type:Boolean,reflect:!0})],Rn.prototype,"pill",2);I([N({reflect:!0})],Rn.prototype,"attention",2);Rn=I([ks("wa-badge")],Rn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var W5=()=>({checkValidity(e){const t=e.input,n={message:"",isValid:!0,invalidKeys:[]};if(!t)return n;let s=!0;if("checkValidity"in t&&(s=t.checkValidity()),s)return n;if(n.isValid=!1,"validationMessage"in t&&(n.message=t.validationMessage),!("validity"in t))return n.invalidKeys.push("customError"),n;for(const r in t.validity){if(r==="valid")continue;const i=r;t.validity[i]&&n.invalidKeys.push(i)}return n}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gp=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var U5=()=>({observedAttributes:["custom-error"],checkValidity(e){const t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ne=class extends Wn{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Gp))},this.handleInteraction=e=>{var n;const t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===((n=this.assumeInteractionOn)==null?void 0:n.length)&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[U5()]}static get observedAttributes(){const e=new Set(super.observedAttributes||[]);for(const t of this.validators)if(t.observedAttributes)for(const n of t.observedAttributes)e.add(n);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{var t;(t=this.addEventListener)==null||t.call(this,e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){const t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){const t=new FormData;for(const n of e)t.append(this.name,n);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){const t=e[0],n=e[1];let s=e[2];s||(s=this.validationTarget),this.internals.setValidity(t,n,s||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const e=!!this.required,t=this.internals.validity.valid,n=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&n),this.customStates.set("user-valid",t&&n)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){const[t,n]=e;this.internals.setFormValue(t,n)}get allValidators(){const e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const e=this.allValidators;if(!(e!=null&&e.length))return;const t={customError:!!this.customError},n=this.validationTarget||this.input||void 0;let s="";for(const r of e){const{isValid:i,message:o,invalidKeys:a}=r.checkValidity(this);i||(s||(s=o),(a==null?void 0:a.length)>=0&&a.forEach(c=>t[c]=!0))}s||(s=this.validationMessage),this.setValidity(t,s,n)}};ne.formAssociated=!0;I([N({reflect:!0})],ne.prototype,"name",2);I([N({type:Boolean})],ne.prototype,"disabled",2);I([N({state:!0,attribute:!1})],ne.prototype,"valueHasChanged",2);I([N({state:!0,attribute:!1})],ne.prototype,"hasInteracted",2);I([N({attribute:"custom-error",reflect:!0})],ne.prototype,"customError",2);I([N({attribute:!1,state:!0,type:Object})],ne.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gu={small:"s",medium:"m",large:"l"},Hu=new Set;function pl(e,t){t in Gu&&!Hu.has(`${e}:${t}`)&&(Hu.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Gu[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hp=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=n=>{const s=n.target;(this.slotNames.includes("[default]")&&!s.name||s.name&&this.slotNames.includes(s.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){const t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){var t,n;return((n=(t=this.host).querySelector)==null?void 0:n.call(t,`:scope > [slot="${e}"]`))!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){const e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ml=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var G5=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function on(e,t){const n={waitUntilFirstUpdate:!1,...t};return(s,r)=>{const{update:i}=s,o=Array.isArray(e)?e:[e];s.update=function(a){o.forEach(c=>{const l=c;if(a.has(l)){const u=a.get(l),h=this[l];u!==h&&(!n.waitUntilFirstUpdate||this.hasUpdated)&&this[r](u,h)}}),i.call(this,a)}}}const Oa=new Set,ss=new Map;let Ee,gl="ltr",vl="en";const Yp=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Yp){const e=new MutationObserver(Kp);gl=document.documentElement.dir||"ltr",vl=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Xp(...e){e.map(t=>{const n=t.$code.toLowerCase();ss.has(n)?ss.set(n,Object.assign(Object.assign({},ss.get(n)),t)):ss.set(n,t),Ee||(Ee=t)}),Kp()}function Kp(){Yp&&(gl=document.documentElement.dir||"ltr",vl=document.documentElement.lang||navigator.language),[...Oa.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}let H5=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Oa.add(this.host)}hostDisconnected(){Oa.delete(this.host)}dir(){return`${this.host.dir||gl}`.toLowerCase()}lang(){const t=`${this.host.lang||vl}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Ee?Ee.$code.toLowerCase():"en"}}getTranslationData(t){var n,s;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const i=r.language.toLowerCase(),o=(s=(n=r.region)===null||n===void 0?void 0:n.toLowerCase())!==null&&s!==void 0?s:"",a=ss.get(`${i}-${o}`),c=ss.get(i);return{locale:r,language:i,region:o,primary:a,secondary:c}}exists(t,n){var s;const{primary:r,secondary:i}=this.getTranslationData((s=n.lang)!==null&&s!==void 0?s:this.lang());return n=Object.assign({includeFallback:!1},n),!!(r&&r[t]||i&&i[t]||n.includeFallback&&Ee&&Ee[t])}term(t,...n){const{primary:s,secondary:r}=this.getTranslationData(this.lang());let i;if(s&&s[t])i=s[t];else if(r&&r[t])i=r[t];else if(Ee&&Ee[t])i=Ee[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...n):i}date(t,n){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),n).format(t)}number(t,n){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),n).format(t)}relativeTime(t,n,s){return new Intl.RelativeTimeFormat(this.lang(),s).format(t,n)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zp={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,n)=>`${e} moved to position ${t} of ${n}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,n)=>`${e}, ${t} of ${n}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,n)=>`${e}–${t} of ${n}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Xp(Zp);var Y5=Zp;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp=class extends H5{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Xp(Y5);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const X5={ATTRIBUTE:1},K5=e=>(...t)=>({_$litDirective$:e,values:t});let Z5=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,n,s){this._$Ct=t,this._$AM=n,this._$Ci=s}_$AS(t,n){return this.update(t,n)}update(t,n){return this.render(...n)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ai=K5(class extends Z5{constructor(e){var t;if(super(e),e.type!==X5.ATTRIBUTE||e.name!=="class"||((t=e.strings)==null?void 0:t.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){var s,r;if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in t)t[i]&&!((s=this.nt)!=null&&s.has(i))&&this.st.add(i);return this.render(t)}const n=e.element.classList;for(const i of this.st)i in t||(n.remove(i),this.st.delete(i));for(const i in t){const o=!!t[i];o===this.st.has(i)||(r=this.nt)!=null&&r.has(i)||(o?(n.add(i),this.st.add(i)):(n.remove(i),this.st.delete(i)))}return Pn}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pe=e=>e??Tt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jp=Symbol.for(""),Q5=e=>{if((e==null?void 0:e.r)===Jp)return e==null?void 0:e._$litStatic$},Yu=(e,...t)=>({_$litStatic$:t.reduce((n,s,r)=>n+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(s)+e[r+1],e[0]),r:Jp}),Xu=new Map,J5=e=>(t,...n)=>{const s=n.length;let r,i;const o=[],a=[];let c,l=0,u=!1;for(;l<s;){for(c=t[l];l<s&&(i=n[l],(r=Q5(i))!==void 0);)c+=r+t[++l],u=!0;l!==s&&a.push(i),o.push(c),l++}if(l===s&&o.push(t[s]),u){const h=o.join("$$lit$$");(t=Xu.get(h))===void 0&&(o.raw=o,Xu.set(h,t=o)),n=a}return e(t,...n)},No=J5(en);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var K=class extends ne{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Hp(this,"[default]","start","end"),this.localize=new Qp(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,W5()]}handleSizeChange(){pl(this.localName,this.size)}constructLightDOMButton(){const e=document.createElement("button");for(const t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let n=!1;const s=()=>{var o;if(n||(n=!0,window.removeEventListener("click",r),e.defaultPrevented))return;const i=this.constructLightDOMButton();(o=this.parentElement)==null||o.append(i),i.click(),i.remove()},r=i=>{i===e&&s()};window.addEventListener("click",r),setTimeout(s)}handleInvalid(){this.dispatchEvent(new Gp)}handleLabelSlotChange(){const e=this.labelSlot.assignedNodes({flatten:!0});let t=!1,n=!1,s=!1,r=!1;[...e].forEach(i=>{var o;if(i.nodeType===Node.ELEMENT_NODE){const a=i;a.localName==="wa-icon"?(n=!0,t||(t=a.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(((o=i.textContent)==null?void 0:o.trim())||"").length>0&&(s=!0)}),this.isIconButton=n&&!s&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){const e=this.isLink(),t=e?Yu`a`:Yu`button`;return No`
      <${t}
        part="base button"
        class=${ai({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${pe(e?void 0:this.disabled)}
        type=${pe(e?void 0:this.type)}
        title=${this.title}
        name=${pe(e?void 0:this.name)}
        value=${pe(e?void 0:this.value)}
        href=${pe(e?this.href:void 0)}
        target=${pe(e?this.target:void 0)}
        download=${pe(e?this.download:void 0)}
        rel=${pe(e&&this.rel?this.rel:void 0)}
        role=${pe(e?void 0:"button")}
        aria-disabled=${pe(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?No`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?No`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};K.shadowRootOptions={...ne.shadowRootOptions,delegatesFocus:!0};K.css=[G5,jp,ml];I([fl(".button")],K.prototype,"button",2);I([fl("slot:not([name])")],K.prototype,"labelSlot",2);I([Es()],K.prototype,"invalid",2);I([Es()],K.prototype,"isIconButton",2);I([N()],K.prototype,"title",2);I([N({reflect:!0})],K.prototype,"variant",2);I([N({reflect:!0})],K.prototype,"appearance",2);I([N({reflect:!0})],K.prototype,"size",2);I([on("size")],K.prototype,"handleSizeChange",1);I([N({attribute:"with-caret",type:Boolean,reflect:!0})],K.prototype,"withCaret",2);I([N({attribute:"with-start",type:Boolean})],K.prototype,"withStart",2);I([N({attribute:"with-end",type:Boolean})],K.prototype,"withEnd",2);I([N({type:Boolean})],K.prototype,"disabled",2);I([N({type:Boolean,reflect:!0})],K.prototype,"loading",2);I([N({type:Boolean,reflect:!0})],K.prototype,"pill",2);I([N()],K.prototype,"type",2);I([N({reflect:!0})],K.prototype,"name",2);I([N({reflect:!0})],K.prototype,"value",2);I([N({reflect:!0})],K.prototype,"href",2);I([N()],K.prototype,"target",2);I([N()],K.prototype,"rel",2);I([N()],K.prototype,"download",2);I([N({attribute:"formaction"})],K.prototype,"formAction",2);I([N({attribute:"formenctype"})],K.prototype,"formEnctype",2);I([N({attribute:"formmethod"})],K.prototype,"formMethod",2);I([N({attribute:"formnovalidate",type:Boolean})],K.prototype,"formNoValidate",2);I([N({attribute:"formtarget"})],K.prototype,"formTarget",2);I([on("disabled",{waitUntilFirstUpdate:!0})],K.prototype,"handleDisabledChange",1);I([on("href")],K.prototype,"handleHrefChange",1);I([on("loading",{waitUntilFirstUpdate:!0})],K.prototype,"handleLoadingChange",1);K=I([ks("wa-button")],K);var th;(th=K.disableWarning)==null||th.call(K,"change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var t8=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Na=class extends Wn{constructor(){super(...arguments),this.localize=new Qp(this)}render(){return en`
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
    `}};Na.css=t8;Na=I([ks("wa-spinner")],Na);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var e8=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var n8=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s8=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Do="",zo="";function Li(){var e;return Do||(Do=((e=document.querySelector("[data-fa-family]"))==null?void 0:e.getAttribute("data-fa-family"))||"classic"),Do}function tm(){var e;return zo||(zo=((e=document.querySelector("[data-fa-variant]"))==null?void 0:e.getAttribute("data-fa-variant"))||"solid"),zo}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var r8="",Da="";function i8(){return r8.replace(/\/$/,"")}function o8(e){Da=e}function a8(){if(!Da){const e=document.querySelector("[data-fa-kit-code]");e&&o8(e.getAttribute("data-fa-kit-code")||"")}return Da}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ku="7.3.0";function em(e,t,n){let s="solid";return t==="chisel"&&(s="chisel-regular"),t==="etch"&&(s="etch-solid"),t==="graphite"&&(s="graphite-thin"),t==="jelly"&&(s="jelly-regular",n==="duo-regular"&&(s="jelly-duo-regular"),n==="fill-regular"&&(s="jelly-fill-regular")),t==="jelly-duo"&&(s="jelly-duo-regular"),t==="jelly-fill"&&(s="jelly-fill-regular"),t==="notdog"&&(n==="solid"&&(s="notdog-solid"),n==="duo-solid"&&(s="notdog-duo-solid")),t==="notdog-duo"&&(s="notdog-duo-solid"),t==="slab"&&((n==="solid"||n==="regular")&&(s="slab-regular"),n==="press-regular"&&(s="slab-press-regular")),t==="slab-press"&&(s="slab-press-regular"),t==="slab-duo"&&(s="slab-duo-regular"),t==="slab-press-duo"&&(s="slab-press-duo-regular"),t==="thumbprint"&&(s="thumbprint-light"),t==="utility"&&(s="utility-semibold"),t==="utility-duo"&&(s="utility-duo-semibold"),t==="utility-fill"&&(s="utility-fill-semibold"),t==="whiteboard"&&(s="whiteboard-semibold"),t==="mosaic"&&(s="mosaic-solid"),t==="pixel"&&(s="pixel-regular"),t==="vellum"&&(s="vellum-solid"),t==="classic"&&(n==="thin"&&(s="thin"),n==="light"&&(s="light"),n==="regular"&&(s="regular"),n==="solid"&&(s="solid")),t==="duotone"&&(n==="thin"&&(s="duotone-thin"),n==="light"&&(s="duotone-light"),n==="regular"&&(s="duotone-regular"),n==="solid"&&(s="duotone")),t==="sharp"&&(n==="thin"&&(s="sharp-thin"),n==="light"&&(s="sharp-light"),n==="regular"&&(s="sharp-regular"),n==="solid"&&(s="sharp-solid")),t==="sharp-duotone"&&(n==="thin"&&(s="sharp-duotone-thin"),n==="light"&&(s="sharp-duotone-light"),n==="regular"&&(s="sharp-duotone-regular"),n==="solid"&&(s="sharp-duotone-solid")),t==="brands"&&(s="brands"),s}function c8(e,t,n){const s=em(e,t,n),r=i8();if(r)return`${r}/${s}/${e}.svg`;const i=a8();return i.length>0?`https://ka-p.fontawesome.com/releases/v${Ku}/svgs/${s}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${Ku}/svgs/${s}/${e}.svg`}var l8={name:"default",resolver:(e,t,n)=>c8(e,t||Li(),n||tm()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){const n=t.family||Li(),{variant:s}=t;if(n==="duotone"||n==="sharp-duotone"||n==="notdog-duo"||n==="notdog"&&s==="duo-solid"||n==="jelly-duo"||n==="jelly"&&s==="duo-regular"||n==="utility-duo"||n==="slab-duo"||n==="slab-press-duo"||n==="thumbprint"){const r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),o=r.find(a=>a.hasAttribute("opacity"));if(!i||!o)return;if(i.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&o){const a=o.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},u8=l8;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var h8={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function d8(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Ur={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Zu=new Map,f8={name:"system",resolver:(e,t="classic",n="solid")=>{const s=a=>{var l;const c=((l=a==null?void 0:a[n])==null?void 0:l[e])??(Ur[n]??Ur.solid)[e]??Ur.regular[e]??Ur.regular["circle-question"];return c?d8(c):""},r=em(e,Li(),tm()),i=h8[r];if(!i)return s();let o=Zu.get(r);return o||(o=i().then(a=>a.default,()=>{}),Zu.set(r,o)),o.then(s)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},p8=f8;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var m8=[u8,p8],nm=new Set;function g8(e){nm.add(e)}function v8(e){nm.delete(e)}function Po(e){return m8.find(t=>t.name===e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const b8=(e,t)=>(e==null?void 0:e._$litType$)!==void 0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Os=Symbol(),Gr=Symbol(),Ro,$o=new Map,Mt=class extends Wn{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{var s;let n;if(t!=null&&t.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=en`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;const r=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(r,this),this.svg}try{if(n=await fetch(e,{mode:"cors"}),!n.ok)return n.status===410?Os:Gr}catch{return Gr}try{const r=document.createElement("div");r.innerHTML=await n.text();const i=r.firstElementChild;if(((s=i==null?void 0:i.tagName)==null?void 0:s.toLowerCase())!=="svg")return Os;Ro||(Ro=new DOMParser);const a=Ro.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return a?(a.part.add("svg"),document.adoptNode(a)):Os}catch{return Os}}}connectedCallback(){super.connectedCallback(),g8(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),v8(this)}async getIconSource(){const e=Po(this.library),t=this.family||Li();if(this.name&&e){const n=this.canvas==="auto"||this.autoWidth;let s;try{s=await e.resolver(this.name,t,this.variant,n)}catch{s=void 0}return{url:s,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){var o;const{url:e,fromLibrary:t}=await this.getIconSource(),n=t?Po(this.library):void 0;if(!e){this.svg=null;return}let s=$o.get(e);s||(s=this.resolveIcon(e,n),$o.set(e,s));const r=await s;r===Gr&&$o.delete(e);const i=await this.getIconSource();if(e===i.url){if(b8(r)){this.svg=r;return}switch(r){case Gr:case Os:this.svg=null,this.dispatchEvent(new e8);break;default:this.svg=r.cloneNode(!0),(o=n==null?void 0:n.mutator)==null||o.call(n,this.svg,this),this.dispatchEvent(new n8)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){var s,r;super.updated(e);const t=Po(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const n=(s=this.shadowRoot)==null?void 0:s.querySelector("svg");n&&((r=t==null?void 0:t.mutator)==null||r.call(t,n,this))}render(){return this.hasUpdated?this.svg:en`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Mt.css=s8;I([Es()],Mt.prototype,"svg",2);I([N({reflect:!0})],Mt.prototype,"name",2);I([N({reflect:!0})],Mt.prototype,"family",2);I([N({reflect:!0})],Mt.prototype,"variant",2);I([N({reflect:!0})],Mt.prototype,"canvas",2);I([N({attribute:"auto-width",type:Boolean,reflect:!0})],Mt.prototype,"autoWidth",2);I([N({attribute:"swap-opacity",type:Boolean,reflect:!0})],Mt.prototype,"swapOpacity",2);I([N()],Mt.prototype,"src",2);I([N()],Mt.prototype,"label",2);I([N({reflect:!0})],Mt.prototype,"library",2);I([N({type:Number,reflect:!0})],Mt.prototype,"rotate",2);I([N({type:String,reflect:!0})],Mt.prototype,"flip",2);I([N({type:String,reflect:!0})],Mt.prototype,"animation",2);I([on("label")],Mt.prototype,"handleLabelChange",1);I([on(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Mt.prototype,"setIcon",1);Mt=I([ks("wa-icon")],Mt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var y8=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sm=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yt=class extends ne{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){pl(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(e){if(super.updated(e),e.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has("disabled")||e.has("forceDisabled")){const t=this.disabled||this.forceDisabled;this.customStates.set("disabled",t),this.setAttribute("aria-disabled",t?"true":"false"),t?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return en`
      <span part="control" class="control">
        ${this.checked?en`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};Yt.css=[sm,ml,y8];I([Es()],Yt.prototype,"checked",2);I([Es()],Yt.prototype,"forceDisabled",2);I([N({reflect:!0})],Yt.prototype,"value",2);I([N({reflect:!0})],Yt.prototype,"appearance",2);I([N({reflect:!0})],Yt.prototype,"size",2);I([on("size")],Yt.prototype,"handleSizeChange",1);I([N({type:Boolean})],Yt.prototype,"disabled",2);Yt=I([ks("wa-radio")],Yt);var eh;(eh=Yt.disableWarning)==null||eh.call(Yt,"change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var w8=xe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _8=(e={})=>{let{validationElement:t,validationProperty:n}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),n||(n="value");const s={observedAttributes:["required"],message:t==null?void 0:t.validationMessage,checkValidity(r){const i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[n]&&(i.message=typeof s.message=="function"?s.message(r):s.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return s};let C8="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",x8=(e=21)=>{let t="",n=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=C8[n[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function S8(e=""){return`${e}${x8()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ct=class extends ne{constructor(){super(),this.hasSlotController=new Hp(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{const t=e.target.closest("wa-radio");if(!t||t.disabled||t.forceDisabled||this.disabled)return;const n=this.value;this.value=t.value,t.checked=!0;const s=this.getAllRadios();for(const r of s)t!==r&&(r.checked=!1,r.setAttribute("tabindex","-1"));this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const e=[_8({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:S8("__wa-radio")})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e=="number"&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){pl(this.localName,this.size)}get validationTarget(){const e=this.querySelector(":is(wa-radio):not([disabled])");if(e)return e}updated(e){(e.has("disabled")||e.has("size")||e.has("value")||e.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const e=this.getAllRadios();if(e.forEach((t,n)=>{this.size&&t.setAttribute("size",this.size),t.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),t.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),t.toggleAttribute("data-wa-radio-first",n===0),t.toggleAttribute("data-wa-radio-inner",n!==0&&n!==e.length-1),t.toggleAttribute("data-wa-radio-last",n===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async t=>{await t.updateComplete,t.value===this.value?t.checked=!0:t.checked=!1})),this.disabled)e.forEach(t=>{t.tabIndex=-1});else{const t=e.filter(s=>!s.disabled),n=t.find(s=>s.checked);t.length>0&&(n?t.forEach(s=>{s.tabIndex=s.checked?0:-1}):t.forEach((s,r)=>{s.tabIndex=r===0?0:-1})),e.filter(s=>s.disabled).forEach(s=>{s.tabIndex=-1})}}handleKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)||this.disabled)return;const t=this.getAllRadios().filter(a=>!a.disabled);if(t.length<=0)return;e.preventDefault();const n=this.value,s=t.find(a=>a.checked)??t[0],r=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1;let i=t.indexOf(s)+r;i||(i=0),i<0&&(i=t.length-1),i>t.length-1&&(i=0);const o=t.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=t[i].value,t[i].checked=!0,o?t[i].shadowRoot.querySelector("button").focus():(t[i].setAttribute("tabindex","0"),t[i].focus()),this.value!==n&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;const t=this.getAllRadios(),n=t.find(i=>i.checked&&!i.disabled),s=t.find(i=>!i.disabled),r=n||s;r&&r.focus(e)}render(){const e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),n=this.label?!0:!!e,s=this.hint?!0:!!t;return en`
      <fieldset
        part="form-control"
        class=${ai({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":n})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${ai({label:!0,"has-label":n})}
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
          class=${ai({"has-slotted":s})}
          aria-hidden=${s?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Ct.css=[ml,sm,w8];Ct.shadowRootOptions={...ne.shadowRootOptions,delegatesFocus:!0};I([fl("slot:not([name])")],Ct.prototype,"defaultSlot",2);I([N()],Ct.prototype,"label",2);I([N({attribute:"hint"})],Ct.prototype,"hint",2);I([N({reflect:!0})],Ct.prototype,"name",2);I([N({type:Boolean})],Ct.prototype,"disabled",2);I([N({reflect:!0})],Ct.prototype,"orientation",2);I([Es()],Ct.prototype,"value",1);I([N({attribute:"value",reflect:!0})],Ct.prototype,"defaultValue",2);I([N({reflect:!0})],Ct.prototype,"size",2);I([on("size")],Ct.prototype,"handleSizeChange",1);I([N({type:Boolean,reflect:!0})],Ct.prototype,"required",2);I([N({type:Boolean,attribute:"with-label"})],Ct.prototype,"withLabel",2);I([N({type:Boolean,attribute:"with-hint"})],Ct.prototype,"withHint",2);Ct=I([ks("wa-radio-group")],Ct);var nh;(nh=Ct.disableWarning)==null||nh.call(Ct,"change-in-update");const A8=!1;d5(window,A8);const Ps={C:0,"B#":0,"C#":1,Db:1,D:2,"D#":3,Eb:3,E:4,Fb:4,"E#":5,F:5,"F#":6,Gb:6,G:7,"G#":8,Ab:8,A:9,"A#":10,Bb:10,B:11,Cb:11},Qu=e=>Object.keys(e).sort((t,n)=>(Ps[t]-Ps.A+12)%12-(Ps[n]-Ps.A+12)%12),Hr=["C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"],za=Object.values(br).flat(),T8=new Map(za.map(e=>[e.extension,e])),Bo=new Map,At=e=>`data:image/svg+xml,${encodeURIComponent(p4(e,{attributes:{xmlns:"http://www.w3.org/2000/svg"}}).html.join(""))}`,k8={list:At(E4),magnifyingGlass:At(v4),ellipsisVertical:At(w4),rotate:At(m4),rightLeft:At(T4),circleHalfStroke:At(_4),xmark:At(k4),circleInfo:At(O4),hand:At(x4),handPointRight:At(S4),key:At(b4),keyboard:At(L4),squareCheck:At(C4),compass:At(F4),guitar:At(A4),sound:At(I4),minus:At(g4),plus:At(M4),trash:At(y4)},E8={unreadable:"My chords could not be read from browser storage. Your saved chords have not been changed.",damaged:"The saved My chords are damaged. Use the trash button in My chords to reset them."},M8=[{value:"gCEA",label:"Standard"},{value:"aDF#B",label:"D-Tuning"},{value:"DGBE",label:"Baritone"}];let Yr=0;vd.data("data",()=>{let e,t;return{toolbar:"explore",keySelectionReturnToolbar:"home",returnToolbar:"explore",finderReturnToolbar:"explore",comparisonReturnToolbar:"explore",tuningReturnToolbar:"home",soundMuted:!1,fretboardVisible:!0,mychordsIds:[],mychordsError:null,draggedChord:null,dragTarget:null,touchChordDrag:null,pointerChordDrag:null,suppressChordClick:!1,icons:k8,settings:{scale:"Major",key:"C",dots:[5,7,10],theme:"default",leftHanded:!1,stringVariation:!0},comparison:{key:"Bb",scale:"Major"},comparisonInitialized:!1,selectedCategory:"Basic",selectedTuning:"gCEA",tuningOptions:M8,selectedFinder:"Chords",finderCMajor:!1,selectedChord:null,selectedChordMode:null,comparisonSelectedChord:null,chordSelectionLevel:0,selectedFrets:[null,null,null,null],selectedScaleFrets:[[],[],[],[]],selectedFinderScale:null,finderChords:[],scales:Ef,tunings:Br,chordTypes:br,chordIndices:$4,scaleChordSuggestions:ov,init(){this.readMychords(),this.onStorageChange=({key:n})=>{(n===gc||n===null)&&this.readMychords()},window.addEventListener("storage",this.onStorageChange)},destroy(){window.removeEventListener("storage",this.onStorageChange),this.cancelChordTouch(),this.finishChordPointer()},openMychords(){this.returnToolbar=this.toolbar,this.toolbar="mychords",this.mychordsError&&this.readMychords()},closeMychords(){this.toolbar=this.returnToolbar},openKeySelection(){this.keySelectionReturnToolbar=this.toolbar,this.toolbar="keys"},openFinder(){this.toolbar!=="chordfinder"&&(this.finderReturnToolbar=this.toolbar,this.toolbar="chordfinder")},openTuning(){this.toolbar!=="tunings"&&(this.tuningReturnToolbar=this.toolbar,this.toolbar="tunings")},closeTuning(){this.toolbar=this.tuningReturnToolbar},mychordsId(n){return vi(n)},get mychordsErrorMessage(){return E8[this.mychordsError]??""},get mychordsCount(){return this.mychordsError?"!":this.mychordsIds.length},get mychordsButtonLabel(){const n=this.mychordsIds.length;return`Open My chords (${this.mychordsError?"unavailable":`${n} ${n===1?"chord":"chords"}`})`},readMychords(){try{this.mychordsIds=U4(window.localStorage),this.mychordsError=null}catch(n){console.error("Unable to load My chords from local storage:",n),this.mychordsError=n instanceof SyntaxError?"damaged":"unreadable"}return!this.mychordsError},alertMychords(n){setTimeout(()=>window.alert(n))},canChangeMychords(){return this.readMychords()?!0:(this.alertMychords(this.mychordsErrorMessage),!1)},saveMychordsIds(n){const s=kf(n);try{G4(window.localStorage,s)}catch(r){console.error("Unable to save My chords to local storage:",r),this.alertMychords("Unable to save My chords. Your change has not been kept.");return}this.mychordsIds=s,this.mychordsError=null},addMychordsChord(n){if(!this.canChangeMychords())return;const s=H4(this.mychordsIds,n);s!==this.mychordsIds&&this.saveMychordsIds(s)},addMychordsId(n){const s=wa(n);if(!s){console.error("Unable to add an invalid chord ID to My chords:",n);return}this.addMychordsChord({root:Hr[s.rootPitchClass],type:s.type})},removeMychordsChord(n){if(!this.canChangeMychords())return;const s=Y4(this.mychordsIds,n);s.length!==this.mychordsIds.length&&this.saveMychordsIds(s)},reorderMychordsChord(n,s,r){if(!this.canChangeMychords())return;const i=X4(this.mychordsIds,n,s,r);i!==this.mychordsIds&&this.saveMychordsIds(i)},...Z4,get activeChordDragPreview(){var n,s;return(n=this.touchChordDrag)!=null&&n.active?this.touchChordDrag:(s=this.pointerChordDrag)!=null&&s.active?this.pointerChordDrag:null},get explorerDropAction(){var n;return this.mychordsIds.includes((n=this.draggedChord)==null?void 0:n.id)?"remove":"add"},dropChordOnMychords(n){if(!(!this.draggedChord||this.toolbar!=="mychords")){if(!this.canChangeMychords()){this.dragTarget=null;return}if(this.draggedChord.source==="mychords")this.reorderMychordsChord(this.draggedChord.id,n);else{const s=!this.mychordsIds.includes(this.draggedChord.id);this.addMychordsId(this.draggedChord.id),s&&this.draggedChord.id!==n&&this.reorderMychordsChord(this.draggedChord.id,n,!1)}this.dragTarget=null}},get tuning(){return hv(Br[this.selectedTuning])},get selectedFretCount(){return this.selectedFrets.filter(n=>n!==null).length},get selectedFretPitchClasses(){return[...new Set(this.selectedFrets.flatMap((n,s)=>n===null?[]:[(this.noteIndex(this.tuning[s])+n)%12]))]},get selectedScalePitchClasses(){return[...new Set(this.selectedScaleFrets.flatMap((n,s)=>n.map(r=>(this.noteIndex(this.tuning[s])+r)%12)))]},get finderScales(){return iv(this.selectedScalePitchClasses)},get activeFinderScale(){if(!this.selectedFinderScale)return null;const{key:n,scale:s}=this.selectedFinderScale,r=this.scales[s][n],i=this.selectedScalePitchClasses,o=r.map(a=>this.noteIndex(a));return i.length>=3&&i.every(a=>o.includes(a))?{key:n,scale:s,notes:r}:null},get findingScales(){return this.toolbar==="chordfinder"&&this.selectedFinder==="Scales"},get showChordCategories(){return this.toolbar!=="home"&&this.toolbar!=="mychords"&&!this.findingScales},get displayedChords(){if(this.toolbar==="mychords")return this.mychordsChords;if(this.toolbar==="chordfinder")return this.findingScales?[]:P4(this.finderChords,this.selectedCategory);const n=this.comparingScales,s=JSON.stringify([this.selectedCategory,this.selectedTuning,this.settings.scale,this.scaleKey,n,n?this.comparison.scale:null,n?this.comparisonKey:null]);return s!==e&&(t=n?B4(this.chordsForScale(this.scaleNotes,this.settings.scale),this.chordsForScale(this.comparisonNotes,this.comparison.scale)):this.primaryChords,e=s),t},get mychordsChords(){return this.mychordsIds.flatMap(n=>{const s=wa(n);if(!s)return[];const r=Hr[s.rootPitchClass],i=T8.get(s.type);if(!i)return[];const o=r+i.extension,a=this.getChordShapes(r,i),c=this.getChordShapeIndex(o);return[{name:o,root:r,type:i.extension,intervals:i.intervals,shape:a[c]??a[0]??null,mychordsId:n}]})},get hasSelectedChordInCurrentMode(){return this.comparingScales?this.comparisonSelectedChord!==null&&this.displayedChords.some(n=>n.name===this.comparisonSelectedChord):this.selectedChord!==null&&this.selectedChordMode==="chordfinder"==(this.toolbar==="chordfinder")&&this.displayedChords.some(n=>n.name===this.selectedChord)},get activeSelectedChord(){return this.comparingScales?this.comparisonSelectedChord:this.selectedChord},get availableScales(){return Object.keys(this.scales)},get availableKeys(){return Qu(this.scales[this.settings.scale])},get comparisonKeys(){return Qu(this.scales[this.comparison.scale])},get chordCategories(){return[...Object.keys(this.chordTypes),"All"]},get selectedChordIndex(){return this.hasSelectedChordInCurrentMode?this.displayedChords.findIndex(n=>n.name===this.activeSelectedChord):-1},get selectedChordShape(){var n;return((n=this.displayedChords.find(s=>s.name===this.activeSelectedChord))==null?void 0:n.shape)??null},get selectedChordPitchClasses(){const n=this.displayedChords.find(r=>r.name===this.activeSelectedChord);if(!n)return[];const s=this.noteIndex(n.root);return n.intervals.map(r=>(s+r)%12)},get selectedChordTonePitchClasses(){return[...new Set(this.selectedChordPitchClasses)]},get scaleKey(){return this.keyForScale(this.settings)},get comparisonKey(){return this.keyForScale(this.comparison)},get comparingScales(){return this.toolbar==="comparison-keys"||this.toolbar==="comparison-scales"},get scaleNotes(){return this.scales[this.settings.scale][this.scaleKey]},get referenceNotes(){return this.toolbar==="chordfinder"&&this.finderCMajor?this.scales.Major.C:this.scaleNotes},get scaleIndices(){return this.scaleNotes.map(n=>this.noteIndex(n))},get comparisonNotes(){return this.scales[this.comparison.scale][this.comparisonKey]},get comparisonIndices(){return this.comparisonNotes.map(n=>this.noteIndex(n))},noteIndex(n){return Ps[n]},keyForScale(n){const s=this.scales[n.scale];if(n.key in s)return n.key;const r=this.noteIndex(n.key);return Object.keys(s).find(i=>this.noteIndex(i)===r)},openComparison(n){this.comparisonInitialized||(this.comparison={key:this.settings.key,scale:this.settings.scale},this.comparisonInitialized=!0),this.comparisonReturnToolbar=this.toolbar,this.toolbar=n},swapScales(){const n={key:this.settings.key,scale:this.settings.scale};this.settings.key=this.comparison.key,this.settings.scale=this.comparison.scale,this.comparison=n,this.comparisonSelectedChord=null,this.clearSelectedChordIfUnavailable()},toggleSound(){this.soundMuted=!this.soundMuted,this.soundMuted&&(Yr++,ri())},preview(n,s){if(this.soundMuted)return;const r=++Yr;ri(),n&&Ou().then(()=>{if(r===Yr)return s(n)}).catch(i=>console.error("Unable to play notes:",i))},prepareAudio(){this.soundMuted||Ou().catch(n=>console.error("Unable to start audio:",n))},selectKey(n){const s=n!==this.scaleKey;s&&(this.comparisonSelectedChord=null),this.settings.key=n,s&&this.clearSelectedChordIfUnavailable(),this.previewScale()},selectScale(n){const s=n!==this.settings.scale;s&&(this.comparisonSelectedChord=null),this.settings.scale=n,s&&this.clearSelectedChordIfUnavailable(),this.previewScale()},clearSelectedChordIfUnavailable(){this.selectedChord!==null&&!this.chordsForScale(this.scaleNotes,this.settings.scale,"All").some(n=>n.name===this.selectedChord)&&(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0)},selectComparisonKey(n){n!==this.comparisonKey&&(this.comparisonSelectedChord=null),this.comparison.key=n,this.previewComparison()},selectComparisonScale(n){n!==this.comparison.scale&&(this.comparisonSelectedChord=null),this.comparison.scale=n,this.previewComparison()},selectTuning(n){if(n===this.selectedTuning)return;Yr++,ri();const s=this.tuning;this.selectedTuning=n,s.some((r,i)=>r!==this.tuning[i])&&(this.selectedChord=null,this.selectedChordMode=null,this.comparisonSelectedChord=null,this.chordSelectionLevel=0,this.selectedFrets=Array(this.tuning.length).fill(null),this.selectedScaleFrets=Array.from({length:this.tuning.length},()=>[]),this.selectedFinderScale=null,this.finderChords=[]),this.previewTuning()},previewTuning(){this.preview(Br[this.selectedTuning],Mo)},previewScale(){this.preview(cu(this.scaleNotes),Mo)},previewComparison(){this.preview(cu(this.comparisonNotes),Mo)},previewChord(n){this.preview(n.shape?av(n.shape,Br[this.selectedTuning]):null,s=>h5(s,this.settings.stringVariation))},get notesPerString(){const n=this.findingScales&&this.activeFinderScale?this.activeFinderScale.notes:this.referenceNotes,s=n.map(i=>this.noteIndex(i)),r=this.comparingScales&&this.hasSelectedChordInCurrentMode?this.selectedChordShape:null;return this.tuning.map((i,o)=>{const a=this.noteIndex(i);return Array.from({length:13},(c,l)=>{const u=(a+l)%12,h=s.indexOf(u);return h===-1&&(r==null?void 0:r[o])===l?this.comparisonNotes.find(d=>this.noteIndex(d)===u)??Hr[u]:h===-1?"":n[h]})}).reverse()},isInScale(n,s){const i=(this.noteIndex(this.tuning[n])+s)%12;return this.referenceNotes.some(o=>this.noteIndex(o)===i)},isInSelectedChord(n,s){var i;if(!this.hasSelectedChordInCurrentMode)return!1;if(this.comparingScales||this.chordSelectionLevel===1)return((i=this.selectedChordShape)==null?void 0:i[n])===s;if(this.chordSelectionLevel!==2)return!1;const r=this.noteIndex(this.tuning[n]);return this.selectedChordPitchClasses.includes((r+s)%12)},chordToneClass(n,s){const r=n.indexOf(s);return r>=0&&r<4?`note${r}`:""},selectedChordToneClass(n,s){if(!this.isInSelectedChord(n,s))return"";const r=this.noteIndex(this.tuning[n]);return this.chordToneClass(this.selectedChordTonePitchClasses,(r+s)%12)},getFretNoteClasses(n,s){var o;if(this.findingScales){const a=this.isInScale(n,s),c=(this.noteIndex(this.tuning[n])+s)%12,l=this.activeFinderScale,u=l==null?void 0:l.notes.some(h=>this.noteIndex(h)===c);return{"in-scale":!l&&a,"scale-reference":!l&&a,"found-scale":u,selected:this.selectedScaleFrets[n].includes(s)}}if(this.comparingScales){const a=(this.noteIndex(this.tuning[n])+s)%12,c=this.scaleIndices.includes(a),l=this.comparisonIndices.includes(a),u=this.hasSelectedChordInCurrentMode,h=u&&((o=this.selectedChordShape)==null?void 0:o[n])===s;return{"comparison-primary":c&&!l,"comparison-secondary":l&&!c,"comparison-overlap":c&&l,"comparison-chord":h,"scale-reference":u&&!h&&(c||l)}}const r=this.isInScale(n,s),i=this.selectedChordToneClass(n,s);return{"in-scale":r,"scale-reference":r&&(this.toolbar==="chordfinder"||this.hasSelectedChordInCurrentMode),"in-chord":this.isInSelectedChord(n,s),selected:this.toolbar==="chordfinder"&&!this.hasSelectedChordInCurrentMode&&this.selectedFrets[n]===s,...i?{[i]:!0}:{}}},chordDiagramSvg(n){if(!n.shape)return"";const s=this.noteIndex(n.root),r=[...new Set(n.intervals.map(o=>(s+o)%12))],i=n.shape.map((o,a)=>{if(o<0)return;const c=(this.noteIndex(this.tuning[a])+o)%12;return r.indexOf(c)});return sv(n.shape,i)},selectChord(n){const s=this.selectedChord!==n.name||!this.hasSelectedChordInCurrentMode;this.selectedChord=n.name,this.selectedChordMode=this.toolbar==="chordfinder"?"chordfinder":"normal",this.chordSelectionLevel=1,s&&this.previewChord(n)},toggleFinderScale(n){var s,r;this.selectedFinderScale=((s=this.activeFinderScale)==null?void 0:s.key)===n.key&&((r=this.activeFinderScale)==null?void 0:r.scale)===n.scale?null:{key:n.key,scale:n.scale}},isEquivalentFinderScale(n){const s=this.activeFinderScale;return s!==null&&(s.key!==n.key||s.scale!==n.scale)&&rv(s.notes,n.notes)},applyFinderScale(){const n=this.activeFinderScale;n&&((n.key!==this.scaleKey||n.scale!==this.settings.scale)&&(this.comparisonSelectedChord=null),this.settings.key=n.key,this.settings.scale=n.scale,this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0,this.toolbar="explore",this.previewScale())},handleFretClick(n,s){if(["explore","keys","scales","tunings"].includes(this.toolbar)&&(this.selectedFrets=Array(this.tuning.length).fill(null),this.selectedScaleFrets=Array.from({length:this.tuning.length},()=>[]),this.selectedFinderScale=null,this.finderChords=[],this.selectedChordMode==="chordfinder"&&(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0),this.openFinder()),this.findingScales){const r=this.selectedScaleFrets[n];this.selectedScaleFrets[n]=r.includes(s)?r.filter(i=>i!==s):[...r,s],this.activeFinderScale||(this.selectedFinderScale=null)}else this.toolbar==="chordfinder"&&(this.selectedFrets[n]=this.selectedFrets[n]===s?null:s,this.finderChords=this.findChordsForSelectedNotes(),this.selectedChordMode==="chordfinder"&&!this.finderChords.some(r=>r.name===this.selectedChord)&&(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0))},toggleChord(n){if(this.comparingScales){this.comparisonSelectedChord===n.name?this.comparisonSelectedChord=null:(this.comparisonSelectedChord=n.name,this.previewChord(n));return}this.selectedChord!==n.name||!this.hasSelectedChordInCurrentMode?this.selectChord(n):this.chordSelectionLevel===1?this.chordSelectionLevel=2:(this.selectedChord=null,this.selectedChordMode=null,this.chordSelectionLevel=0)},handleChordKeydown(n,s){var a;if(n.key.toLowerCase()==="f"&&this.toolbar!=="mychords"&&!this.comparingScales){const c=this.displayedChords.find(l=>l.name===s);c&&this.addMychordsChord(c),n.preventDefault();return}if(this.toolbar==="mychords"){const c=this.displayedChords.find(u=>u.name===s),l=c?vi(c):null;if(l&&(n.key==="Delete"||n.key==="Backspace")){this.removeMychordsChord(l),n.preventDefault();return}if(l&&n.altKey&&["ArrowLeft","ArrowRight"].includes(n.key)){n.preventDefault();const h=this.mychordsIds.indexOf(l)+(n.key==="ArrowRight"?1:-1),d=this.mychordsIds[h];d&&this.reorderMychordsChord(l,d,n.key==="ArrowRight");return}}const r=this.displayedChords,i=r.findIndex(c=>c.name===s);let o;switch(n.key){case" ":case"Enter":n.preventDefault(),this.toggleChord(r[i]);return;case"ArrowDown":case"ArrowRight":o=(i+1)%r.length;break;case"ArrowUp":case"ArrowLeft":o=(i-1+r.length)%r.length;break;case"Home":o=0;break;case"End":o=r.length-1;break;default:return}n.preventDefault(),this.comparingScales?this.previewChord(r[o]):this.selectChord(r[o]),(a=n.currentTarget.parentElement.querySelectorAll(".chord")[o])==null||a.focus()},getChordShapes(n,s){const r=JSON.stringify([this.tuning,n,s.intervals]);return Bo.has(r)||Bo.set(r,j4({tuning:this.tuning,root:n,intervals:s.intervals})),Bo.get(r)},getChordShapeIndex(n){return["gCEA","GCEA"].includes(this.selectedTuning)?this.chordIndices[n]??0:0},findChordsForSelectedNotes(){if(this.selectedFretCount<2)return[];const n=new Set(this.selectedFretPitchClasses),s=new Set(this.scaleIndices),r=this.scaleChordSuggestions[this.settings.scale],i=new Set(this.scaleNotes.flatMap((a,c)=>{const l=this.noteIndex(a),u=r==null?void 0:r[c];return za.flatMap(h=>(u?u.includes(h.extension):h.intervals.every(f=>s.has((l+f)%12)))?[`${l}:${h.extension}`]:[])}));return Hr.flatMap(a=>{const c=this.noteIndex(a);return za.flatMap(l=>{const u=[...new Set(l.intervals.map(m=>(c+m)%12))];if(!Tf(u,n))return[];const h=a+l.extension,d=this.getChordShapes(a,l),f=this.getChordShapeIndex(h),p=d[f]??d[0]??null;return[{chord:{name:h,root:a,type:l.extension,intervals:l.intervals,shape:p},matchRank:V4(p,this.selectedFrets,u,n),inScale:i.has(`${c}:${l.extension}`)}]})}).sort((a,c)=>c.matchRank-a.matchRank||Number(c.inScale)-Number(a.inScale)).map(({chord:a})=>a)},get primaryChords(){return this.chordsForScale(this.scaleNotes,this.settings.scale)},chordsForScale(n,s,r=this.selectedCategory){const i=r==="All"?Object.values(this.chordTypes):[this.chordTypes[r]],o=new Set(n.map(c=>this.noteIndex(c))),a=this.scaleChordSuggestions[s];return n.flatMap((c,l)=>{const u=this.noteIndex(c),h=a==null?void 0:a[l];return i.flatMap(d=>d.flatMap(f=>{if(!(h?h.includes(f.extension):f.intervals.every(_=>o.has((u+_)%12))))return[];const m=c+f.extension,g=this.getChordShapes(c,f);if(!g.length)return[];const v=this.getChordShapeIndex(m);return[{name:m,root:c,type:f.extension,intervals:f.intervals,shape:g[v]??g[0]??null}]}))})}}});vd.start();
