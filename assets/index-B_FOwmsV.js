(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))f(h);new MutationObserver(h=>{for(const y of h)if(y.type==="childList")for(const v of y.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&f(v)}).observe(document,{childList:!0,subtree:!0});function g(h){const y={};return h.integrity&&(y.integrity=h.integrity),h.referrerPolicy&&(y.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?y.credentials="include":h.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function f(h){if(h.ep)return;h.ep=!0;const y=g(h);fetch(h.href,y)}})();const bd="modulepreload",Sd=function(s,r){return new URL(s,r).href},O4={},xd=function(r,g,f){let h=Promise.resolve();if(g&&g.length>0){let j=function(E){return Promise.all(E.map(d=>Promise.resolve(d).then(M=>({status:"fulfilled",value:M}),M=>({status:"rejected",reason:M}))))};const v=document.getElementsByTagName("link"),b=document.querySelector("meta[property=csp-nonce]"),S=b?.nonce||b?.getAttribute("nonce");h=j(g.map(E=>{if(E=Sd(E,f),E in O4)return;O4[E]=!0;const d=E.endsWith(".css"),M=d?'[rel="stylesheet"]':"";if(f)for(let R=v.length-1;R>=0;R--){const B=v[R];if(B.href===E&&(!d||B.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${E}"]${M}`))return;const H=document.createElement("link");if(H.rel=d?"stylesheet":bd,d||(H.as="script"),H.crossOrigin="",H.href=E,S&&H.setAttribute("nonce",S),document.head.appendChild(H),d)return new Promise((R,B)=>{H.addEventListener("load",R),H.addEventListener("error",()=>B(new Error(`Unable to preload CSS for ${E}`)))})}))}function y(v){const b=new Event("vite:preloadError",{cancelable:!0});if(b.payload=v,window.dispatchEvent(b),!b.defaultPrevented)throw v}return h.then(v=>{for(const b of v||[])b.status==="rejected"&&y(b.reason);return r().catch(y)})};var qc={exports:{}},bu={};var C4;function jd(){if(C4)return bu;C4=1;var s=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function g(f,h,y){var v=null;if(y!==void 0&&(v=""+y),h.key!==void 0&&(v=""+h.key),"key"in h){y={};for(var b in h)b!=="key"&&(y[b]=h[b])}else y=h;return h=y.ref,{$$typeof:s,type:f,key:v,ref:h!==void 0?h:null,props:y}}return bu.Fragment=r,bu.jsx=g,bu.jsxs=g,bu}var D4;function Td(){return D4||(D4=1,qc.exports=jd()),qc.exports}var i=Td(),kc={exports:{}},Su={},Bc={exports:{}},Yc={};var w4;function zd(){return w4||(w4=1,(function(s){function r(k,K){var J=k.length;k.push(K);t:for(;0<J;){var St=J-1>>>1,vt=k[St];if(0<h(vt,K))k[St]=K,k[J]=vt,J=St;else break t}}function g(k){return k.length===0?null:k[0]}function f(k){if(k.length===0)return null;var K=k[0],J=k.pop();if(J!==K){k[0]=J;t:for(var St=0,vt=k.length,Wt=vt>>>1;St<Wt;){var Zt=2*(St+1)-1,Ft=k[Zt],x=Zt+1,U=k[x];if(0>h(Ft,J))x<vt&&0>h(U,Ft)?(k[St]=U,k[x]=J,St=x):(k[St]=Ft,k[Zt]=J,St=Zt);else if(x<vt&&0>h(U,J))k[St]=U,k[x]=J,St=x;else break t}}return K}function h(k,K){var J=k.sortIndex-K.sortIndex;return J!==0?J:k.id-K.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var y=performance;s.unstable_now=function(){return y.now()}}else{var v=Date,b=v.now();s.unstable_now=function(){return v.now()-b}}var S=[],j=[],E=1,d=null,M=3,H=!1,R=!1,B=!1,L=!1,tt=typeof setTimeout=="function"?setTimeout:null,V=typeof clearTimeout=="function"?clearTimeout:null,ut=typeof setImmediate<"u"?setImmediate:null;function ot(k){for(var K=g(j);K!==null;){if(K.callback===null)f(j);else if(K.startTime<=k)f(j),K.sortIndex=K.expirationTime,r(S,K);else break;K=g(j)}}function it(k){if(B=!1,ot(k),!R)if(g(S)!==null)R=!0,st||(st=!0,Tt());else{var K=g(j);K!==null&&rt(it,K.startTime-k)}}var st=!1,F=-1,P=5,G=-1;function bt(){return L?!0:!(s.unstable_now()-G<P)}function gt(){if(L=!1,st){var k=s.unstable_now();G=k;var K=!0;try{t:{R=!1,B&&(B=!1,V(F),F=-1),H=!0;var J=M;try{e:{for(ot(k),d=g(S);d!==null&&!(d.expirationTime>k&&bt());){var St=d.callback;if(typeof St=="function"){d.callback=null,M=d.priorityLevel;var vt=St(d.expirationTime<=k);if(k=s.unstable_now(),typeof vt=="function"){d.callback=vt,ot(k),K=!0;break e}d===g(S)&&f(S),ot(k)}else f(S);d=g(S)}if(d!==null)K=!0;else{var Wt=g(j);Wt!==null&&rt(it,Wt.startTime-k),K=!1}}break t}finally{d=null,M=J,H=!1}K=void 0}}finally{K?Tt():st=!1}}}var Tt;if(typeof ut=="function")Tt=function(){ut(gt)};else if(typeof MessageChannel<"u"){var at=new MessageChannel,et=at.port2;at.port1.onmessage=gt,Tt=function(){et.postMessage(null)}}else Tt=function(){tt(gt,0)};function rt(k,K){F=tt(function(){k(s.unstable_now())},K)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(k){k.callback=null},s.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<k?Math.floor(1e3/k):5},s.unstable_getCurrentPriorityLevel=function(){return M},s.unstable_next=function(k){switch(M){case 1:case 2:case 3:var K=3;break;default:K=M}var J=M;M=K;try{return k()}finally{M=J}},s.unstable_requestPaint=function(){L=!0},s.unstable_runWithPriority=function(k,K){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var J=M;M=k;try{return K()}finally{M=J}},s.unstable_scheduleCallback=function(k,K,J){var St=s.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?St+J:St):J=St,k){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=J+vt,k={id:E++,callback:K,priorityLevel:k,startTime:J,expirationTime:vt,sortIndex:-1},J>St?(k.sortIndex=J,r(j,k),g(S)===null&&k===g(j)&&(B?(V(F),F=-1):B=!0,rt(it,J-St))):(k.sortIndex=vt,r(S,k),R||H||(R=!0,st||(st=!0,Tt()))),k},s.unstable_shouldYield=bt,s.unstable_wrapCallback=function(k){var K=M;return function(){var J=M;M=K;try{return k.apply(this,arguments)}finally{M=J}}}})(Yc)),Yc}var R4;function Nd(){return R4||(R4=1,Bc.exports=zd()),Bc.exports}var Lc={exports:{}},ft={};var U4;function Ed(){if(U4)return ft;U4=1;var s=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),f=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),y=Symbol.for("react.consumer"),v=Symbol.for("react.context"),b=Symbol.for("react.forward_ref"),S=Symbol.for("react.suspense"),j=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),d=Symbol.for("react.activity"),M=Symbol.for("react.view_transition"),H=Symbol.iterator;function R(x){return x===null||typeof x!="object"?null:(x=H&&x[H]||x["@@iterator"],typeof x=="function"?x:null)}var B={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,tt={};function V(x,U,Q){this.props=x,this.context=U,this.refs=tt,this.updater=Q||B}V.prototype.isReactComponent={},V.prototype.setState=function(x,U){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,U,"setState")},V.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function ut(){}ut.prototype=V.prototype;function ot(x,U,Q){this.props=x,this.context=U,this.refs=tt,this.updater=Q||B}var it=ot.prototype=new ut;it.constructor=ot,L(it,V.prototype),it.isPureReactComponent=!0;var st=Array.isArray;function F(){}var P={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function bt(x,U,Q){var $=Q.ref;return{$$typeof:s,type:x,key:U,ref:$!==void 0?$:null,props:Q}}function gt(x,U){return bt(x.type,U,x.props)}function Tt(x){return typeof x=="object"&&x!==null&&x.$$typeof===s}function at(x){var U={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(Q){return U[Q]})}var et=/\/+/g;function rt(x,U){return typeof x=="object"&&x!==null&&x.key!=null?at(""+x.key):U.toString(36)}function k(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(F,F):(x.status="pending",x.then(function(U){x.status==="pending"&&(x.status="fulfilled",x.value=U)},function(U){x.status==="pending"&&(x.status="rejected",x.reason=U)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function K(x,U,Q,$,dt){var zt=typeof x;(zt==="undefined"||zt==="boolean")&&(x=null);var Mt=!1;if(x===null)Mt=!0;else switch(zt){case"bigint":case"string":case"number":Mt=!0;break;case"object":switch(x.$$typeof){case s:case r:Mt=!0;break;case E:return Mt=x._init,K(Mt(x._payload),U,Q,$,dt)}}if(Mt)return dt=dt(x),Mt=$===""?"."+rt(x,0):$,st(dt)?(Q="",Mt!=null&&(Q=Mt.replace(et,"$&/")+"/"),K(dt,U,Q,"",function(It){return It})):dt!=null&&(Tt(dt)&&(dt=gt(dt,Q+(dt.key==null||x&&x.key===dt.key?"":(""+dt.key).replace(et,"$&/")+"/")+Mt)),U.push(dt)),1;Mt=0;var Z=$===""?".":$+":";if(st(x))for(var lt=0;lt<x.length;lt++)$=x[lt],zt=Z+rt($,lt),Mt+=K($,U,Q,zt,dt);else if(lt=R(x),typeof lt=="function")for(x=lt.call(x),lt=0;!($=x.next()).done;)$=$.value,zt=Z+rt($,lt++),Mt+=K($,U,Q,zt,dt);else if(zt==="object"){if(typeof x.then=="function")return K(k(x),U,Q,$,dt);throw U=String(x),Error("Objects are not valid as a React child (found: "+(U==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":U)+"). If you meant to render a collection of children, use an array instead.")}return Mt}function J(x,U,Q){if(x==null)return x;var $=[],dt=0;return K(x,$,"","",function(zt){return U.call(Q,zt,dt++)}),$}function St(x){if(x._status===-1){var U=x._result,Q=U();Q.then(function($){(x._status===0||x._status===-1)&&(x._status=1,x._result=$,Q.status===void 0&&(Q.status="fulfilled",Q.value=$))},function($){(x._status===0||x._status===-1)&&(x._status=2,x._result=$,Q.status===void 0&&(Q.status="rejected",Q.reason=$))}),x._status===-1&&(x._status=0,x._result=Q)}if(x._status===1)return x._result.default;throw x._result}var vt=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var U=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(U))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)};function Wt(x){var U=P.T,Q={};Q.types=U!==null?U.types:null,P.T=Q;try{var $=x(),dt=P.S;dt!==null&&dt(Q,$),typeof $=="object"&&$!==null&&typeof $.then=="function"&&$.then(F,vt)}catch(zt){vt(zt)}finally{U!==null&&Q.types!==null&&(U.types=Q.types),P.T=U}}function Zt(x){var U=P.T;if(U!==null){var Q=U.types;Q===null?U.types=[x]:Q.indexOf(x)===-1&&Q.push(x)}else Wt(Zt.bind(null,x))}var Ft={map:J,forEach:function(x,U,Q){J(x,function(){U.apply(this,arguments)},Q)},count:function(x){var U=0;return J(x,function(){U++}),U},toArray:function(x){return J(x,function(U){return U})||[]},only:function(x){if(!Tt(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return ft.Activity=d,ft.Children=Ft,ft.Component=V,ft.Fragment=g,ft.Profiler=h,ft.PureComponent=ot,ft.StrictMode=f,ft.Suspense=S,ft.ViewTransition=M,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ft.__COMPILER_RUNTIME={__proto__:null,c:function(x){return P.H.useMemoCache(x)}},ft.addTransitionType=Zt,ft.cache=function(x){return function(){return x.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(x,U,Q){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var $=L({},x.props),dt=x.key;if(U!=null)for(zt in U.key!==void 0&&(dt=""+U.key),U)!G.call(U,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&U.ref===void 0||($[zt]=U[zt]);var zt=arguments.length-2;if(zt===1)$.children=Q;else if(1<zt){for(var Mt=Array(zt),Z=0;Z<zt;Z++)Mt[Z]=arguments[Z+2];$.children=Mt}return bt(x.type,dt,$)},ft.createContext=function(x){return x={$$typeof:v,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:y,_context:x},x},ft.createElement=function(x,U,Q){var $,dt={},zt=null;if(U!=null)for($ in U.key!==void 0&&(zt=""+U.key),U)G.call(U,$)&&$!=="key"&&$!=="__self"&&$!=="__source"&&(dt[$]=U[$]);var Mt=arguments.length-2;if(Mt===1)dt.children=Q;else if(1<Mt){for(var Z=Array(Mt),lt=0;lt<Mt;lt++)Z[lt]=arguments[lt+2];dt.children=Z}if(x&&x.defaultProps)for($ in Mt=x.defaultProps,Mt)dt[$]===void 0&&(dt[$]=Mt[$]);return bt(x,zt,dt)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(x){return{$$typeof:b,render:x}},ft.isValidElement=Tt,ft.lazy=function(x){return{$$typeof:E,_payload:{_status:-1,_result:x},_init:St}},ft.memo=function(x,U){return{$$typeof:j,type:x,compare:U===void 0?null:U}},ft.startTransition=Wt,ft.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ft.use=function(x){return P.H.use(x)},ft.useActionState=function(x,U,Q){return P.H.useActionState(x,U,Q)},ft.useCallback=function(x,U){return P.H.useCallback(x,U)},ft.useContext=function(x){return P.H.useContext(x)},ft.useDebugValue=function(){},ft.useDeferredValue=function(x,U){return P.H.useDeferredValue(x,U)},ft.useEffect=function(x,U){return P.H.useEffect(x,U)},ft.useEffectEvent=function(x){return P.H.useEffectEvent(x)},ft.useId=function(){return P.H.useId()},ft.useImperativeHandle=function(x,U,Q){return P.H.useImperativeHandle(x,U,Q)},ft.useInsertionEffect=function(x,U){return P.H.useInsertionEffect(x,U)},ft.useLayoutEffect=function(x,U){return P.H.useLayoutEffect(x,U)},ft.useMemo=function(x,U){return P.H.useMemo(x,U)},ft.useOptimistic=function(x,U){return P.H.useOptimistic(x,U)},ft.useReducer=function(x,U,Q){return P.H.useReducer(x,U,Q)},ft.useRef=function(x){return P.H.useRef(x)},ft.useState=function(x){return P.H.useState(x)},ft.useSyncExternalStore=function(x,U,Q){return P.H.useSyncExternalStore(x,U,Q)},ft.useTransition=function(){return P.H.useTransition()},ft.version="19.3.1",ft}var H4;function $c(){return H4||(H4=1,Lc.exports=Ed()),Lc.exports}var Gc={exports:{}},pe={};var q4;function Md(){if(q4)return pe;q4=1;var s=$c();function r(E){var d="https://react.dev/errors/"+E;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var M=2;M<arguments.length;M++)d+="&args[]="+encodeURIComponent(arguments[M])}return"Minified React error #"+E+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(){}var f={d:{f:g,r:function(){throw Error(r(522))},D:g,C:g,L:g,m:g,X:g,S:g,M:g},p:0,findDOMNode:null},h=Symbol.for("react.portal"),y=Symbol.for("react.recoverable"),v=Symbol.for("react.optimistic_key");function b(E,d,M){var H=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:H==null?null:H===v?v:""+H,children:E,containerInfo:d,implementation:M}}var S=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function j(E,d){if(E==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=f,pe.browser=function(E){return{$$typeof:y,_reason:E}},pe.createPortal=function(E,d){var M=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(r(299));return b(E,d,null,M)},pe.flushSync=function(E){var d=S.T,M=f.p;try{if(S.T=null,f.p=2,E)return E()}finally{S.T=d,f.p=M,f.d.f()}},pe.preconnect=function(E,d){typeof E=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,f.d.C(E,d))},pe.prefetchDNS=function(E){typeof E=="string"&&f.d.D(E)},pe.preinit=function(E,d){if(typeof E=="string"&&d&&typeof d.as=="string"){var M=d.as,H=j(M,d.crossOrigin),R=typeof d.integrity=="string"?d.integrity:void 0,B=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;M==="style"?f.d.S(E,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:H,integrity:R,fetchPriority:B}):M==="script"&&f.d.X(E,{crossOrigin:H,integrity:R,fetchPriority:B,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},pe.preinitModule=function(E,d){if(typeof E=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var M=j(d.as,d.crossOrigin);f.d.M(E,{crossOrigin:M,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0})}}else d==null&&f.d.M(E)},pe.preload=function(E,d){if(typeof E=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var M=d.as,H=j(M,d.crossOrigin);f.d.L(E,M,{crossOrigin:H,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},pe.preloadModule=function(E,d){if(typeof E=="string")if(d){var M=j(d.as,d.crossOrigin);f.d.m(E,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:M,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0})}else f.d.m(E)},pe.requestFormReset=function(E){f.d.r(E)},pe.unstable_batchedUpdates=function(E,d){return E(d)},pe.useFormState=function(E,d,M){return S.H.useFormState(E,d,M)},pe.useFormStatus=function(){return S.H.useHostTransitionStatus()},pe.version="19.3.1",pe}var k4;function _d(){if(k4)return Gc.exports;k4=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(r){console.error(r)}}return s(),Gc.exports=Md(),Gc.exports}var B4;function Ad(){if(B4)return Su;B4=1;var s=Nd(),r=$c(),g=_d();function f(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function y(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function v(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function b(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function S(t){if(y(t)!==t)throw Error(f(188))}function j(t){var e=t.alternate;if(!e){if(e=y(t),e===null)throw Error(f(188));return e!==t?null:t}for(var n=t,l=e;;){var a=n.return;if(a===null)break;var u=a.alternate;if(u===null){if(l=a.return,l!==null){n=l;continue}break}if(a.child===u.child){for(u=a.child;u;){if(u===n)return S(a),t;if(u===l)return S(a),e;u=u.sibling}throw Error(f(188))}if(n.return!==l.return)n=a,l=u;else{for(var c=!1,o=a.child;o;){if(o===n){c=!0,n=a,l=u;break}if(o===l){c=!0,l=a,n=u;break}o=o.sibling}if(!c){for(o=u.child;o;){if(o===n){c=!0,n=u,l=a;break}if(o===l){c=!0,l=u,n=a;break}o=o.sibling}if(!c)throw Error(f(189))}}if(n.alternate!==l)throw Error(f(190))}if(n.tag!==3)throw Error(f(188));return n.stateNode.current===n?t:e}function E(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=E(t),e!==null)return e;t=t.sibling}return null}function d(t,e,n,l,a,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,l,a,u)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&d(t.child,e,n,l,a,u))return!0;t=t.sibling}return!1}function M(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function H(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function R(t){var e=[null,null],n=M(t);return n===null||B(e,t,n.child,{foundSelf:!1}),e}function B(t,e,n,l){for(;n!==null;){if(n===e)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&B(t,e,n.child,l))return!0;n=n.sibling}return!1}function L(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(f(559))}}var tt=null,V=null;function ut(t,e,n){return t===n?!0:t===e?(tt=t,!0):!1}function ot(t,e,n){return t===n?(V=t,!1):t===e?(V!==null&&(tt=t),!0):!1}function it(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function st(t,e,n){for(var l=0,a=t;a;a=n(a))l++;a=0;for(var u=e;u;u=n(u))a++;for(;0<l-a;)t=n(t),l--;for(;0<a-l;)e=n(e),a--;for(;l--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var F=Object.assign,P=Symbol.for("react.element"),G=Symbol.for("react.transitional.element"),bt=Symbol.for("react.portal"),gt=Symbol.for("react.fragment"),Tt=Symbol.for("react.strict_mode"),at=Symbol.for("react.profiler"),et=Symbol.for("react.consumer"),rt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),Wt=Symbol.for("react.activity"),Zt=Symbol.for("react.legacy_hidden"),Ft=Symbol.for("react.memo_cache_sentinel"),x=Symbol.for("react.view_transition"),U=Symbol.for("react.recoverable"),Q=Symbol.iterator;function $(t){return t===null||typeof t!="object"?null:(t=Q&&t[Q]||t["@@iterator"],typeof t=="function"?t:null)}var dt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case gt:return"Fragment";case at:return"Profiler";case Tt:return"StrictMode";case K:return"Suspense";case J:return"SuspenseList";case Wt:return"Activity";case x:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case bt:return"Portal";case rt:return t.displayName||"Context";case et:return(t._context.displayName||"Context")+".Consumer";case k:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:zt(t.type)||"Memo";case vt:e=t._payload,t=t._init;try{return zt(t(e))}catch{}}return null}var Mt=Array.isArray,Z=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,lt=g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It={pending:!1,data:null,method:null,action:null},ht=[],Vt=-1;function ae(t){return{current:t}}function Rt(t){0>Vt||(t.current=ht[Vt],ht[Vt]=null,Vt--)}function _t(t,e){Vt++,ht[Vt]=t.current,t.current=e}var ce=ae(null),Ne=ae(null),Pt=ae(null),Rl=ae(null);function C(t,e){switch(_t(Pt,e),_t(Ne,t),_t(ce,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?B3(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=B3(e),t=Y3(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Rt(ce),_t(ce,t)}function Ot(){Rt(ce),Rt(Ne),Rt(Pt)}function Dt(t){var e=t.memoizedState;e!==null&&(xa._currentValue=e.memoizedState,_t(Rl,t)),e=ce.current;var n=Y3(e,t.type);e!==n&&(_t(Ne,t),_t(ce,n))}function Ie(t){Ne.current===t&&(Rt(ce),Rt(Ne)),Rl.current===t&&(Rt(Rl),xa._currentValue=It)}var a1,u2;function Hn(t){if(a1===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);a1=e&&e[1]||"",u2=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+a1+t+u2}var u1=!1;function i1(t,e){if(!t||u1)return"";u1=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var w=function(){throw Error()};if(Object.defineProperty(w.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(w,[])}catch(Y){var T=Y}Reflect.construct(t,[],w)}else{try{w.call()}catch(Y){T=Y}w=!1;try{var A=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),w=!0,new t}finally{w&&(A!==void 0?Object.defineProperty(t.prototype,"props",A):delete t.prototype.props)}}}else{try{throw Error()}catch(Y){T=Y}(w=t())&&typeof w.catch=="function"&&w.catch(function(){})}}catch(Y){if(Y&&T&&typeof Y.stack=="string")return[Y.stack,T.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),c=u[0],o=u[1];if(c&&o){var m=c.split(`
`),N=o.split(`
`);for(a=l=0;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;for(;a<N.length&&!N[a].includes("DetermineComponentFrameRoot");)a++;if(l===m.length||a===N.length)for(l=m.length-1,a=N.length-1;1<=l&&0<=a&&m[l]!==N[a];)a--;for(;1<=l&&0<=a;l--,a--)if(m[l]!==N[a]){if(l!==1||a!==1)do if(l--,a--,0>a||m[l]!==N[a]){var O=`
`+m[l].replace(" at new "," at ");return t.displayName&&O.includes("<anonymous>")&&(O=O.replace("<anonymous>",t.displayName)),O}while(1<=l&&0<=a);break}}}finally{u1=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Hn(n):""}function Tr(t,e){switch(t.tag){case 26:case 27:case 5:return Hn(t.type);case 16:return Hn("Lazy");case 13:return t.child!==e&&e!==null?Hn("Suspense Fallback"):Hn("Suspense");case 19:return Hn("SuspenseList");case 0:case 15:return i1(t.type,!1);case 11:return i1(t.type.render,!1);case 1:return i1(t.type,!0);case 31:return Hn("Activity");case 30:return Hn("ViewTransition");default:return""}}function i2(t){try{var e="",n=null;do e+=Tr(t,n),n=t,t=t.return;while(t);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var c1=Object.prototype.hasOwnProperty,s1=s.unstable_scheduleCallback,f1=s.unstable_cancelCallback,zr=s.unstable_shouldYield,Nr=s.unstable_requestPaint,De=s.unstable_now,Er=s.unstable_getCurrentPriorityLevel,c2=s.unstable_ImmediatePriority,s2=s.unstable_UserBlockingPriority,Tu=s.unstable_NormalPriority,Mr=s.unstable_LowPriority,f2=s.unstable_IdlePriority,_r=s.log,Ar=s.unstable_setDisableYieldValue,Ea=null,we=null;function qn(t){if(typeof _r=="function"&&Ar(t),we&&typeof we.setStrictMode=="function")try{we.setStrictMode(Ea,t)}catch{}}var Re=Math.clz32?Math.clz32:Dr,Or=Math.log,Cr=Math.LN2;function Dr(t){return t>>>=0,t===0?32:31-(Or(t)/Cr|0)|0}var zu=256,Nu=262144,Eu=4194304;function rl(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Mu(t,e,n){var l=t.pendingLanes;if(l===0)return 0;var a=0,u=t.suspendedLanes,c=t.pingedLanes;t=t.warmLanes;var o=l&134217727;return o!==0?(l=o&~u,l!==0?a=rl(l):(c&=o,c!==0?a=rl(c):n||(n=o&~t,n!==0&&(a=rl(n))))):(o=l&~u,o!==0?a=rl(o):c!==0?a=rl(c):n||(n=l&~t,n!==0&&(a=rl(n)))),a===0?0:e!==0&&e!==a&&(e&u)===0&&(u=a&-a,n=e&-e,u>=n||u===32&&(n&4194048)!==0)?e:a}function Ma(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function o2(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var l=31-Re(n),a=1<<l;e|=t[l],n&=~a}return e}function wr(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function r2(){var t=Eu;return Eu<<=1,(Eu&62914560)===0&&(Eu=4194304),t}function o1(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function _a(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Rr(t,e,n,l,a,u){var c=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,m=t.expirationTimes,N=t.hiddenUpdates;for(n=c&~n;0<n;){var O=31-Re(n),w=1<<O;o[O]=0,m[O]=-1;var T=N[O];if(T!==null)for(N[O]=null,O=0;O<T.length;O++){var A=T[O];A!==null&&(A.lane&=-536870913)}n&=~w}l!==0&&d2(t,l,0),u!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=u&~(c&~e))}function d2(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var l=31-Re(e);t.entangledLanes|=e,t.entanglements[l]=t.entanglements[l]|1073741824|n&261930}function v2(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var l=31-Re(n),a=1<<l;a&e|t[l]&e&&(t[l]|=e),n&=~a}}function h2(t,e){var n=e&-e;return n=(n&42)!==0?1:r1(n),(n&(t.suspendedLanes|e))!==0?0:n}function r1(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function d1(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function m2(){var t=lt.p;return t!==0?t:(t=window.event,t===void 0?32:T4(t.type))}function y2(t,e){var n=lt.p;try{return lt.p=t,e()}finally{lt.p=n}}var bn=Math.random().toString(36).slice(2),de="__reactFiber$"+bn,Ee="__reactProps$"+bn,Ul="__reactContainer$"+bn,g2="__reactEvents$"+bn,Ur="__reactListeners$"+bn,Hr="__reactHandles$"+bn,p2="__reactResources$"+bn,Aa="__reactMarker$"+bn,_u="__reactLoad$"+bn;function Au(t){delete t[de],delete t[Ee],delete t[Ur],delete t[Hr]}function dl(t){var e;if(e=t[de])return e;for(var n=t.parentNode;n;){if(e=n[Ul]||n[de]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=l4(t);t!==null;){if(n=t[de])return n;t=l4(t)}return e}t=n,n=t.parentNode}return null}function Hl(t){if(t=t[de]||t[Ul]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Oa(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(f(33))}function ql(t){var e=t[p2];return e||(e=t[p2]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function se(t){t[Aa]=!0}function b2(t){t[_u]=void 0}var S2=new Set,x2={};function vl(t,e){kl(t,e),kl(t+"Capture",e)}function kl(t,e){for(x2[t]=e,t=0;t<e.length;t++)S2.add(e[t])}var qr=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),j2={},T2={};function kr(t){return c1.call(T2,t)?!0:c1.call(j2,t)?!1:qr.test(t)?T2[t]=!0:(j2[t]=!0,!1)}var Ct=!1;function z2(){var t=Ct;return Ct=!1,t}function Ou(t,e,n){if(kr(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function Cu(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function Sn(t,e,n,l){if(l===null)t.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,l)}}function Ue(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function N2(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Br(t,e,n){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,u=l.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(c){n=""+c,u.call(this,c)}}),Object.defineProperty(t,e,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function v1(t){if(!t._valueTracker){var e=N2(t)?"checked":"value";t._valueTracker=Br(t,e,""+t[e])}}function E2(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),l="";return t&&(l=N2(t)?t.checked?"true":"false":t.value),t=l,t!==n?(e.setValue(t),!0):!1}var Yr=/[\n"\\]/g;function Qe(t){return t.replace(Yr,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function h1(t,e,n,l,a,u,c,o){t.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.type=c:t.removeAttribute("type"),e!=null?c==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ue(e)):t.value!==""+Ue(e)&&(t.value=""+Ue(e)):c!=="submit"&&c!=="reset"||t.removeAttribute("value"),e!=null?c==="number"&&t.value==e?m1(t,Ue(t.value)):m1(t,Ue(e)):n!=null?m1(t,Ue(n)):l!=null&&t.removeAttribute("value"),a==null&&u!=null&&(t.defaultChecked=!!u),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Ue(o):t.removeAttribute("name")}function M2(t,e,n,l,a,u,c,o){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){v1(t);return}n=n!=null?""+Ue(n):"",e=e!=null?""+Ue(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=o?t.checked:!!l,t.defaultChecked=!!l,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.name=c),v1(t)}function m1(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Bl(t,e,n,l){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&l&&(t[n].defaultSelected=!0)}else{for(n=""+Ue(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,l&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function _2(t,e,n){if(e!=null&&(e=""+Ue(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Ue(n):""}function A2(t,e,n,l){if(e==null){if(l!=null){if(n!=null)throw Error(f(92));if(Mt(l)){if(1<l.length)throw Error(f(93));l=l[0]}n=l}n==null&&(n=""),e=n}n=Ue(e),t.defaultValue=n,l=t.textContent,l===n&&l!==""&&l!==null&&(t.value=l),v1(t)}function Yl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Lr=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function O2(t,e,n){var l=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":l?t.setProperty(e,n):typeof n!="number"||n===0||Lr.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function C2(t,e,n){if(e!=null&&typeof e!="object")throw Error(f(62));if(t=t.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="",Ct=!0);for(var a in e)l=e[a],e.hasOwnProperty(a)&&n[a]!==l&&(O2(t,a,l),Ct=!0)}else for(var u in e)e.hasOwnProperty(u)&&O2(t,u,e[u])}function y1(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gr=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Qr=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Du(t){return Qr.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function cn(){}var g1=null;function p1(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ll=null,Gl=null;function D2(t){var e=Hl(t);if(e&&(t=e.stateNode)){var n=t[Ee]||null;t:switch(t=e.stateNode,e.type){case"input":if(h1(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qe(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var l=n[e];if(l!==t&&l.form===t.form){var a=l[Ee]||null;if(!a)throw Error(f(90));h1(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)l=n[e],l.form===t.form&&E2(l)}break t;case"textarea":_2(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Bl(t,!!n.multiple,e,!1)}}}var b1=!1;function w2(t,e,n){if(b1)return t(e,n);b1=!0;try{var l=t(e);return l}finally{if(b1=!1,(Ll!==null||Gl!==null)&&(Di(),Ll&&(e=Ll,t=Gl,Gl=Ll=null,D2(e),t)))for(e=0;e<t.length;e++)D2(t[e])}}function Ca(t,e){var n=t.stateNode;if(n===null)return null;var l=n[Ee]||null;if(l===null)return null;n=l[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(f(231,e,typeof n));return n}var xn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),S1=!1;if(xn)try{var Da={};Object.defineProperty(Da,"passive",{get:function(){S1=!0}}),window.addEventListener("test",Da,Da),window.removeEventListener("test",Da,Da)}catch{S1=!1}var kn=null,x1=null,wu=null;function R2(){if(wu)return wu;var t,e=x1,n=e.length,l,a="value"in kn?kn.value:kn.textContent,u=a.length;for(t=0;t<n&&e[t]===a[t];t++);var c=n-t;for(l=1;l<=c&&e[n-l]===a[u-l];l++);return wu=a.slice(t,1<l?1-l:void 0)}function Ru(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Uu(){return!0}function U2(){return!1}function xe(t){function e(n,l,a,u,c){this._reactName=n,this._targetInst=a,this.type=l,this.nativeEvent=u,this.target=c,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(u):u[o]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Uu:U2,this.isPropagationStopped=U2,this}return F(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Uu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Uu)},persist:function(){},isPersistent:Uu}),e}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hu=xe(Bn),wa=F({},Bn,{view:0,detail:0}),Vr=xe(wa),j1,T1,Ra,qu=F({},wa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:N1,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ra&&(Ra&&t.type==="mousemove"?(j1=t.screenX-Ra.screenX,T1=t.screenY-Ra.screenY):T1=j1=0,Ra=t),j1)},movementY:function(t){return"movementY"in t?t.movementY:T1}}),H2=xe(qu),Xr=F({},qu,{dataTransfer:0}),Zr=xe(Xr),Kr=F({},wa,{relatedTarget:0}),z1=xe(Kr),Jr=F({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0}),Wr=xe(Jr),Fr=F({},Bn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$r=xe(Fr),Ir=F({},Bn,{data:0}),q2=xe(Ir),Pr={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},t5={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},e5={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function n5(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=e5[t])?!!e[t]:!1}function N1(){return n5}var l5=F({},wa,{key:function(t){if(t.key){var e=Pr[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ru(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?t5[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:N1,charCode:function(t){return t.type==="keypress"?Ru(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ru(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),a5=xe(l5),u5=F({},qu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),k2=xe(u5),i5=F({},Bn,{submitter:0}),c5=xe(i5),s5=F({},wa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:N1}),f5=xe(s5),o5=F({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0}),r5=xe(o5),d5=F({},qu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),v5=xe(d5),h5=F({},Bn,{newState:0,oldState:0,source:0}),m5=xe(h5),y5=[9,13,27,32],E1=xn&&"CompositionEvent"in window,Ua=null;xn&&"documentMode"in document&&(Ua=document.documentMode);var g5=xn&&"TextEvent"in window&&!Ua,B2=xn&&(!E1||Ua&&8<Ua&&11>=Ua),Y2=" ",L2=!1;function G2(t,e){switch(t){case"keyup":return y5.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Q2(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ql=!1;function p5(t,e){switch(t){case"compositionend":return Q2(e);case"keypress":return e.which!==32?null:(L2=!0,Y2);case"textInput":return t=e.data,t===Y2&&L2?null:t;default:return null}}function b5(t,e){if(Ql)return t==="compositionend"||!E1&&G2(t,e)?(t=R2(),wu=x1=kn=null,Ql=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return B2&&e.locale!=="ko"?null:e.data;default:return null}}var S5={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function V2(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!S5[t.type]:e==="textarea"}function X2(t,e,n,l){Ll?Gl?Gl.push(l):Gl=[l]:Ll=l,e=ki(e,"onChange"),0<e.length&&(n=new Hu("onChange","change",null,n,l),t.push({event:n,listeners:e}))}var Ha=null,qa=null;function x5(t){w3(t,0)}function ku(t){var e=Oa(t);if(E2(e))return t}function Z2(t,e){if(t==="change")return e}var K2=!1;if(xn){var M1;if(xn){var _1="oninput"in document;if(!_1){var J2=document.createElement("div");J2.setAttribute("oninput","return;"),_1=typeof J2.oninput=="function"}M1=_1}else M1=!1;K2=M1&&(!document.documentMode||9<document.documentMode)}function W2(){Ha&&(Ha.detachEvent("onpropertychange",F2),qa=Ha=null)}function F2(t){if(t.propertyName==="value"&&ku(qa)){var e=[];X2(e,qa,t,p1(t)),w2(x5,e)}}function j5(t,e,n){t==="focusin"?(W2(),Ha=e,qa=n,Ha.attachEvent("onpropertychange",F2)):t==="focusout"&&W2()}function T5(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ku(qa)}function z5(t,e){if(t==="click")return ku(e)}function N5(t,e){if(t==="input"||t==="change")return ku(e)}function E5(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var He=typeof Object.is=="function"?Object.is:E5;function ka(t,e){if(He(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),l=Object.keys(e);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var a=n[l];if(!c1.call(e,a)||!He(t[a],e[a]))return!1}return!0}function A1(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function $2(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function I2(t,e){var n=$2(t);t=0;for(var l;n;){if(n.nodeType===3){if(l=t+n.textContent.length,t<=e&&l>=e)return{node:n,offset:e-t};t=l}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=$2(n)}}function P2(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?P2(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ts(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=A1(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=A1(t.document)}return e}function O1(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var M5=xn&&"documentMode"in document&&11>=document.documentMode,Vl=null,C1=null,Ba=null,D1=!1;function es(t,e,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;D1||Vl==null||Vl!==A1(l)||(l=Vl,"selectionStart"in l&&O1(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Ba&&ka(Ba,l)||(Ba=l,l=ki(C1,"onSelect"),0<l.length&&(e=new Hu("onSelect","select",null,e,n),t.push({event:e,listeners:l}),e.target=Vl)))}function hl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Xl={animationend:hl("Animation","AnimationEnd"),animationiteration:hl("Animation","AnimationIteration"),animationstart:hl("Animation","AnimationStart"),transitionrun:hl("Transition","TransitionRun"),transitionstart:hl("Transition","TransitionStart"),transitioncancel:hl("Transition","TransitionCancel"),transitionend:hl("Transition","TransitionEnd")},w1={},ns={};xn&&(ns=document.createElement("div").style,"AnimationEvent"in window||(delete Xl.animationend.animation,delete Xl.animationiteration.animation,delete Xl.animationstart.animation),"TransitionEvent"in window||delete Xl.transitionend.transition);function ml(t){if(w1[t])return w1[t];if(!Xl[t])return t;var e=Xl[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ns)return w1[t]=e[n];return t}var ls=ml("animationend"),as=ml("animationiteration"),us=ml("animationstart"),_5=ml("transitionrun"),A5=ml("transitionstart"),O5=ml("transitioncancel"),is=ml("transitionend"),cs=new Map,R1="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");R1.push("scrollEnd");function Pe(t,e){cs.set(t,e),vl(e,[t])}var C5=0;function jn(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=ln.identifierPrefix;var n=C5++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function ss(t){if(t==null||typeof t=="string")return t;var e=null,n=ra;if(n!==null)for(var l=0;l<n.length;l++){var a=t[n[l]];if(a!=null){if(a==="none")return"none";e=e==null?a:e+(" "+a)}}return e??t.default}function Tn(t,e){return t=ss(t),e=ss(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Bu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ve=[],Zl=0,U1=0;function Yu(){for(var t=Zl,e=U1=Zl=0;e<t;){var n=Ve[e];Ve[e++]=null;var l=Ve[e];Ve[e++]=null;var a=Ve[e];Ve[e++]=null;var u=Ve[e];if(Ve[e++]=null,l!==null&&a!==null){var c=l.pending;c===null?a.next=a:(a.next=c.next,c.next=a),l.pending=a}u!==0&&fs(n,a,u)}}function Lu(t,e,n,l){Ve[Zl++]=t,Ve[Zl++]=e,Ve[Zl++]=n,Ve[Zl++]=l,U1|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function H1(t,e,n,l){return Lu(t,e,n,l),Gu(t)}function yl(t,e){return Lu(t,null,null,e),Gu(t)}function fs(t,e,n){t.lanes|=n;var l=t.alternate;l!==null&&(l.lanes|=n);for(var a=!1,u=t.return;u!==null;)u.childLanes|=n,l=u.alternate,l!==null&&(l.childLanes|=n),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(a=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,a&&e!==null&&(a=31-Re(n),t=u.hiddenUpdates,l=t[a],l===null?t[a]=[e]:l.push(e),e.lane=n|536870912),u):null}function Gu(t){if(50<cu)throw cu=0,Ci=null,Error(f(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Kl={};function D5(t,e,n,l){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Me(t,e,n,l){return new D5(t,e,n,l)}function q1(t){return t=t.prototype,!(!t||!t.isReactComponent)}function zn(t,e){var n=t.alternate;return n===null?(n=Me(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function os(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Qu(t,e,n,l,a,u){var c=0;if(l=t,typeof l=="function")q1(l)&&(c=1);else if(typeof l=="string")c=id(t,n,ce.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(l){case Wt:return t=Me(31,n,e,a),t.elementType=Wt,t.lanes=u,t;case gt:return gl(n.children,a,u,e);case Tt:c=8,a|=24;break;case at:return t=Me(12,n,e,a|2),t.elementType=at,t.lanes=u,t;case K:return t=Me(13,n,e,a),t.elementType=K,t.lanes=u,t;case J:return t=Me(19,n,e,a),t.elementType=J,t.lanes=u,t;case Zt:case x:return t=a|32,t=Me(30,n,e,t),t.elementType=x,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case rt:c=10;break t;case et:c=9;break t;case k:c=11;break t;case St:c=14;break t;case vt:c=16,l=null;break t}c=29,n=Error(f(130,t===null?"null":typeof t,"")),l=null}return e=Me(c,n,e,a),e.elementType=t,e.type=l,e.lanes=u,e}function gl(t,e,n,l){return t=Me(7,t,l,e),t.lanes=n,t}function k1(t,e,n){return t=Me(6,t,null,e),t.lanes=n,t}function rs(t){var e=Me(18,null,null,0);return e.stateNode=t,e}function B1(t,e,n){return e=Me(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var ds=new WeakMap;function Xe(t,e){if(typeof t=="object"&&t!==null){var n=ds.get(t);return n!==void 0?n:(e={value:t,source:e,stack:i2(e)},ds.set(t,e),e)}return{value:t,source:e,stack:i2(e)}}var Jl=[],Wl=0,Vu=null,Ya=0,Ze=[],Ke=0,Yn=null,sn=1,fn="";function Nn(t,e){Jl[Wl++]=Ya,Jl[Wl++]=Vu,Vu=t,Ya=e}function vs(t,e,n){Ze[Ke++]=sn,Ze[Ke++]=fn,Ze[Ke++]=Yn,Yn=t;var l=sn;t=fn;var a=32-Re(l)-1;l&=~(1<<a),n+=1;var u=32-Re(e)+a;if(30<u){var c=a-a%5;u=(l&(1<<c)-1).toString(32),l>>=c,a-=c,sn=1<<32-Re(e)+a|n<<a|l,fn=u+t}else sn=1<<u|n<<a|l,fn=t}function Xu(t){t.return!==null&&(Nn(t,1),vs(t,1,0))}function Y1(t){for(;t===Vu;)Vu=Jl[--Wl],Jl[Wl]=null,Ya=Jl[--Wl],Jl[Wl]=null;for(;t===Yn;)Yn=Ze[--Ke],Ze[Ke]=null,fn=Ze[--Ke],Ze[Ke]=null,sn=Ze[--Ke],Ze[Ke]=null}function hs(t,e){Ze[Ke++]=sn,Ze[Ke++]=fn,Ze[Ke++]=Yn,sn=e.id,fn=e.overflow,Yn=t}var fe=null,Lt=null,pt=!1,Ln=null,Je=!1,L1=Error(f(519));function Gn(t){var e=Error(f(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw La(Xe(e,t)),L1}function ms(t){var e=t.stateNode,n=t.type,l=t.memoizedProps;switch(e[de]=t,e[Ee]=l,n){case"dialog":jt("cancel",e),jt("close",e);break;case"iframe":case"object":case"embed":jt("load",e);break;case"video":case"audio":for(n=0;n<fu.length;n++)jt(fu[n],e);break;case"source":jt("error",e);break;case"img":case"image":case"link":jt("error",e),jt("load",e);break;case"details":jt("toggle",e);break;case"input":jt("invalid",e),M2(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":jt("invalid",e);break;case"textarea":jt("invalid",e),A2(e,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||l.suppressHydrationWarning===!0||q3(e.textContent,n)?(l.popover!=null&&(jt("beforetoggle",e),jt("toggle",e)),l.onScroll!=null&&jt("scroll",e),l.onScrollEnd!=null&&jt("scrollend",e),l.onClick!=null&&(e.onclick=cn),e=!0):e=!1,e||Gn(t,!0)}function Zu(t){for(fe=t.return;fe;)switch(fe.tag){case 5:case 31:case 13:Je=!1;return;case 27:case 3:Je=!0;return;default:fe=fe.return}}function Fl(t){if(t!==fe)return!1;if(!pt)return Zu(t),pt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||gc(t.type,t.memoizedProps)),n=!n),n&&Lt&&Gn(t),Zu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(f(317));Lt=n4(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(f(317));Lt=n4(t)}else e===27?(e=Lt,al(t.type)?(t=Ec,Ec=null,Lt=t):Lt=e):Lt=fe?Fe(t.stateNode.nextSibling):null;return!0}function pl(){Lt=fe=null,pt=!1}function G1(){var t=Ln;return t!==null&&(Oe===null?Oe=t:Oe.push.apply(Oe,t),Ln=null),t}function La(t){Ln===null?Ln=[t]:Ln.push(t)}var Q1=ae(null),bl=null,En=null;function Qn(t,e,n){_t(Q1,e._currentValue),e._currentValue=n}function Mn(t){t._currentValue=Q1.current,Rt(Q1)}function Ku(t,e,n){for(;t!==null;){var l=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),t===n)break;t=t.return}}function V1(t,e,n,l){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var u=a.dependencies;if(u!==null){var c=a.child;u=u.firstContext;t:for(;u!==null;){var o=u;u=a;for(var m=0;m<e.length;m++)if(o.context===e[m]){u.lanes|=n,o=u.alternate,o!==null&&(o.lanes|=n),Ku(u.return,n,t),l||(c=null);break t}u=o.next}}else if(a.tag===18){if(c=a.return,c===null)throw Error(f(341));c.lanes|=n,u=c.alternate,u!==null&&(u.lanes|=n),Ku(c,n,t),c=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Ku(a.return,n,t),c=a.child,c=c!==null?c.sibling:null):c=a.child;if(c!==null)c.return=a;else for(c=a;c!==null;){if(c===t){c=null;break}if(a=c.sibling,a!==null){a.return=c.return,c=a;break}c=c.return}a=c}}function Sl(t,e,n,l){t=null;for(var a=e,u=!1;a!==null;){if(!u){if((a.flags&524288)!==0)u=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var c=a.alternate;if(c===null)throw Error(f(387));if(c=c.memoizedProps,c!==null){var o=a.type;He(a.pendingProps.value,c.value)||(t!==null?t.push(o):t=[o])}}else if(a===Rl.current){if(c=a.alternate,c===null)throw Error(f(387));c.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(xa):t=[xa])}a=a.return}return t!==null&&V1(e,t,n,l),e.flags|=262144,t!==null}function Ju(t){for(t=t.firstContext;t!==null;){if(!He(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function xl(t){bl=t,En=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function ve(t){return ys(bl,t)}function Wu(t,e){return bl===null&&xl(t),ys(t,e)}function ys(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},En===null){if(t===null)throw Error(f(308));En=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else En=En.next=e;return n}var w5=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,l){t.push(l)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},R5=s.unstable_scheduleCallback,U5=s.unstable_NormalPriority,te={$$typeof:rt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function X1(){return{controller:new w5,data:new Map,refCount:0}}function Ga(t){t.refCount--,t.refCount===0&&R5(U5,function(){t.controller.abort()})}function gs(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var l=e[t];n.indexOf(l)===-1&&n.push(l)}}}var Qa=null;function H5(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Va=null,Z1=0,jl=0,$l=null;function q5(t,e){if(Va===null){var n=Va=[];Z1=0,jl=sc(),$l={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Z1++,e.then(ps,ps),e}function ps(){if(--Z1===0&&(Qa=null,Va!==null)){$l!==null&&($l.status="fulfilled");var t=Va;Va=null,jl=0,$l=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function k5(t,e){var n=[],l={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){l.status="fulfilled",l.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(l.status="rejected",l.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),l}var bs=Z.S;Z.S=function(t,e){if(d3=De(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&q5(t,e),Qa!==null)for(var n=ma;n!==null;)gs(n,Qa),n=n.next;if(n=t.types,n!==null){for(var l=ma;l!==null;)gs(l,n),l=l.next;if(jl!==0){l=Qa,l===null&&(l=Qa=[]);for(var a=0;a<n.length;a++){var u=n[a];l.indexOf(u)===-1&&l.push(u)}}}bs!==null&&bs(t,e)};var Tl=ae(null);function K1(){var t=Tl.current;return t!==null?t:Yt.pooledCache}function Fu(t,e){e===null?_t(Tl,Tl.current):_t(Tl,e.pool)}function Ss(){var t=K1();return t===null?null:{parent:te._currentValue,pool:t}}var Il=Error(f(460)),J1=Error(f(474)),$u=Error(f(542)),Iu={then:function(){}};function xs(t){return t=t.status,t==="fulfilled"||t==="rejected"}function js(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(cn,cn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,zs(t),t===void 0&&!("reason"in e)?Error(f(600)):t;default:if(typeof e.status=="string")e.then(cn,cn);else{if(t=Yt,t!==null&&100<t.shellSuspendCounter)throw Error(f(482));t=e,t.status="pending",t.then(function(l){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=l}},function(l){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,zs(t),t}throw Nl=e,Il}}function zl(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Nl=n,Il):n}}var Nl=null;function Ts(){if(Nl===null)throw Error(f(459));var t=Nl;return Nl=null,t}function zs(t){if(t===Il||t===$u)throw Error(f(483))}var Pl=null,Xa=0;function Pu(t){var e=Xa;return Xa+=1,Pl===null&&(Pl=[]),js(Pl,t,e)}function Vn(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function ti(t,e){throw e.$$typeof===P?Error(f(525)):(t=Object.prototype.toString.call(e),Error(f(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Ns(t){function e(z,p){if(t){var _=z.deletions;_===null?(z.deletions=[p],z.flags|=16):_.push(p)}}function n(z,p){if(!t)return null;for(;p!==null;)e(z,p),p=p.sibling;return null}function l(z){for(var p=new Map;z!==null;)z.key===null?p.set(z.index,z):p.set(z.key,z),z=z.sibling;return p}function a(z,p){return z=zn(z,p),z.index=0,z.sibling=null,z}function u(z,p,_){return z.index=_,t?(_=z.alternate,_!==null?(_=_.index,_<p?(z.flags|=2,p):_):(z.flags|=134217730,p)):(z.flags|=1048576,p)}function c(z){return t&&z.alternate===null&&(z.flags|=134217730),z}function o(z,p,_,D){return p===null||p.tag!==6?(p=k1(_,z.mode,D),p.return=z,p):(p=a(p,_),p.return=z,p)}function m(z,p,_,D){var X=_.type;return X===gt?(z=O(z,p,_.props.children,D,_.key),Vn(z,_),z):p!==null&&(p.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===vt&&zl(X)===p.type)?(p=a(p,_.props),Vn(p,_),p.return=z,p):(p=Qu(_.type,_.key,_.props,null,z.mode,D),Vn(p,_),p.return=z,p)}function N(z,p,_,D){return p===null||p.tag!==4||p.stateNode.containerInfo!==_.containerInfo||p.stateNode.implementation!==_.implementation?(p=B1(_,z.mode,D),p.return=z,p):(p=a(p,_.children||[]),p.return=z,p)}function O(z,p,_,D,X){return p===null||p.tag!==7?(p=gl(_,z.mode,D,X),p.return=z,p):(p=a(p,_),p.return=z,p)}function w(z,p,_){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return p=k1(""+p,z.mode,_),p.return=z,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case G:return _=Qu(p.type,p.key,p.props,null,z.mode,_),Vn(_,p),_.return=z,_;case bt:return p=B1(p,z.mode,_),p.return=z,p;case vt:return p=zl(p),w(z,p,_)}if(Mt(p)||$(p))return p=gl(p,z.mode,_,null),p.return=z,p;if(typeof p.then=="function")return w(z,Pu(p),_);if(p.$$typeof===rt)return w(z,Wu(z,p),_);ti(z,p)}return null}function T(z,p,_,D){var X=p!==null?p.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return X!==null?null:o(z,p,""+_,D);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case G:return _.key===X?m(z,p,_,D):null;case bt:return _.key===X?N(z,p,_,D):null;case vt:return _=zl(_),T(z,p,_,D)}if(Mt(_)||$(_))return X!==null?null:O(z,p,_,D,null);if(typeof _.then=="function")return T(z,p,Pu(_),D);if(_.$$typeof===rt)return T(z,p,Wu(z,_),D);ti(z,_)}return null}function A(z,p,_,D,X){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return z=z.get(_)||null,o(p,z,""+D,X);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case G:return z=z.get(D.key===null?_:D.key)||null,m(p,z,D,X);case bt:return z=z.get(D.key===null?_:D.key)||null,N(p,z,D,X);case vt:return D=zl(D),A(z,p,_,D,X)}if(Mt(D)||$(D))return z=z.get(_)||null,O(p,z,D,X,null);if(typeof D.then=="function")return A(z,p,_,Pu(D),X);if(D.$$typeof===rt)return A(z,p,_,Wu(p,D),X);ti(p,D)}return null}function Y(z,p,_,D){for(var X=null,Et=null,nt=p,ct=p=0,le=null;nt!==null&&ct<_.length;ct++){nt.index>ct?(le=nt,nt=null):le=nt.sibling;var At=T(z,nt,_[ct],D);if(At===null){nt===null&&(nt=le);break}t&&nt&&At.alternate===null&&e(z,nt),p=u(At,p,ct),Et===null?X=At:Et.sibling=At,Et=At,nt=le}if(ct===_.length)return n(z,nt),pt&&Nn(z,ct),X;if(nt===null){for(;ct<_.length;ct++)nt=w(z,_[ct],D),nt!==null&&(p=u(nt,p,ct),Et===null?X=nt:Et.sibling=nt,Et=nt);return pt&&Nn(z,ct),X}for(nt=l(nt);ct<_.length;ct++)le=A(nt,z,ct,_[ct],D),le!==null&&(t&&(At=le.alternate,At!==null&&nt.delete(At.key===null?ct:At.key)),p=u(le,p,ct),Et===null?X=le:Et.sibling=le,Et=le);return t&&nt.forEach(function(fl){return e(z,fl)}),pt&&Nn(z,ct),X}function W(z,p,_,D){if(_==null)throw Error(f(151));for(var X=null,Et=null,nt=p,ct=p=0,le=null,At=_.next();nt!==null&&!At.done;ct++,At=_.next()){nt.index>ct?(le=nt,nt=null):le=nt.sibling;var fl=T(z,nt,At.value,D);if(fl===null){nt===null&&(nt=le);break}t&&nt&&fl.alternate===null&&e(z,nt),p=u(fl,p,ct),Et===null?X=fl:Et.sibling=fl,Et=fl,nt=le}if(At.done)return n(z,nt),pt&&Nn(z,ct),X;if(nt===null){for(;!At.done;ct++,At=_.next())At=w(z,At.value,D),At!==null&&(p=u(At,p,ct),Et===null?X=At:Et.sibling=At,Et=At);return pt&&Nn(z,ct),X}for(nt=l(nt);!At.done;ct++,At=_.next())At=A(nt,z,ct,At.value,D),At!==null&&(t&&(le=At.alternate,le!==null&&nt.delete(le.key===null?ct:le.key)),p=u(At,p,ct),Et===null?X=At:Et.sibling=At,Et=At);return t&&nt.forEach(function(pd){return e(z,pd)}),pt&&Nn(z,ct),X}function yt(z,p,_,D){if(typeof _=="object"&&_!==null&&_.type===gt&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case G:t:{for(var X=_.key;p!==null;){if(p.key===X){if(X=_.type,X===gt){if(p.tag===7){n(z,p.sibling),D=a(p,_.props.children),Vn(D,_),D.return=z,z=D;break t}}else if(p.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===vt&&zl(X)===p.type){n(z,p.sibling),D=a(p,_.props),Vn(D,_),D.return=z,z=D;break t}n(z,p);break}else e(z,p);p=p.sibling}_.type===gt?(D=gl(_.props.children,z.mode,D,_.key),Vn(D,_),D.return=z,z=D):(D=Qu(_.type,_.key,_.props,null,z.mode,D),Vn(D,_),D.return=z,z=D)}return c(z);case bt:t:{for(X=_.key;p!==null;){if(p.key===X)if(p.tag===4&&p.stateNode.containerInfo===_.containerInfo&&p.stateNode.implementation===_.implementation){n(z,p.sibling),D=a(p,_.children||[]),D.return=z,z=D;break t}else{n(z,p);break}else e(z,p);p=p.sibling}D=B1(_,z.mode,D),D.return=z,z=D}return c(z);case vt:return _=zl(_),yt(z,p,_,D)}if(Mt(_))return Y(z,p,_,D);if($(_)){if(X=$(_),typeof X!="function")throw Error(f(150));return _=X.call(_),W(z,p,_,D)}if(typeof _.then=="function")return yt(z,p,Pu(_),D);if(_.$$typeof===rt)return yt(z,p,Wu(z,_),D);ti(z,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,p!==null&&p.tag===6?(n(z,p.sibling),D=a(p,_),D.return=z,z=D):(n(z,p),D=k1(_,z.mode,D),D.return=z,z=D),c(z)):n(z,p)}return function(z,p,_,D){try{Xa=0;var X=yt(z,p,_,D);return Pl=null,X}catch(nt){if(nt===Il||nt===$u)throw nt;var Et=Me(29,nt,null,z.mode);return Et.lanes=D,Et.return=z,Et}}}var El=Ns(!0),Es=Ns(!1),Xn=!1;function W1(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function F1(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Zn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Kn(t,e,n){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(wt&2)!==0){var a=l.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),l.pending=e,e=Gu(t),fs(t,null,n),e}return Lu(t,l,e,n),Gu(t)}function Za(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,v2(t,n)}}function $1(t,e){var n=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var a=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?a=u=c:u=u.next=c,n=n.next}while(n!==null);u===null?a=u=e:u=u.next=e}else a=u=e;n={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var I1=!1;function Ka(){if(I1){var t=$l;if(t!==null)throw t}}function Ja(t,e,n,l){I1=!1;var a=t.updateQueue;Xn=!1;var u=a.firstBaseUpdate,c=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var m=o,N=m.next;m.next=null,c===null?u=N:c.next=N,c=m;var O=t.alternate;O!==null&&(O=O.updateQueue,o=O.lastBaseUpdate,o!==c&&(o===null?O.firstBaseUpdate=N:o.next=N,O.lastBaseUpdate=m))}if(u!==null){var w=a.baseState;c=0,O=N=m=null,o=u;do{var T=o.lane&-536870913,A=T!==o.lane;if(A?(Nt&T)===T:(l&T)===T){T!==0&&T===jl&&(I1=!0),O!==null&&(O=O.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var Y=t,W=o;T=e;var yt=n;switch(W.tag){case 1:if(Y=W.payload,typeof Y=="function"){w=Y.call(yt,w,T);break t}w=Y;break t;case 3:Y.flags=Y.flags&-65537|128;case 0:if(Y=W.payload,T=typeof Y=="function"?Y.call(yt,w,T):Y,T==null)break t;w=F({},w,T);break t;case 2:Xn=!0}}T=o.callback,T!==null&&(t.flags|=64,A&&(t.flags|=8192),A=a.callbacks,A===null?a.callbacks=[T]:A.push(T))}else A={lane:T,tag:o.tag,payload:o.payload,callback:o.callback,next:null},O===null?(N=O=A,m=w):O=O.next=A,c|=T;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;A=o,o=A.next,A.next=null,a.lastBaseUpdate=A,a.shared.pending=null}}while(!0);O===null&&(m=w),a.baseState=m,a.firstBaseUpdate=N,a.lastBaseUpdate=O,u===null&&(a.shared.lanes=0),tl|=c,t.lanes=c,t.memoizedState=w}}function Ms(t,e){if(typeof t!="function")throw Error(f(191,t));t.call(e)}function _s(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Ms(n[t],e)}var Jn=ae(null),ei=ae(0);function As(t,e){t=Dn,_t(ei,t),_t(Jn,e),Dn=t|e.baseLanes}function P1(){_t(ei,Dn),_t(Jn,Jn.current)}function t0(){Dn=ei.current,Rt(Jn),Rt(ei)}var he=ae(null),Se=null;function Wn(t){var e=t.alternate;_t(me,me.current&1),_t(he,t),Se===null&&(e===null||Jn.current!==null||e.memoizedState!==null)&&(Se=t)}function e0(t){_t(me,me.current),_t(he,t),Se===null&&(Se=t)}function Os(t){t.tag===22?(_t(me,me.current),_t(he,t),Se===null&&(Se=t)):Fn()}function Fn(){_t(me,me.current),_t(he,he.current)}function qe(t){Rt(he),Se===t&&(Se=null),Rt(me)}var me=ae(0);function Wa(t,e){_t(he,he.current),_t(me,e)}function n0(t){Rt(me),Rt(he),Se===t&&(Se=null)}function ni(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||zc(n)||Nc(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var _n=0,mt=null,Bt=null,ee=null,li=!1,ta=!1,Ml=!1,ai=0,Fa=0,ea=null,B5=0;function Kt(){throw Error(f(321))}function l0(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!He(t[n],e[n]))return!1;return!0}function a0(t,e,n,l,a,u){return _n=u,mt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Z.H=t===null||t.memoizedState===null?hf:mf,Ml=!1,u=n(l,a),Ml=!1,ta&&(u=Ds(e,n,l,a)),Cs(t),u}function Cs(t){Z.H=ri;var e=Bt!==null&&Bt.next!==null;if(_n=0,ee=Bt=mt=null,li=!1,Fa=0,ea=null,e)throw Error(f(300));t===null||ne||(t=t.dependencies,t!==null&&Ju(t)&&(ne=!0))}function Ds(t,e,n,l){mt=t;var a=0;do{if(ta&&(ea=null),Fa=0,ta=!1,25<=a)throw Error(f(301));if(a+=1,ee=Bt=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Z.H=K5,u=e(n,l)}while(ta);return u}function Y5(){var t=Z.H,e=t.useState()[0];return e=typeof e.then=="function"?$a(e):e,t=t.useState()[0],(Bt!==null?Bt.memoizedState:null)!==t&&(mt.flags|=1024),e}function u0(){var t=ai!==0;return ai=0,t}function i0(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function c0(t){if(li){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}li=!1}_n=0,ee=Bt=mt=null,ta=!1,Fa=ai=0,ea=null}function je(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ee===null?mt.memoizedState=ee=t:ee=ee.next=t,ee}function $t(){if(Bt===null){var t=mt.alternate;t=t!==null?t.memoizedState:null}else t=Bt.next;var e=ee===null?mt.memoizedState:ee.next;if(e!==null)ee=e,Bt=t;else{if(t===null)throw mt.alternate===null?Error(f(467)):Error(f(310));Bt=t,t={memoizedState:Bt.memoizedState,baseState:Bt.baseState,baseQueue:Bt.baseQueue,queue:Bt.queue,next:null},ee===null?mt.memoizedState=ee=t:ee=ee.next=t}return ee}function ui(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $a(t){var e=Fa;return Fa+=1,ea===null&&(ea=[]),t=js(ea,t,e),e=mt,(ee===null?e.memoizedState:ee.next)===null&&(e=e.alternate,Z.H=e===null||e.memoizedState===null?hf:mf),t}function ii(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $a(t);if(t.$$typeof===U)return;if(t.$$typeof===rt)return ve(t)}throw Error(f(438,String(t)))}function s0(t){var e=null,n=mt.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var l=mt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=ui(),mt.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),l=0;l<t;l++)n[l]=Ft;return e.index++,n}function An(t,e){return typeof e=="function"?e(t):e}function ci(t){var e=$t();return f0(e,Bt,t)}function f0(t,e,n){var l=t.queue;if(l===null)throw Error(f(311));l.lastRenderedReducer=n;var a=t.baseQueue,u=l.pending;if(u!==null){if(a!==null){var c=a.next;a.next=u.next,u.next=c}e.baseQueue=a=u,l.pending=null}if(u=t.baseState,a===null)t.memoizedState=u;else{e=a.next;var o=c=null,m=null,N=e,O=!1;do{var w=N.lane&-536870913;if(w!==N.lane?(Nt&w)===w:(_n&w)===w){var T=N.revertLane;if(T===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),w===jl&&(O=!0);else if((_n&T)===T){N=N.next,T===jl&&(O=!0);continue}else w={lane:0,revertLane:N.revertLane,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},m===null?(o=m=w,c=u):m=m.next=w,mt.lanes|=T,tl|=T;w=N.action,Ml&&n(u,w),u=N.hasEagerState?N.eagerState:n(u,w)}else T={lane:w,revertLane:N.revertLane,gesture:N.gesture,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},m===null?(o=m=T,c=u):m=m.next=T,mt.lanes|=w,tl|=w;N=N.next}while(N!==null&&N!==e);if(m===null?c=u:m.next=o,!He(u,t.memoizedState)&&(ne=!0,O&&(n=$l,n!==null)))throw n;t.memoizedState=u,t.baseState=c,t.baseQueue=m,l.lastRenderedState=u}return a===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function o0(t){var e=$t(),n=e.queue;if(n===null)throw Error(f(311));n.lastRenderedReducer=t;var l=n.dispatch,a=n.pending,u=e.memoizedState;if(a!==null){n.pending=null;var c=a=a.next;do u=t(u,c.action),c=c.next;while(c!==a);He(u,e.memoizedState)||(ne=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),n.lastRenderedState=u}return[u,l]}function ws(t,e,n){var l=mt,a=$t(),u=pt;if(u){if(n===void 0)throw Error(f(407));n=n()}else n=e();var c=!He((Bt||a).memoizedState,n);if(c&&(a.memoizedState=n,ne=!0),a=a.queue,v0(Hs.bind(null,l,a,t),[t]),t=a.getSnapshot!==e||c||ee!==null&&(ee.memoizedState.tag&1)!==0,na(t?9:8,{destroy:void 0},Us.bind(null,l,a,n,e),null),t){if(l.flags|=2048,Yt===null)throw Error(f(349));u||(_n&127)!==0||Rs(l,e,n)}return n}function Rs(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=mt.updateQueue,e===null?(e=ui(),mt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Us(t,e,n,l){e.value=n,e.getSnapshot=l,qs(e)&&ks(t)}function Hs(t,e,n){return n(function(){qs(e)&&ks(t)})}function qs(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!He(t,n)}catch{return!0}}function ks(t){var e=yl(t,2);e!==null&&Ce(e,t,2)}function r0(t){var e=je();if(typeof t=="function"){var n=t;if(t=n(),Ml){qn(!0);try{n()}finally{qn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:t},e}function Bs(t,e,n,l){return t.baseState=n,f0(t,Bt,typeof l=="function"?l:An)}function L5(t,e,n,l,a){if(oi(t))throw Error(f(485));if(t=e.action,t!==null){var u={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){u.listeners.push(c)}};Z.T!==null?n(!0):u.isTransition=!1,l(u),n=e.pending,n===null?(u.next=e.pending=u,Ys(e,u)):(u.next=n.next,e.pending=n.next=u)}}function Ys(t,e){var n=e.action,l=e.payload,a=t.state;if(e.isTransition){var u=Z.T,c={};c.types=u!==null?u.types:null,Z.T=c;try{var o=n(a,l),m=Z.S;m!==null&&m(c,o),Ls(t,e,o)}catch(N){d0(t,e,N)}finally{u!==null&&c.types!==null&&(u.types=c.types),Z.T=u}}else try{u=n(a,l),Ls(t,e,u)}catch(N){d0(t,e,N)}}function Ls(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Gs(t,e,l)},function(l){return d0(t,e,l)}):Gs(t,e,n)}function Gs(t,e,n){e.status="fulfilled",e.value=n,Qs(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Ys(t,n)))}function d0(t,e,n){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=n,Qs(e),e=e.next;while(e!==l)}t.action=null}function Qs(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Vs(t,e){return e}function Xs(t,e){if(pt){var n=Yt.formState;if(n!==null){t:{var l=mt;if(pt){if(Lt){e:{for(var a=Lt,u=Je;a.nodeType!==8;){if(!u){a=null;break e}if(a=Fe(a.nextSibling),a===null){a=null;break e}}u=a.data,a=u==="F!"||u==="F"?a:null}if(a){Lt=Fe(a.nextSibling),l=a.data==="F!";break t}}Gn(l)}l=!1}l&&(e=n[0])}}return n=je(),n.memoizedState=n.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vs,lastRenderedState:e},n.queue=l,n=rf.bind(null,mt,l),l.dispatch=n,l=r0(!1),u=p0.bind(null,mt,!1,l.queue),l=je(),a={state:e,dispatch:null,action:t,pending:null},l.queue=a,n=L5.bind(null,mt,a,u,n),a.dispatch=n,l.memoizedState=t,[e,n,!1]}function Zs(t){var e=$t();return Ks(e,Bt,t)}function Ks(t,e,n){if(e=f0(t,e,Vs)[0],t=ci(An)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=$a(e)}catch(c){throw c===Il?$u:c}else l=e;e=$t();var a=e.queue,u=a.dispatch;return n!==e.memoizedState&&(mt.flags|=2048,na(9,{destroy:void 0},G5.bind(null,a,n),null)),[l,u,t]}function G5(t,e){t.action=e}function Js(t){var e=$t(),n=Bt;if(n!==null)return Ks(e,n,t);$t(),e=e.memoizedState,n=$t();var l=n.queue.dispatch;return n.memoizedState=t,[e,l,!1]}function na(t,e,n,l){return t={tag:t,create:n,deps:l,inst:e,next:null},e=mt.updateQueue,e===null&&(e=ui(),mt.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(l=n.next,n.next=t,t.next=l,e.lastEffect=t),t}function Ws(){return $t().memoizedState}function si(t,e,n,l){var a=je();mt.flags|=t,a.memoizedState=na(1|e,{destroy:void 0},n,l===void 0?null:l)}function fi(t,e,n,l){var a=$t();l=l===void 0?null:l;var u=a.memoizedState.inst;Bt!==null&&l!==null&&l0(l,Bt.memoizedState.deps)?a.memoizedState=na(e,u,n,l):(mt.flags|=t,a.memoizedState=na(1|e,u,n,l))}function Fs(t,e){si(8390656,8,t,e)}function v0(t,e){fi(2048,8,t,e)}function Q5(t){mt.flags|=4;var e=mt.updateQueue;if(e===null)e=ui(),mt.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function $s(t){var e=$t().memoizedState;return Q5({ref:e,nextImpl:t}),function(){if((wt&2)!==0)throw Error(f(440));return e.impl.apply(void 0,arguments)}}function Is(t,e){return fi(4,2,t,e)}function Ps(t,e){return fi(4,4,t,e)}function tf(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function ef(t,e,n){n=n!=null?n.concat([t]):null,fi(4,4,tf.bind(null,e,t),n)}function h0(){}function nf(t,e){var n=$t();e=e===void 0?null:e;var l=n.memoizedState;return e!==null&&l0(e,l[1])?l[0]:(n.memoizedState=[t,e],t)}function lf(t,e){var n=$t();e=e===void 0?null:e;var l=n.memoizedState;if(e!==null&&l0(e,l[1]))return l[0];if(l=t(),Ml){qn(!0);try{t()}finally{qn(!1)}}return n.memoizedState=[l,e],l}function m0(t,e,n){return n===void 0||(_n&1073741824)!==0&&(Nt&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=h3(),mt.lanes|=t,tl|=t,n)}function af(t,e,n,l){return He(n,e)?n:Jn.current!==null?(t=m0(t,n,l),He(t,e)||(ne=!0),t):(_n&106)===0||(_n&1073741824)!==0&&(Nt&261930)===0?(ne=!0,t.memoizedState=n):(t=h3(),mt.lanes|=t,tl|=t,e)}function uf(t,e,n,l,a){var u=lt.p;lt.p=u!==0&&8>u?u:8;var c=Z.T,o={};o.types=c!==null?c.types:null,Z.T=o,p0(t,!1,e,n);try{var m=a(),N=Z.S;if(N!==null&&N(o,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var O=k5(m,l);Ia(t,e,O,Le(t))}else Ia(t,e,l,Le(t))}catch(w){Ia(t,e,{then:function(){},status:"rejected",reason:w},Le())}finally{lt.p=u,c!==null&&o.types!==null&&(c.types=o.types),Z.T=c}}function V5(){}function y0(t,e,n,l){if(t.tag!==5)throw Error(f(476));var a=cf(t).queue;uf(t,a,e,It,n===null?V5:function(){return sf(t),n(l)})}function cf(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:It,baseState:It,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:It},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:An,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function sf(t){var e=cf(t);e.next===null&&(e=t.alternate.memoizedState),Ia(t,e.next.queue,{},Le())}function g0(){return ve(xa)}function ff(){return $t().memoizedState}function of(){return $t().memoizedState}function X5(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Le();t=Zn(n);var l=Kn(e,t,n);l!==null&&(Ce(l,e,n),Za(l,e,n)),e={cache:X1()},t.payload=e;return}e=e.return}}function Z5(t,e,n){var l=Le();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},oi(t)?df(e,n):(n=H1(t,e,n,l),n!==null&&(Ce(n,t,l),vf(n,e,l)))}function rf(t,e,n){var l=Le();Ia(t,e,n,l)}function Ia(t,e,n,l){var a={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(oi(t))df(e,a);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var c=e.lastRenderedState,o=u(c,n);if(a.hasEagerState=!0,a.eagerState=o,He(o,c))return Lu(t,e,a,0),Yt===null&&Yu(),!1}catch{}if(n=H1(t,e,a,l),n!==null)return Ce(n,t,l),vf(n,e,l),!0}return!1}function p0(t,e,n,l){if(l={lane:2,revertLane:sc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},oi(t)){if(e)throw Error(f(479))}else e=H1(t,n,l,2),e!==null&&Ce(e,t,2)}function oi(t){var e=t.alternate;return t===mt||e!==null&&e===mt}function df(t,e){ta=li=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function vf(t,e,n){if((n&4194048)!==0){var l=e.lanes;l&=t.pendingLanes,n|=l,e.lanes=n,v2(t,n)}}var ri={readContext:ve,use:ii,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useLayoutEffect:Kt,useInsertionEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useSyncExternalStore:Kt,useId:Kt,useHostTransitionStatus:Kt,useFormState:Kt,useActionState:Kt,useOptimistic:Kt,useMemoCache:Kt,useCacheRefresh:Kt,useEffectEvent:Kt},hf={readContext:ve,use:ii,useCallback:function(t,e){return je().memoizedState=[t,e===void 0?null:e],t},useContext:ve,useEffect:Fs,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,si(4194308,4,tf.bind(null,e,t),n)},useLayoutEffect:function(t,e){return si(4194308,4,t,e)},useInsertionEffect:function(t,e){si(4,2,t,e)},useMemo:function(t,e){var n=je();e=e===void 0?null:e;var l=t();if(Ml){qn(!0);try{t()}finally{qn(!1)}}return n.memoizedState=[l,e],l},useReducer:function(t,e,n){var l=je();if(n!==void 0){var a=n(e);if(Ml){qn(!0);try{n(e)}finally{qn(!1)}}}else a=e;return l.memoizedState=l.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},l.queue=t,t=t.dispatch=Z5.bind(null,mt,t),[l.memoizedState,t]},useRef:function(t){var e=je();return t={current:t},e.memoizedState=t},useState:function(t){t=r0(t);var e=t.queue,n=rf.bind(null,mt,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:h0,useDeferredValue:function(t,e){var n=je();return m0(n,t,e)},useTransition:function(){var t=r0(!1);return t=uf.bind(null,mt,t.queue,!0,!1),je().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var l=mt,a=je();if(pt){if(n===void 0)throw Error(f(407));n=n()}else{if(n=e(),Yt===null)throw Error(f(349));(Nt&127)!==0||Rs(l,e,n)}a.memoizedState=n;var u={value:n,getSnapshot:e};return a.queue=u,Fs(Hs.bind(null,l,u,t),[t]),l.flags|=2048,na(9,{destroy:void 0},Us.bind(null,l,u,n,e),null),n},useId:function(){var t=je(),e=Yt.identifierPrefix;if(pt){var n=fn,l=sn;n=(l&~(1<<32-Re(l)-1)).toString(32)+n,e="_"+e+"R_"+n,n=ai++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=B5++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:g0,useFormState:Xs,useActionState:Xs,useOptimistic:function(t){var e=je();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=p0.bind(null,mt,!0,n),n.dispatch=e,[t,e]},useMemoCache:s0,useCacheRefresh:function(){return je().memoizedState=X5.bind(null,mt)},useEffectEvent:function(t){var e=je(),n={impl:t};return e.memoizedState=n,function(){if((wt&2)!==0)throw Error(f(440));return n.impl.apply(void 0,arguments)}}},mf={readContext:ve,use:ii,useCallback:nf,useContext:ve,useEffect:v0,useImperativeHandle:ef,useInsertionEffect:Is,useLayoutEffect:Ps,useMemo:lf,useReducer:ci,useRef:Ws,useState:function(){return ci(An)},useDebugValue:h0,useDeferredValue:function(t,e){var n=$t();return af(n,Bt.memoizedState,t,e)},useTransition:function(){var t=ci(An)[0],e=$t().memoizedState;return[typeof t=="boolean"?t:$a(t),e]},useSyncExternalStore:ws,useId:ff,useHostTransitionStatus:g0,useFormState:Zs,useActionState:Zs,useOptimistic:function(t,e){var n=$t();return Bs(n,Bt,t,e)},useMemoCache:s0,useCacheRefresh:of,useEffectEvent:$s},K5={readContext:ve,use:ii,useCallback:nf,useContext:ve,useEffect:v0,useImperativeHandle:ef,useInsertionEffect:Is,useLayoutEffect:Ps,useMemo:lf,useReducer:o0,useRef:Ws,useState:function(){return o0(An)},useDebugValue:h0,useDeferredValue:function(t,e){var n=$t();return Bt===null?m0(n,t,e):af(n,Bt.memoizedState,t,e)},useTransition:function(){var t=o0(An)[0],e=$t().memoizedState;return[typeof t=="boolean"?t:$a(t),e]},useSyncExternalStore:ws,useId:ff,useHostTransitionStatus:g0,useFormState:Js,useActionState:Js,useOptimistic:function(t,e){var n=$t();return Bt!==null?Bs(n,Bt,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:s0,useCacheRefresh:of,useEffectEvent:$s};function b0(t,e,n,l){e=t.memoizedState,n=n(l,e),n=n==null?e:F({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var S0={enqueueSetState:function(t,e,n){t=t._reactInternals;var l=Le(),a=Zn(l);a.payload=e,n!=null&&(a.callback=n),e=Kn(t,a,l),e!==null&&(Ce(e,t,l),Za(e,t,l))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var l=Le(),a=Zn(l);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Kn(t,a,l),e!==null&&(Ce(e,t,l),Za(e,t,l))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Le(),l=Zn(n);l.tag=2,e!=null&&(l.callback=e),e=Kn(t,l,n),e!==null&&(Ce(e,t,n),Za(e,t,n))}};function yf(t,e,n,l,a,u,c){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,u,c):e.prototype&&e.prototype.isPureReactComponent?!ka(n,l)||!ka(a,u):!0}function gf(t,e,n,l){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,l),e.state!==t&&S0.enqueueReplaceState(e,e.state,null)}function _l(t,e){var n=e;if("ref"in e){n={};for(var l in e)l!=="ref"&&(n[l]=e[l])}if(t=t.defaultProps){n===e&&(n=F({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}function pf(t){Bu(t)}function bf(t){console.error(t)}function Sf(t){Bu(t)}function di(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function xf(t,e,n){try{var l=t.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function x0(t,e,n){return n=Zn(n),n.tag=3,n.payload={element:null},n.callback=function(){di(t,e)},n}function jf(t){return t=Zn(t),t.tag=3,t}function Tf(t,e,n,l){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var u=l.value;t.payload=function(){return a(u)},t.callback=function(){xf(e,n,l)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(t.callback=function(){xf(e,n,l),typeof a!="function"&&(el===null?el=new Set([this]):el.add(this));var o=l.stack;this.componentDidCatch(l.value,{componentStack:o!==null?o:""})})}function J5(t,e,n,l,a){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=n.alternate,e!==null&&Sl(e,n,a,!0),n=he.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Se===null?wi():n.alternate===null&&Jt===0&&(Jt=3),n.flags&=-257,n.flags|=65536,n.lanes=a,l===Iu?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([l]):e.add(l),uc(t,l,a)),!1;case 22:return n.flags|=65536,l===Iu?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([l]):n.add(l)),uc(t,l,a)),!1}throw Error(f(435,n.tag))}return uc(t,l,a),wi(),!1}if(pt)return e=he.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=a,l!==L1&&(t=Error(f(422),{cause:l}),La(Xe(t,n)))):(l!==L1&&(e=Error(f(423),{cause:l}),La(Xe(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,l=Xe(l,n),a=x0(t.stateNode,l,a),$1(t,a),Jt!==4&&(Jt=2)),!1;var u=Error(f(520),{cause:l});if(u=Xe(u,n),iu===null?iu=[u]:iu.push(u),Jt!==4&&(Jt=2),e===null)return!0;l=Xe(l,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=x0(n.stateNode,l,t),$1(n,t),!1;case 1:if(e=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(el===null||!el.has(u))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jf(a),Tf(a,t,n,l),$1(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var j0=Error(f(461)),ne=!1;function ue(t,e,n,l){e.child=t===null?Es(e,null,n,l):El(e,t.child,n,l)}function zf(t,e,n,l,a){n=n.render;var u=e.ref;if("ref"in l){var c={};for(var o in l)o!=="ref"&&(c[o]=l[o])}else c=l;return xl(e),l=a0(t,e,n,c,u,a),o=u0(),t!==null&&!ne?(i0(t,e,a),On(t,e,a)):(pt&&o&&Xu(e),e.flags|=1,ue(t,e,l,a),e.child)}function Nf(t,e,n,l,a){if(t===null){var u=n.type;return typeof u=="function"&&!q1(u)&&u.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=u,Ef(t,e,u,l,a)):(t=Qu(n.type,null,l,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!O0(t,a)){var c=u.memoizedProps;if(n=n.compare,n=n!==null?n:ka,n(c,l)&&t.ref===e.ref)return On(t,e,a)}return e.flags|=1,t=zn(u,l),t.ref=e.ref,t.return=e,e.child=t}function Ef(t,e,n,l,a){if(t!==null){var u=t.memoizedProps;if(ka(u,l)&&t.ref===e.ref)if(ne=!1,e.pendingProps=l=u,O0(t,a))(t.flags&131072)!==0&&(ne=!0);else return e.lanes=t.lanes,On(t,e,a)}return T0(t,e,n,l,a)}function Mf(t,e,n,l){var a=l.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,t!==null){for(l=e.child=t.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~u}else l=0,e.child=null;return _f(t,e,u,n,l)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Fu(e,u!==null?u.cachePool:null),u!==null?As(e,u):P1(),Os(e);else return l=e.lanes=536870912,_f(t,e,u!==null?u.baseLanes|n:n,n,l)}else u!==null?(Fu(e,u.cachePool),As(e,u),Fn(),e.memoizedState=null):(t!==null&&Fu(e,null),P1(),Fn());return ue(t,e,a,n),e.child}function Pa(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function _f(t,e,n,l,a){var u=K1();return u=u===null?null:{parent:te._currentValue,pool:u},e.memoizedState={baseLanes:n,cachePool:u},t!==null&&Fu(e,null),P1(),Os(e),t!==null&&Sl(t,e,l,!0),e.childLanes=a,null}function vi(t,e){return e=hi({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Af(t,e,n){return El(e,t.child,null,n),t=vi(e,e.pendingProps),t.flags|=2,qe(e),e.memoizedState=null,t}function W5(t,e,n){var l=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(pt){if(l.mode==="hidden")return t=vi(e,l),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Pa(null,t);if(e0(e),(t=Lt)?(t=e4(t,Je),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Yn!==null?{id:sn,overflow:fn}:null,retryLane:536870912,hydrationErrors:null},n=rs(t),n.return=e,e.child=n,fe=e,Lt=null)):t=null,t===null)throw Gn(e);return e.lanes=536870912,null}return vi(e,l)}var u=t.memoizedState;if(u!==null){var c=u.dehydrated;if(e0(e),a)if(e.flags&256)e.flags&=-257,e=Af(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(f(558));else if(ne||Sl(t,e,n,!1),a=(n&t.childLanes)!==0,ne||a){if(Jn.current===null){if(l=Yt,l!==null&&(c=h2(l,n),c!==0&&c!==u.retryLane))throw u.retryLane=c,yl(t,c),Ce(l,t,c),j0;wi()}e=Af(t,e,n)}else t=u.treeContext,Lt=Fe(c.nextSibling),fe=e,pt=!0,Ln=null,Je=!1,t!==null&&hs(e,t),e=vi(e,l),e.flags|=134221824;return e}return t=zn(t.child,{mode:l.mode,children:l.children}),t.ref=e.ref,e.child=t,t.return=e,t}function la(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(f(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function T0(t,e,n,l,a){return xl(e),n=a0(t,e,n,l,void 0,a),l=u0(),t!==null&&!ne?(i0(t,e,a),On(t,e,a)):(pt&&l&&Xu(e),e.flags|=1,ue(t,e,n,a),e.child)}function Of(t,e,n,l,a,u){return xl(e),e.updateQueue=null,n=Ds(e,l,n,a),Cs(t),l=u0(),t!==null&&!ne?(i0(t,e,u),On(t,e,u)):(pt&&l&&Xu(e),e.flags|=1,ue(t,e,n,u),e.child)}function Cf(t,e,n,l,a){if(xl(e),e.stateNode===null){var u=Kl,c=n.contextType;typeof c=="object"&&c!==null&&(u=ve(c)),u=new n(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=S0,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},W1(e),c=n.contextType,u.context=typeof c=="object"&&c!==null?ve(c):Kl,u.state=e.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(b0(e,n,c,l),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(c=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),c!==u.state&&S0.enqueueReplaceState(u,u.state,null),Ja(e,l,u,a),Ka(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(t===null){u=e.stateNode;var o=e.memoizedProps,m=_l(n,o);u.props=m;var N=u.context,O=n.contextType;c=Kl,typeof O=="object"&&O!==null&&(c=ve(O));var w=n.getDerivedStateFromProps;O=typeof w=="function"||typeof u.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,O||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(o||N!==c)&&gf(e,u,l,c),Xn=!1;var T=e.memoizedState;u.state=T,Ja(e,l,u,a),Ka(),N=e.memoizedState,o||T!==N||Xn?(typeof w=="function"&&(b0(e,n,w,l),N=e.memoizedState),(m=Xn||yf(e,n,m,l,T,N,c))?(O||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=N),u.props=l,u.state=N,u.context=c,l=m):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,F1(t,e),c=e.memoizedProps,O=_l(n,c),u.props=O,w=e.pendingProps,T=u.context,N=n.contextType,m=Kl,typeof N=="object"&&N!==null&&(m=ve(N)),o=n.getDerivedStateFromProps,(N=typeof o=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c!==w||T!==m)&&gf(e,u,l,m),Xn=!1,T=e.memoizedState,u.state=T,Ja(e,l,u,a),Ka();var A=e.memoizedState;c!==w||T!==A||Xn||t!==null&&t.dependencies!==null&&Ju(t.dependencies)?(typeof o=="function"&&(b0(e,n,o,l),A=e.memoizedState),(O=Xn||yf(e,n,O,l,T,A,m)||t!==null&&t.dependencies!==null&&Ju(t.dependencies))?(N||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,A,m),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,A,m)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&T===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&T===t.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=A),u.props=l,u.state=A,u.context=m,l=O):(typeof u.componentDidUpdate!="function"||c===t.memoizedProps&&T===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&T===t.memoizedState||(e.flags|=1024),l=!1)}return u=l,la(t,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&l?(e.child=El(e,t.child,null,a),e.child=El(e,null,n,a)):ue(t,e,n,a),e.memoizedState=u.state,t=e.child):t=On(t,e,a),t}function Df(t,e,n,l){return pl(),e.flags|=256,ue(t,e,n,l),e.child}var z0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function N0(t){return{baseLanes:t,cachePool:Ss()}}function E0(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Ye),t}function wf(t,e,n){var l=e.pendingProps,a=!1,u=(e.flags&128)!==0,c;if((c=u)||(c=t!==null&&t.memoizedState===null?!1:(me.current&2)!==0),c&&(a=!0,e.flags&=-129),c=(e.flags&32)!==0,e.flags&=-33,t===null){if(pt){if(a?Wn(e):Fn(),(t=Lt)?(t=e4(t,Je),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Yn!==null?{id:sn,overflow:fn}:null,retryLane:536870912,hydrationErrors:null},n=rs(t),n.return=e,e.child=n,fe=e,Lt=null)):t=null,t===null)throw Gn(e);return Nc(t)?e.lanes=32:e.lanes=536870912,null}return u=l.children,l=l.fallback,a?(Fn(),a=e.mode,u=hi({mode:"hidden",children:u},a),l=gl(l,a,n,null),u.return=e,l.return=e,u.sibling=l,e.child=u,l=e.child,l.memoizedState=N0(n),l.childLanes=E0(t,c,n),e.memoizedState=z0,Pa(null,l)):(Wn(e),M0(e,u))}var o=t.memoizedState;if(o!==null){var m=o.dehydrated;if(m!==null)return F5(t,e,u,c,l,m,o,n)}return a?(Fn(),a=l.fallback,u=e.mode,o=t.child,m=o.sibling,l=zn(o,{mode:"hidden",children:l.children}),l.subtreeFlags=o.subtreeFlags&1206910976,m!==null?a=zn(m,a):(a=gl(a,u,n,null),a.flags|=2),a.return=e,l.return=e,l.sibling=a,e.child=l,Pa(null,l),l=e.child,a=t.child.memoizedState,a===null?a=N0(n):(u=a.cachePool,u!==null?(o=te._currentValue,u=u.parent!==o?{parent:o,pool:o}:u):u=Ss(),a={baseLanes:a.baseLanes|n,cachePool:u}),l.memoizedState=a,l.childLanes=E0(t,c,n),e.memoizedState=z0,Pa(t.child,l)):(Wn(e),n=t.child,t=n.sibling,n=zn(n,{mode:"visible",children:l.children}),n.return=e,n.sibling=null,t!==null&&(c=e.deletions,c===null?(e.deletions=[t],e.flags|=16):c.push(t)),e.child=n,e.memoizedState=null,n)}function M0(t,e){return e=hi({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function hi(t,e){return t=Me(22,t,null,e),t.lanes=0,t}function mi(t,e,n){return El(e,t.child,null,n),t=M0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function F5(t,e,n,l,a,u,c,o){if(n)return e.flags&256?(Wn(e),e.flags&=-257,mi(t,e,o)):e.memoizedState!==null?(Fn(),e.child=t.child,e.flags|=128,null):(Fn(),u=a.fallback,c=e.mode,a=hi({mode:"visible",children:a.children},c),u=gl(u,c,o,null),u.flags|=2,a.return=e,u.return=e,a.sibling=u,e.child=a,El(e,t.child,null,o),a=e.child,a.memoizedState=N0(o),a.childLanes=E0(t,l,o),e.memoizedState=z0,Pa(null,a));if(Wn(e),Nc(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var m=l.dgst;return l=m,l!==""&&(a=Error(f(419)),a.stack="",a.digest=l,La({value:a,source:null,stack:null})),mi(t,e,o)}if(ne||Sl(t,e,o,!1),l=(o&t.childLanes)!==0,ne||l){if(Jn.current!==null)return mi(t,e,o);if(l=Yt,l!==null&&(a=h2(l,o),a!==0&&a!==c.retryLane))throw c.retryLane=a,yl(t,a),Ce(l,t,a),j0;return zc(u)||wi(),mi(t,e,o)}return zc(u)?(e.flags|=192,e.child=t.child,null):(t=c.treeContext,Lt=Fe(u.nextSibling),fe=e,pt=!0,Ln=null,Je=!1,t!==null&&hs(e,t),e=M0(e,a.children),e.flags|=134221824,e)}function Rf(t,e,n){t.lanes|=e;var l=t.alternate;l!==null&&(l.lanes|=e),Ku(t.return,e,n)}function Uf(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&ni(n)===null&&(e=t),t=t.sibling}return e}function yi(t,e,n,l,a,u){var c=t.memoizedState;c===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:a,treeForkCount:u}:(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=l,c.tail=n,c.tailMode=a,c.treeForkCount=u)}function _0(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function A0(t,e,n){var l=e.pendingProps,a=l.revealOrder,u=l.tail;l=l.children;var c=me.current;if(e.flags&128)return Wa(e,c),null;var o=(c&2)!==0;if(o?(c=c&1|2,e.flags|=128):c&=1,Wa(e,c),a==="backwards"&&t!==null?(_0(t),ue(t,e,l,n),_0(t)):ue(t,e,l,n),l=pt?Ya:0,!o&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Rf(t,n,e);else if(t.tag===19)Rf(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(a){case"backwards":n=Uf(e.child),n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null,_0(e)),yi(e,!0,a,null,u,l);break;case"unstable_legacy-backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&ni(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}yi(e,!0,n,null,u,l);break;case"together":yi(e,!1,null,null,void 0,l);break;case"independent":e.memoizedState=null;break;default:n=Uf(e.child),n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),yi(e,!1,a,n,u,l)}return e.child}function Hf(t,e,n){var l=e.pendingProps;return Qn(e,e.type,l.value),ue(t,e,l.children,n),e.child}function On(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),tl|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Sl(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(f(153));if(e.child!==null){for(t=e.child,n=zn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function O0(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Ju(t)))}function $5(t,e,n){switch(e.tag){case 3:C(e,e.stateNode.containerInfo),Qn(e,te,t.memoizedState.cache),pl();break;case 27:case 5:Dt(e);break;case 4:C(e,e.stateNode.containerInfo);break;case 10:Qn(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,e0(e),null;break;case 13:var l=e.memoizedState;if(l!==null){if(l.dehydrated!==null)return Wn(e),e.flags|=128,null;l=Sl(t,e,n,!1);var a=e.child.childLanes;return l||(n&a)!==0?wf(t,e,n):(Wn(e),t=On(t,e,n),t!==null?t.sibling:null)}Wn(e);break;case 19:if(e.flags&128)return A0(t,e,n);if(a=(t.flags&128)!==0,l=(n&e.childLanes)!==0,l||(Sl(t,e,n,!1),l=(n&e.childLanes)!==0),a){if(l)return A0(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Wa(e,me.current),l)break;return null;case 22:return e.lanes=0,Mf(t,e,n,e.pendingProps);case 24:Qn(e,te,t.memoizedState.cache)}return On(t,e,n)}function qf(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)ne=!0;else{if(!O0(t,n)&&(e.flags&128)===0)return ne=!1,$5(t,e,n);ne=(t.flags&131072)!==0}else ne=!1,pt&&(e.flags&1048576)!==0&&vs(e,Ya,e.index);switch(e.lanes=0,e.tag){case 16:t:{var l=e.pendingProps;if(t=zl(e.elementType),e.type=t,typeof t=="function")q1(t)?(l=_l(t,l),e.tag=1,e=Cf(null,e,t,l,n)):(e.tag=0,e=T0(null,e,t,l,n));else{if(t!=null){var a=t.$$typeof;if(a===k){e.tag=11,e=zf(null,e,t,l,n);break t}else if(a===St){e.tag=14,e=Nf(null,e,t,l,n);break t}else if(a===rt){e.tag=10,e.type=t,e=Hf(null,e,n);break t}}throw e=zt(t)||t,Error(f(306,e,""))}}return e;case 0:return T0(t,e,e.type,e.pendingProps,n);case 1:return l=e.type,a=_l(l,e.pendingProps),Cf(t,e,l,a,n);case 3:t:{if(C(e,e.stateNode.containerInfo),t===null)throw Error(f(387));l=e.pendingProps;var u=e.memoizedState;a=u.element,F1(t,e),Ja(e,l,null,n);var c=e.memoizedState;if(l=c.cache,Qn(e,te,l),l!==u.cache&&V1(e,[te],n,!0),Ka(),l=c.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:c.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Df(t,e,l,n);break t}else if(l!==a){a=Xe(Error(f(424)),e),La(a),e=Df(t,e,l,n);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Lt=Fe(t.firstChild),fe=e,pt=!0,Ln=null,Je=!0,n=Es(e,null,l,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(pl(),l===a){e=On(t,e,n);break t}ue(t,e,l,n)}e=e.child}return e;case 26:return la(t,e),t===null?(n=s4(e.type,null,e.pendingProps,null))?e.memoizedState=n:pt||(e.stateNode=L3(e.type,e.pendingProps,Pt.current,e)):e.memoizedState=s4(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Dt(e),t===null&&pt&&(l=e.stateNode=a4(e.type,e.pendingProps,Pt.current),fe=e,Je=!0,a=Lt,al(e.type)?(Ec=a,Lt=Fe(l.firstChild)):Lt=a),ue(t,e,e.pendingProps.children,n),la(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&pt&&((a=l=Lt)&&(l=X6(l,e.type,e.pendingProps,Je),l!==null?(e.stateNode=l,fe=e,Lt=Fe(l.firstChild),Je=!1,a=!0):a=!1),a||Gn(e)),Dt(e),a=e.type,u=e.pendingProps,c=t!==null?t.memoizedProps:null,l=u.children,gc(a,u)?l=null:c!==null&&gc(a,c)&&(e.flags|=32),e.memoizedState!==null&&(a=a0(t,e,Y5,null,null,n),xa._currentValue=a),la(t,e),ue(t,e,l,n),e.child;case 6:return t===null&&pt&&((t=n=Lt)&&(n=Z6(n,e.pendingProps,Je),n!==null?(e.stateNode=n,fe=e,Lt=null,t=!0):t=!1),t||Gn(e)),null;case 13:return wf(t,e,n);case 4:return C(e,e.stateNode.containerInfo),l=e.pendingProps,t===null?e.child=El(e,null,l,n):ue(t,e,l,n),e.child;case 11:return zf(t,e,e.type,e.pendingProps,n);case 7:return l=e.pendingProps,la(t,e),ue(t,e,l,n),e.child;case 8:return ue(t,e,e.pendingProps.children,n),e.child;case 12:return ue(t,e,e.pendingProps.children,n),e.child;case 10:return Hf(t,e,n);case 9:return a=e.type._context,l=e.pendingProps.children,xl(e),a=ve(a),l=l(a),e.flags|=1,ue(t,e,l,n),e.child;case 14:return Nf(t,e,e.type,e.pendingProps,n);case 15:return Ef(t,e,e.type,e.pendingProps,n);case 19:return A0(t,e,n);case 31:return W5(t,e,n);case 22:return Mf(t,e,n,e.pendingProps);case 24:return xl(e),l=ve(te),t===null?(a=K1(),a===null&&(a=Yt,u=X1(),a.pooledCache=u,u.refCount++,u!==null&&(a.pooledCacheLanes|=n),a=u),e.memoizedState={parent:l,cache:a},W1(e),Qn(e,te,a)):((t.lanes&n)!==0&&(F1(t,e),Ja(e,null,null,n),Ka()),a=t.memoizedState,u=e.memoizedState,a.parent!==l?(a={parent:l,cache:l},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),Qn(e,te,l)):(l=u.cache,Qn(e,te,l),l!==a.cache&&V1(e,[te],n,!0))),ue(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=e.pendingProps,l.name!=null&&l.name!=="auto"?e.flags|=t===null?18882560:18874368:pt&&Xu(e),t!==null&&t.memoizedProps.name!==l.name?e.flags|=4194816:la(t,e),ue(t,e,l.children,n),e.child;case 29:throw e.pendingProps}throw Error(f(156,e.tag))}function Cn(t){t.flags|=4}function C0(t,e,n,l,a){var u;if((u=(t.mode&32)!==0)&&(u=n===null?d4(e,l):d4(e,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),u){if(t.flags|=16777216,(a&335544128)===a)if(t.stateNode.complete)t.flags|=8192;else if(p3())t.flags|=8192;else throw Nl=Iu,J1}else t.flags&=-16777217}function kf(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!v4(e))if(p3())t.flags|=8192;else throw Nl=Iu,J1}function gi(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?r2():536870912,t.lanes|=e,sa|=e)}function tu(t,e){if(!pt)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function Gt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,l=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=l,t.childLanes=n,e}function I5(t,e,n){var l=e.pendingProps;switch(Y1(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Gt(e),null;case 1:return Gt(e),null;case 3:return n=e.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),Mn(te),Ot(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Fl(e)?Cn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,G1())),Gt(e),null;case 26:var a=e.type,u=e.memoizedState;return t===null?(Cn(e),u!==null?(Gt(e),kf(e,u)):(Gt(e),C0(e,a,null,l,n))):u?u!==t.memoizedState?(Cn(e),Gt(e),kf(e,u)):(Gt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==l&&Cn(e),Gt(e),C0(e,a,t,l,n)),null;case 27:if(Ie(e),n=Pt.current,a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Cn(e);else{if(!l){if(e.stateNode===null)throw Error(f(166));return Gt(e),e.subtreeFlags&=-33554433,null}t=ce.current,Fl(e)?ms(e):(t=a4(a,l,n),e.stateNode=t,Cn(e))}return Gt(e),e.subtreeFlags&=-33554433,null;case 5:if(Ie(e),a=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==l&&Cn(e);else{if(!l){if(e.stateNode===null)throw Error(f(166));return Gt(e),e.subtreeFlags&=-33554433,null}if(u=ce.current,Fl(e))ms(e);else{var c=ru(Pt.current);switch(u){case 1:u=c.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:u=c.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":u=c.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":u=c.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":u=c.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?c.createElement("select",{is:l.is}):c.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?c.createElement(a,{is:l.is}):c.createElement(a)}}u[de]=e,u[Ee]=l;t:for(c=e.child;c!==null;){if(c.tag===5||c.tag===6)u.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break t;for(;c.sibling===null;){if(c.return===null||c.return===e)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}e.stateNode=u;t:switch(ge(u,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&Cn(e)}}return Gt(e),e.subtreeFlags&=-33554433,C0(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==l&&Cn(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(f(166));if(t=Pt.current,Fl(e)){if(t=e.stateNode,n=e.memoizedProps,l=null,a=fe,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}t[de]=e,t=!!(t.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||q3(t.nodeValue,n)),t||Gn(e,!0)}else t=ru(t).createTextNode(l),t[de]=e,e.stateNode=t}return Gt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(l=Fl(e),n!==null){if(t===null){if(!l)throw Error(f(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(f(557));t[de]=e}else pl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Gt(e),t=!1}else n=G1(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(qe(e),e):(qe(e),null);if((e.flags&128)!==0)throw Error(f(558))}return Gt(e),null;case 13:if(l=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Fl(e),l!==null&&l.dehydrated!==null){if(t===null){if(!a)throw Error(f(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(f(317));a[de]=e}else pl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Gt(e),a=!1}else a=G1(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(qe(e),e):(qe(e),null)}return qe(e),(e.flags&128)!==0?(e.lanes=n,e):(n=l!==null,t=t!==null&&t.memoizedState!==null,n&&(l=e.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==a&&(l.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),gi(e,e.updateQueue),Gt(e),null);case 4:return Ot(),t===null&&dc(e.stateNode.containerInfo),e.flags|=67108864,Gt(e),null;case 10:return Mn(e.type),Gt(e),null;case 19:if(n0(e),l=e.memoizedState,l===null)return Gt(e),null;if(a=(e.flags&128)!==0,u=l.rendering,u===null)if(a)tu(l,!1);else{if(Jt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=ni(t),u!==null){for(e.flags|=128,tu(l,!1),t=u.updateQueue,e.updateQueue=t,gi(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)os(n,t),n=n.sibling;return Wa(e,me.current&1|2),pt&&Nn(e,l.treeForkCount),e.child}t=t.sibling}l.tail!==null&&De()>Ai&&(e.flags|=128,a=!0,tu(l,!1),e.lanes=4194304)}else{if(!a)if(t=ni(u),t!==null){if(e.flags|=128,a=!0,t=t.updateQueue,e.updateQueue=t,gi(e,t),tu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!pt)return Gt(e),null}else 2*De()-l.renderingStartTime>Ai&&n!==536870912&&(e.flags|=128,a=!0,tu(l,!1),e.lanes=4194304);l.isBackwards?(u.sibling=e.child,e.child=u):(t=l.last,t!==null?t.sibling=u:e.child=u,l.last=u)}if(l.tail!==null){t=l.tail;t:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return l.rendering=t,l.tail=t.sibling,l.renderingStartTime=De(),t.sibling=null,u=me.current,u=a?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||pt?Wa(e,u):(n=u,_t(he,e),_t(me,n),Se===null&&(Se=e)),pt&&Nn(e,l.treeForkCount),t}return Gt(e),null;case 22:case 23:return qe(e),t0(),l=e.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(n&536870912)!==0&&(e.flags&128)===0&&(Gt(e),e.subtreeFlags&6&&(e.flags|=8192)):Gt(e),n=e.updateQueue,n!==null&&gi(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==n&&(e.flags|=2048),t!==null&&Rt(Tl),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Mn(te),Gt(e),null;case 25:return null;case 30:return e.flags|=33554432,Gt(e),null}throw Error(f(156,e.tag))}function P5(t,e){switch(Y1(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Mn(te),Ot(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Ie(e),null;case 31:if(e.memoizedState!==null){if(qe(e),e.alternate===null)throw Error(f(340));pl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(qe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(f(340));pl()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return n0(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Ot(),null;case 10:return Mn(e.type),null;case 22:case 23:return qe(e),t0(),t!==null&&Rt(Tl),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Mn(te),null;case 25:return null;default:return null}}function Bf(t,e){switch(Y1(e),e.tag){case 3:Mn(te),Ot();break;case 26:case 27:case 5:Ie(e);break;case 4:Ot();break;case 31:e.memoizedState!==null&&qe(e);break;case 13:qe(e);break;case 19:n0(e);break;case 10:Mn(e.type);break;case 22:case 23:qe(e),t0(),t!==null&&Rt(Tl);break;case 24:Mn(te)}}function eu(t,e){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var a=l.next;n=a;do{if((n.tag&t)===t){l=void 0;var u=n.create,c=n.inst;l=u(),c.destroy=l}n=n.next}while(n!==a)}}catch(o){qt(e,e.return,o)}}function $n(t,e,n){try{var l=e.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var u=a.next;l=u;do{if((l.tag&t)===t){var c=l.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,a=e;var m=n,N=o;try{N()}catch(O){qt(a,m,O)}}}l=l.next}while(l!==u)}}catch(O){qt(e,e.return,O)}}function Yf(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{_s(e,n)}catch(l){qt(t,t.return,l)}}}function Lf(t,e,n){n.props=_l(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(l){qt(t,e,l)}}function on(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:var a=t.stateNode,u=jn(t.memoizedProps,a);(a.ref===null||a.ref.name!==u)&&(a.ref=J3(u)),l=a.ref;break;case 7:if(t.stateNode===null){var c=new Ge(t);d(t.child,!1,Q6,c,void 0,void 0),t.stateNode=c}l=t.stateNode;break;default:l=t.stateNode}typeof n=="function"?t.refCleanup=n(l):n.current=l}}catch(o){qt(t,e,o)}}function ye(t,e){var n=t.ref,l=t.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(a){qt(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){qt(t,e,a)}else n.current=null}function pi(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)t4(t.stateNode,e[n])}function Gf(t){for(var e=t.return;e!==null&&(w0(e)&&t4(t.stateNode,e.stateNode),!D0(e));)e=e.return}function nu(t){for(var e=t.return;e!==null&&(w0(e)&&V6(t.stateNode,e.stateNode),!D0(e));)e=e.return}function D0(t){return t.tag===5||t.tag===3||t.tag===27}function w0(t){return t&&t.tag===7&&t.stateNode!==null}function R0(t){var e=t.type,n=t.memoizedProps,l=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break t;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(a){qt(t,t.return,a)}}function U0(t,e,n){try{var l=t.stateNode;N6(l,t.type,n,e),l[Ee]=e}catch(a){qt(t,t.return,a)}}function Qf(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&al(t.type)||t.tag===4}function H0(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Qf(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&al(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function q0(t,e,n,l){var a=t.tag;if(a===5||a===6)a=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(a),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=cn)),pi(t,l),Ct=!0;else if(a!==4&&(a===27&&(pi(t,l),l=null,al(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(q0(t,e,n,l),t=t.sibling;t!==null;)q0(t,e,n,l),t=t.sibling}function bi(t,e,n,l){var a=t.tag;if(a===5||a===6)a=t.stateNode,e?n.insertBefore(a,e):n.appendChild(a),pi(t,l),Ct=!0;else if(a!==4&&(a===27&&(pi(t,l),l=null,al(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(bi(t,e,n,l),t=t.sibling;t!==null;)bi(t,e,n,l),t=t.sibling}function Vf(t){var e=t.stateNode,n=t.memoizedProps;try{for(var l=t.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);ge(e,l,n),e[de]=t,e[Ee]=n}catch(u){qt(t,t.return,u)}}var Si=!1,ke=null;function Xf(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Si=!0)}var rn=null;function Zf(){var t=rn;return rn=null,t}var _e=0;function aa(t,e,n,l,a){return _e=0,Kf(t.child,e,n,l,a)}function Kf(t,e,n,l,a){for(var u=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(l!==null){var o=Sc(c);l.push(o),o.view&&(u=!0)}else u||Sc(c).view&&(u=!0);Si=!0,Z3(c,_e===0?e:e+"_"+_e,n),_e++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&a||Kf(t.child,e,n,l,a)&&(u=!0));t=t.sibling}return u}function dn(t,e){for(;t!==null;)t.tag===5?K3(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||dn(t.child,e)),t=t.sibling}function xi(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(xi(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(f(544));var n=e.name;e=Tn(e.default,e.share),e!=="none"&&(aa(t,n,e,null,!1)||dn(t.child,!1))}t=t.sibling}}function k0(t,e){if(t.tag===30){var n=t.stateNode,l=t.memoizedProps,a=jn(l,n),u=Tn(l.default,n.paired?l.share:l.enter);u!=="none"?aa(t,a,u,null,!1)?(xi(t),n.paired||e||da(t,l.onEnter)):dn(t.child,!1):xi(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)k0(t,e),t=t.sibling;else xi(t)}function B0(t){if(ke!==null&&ke.size!==0){var e=ke;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var a=e.get(l);if(a!==void 0){var u=Tn(n.default,n.share);if(u!=="none"&&(aa(t,l,u,null,!1)?(u=t.stateNode,a.paired=u,u.paired=a,da(t,n.onShare)):dn(t.child,!1)),e.delete(l),e.size===0)break}}}B0(t)}t=t.sibling}}}function Y0(t){if(t.tag===30){var e=t.memoizedProps,n=jn(e,t.stateNode),l=ke!==null?ke.get(n):void 0,a=Tn(e.default,l!==void 0?e.share:e.exit);a!=="none"&&(aa(t,n,a,null,!1)?l!==void 0?(a=t.stateNode,l.paired=a,a.paired=l,ke.delete(n),da(t,e.onShare)):da(t,e.onExit):dn(t.child,!1)),ke!==null&&B0(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Y0(t),t=t.sibling;else ke!==null&&B0(t)}function Jf(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=jn(e,t.stateNode);e=Tn(e.default,e.update),t.flags&=-5,e!=="none"&&aa(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Jf(t);t=t.sibling}}function L0(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,dn(t.child,!1))}L0(t)}t=t.sibling}}function ji(t){if(t.tag===30)t.stateNode.paired=null,dn(t.child,!1),L0(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ji(t),t=t.sibling;else L0(t)}function Wf(t){for(t=t.child;t!==null;)t.tag===30?dn(t.child,!1):(t.subtreeFlags&33554432)!==0&&Wf(t),t=t.sibling}function G0(t,e,n,l,a,u,c){for(var o=!1;e!==null;){if(e.tag===5){var m=e.stateNode;if(u!==null&&_e<u.length){var N=u[_e],O=Sc(m);(N.view||O.view)&&(o=!0);var w;if(w=(t.flags&4)===0)if(O.clip)w=!0;else{w=N.rect;var T=O.rect;w=w.y!==T.y||w.x!==T.x||w.height!==T.height||w.width!==T.width}w&&(t.flags|=4),O.abs?O=!N.abs:(N=N.rect,O=O.rect,O=N.height!==O.height||N.width!==O.width),O&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Z3(m,_e===0?n:n+"_"+_e,a),o&&(t.flags&4)!==0||(rn===null&&(rn=[]),rn.push(m,_e===0?l:l+"_"+_e,e.memoizedProps)),_e++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c?t.flags|=e.flags&32:G0(t,e.child,n,l,a,u,c)&&(o=!0));e=e.sibling}return o}function Ff(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,l=t.stateNode,a=jn(n,l),u=Tn(n.default,n.update),c;c=t.memoizedState,t.memoizedState=null,l=t;var o=t.child;_e=0,a=G0(l,o,a,a,u,c,!1),(t.flags&4)!==0&&a&&da(t,n.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ff(t);t=t.sibling}}var oe=!1,Ut=!1,vn=!1,Q0=!1,$f=typeof WeakSet=="function"?WeakSet:Set,re=null,hn=!1,lu=!1,Ti=!1,V0=!1;function t6(t,e,n){if(t=t.containerInfo,mc=ja,t=ts(t),O1(t)){if("selectionStart"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var u=a.anchorOffset,c=a.focusNode;a=a.focusOffset;try{l.nodeType,c.nodeType}catch{l=null;break t}var o=0,m=-1,N=-1,O=0,w=0,T=t,A=null;e:for(;;){for(var Y;T!==l||u!==0&&T.nodeType!==3||(m=o+u),T!==c||a!==0&&T.nodeType!==3||(N=o+a),T.nodeType===3&&(o+=T.nodeValue.length),(Y=T.firstChild)!==null;)A=T,T=Y;for(;;){if(T===t)break e;if(A===l&&++O===u&&(m=o),A===c&&++w===a&&(N=o),(Y=T.nextSibling)!==null)break;T=A,A=T.parentNode}T=Y}l=m===-1||N===-1?null:{start:m,end:N}}else l=null}l=l||{start:0,end:0}}else l=null;for(yc={focusedElem:t,selectionRange:l},ja=!1,n=(n&335544064)===n,re=e,e=n?9270:1024;re!==null;){if(t=re,n&&(l=t.deletions,l!==null))for(u=0;u<l.length;u++)n&&Y0(l[u]);if(t.alternate===null&&(t.flags&2)!==0)n&&Xf(t),zi(n);else{if(t.tag===22){if(l=t.alternate,t.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&Y0(l),zi(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Xf(t),zi(n);continue}}l=t.child,(t.subtreeFlags&e)!==0&&l!==null?(l.return=t,re=l):(n&&Jf(t),zi(n))}}ke=null}function zi(t){for(;re!==null;){var e=re,n=t,l=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){n=void 0,a=l.memoizedProps,l=l.memoizedState;var u=e.stateNode;try{var c=_l(e.type,a);n=u.getSnapshotBeforeUpdate(c,l),u.__reactInternalSnapshotBeforeUpdate=n}catch(o){qt(e,e.return,o)}}break;case 3:if((a&1024)!==0){if(l=e.stateNode.containerInfo,n=l.nodeType,n===9)Tc(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Tc(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=jn(l.memoizedProps,l.stateNode),a=e.memoizedProps,a=Tn(a.default,a.update),a!=="none"&&aa(l,n,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(f(163))}if(l=e.sibling,l!==null){l.return=e.return,re=l;break}re=e.return}}function If(t,e,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:mn(t,n),l&4&&eu(5,n);break;case 1:if(mn(t,n),l&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(c){qt(n,n.return,c)}else{var a=_l(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(c){qt(n,n.return,c)}}l&64&&Yf(n),l&512&&on(n,n.return);break;case 3:if(mn(t,n),l&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{_s(t,e)}catch(c){qt(n,n.return,c)}}break;case 27:e===null&&l&4&&Vf(n);case 26:case 5:mn(t,n),e===null&&l&4&&R0(n),l&512&&on(n,n.return);break;case 12:mn(t,n);break;case 31:mn(t,n),l&4&&n3(t,n);break;case 13:mn(t,n),l&4&&l3(t,n),l&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=d6.bind(null,n),K6(t,n))));break;case 22:if(l=n.memoizedState!==null||oe,!l){var u=e!==null&&e.memoizedState!==null||Ut;e=oe,a=Ut,oe=l,(Ut=u)&&!a?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),nn(t,n,l)):mn(t,n),oe=e,Ut=a}break;case 30:mn(t,n),l&512&&on(n,n.return);break;case 7:l&512&&on(n,n.return);default:mn(t,n)}}function X0(t,e){for(t=t.child;t!==null;)Pf(t,e),t=t.sibling}function Pf(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=t.stateNode,u=t.memoizedProps.style,c=u!=null&&u.hasOwnProperty("display")?u.display:null;a.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(m){qt(t,t.return,m)}Z0(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ct=!0}catch(m){qt(t,t.return,m)}break;case 18:try{var o=t.stateNode;e?X3(o,!0):X3(t.stateNode,!1)}catch(m){qt(t,t.return,m)}break;case 22:case 23:t.memoizedState===null&&X0(t,e);break;default:X0(t,e)}}function Z0(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var n=t,l=e;switch(n.tag){case 4:Pf(n,l);break t;case 22:n.memoizedState===null&&Z0(n,l);break t;default:Z0(n,l)}}t=t.sibling}}function t3(t){var e=t.alternate;e!==null&&(t.alternate=null,t3(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Au(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qt=null,Ae=!1;function tn(t,e,n){for(n=n.child;n!==null;)e3(t,e,n),n=n.sibling}function e3(t,e,n){if(we&&typeof we.onCommitFiberUnmount=="function")try{we.onCommitFiberUnmount(Ea,n)}catch{}switch(n.tag){case 26:Ut||ye(n,e),tn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ut&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ut||ye(n,e),nu(n);var l=Qt,a=Ae;al(n.type)&&(Qt=n.stateNode,Ae=!1),tn(t,e,n),u4(n.stateNode,n.type,n.memoizedProps),Qt=l,Ae=a;break;case 5:Ut||ye(n,e),nu(n);case 6:if(n.tag===6&&nu(n),l=Qt,a=Ae,Qt=null,tn(t,e,n),Qt=l,Ae=a,Qt!==null)if(Ae)try{(Qt.nodeType===9?Qt.body:Qt.nodeName==="HTML"?Qt.ownerDocument.body:Qt).removeChild(n.stateNode),Ct=!0}catch(u){qt(n,e,u)}else try{Qt.removeChild(n.stateNode),Ct=!0}catch(u){qt(n,e,u)}break;case 18:Qt!==null&&(Ae?(t=Qt,V3(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Ta(t)):V3(Qt,n.stateNode));break;case 4:l=Qt,a=Ae,Qt=n.stateNode.containerInfo,Ae=!0,tn(t,e,n),Qt=l,Ae=a;break;case 0:case 11:case 14:case 15:$n(2,n,e),Ut||$n(4,n,e),tn(t,e,n);break;case 1:Ut||(ye(n,e),l=n.stateNode,typeof l.componentWillUnmount=="function"&&Lf(n,e,l)),tn(t,e,n);break;case 21:tn(t,e,n);break;case 22:Ut=(l=Ut)||n.memoizedState!==null,tn(t,e,n),Ut=l;break;case 30:ye(n,e),tn(t,e,n);break;case 7:Ut||ye(n,e),tn(t,e,n);break;default:tn(t,e,n)}}function n3(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ta(t)}catch(n){qt(e,e.return,n)}}}function l3(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ta(t)}catch(n){qt(e,e.return,n)}}function e6(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new $f),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new $f),e;default:throw Error(f(435,t.tag))}}function Ni(t,e){var n=e6(t);e.forEach(function(l){if(!n.has(l)){n.add(l);var a=v6.bind(null,t,l);l.then(a,a)}})}function Te(t,e,n){var l=e.deletions;if(l!==null)for(var a=0;a<l.length;a++){var u=l[a],c=t,o=e,m=o;t:for(;m!==null;){switch(m.tag){case 27:if(al(m.type)){Qt=m.stateNode,Ae=!1;break t}break;case 5:Qt=m.stateNode,Ae=!1;break t;case 3:case 4:Qt=m.stateNode.containerInfo,Ae=!0;break t}m=m.return}if(Qt===null)throw Error(f(160));e3(c,o,u),Qt=null,Ae=!1,c=u.alternate,c!==null&&(c.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)a3(e,t,n),e=e.sibling}var en=null;function a3(t,e,n){var l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var c=l[u];c.ref.impl=c.nextImpl}Te(e,t,n),ze(t),a&4&&($n(3,t,t.return),eu(3,t),$n(5,t,t.return));break;case 1:Te(e,t,n),ze(t),a&512&&(Ut||l===null||ye(l,l.return)),a&64&&oe&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(u=en,Te(e,t,n),ze(t),a&512&&(Ut||l===null||ye(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,n=t.memoizedState,l===null)if(n===null)if(t.stateNode===null)if(oe)t.stateNode=L3(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,n=t.memoizedProps,a=u.ownerDocument||u;e:switch(e){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Aa]||l[de]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(e),a.head.insertBefore(l,a.querySelector("head > title"))),ge(l,e,n),l[de]=t,se(l),e=l;break t;case"link":if(u=r4("link","href",a).get(e+(n.href||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(c,1);break e}}l=a.createElement(e),ge(l,e,n),a.head.appendChild(l);break;case"meta":if(u=r4("meta","content",a).get(e+(n.content||""))){for(c=0;c<u.length;c++)if(l=u[c],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(c,1);break e}}l=a.createElement(e),ge(l,e,n),a.head.appendChild(l);break;default:throw Error(f(468,e))}l[de]=t,se(l),e=l}t.stateNode=e}else oe||Oc(u,t.type,t.stateNode);else t.stateNode=o4(u,n,t.memoizedProps);else a!==n?(a===null?(e=l.stateNode,e===null||Ut||e.parentNode.removeChild(e)):a.count--,n===null?oe||Oc(u,t.type,t.stateNode):o4(u,n,t.memoizedProps)):n===null&&t.stateNode!==null&&U0(t,t.memoizedProps,l.memoizedProps);break;case 27:Te(e,t,n),ze(t),a&512&&(Ut||l===null||ye(l,l.return)),l!==null&&a&4&&U0(t,t.memoizedProps,l.memoizedProps);break;case 5:if(u=vn,vn=!1,Te(e,t,n),vn=u,ze(t),a&512&&(Ut||l===null||ye(l,l.return)),t.flags&32){e=t.stateNode;try{Yl(e,""),Ct=!0}catch(O){qt(t,t.return,O)}}a&4&&t.stateNode!=null&&(e=t.memoizedProps,U0(t,e,l!==null?l.memoizedProps:e)),a&1024&&(Q0=!0);break;case 6:if(Te(e,t,n),ze(t),a&4){if(t.stateNode===null)throw Error(f(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,Ct=!0}catch(O){qt(t,t.return,O)}}break;case 3:if(Ct=!1,Yi=null,u=en,en=du(e.containerInfo),Te(e,t,n),en=u,ze(t),a&4&&l!==null&&l.memoizedState.isDehydrated)try{Ta(e.containerInfo)}catch(O){qt(t,t.return,O)}Q0&&(Q0=!1,u3(t)),Ct=!1;break;case 4:a=vn,vn=oe,l=z2(),u=en,en=du(t.stateNode.containerInfo),Te(e,t,n),ze(t),en=u,Ct&&lu&&(Ti=!0),Ct=l,vn=a;break;case 12:Te(e,t,n),ze(t);break;case 31:Te(e,t,n),ze(t),a&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ni(t,e)));break;case 13:Te(e,t,n),ze(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(_i=De()),a&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ni(t,e)));break;case 22:u=t.memoizedState!==null,c=l!==null&&l.memoizedState!==null;var o=oe,m=Ut,N=vn;oe=o||u,vn=N||u,Ut=m||c,Te(e,t,n),Ut=m,vn=N,oe=o,ze(t),a&8192&&(e=t.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,!u||l===null||c||oe||Ut||(e=c||Ut,n=oe,l=Ut,oe=u||oe,Ut=e,In(t,2),oe=n,Ut=l),!u&&vn||X0(t,u)),a&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,Ni(t,n))));break;case 19:Te(e,t,n),ze(t),a&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ni(t,e)));break;case 30:a&512&&(Ut||l===null||ye(l,l.return)),a=z2(),u=lu,c=(n&335544064)===n,o=t.memoizedProps,lu=c&&Tn(o.default,o.update)!=="none",Te(e,t,n),ze(t),c&&l!==null&&Ct&&(t.flags|=4),lu=u,Ct=a;break;case 21:break;case 7:a&512&&(Ut||l===null||ye(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=t);default:Te(e,t,n),ze(t)}}function ze(t){var e=t.flags;if(e&2){try{for(var n,l=t.return;l!==null;){if(Qf(l)){n=l;break}l=l.return}l=null;for(var a=t.return;a!==null;){if(w0(a)){var u=a.stateNode;l===null?l=[u]:l.push(u)}if(D0(a))break;a=a.return}var c=l;if(n==null)throw Error(f(160));switch(n.tag){case 27:var o=n.stateNode,m=H0(t);bi(t,m,o,c);break;case 5:var N=n.stateNode;n.flags&32&&(Yl(N,""),n.flags&=-33);var O=H0(t);bi(t,O,N,c);break;case 3:case 4:var w=n.stateNode.containerInfo,T=H0(t);q0(t,T,w,c);break;default:throw Error(f(161))}}catch(A){qt(t,t.return,A)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function u3(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;u3(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,ja=!0,e.reset(),ja=!1),t=t.sibling}}function ua(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)i3(e,t),e=e.sibling;else Ff(e)}function i3(t,e){var n=t.alternate;if(n===null)k0(t,!1);else switch(t.tag){case 3:if(V0=hn=!1,Zf(),ua(e,t),!hn&&!Ti){if(t=rn,t!==null)for(var l=0;l<t.length;l+=3){n=t[l];var a=t[l+1];K3(n,t[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),V0=!0}rn=null;break;case 5:ua(e,t);break;case 4:l=hn,hn=!1,ua(e,t),hn&&(Ti=!0),hn=l;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?k0(t,!1):ua(e,t));break;case 30:l=hn,a=Zf(),hn=!1,ua(e,t),hn&&(t.flags|=4);var u=t.memoizedProps,c=t.stateNode;e=jn(u,c),c=jn(n.memoizedProps,c);var o=Tn(u.default,u.update);o==="none"?e=!1:(u=n.memoizedState,n.memoizedState=null,n=t.child,_e=0,e=G0(t,n,e,c,o,u,!0),_e!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(da(t,t.memoizedProps.onUpdate),rn=a):a!==null&&(a.push.apply(a,rn),rn=a),hn=(t.flags&32)!==0?!0:l;break;default:ua(e,t)}}function mn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)If(t,e.alternate,e),e=e.sibling}function In(t,e){for(t=t.child;t!==null;){var n=t,l=e;switch(n.tag){case 0:case 11:case 14:case 15:$n(4,n,n.return),In(n,l);break;case 1:ye(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Lf(n,n.return,a),In(n,l);break;case 27:(l&2)!==0&&u4(n.stateNode,n.type,n.memoizedProps);case 5:ye(n,n.return),n.tag!==5&&n.tag!==27||nu(n),In(n,l);break;case 6:nu(n);break;case 26:ye(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||Ut||a.parentNode.removeChild(a),In(n,l);break;case 22:n.memoizedState===null&&In(n,l);break;case 30:ye(n,n.return),In(n,l);break;case 7:ye(n,n.return);default:In(n,l)}t=t.sibling}}function nn(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var l=e.alternate,a=t,u=e,c=u.flags,o=(n&1)!==0;switch(u.tag){case 0:case 11:case 15:nn(a,u,n),eu(4,u);break;case 1:if(nn(a,u,n),l=u,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(O){qt(l,l.return,O)}if(l=u,a=l.updateQueue,a!==null){var m=l.stateNode;try{var N=a.shared.hiddenCallbacks;if(N!==null)for(a.shared.hiddenCallbacks=null,a=0;a<N.length;a++)Ms(N[a],m)}catch(O){qt(l,l.return,O)}}o&&c&64&&Yf(u),on(u,u.return);break;case 27:(n&2)!==0&&Vf(u);case 5:u.tag!==5&&u.tag!==27||Gf(u),nn(a,u,n),o&&l===null&&c&4&&R0(u),on(u,u.return);break;case 6:Gf(u);break;case 26:m=u.stateNode,u.memoizedState!==null||m===null||oe||Oc(du(m.ownerDocument),u.type,m),nn(a,u,n),o&&l===null&&c&4&&R0(u),on(u,u.return);break;case 12:nn(a,u,n);break;case 31:nn(a,u,n),o&&c&4&&n3(a,u);break;case 13:nn(a,u,n),o&&c&4&&l3(a,u);break;case 22:u.memoizedState===null&&nn(a,u,n),on(u,u.return);break;case 30:nn(a,u,n),on(u,u.return);break;case 7:on(u,u.return);default:nn(a,u,n)}e=e.sibling}}function K0(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Ga(n))}function J0(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ga(t))}function We(t,e,n,l){var a=(n&335544064)===n;if(e.subtreeFlags&(a?10262:10256))for(e=e.child;e!==null;)c3(t,e,n,l),e=e.sibling;else a&&Wf(e)}function c3(t,e,n,l){var a=(n&335544064)===n;a&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&ji(e);var u=e.flags;switch(e.tag){case 0:case 11:case 15:We(t,e,n,l),u&2048&&eu(9,e);break;case 1:We(t,e,n,l);break;case 3:We(t,e,n,l),a&&V0&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,e.alternate!==null&&(u=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==u&&(e.refCount++,u!=null&&Ga(u)));break;case 12:if(u&2048){We(t,e,n,l),u=e.stateNode;try{var c=e.memoizedProps,o=c.id,m=c.onPostCommit;typeof m=="function"&&m(o,e.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(N){qt(e,e.return,N)}}else We(t,e,n,l);break;case 31:We(t,e,n,l);break;case 13:We(t,e,n,l);break;case 23:break;case 22:c=e.stateNode,o=e.alternate,e.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&ji(o),c._visibility&2?We(t,e,n,l):au(t,e)):(a&&o!==null&&o.memoizedState!==null&&ji(e),c._visibility&2?We(t,e,n,l):(c._visibility|=2,ia(t,e,n,l,(e.subtreeFlags&10256)!==0||!1))),u&2048&&K0(o,e);break;case 24:We(t,e,n,l),u&2048&&J0(e.alternate,e);break;case 30:a&&(u=e.alternate,u!==null&&(dn(u.child,!0),dn(e.child,!0))),We(t,e,n,l);break;default:We(t,e,n,l)}}function ia(t,e,n,l,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,c=e,o=n,m=l,N=c.flags;switch(c.tag){case 0:case 11:case 15:ia(u,c,o,m,a),eu(8,c);break;case 23:break;case 22:var O=c.stateNode;c.memoizedState!==null?O._visibility&2?ia(u,c,o,m,a):au(u,c):(O._visibility|=2,ia(u,c,o,m,a)),a&&N&2048&&K0(c.alternate,c);break;case 24:ia(u,c,o,m,a),a&&N&2048&&J0(c.alternate,c);break;default:ia(u,c,o,m,a)}e=e.sibling}}function au(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,l=e,a=l.flags;switch(l.tag){case 22:au(n,l),a&2048&&K0(l.alternate,l);break;case 24:au(n,l),a&2048&&J0(l.alternate,l);break;default:au(n,l)}e=e.sibling}}var Al=8192;function Ol(t,e,n){if(t.subtreeFlags&Al)for(t=t.child;t!==null;)s3(t,e,n),t=t.sibling}function s3(t,e,n){switch(t.tag){case 26:Ol(t,e,n),t.flags&Al&&(t.memoizedState!==null?cd(n,en,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&m4(n,t)));break;case 5:Ol(t,e,n),t.flags&Al&&(t=t.stateNode,(e&335544128)===e&&m4(n,t));break;case 3:case 4:var l=en;en=du(t.stateNode.containerInfo),Ol(t,e,n),en=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Al,Al=16777216,Ol(t,e,n),Al=l):Ol(t,e,n));break;case 30:if((t.flags&Al)!==0&&(l=t.memoizedProps.name,l!=null&&l!=="auto")){var a=t.stateNode;a.paired=null,ke===null&&(ke=new Map),ke.set(l,a)}Ol(t,e,n);break;default:Ol(t,e,n)}}function f3(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function uu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];re=l,r3(l,t)}f3(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)o3(t),t=t.sibling}function o3(t){switch(t.tag){case 0:case 11:case 15:uu(t),t.flags&2048&&$n(9,t,t.return);break;case 3:uu(t);break;case 12:uu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ei(t)):uu(t);break;default:uu(t)}}function Ei(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];re=l,r3(l,t)}f3(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:$n(8,e,e.return),Ei(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Ei(e));break;default:Ei(e)}t=t.sibling}}function r3(t,e){for(;re!==null;){var n=re;switch(n.tag){case 0:case 11:case 15:$n(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ga(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,re=l;else t:for(n=t;re!==null;){l=re;var a=l.sibling,u=l.return;if(t3(l),l===n){re=null;break t}if(a!==null){a.return=u,re=a;break t}re=u}}}var n6={getCacheForType:function(t){var e=ve(te),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return ve(te).controller.signal}},l6=typeof WeakMap=="function"?WeakMap:Map,wt=0,Yt=null,xt=null,Nt=0,Ht=0,Be=null,Pn=!1,ca=!1,W0=!1,Dn=0,Jt=0,tl=0,Cl=0,Mi=0,Ye=0,sa=0,iu=null,Oe=null,F0=!1,_i=0,d3=0,Ai=1/0,Oi=null,el=null,Xt=0,ln=null,Dl=null,yn=0,$0=0,I0=null,v3=null,fa=null,oa=null,ra=null,cu=0,Ci=null;function Le(){return(wt&2)!==0&&Nt!==0?Nt&-Nt:Z.T!==null?sc():m2()}function h3(){if(Ye===0)if((Nt&536870912)===0||pt){var t=Nu;Nu<<=1,(Nu&3932160)===0&&(Nu=262144),Ye=t}else Ye=536870912;return t=he.current,t!==null&&(t.flags|=32),Ye}function da(t,e){if(e!=null){var n=t.stateNode,l=n.ref;l===null&&(l=n.ref=J3(jn(t.memoizedProps,n))),oa===null&&(oa=[]),oa.push(e.bind(null,l))}}function Ce(t,e,n){(t===Yt&&(Ht===2||Ht===9)||t.cancelPendingCommit!==null)&&(va(t,0),nl(t,Nt,Ye,!1)),_a(t,n),((wt&2)===0||t!==Yt)&&(t===Yt&&((wt&2)===0&&(Cl|=n),Jt===4&&nl(t,Nt,Ye,!1)),gn(t))}function m3(t,e,n){if((wt&6)!==0)throw Error(f(327));var l=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Ma(t,e),a=l?i6(t,e):tc(t,e,!0),u=l;do{if(a===0){ca&&!l&&nl(t,e,0,!1);break}else{if(n=t.current.alternate,u&&!a6(n)){a=tc(t,e,!1),u=!1;continue}if(a===2){if(u=e,t.errorRecoveryDisabledLanes&u)var c=0;else c=t.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){e=c;t:{var o=t;a=iu;var m=o.current.memoizedState.isDehydrated;if(m&&(va(o,c).flags|=256),c=tc(o,c,!1),c!==2&&c!==6){if(W0&&!m){o.errorRecoveryDisabledLanes|=u,Cl|=u,a=4;break t}u=Oe,Oe=a,u!==null&&(Oe===null?Oe=u:Oe.push.apply(Oe,u))}a=c}if(u=!1,a!==2)continue}}if(a===1){va(t,0),nl(t,e,0,!0);break}t:{switch(l=t,u=a,u){case 0:case 1:throw Error(f(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:nl(l,e,Ye,!Pn);break t;case 2:Oe=null;break;case 3:case 5:break;default:throw Error(f(329))}if((e&62914560)===e&&(a=_i+300-De(),10<a)){if(nl(l,e,Ye,!Pn),Mu(l,0,!0)!==0)break t;yn=e,l.timeoutHandle=bc(y3.bind(null,l,n,Oe,Oi,F0,e,Ye,Cl,sa,Pn,u,"Throttled",-0,0),a);break t}y3(l,n,Oe,Oi,F0,e,Ye,Cl,sa,Pn,u,null,-0,0)}}break}while(!0);gn(t)}function y3(t,e,n,l,a,u,c,o,m,N,O,w,T,A){t.timeoutHandle=-1;var Y=e.subtreeFlags,W=(u&335544064)===u;if(w=null,(W||Y&8192||(Y&16785408)===16785408)&&(w={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:cn},ke=null,s3(e,u,w),W&&(Y=w,W=t.containerInfo,W=(W.nodeType===9?W:W.ownerDocument).__reactViewTransition,W!=null&&(Y.count++,Y.waitingForViewTransition=!0,Y=mu.bind(Y),W.finished.then(Y,Y))),Y=(u&62914560)===u?_i-De():(u&4194048)===u?d3-De():0,Y=sd(w,Y),Y!==null)){yn=u,t.cancelPendingCommit=Y(z3.bind(null,t,e,u,n,l,a,c,o,m,N,O,w,null,T,A)),nl(t,u,c,!N);return}z3(t,e,u,n,l,a,c,o,m,N,O,w)}function a6(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var a=n[l],u=a.getSnapshot;a=a.value;try{if(!He(u(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function nl(t,e,n,l){e=o2(t,e),e&=~Mi,e&=~Cl,t.suspendedLanes|=e,t.pingedLanes&=~e,l&&(t.warmLanes|=e),l=t.expirationTimes;for(var a=e;0<a;){var u=31-Re(a),c=1<<u;l[u]=-1,a&=~c}n!==0&&d2(t,n,e)}function Di(){return(wt&6)===0?(su(0),!1):!0}function P0(){if(xt!==null){if(Ht===0)var t=xt.return;else t=xt,En=bl=null,c0(t),Pl=null,Xa=0,t=xt;for(;t!==null;)Bf(t.alternate,t),t=t.return;xt=null}}function va(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,_6(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),yn=0,P0(),Yt=t,xt=n=zn(t.current,null),Nt=e,Ht=0,Be=null,Pn=!1,ca=Ma(t,e),W0=!1,sa=Ye=Mi=Cl=tl=Jt=0,Oe=iu=null,F0=!1,Dn=o2(t,e),Yu(),n}function g3(t,e){mt=null,Z.H=ri,e===Il||e===$u?(e=Ts(),Ht=3):e===J1?(e=Ts(),Ht=4):Ht=e===j0?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Be=e,xt===null&&(Jt=1,di(t,Xe(e,t.current)))}function p3(){var t=he.current;return t===null?!0:(Nt&4194048)===Nt?Se===null:(Nt&62914560)===Nt||(Nt&536870912)!==0?t===Se:!1}function b3(){var t=Z.H;return Z.H=ri,t===null?ri:t}function S3(){var t=Z.A;return Z.A=n6,t}function wi(){Jt=4,Pn||(Nt&4194048)!==Nt&&he.current!==null||(ca=!0),(tl&134217727)===0&&(Cl&134217727)===0||Yt===null||nl(Yt,Nt,Ye,!1)}function tc(t,e,n){var l=wt;wt|=2;var a=b3(),u=S3();(Yt!==t||Nt!==e)&&(Oi=null,va(t,e)),e=!1;var c=Jt;t:do try{if(Ht!==0&&xt!==null){var o=xt,m=Be;switch(Ht){case 8:P0(),c=6;break t;case 3:case 2:case 9:case 6:he.current===null&&(e=!0);var N=Ht;if(Ht=0,Be=null,ha(t,o,m,N),n&&ca){c=0;break t}break;default:N=Ht,Ht=0,Be=null,ha(t,o,m,N)}}u6(),c=Jt;break}catch(O){g3(t,O)}while(!0);return e&&t.shellSuspendCounter++,En=bl=null,wt=l,Z.H=a,Z.A=u,xt===null&&(Yt=null,Nt=0,Yu()),c}function u6(){for(;xt!==null;)x3(xt)}function i6(t,e){var n=wt;wt|=2;var l=b3(),a=S3();Yt!==t||Nt!==e?(Oi=null,Ai=De()+500,va(t,e)):ca=Ma(t,e);t:do try{if(Ht!==0&&xt!==null){e=xt;var u=Be;e:switch(Ht){case 1:Ht=0,Be=null,ha(t,e,u,1);break;case 2:case 9:if(xs(u)){Ht=0,Be=null,j3(e);break}e=function(){Ht!==2&&Ht!==9||Yt!==t||(Ht=7),gn(t)},u.then(e,e);break t;case 3:Ht=7;break t;case 4:Ht=5;break t;case 7:xs(u)?(Ht=0,Be=null,j3(e)):(Ht=0,Be=null,ha(t,e,u,7));break;case 5:var c=null;switch(xt.tag){case 26:c=xt.memoizedState;case 5:case 27:var o=xt;if(c?v4(c):o.stateNode.complete){Ht=0,Be=null;var m=o.sibling;if(m!==null)xt=m;else{var N=o.return;N!==null?(xt=N,Ri(N)):xt=null}break e}}Ht=0,Be=null,ha(t,e,u,5);break;case 6:Ht=0,Be=null,ha(t,e,u,6);break;case 8:P0(),Jt=6;break t;default:throw Error(f(462))}}c6();break}catch(O){g3(t,O)}while(!0);return En=bl=null,Z.H=l,Z.A=a,wt=n,xt!==null?0:(Yt=null,Nt=0,Yu(),Jt)}function c6(){for(;xt!==null&&!zr();)x3(xt)}function x3(t){var e=qf(t.alternate,t,Dn);t.memoizedProps=t.pendingProps,e===null?Ri(t):xt=e}function j3(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Of(n,e,e.pendingProps,e.type,void 0,Nt);break;case 11:e=Of(n,e,e.pendingProps,e.type.render,e.ref,Nt);break;case 5:c0(e);var l=e;l===fe&&(pt?(Zu(l),l.tag===5&&l.stateNode!=null&&(Lt=l.stateNode)):(Zu(l),pt=!0));default:Bf(n,e),e=xt=os(e,Dn),e=qf(n,e,Dn)}t.memoizedProps=t.pendingProps,e===null?Ri(t):xt=e}function ha(t,e,n,l){En=bl=null,c0(e),Pl=null,Xa=0;var a=e.return;try{if(J5(t,a,e,n,Nt)){Jt=1,di(t,Xe(n,t.current)),xt=null;return}}catch(u){if(a!==null)throw xt=a,u;Jt=1,di(t,Xe(n,t.current)),xt=null;return}e.flags&32768?(pt||l===1?t=!0:ca||(Nt&536870912)!==0?t=!1:(Pn=t=!0,(l===2||l===9||l===3||l===6)&&(l=he.current,l!==null&&l.tag===13&&(l.flags|=16384))),T3(e,t)):Ri(e)}function Ri(t){var e=t;do{if((e.flags&32768)!==0){T3(e,Pn);return}t=e.return;var n=I5(e.alternate,e,Dn);if(n!==null){xt=n;return}if(e=e.sibling,e!==null){xt=e;return}xt=e=t}while(e!==null);Jt===0&&(Jt=5)}function T3(t,e){do{var n=P5(t.alternate,t);if(n!==null){n.flags&=32767,xt=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){xt=t;return}xt=t=n}while(t!==null);Jt=6,xt=null}function z3(t,e,n,l,a,u,c,o,m,N,O,w){t.cancelPendingCommit=null;do Ui();while(Xt!==0);if((wt&6)!==0)throw Error(f(327));if(e!==null){if(e===t.current)throw Error(f(177));t===Yt&&(xt=Yt=null,Nt=0),Dl=e,ln=t,yn=n,I0=a,v3=l,s6(t,e,n,c,o,m,w)}}function s6(t,e,n,l,a,u,c){var o=e.lanes|e.childLanes;if($0=o,o|=U1,Rr(t,n,o,l,a,u),oa=null,(n&335544064)===n?(ra=H5(t),l=10262):(ra=null,l=10256),(e.subtreeFlags&l)!==0||(e.flags&l)!==0?(t.callbackNode=null,t.callbackPriority=0,h6(Tu,function(){return ac(),null})):(t.callbackNode=null,t.callbackPriority=0),Si=!1,l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=Z.T,Z.T=null,a=lt.p,lt.p=2,u=wt,wt|=4;try{t6(t,e,n)}finally{wt=u,lt.p=a,Z.T=l}}Xt=1,Si?fa=R6(c,t.containerInfo,ra,ec,nc,o6,lc,ac,f6):(ec(),nc(),lc())}function f6(t){if(Xt!==0){var e=ln.onRecoverableError;e(t,{componentStack:null})}}function o6(){Xt===3&&(Xt=0,i3(Dl,ln),Xt=4)}function ec(){if(Xt===1){Xt=0;var t=ln,e=Dl,n=yn,l=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||l){l=Z.T,Z.T=null;var a=lt.p;lt.p=2;var u=wt;wt|=4;try{lu=Ti=!1,a3(e,t,n),n=yc;var c=ts(t.containerInfo),o=n.focusedElem,m=n.selectionRange;if(c!==o&&o&&o.ownerDocument&&P2(o.ownerDocument.documentElement,o)){if(m!==null&&O1(o)){var N=m.start,O=m.end;if(O===void 0&&(O=N),"selectionStart"in o)o.selectionStart=N,o.selectionEnd=Math.min(O,o.value.length);else{var w=o.ownerDocument||document,T=w&&w.defaultView||window;if(T.getSelection){var A=T.getSelection(),Y=o.textContent.length,W=Math.min(m.start,Y),yt=m.end===void 0?W:Math.min(m.end,Y);!A.extend&&W>yt&&(c=yt,yt=W,W=c);var z=I2(o,W),p=I2(o,yt);if(z&&p&&(A.rangeCount!==1||A.anchorNode!==z.node||A.anchorOffset!==z.offset||A.focusNode!==p.node||A.focusOffset!==p.offset)){var _=w.createRange();_.setStart(z.node,z.offset),A.removeAllRanges(),W>yt?(A.addRange(_),A.extend(p.node,p.offset)):(_.setEnd(p.node,p.offset),A.addRange(_))}}}}for(w=[],A=o;A=A.parentNode;)A.nodeType===1&&w.push({element:A,left:A.scrollLeft,top:A.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<w.length;o++){var D=w[o];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}ja=!!mc,yc=mc=null}finally{wt=u,lt.p=a,Z.T=l}}t.current=e,Xt=2}}function nc(){if(Xt===2){Xt=0;var t=ln,e=Dl,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=Z.T,Z.T=null;var l=lt.p;lt.p=2;var a=wt;wt|=4;try{If(t,e.alternate,e)}finally{wt=a,lt.p=l,Z.T=n}}Xt=3}}function lc(){if(Xt===4||Xt===3){Xt=0;var t=fa;fa=null,Nr();var e=ln,n=Dl,l=yn,a=v3,u=(l&335544064)===l?10262:10256;if((n.subtreeFlags&u)!==0||(n.flags&u)!==0?Xt=5:(Xt=0,Dl=ln=null,N3(e,e.pendingLanes)),u=e.pendingLanes,u===0&&(el=null),d1(l),n=n.stateNode,we&&typeof we.onCommitFiberRoot=="function")try{we.onCommitFiberRoot(Ea,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Z.T,u=lt.p,lt.p=2,Z.T=null;try{for(var c=e.onRecoverableError,o=0;o<a.length;o++){var m=a[o];c(m.value,{componentStack:m.stack})}}finally{Z.T=n,lt.p=u}}if(a=oa,c=ra,ra=null,a!==null&&(oa=null,c===null&&(c=[]),t!==null))for(m=0;m<a.length;m++)n=(0,a[m])(c),n!==void 0&&t.finished.finally(n);(yn&3)!==0&&Ui(),gn(e),u=e.pendingLanes,(l&261930)!==0&&(u&42)!==0?e===Ci?cu++:(cu=0,Ci=e):(cu=0,Ci=null),su(0)}}function N3(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ga(e)))}function Ui(){return fa!==null&&(fa.skipTransition(),fa=null),ec(),nc(),lc(),ac()}function ac(){if(Xt!==5)return!1;var t=ln,e=$0;$0=0;var n=d1(yn),l=Z.T,a=lt.p;try{lt.p=32>n?32:n,Z.T=null,n=I0,I0=null;var u=ln,c=yn;if(Xt=0,Dl=ln=null,yn=0,(wt&6)!==0)throw Error(f(331));var o=wt;if(wt|=4,o3(u.current),c3(u,u.current,c,n),wt=o,su(0,!1),we&&typeof we.onPostCommitFiberRoot=="function")try{we.onPostCommitFiberRoot(Ea,u)}catch{}return!0}finally{lt.p=a,Z.T=l,N3(t,e)}}function E3(t,e,n){e=Xe(n,e),e=x0(t.stateNode,e,2),t=Kn(t,e,2),t!==null&&(_a(t,2),gn(t))}function qt(t,e,n){if(t.tag===3)E3(t,t,n);else for(;e!==null;){if(e.tag===3){E3(e,t,n);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(el===null||!el.has(l))){t=Xe(n,t),n=jf(2),l=Kn(e,n,2),l!==null&&(Tf(n,l,e,t),_a(l,2),gn(l));break}}e=e.return}}function uc(t,e,n){var l=t.pingCache;if(l===null){l=t.pingCache=new l6;var a=new Set;l.set(e,a)}else a=l.get(e),a===void 0&&(a=new Set,l.set(e,a));a.has(n)||(W0=!0,a.add(n),t=r6.bind(null,t,e,n),e.then(t,t))}function r6(t,e,n){var l=t.pingCache;l!==null&&l.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Yt===t&&(Nt&n)===n&&((Jt===4||Jt===3&&(Nt&62914560)===Nt&&300>De()-_i)&&(wt&2)===0?va(t,0):Mi|=n,sa===Nt&&(sa=0)),gn(t)}function M3(t,e){e===0&&(e=r2()),t=yl(t,e),t!==null&&(_a(t,e),gn(t))}function d6(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),M3(t,n)}function v6(t,e){var n=0;switch(t.tag){case 31:case 13:var l=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(f(314))}l!==null&&l.delete(e),M3(t,n)}function h6(t,e){return s1(t,e)}var ma=null,ya=null,ic=!1,Hi=!1,cc=!1,ll=0;function gn(t){t!==ya&&t.next===null&&(ya===null?ma=ya=t:ya=ya.next=t),Hi=!0,ic||(ic=!0,y6())}function su(t,e){if(!cc&&Hi){cc=!0;do for(var n=!1,l=ma;l!==null;){if(t!==0){var a=l.pendingLanes;if(a===0)var u=0;else{var c=l.suspendedLanes,o=l.pingedLanes;u=(1<<31-Re(42|t)+1)-1,u&=a&~(c&~o),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,C3(l,u))}else u=Nt,u=Mu(l,l===Yt?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||Ma(l,u)||(n=!0,C3(l,u));l=l.next}while(n);cc=!1}}function m6(){_3()}function _3(){Hi=ic=!1;var t=0;ll!==0&&M6()&&(t=ll);for(var e=De(),n=null,l=ma;l!==null;){var a=l.next,u=A3(l,e);u===0?(l.next=null,n===null?ma=a:n.next=a,a===null&&(ya=n)):(n=l,(t!==0||(u&3)!==0)&&(Hi=!0)),l=a}Xt!==0&&Xt!==5||su(t),ll!==0&&(ll=0)}function A3(t,e){for(var n=t.suspendedLanes,l=t.pingedLanes,a=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var c=31-Re(u),o=1<<c,m=a[c];m===-1?((o&n)===0||(o&l)!==0)&&(a[c]=wr(o,e)):m<=e&&(t.expiredLanes|=o),u&=~o}if(e=Yt,n=Nt,n=Mu(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,n===0||t===e&&(Ht===2||Ht===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&f1(l),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Ma(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(l!==null&&f1(l),d1(n)){case 2:case 8:n=s2;break;case 32:n=Tu;break;case 268435456:n=f2;break;default:n=Tu}return l=O3.bind(null,t),n=s1(n,l),t.callbackPriority=e,t.callbackNode=n,e}return l!==null&&l!==null&&f1(l),t.callbackPriority=2,t.callbackNode=null,2}function O3(t,e){if(Xt!==0&&Xt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Ui()&&t.callbackNode!==n)return null;var l=Nt;return l=Mu(t,t===Yt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(m3(t,l,e),A3(t,De()),t.callbackNode!=null&&t.callbackNode===n?O3.bind(null,t):null)}function C3(t,e){if(Ui())return null;m3(t,e,!0)}function y6(){A6(function(){(wt&6)!==0?s1(c2,m6):_3()})}function sc(){if(ll===0){var t=jl;t===0&&(t=zu,zu<<=1,(zu&261888)===0&&(zu=256)),ll=t}return ll}function D3(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Du(t)}function g6(t,e,n,l,a){if(e==="submit"&&n&&n.stateNode===a){var u=D3((a[Ee]||null).action),c=l.submitter;c&&(e=(e=c[Ee]||null)?D3(e.formAction):c.getAttribute("formAction"),e!==null&&(u=e,c=null));var o=new Hu("action","action",null,l,a);t.push({event:o,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ll!==0){var m=new FormData(a,c);y0(n,{pending:!0,data:m,method:a.method,action:u},null,m)}}else typeof u=="function"&&(o.preventDefault(),m=new FormData(a,c),y0(n,{pending:!0,data:m,method:a.method,action:u},u,m))},currentTarget:a}]})}}for(var fc=0;fc<R1.length;fc++){var oc=R1[fc],p6=oc.toLowerCase(),b6=oc[0].toUpperCase()+oc.slice(1);Pe(p6,"on"+b6)}Pe(ls,"onAnimationEnd"),Pe(as,"onAnimationIteration"),Pe(us,"onAnimationStart"),Pe("dblclick","onDoubleClick"),Pe("focusin","onFocus"),Pe("focusout","onBlur"),Pe(_5,"onTransitionRun"),Pe(A5,"onTransitionStart"),Pe(O5,"onTransitionCancel"),Pe(is,"onTransitionEnd"),kl("onMouseEnter",["mouseout","mouseover"]),kl("onMouseLeave",["mouseout","mouseover"]),kl("onPointerEnter",["pointerout","pointerover"]),kl("onPointerLeave",["pointerout","pointerover"]),vl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),vl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),vl("onBeforeInput",["compositionend","keypress","textInput","paste"]),vl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),vl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),vl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),S6=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fu));function w3(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var l=t[n],a=l.event;l=l.listeners;t:{var u=void 0;if(e)for(var c=l.length-1;0<=c;c--){var o=l[c],m=o.instance,N=o.currentTarget;if(o=o.listener,m!==u&&a.isPropagationStopped())break t;u=o,a.currentTarget=N;try{u(a)}catch(O){Bu(O)}a.currentTarget=null,u=m}else for(c=0;c<l.length;c++){if(o=l[c],m=o.instance,N=o.currentTarget,o=o.listener,m!==u&&a.isPropagationStopped())break t;u=o,a.currentTarget=N;try{u(a)}catch(O){Bu(O)}a.currentTarget=null,u=m}}}}function jt(t,e){var n=e[g2];n===void 0&&(n=e[g2]=new Set);var l=t+"__bubble";n.has(l)||(R3(e,t,2,!1),n.add(l))}function rc(t,e,n){var l=0;e&&(l|=4),R3(n,t,l,e)}var qi="_reactListening"+Math.random().toString(36).slice(2);function dc(t){if(!t[qi]){t[qi]=!0,S2.forEach(function(n){n!=="selectionchange"&&(S6.has(n)||rc(n,!1,t),rc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[qi]||(e[qi]=!0,rc("selectionchange",!1,e))}}function R3(t,e,n,l){switch(T4(e)){case 2:var a=dd;break;case 8:a=vd;break;default:a=Dc}n=a.bind(null,e,n,t),a=void 0,!S1||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),l?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function vc(t,e,n,l,a){var u=l;if((e&1)===0&&(e&2)===0&&l!==null)t:for(;;){if(l===null)return;var c=l.tag;if(c===3||c===4){var o=l.stateNode.containerInfo;if(o===a)break;if(c===4)for(c=l.return;c!==null;){var m=c.tag;if((m===3||m===4)&&c.stateNode.containerInfo===a)return;c=c.return}for(;o!==null;){if(c=dl(o),c===null)return;if(m=c.tag,m===5||m===6||m===26||m===27){l=u=c;continue t}o=o.parentNode}}l=l.return}w2(function(){var N=u,O=p1(n),w=[];t:{var T=cs.get(t);if(T!==void 0){var A=Hu,Y=t;switch(t){case"keypress":if(Ru(n)===0)break t;case"keydown":case"keyup":A=a5;break;case"focusin":Y="focus",A=z1;break;case"focusout":Y="blur",A=z1;break;case"beforeblur":case"afterblur":A=z1;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":A=H2;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":A=Zr;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":A=f5;break;case ls:case as:case us:A=Wr;break;case is:A=r5;break;case"scroll":case"scrollend":A=Vr;break;case"wheel":A=v5;break;case"copy":case"cut":case"paste":A=$r;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":A=k2;break;case"submit":A=c5;break;case"toggle":case"beforetoggle":A=m5}var W=(e&4)!==0,yt=!W&&(t==="scroll"||t==="scrollend"),z=W?T!==null?T+"Capture":null:T;W=[];for(var p=N,_;p!==null;){var D=p;if(_=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||_===null||z===null||(D=Ca(p,z),D!=null&&W.push(ou(p,D,_))),yt)break;p=p.return}0<W.length&&(T=new A(T,Y,null,n,O),w.push({event:T,listeners:W}))}}if((e&7)===0){t:{if(A=t==="mouseover"||t==="pointerover",T=t==="mouseout"||t==="pointerout",A&&n!==g1&&(Y=n.relatedTarget||n.fromElement)&&(dl(Y)||Y[Ul]))break t;(T||A)&&(Y=O.window===O?O:(A=O.ownerDocument)?A.defaultView||A.parentWindow:window,T?(A=n.relatedTarget||n.toElement,T=N,A=A?dl(A):null,A!==null&&(yt=y(A),W=A.tag,A!==yt||W!==5&&W!==27&&W!==6)&&(A=null)):(T=null,A=N),T!==A&&(W=H2,D="onMouseLeave",z="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(W=k2,D="onPointerLeave",z="onPointerEnter",p="pointer"),yt=T==null?Y:Oa(T),_=A==null?Y:Oa(A),Y=new W(D,p+"leave",T,n,O),Y.target=yt,Y.relatedTarget=_,D=null,dl(O)===N&&(W=new W(z,p+"enter",A,n,O),W.target=_,W.relatedTarget=yt,D=W),yt=D,W=T&&A?st(T,A,x6):null,T!==null&&U3(w,Y,T,W,!1),A!==null&&yt!==null&&U3(w,yt,A,W,!0)))}t:{if(T=N?Oa(N):window,A=T.nodeName&&T.nodeName.toLowerCase(),A==="select"||A==="input"&&T.type==="file")var X=Z2;else if(V2(T))if(K2)X=N5;else{X=T5;var Et=j5}else A=T.nodeName,!A||A.toLowerCase()!=="input"||T.type!=="checkbox"&&T.type!=="radio"?N&&y1(N.elementType)&&(X=Z2):X=z5;if(X&&(X=X(t,N))){X2(w,X,n,O);break t}Et&&Et(t,T,N)}switch(Et=N?Oa(N):window,t){case"focusin":(V2(Et)||Et.contentEditable==="true")&&(Vl=Et,C1=N,Ba=null);break;case"focusout":Ba=C1=Vl=null;break;case"mousedown":D1=!0;break;case"contextmenu":case"mouseup":case"dragend":D1=!1,es(w,n,O);break;case"selectionchange":if(M5)break;case"keydown":case"keyup":es(w,n,O)}var nt;if(E1)t:{switch(t){case"compositionstart":var ct="onCompositionStart";break t;case"compositionend":ct="onCompositionEnd";break t;case"compositionupdate":ct="onCompositionUpdate";break t}ct=void 0}else Ql?G2(t,n)&&(ct="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(ct="onCompositionStart");ct&&(B2&&n.locale!=="ko"&&(Ql||ct!=="onCompositionStart"?ct==="onCompositionEnd"&&Ql&&(nt=R2()):(kn=O,x1="value"in kn?kn.value:kn.textContent,Ql=!0)),Et=ki(N,ct),0<Et.length&&(ct=new q2(ct,t,null,n,O),w.push({event:ct,listeners:Et}),nt?ct.data=nt:(nt=Q2(n),nt!==null&&(ct.data=nt)))),(nt=g5?p5(t,n):b5(t,n))&&(ct=ki(N,"onBeforeInput"),0<ct.length&&(Et=new q2("onBeforeInput","beforeinput",null,n,O),w.push({event:Et,listeners:ct}),Et.data=nt)),g6(w,t,N,n,O)}w3(w,e)})}function ou(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ki(t,e){for(var n=e+"Capture",l=[];t!==null;){var a=t,u=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||u===null||(a=Ca(t,n),a!=null&&l.unshift(ou(t,a,u)),a=Ca(t,e),a!=null&&l.push(ou(t,a,u))),t.tag===3)return l;t=t.return}return[]}function x6(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function U3(t,e,n,l,a){for(var u=e._reactName,c=[];n!==null&&n!==l;){var o=n,m=o.alternate,N=o.stateNode;if(o=o.tag,m!==null&&m===l)break;o!==5&&o!==26&&o!==27||N===null||(m=N,a?(N=Ca(n,u),N!=null&&c.unshift(ou(n,N,m))):a||(N=Ca(n,u),N!=null&&c.push(ou(n,N,m)))),n=n.return}c.length!==0&&t.push({event:e,listeners:c})}var j6=/\r\n?/g,T6=/\u0000|\uFFFD/g;function H3(t){return(typeof t=="string"?t:""+t).replace(j6,`
`).replace(T6,"")}function q3(t,e){return e=H3(e),H3(t)===e}function kt(t,e,n,l,a,u){switch(n){case"children":if(typeof l=="string")e==="body"||e==="textarea"&&l===""||Yl(t,l);else if(typeof l=="number"||typeof l=="bigint")e!=="body"&&Yl(t,""+l);else return;break;case"className":Cu(t,"class",l);break;case"tabIndex":Cu(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Cu(t,n,l);break;case"style":C2(t,l,u);return;case"data":if(e!=="object"){Cu(t,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=Du(l),t.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(e!=="input"&&kt(t,e,"name",a.name,a,null),kt(t,e,"formEncType",a.formEncType,a,null),kt(t,e,"formMethod",a.formMethod,a,null),kt(t,e,"formTarget",a.formTarget,a,null)):(kt(t,e,"encType",a.encType,a,null),kt(t,e,"method",a.method,a,null),kt(t,e,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(n);break}l=Du(l),t.setAttribute(n,l);break;case"onClick":l!=null&&(t.onclick=cn);return;case"onScroll":l!=null&&jt("scroll",t);return;case"onScrollEnd":l!=null&&jt("scrollend",t);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(f(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(f(60));u?.__html!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}n=Du(l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":l===!0?t.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(n,l):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(n,l):t.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(n):t.setAttribute(n,l);break;case"popover":jt("beforetoggle",t),jt("toggle",t),Ou(t,"popover",l);break;case"xlinkActuate":Sn(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Sn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Sn(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Sn(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Sn(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Sn(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Sn(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Sn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Sn(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ou(t,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Gr.get(n)||n,Ou(t,n,l);else return}Ct=!0}function hc(t,e,n,l,a,u){switch(n){case"style":C2(t,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(f(61));if(n=l.__html,n!=null){if(a.children!=null)throw Error(f(60));u?.__html!==n&&(t.innerHTML=n)}}break;case"children":if(typeof l=="string")Yl(t,l);else if(typeof l=="number"||typeof l=="bigint")Yl(t,""+l);else return;break;case"onScroll":l!=null&&jt("scroll",t);return;case"onScrollEnd":l!=null&&jt("scrollend",t);return;case"onClick":l!=null&&(t.onclick=cn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!x2.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),u=n.slice(2,a?n.length-7:void 0),e=t[Ee]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(u,e,a),typeof l=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(u,l,a);break t}Ct=!0,n in t?t[n]=l:l===!0?t.setAttribute(n,""):Ou(t,n,l)}return}Ct=!0}function ge(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jt("error",t),jt("load",t);var l=!1,a=!1,u;for(u in n)if(n.hasOwnProperty(u)){var c=n[u];if(c!=null)switch(u){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(f(137,e));default:kt(t,e,u,c,n,null)}}a&&kt(t,e,"srcSet",n.srcSet,n,null),l&&kt(t,e,"src",n.src,n,null);return;case"input":jt("invalid",t);var o=u=c=a=null,m=null,N=null;for(l in n)if(n.hasOwnProperty(l)){var O=n[l];if(O!=null)switch(l){case"name":a=O;break;case"type":c=O;break;case"checked":m=O;break;case"defaultChecked":N=O;break;case"value":u=O;break;case"defaultValue":o=O;break;case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(f(137,e));break;default:kt(t,e,l,O,n,null)}}M2(t,u,o,m,N,c,a,!1);return;case"select":jt("invalid",t),l=c=u=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":u=o;break;case"defaultValue":c=o;break;case"multiple":l=o;default:kt(t,e,a,o,n,null)}e=u,n=c,t.multiple=!!l,e!=null?Bl(t,!!l,e,!1):n!=null&&Bl(t,!!l,n,!0);return;case"textarea":jt("invalid",t),u=a=l=null;for(c in n)if(n.hasOwnProperty(c)&&(o=n[c],o!=null))switch(c){case"value":l=o;break;case"defaultValue":a=o;break;case"children":u=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(f(91));break;default:kt(t,e,c,o,n,null)}A2(t,l,a,u);return;case"option":for(m in n)n.hasOwnProperty(m)&&(l=n[m],l!=null)&&(m==="selected"?t.selected=l&&typeof l!="function"&&typeof l!="symbol":kt(t,e,m,l,n,null));return;case"dialog":jt("beforetoggle",t),jt("toggle",t),jt("cancel",t),jt("close",t);break;case"iframe":case"object":jt("load",t);break;case"video":case"audio":for(l=0;l<fu.length;l++)jt(fu[l],t);break;case"image":jt("error",t),jt("load",t);break;case"details":jt("toggle",t);break;case"embed":case"source":case"link":jt("error",t),jt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(N in n)if(n.hasOwnProperty(N)&&(l=n[N],l!=null))switch(N){case"children":case"dangerouslySetInnerHTML":throw Error(f(137,e));default:kt(t,e,N,l,n,null)}return;default:if(y1(e)){for(O in n)n.hasOwnProperty(O)&&(l=n[O],l!==void 0&&hc(t,e,O,l,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(l=n[o],l!=null&&kt(t,e,o,l,n,null))}var z6={};function N6(t,e,n,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,u=null,c=null,o=null,m=null,N=null,O=null;for(A in n){var w=n[A];if(n.hasOwnProperty(A)&&w!=null)switch(A){case"checked":break;case"value":break;case"defaultValue":m=w;default:l.hasOwnProperty(A)||kt(t,e,A,null,l,w)}}for(var T in l){var A=l[T];if(w=n[T],l.hasOwnProperty(T)&&(A!=null||w!=null))switch(T){case"type":A!==w&&(Ct=!0),u=A;break;case"name":A!==w&&(Ct=!0),a=A;break;case"checked":A!==w&&(Ct=!0),N=A;break;case"defaultChecked":A!==w&&(Ct=!0),O=A;break;case"value":A!==w&&(Ct=!0),c=A;break;case"defaultValue":A!==w&&(Ct=!0),o=A;break;case"children":case"dangerouslySetInnerHTML":if(A!=null)throw Error(f(137,e));break;default:A!==w&&kt(t,e,T,A,l,w)}}h1(t,c,o,m,N,O,u,a);return;case"select":A=c=o=T=null;for(u in n)if(m=n[u],n.hasOwnProperty(u)&&m!=null)switch(u){case"value":break;case"multiple":A=m;default:l.hasOwnProperty(u)||kt(t,e,u,null,l,m)}for(a in l)if(u=l[a],m=n[a],l.hasOwnProperty(a)&&(u!=null||m!=null))switch(a){case"value":u!==m&&(Ct=!0),T=u;break;case"defaultValue":u!==m&&(Ct=!0),o=u;break;case"multiple":u!==m&&(Ct=!0),c=u;default:u!==m&&kt(t,e,a,u,l,m)}e=o,n=c,l=A,T!=null?Bl(t,!!n,T,!1):!!l!=!!n&&(e!=null?Bl(t,!!n,e,!0):Bl(t,!!n,n?[]:"",!1));return;case"textarea":A=T=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!l.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:kt(t,e,o,null,l,a)}for(c in l)if(a=l[c],u=n[c],l.hasOwnProperty(c)&&(a!=null||u!=null))switch(c){case"value":a!==u&&(Ct=!0),T=a;break;case"defaultValue":a!==u&&(Ct=!0),A=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(f(91));break;default:a!==u&&kt(t,e,c,a,l,u)}_2(t,T,A);return;case"option":for(var Y in n)T=n[Y],n.hasOwnProperty(Y)&&T!=null&&!l.hasOwnProperty(Y)&&(Y==="selected"?t.selected=!1:kt(t,e,Y,null,l,T));for(m in l)T=l[m],A=n[m],l.hasOwnProperty(m)&&T!==A&&(T!=null||A!=null)&&(m==="selected"?(T!==A&&(Ct=!0),t.selected=T&&typeof T!="function"&&typeof T!="symbol"):kt(t,e,m,T,l,A));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var W in n)T=n[W],n.hasOwnProperty(W)&&T!=null&&!l.hasOwnProperty(W)&&kt(t,e,W,null,l,T);for(N in l)if(T=l[N],A=n[N],l.hasOwnProperty(N)&&T!==A&&(T!=null||A!=null))switch(N){case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(f(137,e));break;default:kt(t,e,N,T,l,A)}return;default:if(y1(e)){for(var yt in n)T=n[yt],n.hasOwnProperty(yt)&&T!==void 0&&!l.hasOwnProperty(yt)&&hc(t,e,yt,void 0,l,T);for(O in l)T=l[O],A=n[O],!l.hasOwnProperty(O)||T===A||T===void 0&&A===void 0||hc(t,e,O,T,l,A);return}}for(var z in n)T=n[z],n.hasOwnProperty(z)&&T!=null&&!l.hasOwnProperty(z)&&kt(t,e,z,null,l,T);for(w in l)T=l[w],A=n[w],!l.hasOwnProperty(w)||T===A||T==null&&A==null||kt(t,e,w,T,l,A)}function k3(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function E6(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var a=n[l],u=a.transferSize,c=a.initiatorType,o=a.duration;if(u&&o&&k3(c)){for(c=0,o=a.responseEnd,l+=1;l<n.length;l++){var m=n[l],N=m.startTime;if(N>o)break;var O=m.transferSize,w=m.initiatorType;O&&k3(w)&&(m=m.responseEnd,c+=O*(m<o?1:(o-N)/(m-N)))}if(--l,e+=8*(u+c)/(a.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var mc=null,yc=null;function ru(t){return t.nodeType===9?t:t.ownerDocument}function B3(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Y3(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function L3(t,e,n,l){return n=ru(n).createElement(t),n[de]=l,n[Ee]=e,ge(n,t,e),se(n),n}function gc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var pc=null;function M6(){var t=window.event;return t&&t.type==="popstate"?t===pc?!1:(pc=t,!0):(pc=null,!1)}var bc=typeof setTimeout=="function"?setTimeout:void 0,_6=typeof clearTimeout=="function"?clearTimeout:void 0,G3=typeof Promise=="function"?Promise:void 0,Q3=typeof requestAnimationFrame=="function"?requestAnimationFrame:bc,A6=typeof queueMicrotask=="function"?queueMicrotask:typeof G3<"u"?function(t){return G3.resolve(null).then(t).catch(O6)}:bc;function O6(t){setTimeout(function(){throw t})}function al(t){return t==="head"}function V3(t,e){var n=e,l=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(l===0){t.removeChild(a),Ta(e);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Mc(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Mc(n);for(var u=n.firstChild;u;){var c=u.nextSibling,o=u.nodeName;u[Aa]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=c}}else n==="body"&&Mc(t.ownerDocument.body);n=a}while(n);Ta(e)}function X3(t,e){var n=t;t=0;do{var l=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=l}while(n)}function Z3(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var l=1;else for(var a=l=0;a<e.length;a++){var u=e[a];0<u.width&&0<u.height&&l++}l===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function K3(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function C6(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function Sc(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return C6(e,n,t)}function D6(t){return t.documentElement.clientHeight}function w6(t){this.addEventListener("load",t),this.addEventListener("error",t)}function R6(t,e,n,l,a,u,c,o,m){var N=e.nodeType===9?e:e.ownerDocument;try{var O=N.startViewTransition({update:function(){var T=N.defaultView,A=T.navigation&&T.navigation.transition,Y=N.fonts.status;l();var W=[];if(Y==="loaded"&&(D6(N),N.fonts.status==="loading"&&W.push(N.fonts.ready)),Y=W.length,t!==null)for(var yt=t.suspenseyImages,z=0,p=0;p<yt.length;p++){var _=yt[p];if(!_.complete){var D=_.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<T.innerHeight&&D.left<T.innerWidth){if(z+=h4(_),z>Li){W.length=Y;break}_=new Promise(w6.bind(_)),W.push(_)}}}if(0<W.length)return T=Promise.race([Promise.all(W),new Promise(function(X){return setTimeout(X,500)})]).then(a,a),(A?Promise.allSettled([A.finished,T]):T).then(u,u);if(a(),A)return A.finished.then(u,u);u()},types:n});N.__reactViewTransition=O;var w=[];return O.ready.then(function(){for(var T=N.documentElement.getAnimations({subtree:!0}),A=0;A<T.length;A++){var Y=T[A],W=Y.effect,yt=W.pseudoElement;if(yt!=null&&yt.startsWith("::view-transition")){w.push(Y),Y=W.getKeyframes();for(var z=yt=void 0,p=!0,_=0;_<Y.length;_++){var D=Y[_],X=D.width;if(yt===void 0)yt=X;else if(yt!==X){p=!1;break}if(X=D.height,z===void 0)z=X;else if(z!==X){p=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}p&&yt!==void 0&&z!==void 0&&(W.setKeyframes(Y),p=getComputedStyle(W.target,W.pseudoElement),p.width!==yt||p.height!==z)&&(p=Y[0],p.width=yt,p.height=z,p=Y[Y.length-1],p.width=yt,p.height=z,W.setKeyframes(Y))}}c()},function(T){N.__reactViewTransition===O&&(N.__reactViewTransition=null);try{typeof T=="object"&&T!==null&&T.name==="InvalidStateError"&&(T.message==="View transition was skipped because document visibility state is hidden."||T.message==="Skipping view transition because document visibility state has become hidden."||T.message==="Skipping view transition because viewport size changed."||T.message==="Transition was aborted because of invalid state")&&(T=null),T!==null&&m(T)}finally{l(),a(),c()}}),O.finished.finally(function(){for(var T=0;T<w.length;T++)w[T].cancel();N.__reactViewTransition===O&&(N.__reactViewTransition=null),o()}),O}catch{return l(),a(),c(),null}}function wl(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}wl.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:F({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},wl.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),l=[],a=0;a<n.length;a++){var u=n[a].effect;u!==null&&u.target===t&&u.pseudoElement===e&&l.push(n[a])}return l},wl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function J3(t){return{name:t,group:new wl("group",t),imagePair:new wl("image-pair",t),old:new wl("old",t),new:new wl("new",t)}}function Ge(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Ge.prototype.addEventListener=function(t,e,n){var l=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(F3(u,t,e,n)===-1){var c=this,o=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(m){c.removeEventListener(t,e,n),typeof e=="function"?e.call(this,m):e.handleEvent(m)}),l!==null&&(a=c.removeEventListener.bind(c,t,e,n),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=ga(n),u.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),d(this._fragmentFiber.child,!1,U6,t,o,l)}this._eventListeners=u}};function U6(t,e,n,l){return L(t).addEventListener(e,n,l),!1}Ge.prototype.removeEventListener=function(t,e,n){var l=this._eventListeners;if(l!==null&&(e=F3(l,t,e,n),e!==-1)){var a=l[e];n=a.attachedListener;var u=a.cleanup;a=ga(a.optionsOrUseCapture),d(this._fragmentFiber.child,!1,H6,t,n,a),l.splice(e,1),u!==null&&u()}};function H6(t,e,n,l){return L(t).removeEventListener(e,n,l),!1}function ga(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function W3(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function F3(t,e,n,l){if(t.length===0)return-1;l=W3(l);for(var a=0;a<t.length;a++){var u=t[a];if(u.type===e&&u.listener===n&&W3(u.optionsOrUseCapture)===l)return a}return-1}Ge.prototype.dispatchEvent=function(t){var e=M(this._fragmentFiber);if(e===null)return!0;e=L(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var l=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var u=n[a];l.addEventListener(u.type,u.attachedListener,ga(u.optionsOrUseCapture))}if(e.appendChild(l),t=l.dispatchEvent(t),n)for(a=0;a<n.length;a++)u=n[a],l.removeEventListener(u.type,u.attachedListener,ga(u.optionsOrUseCapture));return e.removeChild(l),t}return e.dispatchEvent(t)},Ge.prototype.focus=function(t){d(this._fragmentFiber.child,!0,$3,t,void 0,void 0)};function $3(t,e){return t.tag===6?!1:(t=L(t),J6(t,e))}Ge.prototype.focusLast=function(t){var e=[];d(this._fragmentFiber.child,!0,xc,e,void 0,void 0);for(var n=e.length-1;0<=n&&!$3(e[n],t);n--);};function xc(t,e){return e.push(t),!1}Ge.prototype.blur=function(){var t=M(this._fragmentFiber);t!==null&&(t=L(t),t=ru(t).activeElement,t!==null&&d(this._fragmentFiber.child,!1,q6,t,void 0,void 0))};function q6(t,e){return t.tag===6?!1:(t=L(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Ge.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),d(this._fragmentFiber.child,!1,k6,t,void 0,void 0)};function k6(t,e){return t.tag===6||(t=L(t),e.observe(t)),!1}Ge.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),d(this._fragmentFiber.child,!1,B6,t,void 0,void 0);for(var n=e=0;n<an.length;n++){var l=an[n];l.fragmentInstance===this&&l.observer===t?t.unobserve(l.instance):an[e++]=l}an.length=e}};function B6(t,e){return t.tag===6||(t=L(t),e.unobserve(t)),!1}var an=[],jc=!1;function Y6(t,e,n){an.push({fragmentInstance:t,observer:e,instance:n}),jc||(jc=!0,W6(function(){jc=!1;var l=an;an=[];for(var a=0;a<l.length;a++){var u=l[a];u.observer.unobserve(u.instance)}}))}Ge.prototype.getClientRects=function(){var t=[];return d(this._fragmentFiber.child,!1,L6,t,void 0,void 0),t};function L6(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=L(t),e.push.apply(e,t.getClientRects());return!1}Ge.prototype.getRootNode=function(t){var e=M(this._fragmentFiber);return e===null?this:L(e).getRootNode(t)},Ge.prototype.compareDocumentPosition=function(t){var e=M(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];d(this._fragmentFiber.child,!1,xc,n,void 0,void 0);var l=L(e);if(n.length===0){if(n=l,H(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var a=l=n.compareDocumentPosition(t);return n===t?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=R(e)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(t=L(n).compareDocumentPosition(t),a=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=L(n[0]),a=L(n[n.length-1]);var u=H(this._fragmentFiber)?e.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=e.compareDocumentPosition(t),o=a.compareDocumentPosition(t),m=c&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=l&&u&&c&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=l&&e===t||u&&a===t||m||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&e===t||!u&&a===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||G6(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function G6(t,e,n,l,a){var u=dl(a);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===e||u.alternate===e)){n=!0;break t}u=u.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=a.ownerDocument,a===u||a===u.documentElement||a===u.body;t:{for(u=e,e=M(e);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==e&&u.alternate!==e)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!u)&&!(e=u===n)&&(e=st(n,u,it),e===null?e=!1:(d(e,!0,ut,u,n),u=tt,tt=null,e=u!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!u)&&!(e=u===l)&&(e=st(l,u,it),e===null?e=!1:(d(e,!0,ot,u,l),u=tt,V=tt=null,e=u!==null)),e):!1}function I3(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Ge.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(f(566));var e=[];d(this._fragmentFiber.child,!1,xc,e,void 0,void 0);var n=t!==!1;if(e.length===0){var l=R(this._fragmentFiber);if(l=n?l[1]||l[0]||M(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){t=L(l),I3(t,n);return}if(l=L(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(t);return}l.scrollIntoView(t)}}for(l=n?e.length-1:0;l!==(n?-1:e.length);){var a=e[l];a.tag===6?(a=L(a),I3(a,n)):L(a).scrollIntoView(t),l+=n?-1:1}};function Q6(t,e){return t=L(t),P3(t,e),!1}function P3(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function t4(t,e){var n=e._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];t.addEventListener(a.type,a.attachedListener,ga(a.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(u){for(var c=0,o=0;o<an.length;o++){var m=an[o];(m.fragmentInstance!==e||m.observer!==u||m.instance!==t)&&(an[c++]=m)}an.length=c,u.observe(t)}),P3(t,e))}function V6(t,e){var n=e._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];t.removeEventListener(a.type,a.attachedListener,ga(a.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(u){typeof u.rootMargin=="string"?Y6(e,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Tc(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Tc(n),Au(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function X6(t,e,n,l){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[Aa])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==a.rel||t.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Fe(t.nextSibling),t===null)break}return null}function Z6(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Fe(t.nextSibling),t===null))return null;return t}function e4(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Fe(t.nextSibling),t===null))return null;return t}function zc(t){return t.data==="$?"||t.data==="$~"}function Nc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function K6(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var l=function(){e(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function Fe(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ec=null;function n4(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Fe(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function l4(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function J6(t,e){function n(){l=!0}if(t.ownerDocument.activeElement===t)return!0;var l=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return l}function W6(t){Q3(function(){Q3(function(e){return t(e)})})}function a4(t,e,n){switch(e=ru(n),t){case"html":if(t=e.documentElement,!t)throw Error(f(452));return t;case"head":if(t=e.head,!t)throw Error(f(453));return t;case"body":if(t=e.body,!t)throw Error(f(454));return t;default:throw Error(f(451))}}function u4(t,e,n){for(var l in n){var a=n[l];n.hasOwnProperty(l)&&a!=null&&kt(t,e,l,null,z6,a)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===cn&&(t.onclick=null),Au(t)}function Mc(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Au(t)}var $e=new Map,i4=new Set;function du(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var wn=lt.d;lt.d={f:F6,r:$6,D:I6,C:P6,L:td,m:ed,X:ld,S:nd,M:ad};function F6(){var t=wn.f(),e=Di();return t||e}function $6(t){var e=Hl(t);e!==null&&e.tag===5&&e.type==="form"?sf(e):wn.r(t)}var pa=typeof document>"u"?null:document;function c4(t,e,n){var l=pa;if(l&&typeof e=="string"&&e){var a=Qe(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),i4.has(a)||(i4.add(a),t={rel:t,crossOrigin:n,href:e},l.querySelector(a)===null&&(e=l.createElement("link"),ge(e,"link",t),se(e),l.head.appendChild(e)))}}function I6(t){wn.D(t),c4("dns-prefetch",t,null)}function P6(t,e){wn.C(t,e),c4("preconnect",t,e)}function td(t,e,n){wn.L(t,e,n);var l=pa;if(l&&t&&e){var a='link[rel="preload"][as="'+Qe(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Qe(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Qe(n.imageSizes)+'"]')):a+='[href="'+Qe(t)+'"]';var u=a;switch(e){case"style":u=ba(t);break;case"script":u=Sa(t)}if(!($e.has(u)||(t=F({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),$e.set(u,t),l.querySelector(a)!==null||e==="style"&&l.querySelector(vu(u))||e==="script"&&l.querySelector(hu(u))))){var c=l.createElement("link");ge(c,"link",t),e==="style"&&(c[_u]=!0,c.onload=c.onerror=function(){b2(c)}),se(c),l.head.appendChild(c)}}}function ed(t,e){wn.m(t,e);var n=pa;if(n&&t){var l=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+Qe(l)+'"][href="'+Qe(t)+'"]',u=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Sa(t)}if(!$e.has(u)&&(t=F({rel:"modulepreload",href:t},e),$e.set(u,t),n.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(hu(u)))return}l=n.createElement("link"),ge(l,"link",t),se(l),n.head.appendChild(l)}}}function nd(t,e,n){wn.S(t,e,n);var l=pa;if(l&&t){var a=ql(l).hoistableStyles,u=ba(t);e=e||"default";var c=a.get(u);if(!c){var o={loading:0,preload:null};if(c=l.querySelector(vu(u)))o.loading=5;else{t=F({rel:"stylesheet",href:t,"data-precedence":e},n),(n=$e.get(u))&&_c(t,n);var m=c=l.createElement("link");se(m),ge(m,"link",t),m._p=new Promise(function(N,O){m.onload=N,m.onerror=O}),m.addEventListener("load",function(){o.loading|=1}),m.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Bi(c,e,l)}c={type:"stylesheet",instance:c,count:1,state:o},a.set(u,c)}}}function ld(t,e){wn.X(t,e);var n=pa;if(n&&t){var l=ql(n).hoistableScripts,a=Sa(t),u=l.get(a);u||(u=n.querySelector(hu(a)),u||(t=F({src:t,async:!0},e),(e=$e.get(a))&&Ac(t,e),u=n.createElement("script"),se(u),ge(u,"link",t),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function ad(t,e){wn.M(t,e);var n=pa;if(n&&t){var l=ql(n).hoistableScripts,a=Sa(t),u=l.get(a);u||(u=n.querySelector(hu(a)),u||(t=F({src:t,async:!0,type:"module"},e),(e=$e.get(a))&&Ac(t,e),u=n.createElement("script"),se(u),ge(u,"link",t),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function s4(t,e,n,l){var a=(a=Pt.current)?du(a):null;if(!a)throw Error(f(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ba(n.href),e=ql(a).hoistableStyles,l=e.get(n),l||(l={type:"style",instance:null,count:0,state:null},e.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=ba(n.href);var u=ql(a).hoistableStyles,c=u.get(t);if(c||(a=a.ownerDocument||a,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,c),(u=a.querySelector(vu(t)))?u._p||(c.instance=u,c.state.loading=5):(u=$e.get(t),u||(u={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},$e.set(t,u)),ud(a,t,u,c.state))),e&&l===null)throw Error(f(528,""));return c}if(e&&l!==null)throw Error(f(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=Sa(n),e=ql(a).hoistableScripts,l=e.get(n),l||(l={type:"script",instance:null,count:0,state:null},e.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(f(444,t))}}function ba(t){return'href="'+Qe(t)+'"'}function vu(t){return'link[rel="stylesheet"]['+t+"]"}function f4(t){return F({},t,{"data-precedence":t.precedence,precedence:null})}function ud(t,e,n,l){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[_u]!==!0){l.loading=1;return}}else e=t.createElement("link"),e[_u]=!0,e.onload=e.onerror=b2.bind(null,e),ge(e,"link",n),se(e),t.head.appendChild(e);l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2})}function Sa(t){return'[src="'+Qe(t)+'"]'}function hu(t){return"script[async]"+t}function o4(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var l=t.querySelector('style[data-href~="'+Qe(n.href)+'"]');if(l)return e.instance=l,se(l),l;var a=F({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),se(l),ge(l,"style",a),Bi(l,n.precedence,t),e.instance=l;case"stylesheet":a=ba(n.href);var u=t.querySelector(vu(a));if(u)return e.state.loading|=4,e.instance=u,se(u),u;l=f4(n),(a=$e.get(a))&&_c(l,a),u=(t.ownerDocument||t).createElement("link"),se(u);var c=u;return c._p=new Promise(function(o,m){c.onload=o,c.onerror=m}),ge(u,"link",l),e.state.loading|=4,Bi(u,n.precedence,t),e.instance=u;case"script":return u=Sa(n.src),(a=t.querySelector(hu(u)))?(e.instance=a,se(a),a):(l=n,(a=$e.get(u))&&(l=F({},n),Ac(l,a)),t=t.ownerDocument||t,a=t.createElement("script"),se(a),ge(a,"link",l),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(f(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Bi(l,n.precedence,t));return e.instance}function Bi(t,e,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,u=a,c=0;c<l.length;c++){var o=l[c];if(o.dataset.precedence===e)u=o;else if(u!==a)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function _c(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Ac(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Yi=null;function r4(t,e,n){if(Yi===null){var l=new Map,a=Yi=new Map;a.set(n,l)}else a=Yi,l=a.get(n),l||(l=new Map,a.set(n,l));if(l.has(t))return l;for(l.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var u=n[a];if(!(u[Aa]||u[de]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var c=u.getAttribute(e)||"";c=t+c;var o=l.get(c);o?o.push(u):l.set(c,[u])}}return l}function Oc(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function id(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function d4(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function v4(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function h4(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function m4(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=h4(e),t.suspenseyImages.push(e)),t=fd.bind(t),e.decode().then(t,t))}function cd(t,e,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=ba(l.href),u=e.querySelector(vu(a));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=mu.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=u,se(u);return}u=e.ownerDocument||e,l=f4(l),(a=$e.get(a))&&_c(l,a),u=u.createElement("link"),se(u);var c=u;c._p=new Promise(function(o,m){c.onload=o,c.onerror=m}),ge(u,"link",l),n.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=mu.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Li=0;function sd(t,e){return t.stylesheets&&t.count===0&&Qi(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var l=setTimeout(function(){if(t.stylesheets&&Qi(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&Li===0&&(Li=62500*E6());var a=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Qi(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Li?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function y4(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Qi(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function mu(){this.count--,y4(this)}function fd(){this.imgCount--,y4(this)}var Gi=null;function Qi(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gi=new Map,e.forEach(od,t),Gi=null,mu.call(t))}function od(t,e){if(!(e.state.loading&4)){var n=Gi.get(t);if(n)var l=n.get(null);else{n=new Map,Gi.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<a.length;u++){var c=a[u];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),l=c)}l&&n.set(null,l)}a=e.instance,c=a.getAttribute("data-precedence"),u=n.get(c)||l,u===l&&n.set(null,a),n.set(c,a),this.count++,l=mu.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),u?u.parentNode.insertBefore(a,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var xa={$$typeof:rt,Provider:null,Consumer:null,_currentValue:It,_currentValue2:It,_threadCount:0};function rd(t,e,n,l,a,u,c,o,m){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=o1(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=o1(0),this.hiddenUpdates=o1(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=u,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function g4(t,e,n,l,a,u,c,o,m,N,O,w){return t=new rd(t,e,n,c,m,N,O,w,o),e=1,u===!0&&(e|=24),u=Me(3,null,null,e),t.current=u,u.stateNode=t,e=X1(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:n,cache:e},W1(u),t}function p4(t){return t?(t=Kl,t):Kl}function b4(t,e,n,l,a,u){a=p4(a),l.context===null?l.context=a:l.pendingContext=a,l=Zn(e),l.payload={element:n},u=u===void 0?null:u,u!==null&&(l.callback=u),n=Kn(t,l,e),n!==null&&(Ce(n,t,e),Za(n,t,e))}function S4(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Cc(t,e){S4(t,e),(t=t.alternate)&&S4(t,e)}function x4(t){if(t.tag===13||t.tag===31){var e=yl(t,67108864);e!==null&&Ce(e,t,67108864),Cc(t,67108864)}}function j4(t){if(t.tag===13||t.tag===31){var e=Le();e=r1(e);var n=yl(t,e);n!==null&&Ce(n,t,e),Cc(t,e)}}var ja=!0;function dd(t,e,n,l){var a=Z.T;Z.T=null;var u=lt.p;try{lt.p=2,Dc(t,e,n,l)}finally{lt.p=u,Z.T=a}}function vd(t,e,n,l){var a=Z.T;Z.T=null;var u=lt.p;try{lt.p=8,Dc(t,e,n,l)}finally{lt.p=u,Z.T=a}}function Dc(t,e,n,l){if(ja){var a=wc(l);if(a===null)vc(t,e,l,Vi,n),z4(t,l);else if(md(a,t,e,n,l))l.stopPropagation();else if(z4(t,l),e&4&&-1<hd.indexOf(t)){for(;a!==null;){var u=Hl(a);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var c=rl(u.pendingLanes);if(c!==0){var o=u;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var m=1<<31-Re(c);o.entanglements[1]|=m,c&=~m}gn(u),(wt&6)===0&&(Ai=De()+500,su(0))}}break;case 31:case 13:o=yl(u,2),o!==null&&Ce(o,u,2),Di(),Cc(u,2)}if(u=wc(l),u===null&&vc(t,e,l,Vi,n),u===a)break;a=u}a!==null&&l.stopPropagation()}else vc(t,e,l,null,n)}}function wc(t){return t=p1(t),Rc(t)}var Vi=null;function Rc(t){if(Vi=null,t=dl(t),t!==null){var e=y(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=v(e),t!==null)return t;t=null}else if(n===31){if(t=b(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Vi=t,null}function T4(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Er()){case c2:return 2;case s2:return 8;case Tu:case Mr:return 32;case f2:return 268435456;default:return 32}default:return 32}}var Uc=!1,ul=null,il=null,cl=null,yu=new Map,gu=new Map,sl=[],hd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function z4(t,e){switch(t){case"focusin":case"focusout":ul=null;break;case"dragenter":case"dragleave":il=null;break;case"mouseover":case"mouseout":cl=null;break;case"pointerover":case"pointerout":yu.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":gu.delete(e.pointerId)}}function pu(t,e,n,l,a,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:n,eventSystemFlags:l,nativeEvent:u,targetContainers:[a]},e!==null&&(e=Hl(e),e!==null&&x4(e)),t):(t.eventSystemFlags|=l,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function md(t,e,n,l,a){switch(e){case"focusin":return ul=pu(ul,t,e,n,l,a),!0;case"dragenter":return il=pu(il,t,e,n,l,a),!0;case"mouseover":return cl=pu(cl,t,e,n,l,a),!0;case"pointerover":var u=a.pointerId;return yu.set(u,pu(yu.get(u)||null,t,e,n,l,a)),!0;case"gotpointercapture":return u=a.pointerId,gu.set(u,pu(gu.get(u)||null,t,e,n,l,a)),!0}return!1}function N4(t){var e=dl(t.target);if(e!==null){var n=y(e);if(n!==null){if(e=n.tag,e===13){if(e=v(n),e!==null){t.blockedOn=e,y2(t.priority,function(){j4(n)});return}}else if(e===31){if(e=b(n),e!==null){t.blockedOn=e,y2(t.priority,function(){j4(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xi(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=wc(t.nativeEvent);if(n===null){n=t.nativeEvent;var l=new n.constructor(n.type,n);g1=l,n.target.dispatchEvent(l),g1=null}else return e=Hl(n),e!==null&&x4(e),t.blockedOn=n,!1;e.shift()}return!0}function E4(t,e,n){Xi(t)&&n.delete(e)}function yd(){Uc=!1,ul!==null&&Xi(ul)&&(ul=null),il!==null&&Xi(il)&&(il=null),cl!==null&&Xi(cl)&&(cl=null),yu.forEach(E4),gu.forEach(E4)}function Zi(t,e){t.blockedOn===e&&(t.blockedOn=null,Uc||(Uc=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,yd)))}var Ki=null;function M4(t){Ki!==t&&(Ki=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Ki===t&&(Ki=null);for(var e=0;e<t.length;e+=3){var n=t[e],l=t[e+1],a=t[e+2];if(typeof l!="function"){if(Rc(l||n)===null)continue;break}var u=Hl(n);u!==null&&(t.splice(e,3),e-=3,y0(u,{pending:!0,data:a,method:n.method,action:l},l,a))}}))}function Ta(t){function e(m){return Zi(m,t)}ul!==null&&Zi(ul,t),il!==null&&Zi(il,t),cl!==null&&Zi(cl,t),yu.forEach(e),gu.forEach(e);for(var n=0;n<sl.length;n++){var l=sl[n];l.blockedOn===t&&(l.blockedOn=null)}for(;0<sl.length&&(n=sl[0],n.blockedOn===null);)N4(n),n.blockedOn===null&&sl.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var a=n[l],u=n[l+1],c=a[Ee]||null;if(typeof u=="function")c||M4(n);else if(c){var o=null;if(u&&u.hasAttribute("formAction")){if(a=u,c=u[Ee]||null)o=c.formAction;else if(Rc(a)!==null)continue}else o=c.action;typeof o=="function"?n[l+1]=o:(n.splice(l,3),l-=3),M4(n)}}}function _4(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(c){return a=c})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function Hc(t){this._internalRoot=t}Ji.prototype.render=Hc.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(f(409));var n=e.current,l=Le();b4(n,l,t,e,null,null)},Ji.prototype.unmount=Hc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;b4(t.current,2,null,t,null,null),Di(),e[Ul]=null}};function Ji(t){this._internalRoot=t}Ji.prototype.unstable_scheduleHydration=function(t){if(t){var e=m2();t={blockedOn:null,target:t,priority:e};for(var n=0;n<sl.length&&e!==0&&e<sl[n].priority;n++);sl.splice(n,0,t),n===0&&N4(t)}};var A4=r.version;if(A4!=="19.3.1")throw Error(f(527,A4,"19.3.1"));lt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(f(188)):(t=Object.keys(t).join(","),Error(f(268,t)));return t=j(e),t=t!==null?E(t):null,t=t===null?null:t.stateNode,t};var gd={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Z,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wi.isDisabled&&Wi.supportsFiber)try{Ea=Wi.inject(gd),we=Wi}catch{}}return Su.createRoot=function(t,e){if(!h(t))throw Error(f(299));var n=!1,l="",a=pf,u=bf,c=Sf;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError)),e=g4(t,1,!1,null,null,n,l,null,a,u,c,_4),t[Ul]=e.current,dc(t),new Hc(e)},Su.hydrateRoot=function(t,e,n){if(!h(t))throw Error(f(299));var l=!1,a="",u=pf,c=bf,o=Sf,m=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(m=n.formState)),e=g4(t,1,!0,e,n??null,l,a,m,u,c,o,_4),e.context=p4(null),n=e.current,l=Le(),l=r1(l),a=Zn(l),a.callback=null,Kn(n,a,l),n=l,e.current.lanes=n,_a(e,n),gn(e),t[Ul]=e.current,dc(t),new Ji(e)},Su.version="19.3.1",Su}var Y4;function Od(){if(Y4)return kc.exports;Y4=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(r){console.error(r)}}return s(),kc.exports=Ad(),kc.exports}var Cd=Od(),q=$c();const Dd=s=>(s.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function wd(s,r,g=[]){if(r==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:Dd(s),size:24,node:r,...g.length>0?{aliases:g}:{}}}const Rd=s=>{let r="",g=!1;for(const f of s){if(f==="-"||f==="_"||f<=" "){g=r.length>0;continue}r.length===0?r+=f.toLowerCase():r+=g?f.toUpperCase():f,g=!1}return r},Ud=s=>{const r=Rd(s);return r.charAt(0).toUpperCase()+r.slice(1)},Kc=(...s)=>{const r=new Set;for(const g of s)if(typeof g=="string")for(const f of g.split(/\s+/))f&&r.add(f);return[...r].join(" ")},za={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Qc(s){return s!=null}function Hd(s,r={}){const g=r.attributeNames??{},f=M=>g[M]??M,h=s.size??s.width??za.width,y=s.size??s.height??za.height,v=s.aliases?.filter(M=>typeof M=="string"&&M.trim()!=="").map(M=>`lucide-${M}`)??[],b=[...s.name?[`lucide-${s.name}`]:[],...v],S=r.className?.split(" ").filter(Boolean)??[],j=r.includeDefaultClasses===!1?Kc(...S):Kc("lucide",...b,...S);let E=r.strokeWidth??za["stroke-width"];if(r.absoluteStrokeWidth){const M=Number(E)*Number(s.size??s.width??za.width)/Number(r.size??r.width??za.width);Number.isFinite(M)&&(E=M)}return["svg",{...Object.entries(za).reduce((M,[H,R])=>(M[f(H)]=R,M),{}),..."color"in r&&r.color&&{[f("stroke")]:r.color},..."size"in r&&Qc(r.size)&&{[f("width")]:r.size,[f("height")]:r.size},..."width"in r&&Qc(r.width)&&{[f("width")]:r.width},..."height"in r&&Qc(r.height)&&{[f("height")]:r.height},[f("stroke-width")]:E,...j&&{[f("class")]:j},[f("viewBox")]:`0 0 ${h} ${y}`,...r.hasA11yProp===!1?{[f("aria-hidden")]:"true"}:{},..."attributes"in r&&r.attributes},s.node.map(M=>{const[H,R,B]=M,L=r.nonScalingStroke?{[f("vector-effect")]:"non-scaling-stroke",...R}:R;return B?[H,L,B]:[H,L]})]}function qd(s,r={}){return Hd(s,{...r,attributeNames:{...r.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const kd=s=>{if(s==null||typeof s!="object")return!1;for(const r in s)if(Object.prototype.hasOwnProperty.call(s,r)&&(r.startsWith("aria-")||r==="role"||r==="title")&&s[r]!=null)return!0;return!1},Bd=q.createContext({}),Yd=()=>q.useContext(Bd),Ld=q.forwardRef(({color:s,size:r,width:g,height:f,strokeWidth:h,absoluteStrokeWidth:y,nonScalingStroke:v,className:b="",children:S,iconNode:j=[],icon:E={node:j,aliases:[],size:24},...d},M)=>{const{size:H=24,strokeWidth:R=2,absoluteStrokeWidth:B=!1,nonScalingStroke:L=!1,color:tt="currentColor",className:V=""}=Yd()??{},ut=kd(d),[ot,it,st=[]]=qd(E,{color:s??tt,width:g??r??H,height:f??r??H,strokeWidth:h??R,absoluteStrokeWidth:y??B,nonScalingStroke:v??L,className:Kc(V,b),hasA11yProp:ut,attributes:d});return q.createElement(ot,{ref:M,...it},[...st.map(([F,P])=>q.createElement(F,P)),...Array.isArray(S)?S:[S]])});function I(s,r=[],g=[]){const f=typeof s=="string"?wd(s,r,g):s,h=q.forwardRef(({className:y,...v},b)=>q.createElement(Ld,{ref:b,icon:f,className:y,...v}));return f.name&&(h.displayName=Ud(f.name)),h}const J4={name:"activity",size:24,node:[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]};J4.node;const e1=I(J4),W4={name:"arrow-left",size:24,node:[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]};W4.node;const Gd=I(W4),F4={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};F4.node;const $i=I(F4),$4={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};$4.node;const Ii=I($4),I4={name:"audio-lines",size:24,node:[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]]};I4.node;const Ic=I(I4),P4={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};P4.node;const Pc=I(P4),to={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};to.node;const Qd=I(to),eo={name:"camera",size:24,node:[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]]};eo.node;const Vd=I(eo),no={name:"chart-no-axes-combined",size:24,node:[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14.639V21",key:"1s85h0"}],["path",{d:"M20 10.656V21",key:"q45596"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18.463V21",key:"1otddq"}],["path",{d:"M8 14.656V21",key:"1t2idw"}]]};no.node;const Xd=I(no),lo={name:"chart-spline",size:24,node:[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7",key:"lw07rv"}]]};lo.node;const Zd=I(lo),ao={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};ao.node;const Jc=I(ao),uo={name:"chevron-down",size:24,node:[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]};uo.node;const Kd=I(uo),io={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};io.node;const Jd=I(io),co={name:"circle-exclamation-point",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],aliases:["alert-circle","circle-alert"]};co.node;const so=I(co),fo={name:"clock",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]]};fo.node;const Wd=I(fo),oo={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};oo.node;const ro=I(oo),vo={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};vo.node;const Fd=I(vo),ho={name:"file-braces",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]],aliases:["file-json"]};ho.node;const $d=I(ho),mo={name:"file-play",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M15.033 13.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56v-4.704a.645.645 0 0 1 .967-.56z",key:"1tzo1f"}]],aliases:["file-video"]};mo.node;const Id=I(mo),yo={name:"file-text",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]};yo.node;const Pd=I(yo),go={name:"flag",size:24,node:[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",key:"1jaruq"}]]};go.node;const t8=I(go),po={name:"hand",size:24,node:[["path",{d:"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2",key:"9oxfbm"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2",key:"xd57qx"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8",key:"1ej2ej"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",key:"1s1gnw"}]]};po.node;const e8=I(po),bo={name:"info",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]};bo.node;const So=I(bo),xo={name:"list-filter",size:24,node:[["path",{d:"M2 5h20",key:"1fs1ex"}],["path",{d:"M6 12h12",key:"8npq4p"}],["path",{d:"M9 19h6",key:"456am0"}]]};xo.node;const n8=I(xo),jo={name:"list-video",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M10 12H3",key:"1ulcyk"}],["path",{d:"M10 19H3",key:"108z41"}],["path",{d:"M15 12.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997a1 1 0 0 1-1.517-.86z",key:"ms4nik"}]]};jo.node;const l8=I(jo),To={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};To.node;const t2=I(To),zo={name:"lock-keyhole",size:24,node:[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]]};zo.node;const a8=I(zo),No={name:"messages-square",size:24,node:[["path",{d:"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",key:"1n2ejm"}],["path",{d:"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1",key:"1qfcsi"}]]};No.node;const u8=I(No),Eo={name:"mic",size:24,node:[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]]};Eo.node;const i8=I(Eo),Mo={name:"move-horizontal",size:24,node:[["path",{d:"m18 8 4 4-4 4",key:"1ak13k"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}]]};Mo.node;const c8=I(Mo),_o={name:"notebook-pen",size:24,node:[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",key:"re6nr2"}],["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"pqwjuv"}]]};_o.node;const s8=I(_o),Ao={name:"panels-top-left",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 21V9",key:"1oto5p"}]],aliases:["layout"]};Ao.node;const f8=I(Ao),Oo={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};Oo.node;const o8=I(Oo),Co={name:"pencil",size:24,node:[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]};Co.node;const r8=I(Co),Do={name:"person-arms-spread",size:24,node:[["path",{d:"M12 8v6",key:"1ib9pf"}],["path",{d:"m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21",key:"kqdntc"}],["path",{d:"M5 6s3.5 2 7 2 7-2 7-2",key:"bp6qwo"}],["circle",{cx:"12",cy:"4",r:"1",fill:"currentColor",key:"rt54ux"}]],aliases:["person-standing"]};Do.node;const d8=I(Do),wo={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};wo.node;const Na=I(wo),Ro={name:"plus",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]};Ro.node;const v8=I(Ro),Uo={name:"printer",size:24,node:[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]};Uo.node;const h8=I(Uo),Ho={name:"repeat-2",size:24,node:[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]]};Ho.node;const m8=I(Ho),qo={name:"rotate-ccw-clock",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],aliases:["history"]};qo.node;const n1=I(qo),ko={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};ko.node;const y8=I(ko),Bo={name:"route",size:24,node:[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15",key:"1f0jh4"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["circle",{cx:"6",cy:"5",r:"3",key:"151irh"}]]};Bo.node;const g8=I(Bo),Yo={name:"scan-face",size:24,node:[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["path",{d:"M9 9h.01",key:"1q5me6"}],["path",{d:"M15 9h.01",key:"x1ddxp"}]]};Yo.node;const e2=I(Yo),Lo={name:"scan-line",size:24,node:[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]};Lo.node;const p8=I(Lo),Go={name:"settings-2",size:24,node:[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]};Go.node;const b8=I(Go),Qo={name:"shield-check",size:24,node:[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]};Qo.node;const l1=I(Qo),Vo={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Vo.node;const S8=I(Vo),Xo={name:"square",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]};Xo.node;const x8=I(Xo),Zo={name:"step-back",size:24,node:[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"19qhus"}],["path",{d:"M21 20V4",key:"cb8qj8"}]]};Zo.node;const j8=I(Zo),Ko={name:"step-forward",size:24,node:[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z",key:"1ystz2"}],["path",{d:"M3 4v16",key:"1ph11n"}]]};Ko.node;const T8=I(Ko),Jo={name:"table-2",size:24,node:[["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}]]};Jo.node;const z8=I(Jo),Wo={name:"text-search",size:24,node:[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M10 12H3",key:"1ulcyk"}],["path",{d:"M10 19H3",key:"108z41"}],["circle",{cx:"17",cy:"15",r:"3",key:"1upz2a"}],["path",{d:"m21 19-1.9-1.9",key:"dwi7p8"}]]};Wo.node;const N8=I(Wo),Fo={name:"trash",size:24,node:[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],aliases:["trash-2"]};Fo.node;const L4=I(Fo),$o={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};$o.node;const Io=I($o),Po={name:"video",size:24,node:[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]};Po.node;const tr=I(Po),er={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};er.node;const E8=I(er),nr={name:"volume-x",size:24,node:[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",key:"1p7khw"}],["path",{d:"m16.5 14.5 5-5",key:"cul3yw"}],["path",{d:"m16.5 9.5 5 5",key:"1akey5"}]]};nr.node;const M8=I(nr),lr={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};lr.node;const Wc=I(lr),ar={name:"zoom-in",size:24,node:[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]};ar.node;const _8=I(ar),ur={name:"zoom-out",size:24,node:[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]};ur.node;const A8=I(ur),ir="https://iteratedinsights.com/2026/01/05/psychological-super-resolution-what-ai-could-infer-from-minutes-of-interaction/",O8="https://github.com/jaredreser/Psychological-Microscopy";function un({title:s,children:r,close:g,wide:f=!1}){const h=q.useRef(null);return q.useEffect(()=>{const y=h.current;return y.showModal(),()=>y.close()},[]),i.jsx("dialog",{className:f?"wide":"",ref:h,"aria-labelledby":"dialog-title",onCancel:y=>{y.preventDefault(),g()},onClick:y=>{y.target===h.current&&g()},children:i.jsxs("div",{className:"modal-inner",children:[i.jsxs("div",{className:"flex spread",children:[i.jsx("h2",{id:"dialog-title",children:s}),i.jsx("button",{className:"icon","aria-label":"Close",onClick:g,children:i.jsx(Wc,{})})]}),r]})})}function C8({prefs:s,update:r}){return i.jsxs("div",{className:"stack",children:[i.jsxs("div",{children:[i.jsx("h3",{children:"Analysis options"}),i.jsx("p",{children:"Applies to new sessions in this tab."})]}),i.jsxs("label",{className:"check",children:[i.jsx("input",{type:"checkbox",checked:s.pose,onChange:g=>r({...s,pose:g.target.checked})}),i.jsxs("span",{children:["Track body and wrists",i.jsx("small",{children:"Include upper body movement. Turning this off makes analysis faster."})]})]}),i.jsxs("label",{className:"check",children:[i.jsx("input",{type:"checkbox",checked:s.transcribe,onChange:g=>r({...s,transcribe:g.target.checked})}),i.jsxs("span",{children:["Transcribe English speech",i.jsx("small",{children:"Load the bundled Whisper Tiny model (about 64 MB with runtime) on first use. Audio stays in your browser. You can also do this during review."})]})]}),i.jsxs("div",{className:"notice",children:[i.jsx(l1,{}),"Video, audio, and text stay on this device. Summaries are saved only when you choose. Closing this tab discards unsaved work."]})]})}const D8=[{key:"focus",label:"What would you like to explore?",options:["Speech and word finding","Movement and coordination","Changes over time","Recent changes after an injury","Mood, energy and stress"]},{key:"age",label:"Age range",options:["Under 18","18–29","30–39","40–49","50–59","60–69","70–79","80+"]},{key:"sleep",label:"Last night’s sleep",options:["Less than usual","About usual","More than usual"]},{key:"energy",label:"Energy",options:["Low","Typical","High"]},{key:"stress",label:"Stress",options:["Low","Typical","High"]}];function cr({context:s,update:r}){return i.jsxs("div",{className:"context",children:[D8.map(({key:g,label:f,options:h})=>i.jsxs("label",{children:[f,i.jsxs("select",{value:s[g],onChange:y=>r({...s,[g]:y.target.value}),children:[i.jsx("option",{value:"",children:"Skip"}),h.map(y=>i.jsx("option",{children:y},y))]})]},g)),i.jsx("small",{children:"Only used in this review. Age is self-reported. Context is excluded from saved summaries and downloads."})]})}function w8(){return i.jsxs("section",{className:"page reading",children:[i.jsx("div",{className:"eyebrow",children:"Method"}),i.jsx("h1",{children:"What the microscope sees"}),i.jsx("p",{className:"lead",children:"Slow a recording down, inspect an interruption, and ask what changes when you try the same thing again."}),i.jsxs("div",{className:"notice",children:[i.jsx(So,{}),"For personal reflection. This tool cannot detect brain injury, psychiatric disorders, cognitive decline, intent, or age from a video. It has no clinical or population norms."]}),i.jsxs("h2",{children:[i.jsx(e2,{})," Motion"]}),i.jsx("p",{children:"MediaPipe estimates facial landmarks and, optionally, body landmarks on each decoded frame. The app compares the distance between eyelids with eye width and checks how mouth opening changes during quiet audio. A narrowing of the eyes is a blink candidate. A sideways change in wrist direction is a reversal. Both can have ordinary explanations."}),i.jsxs("h2",{children:[i.jsx(Ic,{})," Sound and language"]}),i.jsx("p",{children:"Each 10 ms audio window contributes a loudness measurement. A quiet gap is at least 320 ms of low energy between sounds. Background noise, breathing, and microphone gain can change the result. The optional English transcript uses local Whisper and checks for repeated sequences of one to four words. It can omit false starts or invent repetitions. Listen before accepting a flag."}),i.jsxs("h2",{children:[i.jsx(e1,{})," Continuity and repair"]}),i.jsx("p",{children:"Inspired by Jared Reser’s Iterative Updating Model, the sequence view shows how speech and movement unfold together. It asks whether one action seems to persist, stop, or resume. A cluster of events does not establish a lapse in thought. Use notes to capture what you remember."}),i.jsxs("h2",{children:[i.jsx(n1,{})," Your own reference"]}),i.jsx("p",{children:"Repeat a guided protocol on separate days. Use similar lighting, distance, sound, and pacing. After three saved summaries of the same type and protocol, the report compares your measurements with the median of your recent sessions. Results can vary with task, equipment, sleep, and the recording setting."}),i.jsxs("h2",{children:[i.jsx(l1,{})," Privacy and care"]}),i.jsx("p",{children:"Use recordings of yourself or one consenting participant. Avoid high-stakes evaluations or screening. Measurements and recordings stay in memory unless you explicitly save or export. Local browser storage is accessible to anyone with access to this browser profile. Delete saved summaries in Sessions."}),i.jsx("p",{children:"Discuss persistent or concerning changes with a qualified clinician. Sudden trouble speaking, confusion, facial drooping, or weakness can be an emergency. Seek immediate medical help instead of waiting for an analysis."}),i.jsxs("a",{className:"button",target:"_blank",rel:"noreferrer",href:ir,children:[i.jsx(Pc,{}),"Read the original essay ",i.jsx(Ii,{})]})]})}const ju={reading:{title:"Read aloud",text:"“At the edge of town, a narrow path leads to the water. In the morning, the river is almost still. By noon, little waves cover its surface and the trees along the bank seem to dance.”",tip:"Read once at a comfortable pace. Keep the same passage for each session."},story:{title:"Tell a story",text:"Walk me through yesterday, from the time you woke up until dinner.",tip:"Speak freely for about 30 seconds. You can leave out private details."},compress:{title:"Summarize",text:"Tell the same story in about half the time. What would you keep?",tip:"Focus on the essential moments. Notice when you rephrase."},teaching:{title:"Teach a skill",text:"Explain how to do something you know well, step by step.",tip:"Imagine a friend trying it for the first time."},movement:{title:"Describe a space",text:"Describe the layout of your favorite room. Use your hands if that feels natural.",tip:"Keep your hands in view. Stay seated if you prefer."},fluency:{title:"Word fluency",text:"Name as many different animals as come to mind in 30 seconds.",tip:"This is a speech sample. There is no score or pass mark."},perspective:{title:"Change perspective",text:"Tell me about a time you changed your mind. What made a difference?",tip:"Choose an everyday decision you feel comfortable discussing."},paced:{title:"Try a pause",text:"Explain that again. Take a full breath between the two most important points.",tip:"Compare a planned pause with the quiet gaps in your first take."}},G4={"Everyday speech":["reading","story","compress","movement"],"Word finding":["reading","fluency","teaching","compress"],"Movement and timing":["teaching","movement","perspective","compress"]},Q4={pose:!0,transcribe:!1,context:{age:"",sleep:"",stress:"",energy:"",focus:""}},sr="pm-local-v1";function V4(){try{const s=JSON.parse(localStorage.getItem(sr)||"[]");return Array.isArray(s)?s.filter(r=>r&&r.measures&&typeof r.name=="string"&&typeof r.date=="string"):[]}catch{return[]}}function Vc(s,r,g){const f=document.createElement("a");f.href=URL.createObjectURL(new Blob([s],{type:r})),f.download=g,f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),1e3)}function X4(s){return s instanceof Error?s.message:"Something went wrong. Try again."}const R8=`v 0.000000 -3.406404 5.979507
v 0.000000 -1.126865 7.475604
v 0.000000 -2.089024 6.058267
v -0.463928 0.955357 6.633583
v 0.000000 -0.463170 7.586580
v 0.000000 0.365669 7.242870
v 0.000000 2.473255 5.788627
v -4.253081 2.577646 3.279702
v 0.000000 4.019042 5.284764
v 0.000000 4.885979 5.385258
v 0.000000 8.261778 4.481535
v 0.000000 -3.706811 5.864924
v 0.000000 -3.918301 5.569430
v 0.000000 -3.994436 5.219482
v 0.000000 -4.542400 5.404754
v 0.000000 -4.745577 5.529457
v 0.000000 -5.019567 5.601448
v 0.000000 -5.365123 5.535441
v 0.000000 -6.149624 5.071372
v 0.000000 -1.501095 7.112196
v -0.416106 -1.466449 6.447657
v -7.087960 5.434801 0.099620
v -2.628639 2.035898 3.848121
v -3.198363 1.985815 3.796952
v -3.775151 2.039402 3.646194
v -4.465819 2.422950 3.155168
v -2.164289 2.189867 3.851822
v -3.208229 3.223926 4.115822
v -2.673803 3.205337 4.092203
v -3.745193 3.165286 3.972409
v -4.161018 3.059069 3.719554
v -5.062006 1.934418 2.776093
v -2.266659 -7.425768 4.389812
v -4.445859 2.663991 3.173422
v -7.214530 2.263009 0.073150
v -5.799793 2.349546 2.204059
v -2.844939 -0.720868 4.433130
v -0.711452 -3.329355 5.877044
v -0.606033 -3.924562 5.444923
v -1.431615 -3.500953 5.496189
v -1.914910 -3.803146 5.028930
v -1.131043 -3.973937 5.189648
v -1.563548 -4.082763 4.842263
v -2.650112 -5.003649 4.188483
v -0.427049 -1.094134 7.360529
v -0.496396 -0.475659 7.440358
v -5.253307 3.881582 3.363159
v -1.718698 0.974609 4.558359
v -1.608635 -0.942516 5.814193
v -1.651267 -0.610868 5.581319
v -4.765501 -0.701554 3.534632
v -0.478306 0.295766 7.101013
v -3.734964 4.508230 4.550454
v -4.588603 4.302037 4.048484
v -6.279331 6.615427 1.425850
v -1.220941 4.142165 5.106035
v -2.193489 3.100317 4.000575
v -3.102642 -4.352984 4.095905
v -6.719682 -4.788645 -1.745401
v -1.193824 -1.306795 5.737747
v -0.729766 -1.593712 5.833208
v -2.456206 -4.342621 4.283884
v -2.204823 -4.304508 4.162499
v -4.985894 4.802461 3.751977
v -1.592294 -1.257709 5.456949
v -2.644548 4.524654 4.921559
v -2.760292 5.100971 5.015990
v -3.523964 8.005976 3.729163
v -5.599763 5.715470 2.724259
v -3.063932 6.566144 4.529981
v -5.720968 4.254584 2.830852
v -6.374393 4.785590 1.591691
v -0.672728 -3.688016 5.737804
v -1.262560 -3.787691 5.417779
v -1.732553 -3.952767 5.000579
v -1.043625 -1.464973 5.662455
v -2.321234 -4.329069 4.258156
v -2.056846 -4.477671 4.520883
v -2.153084 -4.276322 4.038093
v -0.946874 -1.035249 6.512274
v -1.469132 -4.036351 4.604908
v -1.024340 -3.989851 4.926693
v -0.533422 -3.993222 5.138202
v -0.769720 -6.095394 4.985883
v -0.699606 -5.291850 5.448304
v -0.669687 -4.949770 5.509612
v -0.630947 -4.695101 5.449371
v -0.583218 -4.517982 5.339869
v -1.537170 -4.423206 4.745470
v -1.615600 -4.475942 4.813632
v -1.729053 -4.618680 4.854463
v -1.838624 -4.828746 4.823737
v -2.368250 -3.106237 4.868096
v -7.542244 -1.049282 -2.431321
v 0.000000 -1.724003 6.601390
v -1.826614 -4.399531 4.399021
v -1.929558 -4.411831 4.497052
v -0.597442 -2.013686 5.866456
v -1.405627 -1.714196 5.241087
v -0.662449 -1.819321 5.863759
v -2.342340 0.572222 4.294303
v -3.327324 0.104863 4.113860
v -1.726175 -0.919165 5.273355
v -5.133204 7.485602 2.660442
v -4.538641 6.319907 3.683424
v -3.986562 5.109487 4.466315
v -2.169681 -5.440433 4.455874
v -1.395634 5.011963 5.316032
v -1.619500 6.599217 4.921106
v -1.891399 8.236377 4.274997
v -4.195832 2.235205 3.375099
v -5.733342 1.411738 2.431726
v -1.859887 2.355757 3.843181
v -4.988612 3.074654 3.083858
v -1.303263 1.416453 4.831091
v -1.305757 -0.672779 6.415959
v -6.465170 0.937119 1.689873
v -5.258659 0.945811 2.974312
v -4.432338 0.722096 3.522615
v -3.300681 0.861641 3.872784
v -2.430178 1.131492 4.039035
v -1.820731 1.467954 4.224124
v -0.563221 2.307693 5.566789
v -6.338145 -0.529279 1.881175
v -5.587698 3.208071 2.687839
v -0.242624 -1.462857 7.071491
v -1.611251 0.339326 4.895421
v -7.743095 2.364999 -2.005167
v -1.391142 1.851048 4.448999
v -1.785794 -0.978284 4.850470
v -4.670959 2.664461 3.084075
v -1.333970 -0.283761 6.097047
v -7.270895 -2.890917 -2.252455
v -1.856432 2.585245 3.757904
v -0.923388 0.073076 6.671944
v -5.000589 -6.135128 1.892523
v -5.085276 -7.178590 0.714711
v -7.159291 -0.811820 -0.072044
v -5.843051 -5.248023 0.924091
v -6.847258 3.662916 0.724695
v -2.412942 -8.258853 4.119213
v -0.179909 -1.689864 6.573301
v -2.103655 -0.163946 4.566119
v -6.407571 2.236021 1.560843
v -3.670075 2.360153 3.635230
v -3.177186 2.294265 3.775704
v -2.196121 -4.598322 4.479786
v -6.234883 -1.944430 1.663542
v -1.292924 -9.295920 4.094063
v -3.210651 -8.533278 2.802001
v -4.068926 -7.993109 1.925119
v 0.000000 6.545390 5.027311
v 0.000000 -9.403378 4.264492
v -2.724032 2.315802 3.777151
v -2.288460 2.398891 3.697603
v -1.998311 2.496547 3.689148
v -6.130040 3.399261 2.038516
v -2.288460 2.886504 3.775031
v -2.724032 2.961810 3.871767
v -3.177186 2.964136 3.876973
v -3.670075 2.927714 3.724325
v -4.018389 2.857357 3.482983
v -7.555811 4.106811 -0.991917
v -4.018389 2.483695 3.440898
v 0.000000 -2.521945 5.932265
v -1.776217 -2.683946 5.213116
v -1.222237 -1.182444 5.952465
v -0.731493 -2.536683 5.815343
v 0.000000 3.271027 5.236015
v -4.135272 -6.996638 2.671970
v -3.311811 -7.660815 3.382963
v -1.313701 -8.639995 4.702456
v -5.940524 -6.223629 -0.631468
v -1.998311 2.743838 3.744030
v -0.901447 1.236992 5.754256
v 0.000000 -8.765243 4.891441
v -2.308977 -8.974196 3.609070
v -6.954154 -2.439843 -0.131163
v -1.098819 -4.458788 5.120727
v -1.181124 -4.579996 5.189564
v -1.255818 -4.787901 5.237051
v -1.325085 -5.106507 5.205010
v -1.546388 -5.819392 4.757893
v -1.953754 -4.183892 4.431713
v -2.117802 -4.137093 4.555096
v -2.285339 -4.051196 4.582438
v -2.850160 -3.665720 4.484994
v -5.278538 -2.238942 2.861224
v -0.946709 1.907628 5.196779
v -1.314173 3.104912 4.231404
v -1.780000 2.860000 3.881555
v -1.845110 -4.098880 4.247264
v -5.436187 -4.030482 2.109852
v -0.766444 3.182131 4.861453
v -1.938616 -6.614410 4.521085
v 0.000000 1.059413 6.774605
v -0.516573 1.583572 6.148363
v 0.000000 1.728369 6.316750
v -1.246815 0.230297 5.681036
v 0.000000 -7.942194 5.181173
v 0.000000 -6.991499 5.153478
v -0.997827 -6.930921 4.979576
v -3.288807 -5.382514 3.795752
v -2.311631 -1.566237 4.590085
v -2.680250 -6.111567 4.096152
v -3.832928 -1.537326 4.137731
v -2.961860 -2.274215 4.440943
v -4.386901 -2.683286 3.643886
v -1.217295 -7.834465 4.969286
v -1.542374 -0.136843 5.201008
v -3.878377 -6.041764 3.311079
v -3.084037 -6.809842 3.814195
v -3.747321 -4.503545 3.726453
v -6.094129 -3.205991 1.473482
v -4.588995 -4.728726 2.983221
v -6.583231 -3.941269 0.070268
v -3.492580 -3.195820 4.130198
v -1.255543 0.802341 5.307551
v -1.126122 -0.933602 6.538785
v -1.443109 -1.142774 5.905127
v -0.923043 -0.529042 7.003423
v -1.755386 3.529117 4.327696
v -2.632589 3.713828 4.364629
v -3.388062 3.721976 4.309028
v -4.075766 3.675413 4.076063
v -4.622910 3.474691 3.646321
v -5.171755 2.535753 2.670867
v -7.297331 0.763172 -0.048769
v -4.706828 1.651000 3.109532
v -4.071712 1.476821 3.476944
v -3.269817 1.470659 3.731945
v -2.527572 1.617311 3.865444
v -1.970894 1.858505 3.961782
v -1.579543 2.097941 4.084996
v -7.664182 0.673132 -2.435867
v -1.397041 -1.340139 5.630378
v -0.884838 0.658740 6.233232
v -0.767097 -0.968035 7.077932
v -0.460213 -1.334106 6.787447
v -0.748618 -1.067994 6.798303
v -1.236408 -1.585568 5.480490
v -0.387306 -1.409990 6.957705
v -0.319925 -1.607931 6.508676
v -1.639633 2.556298 3.863736
v -1.255645 2.467144 4.203800
v -1.031362 2.382663 4.615849
v -4.253081 2.772296 3.315305
v -4.530000 2.910000 3.339685
v 0.463928 0.955357 6.633583
v 4.253081 2.577646 3.279702
v 0.416106 -1.466449 6.447657
v 7.087960 5.434801 0.099620
v 2.628639 2.035898 3.848121
v 3.198363 1.985815 3.796952
v 3.775151 2.039402 3.646194
v 4.465819 2.422950 3.155168
v 2.164289 2.189867 3.851822
v 3.208229 3.223926 4.115822
v 2.673803 3.205337 4.092203
v 3.745193 3.165286 3.972409
v 4.161018 3.059069 3.719554
v 5.062006 1.934418 2.776093
v 2.266659 -7.425768 4.389812
v 4.445859 2.663991 3.173422
v 7.214530 2.263009 0.073150
v 5.799793 2.349546 2.204059
v 2.844939 -0.720868 4.433130
v 0.711452 -3.329355 5.877044
v 0.606033 -3.924562 5.444923
v 1.431615 -3.500953 5.496189
v 1.914910 -3.803146 5.028930
v 1.131043 -3.973937 5.189648
v 1.563548 -4.082763 4.842263
v 2.650112 -5.003649 4.188483
v 0.427049 -1.094134 7.360529
v 0.496396 -0.475659 7.440358
v 5.253307 3.881582 3.363159
v 1.718698 0.974609 4.558359
v 1.608635 -0.942516 5.814193
v 1.651267 -0.610868 5.581319
v 4.765501 -0.701554 3.534632
v 0.478306 0.295766 7.101013
v 3.734964 4.508230 4.550454
v 4.588603 4.302037 4.048484
v 6.279331 6.615427 1.425850
v 1.220941 4.142165 5.106035
v 2.193489 3.100317 4.000575
v 3.102642 -4.352984 4.095905
v 6.719682 -4.788645 -1.745401
v 1.193824 -1.306795 5.737747
v 0.729766 -1.593712 5.833208
v 2.456206 -4.342621 4.283884
v 2.204823 -4.304508 4.162499
v 4.985894 4.802461 3.751977
v 1.592294 -1.257709 5.456949
v 2.644548 4.524654 4.921559
v 2.760292 5.100971 5.015990
v 3.523964 8.005976 3.729163
v 5.599763 5.715470 2.724259
v 3.063932 6.566144 4.529981
v 5.720968 4.254584 2.830852
v 6.374393 4.785590 1.591691
v 0.672728 -3.688016 5.737804
v 1.262560 -3.787691 5.417779
v 1.732553 -3.952767 5.000579
v 1.043625 -1.464973 5.662455
v 2.321234 -4.329069 4.258156
v 2.056846 -4.477671 4.520883
v 2.153084 -4.276322 4.038093
v 0.946874 -1.035249 6.512274
v 1.469132 -4.036351 4.604908
v 1.024340 -3.989851 4.926693
v 0.533422 -3.993222 5.138202
v 0.769720 -6.095394 4.985883
v 0.699606 -5.291850 5.448304
v 0.669687 -4.949770 5.509612
v 0.630947 -4.695101 5.449371
v 0.583218 -4.517982 5.339869
v 1.537170 -4.423206 4.745470
v 1.615600 -4.475942 4.813632
v 1.729053 -4.618680 4.854463
v 1.838624 -4.828746 4.823737
v 2.368250 -3.106237 4.868096
v 7.542244 -1.049282 -2.431321
v 1.826614 -4.399531 4.399021
v 1.929558 -4.411831 4.497052
v 0.597442 -2.013686 5.866456
v 1.405627 -1.714196 5.241087
v 0.662449 -1.819321 5.863759
v 2.342340 0.572222 4.294303
v 3.327324 0.104863 4.113860
v 1.726175 -0.919165 5.273355
v 5.133204 7.485602 2.660442
v 4.538641 6.319907 3.683424
v 3.986562 5.109487 4.466315
v 2.169681 -5.440433 4.455874
v 1.395634 5.011963 5.316032
v 1.619500 6.599217 4.921106
v 1.891399 8.236377 4.274997
v 4.195832 2.235205 3.375099
v 5.733342 1.411738 2.431726
v 1.859887 2.355757 3.843181
v 4.988612 3.074654 3.083858
v 1.303263 1.416453 4.831091
v 1.305757 -0.672779 6.415959
v 6.465170 0.937119 1.689873
v 5.258659 0.945811 2.974312
v 4.432338 0.722096 3.522615
v 3.300681 0.861641 3.872784
v 2.430178 1.131492 4.039035
v 1.820731 1.467954 4.224124
v 0.563221 2.307693 5.566789
v 6.338145 -0.529279 1.881175
v 5.587698 3.208071 2.687839
v 0.242624 -1.462857 7.071491
v 1.611251 0.339326 4.895421
v 7.743095 2.364999 -2.005167
v 1.391142 1.851048 4.448999
v 1.785794 -0.978284 4.850470
v 4.670959 2.664461 3.084075
v 1.333970 -0.283761 6.097047
v 7.270895 -2.890917 -2.252455
v 1.856432 2.585245 3.757904
v 0.923388 0.073076 6.671944
v 5.000589 -6.135128 1.892523
v 5.085276 -7.178590 0.714711
v 7.159291 -0.811820 -0.072044
v 5.843051 -5.248023 0.924091
v 6.847258 3.662916 0.724695
v 2.412942 -8.258853 4.119213
v 0.179909 -1.689864 6.573301
v 2.103655 -0.163946 4.566119
v 6.407571 2.236021 1.560843
v 3.670075 2.360153 3.635230
v 3.177186 2.294265 3.775704
v 2.196121 -4.598322 4.479786
v 6.234883 -1.944430 1.663542
v 1.292924 -9.295920 4.094063
v 3.210651 -8.533278 2.802001
v 4.068926 -7.993109 1.925119
v 2.724032 2.315802 3.777151
v 2.288460 2.398891 3.697603
v 1.998311 2.496547 3.689148
v 6.130040 3.399261 2.038516
v 2.288460 2.886504 3.775031
v 2.724032 2.961810 3.871767
v 3.177186 2.964136 3.876973
v 3.670075 2.927714 3.724325
v 4.018389 2.857357 3.482983
v 7.555811 4.106811 -0.991917
v 4.018389 2.483695 3.440898
v 1.776217 -2.683946 5.213116
v 1.222237 -1.182444 5.952465
v 0.731493 -2.536683 5.815343
v 4.135272 -6.996638 2.671970
v 3.311811 -7.660815 3.382963
v 1.313701 -8.639995 4.702456
v 5.940524 -6.223629 -0.631468
v 1.998311 2.743838 3.744030
v 0.901447 1.236992 5.754256
v 2.308977 -8.974196 3.609070
v 6.954154 -2.439843 -0.131163
v 1.098819 -4.458788 5.120727
v 1.181124 -4.579996 5.189564
v 1.255818 -4.787901 5.237051
v 1.325085 -5.106507 5.205010
v 1.546388 -5.819392 4.757893
v 1.953754 -4.183892 4.431713
v 2.117802 -4.137093 4.555096
v 2.285339 -4.051196 4.582438
v 2.850160 -3.665720 4.484994
v 5.278538 -2.238942 2.861224
v 0.946709 1.907628 5.196779
v 1.314173 3.104912 4.231404
v 1.780000 2.860000 3.881555
v 1.845110 -4.098880 4.247264
v 5.436187 -4.030482 2.109852
v 0.766444 3.182131 4.861453
v 1.938616 -6.614410 4.521085
v 0.516573 1.583572 6.148363
v 1.246815 0.230297 5.681036
v 0.997827 -6.930921 4.979576
v 3.288807 -5.382514 3.795752
v 2.311631 -1.566237 4.590085
v 2.680250 -6.111567 4.096152
v 3.832928 -1.537326 4.137731
v 2.961860 -2.274215 4.440943
v 4.386901 -2.683286 3.643886
v 1.217295 -7.834465 4.969286
v 1.542374 -0.136843 5.201008
v 3.878377 -6.041764 3.311079
v 3.084037 -6.809842 3.814195
v 3.747321 -4.503545 3.726453
v 6.094129 -3.205991 1.473482
v 4.588995 -4.728726 2.983221
v 6.583231 -3.941269 0.070268
v 3.492580 -3.195820 4.130198
v 1.255543 0.802341 5.307551
v 1.126122 -0.933602 6.538785
v 1.443109 -1.142774 5.905127
v 0.923043 -0.529042 7.003423
v 1.755386 3.529117 4.327696
v 2.632589 3.713828 4.364629
v 3.388062 3.721976 4.309028
v 4.075766 3.675413 4.076063
v 4.622910 3.474691 3.646321
v 5.171755 2.535753 2.670867
v 7.297331 0.763172 -0.048769
v 4.706828 1.651000 3.109532
v 4.071712 1.476821 3.476944
v 3.269817 1.470659 3.731945
v 2.527572 1.617311 3.865444
v 1.970894 1.858505 3.961782
v 1.579543 2.097941 4.084996
v 7.664182 0.673132 -2.435867
v 1.397041 -1.340139 5.630378
v 0.884838 0.658740 6.233232
v 0.767097 -0.968035 7.077932
v 0.460213 -1.334106 6.787447
v 0.748618 -1.067994 6.798303
v 1.236408 -1.585568 5.480490
v 0.387306 -1.409990 6.957705
v 0.319925 -1.607931 6.508676
v 1.639633 2.556298 3.863736
v 1.255645 2.467144 4.203800
v 1.031362 2.382663 4.615849
v 4.253081 2.772296 3.315305
v 4.530000 2.910000 3.339685
vt 0.427942 0.304722
vt 0.526878 0.295374
vt 0.444832 0.269206
vt 0.607600 0.322297
vt 0.377046 0.677222
vt 0.473033 0.304722
vt 0.526913 0.282143
vt 0.447112 0.284192
vt 0.599262 0.318931
vt 0.414712 0.664780
vt 0.473122 0.295374
vt 0.527671 0.263774
vt 0.448020 0.295368
vt 0.593203 0.314324
vt 0.467288 0.470075
vt 0.473087 0.282143
vt 0.534090 0.220859
vt 0.448662 0.304722
vt 0.569944 0.232965
vt 0.437114 0.441104
vt 0.472329 0.263774
vt 0.524613 0.307634
vt 0.114210 0.384978
vt 0.555168 0.269206
vt 0.455528 0.451377
vt 0.465828 0.220810
vt 0.547818 0.307634
vt 0.375437 0.075808
vt 0.552888 0.284192
vt 0.429884 0.533478
vt 0.475387 0.307634
vt 0.568842 0.307634
vt 0.499877 0.091010
vt 0.551980 0.295368
vt 0.336768 0.355267
vt 0.452182 0.307634
vt 0.539958 0.442861
vt 0.455607 0.548199
vt 0.551338 0.304722
vt 0.133823 0.317299
vt 0.431158 0.307634
vt 0.596371 0.306047
vt 0.408772 0.626106
vt 0.885770 0.384971
vt 0.279777 0.285342
vt 0.460042 0.442861
vt 0.596961 0.293460
vt 0.128294 0.208059
vt 0.624563 0.075808
vt 0.189096 0.353700
vt 0.403629 0.306047
vt 0.611897 0.306039
vt 0.440512 0.097581
vt 0.544341 0.548416
vt 0.324548 0.296007
vt 0.403039 0.293460
vt 0.554692 0.419934
vt 0.335279 0.147180
vt 0.591234 0.626106
vt 0.354128 0.187447
vt 0.388103 0.306039
vt 0.577238 0.326110
vt 0.288719 0.180054
vt 0.871706 0.208059
vt 0.445308 0.419934
vt 0.553172 0.331473
vt 0.499923 0.648476
vt 0.559100 0.097368
vt 0.422762 0.326110
vt 0.527121 0.333802
vt 0.465844 0.379359
vt 0.664630 0.147129
vt 0.446828 0.331473
vt 0.826722 0.721245
vt 0.445682 0.433923
vt 0.711218 0.180025
vt 0.472879 0.333802
vt 0.770391 0.700444
vt 0.415838 0.375804
vt 0.534154 0.379360
vt 0.173287 0.721252
vt 0.635536 0.810751
vt 0.499988 0.381566
vt 0.554318 0.433923
vt 0.229622 0.700459
vt 0.770092 0.767979
vt 0.301415 0.612551
vt 0.584177 0.375893
vt 0.364501 0.810886
vt 0.668509 0.880086
vt 0.058133 0.680924
vt 0.698585 0.612551
vt 0.229924 0.767997
vt 0.616907 0.744114
vt 0.301415 0.636844
vt 0.941867 0.680924
vt 0.331431 0.880286
vt 0.614083 0.718613
vt 0.318785 0.641660
vt 0.698585 0.636844
vt 0.383103 0.744160
vt 0.577414 0.436833
vt 0.343364 0.644643
vt 0.681215 0.641660
vt 0.385919 0.718636
vt 0.722943 0.728037
vt 0.365962 0.644029
vt 0.656636 0.644643
vt 0.422552 0.436767
vt 0.607591 0.305797
vt 0.388665 0.637716
vt 0.634038 0.644029
vt 0.277076 0.728068
vt 0.618026 0.305289
vt 0.194993 0.657898
vt 0.611335 0.637716
vt 0.392389 0.305797
vt 0.542902 0.415208
vt 0.410373 0.608920
vt 0.805016 0.657892
vt 0.381974 0.305289
vt 0.557261 0.427174
vt 0.393207 0.604463
vt 0.589660 0.608938
vt 0.457098 0.415208
vt 0.932695 0.269895
vt 0.366170 0.601178
vt 0.606793 0.604463
vt 0.442739 0.427174
vt 0.645429 0.303293
vt 0.499977 0.045547
vt 0.633830 0.601178
vt 0.067305 0.269895
vt 0.607610 0.646112
vt 0.500023 0.809424
vt 0.733752 0.130299
vt 0.354490 0.303216
vt 0.552386 0.697432
vt 0.266248 0.130299
vt 0.681008 0.101715
vt 0.392390 0.646112
vt 0.830705 0.806186
vt 0.318993 0.101715
vt 0.568013 0.055435
vt 0.447580 0.697390
vt 0.703624 0.706729
vt 0.430987 0.055935
vt 0.812086 0.411461
vt 0.169295 0.806186
vt 0.662801 0.717082
vt 0.187885 0.411462
vt 0.603900 0.289783
vt 0.296392 0.706757
vt 0.516446 0.500361
vt 0.396100 0.289783
vt 0.656636 0.599403
vt 0.337212 0.717117
vt 0.723330 0.636627
vt 0.723087 0.467946
vt 0.343364 0.599403
vt 0.681215 0.603765
vt 0.483370 0.500413
vt 0.710288 0.631747
vt 0.578632 0.466377
vt 0.318785 0.603765
vt 0.825608 0.602325
vt 0.276896 0.467943
vt 0.549756 0.600249
vt 0.570338 0.451425
vt 0.174399 0.602329
vt 0.617942 0.491684
vt 0.421352 0.466259
vt 0.560698 0.604668
vt 0.598631 0.545021
vt 0.382385 0.491427
vt 0.508953 0.420562
vt 0.429819 0.451385
vt 0.573595 0.610193
vt 0.742247 0.685493
vt 0.490967 0.420622
vt 0.614074 0.116754
vt 0.401223 0.544828
vt 0.517472 0.422123
vt 0.515097 0.472748
vt 0.385764 0.116846
vt 0.865595 0.666313
vt 0.257765 0.685510
vt 0.516311 0.436946
vt 0.513050 0.452718
vt 0.134410 0.666317
vt 0.816351 0.259740
vt 0.485301 0.472605
vt 0.566036 0.417671
vt 0.624852 0.271901
vt 0.183610 0.259743
vt 0.892441 0.459239
vt 0.486717 0.452371
vt 0.531529 0.444943
vt 0.571228 0.317308
vt 0.107550 0.459245
vt 0.801779 0.168062
vt 0.374971 0.272195
vt 0.523913 0.436170
vt 0.549626 0.319139
vt 0.198221 0.168062
vt 0.760966 0.220247
vt 0.428771 0.317309
vt 0.526564 0.453882
vt 0.585384 0.333459
vt 0.238979 0.220255
vt 0.537728 0.494615
vt 0.450374 0.319139
vt 0.541366 0.521101
vt 0.560215 0.342771
vt 0.462783 0.494253
vt 0.580985 0.612840
vt 0.414617 0.333459
vt 0.567192 0.430580
vt 0.525850 0.319809
vt 0.419054 0.612845
vt 0.967686 0.355643
vt 0.439785 0.342771
vt 0.992440 0.519223
vt 0.528249 0.349596
vt 0.032314 0.355643
vt 0.560611 0.480983
vt 0.474155 0.319808
vt 0.579658 0.590055
vt 0.643998 0.465512
vt 0.439121 0.481042
vt 0.733530 0.623023
vt 0.471751 0.349596
vt 0.603876 0.583413
vt 0.790082 0.608646
vt 0.266470 0.623023
vt 0.602995 0.451312
vt 0.355808 0.465594
vt 0.633505 0.573912
vt 0.893693 0.600040
vt 0.396993 0.451203
vt 0.573500 0.580000
vt 0.209925 0.608647
vt 0.666525 0.566134
vt 0.719902 0.624400
vt 0.426243 0.579569
vt 0.980531 0.598436
vt 0.106310 0.600044
vt 0.702114 0.566837
vt 0.602918 0.157137
vt 0.019469 0.598436
vt 0.595293 0.514976
vt 0.280098 0.624400
vt 0.732392 0.575453
vt 0.752212 0.589195
vt 0.404670 0.514867
vt 0.509127 0.437282
vt 0.396889 0.157245
vt 0.897013 0.531231
vt 0.702097 0.646409
vt 0.490726 0.437599
vt 0.771046 0.651041
vt 0.247792 0.589190
vt 0.758757 0.617213
vt 0.680678 0.652735
vt 0.228962 0.651049
vt 0.810748 0.476074
vt 0.297903 0.646409
vt 0.716482 0.666799
vt 0.629906 0.653924
vt 0.189241 0.476076
vt 0.523481 0.594373
vt 0.319322 0.652735
vt 0.687132 0.677654
vt 0.654766 0.655989
vt 0.476410 0.594194
vt 0.600862 0.567527
vt 0.370094 0.653924
vt 0.655896 0.679837
vt 0.606630 0.596295
vt 0.398964 0.567345
vt 0.631101 0.552846
vt 0.345234 0.655989
vt 0.622953 0.677221
vt 0.725342 0.610869
vt 0.368756 0.552793
vt 0.667113 0.539327
vt 0.393362 0.596294
vt 0.585271 0.664823
vt 0.688880 0.590540
vt 0.332828 0.539288
vt 0.713757 0.532373
vt 0.274658 0.610869
vt 0.531987 0.469860
vt 0.661242 0.586975
vt 0.286267 0.532325
vt 0.752702 0.542818
vt 0.311120 0.590540
vt 0.562759 0.441215
vt 0.634070 0.590424
vt 0.247308 0.542806
vt 0.821442 0.542444
vt 0.313951 0.224692
vt 0.338758 0.586975
vt 0.544562 0.451624
vt 0.895093 0.745859
vt 0.178560 0.542446
vt 0.551868 0.463430
vt 0.410986 0.491277
vt 0.365930 0.590424
vt 0.570082 0.533674
vt 0.526227 0.426090
vt 0.448340 0.463064
vt 0.572156 0.562348
vt 0.447750 0.137523
vt 0.104907 0.745859
vt 0.663187 0.355403
vt 0.710288 0.619236
vt 0.427685 0.562039
vt 0.742870 0.644554
vt 0.295284 0.378419
vt 0.473773 0.426090
vt 0.866152 0.317295
vt 0.517862 0.528052
vt 0.257135 0.644560
vt 0.587247 0.601068
vt 0.357155 0.395730
vt 0.499816 0.437019
vt 0.720122 0.285333
vt 0.276670 0.636627
vt 0.412782 0.601030
vt 0.781070 0.564595
vt 0.319688 0.429262
vt 0.499968 0.218629
vt 0.810858 0.353695
vt 0.289712 0.631747
vt 0.218937 0.564589
vt 0.711045 0.601048
vt 0.374293 0.219815
vt 0.499977 0.262981
vt 0.675343 0.296022
vt 0.450067 0.599566
vt 0.288955 0.601048
vt 0.588166 0.890956
vt 0.378909 0.425990
vt 0.499977 0.280615
vt 0.645735 0.187360
vt 0.438999 0.603505
vt 0.412198 0.891099
vt 0.570304 0.812129
vt 0.344549 0.254561
vt 0.499977 0.294066
vt 0.685945 0.224643
vt 0.426450 0.610201
vt 0.429765 0.812166
vt 0.558266 0.738328
vt 0.456549 0.180799
vt 0.499977 0.304722
vt 0.589072 0.491363
vt 0.482483 0.422151
vt 0.441728 0.738324
vt 0.600409 0.250995
vt 0.499913 0.178271
vt 0.500023 0.307652
vt 0.552012 0.137408
vt 0.483518 0.437016
vt 0.399510 0.251079
vt 0.672684 0.743419
vt 0.499886 0.133083
vt 0.500016 0.320776
vt 0.704663 0.378470
vt 0.433991 0.417638
vt 0.327338 0.743473
vt 0.709250 0.798492
vt 0.432112 0.506411
vt 0.500023 0.333766
vt 0.642764 0.395662
vt 0.468472 0.444943
vt 0.290777 0.798554
vt 0.757824 0.852324
vt 0.499974 0.560363
vt 0.500023 0.892950
vt 0.680198 0.429281
vt 0.476088 0.436170
vt 0.242176 0.852324
vt 0.588354 0.453138
vt 0.479154 0.557346
vt 0.499987 0.730081
vt 0.625560 0.219688
vt 0.473466 0.454256
vt 0.411671 0.453035
vt 0.665586 0.504049
vt 0.499989 0.530175
vt 0.499955 0.687602
vt 0.621009 0.425982
vt 0.458639 0.520911
vt 0.334562 0.503927
vt 0.627543 0.526648
vt 0.411362 0.195673
vt 0.289712 0.619236
vt 0.655317 0.254485
vt 0.432949 0.430482
vt 0.372120 0.526586
vt 0.536915 0.406214
vt 0.468268 0.647329
vt 0.499523 0.598938
vt 0.543283 0.180745
vt 0.007561 0.519223
vt 0.463080 0.406216
vt 0.577268 0.414065
vt 0.228018 0.316428
vt 0.499910 0.501747
vt 0.567985 0.506521
vt 0.420121 0.589772
vt 0.422729 0.414015
vt 0.531915 0.398463
vt 0.413386 0.307634
vt 0.500151 0.472844
vt 0.520797 0.557435
vt 0.396012 0.583304
vt 0.468080 0.398465
vt 0.590372 0.298177
vt 0.416164 0.631286
vt 0.482113 0.528021
vt 0.588371 0.195559
vt 0.366427 0.573884
vt 0.409626 0.298177
vt 0.586800 0.304600
vt 0.436392 0.640113
vt 0.499974 0.397628
vt 0.531597 0.647517
vt 0.333434 0.566122
vt 0.413200 0.304600
vt 0.986046 0.439966
vt 0.452770 0.579150
vt 0.500026 0.452513
vt 0.771915 0.316422
vt 0.297879 0.566824
vt 0.499914 0.419853
vt 0.609945 0.360090
vt 0.247923 0.398667
vt 0.499977 0.347466
vt 0.586614 0.307634
vt 0.267612 0.575440
vt 0.013954 0.439966
vt 0.581691 0.279937
vt 0.367856 0.336081
vt 0.583841 0.631286
vt 0.102986 0.531237
vt 0.390095 0.360427
vt 0.576838 0.288154
vt 0.392400 0.322297
vt 0.563544 0.640172
vt 0.241246 0.617214
vt 0.418309 0.279937
vt 0.573521 0.296460
vt 0.400738 0.318931
vt 0.547226 0.579605
vt 0.283526 0.666810
vt 0.423162 0.288154
vt 0.572058 0.304722
vt 0.406787 0.314327
vt 0.752033 0.398685
vt 0.312876 0.677668
vt 0.426479 0.296460
vt 0.526967 0.304722
vt 0.430012 0.233191
vt 0.631938 0.336500
vt 0.344108 0.679849
f 174/43 156/119 134/220
f 247/335 34/252 8/399
f 383/124 399/59 363/216
f 264/244 467/163 250/317
f 309/42 416/442 325/427
f 79/51 96/432 192/416
f 357/246 390/96 265/239
f 128/250 35/247 163/91
f 369/186 265/239 390/96
f 140/190 163/91 35/247
f 268/224 1/441 303/70
f 38/232 73/77 1/441
f 12/375 303/70 1/441
f 12/375 1/441 73/77
f 350/281 452/238 351/276
f 121/285 122/280 232/425
f 453/233 351/276 452/238
f 233/419 232/425 122/280
f 268/224 303/70 270/214
f 38/232 40/222 73/77
f 304/66 270/214 303/70
f 74/73 73/77 40/222
f 358/241 344/313 351/276
f 129/245 122/280 115/318
f 278/174 351/276 344/313
f 48/182 115/318 122/280
f 351/276 453/233 358/241
f 122/280 129/245 233/419
f 454/228 358/241 453/233
f 234/413 233/419 129/245
f 300/82 334/373 298/90
f 70/89 68/97 105/378
f 333/379 298/90 334/373
f 104/384 105/378 68/97
f 176/33 153/131 397/68
f 176/33 172/53 153/131
f 378/144 397/68 153/131
f 149/147 153/131 172/53
f 382/128 385/116 383/124
f 155/123 156/119 158/111
f 399/59 383/124 385/116
f 174/43 158/111 156/119
f 281/159 348/291 331/391
f 51/167 102/396 119/295
f 349/286 331/391 348/291
f 120/290 119/295 102/396
f 270/214 304/66 271/209
f 40/222 41/217 74/73
f 305/62 271/209 304/66
f 75/69 74/73 41/217
f 10/387 337/355 152/135
f 10/387 152/135 108/360
f 338/349 152/135 337/355
f 109/354 108/360 152/135
f 345/307 279/169 361/226
f 116/312 132/230 49/177
f 280/164 361/226 279/169
f 50/172 49/177 132/230
f 263/249 432/346 419/424
f 33/257 195/398 212/60
f 425/388 419/424 432/346
f 205/338 212/60 195/398
f 305/62 409/9 271/209
f 75/69 41/217 185/456
f 410/4 271/209 409/9
f 186/451 185/456 41/217
f 273/199 311/32 408/14
f 43/207 184/461 81/41
f 416/442 408/14 311/32
f 192/416 81/41 184/461
f 323/439 271/209 411/467
f 93/449 187/446 41/217
f 410/4 411/467 271/209
f 186/451 41/217 187/446
f 348/291 450/248 349/286
f 119/295 120/290 230/437
f 451/243 349/286 450/248
f 231/431 230/437 120/290
f 435/328 433/340 431/352
f 215/45 211/302 213/55
f 423/400 431/352 433/340
f 203/350 213/55 211/302
f 314/17 315/12 19/333
f 84/26 19/333 85/21
f 18/339 19/333 315/12
f 18/339 85/21 19/333
f 308/47 376/152 307/52
f 78/56 77/61 147/155
f 292/114 307/52 376/152
f 62/121 147/155 77/61
f 260/264 388/104 261/259
f 30/272 31/267 161/99
f 389/100 261/259 388/104
f 162/95 161/99 31/267
f 287/134 415/447 385/116
f 57/141 158/111 191/422
f 399/59 385/116 415/447
f 174/43 191/422 158/111
f 419/424 425/388 407/19
f 195/398 183/466 205/338
f 336/361 407/19 425/388
f 107/366 205/338 183/466
f 368/191 417/436 365/206
f 139/195 136/210 193/410
f 435/328 365/206 417/436
f 215/45 193/410 136/210
f 392/88 424/394 328/409
f 166/79 99/414 204/344
f 359/236 328/409 424/394
f 130/240 204/344 99/414
f 299/86 302/74 285/142
f 69/93 55/149 72/81
f 252/305 285/142 302/74
f 22/315 72/81 55/149
f 5/417 276/184 6/411
f 5/417 6/411 46/192
f 282/154 6/411 276/184
f 52/162 46/192 6/411
f 255/289 374/161 254/294
f 25/297 24/303 145/165
f 375/156 254/294 374/161
f 146/160 145/165 24/303
f 321/450 322/445 308/47
f 91/459 78/56 92/454
f 376/152 308/47 322/445
f 147/155 92/454 78/56
f 281/159 426/382 412/462
f 51/167 188/440 206/332
f 428/370 412/462 426/382
f 208/320 206/332 188/440
f 422/406 314/17 201/362
f 202/356 201/362 84/26
f 19/333 201/362 314/17
f 19/333 84/26 201/362
f 336/361 322/445 407/19
f 107/366 183/466 92/454
f 406/24 407/19 322/445
f 182/3 92/454 183/466
f 406/24 322/445 405/29
f 182/3 181/8 92/454
f 321/450 405/29 322/445
f 91/459 92/454 181/8
f 18/339 315/12 17/345
f 18/339 17/345 85/21
f 316/7 17/345 315/12
f 86/16 85/21 17/345
f 426/382 267/229 427/376
f 206/332 207/326 37/237
f 424/394 427/376 267/229
f 204/344 37/237 207/326
f 370/181 397/68 401/49
f 141/185 177/28 172/53
f 378/144 401/49 397/68
f 149/147 172/53 177/28
f 392/88 270/214 323/439
f 166/79 93/449 40/222
f 271/209 323/439 270/214
f 41/217 40/222 93/449
f 418/430 466/168 414/452
f 194/404 190/428 246/341
f 465/173 414/452 466/168
f 245/347 246/341 190/428
f 258/274 259/269 387/108
f 28/282 160/103 29/277
f 386/112 387/108 259/269
f 159/107 29/277 160/103
f 261/259 389/100 468/158
f 31/267 248/329 162/95
f 467/163 468/158 389/100
f 247/335 162/95 248/329
f 249/323 457/213 420/418
f 4/423 197/386 237/395
f 400/54 420/418 457/213
f 175/38 237/395 197/386
f 334/373 299/86 333/379
f 105/378 104/384 69/93
f 285/142 333/379 299/86
f 55/149 69/93 104/384
f 286/138 9/393 418/430
f 56/145 194/404 9/393
f 169/67 418/430 9/393
f 169/67 9/393 194/404
f 341/331 262/254 347/296
f 112/336 118/300 32/262
f 449/253 347/296 262/254
f 229/443 32/262 118/300
f 286/138 418/430 442/288
f 56/145 222/10 194/404
f 414/452 442/288 418/430
f 190/428 194/404 222/10
f 328/409 461/193 327/415
f 99/414 98/420 241/371
f 329/403 327/415 461/193
f 100/408 241/371 98/420
f 278/174 356/251 330/397
f 48/182 101/402 127/255
f 372/171 330/397 356/251
f 143/175 127/255 101/402
f 310/37 393/84 439/304
f 80/46 219/25 167/75
f 440/298 439/304 393/84
f 220/20 167/75 219/25
f 382/128 383/124 257/279
f 155/123 27/287 156/119
f 342/325 257/279 383/124
f 113/330 156/119 27/287
f 361/226 280/164 421/412
f 132/230 199/374 50/172
f 430/358 421/412 280/164
f 210/308 50/172 199/374
f 366/201 365/206 380/136
f 137/205 151/139 136/210
f 395/76 380/136 365/206
f 170/63 136/210 151/139
f 356/251 278/174 438/310
f 127/255 218/30 48/182
f 344/313 438/310 278/174
f 115/318 48/182 218/30
f 444/278 445/273 283/150
f 224/468 53/157 225/463
f 284/146 283/150 445/273
f 54/153 225/463 53/157
f 282/154 276/184 364/211
f 52/162 135/215 46/192
f 441/293 364/211 276/184
f 221/15 46/192 135/215
f 432/346 263/249 396/72
f 212/60 171/58 33/257
f 370/181 396/72 263/249
f 141/185 33/257 171/58
f 338/349 300/82 339/343
f 109/354 110/348 70/89
f 298/90 339/343 300/82
f 68/97 70/89 110/348
f 336/361 274/194 322/445
f 107/366 92/454 44/202
f 376/152 322/445 274/194
f 147/155 44/202 92/454
f 349/286 451/243 350/281
f 120/290 121/285 231/431
f 452/238 350/281 451/243
f 232/425 231/431 121/285
f 468/158 360/231 343/319
f 248/329 114/324 131/235
f 447/263 343/319 360/231
f 227/453 131/235 114/324
f 283/150 284/146 335/367
f 53/157 106/372 54/153
f 294/106 335/367 284/146
f 64/113 54/153 106/372
f 251/311 459/203 463/183
f 21/321 243/359 239/383
f 462/188 463/183 459/203
f 242/365 239/383 243/359
f 277/179 354/261 301/78
f 47/187 71/85 125/265
f 384/120 301/78 354/261
f 157/115 125/265 71/85
f 326/421 293/110 325/427
f 97/426 96/432 63/117
f 309/42 325/427 293/110
f 79/51 63/117 96/432
f 284/146 277/179 294/106
f 54/153 64/113 47/187
f 301/78 294/106 277/179
f 71/85 47/187 64/113
f 448/258 265/239 346/301
f 228/448 117/306 35/247
f 373/166 346/301 265/239
f 144/170 35/247 117/306
f 353/266 346/301 347/296
f 124/270 118/300 117/306
f 341/331 347/296 346/301
f 112/336 117/306 118/300
f 2/435 20/327 275/189
f 2/435 45/197 20/327
f 355/256 275/189 20/327
f 126/260 20/327 45/197
f 249/323 282/154 457/213
f 4/423 237/395 52/162
f 364/211 457/213 282/154
f 135/215 52/162 237/395
f 426/382 427/376 428/370
f 206/332 208/320 207/326
f 437/316 428/370 427/376
f 217/35 207/326 208/320
f 381/132 382/128 253/299
f 154/127 23/309 155/123
f 257/279 253/299 382/128
f 27/287 155/123 23/309
f 392/88 394/80 270/214
f 166/79 40/222 168/71
f 268/224 270/214 394/80
f 38/232 168/71 40/222
f 200/368 429/364 201/362
f 200/368 201/362 209/314
f 422/406 201/362 429/364
f 202/356 209/314 201/362
f 331/391 330/397 267/229
f 102/396 37/237 101/402
f 372/171 267/229 330/397
f 143/175 101/402 37/237
f 423/400 433/340 274/194
f 203/350 44/202 213/55
f 288/130 274/194 433/340
f 58/137 213/55 44/202
f 291/118 251/311 329/403
f 61/125 100/408 21/321
f 463/183 329/403 251/311
f 243/359 21/321 100/408
f 259/269 287/134 386/112
f 29/277 159/107 57/141
f 385/116 386/112 287/134
f 158/111 57/141 159/107
f 343/319 447/263 354/261
f 114/324 125/265 227/453
f 266/234 354/261 447/263
f 36/242 227/453 125/265
f 258/274 387/108 260/264
f 28/282 30/272 160/103
f 388/104 260/264 387/108
f 161/99 160/103 30/272
f 431/352 423/400 432/346
f 211/302 212/60 203/350
f 425/388 432/346 423/400
f 205/338 203/350 212/60
f 446/268 343/319 277/179
f 226/458 47/187 114/324
f 354/261 277/179 343/319
f 125/265 114/324 47/187
f 425/388 423/400 336/361
f 205/338 107/366 203/350
f 274/194 336/361 423/400
f 44/202 203/350 107/366
f 307/52 293/110 308/47
f 77/61 78/56 63/117
f 326/421 308/47 293/110
f 97/426 63/117 78/56
f 367/196 448/258 353/266
f 138/200 124/270 228/448
f 346/301 353/266 448/258
f 117/306 228/448 124/270
f 303/70 269/219 304/66
f 73/77 74/73 39/227
f 272/204 304/66 269/219
f 42/212 39/227 74/73
f 372/171 359/236 267/229
f 143/175 37/237 130/240
f 424/394 267/229 359/236
f 204/344 130/240 37/237
f 328/409 295/102 461/193
f 99/414 241/371 65/109
f 456/218 461/193 295/102
f 236/401 65/109 241/371
f 295/102 332/385 279/169
f 65/109 49/177 103/390
f 280/164 279/169 332/385
f 50/172 103/390 49/177
f 304/66 272/204 305/62
f 74/73 75/69 42/212
f 273/199 305/62 272/204
f 43/207 42/212 75/69
f 428/370 437/316 435/328
f 208/320 215/45 217/35
f 433/340 435/328 437/316
f 213/55 217/35 215/45
f 305/62 273/199 409/9
f 75/69 185/456 43/207
f 408/14 409/9 273/199
f 184/461 43/207 185/456
f 395/76 431/352 396/72
f 170/63 171/58 211/302
f 432/346 396/72 431/352
f 212/60 211/302 171/58
f 396/72 370/181 379/140
f 171/58 150/143 141/185
f 401/49 379/140 370/181
f 177/28 141/185 150/143
f 297/94 335/367 300/82
f 67/101 70/89 106/372
f 334/373 300/82 335/367
f 105/378 106/372 70/89
f 418/430 169/67 352/271
f 194/404 123/275 169/67
f 7/405 352/271 169/67
f 7/405 169/67 123/275
f 281/159 412/462 353/266
f 51/167 124/270 188/440
f 377/148 353/266 412/462
f 148/151 188/440 124/270
f 320/455 321/450 326/421
f 90/464 97/426 91/459
f 308/47 326/421 321/450
f 78/56 91/459 97/426
f 286/138 296/98 337/355
f 56/145 108/360 66/105
f 297/94 337/355 296/98
f 67/101 66/105 108/360
f 405/29 321/450 404/34
f 181/8 180/13 91/459
f 320/455 404/34 321/450
f 90/464 91/459 180/13
f 331/391 349/286 330/397
f 102/396 101/402 120/290
f 350/281 330/397 349/286
f 121/285 120/290 101/402
f 335/367 294/106 334/373
f 106/372 105/378 64/113
f 299/86 334/373 294/106
f 69/93 64/113 105/378
f 324/433 455/223 367/196
f 94/444 138/200 235/407
f 448/258 367/196 455/223
f 228/448 235/407 138/200
f 17/345 316/7 16/351
f 17/345 16/351 86/16
f 317/2 16/351 316/7
f 87/11 86/16 16/351
f 430/358 280/164 359/236
f 210/308 130/240 50/172
f 332/385 359/236 280/164
f 103/390 50/172 130/240
f 16/351 317/2 15/357
f 16/351 15/357 87/11
f 318/465 15/357 317/2
f 88/6 87/11 15/357
f 9/393 286/138 10/387
f 9/393 10/387 56/145
f 337/355 10/387 286/138
f 108/360 56/145 10/387
f 330/397 350/281 278/174
f 101/402 48/182 121/285
f 351/276 278/174 350/281
f 122/280 121/285 48/182
f 253/299 254/294 381/132
f 23/309 154/127 24/303
f 375/156 381/132 254/294
f 146/160 24/303 154/127
f 403/39 404/34 319/460
f 179/18 89/1 180/13
f 320/455 319/460 404/34
f 90/464 180/13 89/1
f 352/271 7/405 420/418
f 123/275 197/386 7/405
f 198/380 420/418 7/405
f 198/380 7/405 197/386
f 325/427 319/460 326/421
f 96/432 97/426 89/1
f 320/455 326/421 319/460
f 90/464 89/1 97/426
f 398/64 368/191 366/201
f 173/48 137/205 139/195
f 365/206 366/201 368/191
f 136/210 139/195 137/205
f 289/126 436/322 398/64
f 59/133 173/48 216/40
f 368/191 398/64 436/322
f 139/195 216/40 173/48
f 439/304 440/298 345/307
f 219/25 116/312 220/20
f 279/169 345/307 440/298
f 49/177 220/20 116/312
f 272/204 312/27 273/199
f 42/212 43/207 82/36
f 311/32 273/199 312/27
f 81/41 82/36 43/207
f 6/411 282/154 196/392
f 6/411 196/392 52/162
f 249/323 196/392 282/154
f 4/423 52/162 196/392
f 274/194 288/130 376/152
f 44/202 147/155 58/137
f 292/114 376/152 288/130
f 62/121 58/137 147/155
f 397/68 429/364 176/33
f 172/53 176/33 209/314
f 200/368 176/33 429/364
f 200/368 209/314 176/33
f 269/219 313/22 272/204
f 39/227 42/212 83/31
f 312/27 272/204 313/22
f 82/36 83/31 42/212
f 445/273 446/268 284/146
f 225/463 54/153 226/458
f 277/179 284/146 446/268
f 47/187 226/458 54/153
f 255/289 340/337 374/161
f 25/297 145/165 111/342
f 391/92 374/161 340/337
f 164/87 111/342 145/165
f 296/98 283/150 297/94
f 66/105 67/101 53/157
f 335/367 297/94 283/150
f 106/372 53/157 67/101
f 347/296 449/253 348/291
f 118/300 119/295 229/443
f 450/248 348/291 449/253
f 230/437 229/443 119/295
f 455/223 357/246 448/258
f 235/407 228/448 128/250
f 265/239 448/258 357/246
f 35/247 128/250 228/448
f 337/355 297/94 338/349
f 108/360 109/354 67/101
f 300/82 338/349 297/94
f 70/89 67/101 109/354
f 152/135 338/349 11/381
f 152/135 11/381 109/354
f 339/343 11/381 338/349
f 110/348 109/354 11/381
f 279/169 440/298 295/102
f 49/177 65/109 220/20
f 456/218 295/102 440/298
f 236/401 220/20 65/109
f 408/14 416/442 293/110
f 184/461 63/117 192/416
f 309/42 293/110 416/442
f 79/51 192/416 63/117
f 359/236 372/171 430/358
f 130/240 210/308 143/175
f 356/251 430/358 372/171
f 127/255 143/175 210/308
f 346/301 373/166 341/331
f 117/306 112/336 144/170
f 266/234 341/331 373/166
f 36/242 144/170 112/336
f 389/100 391/92 467/163
f 162/95 247/335 164/87
f 250/317 467/163 391/92
f 8/399 164/87 247/335
f 353/266 347/296 281/159
f 124/270 51/167 118/300
f 348/291 281/159 347/296
f 119/295 118/300 51/167
f 296/98 443/283 283/150
f 66/105 53/157 223/5
f 444/278 283/150 443/283
f 224/468 223/5 53/157
f 20/327 95/438 355/256
f 20/327 126/260 95/438
f 371/176 355/256 95/438
f 142/180 95/438 126/260
f 296/98 286/138 443/283
f 66/105 223/5 56/145
f 442/288 443/283 286/138
f 222/10 56/145 223/5
f 420/418 198/380 249/323
f 197/386 4/423 198/380
f 196/392 249/323 198/380
f 196/392 198/380 4/423
f 360/231 264/244 256/284
f 131/235 26/292 34/252
f 250/317 256/284 264/244
f 8/399 34/252 26/292
f 276/184 275/189 441/293
f 46/192 221/15 45/197
f 458/208 441/293 275/189
f 238/389 45/197 221/15
f 301/78 384/120 302/74
f 71/85 72/81 157/115
f 369/186 302/74 384/120
f 140/190 157/115 72/81
f 418/430 352/271 466/168
f 194/404 246/341 123/275
f 413/457 466/168 352/271
f 189/434 123/275 246/341
f 467/163 264/244 468/158
f 247/335 248/329 34/252
f 360/231 468/158 264/244
f 131/235 34/252 248/329
f 390/96 252/305 369/186
f 163/91 140/190 22/315
f 302/74 369/186 252/305
f 72/81 22/315 140/190
f 375/156 387/108 381/132
f 146/160 154/127 160/103
f 386/112 381/132 387/108
f 159/107 160/103 154/127
f 380/136 395/76 379/140
f 151/139 150/143 170/63
f 396/72 379/140 395/76
f 171/58 170/63 150/143
f 352/271 420/418 413/457
f 123/275 189/434 197/386
f 400/54 413/457 420/418
f 175/38 197/386 189/434
f 427/376 323/439 437/316
f 207/326 217/35 93/449
f 411/467 437/316 323/439
f 187/446 93/449 217/35
f 388/104 374/161 389/100
f 161/99 162/95 145/165
f 391/92 389/100 374/161
f 164/87 145/165 162/95
f 394/80 327/415 165/83
f 168/71 165/83 98/420
f 3/429 165/83 327/415
f 3/429 98/420 165/83
f 355/256 371/176 462/188
f 126/260 242/365 142/180
f 463/183 462/188 371/176
f 243/359 142/180 242/365
f 1/441 268/224 165/83
f 1/441 165/83 38/232
f 394/80 165/83 268/224
f 168/71 38/232 165/83
f 12/375 13/369 303/70
f 12/375 73/77 13/369
f 269/219 303/70 13/369
f 39/227 13/369 73/77
f 387/108 375/156 388/104
f 160/103 161/99 146/160
f 374/161 388/104 375/156
f 145/165 146/160 161/99
f 13/369 14/363 269/219
f 13/369 39/227 14/363
f 313/22 269/219 14/363
f 83/31 14/363 39/227
f 294/106 301/78 299/86
f 64/113 69/93 71/85
f 302/74 299/86 301/78
f 72/81 71/85 69/93
f 341/331 266/234 262/254
f 112/336 32/262 36/242
f 447/263 262/254 266/234
f 227/453 36/242 32/262
f 381/132 386/112 382/128
f 154/127 155/123 159/107
f 385/116 382/128 386/112
f 158/111 159/107 155/123
f 281/159 331/391 426/382
f 51/167 206/332 102/396
f 267/229 426/382 331/391
f 37/237 102/396 206/332
f 424/394 392/88 427/376
f 204/344 207/326 166/79
f 323/439 427/376 392/88
f 93/449 166/79 207/326
f 430/358 356/251 421/412
f 210/308 199/374 127/255
f 438/310 421/412 356/251
f 218/30 127/255 199/374
f 392/88 328/409 394/80
f 166/79 168/71 99/414
f 327/415 394/80 328/409
f 98/420 99/414 168/71
f 458/208 439/304 441/293
f 238/389 221/15 219/25
f 345/307 441/293 439/304
f 116/312 219/25 221/15
f 383/124 363/216 342/325
f 156/119 113/330 134/220
f 464/178 342/325 363/216
f 244/353 134/220 113/330
f 458/208 462/188 460/198
f 238/389 240/377 242/365
f 459/203 460/198 462/188
f 239/383 242/365 240/377
f 435/328 431/352 365/206
f 215/45 136/210 211/302
f 395/76 365/206 431/352
f 170/63 211/302 136/210
f 415/447 464/178 399/59
f 191/422 174/43 244/353
f 363/216 399/59 464/178
f 134/220 244/353 174/43
f 263/249 429/364 370/181
f 33/257 141/185 209/314
f 397/68 370/181 429/364
f 172/53 209/314 141/185
f 458/208 275/189 462/188
f 238/389 242/365 45/197
f 355/256 462/188 275/189
f 126/260 45/197 242/365
f 317/2 404/34 318/465
f 87/11 88/6 180/13
f 403/39 318/465 404/34
f 179/18 180/13 88/6
f 316/7 405/29 317/2
f 86/16 87/11 181/8
f 404/34 317/2 405/29
f 180/13 181/8 87/11
f 315/12 406/24 316/7
f 85/21 86/16 182/3
f 405/29 316/7 406/24
f 181/8 182/3 86/16
f 314/17 407/19 315/12
f 84/26 85/21 183/466
f 406/24 315/12 407/19
f 182/3 183/466 85/21
f 419/424 407/19 422/406
f 195/398 202/356 183/466
f 314/17 422/406 407/19
f 84/26 183/466 202/356
f 367/196 402/44 324/433
f 138/200 94/444 178/23
f 362/221 324/433 402/44
f 133/225 178/23 94/444
f 409/9 408/14 307/52
f 185/456 77/61 184/461
f 293/110 307/52 408/14
f 63/117 184/461 77/61
f 409/9 307/52 410/4
f 185/456 186/451 77/61
f 292/114 410/4 307/52
f 62/121 77/61 186/451
f 411/467 410/4 288/130
f 187/446 58/137 186/451
f 292/114 288/130 410/4
f 62/121 186/451 58/137
f 437/316 411/467 433/340
f 217/35 213/55 187/446
f 288/130 433/340 411/467
f 58/137 187/446 213/55
f 435/328 417/436 428/370
f 215/45 208/320 193/410
f 412/462 428/370 417/436
f 188/440 193/410 208/320
f 265/239 369/186 373/166
f 35/247 144/170 140/190
f 384/120 373/166 369/186
f 157/115 140/190 144/170
f 458/208 460/198 439/304
f 238/389 219/25 240/377
f 310/37 439/304 460/198
f 80/46 240/377 219/25
f 353/266 377/148 367/196
f 124/270 138/200 148/151
f 402/44 367/196 377/148
f 178/23 148/151 138/200
f 5/417 2/435 276/184
f 5/417 46/192 2/435
f 275/189 276/184 2/435
f 45/197 2/435 46/192
f 429/364 263/249 422/406
f 209/314 202/356 33/257
f 419/424 422/406 263/249
f 195/398 33/257 202/356
f 328/409 359/236 295/102
f 99/414 65/109 130/240
f 332/385 295/102 359/236
f 103/390 130/240 65/109
f 368/191 436/322 417/436
f 139/195 193/410 216/40
f 434/334 417/436 436/322
f 214/50 216/40 193/410
f 456/218 440/298 290/122
f 236/401 60/129 220/20
f 393/84 290/122 440/298
f 167/75 220/20 60/129
f 329/403 463/183 327/415
f 100/408 98/420 243/359
f 371/176 327/415 463/183
f 142/180 243/359 98/420
f 327/415 371/176 3/429
f 98/420 3/429 142/180
f 95/438 3/429 371/176
f 95/438 142/180 3/429
f 461/193 456/218 306/57
f 241/371 76/65 236/401
f 290/122 306/57 456/218
f 60/129 236/401 76/65
f 449/253 340/337 450/248
f 229/443 230/437 111/342
f 255/289 450/248 340/337
f 25/297 111/342 230/437
f 262/254 447/263 256/284
f 32/262 26/292 227/453
f 360/231 256/284 447/263
f 131/235 227/453 26/292
f 450/248 255/289 451/243
f 230/437 231/431 25/297
f 254/294 451/243 255/289
f 24/303 25/297 231/431
f 451/243 254/294 452/238
f 231/431 232/425 24/303
f 253/299 452/238 254/294
f 23/309 24/303 232/425
f 452/238 253/299 453/233
f 232/425 233/419 23/309
f 257/279 453/233 253/299
f 27/287 23/309 233/419
f 257/279 342/325 453/233
f 27/287 233/419 113/330
f 454/228 453/233 342/325
f 234/413 113/330 233/419
f 414/452 465/173 415/447
f 190/428 191/422 245/347
f 464/178 415/447 465/173
f 244/353 245/347 191/422
f 442/288 414/452 287/134
f 222/10 57/141 190/428
f 415/447 287/134 414/452
f 191/422 190/428 57/141
f 442/288 287/134 443/283
f 222/10 223/5 57/141
f 259/269 443/283 287/134
f 29/277 57/141 223/5
f 443/283 259/269 444/278
f 223/5 224/468 29/277
f 258/274 444/278 259/269
f 28/282 29/277 224/468
f 445/273 444/278 260/264
f 225/463 30/272 224/468
f 258/274 260/264 444/278
f 28/282 224/468 30/272
f 260/264 261/259 445/273
f 30/272 225/463 31/267
f 446/268 445/273 261/259
f 226/458 31/267 225/463
f 261/259 468/158 446/268
f 31/267 226/458 248/329
f 343/319 446/268 468/158
f 114/324 248/329 226/458
f 251/311 310/37 459/203
f 21/321 239/383 80/46
f 460/198 459/203 310/37
f 240/377 80/46 239/383
f 291/118 306/57 393/84
f 61/125 167/75 76/65
f 290/122 393/84 306/57
f 60/129 76/65 167/75
f 461/193 306/57 329/403
f 241/371 100/408 76/65
f 291/118 329/403 306/57
f 61/125 76/65 100/408
f 377/148 434/334 402/44
f 148/151 178/23 214/50
f 436/322 402/44 434/334
f 216/40 214/50 178/23
f 251/311 291/118 310/37
f 21/321 80/46 61/125
f 393/84 310/37 291/118
f 167/75 61/125 80/46
f 412/462 417/436 377/148
f 188/440 148/151 193/410
f 434/334 377/148 417/436
f 214/50 193/410 148/151
f 342/325 464/178 454/228
f 113/330 234/413 244/353
f 465/173 454/228 464/178
f 245/347 244/353 234/413
f 454/228 465/173 358/241
f 234/413 129/245 245/347
f 466/168 358/241 465/173
f 246/341 245/347 129/245
f 413/457 344/313 466/168
f 189/434 246/341 115/318
f 358/241 466/168 344/313
f 129/245 115/318 246/341
f 438/310 344/313 400/54
f 218/30 175/38 115/318
f 413/457 400/54 344/313
f 189/434 115/318 175/38
f 364/211 441/293 361/226
f 135/215 132/230 221/15
f 345/307 361/226 441/293
f 116/312 221/15 132/230
f 457/213 421/412 400/54
f 237/395 175/38 199/374
f 438/310 400/54 421/412
f 218/30 199/374 175/38
f 457/213 364/211 421/412
f 237/395 199/374 135/215
f 361/226 421/412 364/211
f 132/230 135/215 199/374
f 362/221 402/44 289/126
f 133/225 59/133 178/23
f 436/322 289/126 402/44
f 216/40 178/23 59/133
f 354/261 266/234 384/120
f 125/265 157/115 36/242
f 373/166 384/120 266/234
f 144/170 36/242 157/115
f 256/284 250/317 340/337
f 26/292 111/342 8/399
f 391/92 340/337 250/317
f 164/87 8/399 111/342
f 262/254 256/284 449/253
f 32/262 229/443 26/292
f 340/337 449/253 256/284
f 111/342 26/292 229/443
f 15/357 318/465 14/363
f 15/357 14/363 88/6
f 313/22 14/363 318/465
f 83/31 88/6 14/363
f 318/465 403/39 313/22
f 88/6 83/31 179/18
f 312/27 313/22 403/39
f 82/36 179/18 83/31
f 403/39 319/460 312/27
f 179/18 82/36 89/1
f 311/32 312/27 319/460
f 81/41 89/1 82/36
f 319/460 325/427 311/32
f 89/1 81/41 96/432
f 416/442 311/32 325/427
f 192/416 96/432 81/41
`;function U8(s){const r=[],g=new Float32Array(320),f=new Float32Array(132);for(let h=0;h<s.length;h+=320){if(h+640>s.length){r.push(0);continue}let y=0;for(let j=0;j<320;j++)y+=g[j]=(s[h+2*j]+s[h+2*j+1])/2;y/=320;let v=0;for(let j=0;j<320;j++)g[j]-=y,v+=g[j]**2;if(v/320<16e-6){r.push(0);continue}let b=0;for(let j=15;j<=130;j++){let E=0,d=0;for(let M=0;M<320-j;M++){const H=g[M],R=g[M+j];E+=H*R,d+=H*H+R*R}f[j]=2*E/d,j>16&&f[j-1]>f[j-2]&&f[j-1]>=f[j]&&(b=Math.max(b,f[j-1]))}let S=0;if(b>.68)for(let j=16;j<=129;j++){const E=f[j-1],d=f[j],M=f[j+1];if(d>=b*.92&&d>E&&d>=M){S=8e3/(j+.5*(E-M)/(E-2*d+M));break}}r.push(Math.round(S))}return r}const fr=s=>s.length?s.reduce((r,g)=>r+g,0)/s.length:0,pn=(s,r)=>[...s].sort((g,f)=>g-f)[Math.floor((s.length-1)*r)]||0,be=(s,r=0,g=1)=>Math.min(g,Math.max(r,s)),ie=(s,r=1)=>{const g=Math.round(Math.max(0,s)*10**r)/10**r;return String(Math.floor(g/60)).padStart(2,"0")+":"+(g%60).toFixed(r).padStart(r?3+r:2,"0")},H8=s=>Math.round((s.end-s.t)*1e3)+" ms";function q8(s){const r=[];for(let g=0;g<s.length;g+=160){let f=0;for(let h=g;h<Math.min(g+160,s.length);h++)f+=s[h]**2;r.push(Math.sqrt(f/160))}return r}function k8(s){const r=pn(s,.95);if(r<.002)return[];const g=Math.max(.001,Math.min(r*.22,Math.max(r*.065,pn(s,.1)*2))),f=[];let h=-1;for(let y=1;y<s.length-1;y++)s[y]<g||s[y-1]<g||s[y+1]<g||(h>=0&&y-h>=35&&f.push({kind:"Quiet gap",t:(h+2)/100,end:(y-1)/100,detail:"Low audio energy between louder sounds. Listen for a breath, a deliberate pause or a break in a phrase."}),h=y);return f}function or(s){const r=[],g=f=>f.text.toLowerCase().replace(/[^a-z']/g,"");for(let f=0;f<s.length;f++){const h=s[f],y=g(h);if(y){/^(uh+|um+|erm+|hmm+)$/.test(y)&&r.push({kind:"Possible filler",t:h.t,end:h.end,detail:"Transcript contains “"+h.text+"”. Check against the audio."});for(let v=Math.min(4,f,s.length-f);v>0&&!(h.t-s[f-1].end>1.8);v--)if(s.slice(f,f+v).every((b,S)=>g(b)===g(s[f-v+S]))){r.push({kind:"Possible restart",t:s[f-v].t,end:s[f+v-1].end,detail:"Repeated wording “"+s.slice(f,f+v).map(b=>b.text).join(" ")+"”. Could be emphasis, a restart or a transcript error."}),f+=v-1;break}}}return r}const Xc=(s,r,g)=>Math.hypot((s[0]-r[0])*g,s[1]-r[1]);function B8(s,r,g){const f=s.face;if(f){const h=(y,v)=>Xc(f[y],f[v],g);h(33,133)>.002&&h(362,263)>.002&&(s.eye=(h(159,145)/h(33,133)+h(386,374)/h(362,263))/2),h(61,291)>.002&&(s.lip=h(13,14)/h(61,291))}if(r&&s.t-r.t<.15&&s.t>r.t){const h=s.t-r.t;if(f&&r.face&&(s.motion=Xc(f[1],r.face[1],g)/h),s.body&&r.body){const y=[15,16].filter(v=>s.body[v]&&r.body[v]).map(v=>Xc(s.body[v],r.body[v],g)/h);y.length&&(s.speed=fr(y),r.speed!=null&&(s.acceleration=(s.speed-r.speed)/h),s.acceleration!=null&&r.acceleration!=null&&(s.jerk=(s.acceleration-r.acceleration)/h))}}}function Y8(s,r){const g=[],f=s.flatMap(j=>j.eye==null?[]:[j.eye]),h=pn(f,.8);let y,v,b=0,S=-1;for(let j=0;j<s.length;j++){const E=s[j],d=E.t;if(j&&d-s[j-1].t>.15&&(y=void 0,v=void 0),E.eye==null?y=void 0:E.eye<h*.56?y??=d:y!=null&&(d-y>=.045&&d-y<=.55&&g.push({t:y,end:d,kind:"Blink candidate",detail:"Eye opening fell below 56% of this session’s reference opening and recovered. Head angle can affect the estimate."}),y=void 0),E.lip==null?v=void 0:E.lip>.12&&r.length&&d<r.length/100&&r[Math.floor(d*100)]<.004?(v==null&&(v=d,b=0),b=Math.max(b,E.lip)):v!=null&&(d-v>=.16&&b>.2&&g.push({t:v,end:d,kind:"Quiet mouth opening",detail:"Lips separated while audio was quiet. Review for preparatory movement or a breath."}),v=void 0),!E.body||d-S<.45)continue;let M=j,H=j;for(;M>0&&d-s[M].t<.14;)M--;for(;H+1<s.length&&s[H].t-d<.14;)H++;if(!(d-s[M].t<.12||s[H].t-d<.12||s[H].t-s[M].t>.5))for(const R of[15,16]){const B=s[M].body?.[R],L=E.body[R],tt=s[H].body?.[R];if(!B||!L||!tt||s.slice(M,H+1).some(it=>!it.body?.[R]))continue;const V=it=>!it.frozen&&(!it.wristMotion||it.wristMotion[R-15]);if(!s.slice(M+1,j+1).some(V)||!s.slice(j+1,H+1).some(V))continue;const ut=L[0]-B[0],ot=tt[0]-L[0];if(ut*ot<0&&Math.min(Math.abs(ut),Math.abs(ot))>.035){g.push({t:s[M].t,end:s[H].t,kind:"Wrist reversal",detail:"The tracked "+(R===15?"left":"right")+" wrist changed horizontal direction. This may be part of an intentional gesture."}),S=d;break}}}return g}function n2(s){const r=s.events.filter(j=>!j.dismiss),g=r.filter(j=>j.kind==="Quiet gap"),f=r.filter(j=>j.kind==="Possible restart"),h=s.frames.filter(j=>j.eye!=null).length/Math.max(1,s.frames.length),y=s.duration/60,v=s.frames.filter(j=>j.frozen).length<=s.frames.length*.5,b=s.pitch.filter(j=>j>0);return{"Quiet time (%)":pn(s.levels,.95)>=.002?Math.round(g.reduce((j,E)=>j+E.end-E.t,0)/s.duration*100):null,"Median gap (ms)":g.length?Math.round(Pi(g.map(j=>j.end-j.t))*1e3):null,"Words / min":s.words.length?Math.round(s.words.length/y):null,"Restarts / 100 words":s.words.length?Math.round(f.length/s.words.length*1e3)/10:null,"Blinks / min":v&&h>=.7?Math.round(r.filter(j=>j.kind==="Blink candidate").length/(y*h)):null,"Face coverage (%)":Math.round(h*100),"Median pitch (Hz)":b.length>=25?Math.round(Pi(b)):null,"Wrist turns / min":v&&s.frames.filter(j=>j.speed!=null).length>=s.frames.length*.7?Math.round(r.filter(j=>j.kind==="Wrist reversal").length/y):null}}function l2(s){return s.sort((r,g)=>r.t-g.t)}function b7(s){if(s?.face){s.mesh=new Float32Array(s.face.length*2);for(let r=0;r<s.face.length;r++)s.mesh[2*r]=s.face[r][0],s.mesh[2*r+1]=s.face[r][1];s.nose=s.face[1],delete s.face}}function L8(s){if(s.face)return s.face;const r=s.mesh;if(r)return Array.from({length:r.length/2},(g,f)=>[r[f*2],r[f*2+1]])}function Z4(s,r){let g=0,f=s.length;for(;g<f;){const h=g+f>>1;s[h].t<=r+1e-5?g=h+1:f=h}return Math.max(0,g-1)}function G8(s){const r=pn(s,.95);if(r<.002)return[];const g=Math.max(.001,r*.09,pn(s,.15)*2);let f=-1,h=-1;const y=[];for(let v=0;v<s.length;v++)if(s[v]>=g)h<0&&(h=v),f=v;else if(h>=0&&v-f>15){const b=f+1-h;b>=6&&b<=27&&h>=15&&v+75<s.length&&s.slice(v,v+75).filter(S=>S>=g).length>=12&&y.push({t:h/100,end:(f+1)/100,kind:"Short sound",detail:"A short isolated sound preceded a longer stretch of audio. Replay for a cut-off word, filler, breath or background noise."}),h=-1}return y}function Pi(s){if(!s.length)return 0;const r=[...s].sort((g,f)=>g-f);return(r[Math.floor(s.length/2)]+r[Math.floor((s.length-1)/2)])/2}function S7(s){const r=[];for(const g of[15,16]){let f=-1,h=!1,y,v=0;for(let b=0;b<s.length;b++){const S=s[b].t,j=s[b].body?.[g];if(!j||!y||S-v>.12)f=-1,h=!1;else{const E=Math.hypot(j[0]-y[0],j[1]-y[1])/(S-v);E>.38&&!s[b].frozen&&(!s[b].wristMotion||s[b].wristMotion[g-15])?(f>=0&&S-s[f].t>=.2&&S-s[f].t<1.6&&r.push({kind:"Wrist pause",t:s[f].t,end:S,detail:"The "+(g===15?"left":"right")+" wrist slowed between two faster movements. Check whether the gesture stopped or changed direction."}),f=-1,h=!0):E<.12&&h?f<0&&(f=b):f>=0&&E>.2&&(f=-1,h=!1)}v=S,y=j}}return r}const rr=R8.split(`
`),Q8=rr.filter(s=>s.startsWith("v ")).map(s=>s.split(" ").slice(1).map(Number)),dr=rr.filter(s=>s.startsWith("f ")).map(s=>s.split(" ").slice(1).map(r=>Number(r.split("/")[0])-1)),{sin:Rn,cos:ol,abs:V8,exp:Fc}=Math;function vr(s,r,g,f,h){return Q8.map(([y,v,b])=>{const S=Fc(-((V8(y)-3.2)**2/2.5+(v-2.63)**2/.62)),j=be((-v-3.8)*1.65)*Fc(-y*y/20);v-=(v-2.63)*h*S*1.25+j*f,b-=j*f*.32;const E=y*ol(s)+(b-2)*Rn(s),d=(b-2)*ol(s)-y*Rn(s),M=v*ol(r)-d*Rn(r);return[E*ol(g)-M*Rn(g),M*ol(g)+E*Rn(g),d*ol(r)+v*Rn(r)]})}const hr=[[33,160,158,133,153,144,33],[263,387,385,362,380,373,263]],mr=[[61,37,0,267,291,314,17,84,61],[78,82,13,312,308,317,14,87,78]],yr=[[70,63,105,66,107],[336,296,334,293,300]],X8=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,10],Z8=[[11,12,24,23,11],[11,13,15,17,19,15,21],[12,14,16,18,20,16,22],[23,25,27,29,31,27],[24,26,28,30,32,28]],xu=(s,r,g,f=1,h=1)=>{s.beginPath();for(const y of g){let v=!1;for(const b of y){const S=r[b];if(!S){v=!1;continue}const j=S[0]*f,E=S[1]*h;v?s.lineTo(j,E):s.moveTo(j,E),v=!0}}s.stroke()};function K8({frames:s,index:r,show:g,synthetic:f}){const h=q.useRef(null);return q.useEffect(()=>{const y=h.current,v=()=>{const S=y.getContext("2d"),j=y.width=y.clientWidth*2,E=y.height=y.clientHeight*2,d=s[r];if(!d)return;S.lineWidth=1.8;const M=L8(d);if(M&&(g.face||f)&&(S.strokeStyle=f?"#998cff72":"#b3b1ff40",g.face&&xu(S,M,dr,j,E),S.strokeStyle=f?"#c6bdff":"#c9fffa",S.lineWidth=2.4,xu(S,M,[...hr,...mr,...yr,X8,[6,197,5,1,2]],j,E),S.fillStyle="#e9e3ff",g.face))for(const[H,R]of M)S.fillRect(H*j-1.5,R*E-1.5,3,3);if(d.body&&g.body&&(S.strokeStyle="#65f5d2",S.lineWidth=3,xu(S,d.body,Z8,j,E),S.fillStyle="#b2ffed",d.body.forEach(([H,R],B)=>{B>10&&(S.beginPath(),S.arc(H*j,R*E,5,0,Math.PI*2),S.fill())})),g.trails){S.lineWidth=3;for(let H=r;H>0&&d.t-s[H].t<.65;H--){const R=s[H],B=s[H-1];if(!(R.t-B.t>.12))for(const[L,tt]of[[R.nose||R.face?.[1],B.nose||B.face?.[1]],[R.body?.[15],B.body?.[15]],[R.body?.[16],B.body?.[16]]])L&&tt&&(S.strokeStyle="rgba(255,197,113,"+(1-(d.t-R.t)/.65)+")",xu(S,[L,tt],[[0,1]],j,E))}}};v();const b=new ResizeObserver(v);return b.observe(y),()=>b.disconnect()},[r,s,g,f]),i.jsx("canvas",{ref:h,"aria-hidden":"true",className:"tracking"})}function J8(){const s=q.useRef(null);return q.useEffect(()=>{const r=s.current.getContext("2d");r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,600,430);let g=8324;const f=()=>(g=g*16807%2147483647,g/2147483647),h=vr(-.65,-.02,.065,-.27,0),y=h.map(([b,S])=>[278+b*21.8,203-S*21.8]),v=dr.map(b=>{const[S,j,E]=b.map(it=>h[it]),[d,M,H]=j.map((it,st)=>it-S[st]),[R,B,L]=E.map((it,st)=>it-S[st]),tt=M*L-H*B,V=H*R-d*L,ut=d*B-M*R,ot=Math.hypot(tt,V,ut);return{ids:b,z:(S[2]+j[2]+E[2])/3,nz:ut/ot,light:be((-.77*tt+.52*V+.24*ut)/ot),area:ot*210}}).sort((b,S)=>b.z-S.z);for(let b=0;b<1800;b++){const S=30+f()**.6*275,j=f()*6.283,E=300+S*ol(j),d=211+.77*S*Rn(j);r.fillStyle="rgba(164,146,255,"+f()*.34+")";const M=f()*1.55;r.fillRect(E,d,M,M)}for(const{ids:b,light:S,nz:j,area:E,z:d}of v){const[M,H,R]=b.map(tt=>y[tt]),B=(S*.73+.27)*be(.68+d*.055,.12,1)*(j<0?.24:1),L=be((M[0]-150)/230);r.beginPath(),r.moveTo(...M),r.lineTo(...H),r.lineTo(...R),r.closePath(),r.fillStyle="rgba(91,58,200,"+B*.23+")",r.fill(),r.strokeStyle="rgba(164,140,255,"+(B*.38+.024)+")",r.lineWidth=.62,r.stroke();for(let tt=0;tt<E*.24;tt++){const V=f(),ut=f(),ot=V+ut>1?1-V:V,it=V+ut>1?1-ut:ut,st=M[0]+ot*(H[0]-M[0])+it*(R[0]-M[0]),F=M[1]+ot*(H[1]-M[1])+it*(R[1]-M[1]),P=.45+f()*.82;r.fillStyle="rgba("+Math.floor(102+L*90+S*54)+","+Math.floor(139-L*40+S*75)+",255,"+B*(.3+f())+")",r.fillRect(st,F,P,P),f()<L*.14&&(r.globalAlpha=.4,r.fillRect(st+f()**2*100,F+(f()-.5)*50,P*1.3,P),r.globalAlpha=1)}}r.globalCompositeOperation="lighter",r.lineWidth=.85,r.strokeStyle="#887dff99",xu(r,y,[...hr,...mr,...yr]);for(const[b,[S,j]]of y.entries()){const E=be((h[b][2]+3)*.18,.1,1);r.fillStyle="rgba(189,170,255,"+E+")",r.beginPath(),r.arc(S,j,f()*1.15+.45,0,Math.PI*2),r.fill()}for(const b of[10,284,152,1,61,263,386,291,70,234,400,200,330,67,107,145,118,172,50,127,374,168]){const[S,j]=y[b],E=8+f()*10,d=r.createRadialGradient(S,j,0,S,j,E);d.addColorStop(0,"#bcb2ff"),d.addColorStop(.19,"#6445ff70"),d.addColorStop(1,"#684aff00"),r.fillStyle=d,r.fillRect(S-E,j-E,E*2,E*2),r.fillStyle="#e8e4ff",r.beginPath(),r.arc(S,j,2.2,0,6.29),r.fill()}r.globalCompositeOperation="source-over";for(const[b,S,j,E]of[[386,463,114,"EYE  /  386"],[291,438,318,"LIP  /  291"],[1,30,209,"NOSE  /  01"]]){const[d,M]=y[b],H=S>300?1:-1;r.lineWidth=.9,r.strokeStyle="#b4a4ffa1",r.beginPath(),r.arc(d,M,6.8,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(d+H*7,M);const R=S+(H<0?80:0);r.lineTo(R-H*(16+Math.abs(M-j)),M),r.lineTo(R-H*16,j),r.lineTo(R,j),r.stroke(),r.fillStyle="#b8adf7",r.font='11px "IBM Plex Mono",monospace',r.fillText(E,S+(H>0?6:0),j+3.8)}},[]),i.jsx("canvas",{ref:s,width:1200,height:860,"aria-hidden":"true",className:"face-art"})}const W8=[[.35,2.38,"I usually start my day with a walk."],[2.73,4.83,"I take the, the path by the river."],[5.925,8.82,"On weekends I, I like to get there early."],[9.225,11.12,"Sometimes I stop at the bridge."],[11.83,13.67,"Then I turn around and walk home."]];async function F8(){const s=await(await fetch("./example.wav")).arrayBuffer(),r=await new OfflineAudioContext(1,1,16e3).decodeAudioData(s),g=r.duration,f=r.getChannelData(0),h=q8(f),y=[],v=W8.flatMap(([b,S,j])=>{const E=j.split(" "),d=(S-b)/E.length;return E.map((M,H)=>({text:M,t:b+d*H,end:b+d*(H+1)}))});for(let b=0;b<g*30;b++){const S=b/30,j=Math.floor(S*100),E=be(fr(h.slice(j,j+6))*12),d=[1.16,3.8,5.3,6.65,9.3,12.2].reduce((R,B)=>R+Fc(-(((S-B)/.079)**2)),0),M=vr(.27*Rn(S*1.6)-.18,.08*ol(S*3)+.06*E,.05*Rn(S),E*1.32-.44,d).map(([R,B])=>[.5+R*.027,.47-B*.048]),H={t:S,face:M};B8(H,y.at(-1),16/9),y.push(H)}return{duration:g,levels:h,words:v,frames:y,audio:f,pitch:U8(f),events:l2([...G8(h),...Y8(y,h),...or(v),...k8(h)]),warnings:[]}}const $8=[{icon:Io,label:"Upload video",text:"Drop a file or browse your device.",kind:"Upload"},{icon:tr,label:"Record yourself",text:"Capture a short webcam recording.",kind:"Recording"},{icon:u8,label:"Guided interview",text:"Follow a set of speaking prompts.",kind:"Interview"}];function I8({start:s,upload:r,busy:g,method:f}){const[h,y]=q.useState(!1);return i.jsxs("div",{className:"landing",onDragOver:v=>{v.preventDefault(),y(!0)},onDragLeave:v=>{v.currentTarget.contains(v.relatedTarget)||y(!1)},onDrop:v=>{v.preventDefault(),y(!1),v.dataTransfer.files.length&&r(v.dataTransfer.files[0])},children:[i.jsxs("section",{className:"hero",children:[i.jsxs("div",{className:"intro",children:[i.jsxs("div",{className:"eyebrow",children:[i.jsx(e1,{size:18})," Behavioral analysis"]}),i.jsxs("h1",{children:["See yourself",i.jsx("br",{}),i.jsx("span",{children:"frame by frame."})]}),i.jsx("p",{children:"Explore the pauses, false starts, and small movements that slip by at normal speed."}),i.jsxs("button",{className:"primary",onClick:()=>s("Sample"),disabled:g,children:[i.jsx(Na,{fill:"currentColor",size:16}),g?"Loading sample…":"Explore sample session"]})]}),i.jsxs("div",{className:"visual",children:[i.jsx("div",{className:"grid-lines"}),i.jsx("div",{className:"reticle"}),i.jsx(J8,{})]})]}),i.jsxs("section",{className:"choices",children:[i.jsxs("div",{className:"flex spread",children:[i.jsx("h2",{children:"Start a session"}),i.jsxs("span",{className:"privacy",children:[i.jsx(a8,{})," Recordings stay on this device"]})]}),i.jsx("div",{className:"cards",children:$8.map(({kind:v,label:b,text:S,icon:j})=>i.jsxs("button",{disabled:g,className:"card "+v+(h&&v==="Upload"?" dragging":""),onClick:()=>s(v),children:[i.jsxs("span",{className:"flex spread",children:[i.jsx("i",{children:i.jsx(j,{size:23})}),i.jsx(Ii,{className:"arrow",size:20})]}),i.jsx("strong",{children:h&&v==="Upload"?"Drop your video here":b}),i.jsx("span",{className:"description",children:S})]},v))})]}),i.jsxs("div",{className:"home-note",children:["New to the lab?"," ",i.jsxs("button",{className:"link",onClick:f,children:["Learn how it works ",i.jsx($i,{size:15})]})]})]})}function P8(s){const{kind:r,close:g,submit:f}=s,[h,y]=q.useState(s.prefs),[v,b]=q.useState(s.file),[S,j]=q.useState(!1),[E,d]=q.useState(""),[M,H]=q.useState(!1),[R,B]=q.useState("Everyday speech"),[L,tt]=q.useState("setup"),[V,ut]=q.useState(0),[ot,it]=q.useState(0),[st,F]=q.useState([]),P=q.useRef(null),G=q.useRef(null),bt=q.useRef(null),gt=q.useRef(!1),Tt=q.useRef(0),at=q.useRef(0),et=q.useRef(null),rt=q.useRef([]),k=r==="Interview",K=r==="Upload",[J,St]=q.useState(0),vt=q.useRef({last:0,count:0}),[Wt,Zt]=q.useState(!1),Ft=G4[R],x=st.at(-1),U=ju[x?.key||Ft[0]],Q=()=>{clearInterval(at.current),G.current?.state==="recording"&&G.current.stop(),P.current?.getTracks().forEach(ht=>ht.stop()),P.current=null,et.current&&(et.current.close(),et.current=null)};q.useEffect(()=>()=>{gt.current=!0,Q()},[]),q.useEffect(()=>{L==="ready"&&bt.current&&(bt.current.srcObject=P.current)},[L]);function $(){if(L==="recording"&&!Wt){Zt(!0);return}gt.current=!0,Q(),g()}async function dt(){if(d(""),K&&v){if(v.size>512*1024*1024)return d("Choose a video under 512 MB.");f({file:v,kind:r,prefs:h,chapters:[]});return}if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return d("Recording needs a secure browser with camera support. Try Chrome on localhost or HTTPS.");H(!0);try{const ht=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:60}},audio:{echoCancellation:!0,noiseSuppression:!0}});if(gt.current){ht.getTracks().forEach(ce=>ce.stop());return}P.current=ht;const Vt=et.current=new AudioContext;await Vt.resume();const ae=Vt.createMediaStreamSource(ht),Rt=Vt.createAnalyser();Rt.fftSize=2048,ae.connect(Rt);const _t=new Float32Array(Rt.fftSize);at.current=window.setInterval(()=>{Rt.getFloatTimeDomainData(_t);const ce=Math.sqrt(_t.reduce((Ne,Pt)=>Ne+Pt*Pt,0)/_t.length);if(it(be(ce*9)),G.current?.state==="recording"){const Ne=(performance.now()-Tt.current)/1e3;if(ut(Ne),ce>.02){const Pt=vt.current;Pt.last&&Ne-Pt.last>.8&&(Pt.count++,St(Pt.count)),Pt.last=Ne}Ne>=179.5&&Z()}},65),tt("ready")}catch(ht){Q(),d(ht instanceof DOMException&&ht.name==="NotAllowedError"?"Camera or microphone access was denied. Allow access in browser settings, or use Upload video.":"Camera or microphone unavailable. Check that both devices are connected and free, then try again.")}finally{H(!1)}}function zt(){try{const ht=["video/webm;codecs=vp8,opus","video/webm","video/mp4"].find(Rt=>MediaRecorder.isTypeSupported(Rt)),Vt=G.current=new MediaRecorder(P.current,{mimeType:ht||"",videoBitsPerSecond:35e5}),ae=[];Vt.ondataavailable=Rt=>{Rt.data.size&&ae.push(Rt.data)},Vt.onerror=()=>{Vt.onstop=null,Q(),tt("setup"),d("Recording failed. Check your camera and microphone, then retry.")},Vt.onstop=()=>{if(!gt.current){if(Q(),!ae.length){tt("setup"),d("No video was captured. Record for a few seconds before finishing.");return}f({kind:r,file:new Blob(ae,{type:Vt.mimeType}),prefs:h,protocol:k?R:void 0,chapters:rt.current})}},rt.current=k?[{key:Ft[0],t:0}]:[],F(rt.current),Tt.current=performance.now(),Vt.start(1e3),tt("recording")}catch{Q(),tt("setup"),d("Your browser could not start recording. Try desktop Chrome.")}}function Mt(ht){rt.current=[...st,{key:ht,t:(performance.now()-Tt.current)/1e3}],F(rt.current),vt.current={last:0,count:0},St(0)}function Z(){G.current?.state==="recording"&&(tt("finishing"),G.current.stop())}const lt=K?"Upload video":k?"Guided interview":"Record yourself",It=V-(x?.t||0);return i.jsxs(un,{title:lt,wide:L!=="setup",close:$,children:[E&&i.jsxs("div",{className:"notice error",role:"alert",children:[i.jsx(so,{}),E]}),L==="setup"?i.jsxs(i.Fragment,{children:[K?i.jsxs("label",{className:"file-drop",onDragOver:ht=>ht.preventDefault(),onDrop:ht=>{ht.preventDefault();const Vt=ht.dataTransfer.files[0];Vt&&b(Vt)},children:[i.jsx("input",{"aria-label":"Choose video file",type:"file",accept:"video/*,.mov,.webm,.mp4",onChange:ht=>{d(""),b(ht.target.files?.[0])}}),v?i.jsx(Id,{}):i.jsx(Io,{}),i.jsx("strong",{children:v?v.name:"Choose a video or drop it here"}),i.jsx("small",{children:v?"Choose another file":"MP4, WebM, or MOV · Up to 3 minutes · 512 MB"})]}):i.jsx("p",{children:"Record up to three minutes in a quiet space. Face the light and keep your hands in view. You’ll see a preview before you start."}),k&&i.jsxs("div",{className:"stack",children:[i.jsxs("label",{className:"field",children:["Interview type",i.jsx("select",{value:R,onChange:ht=>B(ht.target.value),children:Object.keys(G4).map(ht=>i.jsx("option",{children:ht},ht))})]}),i.jsx("ol",{className:"prompts",children:Ft.map(ht=>i.jsx("li",{children:ju[ht].title},ht))}),i.jsx("small",{children:"Move through the prompts at your own pace. A final optional question adapts to audio pauses. Finish at any time."})]}),i.jsxs("details",{children:[i.jsx("summary",{children:"Session context · optional"}),i.jsx(cr,{context:h.context,update:ht=>y({...h,context:ht})})]}),i.jsxs("details",{children:[i.jsx("summary",{children:"Tracking and transcription"}),i.jsxs("div",{className:"stack",children:[i.jsxs("label",{className:"check",children:[i.jsx("input",{type:"checkbox",checked:h.pose,onChange:ht=>y({...h,pose:ht.target.checked})}),"Track upper body and wrists"]}),i.jsxs("label",{className:"check",children:[i.jsx("input",{type:"checkbox",checked:h.transcribe,onChange:ht=>y({...h,transcribe:ht.target.checked})}),i.jsxs("span",{children:["Transcribe in English",i.jsx("small",{children:"Find repeated words with on-device Whisper. First load is about 64 MB."})]})]})]})]}),i.jsxs("label",{className:"check consent",children:[i.jsx("input",{type:"checkbox",checked:S,onChange:ht=>j(ht.target.checked)}),i.jsxs("span",{children:["This is me or one person who agreed to this analysis.",i.jsx("small",{children:"Recording stays on this device. Use for self-reflection only."})]})]}),i.jsx("button",{className:"primary",disabled:!S||K&&!v||M,onClick:dt,children:K?i.jsxs(i.Fragment,{children:[i.jsx($i,{}),"Analyze video"]}):i.jsxs(i.Fragment,{children:[i.jsx(tr,{}),M?"Waiting for permission…":"Preview camera"]})})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"capture-video",children:[i.jsx("video",{ref:bt,muted:!0,autoPlay:!0,playsInline:!0}),i.jsxs("div",{className:"meter",children:[i.jsx(i8,{size:15}),i.jsx("i",{children:i.jsx("b",{style:{width:ot*100+"%"}})})]}),i.jsx("span",{className:"timer",children:L==="ready"?i.jsxs(i.Fragment,{children:[i.jsx(Vd,{size:16})," Preview"]}):i.jsxs(i.Fragment,{children:[i.jsx("i",{className:"dot"}),ie(V,0)," / 03:00"]})})]}),k&&i.jsxs("div",{className:"prompt",children:[i.jsxs("div",{className:"eyebrow",children:[st.length>Ft.length?"Follow-up":String(Math.max(1,st.length))+" / "+Ft.length," ","· ",U.title," ",L==="recording"&&" · "+ie(It,0)]}),i.jsx("p",{children:U.text}),i.jsx("small",{children:U.tip}),x?.key==="fluency"&&It>=30&&i.jsx("b",{children:"30 seconds reached. Move on when ready."})]}),L==="ready"?i.jsxs("button",{className:"primary",onClick:zt,children:[i.jsx("i",{className:"record-light"}),"Start recording"]}):Wt?i.jsxs(i.Fragment,{children:[i.jsx("p",{children:"Discard this recording? The camera is still running."}),i.jsxs("div",{className:"row",children:[i.jsx("button",{onClick:()=>Zt(!1),children:"Keep recording"}),i.jsx("button",{className:"danger",onClick:$,children:"Discard"})]})]}):i.jsxs("div",{className:"row spread",children:[i.jsxs("button",{className:k?"":"primary",onClick:Z,disabled:L==="finishing"||V<1,children:[i.jsx(x8,{size:14,fill:"currentColor"}),"Finish & analyze"]}),k&&st.length<=Ft.length&&i.jsxs("button",{className:"primary",disabled:It<1||L==="finishing",onClick:()=>Mt(Ft[st.length]||(J>=2?"paced":R==="Movement and timing"?"story":"perspective")),children:[st.length<Ft.length?"Next prompt":"Optional follow-up",i.jsx(Jd,{})]})]})]})]})}const Un={audio:"#75dfcb",face:"#b09afc",wrist:"#8abaff",speech:"#f9c388",note:"#ff9db3"};function a2(s){return s.includes("Wrist")?Un.wrist:s.startsWith("Blink")||s.includes("mouth")?Un.face:["Quiet gap","Short sound"].includes(s)?Un.audio:s==="My note"?Un.note:Un.speech}function Fi(s,r){return s.map(g=>g[r]??NaN)}function t7({track:s,start:r,end:g}){const f=q.useRef(null),h=q.useMemo(()=>pn(s.values.filter(Number.isFinite),.98)||1,[s]);return q.useEffect(()=>{const y=f.current,v=y.getContext("2d"),{values:b,x:S,wave:j,color:E}=s,d=()=>{const H=y.width=Math.ceil(y.clientWidth*2),R=y.height=64;v.strokeStyle=E,v.lineWidth=2.4,v.lineJoin="round";let B=!1,L=-1;v.beginPath();for(let tt=0;tt<b.length;tt++){const V=S(tt);if(V<r)continue;if(V>g)break;if((!Number.isFinite(b[tt])||V-L>.14)&&(B=!1,!Number.isFinite(b[tt])))continue;const ut=H*(V-r)/(g-r),ot=be(b[tt]/h)*.87+.035;j?(v.lineWidth=Math.max(1.6,H/(g-r)/100*.7),v.moveTo(ut,R*(1-ot)/2),v.lineTo(ut,R*(1+ot)/2)):(B?v.lineTo(ut,R*(1-ot)):v.moveTo(ut,R*(1-ot)),B=!0),L=V}v.stroke()},M=new ResizeObserver(d);return M.observe(y),d(),()=>M.disconnect()},[s,r,g,h]),i.jsx("canvas",{className:"trace",ref:f})}function e7({result:s,time:r,seek:g,chapters:f,select:h}){const{frames:y,levels:v,pitch:b,events:S,duration:j}=s,[E,d]=q.useState(1),[M,H]=q.useState(!1),R=q.useMemo(()=>{const G=gt=>y[gt].t;return[{name:"Audio",icon:Ic,color:Un.audio,values:v,x:gt=>gt/100,wave:!0},{name:"Eyes",icon:Fd,color:Un.face,values:Fi(y,"eye"),x:G},{name:"Mouth",icon:e1,color:"#da9df6",values:Fi(y,"lip"),x:G},{name:"Wrists",icon:e8,color:Un.wrist,values:Fi(y,"speed"),x:G},{name:"Head",icon:c8,color:"#85c8f9",values:Fi(y,"motion"),x:G},{name:"Pitch",icon:Zd,color:Un.speech,values:b.map(gt=>gt||NaN),x:gt=>gt/50}].filter(gt=>gt.values.some(Number.isFinite))},[y,v,b]),B=j/E,[L,tt]=q.useState(0),V=E===1?0:be(L,0,j-B),ut=V+B;q.useEffect(()=>{(r<V-.001||r>ut+.001)&&tt(be(r-B*.4,0,j-B))},[r,V,ut,B,j]);function ot(G){tt(Math.max(0,r-j/G/2)),d(G)}const it=G=>100*(G-V)/B+"%",st=S.filter(G=>!G.dismiss&&G.end>=V&&G.t<=ut),F=[0,.25,.5,.75,1],P=M?R:R.slice(0,4);return i.jsxs("section",{className:"timeline pane",children:[i.jsxs("div",{className:"row spread",children:[i.jsx("h3",{children:"Behavioral timeline"}),i.jsxs("div",{className:"flex",children:[R.length>4&&i.jsx("button",{className:"link",onClick:()=>H(!M),children:M?"Fewer tracks":"All tracks"}),i.jsx("button",{"aria-label":"Zoom out",className:"icon",disabled:E<=1,onClick:()=>ot(E/2),children:i.jsx(A8,{})}),i.jsxs("span",{className:"mono",children:[E,"×"]}),i.jsx("button",{className:"icon","aria-label":"Zoom in",disabled:B<1||E>=128,onClick:()=>ot(E*2),children:i.jsx(_8,{})})]})]}),f.length>0&&i.jsx("div",{className:"chapters row",children:f.map(G=>i.jsx("button",{onClick:()=>g(G.t),children:ju[G.key].title},G.t))}),i.jsxs("div",{className:"plot",children:[i.jsxs("div",{className:"track-labels",children:[i.jsx("span",{}),i.jsxs("span",{children:[i.jsx(t8,{size:15}),"Events"]}),P.map(G=>i.jsxs("span",{children:[i.jsx(G.icon,{color:G.color,size:15}),G.name]},G.name))]}),i.jsxs("div",{className:"graphs",children:[i.jsx("div",{className:"ruler",children:F.map(G=>i.jsx("time",{children:ie(V+B*G,B<5?2:1)},G))}),i.jsx("div",{className:"markers",children:st.map((G,bt)=>i.jsx("button",{"aria-label":G.kind+" at "+ie(G.t,2),title:G.kind+" · "+ie(G.t,2),style:{left:it(Math.max(G.t,V)),width:it(V+Math.min(ut,G.end)-Math.max(V,G.t)),background:a2(G.kind),top:5+7*(bt%3)},onClick:()=>h(G)},bt))}),P.map(G=>i.jsx(t7,{track:G,start:V,end:ut},G.name)),i.jsx("div",{className:"needle",style:{left:it(be(r,V,ut))}}),i.jsx("input",{"aria-label":"Seek on timeline",className:"graph-seek",type:"range",min:V,max:ut,step:".001",value:be(r,V,ut),onChange:G=>g(Number(G.target.value))})]})]}),E>1&&i.jsx("input",{type:"range","aria-label":"Pan timeline",min:0,max:j-B,value:V,step:".01",onChange:G=>{const bt=Number(G.target.value);tt(bt),g(bt+B/2)}}),i.jsx("small",{children:R.length?"Drag across a track to seek. Each trace uses its own scale.":"No continuous signals available. Use the player to add observations."})]})}function n7(s,r){let g=0;return s.filter(f=>f.text.trim()&&Number.isFinite(f.t)&&f.t<r).map(f=>{const h=be(Math.max(g,f.t),0,r),y=be(Number.isFinite(f.end)?f.end:h,h,r);return g=y,{text:f.text.trim(),t:h,end:y}})}function l7(s,r){const g=[];for(const f of s){const h=Math.ceil(f.t*100),y=Math.floor(f.end*100);if(!(y-h<21))for(let v=h+4;v<y-4;){if(r[v]>.007){v++;continue}const b=v++;for(;v<y&&r[v]<=.007;)v++;if(v-b<12||v>=y-3)continue;const S=r.slice(Math.max(h,b-17),b),j=r.slice(v,Math.min(v+17,y));S.filter(E=>E>.014).length>=4&&j.filter(E=>E>.014).length>=4&&g.push({kind:"Break inside word timing",t:b/100,end:v/100,detail:"An audio break falls within the estimated timing of “"+f.text+"”. Replay for a missed repeat, a word boundary or a timing error."})}}return g}const a7=["Possible restart","Possible filler","Break inside word timing"];function gr(s,r){const g=s.events.filter(h=>!a7.includes(h.kind)),f=[...or(r),...l7(r,s.levels)];for(const h of f){const y=s.events.find(v=>v.kind===h.kind&&v.t===h.t&&v.end===h.end&&v.detail===h.detail);y&&Object.assign(h,y)}return{...s,events:l2([...g,...f]),words:r}}function u7(s,r,g){const f=g.trim().split(/\s+/).filter(Boolean),h=s[r],y=(h.end-h.t)/f.length;return[...s.slice(0,r),...f.map((v,b)=>({text:v,t:h.t+y*b,end:h.t+y*(b+1)})),...s.slice(r+1)]}function i7({session:s,update:r,speech:g,at:f,onPosition:h,target:y}){const v=s.result,b=s.kind==="Sample",S=q.useRef(null),j=q.useRef(void 0),[E,d]=q.useState(f),[M,H]=q.useState(!1),[R,B]=q.useState(!1),[L,tt]=q.useState(1),[V,ut]=q.useState(16/9),[ot,it]=q.useState(""),[st,F]=q.useState({face:!0,body:!0,trails:!1}),[P,G]=q.useState("Events"),[bt,gt]=q.useState("All events"),[Tt,at]=q.useState(y),[et,rt]=q.useState(!1),[k,K]=q.useState(""),[J,St]=q.useState(-1),[vt,Wt]=q.useState(""),[Zt,Ft]=q.useState(!1),x=q.useRef(null),U=q.useRef(f),Q=v.events.filter(C=>bt==="All events"||(bt==="Dismissed"?C.dismiss:C.kind===bt&&!C.dismiss)),$=Array.from(new Set(v.events.map(C=>C.kind))),dt=Z4(v.frames,E),zt=v.words.findIndex(C=>C.t<=E&&C.end>E),Mt=v.events.filter(C=>!C.dismiss).length,Z=C=>{d(C),U.current=C},lt=C=>{const Ot=S.current;if(!Ot)return;const Dt=be(C,0,v.duration);Ot.currentTime=Dt,Z(Dt)},It=C=>{j.current=void 0,S.current?.pause(),lt(C)},ht=C=>{const Ot=be(dt+C,0,v.frames.length-1),Dt=v.frames[Ot];It(Dt.t+15e-5)},Vt=async()=>{const C=S.current;if(C)try{it(""),C.currentTime>=v.duration-.001&&lt(0),C.playbackRate=L,await C.play()}catch(Ot){Ot.name!=="AbortError"&&it("Could not play this format at that speed. Try 1× or a different video.")}},ae=()=>{M?S.current?.pause():(j.current=void 0,Vt())},Rt=C=>{j.current=Math.min(v.duration,C.end+.8),lt(Math.max(0,C.t-.8)),Vt()};function _t(C){bt!=="All events"&&bt!==C.kind&&bt!=="Dismissed"&&gt("All events"),G("Events"),at(C),K(C.note||""),rt(!1),It(C.t)}function ce(C,Ot){const Dt={...C,...Ot};!Ot.dismiss&&bt!=="Dismissed"?(at(Dt),K(Dt.note||"")):at(void 0),r({...v,events:v.events.map(Ie=>Ie===C?Dt:Ie)})}q.useEffect(()=>{Tt&&P==="Events"&&x.current?.scrollIntoView({block:"nearest",inline:"nearest"})},[Tt,P]),q.useEffect(()=>{const C=S.current;function Ot(Dt){if(!(Dt.ctrlKey||Dt.altKey||Dt.metaKey||Dt.target.closest("textarea,select,input,button,a,dialog,[contenteditable]")||document.querySelector("dialog[open]"))&&(Dt.key===" "&&(Dt.preventDefault(),C.paused?(j.current=void 0,C.play().catch(()=>it("Playback unavailable."))):C.pause()),Dt.key==="ArrowRight"||Dt.key==="ArrowLeft")){Dt.preventDefault();const Ie=Z4(v.frames,U.current);It(v.frames[be(Ie+(Dt.key==="ArrowRight"?1:-1),0,v.frames.length-1)].t+15e-5)}}return window.addEventListener("keydown",Ot),()=>{window.removeEventListener("keydown",Ot),C.pause(),h(U.current)}},[]),q.useEffect(()=>{if(!M)return;let C=0;function Ot(){const Dt=S.current;j.current!==void 0&&Dt.currentTime>=j.current-.01&&(Zt&&Tt?lt(Math.max(0,Tt.t-.8)):(Dt.pause(),j.current=void 0)),Z(Dt.currentTime),C=requestAnimationFrame(Ot)}return C=requestAnimationFrame(Ot),()=>cancelAnimationFrame(C)},[M,Zt,Tt]);function Ne(C){if(S.current)try{S.current.playbackRate=C,tt(C)}catch{it("Speed unavailable in this browser.")}}const Pt={src:s.src,onPlay:()=>H(!0),onPause:()=>{H(!1),S.current&&Z(S.current.currentTime)},onLoadedMetadata:()=>{const C=S.current;C.videoWidth&&ut(C.videoWidth/C.videoHeight),f>0&&lt(f)},onEnded:()=>{Zt&&Tt&&j.current!=null?Rt(Tt):(j.current=void 0,Z(v.duration))},onError:()=>it("This browser cannot play the recording. You can still inspect the measurements."),muted:R,preload:"auto",ref:C=>{S.current=C}},Rl=v.frames[dt];return i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"review-grid",children:[i.jsxs("section",{className:"player pane",children:[i.jsxs("div",{className:"stage",onClick:ae,children:[i.jsxs("div",{className:"viewport",style:{aspectRatio:V,width:"min(100%, "+V*420+"px)"},children:[b?i.jsx("audio",{...Pt}):i.jsx("video",{...Pt,playsInline:!0}),i.jsx(K8,{frames:v.frames,index:dt,show:st,synthetic:b})]}),i.jsx("div",{className:"tag",children:b?"Synthetic sample":Rl?.eye?"Tracking":"No face lock"}),i.jsxs("span",{className:"frame-number mono",children:["F ",String(dt+1).padStart(4,"0")]}),!M&&E===0&&i.jsx("button",{className:"center-play","aria-label":"Start playback",children:i.jsx(Na,{fill:"currentColor"})})]}),i.jsx("input",{className:"scrub",type:"range",min:0,max:v.duration,step:.001,"aria-label":"Position",value:Math.min(E,v.duration),onChange:C=>It(Number(C.target.value))}),i.jsxs("div",{className:"controls row spread",children:[i.jsxs("div",{className:"flex",children:[i.jsx("button",{className:"icon",title:"Previous frame (←)","aria-label":"Previous frame",onClick:()=>ht(-1),disabled:dt===0,children:i.jsx(j8,{})}),i.jsx("button",{"aria-label":M?"Pause":"Play",className:"play",onClick:ae,children:M?i.jsx(o8,{fill:"currentColor"}):i.jsx(Na,{fill:"currentColor"})}),i.jsx("button",{className:"icon",title:"Next frame (→)","aria-label":"Next frame",onClick:()=>ht(1),disabled:dt>=v.frames.length-1,children:i.jsx(T8,{})}),i.jsxs("time",{children:[ie(E,3)," ",i.jsxs("span",{children:["/ ",ie(v.duration,2)]})]})]}),i.jsxs("div",{className:"flex",children:[i.jsx("button",{className:"icon","aria-label":R?"Unmute":"Mute",onClick:()=>B(!R),children:R?i.jsx(M8,{}):i.jsx(E8,{})}),i.jsx("select",{value:L,"aria-label":"Playback speed",onChange:C=>Ne(Number(C.target.value)),children:[.25,.5,.75,1,1.25,1.5,2].map(C=>i.jsxs("option",{value:C,children:[C,"×"]},C))})]})]}),ot&&i.jsx("div",{className:"notice error",children:ot}),i.jsx("div",{className:"layer-bar row",children:[["face","Face mesh",e2],["body","Body",d8],["trails","Trails",g8]].map(([C,Ot,Dt])=>i.jsxs("button",{disabled:C==="body"&&!v.frames.some(Ie=>Ie.body),title:C==="trails"?"Trace the nose and wrists for 650 ms":Ot,"aria-pressed":st[C],className:st[C]?"active":"",onClick:()=>F({...st,[C]:!st[C]}),children:[i.jsx(Dt,{size:16}),Ot]},C))})]}),i.jsxs("section",{className:"event-panel pane",children:[i.jsx("div",{className:"tabs",children:["Events","Transcript"].map(C=>i.jsxs("button",{className:P===C?"active":"",onClick:()=>G(C),children:[C,C==="Events"&&i.jsx("b",{children:Mt})]},C))}),P==="Events"?i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"flex spread filters",children:[i.jsxs("label",{className:"select-wrap",children:[i.jsx(n8,{size:15}),i.jsx("select",{"aria-label":"Filter events",value:bt,onChange:C=>{gt(C.target.value),at(void 0),rt(!1)},children:["All events",...$,"Dismissed"].map(C=>i.jsx("option",{children:C},C))}),i.jsx(Kd,{size:14})]}),i.jsxs("button",{className:"link",onClick:()=>{S.current?.pause(),rt(!0),at(void 0),K("")},children:[i.jsx(v8,{size:15}),"Note"]})]}),et&&i.jsxs("div",{className:"edit-event",children:[i.jsxs("label",{className:"field",children:["Note at ",ie(E,2),i.jsx("textarea",{autoFocus:!0,value:k,maxLength:1200,onChange:C=>K(C.target.value),placeholder:"What were you doing here?"})]}),i.jsxs("div",{className:"row",children:[i.jsx("button",{onClick:()=>rt(!1),children:"Cancel"}),i.jsx("button",{disabled:!k.trim(),onClick:()=>{const C={t:E,end:E,kind:"My note",note:k.trim(),detail:"Your observation at this point in the recording."};r({...v,events:l2([...v.events,C])}),gt("All events"),_t(C)},children:"Add note"})]})]}),i.jsxs("div",{className:"event-list",children:[Q.map((C,Ot)=>i.jsxs("div",{className:"event "+(Tt===C?"selected ":"")+(C.dismiss?"dismissed":""),children:[i.jsxs("button",{className:"event-head",ref:C===Tt?x:null,onClick:()=>Tt===C?at(void 0):_t(C),children:[i.jsx("span",{className:"event-dot",style:{background:a2(C.kind)}}),i.jsx("time",{children:ie(C.t,2)}),i.jsx("strong",{children:C.kind==="My note"?C.note:C.kind}),C.note&&C.kind!=="My note"?i.jsx(s8,{size:15}):i.jsx("span",{className:"mono",children:C.kind!=="My note"&&H8(C)})]}),Tt===C&&i.jsxs("div",{className:"edit-event",children:[i.jsx("p",{children:C.detail}),i.jsxs("div",{className:"row",children:[i.jsxs("button",{onClick:()=>Rt(C),children:[i.jsx(Na,{size:14}),"Replay"]}),i.jsx("button",{"aria-label":"Loop replay",title:"Loop replay","aria-pressed":Zt,className:Zt?"active":"",onClick:()=>Ft(!Zt),children:i.jsx(m8,{size:15})}),i.jsx("button",{onClick:()=>ce(C,{dismiss:!C.dismiss}),children:C.dismiss?i.jsxs(i.Fragment,{children:[i.jsx(y8,{size:13}),"Restore"]}):i.jsxs(i.Fragment,{children:[i.jsx(Wc,{size:13}),"Dismiss"]})})]}),i.jsx("label",{children:i.jsx("textarea",{"aria-label":"Annotation",rows:2,placeholder:"Add your context…",value:k,maxLength:1200,onChange:Dt=>K(Dt.target.value)})}),k!==(C.note||"")&&i.jsxs("button",{disabled:!k.trim()&&C.kind==="My note",onClick:()=>ce(C,{note:k.trim()}),children:[i.jsx(Jc,{size:13}),"Save note"]})]})]},Ot)),!Q.length&&i.jsx("p",{className:"empty",children:bt==="Dismissed"?"No dismissed events.":"No matching events. You can add notes or transcribe audio to check for repetitions."})]})]}):i.jsx("div",{className:"transcript",children:v.words.length?i.jsxs(i.Fragment,{children:[i.jsxs("small",{children:[b?"Scripted words with approximate timings.":"English · estimated word timing."," ","Select a word to seek or correct it. Replace one word with several to restore a missed repeat."]}),J>=0&&i.jsxs("form",{className:"word-edit",onSubmit:C=>{C.preventDefault(),r(gr(v,u7(v.words,J,vt))),St(-1),at(void 0),gt("All events")},children:[i.jsx("input",{value:vt,"aria-label":"Correct word",maxLength:160,onChange:C=>Wt(C.target.value)}),i.jsx("button",{type:"submit","aria-label":"Apply correction",children:vt.trim()?i.jsx(Jc,{}):"Remove"}),i.jsx("button",{type:"button","aria-label":"Cancel edit",onClick:()=>St(-1),children:i.jsx(Wc,{})})]}),i.jsx("div",{className:"wordflow",children:v.words.map((C,Ot)=>i.jsxs("button",{title:ie(C.t,2)+" · edit",className:Ot===J?"editing":zt===Ot?"speaking":"",onClick:()=>{It(C.t),St(Ot),Wt(C.text)},children:[C.text,J===Ot&&i.jsx(r8,{size:11})]},Ot))})]}):i.jsxs("div",{className:"stack",children:[i.jsx(Ic,{size:32}),i.jsx("h3",{children:"Speech transcript"}),v.audio?i.jsxs(i.Fragment,{children:[i.jsx("p",{children:"Whisper runs in this browser. Load the English model to mark repeated words and possible false starts. Short sounds can be missed or misheard."}),g.busy?i.jsxs(i.Fragment,{children:[i.jsxs("span",{className:"flex",children:[i.jsx(t2,{className:"spin",size:18}),g.busy]}),i.jsx("button",{onClick:g.stop,children:"Stop"})]}):i.jsx("button",{className:"primary",onClick:g.run,children:"Transcribe locally · ~64 MB"}),g.error&&i.jsx("small",{role:"alert",children:g.error})]}):i.jsx("p",{children:"This recording has no readable audio."})]})})]})]}),i.jsx(e7,{result:v,time:E,seek:It,select:C=>{gt("All events"),_t(C)},chapters:s.chapters}),b&&i.jsx("small",{className:"footnote",children:"Simulation with a synthesized voice, scripted words, and an animated face. This session never enters your personal baseline."})]})}function t1(s){return{id:s.id,kind:s.kind,protocol:s.protocol,name:s.name,date:s.date,duration:s.result.duration,measures:n2(s.result)}}function c7(s,r){const g=r.filter(h=>h.id!==s.id&&s.kind!=="Sample"&&h.kind===s.kind&&h.protocol===s.protocol&&h.date<s.date).sort((h,y)=>y.date.localeCompare(h.date)).slice(0,10),f=Object.keys(s.measures).map(h=>{const y=g.map(j=>j.measures[h]).filter(j=>j!=null&&Number.isFinite(j)),v=y.length>=3?Number(Pi(y).toFixed(1)):null,b=s.measures[h],S=b==null||v==null?null:Number((b-v).toFixed(1));return{key:h,now:b,base:v,diff:S,n:y.length,low:Math.min(...y),high:Math.max(...y)}});return{n:g.length,rows:f}}function s7(s){const r=s.filter(y=>!y.dismiss&&y.kind!=="My note"),g=["Possible restart","Possible filler","Break inside word timing","Quiet gap","Short sound"],f=[],h=new Set;for(const y of r){if(!g.includes(y.kind)||h.has(y))continue;const v=r.filter(S=>S.t<=y.end+.45&&S.end>=y.t-.45&&S.kind!==y.kind&&!h.has(S));if(!v.some(S=>!g.includes(S.kind)))continue;const b=[y,...v].sort((S,j)=>S.t-j.t);b.forEach(S=>h.add(S)),f.push(b)}return f.sort((y,v)=>v.length-y.length||y[0].t-v[0].t)}function pr(s,r){const g=r.length?r:[{t:0,key:"First half"},{t:s.duration/2,key:"Second half"}],f=pn(s.levels,.95);return g.map(({t:h,key:y},v)=>{const b=g[v+1]?.t??s.duration,S=s.words.filter(R=>R.t>=h&&R.t<b),j=s.events.filter(R=>!R.dismiss&&R.t>=h&&R.t<b),d=s.events.filter(R=>!R.dismiss&&R.kind==="Quiet gap"&&R.end>h&&R.t<b).reduce((R,B)=>R+Math.min(B.end,b)-Math.max(B.t,h),0);let M=null;const H=s.levels.slice(Math.ceil(h*100),Math.floor(b*100));if(f>=.002){for(let R=0;R<H.length-5;R++)if(H.slice(R,R+5).every(B=>B>f*.09)){M=R*10;break}}return{key:y,label:ju[y]?.title||y,t:h,end:b,words:S,pace:s.words.length&&b-h>=4?Math.round(S.length*60/(b-h)):null,quiet:f>=.002&&b>h?Math.round(100*d/(b-h)):null,restarts:s.words.length?j.filter(R=>R.kind==="Possible restart").length:null,delay:M}})}function f7(s){const r=S=>S.toLowerCase().replace(/[^a-z' ]/g,""),g=r(ju.reading.text).split(/\s+/),f=s.map(S=>r(S.text)),h=Array.from({length:g.length+1},(S,j)=>Array.from({length:f.length+1},(E,d)=>j+d));for(let S=1;S<=g.length;S++)for(let j=1;j<=f.length;j++)h[S][j]=Math.min(h[S-1][j]+1,h[S][j-1]+1,h[S-1][j-1]+ +(g[S-1]!==f[j-1]));const y=[];let v=g.length,b=f.length;for(;v||b;){const S=s[Math.min(b,f.length-1)]?.t??0;v&&b&&h[v][b]===h[v-1][b-1]+ +(g[v-1]!==f[b-1])?(g[v-1]!==f[b-1]&&y.push({expected:g[v-1],heard:f[b-1],t:s[b-1].t}),v--,b--):v&&h[v][b]===h[v-1][b]+1?y.push({expected:g[--v],t:S}):(b--,y.push({heard:f[b],t:s[b].t}))}return y.reverse()}function br(s){const r=s.result,g=r.events.filter(d=>!d.dismiss),f=g.filter(d=>d.kind==="Quiet gap").sort((d,M)=>M.end-M.t-d.end+d.t),h=g.filter(d=>d.kind==="Possible restart"),y=g.filter(d=>d.kind==="Break inside word timing"),v=g.filter(d=>d.kind==="Wrist pause"||d.kind==="Wrist reversal"),b=g.filter(d=>d.kind==="Quiet mouth opening"),S=[];if(h.length&&S.push({title:"Repeated wording",body:h.length+" repeated "+(h.length===1?"phrase appears":"phrases appear")+" in the transcript. "+h[0].detail,mark:h[0],tryThis:"Listen once at normal speed, then at 0.5×. Note whether you were changing the phrasing, emphasizing a point, or looking for a word."}),y.length&&S.push({title:"A break the transcript may have missed",body:y[0].detail,mark:y[0],tryThis:"If you hear two attempts, select the word in Transcript. Type both attempts with a space between them and compare the updated count."}),f.length){const d=f[0],M=d.end-d.t,H=Pi(f.map(B=>B.end-B.t)),R=s.chapters.find(B=>B.t>0&&B.t>d.t-.4&&B.t<d.end+.4);S.push({title:"Longest quiet gap",mark:d,body:"The longest of "+f.length+" quiet "+(f.length===1?"gap lasts ":"gaps lasts ")+M.toFixed(2)+" seconds at "+ie(d.t,2)+". "+(f.length>=3?"The median gap here is "+H.toFixed(2)+" seconds. ":"")+(R?"This was near a change of prompt, so reading time may account for it.":"A gap can mark a breath, a sentence boundary, or time spent planning."),tryThis:"Mark whether the phrase before this gap was complete. Retell it in a second take with one planned pause, then compare the timing."})}v.length&&S.push({title:"Changes in gesture",mark:v[0],body:v.length+" brief wrist "+(v.length===1?"event was":"events were")+" flagged. "+v[0].detail,tryThis:"Turn on Trails and replay slowly. If the tracking points jump off your hand, dismiss that event. Otherwise, listen for the word the movement accompanied."}),b.length&&S.push({title:"Mouth movement during quiet audio",mark:b[0],body:b[0].detail,tryThis:"Check the microphone and watch at half speed. Does the movement come just before a phrase, or while you are taking a breath?"});const E=pr(r,s.chapters).filter(d=>d.pace!=null&&d.end-d.t>=6&&d.words.length>=5);if(E.length>=2){const d=E.sort((R,B)=>B.pace-R.pace),M=d[0],H=d.at(-1);S.push({title:"Speaking pace by task",body:M.label+" measured "+M.pace+" words per minute and "+H.label.toLowerCase()+" measured "+H.pace+". The calculation includes quiet time. Prompt length and transcription errors can affect it.",tryThis:"Try both tasks again with the same time limit. Check whether the difference recurs."})}return S.length||S.push({title:"Start with a comparison",body:"There are too few reviewable events for a specific pattern here. An absence of flags does not establish that speech or movement is unchanged.",tryThis:"Record a well-lit 30-second explanation and read the same explanation aloud. Listen for changes in your timing. Use notes to add missed moments."}),S}function o7(s){const r=[];return s.focus==="Recent changes after an injury"&&r.push("A video cannot establish or rule out a brain injury. Contact a clinician about new or worsening symptoms after a head injury. For sudden weakness, confused speech, a worsening severe headache, repeated vomiting, or difficulty staying awake, get emergency care now."),s.focus==="Mood, energy and stress"&&r.push("Compare a similar task across several days, noting your own mood and energy before looking at the results. If mood changes persist or affect your daily life, consider speaking with a mental health professional."),s.focus==="Speech and word finding"&&r.push("Try the Word finding interview. Compare a known passage with an unscripted explanation. Mark which word you meant to say before examining the transcript."),s.focus==="Movement and coordination"&&r.push("Repeat the movement task at the same camera distance with both wrists in view. Check the tracking overlay before interpreting a change in speed."),(s.age||s.focus==="Changes over time")&&r.push("Use separate recordings of the same task to track changes over time. A difference between sessions does not establish aging or cognitive decline. The app does not apply age norms."),(s.sleep==="Less than usual"||s.stress==="High"||s.energy==="Low")&&r.push("You reported "+[s.sleep==="Less than usual"&&"less sleep",s.stress==="High"&&"high stress",s.energy==="Low"&&"low energy"].filter(Boolean).join(" and ")+". Repeat the same prompt on a more typical day, holding lighting and setup constant. This can help you check for a pattern without assigning a cause."),r}const K4={contrast:["Reading and retelling","Read a short paragraph for 30 seconds. Put it away, then describe it in your own words for 30 seconds.","Did you pause inside sentences more during the retelling?"],pacing:["Planned pause","Explain a familiar task twice. On the second take, stop for a breath at the end of every step.","Which take is easier to follow at normal speed?"],gestures:["Gesture timing","Keep the camera still and your hands in view. Describe how to arrange three objects on a table.","Do your hands stop at the same time as your words? Check the wrist tracks."],setup:["Repeat with a stable setup","Move the camera to eye level, use even lighting and record 30 seconds without music.","Do the tracking gaps persist when you play back this take?"],repair:["Finish the thought","Retell the same story twice. On the second take, write down three key points first.","Do you still return to the same words or abandon the same phrase?"]};function r7({session:s}){const[r,g]=q.useState(!1),[f,h]=q.useState(!1),[y,v]=q.useState(!1),[b,S]=q.useState(),[j,E]=q.useState(!1),d=n2(s.result),M=(d["Face coverage (%)"]??0)<70?"setup":(d["Restarts / 100 words"]??0)>0?"repair":(d["Wrist turns / min"]??0)>0?"gestures":(d["Quiet time (%)"]??0)>12?"pacing":"contrast",[H,R,B]=K4[b??M];q.useEffect(()=>{["localhost","127.0.0.1"].includes(location.hostname)&&fetch("./api/coach",{cache:"no-store"}).then(V=>V.json()).then(V=>g(V.available===!0)).catch(()=>{})},[]);const L={seconds:Math.round(s.result.duration),quietPercent:d["Quiet time (%)"],gapMs:d["Median gap (ms)"],wordsPerMinute:d["Words / min"],repeatsPer100:d["Restarts / 100 words"],coveragePercent:d["Face coverage (%)"],turnsPerMinute:d["Wrist turns / min"]};async function tt(){v(!0),h(!1),E(!1);try{const V=await fetch("./api/coach",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(L),signal:AbortSignal.timeout(28e3)}),{plan:ut}=await V.json();if(!V.ok||!Object.hasOwn(K4,ut))throw Error();S(ut)}catch{E(!0)}finally{v(!1)}}return i.jsxs("article",{className:"pane stack",children:[i.jsxs("div",{className:"eyebrow",children:[i.jsx(S8,{size:16}),b?"AI-selected exercise":"Follow-up exercise"]}),i.jsx("h3",{children:H}),i.jsx("p",{children:R}),i.jsxs("p",{className:"try",children:[i.jsx("b",{children:"Review question"}),B]}),r&&!b&&i.jsx("button",{disabled:y,onClick:()=>h(!0),children:y?"Choosing…":"Ask OpenAI to choose an exercise"}),j&&i.jsx("small",{role:"alert",children:"Cloud request failed. Your local exercise is still available."}),f&&i.jsxs(un,{title:"Share seven measurements?",close:()=>h(!1),children:[i.jsx("p",{children:"Send only these summary values to OpenAI to choose one of five exercises. Your local API account may be charged. Recordings, transcripts, names, notes, and personal context stay here."}),i.jsx("pre",{children:JSON.stringify(L,null,2)}),i.jsx("button",{className:"primary",onClick:tt,children:"Send these values once"}),i.jsx("button",{onClick:()=>h(!1),children:"Keep local"})]})]})}const Zc=s=>new Date(s).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"});function Sr({item:s,history:r}){const{n:g,rows:f}=c7(s,r),h=f.filter(y=>y.diff!=null&&y.now!=null&&(y.now<y.low||y.now>y.high));return i.jsxs("div",{className:"pane stack reference",children:[i.jsxs("h3",{children:[i.jsx(n1,{})," Personal baseline"]}),s.kind==="Sample"?i.jsx("p",{children:"This example shows how session measures are calculated. Only your own saved sessions can form a baseline."}):g<3?i.jsxs("p",{children:[g," of 3 earlier sessions available. Save ",3-g," more"," ",s.protocol||s.kind.toLowerCase()," ",g===2?"summary":"summaries"," before your next comparison. Repeat the same task with similar lighting and sound."]}):i.jsxs("p",{children:["Comparing with the median of ",g," previous ",s.protocol||s.kind.toLowerCase()," sessions. Only measures available at least three times are compared. A change in the task or recording quality can change the result."]}),i.jsx("div",{className:"table-wrap",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{children:"Measure"}),i.jsx("th",{children:"Here"}),i.jsx("th",{children:"Median"}),i.jsx("th",{children:"Change"})]})}),i.jsx("tbody",{children:f.map(({key:y,now:v,base:b,diff:S})=>i.jsxs("tr",{children:[i.jsx("td",{children:y}),i.jsx("td",{children:v??"—"}),i.jsx("td",{children:b??"—"}),i.jsxs("td",{className:S?"delta":"",children:[S!=null&&S>0?"+":"",S??"—"]})]},y))})]})}),h.length>0&&i.jsxs("div",{children:[i.jsx("strong",{children:"Outside your recent range"}),h.map(y=>i.jsxs("p",{children:[y.key," was ",y.now,". Your previous ",y.n," values ranged from ",y.low," to ",y.high,"."]},y.key)),i.jsx("small",{children:"This is a descriptive difference. It cannot tell you the cause."})]}),i.jsx("small",{children:"— means insufficient evidence. Rates from short clips can vary widely."})]})}function xr({session:s,open:r}){const g=s.result,f=pr(g,s.chapters),h=f.find(v=>v.key==="reading"),y=h?.words.length?f7(h.words):[];return i.jsxs("div",{className:"pane stack",children:[i.jsxs("h3",{children:[i.jsx(Wd,{})," ",s.chapters.length?"Prompt comparison":"Timing across the recording"]}),i.jsx("div",{className:"table-wrap",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{children:"Section"}),i.jsx("th",{children:"WPM"}),i.jsx("th",{children:"Quiet"}),i.jsx("th",{children:"Restarts"}),s.chapters.length>0&&i.jsx("th",{children:"First sound"})]})}),i.jsx("tbody",{children:f.map(v=>i.jsxs("tr",{children:[i.jsx("td",{children:i.jsxs("button",{className:"link",onClick:()=>r(v.t),children:[i.jsx(Na,{size:12}),v.label]})}),i.jsx("td",{children:v.pace??"—"}),i.jsx("td",{children:v.quiet==null?"—":v.quiet+"%"}),i.jsx("td",{children:v.restarts??"—"}),s.chapters.length>0&&i.jsx("td",{children:v.delay==null?"—":v.delay+" ms"})]},v.t))})]})}),i.jsxs("small",{children:["WPM includes pauses. Restarts count transcript repeats. Quiet time covers interior gaps."," ",s.chapters.length>0&&"First sound includes noises and time spent reading the question."]}),h&&!!h.words.length&&i.jsxs("details",{children:[i.jsxs("summary",{children:["Read-aloud differences (",y.length,")"]}),i.jsx("p",{children:"Check each difference against the recording. The transcript can miss or change words."}),i.jsx("div",{className:"row",children:y.map((v,b)=>i.jsxs("button",{onClick:()=>r(Math.max(0,v.t-.2)),children:[v.expected||"∅"," → ",v.heard||"∅"," · ",ie(v.t,1)]},b))})]})]})}function d7({session:s,history:r,open:g,context:f}){const h=s.result,y=n2(h),v=br(s),b=o7(s.context),S=s7(h.events);return i.jsxs("div",{className:"stack report",children:[i.jsxs("div",{className:"row spread",children:[i.jsxs("div",{children:[i.jsx("div",{className:"eyebrow",children:"Honest mirror"}),i.jsx("h2",{children:"What stood out"})]}),i.jsxs("button",{className:"print",onClick:()=>window.print(),children:[i.jsx(h8,{size:16})," Print report"]})]}),i.jsxs("div",{className:"notice",children:[i.jsx(So,{}),s.kind==="Sample"?"This is a simulation. The face is animated and the speech is synthesized. ":"","These observations describe this recording only. They cannot identify brain injury, age, cognitive decline, or a mental health condition."]}),i.jsx("div",{className:"stat-grid",children:[["Quiet time",y["Quiet time (%)"],"%"],["Median gap",y["Median gap (ms)"]," ms"],["Words / min",y["Words / min"],""],["Face coverage",y["Face coverage (%)"],"%"]].map(([j,E,d])=>i.jsxs("div",{className:"pane",children:[i.jsx("small",{children:j}),i.jsx("strong",{children:E==null?"—":E+d})]},j))}),i.jsxs("div",{className:"report-columns",children:[i.jsxs("div",{className:"stack",children:[v.map(({title:j,body:E,tryThis:d,mark:M})=>i.jsxs("article",{className:"pane stack finding",children:[i.jsxs("div",{className:"row spread",children:[i.jsx("h3",{children:j}),M&&i.jsxs("button",{className:"link mono",onClick:()=>g(M.t,M),children:[i.jsx(Na,{size:13}),ie(M.t,2)]})]}),i.jsx("p",{children:E}),i.jsxs("p",{className:"try",children:[i.jsx("b",{children:"Try this"}),d]})]},j)),i.jsxs("div",{className:"pane stack",children:[i.jsxs("h3",{children:[i.jsx(e1,{})," Continuity and repair"]}),i.jsx("p",{children:S.length?"Speech and movement overlapped or occurred within 450 ms of one another. Replay the order at half speed. Did you resume the same gesture or start a new one?":"No close pair of speech and movement events to review. Try a longer clip with both hands in view."}),S.slice(0,5).map((j,E)=>i.jsx("div",{className:"sequence",children:j.map((d,M)=>i.jsxs("button",{className:"link",onClick:()=>g(d.t,d),children:[i.jsx("i",{style:{background:a2(d.kind)}}),i.jsx("time",{children:ie(d.t,2)}),d.kind]},M))},E)),i.jsx("small",{children:"Exploratory lens based on iterative updating. Coincidence in time is not evidence of unconscious intent."})]}),i.jsx(xr,{session:s,open:g})]}),i.jsxs("div",{className:"stack",children:[i.jsxs("div",{className:"pane stack",children:[i.jsxs("h3",{children:[i.jsx(Pc,{})," Your context"]}),i.jsx("p",{children:b.length?"Based on what you entered.":"Add information about this take to choose a follow-up exercise. Only you supply this context."}),i.jsxs("details",{children:[i.jsx("summary",{children:Object.values(s.context).some(Boolean)?"Review context":"Add context"}),i.jsx(cr,{context:s.context,update:f})]}),b.map(j=>i.jsx("div",{className:"notice",children:j},j))]}),i.jsx(Sr,{item:t1(s),history:r}),i.jsx(r7,{session:s}),i.jsxs("div",{className:"pane stack",children:[i.jsxs("h3",{children:[i.jsx(l1,{})," What to check"]}),i.jsx("p",{children:"Verify events in the original audio. Dismiss tracking errors and correct the transcript before saving a baseline."}),i.jsx("p",{children:"New or worsening changes in speech, movement, memory, or mood deserve professional attention. Sudden weakness, confusion, or trouble speaking can be an emergency. Seek immediate medical care."})]})]})]})]})}const jr=[["motion","Nose speed","height/s"],["eye","Eye opening","ratio"],["lip","Lip opening","ratio"],["speed","Mean wrist speed","height/s"],["acceleration","Wrist speed change","height/s²"],["jerk","Wrist speed second derivative","height/s³"]];function v7({session:s,open:r}){const g=s.result,f=q.useMemo(()=>[...jr.map(([y,v,b])=>({label:v,u:b,v:g.frames.flatMap(S=>S[y]==null?[]:[S[y]])})),{label:"Estimated pitch",u:"Hz",v:g.pitch.filter(Boolean)},{label:"Audio level",u:"dBFS",v:g.levels.map(y=>20*Math.log10(Math.max(y,1e-6)))}].map(({label:y,u:v,v:b})=>({label:y,u:v,n:b.length,stats:[.1,.5,.9].map(S=>b.length?pn(b,S).toFixed(3):"—")})),[g]);return i.jsxs("section",{className:"stack",children:[i.jsxs("div",{className:"pane stack",children:[i.jsxs("div",{className:"row spread",children:[i.jsxs("h3",{children:[i.jsx(e2,{})," Signal measurements"]}),i.jsxs("small",{children:[g.frames.length.toLocaleString()," decoded frames ·"," ",(g.frames.length/g.duration).toFixed(1)," fps on average"]})]}),i.jsx("div",{className:"table-wrap",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsx("tr",{children:["Signal","Units","Samples","10th percentile","Median","90th percentile"].map(h=>i.jsx("th",{children:h},h))})}),i.jsx("tbody",{children:f.map(({label:h,u:y,n:v,stats:b})=>i.jsxs("tr",{children:[i.jsx("td",{children:h}),i.jsx("td",{children:y}),i.jsx("td",{children:v}),b.map((S,j)=>i.jsx("td",{children:S},j))]},h))})]})}),i.jsx("small",{children:"Positions use the video frame, so camera motion matters. Distances use frame height. Derivatives of speed magnify tracking jitter. Pitch uses periodic audio windows only. A dash means unavailable."})]}),i.jsx(xr,{session:s,open:r}),i.jsxs("div",{className:"pane stack",children:[i.jsxs("h3",{children:[i.jsx(l8,{})," Event log"]}),i.jsx("div",{className:"table-wrap",children:i.jsxs("table",{children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{children:"Start"}),i.jsx("th",{children:"End"}),i.jsx("th",{children:"Duration"}),i.jsx("th",{children:"Event"}),i.jsx("th",{children:"Status"}),i.jsx("th",{children:"Note"})]})}),i.jsx("tbody",{children:g.events.map((h,y)=>i.jsxs("tr",{children:[i.jsx("td",{children:i.jsx("button",{className:"link mono",onClick:()=>r(h.t,h),children:ie(h.t,3)})}),i.jsx("td",{children:ie(h.end,3)}),i.jsxs("td",{children:[Math.round(1e3*(h.end-h.t))," ms"]}),i.jsx("td",{children:h.kind}),i.jsx("td",{children:h.dismiss?"Dismissed":"Included"}),i.jsx("td",{children:h.note||"—"})]},y))})]})}),!g.events.length&&i.jsx("p",{children:"No events yet."})]})]})}function h7({session:s,close:r}){const g=s.result,f="microscopy-"+s.date.slice(0,10),h=()=>Vc(JSON.stringify({...t1(s),chapters:s.chapters,events:g.events,words:g.words,warnings:g.warnings,observations:br(s)},null,2),"application/json",f+".json"),y=()=>{const v=S=>jr.map(([j])=>S[j]??""),b=g.frames.map(S=>[S.t,...v(S),g.levels[Math.floor(S.t*100)]??"",g.pitch[Math.floor(S.t*50)]||""].join(","));Vc(["time_sec,nose_speed,eye_ratio,lip_ratio,wrist_speed,wrist_speed_d1,wrist_speed_d2,audio_rms,pitch_hz",...b].join(`
`),"text/csv",f+"-frames.csv")};return i.jsxs(un,{title:"Export session",close:r,children:[i.jsx("p",{children:"Downloads can contain personal data. Keep these files private. Session context and raw landmark coordinates are excluded."}),i.jsxs("button",{onClick:h,children:[i.jsx($d,{}),"Report, events, notes & transcript · JSON"]}),i.jsxs("button",{onClick:y,children:[i.jsx(z8,{}),"Frame measurements · CSV"]}),g.words.length>0&&i.jsxs("button",{onClick:()=>Vc(g.words.map(v=>ie(v.t,3)+" "+v.text).join(`
`),"text/plain",f+"-words.txt"),children:[i.jsx(Pd,{}),"Timed transcript · TXT"]}),["Recording","Interview"].includes(s.kind)&&i.jsxs("a",{className:"button",download:f,href:s.src,children:[i.jsx(ro,{}),"Original camera recording"]})]})}function m7({history:s,update:r,start:g}){const[f,h]=q.useState(),[y,v]=q.useState();return i.jsxs("div",{className:"page stack",children:[i.jsxs("div",{children:[i.jsx("div",{className:"eyebrow",children:"On this device"}),i.jsx("h1",{children:"Saved sessions"}),i.jsx("p",{children:"Only the session title, date, task, duration, and summary measures are stored in this browser. Your recordings, notes, transcripts, and context are excluded."})]}),s.length===0?i.jsxs("div",{className:"pane stack no-history",children:[i.jsx(n1,{size:30}),i.jsx("h2",{children:"No saved sessions yet"}),i.jsx("p",{children:"Analyze a recording, then choose Save summary to start building a personal baseline."}),i.jsxs("button",{className:"primary",onClick:g,children:["Go to workspace ",i.jsx($i,{size:17})]})]}):i.jsx("div",{className:"stack",children:s.map(b=>i.jsx("div",{className:"pane",children:i.jsxs("div",{className:"flex spread",children:[i.jsxs("button",{className:"history-row plain",onClick:()=>h(b),children:[i.jsxs("span",{children:[i.jsx("strong",{children:b.name}),i.jsxs("small",{children:[Zc(b.date)," · ",b.protocol||b.kind," · ",ie(b.duration,0)]})]}),i.jsx($i,{size:18})]}),i.jsx("button",{className:"icon","aria-label":"Delete "+b.name,onClick:()=>v(b),children:i.jsx(L4,{})})]})},b.id))}),f&&i.jsxs(un,{title:f.name,wide:!0,close:()=>h(void 0),children:[i.jsx("p",{children:Zc(f.date)}),i.jsx(Sr,{item:f,history:s})]}),y&&i.jsxs(un,{title:"Delete saved summary?",close:()=>v(void 0),children:[i.jsxs("p",{children:[y.name," · ",Zc(y.date)," will be removed from this browser and future baselines."]}),i.jsxs("button",{className:"danger",onClick:()=>{r(s.filter(b=>b.id!==y.id)),v(void 0)},children:[i.jsx(L4,{}),"Delete summary"]})]})]})}function y7({active:s,session:r,history:g,update:f,save:h,exit:y,auto:v}){const b=r.result,[S,j]=q.useState("Review"),[E,d]=q.useState(""),[M,H]=q.useState(r.name),[R,B]=q.useState(),L=q.useRef(0),[tt,V]=q.useState(""),[ut,ot]=q.useState(""),it=q.useRef(null),st=q.useRef(r);st.current=r;const F=g.find(et=>et.id===r.id),P=F&&JSON.stringify(t1(r).measures)!==JSON.stringify(F.measures),G=()=>{it.current?.terminate(),it.current=null,V("")},bt=()=>{if(!b.audio||it.current||r.kind==="Sample")return;if(pn(b.levels,.95)<.002){ot("The audio is too quiet to transcribe reliably.");return}ot(""),V("Preparing local speech model…");const et=it.current=new Worker(new URL(""+new URL("asr.worker-D_jzCjae.js",import.meta.url).href,import.meta.url),{type:"module"});function rt(k){G(),ot(k)}et.onerror=()=>rt("Speech model could not load. Retry in a current desktop browser."),et.onmessage=({data:k})=>{if(et!==it.current)return;if(k.progress){V(k.progress);return}if(k.error){rt("Transcription failed. Verify that the local speech model is installed and try again.");return}const K=n7(k.words,b.duration);if(!K.length){rt("No English words found. Check the audio and try again.");return}const J=st.current;f({...J,result:gr(J.result,K)}),G()},et.postMessage({samples:b.audio,base:new URL(".",location.href).href})};q.useEffect(()=>(v&&!b.words.length&&bt(),()=>{it.current?.terminate(),it.current=null}),[]);const gt=(et,rt)=>{L.current=et,B(rt),j("Review"),window.scrollTo({top:0})},Tt=()=>d("");function at(et){et!=="Review"&&B(void 0),j(et)}return i.jsxs("div",{className:"workspace stack",children:[i.jsxs("div",{className:"row spread",children:[i.jsxs("div",{className:"flex workspace-title",children:[i.jsx("button",{"aria-label":"New session",title:"New session",className:"icon",onClick:y,children:i.jsx(Gd,{})}),i.jsxs("div",{children:[i.jsx("h1",{children:r.name}),i.jsxs("small",{children:[r.kind==="Sample"?"Synthetic example":r.protocol||r.kind," · ",ie(b.duration,2)," ·"," ",b.frames.length.toLocaleString()," frames"]})]})]}),i.jsxs("div",{className:"row actions",children:[r.kind!=="Sample"&&i.jsx("button",{disabled:!!F&&!P,onClick:()=>d("save"),children:F&&!P?i.jsxs(i.Fragment,{children:[i.jsx(Jc,{}),"Saved"]}):i.jsxs(i.Fragment,{children:[i.jsx(Qd,{}),F?"Update summary":"Save summary"]})}),i.jsxs("button",{onClick:()=>d("export"),children:[i.jsx(ro,{})," Export"]})]})]}),i.jsx("div",{className:"tabs main-tabs",children:[["Review",p8],["Honest mirror",N8],["Measurements",Xd]].map(([et,rt])=>i.jsxs("button",{className:S===et?"active":"",onClick:()=>at(et),children:[i.jsx(rt,{size:17}),et]},et))}),!!b.warnings.length&&i.jsxs("div",{className:"notice warning",children:[i.jsx(so,{}),b.warnings.join(" ")]}),tt&&i.jsxs("div",{className:"notice row","aria-live":"polite",children:[i.jsx(t2,{className:"spin"}),tt," ",i.jsx("button",{className:"link",onClick:G,children:"Stop"})]}),ut&&i.jsx("div",{className:"notice error",children:ut}),s&&S==="Review"&&i.jsx(i7,{session:r,at:L.current,onPosition:et=>{L.current=et},target:R,speech:{run:bt,busy:tt,error:ut,stop:G},update:et=>f({...r,result:et})}),S==="Honest mirror"&&i.jsx(d7,{session:r,history:g,open:gt,context:et=>f({...r,context:et})}),S==="Measurements"&&i.jsx(v7,{session:r,open:gt}),E==="export"&&i.jsx(h7,{session:r,close:Tt}),E==="save"&&i.jsxs(un,{title:"Save summary",close:Tt,children:[i.jsx("p",{children:"Keep measurements, date, duration, title, and task in this browser for future comparisons. Recordings, transcripts, notes and optional context will be excluded."}),i.jsxs("label",{className:"field",children:["Session title",i.jsx("input",{value:M,maxLength:60,onChange:et=>H(et.target.value)})]}),i.jsx("small",{children:"Avoid identifying details on shared devices. Clearing browser data removes summaries."}),i.jsx("button",{className:"primary",disabled:!M.trim(),onClick:()=>{const et={...r,name:M.trim()};h(t1(et))?(f(et),Tt()):d("failure")},children:"Save on this device"})]}),E==="failure"&&i.jsxs(un,{title:"Browser storage unavailable",close:Tt,children:[i.jsx("p",{children:"Your summary could not be saved. Export your session to keep a copy."}),i.jsx("button",{onClick:()=>d("export"),children:"Export instead"})]})]})}const g7=[["Workspace",f8],["Sessions",n1],["Method",Pc]];function p7(){const[s,r]=q.useState("Workspace"),[g,f]=q.useState(Q4),[h,y]=q.useState(!1),[v,b]=q.useState(!1),[S,j]=q.useState(),[E,d]=q.useState(V4),[M,H]=q.useState(),[R,B]=q.useState(!1),[L,tt]=q.useState(!1),[V,ut]=q.useState(""),[ot,it]=q.useState(),st=q.useRef(null);function F(at){at!==s&&r(at),window.scrollTo({top:0})}function P(at){try{return localStorage.setItem(sr,JSON.stringify(at)),d(at),!0}catch{return!1}}q.useEffect(()=>{const at=()=>d(V4());return window.addEventListener("storage",at),()=>window.removeEventListener("storage",at)},[]),q.useEffect(()=>{if(!M||M.kind==="Sample")return;const at=M.src,et=rt=>{rt.preventDefault(),rt.returnValue=!0};return window.addEventListener("beforeunload",et),()=>{URL.revokeObjectURL(at),window.removeEventListener("beforeunload",et)}},[M?.src]);function G(){H(void 0),b(!1),F("Workspace")}async function bt(at){if(at!=="Sample"){j({kind:at});return}tt(!0);try{const et=await F8();B(!1),H({id:"example",date:new Date().toISOString(),name:"Morning walk",kind:at,chapters:[],src:"./example.wav",result:et,context:{...Q4.context}}),F("Workspace")}catch(et){ut(X4(et))}finally{tt(!1)}}function gt(){st.current?.abort(),st.current=null,it(void 0)}async function Tt({file:at,kind:et,prefs:rt,chapters:k,protocol:K}){j(void 0);const J=st.current=new AbortController;function St(vt,Wt){J.signal.aborted||it({label:vt,p:Wt})}St("Opening video",0);try{if(!window.isSecureContext||!("VideoDecoder"in window))throw Error("Use the HTTPS site or localhost in current desktop Chrome or Edge to access video analysis.");const{analyze:vt,seekable:Wt}=await xd(async()=>{const{analyze:Q,seekable:$}=await import("./analyze-Bv4c3PVf.js").then(dt=>dt.b2);return{analyze:Q,seekable:$}},[],import.meta.url);J.signal.throwIfAborted();const Zt=et!=="Upload"?await Wt(at):at;J.signal.throwIfAborted();const Ft=await vt(Zt,rt.pose,J.signal,St);J.signal.throwIfAborted();const x=new Date().toISOString(),U=K||(et==="Upload"?"Uploaded video":"Webcam recording");B(rt.transcribe),H({id:crypto.randomUUID(),date:x,name:U,kind:et,src:URL.createObjectURL(Zt),result:Ft,context:rt.context,chapters:k.filter(Q=>Q.t<Ft.duration),protocol:K}),F("Workspace")}catch(vt){J.signal.aborted||ut(X4(vt))}finally{st.current===J&&(it(void 0),st.current=null)}}return i.jsxs(i.Fragment,{children:[i.jsx("header",{className:"top",children:i.jsxs("div",{className:"top-inner",children:[i.jsxs("button",{className:"brand plain",onClick:()=>{M&&s==="Workspace"?M.kind==="Sample"?G():b(!0):F("Workspace")},children:[i.jsx("img",{alt:"",src:"./iris.svg"}),"Psychological Microscopy"]}),i.jsx("nav",{children:g7.map(([at,et])=>i.jsxs("button",{id:at.toLowerCase(),"aria-current":s===at?"page":void 0,className:s===at?"active":"",onClick:()=>F(at),children:[i.jsx(et,{size:16}),at]},at))}),i.jsxs("div",{className:"status",children:[i.jsxs("span",{className:"local",children:[i.jsx("i",{className:"dot"}),"On device"]}),i.jsx("button",{className:"icon","aria-label":"Settings",onClick:()=>y(!0),children:i.jsx(b8,{})})]})]})}),i.jsxs("main",{className:"wrap",children:[s==="Method"?i.jsx(w8,{}):s==="Sessions"?i.jsx(m7,{history:E,update:at=>{P(at)||ut("Could not update browser storage.")},start:()=>F("Workspace")}):null,i.jsx("div",{hidden:s!=="Workspace",children:M?i.jsx(y7,{session:M,auto:R,active:s==="Workspace",update:H,history:E,save:at=>P([at,...E.filter(et=>et.id!==at.id)]),exit:()=>M.kind==="Sample"?G():b(!0)},M.id):i.jsx(I8,{start:bt,method:()=>F("Method"),upload:at=>j({kind:"Upload",file:at}),busy:L})})]}),h&&i.jsxs(un,{title:"Settings",close:()=>y(!1),children:[i.jsx(C8,{prefs:g,update:f}),i.jsx("button",{className:"primary",onClick:()=>y(!1),children:"Done"})]}),S&&i.jsx(P8,{...S,prefs:g,close:()=>j(void 0),submit:Tt}),ot&&i.jsxs(un,{title:"Analyzing locally",close:gt,children:[i.jsxs("div",{className:"flex progress-label",children:[i.jsx(t2,{className:"spin"}),i.jsx("p",{role:"status",children:ot.label}),i.jsxs("time",{children:[Math.floor(ot.p*100),"%"]})]}),i.jsx("progress",{value:ot.p,max:1}),i.jsxs("div",{className:"notice",children:[i.jsx(l1,{}),"Keep this tab open. Processing every frame can take longer than the recording itself. Your video stays on this device."]}),i.jsx("button",{onClick:gt,children:"Cancel analysis"})]}),v&&i.jsxs(un,{title:"Close this session?",close:()=>b(!1),children:[i.jsx("p",{children:"The recording and unsaved results will be discarded. Saved summaries will stay in Sessions."}),i.jsxs("div",{className:"row spread",children:[i.jsx("button",{onClick:()=>b(!1),children:"Return to session"}),i.jsx("button",{className:"danger",onClick:G,children:"Close session"})]})]}),V&&i.jsxs(un,{title:"Couldn’t complete that step",close:()=>ut(""),children:[i.jsx("p",{role:"alert",children:V}),i.jsx("button",{onClick:()=>ut(""),children:"Back"})]}),i.jsx("footer",{children:i.jsxs("div",{className:"wrap row spread",children:[i.jsx("span",{children:"For self-observation only. No medical diagnoses."}),i.jsxs("span",{className:"flex",children:[i.jsxs("a",{href:ir,target:"_blank",rel:"noreferrer",children:["Original essay ",i.jsx(Ii,{size:14})]}),i.jsxs("a",{href:O8,target:"_blank",rel:"noreferrer",children:["GitHub ",i.jsx(Ii,{size:14})]})]})]})})]})}Cd.createRoot(document.getElementById("root")).render(i.jsx(p7,{}));export{xd as _,k8 as a,G8 as b,U8 as c,B8 as f,q8 as l,Y8 as m,l2 as o,b7 as p,pn as q,S7 as w};
