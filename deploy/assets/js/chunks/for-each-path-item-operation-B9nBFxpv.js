/*!
*    _____ _________    __    ___    ____
*   / ___// ____/   |  / /   /   |  / __ \
*   \__ \/ /   / /| | / /   / /| | / /_/ /
*  ___/ / /___/ ___ |/ /___/ ___ |/ _, _/
* /____/\____/_/  |_/_____/_/  |_/_/ |_|
*
* @scalar/api-reference 1.86.1
*
* Website: https://scalar.com
* GitHub:  https://github.com/scalar/scalar
* License: https://github.com/scalar/scalar/blob/main/LICENSE
**/
import{n as e}from"./is-object-DJGSpKUu.js";import{Bn as t,Hn as n,Mn as r}from"./type-guards-m_Tj0ZmX.js";var i=[`delete`,`get`,`head`,`options`,`patch`,`post`,`put`,`query`,`trace`],a=Object.freeze(new Set(i)),o=e=>e&&typeof e==`string`?a.has(e.toLowerCase()):!1,s=/* @__PURE__ */ new Set([`__proto__`,`prototype`,`constructor`]),c=(e,t)=>{if(s.has(e)){let n=t?`Prototype pollution key detected: "${e}" in ${t}`:`Prototype pollution key detected: "${e}"`;throw Error(n)}},l=e=>s.has(e),u=10,d=e=>e===e.toLowerCase()&&o(e),f=t=>e(t)&&Object.hasOwn(t,`$ref-value`),p=e=>{if(!e||typeof e!=`object`)return;let r=t(e,n);for(let e=1;f(r);e++){if(e>=u){let{"$ref-value":e,...t}=r;return console.warn(`Stopped resolving "${r.$ref}" after ${u} hops.\n\nThis reference most likely points at itself, directly or through another reference.`),t}r=t(r,n)}return r},m=(e,t)=>{let n=p(e);if(!n)return;if(d(t))return n[t];let r=n.additionalOperations;return r&&Object.hasOwn(r,t)?r[t]:void 0},h=(e,t,n)=>{if(!e||typeof e!=`object`)return;let r=`$ref`in e&&`$ref-value`in e?e[`$ref-value`]??e:e;d(t)?r[t]=n:(c(t),r.additionalOperations??={},r.additionalOperations[t]=n)},g=t=>{let n=[],r=t;for(;e(r)&&!n.includes(r)&&n.length<u&&(n.push(r),`$ref`in r&&`$ref-value`in r);)r=r[`$ref-value`];return n},_=e=>{if(e&&typeof e==`object`)return g(e).find(e=>Object.hasOwn(e,`servers`)&&Array.isArray(e.servers))},v=(t,n)=>{if(t&&typeof t==`object`)for(let r of g(t))d(n)?delete r[n]:e(r.additionalOperations)&&(delete r.additionalOperations[n],Object.keys(r.additionalOperations).length===0&&delete r.additionalOperations)},y=(e,t)=>{let n=p(e);if(n){for(let[e,r]of Object.entries(n))d(e)&&r!==void 0&&t(e,r);for(let[e,r]of Object.entries(n.additionalOperations??{}))r!==void 0&&!d(e)&&t(e,r)}},b=e=>{let t=p(e);return!t||Object.keys(t).length===0},x=e=>d(e)?e:`additionalOperations/${r(e)}`;export{_ as a,h as c,o as d,i as f,x as i,l,y as n,p as o,m as r,b as s,v as t,c as u};
//# sourceMappingURL=for-each-path-item-operation-B9nBFxpv.js.map