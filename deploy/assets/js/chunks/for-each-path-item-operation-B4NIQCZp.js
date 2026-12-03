/*!
*    _____ _________    __    ___    ____
*   / ___// ____/   |  / /   /   |  / __ \
*   \__ \/ /   / /| | / /   / /| | / /_/ /
*  ___/ / /___/ ___ |/ /___/ ___ |/ _, _/
* /____/\____/_/  |_/_____/_/  |_/_/ |_|
*
* @scalar/api-reference 1.84.0
*
* Website: https://scalar.com
* GitHub:  https://github.com/scalar/scalar
* License: https://github.com/scalar/scalar/blob/main/LICENSE
**/
import{n as e}from"./is-object-HF_AGF-b.js";import{En as t,Tn as n}from"./type-guards-BeI3VJRA.js";var r=[`delete`,`get`,`head`,`options`,`patch`,`post`,`put`,`query`,`trace`],i=Object.freeze(new Set(r)),a=e=>e&&typeof e==`string`?i.has(e.toLowerCase()):!1;function o(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}var s=/* @__PURE__ */ new Set([`__proto__`,`prototype`,`constructor`]),c=(e,t)=>{if(s.has(e)){let n=t?`Prototype pollution key detected: "${e}" in ${t}`:`Prototype pollution key detected: "${e}"`;throw Error(n)}},l=e=>s.has(e),u=10,d=e=>e===e.toLowerCase()&&a(e),f=t=>e(t)&&Object.hasOwn(t,`$ref-value`),p=e=>{if(!e||typeof e!=`object`)return;let r=n(e,t);for(let e=1;f(r);e++){if(e>=u){let{"$ref-value":e,...t}=r;return console.warn(`Stopped resolving "${r.$ref}" after ${u} hops.\n\nThis reference most likely points at itself, directly or through another reference.`),t}r=n(r,t)}return r},m=(e,t)=>{let n=p(e);if(!n)return;if(d(t))return n[t];let r=n.additionalOperations;return r&&Object.hasOwn(r,t)?r[t]:void 0},h=(e,t,n)=>{if(!e||typeof e!=`object`)return;let r=`$ref`in e&&`$ref-value`in e?e[`$ref-value`]??e:e;d(t)?r[t]=n:(c(t),r.additionalOperations??={},r.additionalOperations[t]=n)},g=t=>{let n=[],r=t;for(;e(r)&&!n.includes(r)&&n.length<u&&(n.push(r),`$ref`in r&&`$ref-value`in r);)r=r[`$ref-value`];return n},_=(t,n)=>{if(t&&typeof t==`object`)for(let r of g(t))d(n)?delete r[n]:e(r.additionalOperations)&&(delete r.additionalOperations[n],Object.keys(r.additionalOperations).length===0&&delete r.additionalOperations)},v=(e,t)=>{let n=p(e);if(n){for(let[e,r]of Object.entries(n))d(e)&&r!==void 0&&t(e,r);for(let[e,r]of Object.entries(n.additionalOperations??{}))r!==void 0&&!d(e)&&t(e,r)}},y=e=>{let t=p(e);return!t||Object.keys(t).length===0},b=e=>d(e)?e:`additionalOperations/${o(e)}`;export{p as a,l as c,a as d,r as f,b as i,c as l,v as n,y as o,m as r,h as s,_ as t,o as u};
//# sourceMappingURL=for-each-path-item-operation-B4NIQCZp.js.map