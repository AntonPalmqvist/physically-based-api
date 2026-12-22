/*!
*    _____ _________    __    ___    ____
*   / ___// ____/   |  / /   /   |  / __ \
*   \__ \/ /   / /| | / /   / /| | / /_/ /
*  ___/ / /___/ ___ |/ /___/ ___ |/ _, _/
* /____/\____/_/  |_/_____/_/  |_/_/ |_|
*
* @scalar/api-reference 1.89.0
*
* Website: https://scalar.com
* GitHub:  https://github.com/scalar/scalar
* License: https://github.com/scalar/scalar/blob/main/LICENSE
**/
var e={PROTOCOL:/^(?:https?|ftp|file|mailto|tel|data|wss?)*:\/\//,MULTIPLE_SLASHES:/(?<!:)\/{2,}/g,VARIABLES:/{{((?:[^{}]|{[^{}]*})*)}}/g,PATH:/(?:{)([^{}]+)}(?!})/g,REF_NAME:/\/([^\/]+)$/,TEMPLATE_VARIABLE:/{{\s*([^}\s]+?)\s*}}|{\s*([^}\s]+?)\s*}|:\b[\w.]+\b/g};function t(t){return e.PROTOCOL.test(t)?t:`http://${t.replace(/^\//,``)}`}var n=t=>!(e.PROTOCOL.test(t)||/^[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+(\/|$)/.test(t)),r=(...e)=>{let t={};e.forEach(e=>{let n=Array.from(e.keys());new Set(n).forEach(n=>{let r=e.getAll(n),i=r.length>1?r:r[0]??``;t[n]=i})});let n=new URLSearchParams;return Object.entries(t).forEach(([e,t])=>{Array.isArray(t)?t.forEach(t=>n.append(e,t)):n.append(e,t)}),n},i=(t,n,r,i=!1)=>{if(!n||!i&&t===n)return t.trim();if(!t)return n.trim();if(!r)return`${t.trim()}/${n.trim()}`.replace(e.MULTIPLE_SLASHES,`/`);let a=t.trim();return`${a.replace(/(^|[^/])\/+$/,`$1`)}${/^(?:[a-z][a-z\d+.-]*|\{[^{}]+\}|\{\{[^{}]+\}\}):\/+$/i.test(a)?`//`:`/`}${n.trim().replace(/^\/+/,``)}`},a=(e,t,{preservePathSegments:n=!1}={})=>i(e,t,n),o=(e,a,o=new URLSearchParams,s=!1)=>{let c=typeof s!=`boolean`&&s.appendPath===!0&&a.startsWith(`/`),l=typeof s==`boolean`?s:s.disableOriginPrefix,u=typeof s!=`boolean`;if(e&&(!n(e)||typeof window<`u`)){let s=e;l||(s=n(e)?i(window.location.origin,e,u):t(e));let d=s.indexOf(`?`),f=d===-1?s:s.slice(0,d),p=d===-1?``:s.slice(d+1),m=new URLSearchParams(p||``),h=a.indexOf(`?`),g=h===-1?a:a.slice(0,h),_=h===-1?``:a.slice(h+1),v=new URLSearchParams(_||``),y=!c&&e===a?f:i(f,g,u,c),b=r(m,v,o).toString();return b?`${y}?${b}`:y}return a?i(e,a,u,c):``},s=(e,{baseUrl:t,basePath:n}={})=>{if(typeof window>`u`&&!t)return e;try{return new URL(e),e}catch{}try{let r=t||window.location.href;return n&&(r=a(t?new URL(t).origin:window.location.origin,n+`/`)),new URL(e,r).toString()}catch{return e}};export{n as a,o as i,a as n,e as o,r,s as t};
//# sourceMappingURL=make-url-absolute-CckHNlHY.js.map