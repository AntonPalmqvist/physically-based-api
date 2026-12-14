/*!
*    _____ _________    __    ___    ____
*   / ___// ____/   |  / /   /   |  / __ \
*   \__ \/ /   / /| | / /   / /| | / /_/ /
*  ___/ / /___/ ___ |/ /___/ ___ |/ _, _/
* /____/\____/_/  |_/_____/_/  |_/_/ |_|
*
* @scalar/api-reference 1.88.0
*
* Website: https://scalar.com
* GitHub:  https://github.com/scalar/scalar
* License: https://github.com/scalar/scalar/blob/main/LICENSE
**/
import{t as e}from"./is-object-DadRqpoV.js";import{c as t}from"./get-xml-body-example-Cv0iP3fb.js";var n=t=>{let n=/* @__PURE__ */ new Set,r=t;for(;e(r)&&typeof r.$ref==`string`;){if(n.has(r))return;n.add(r),r=r[`$ref-value`]}return r},r=e=>e.split(`/`).slice(1).map(t),i=/* @__PURE__ */ new Set([`properties`,`patternProperties`,`$defs`,`definitions`,`dependentSchemas`]),a=/* @__PURE__ */ new Set([`example`,`examples`,`default`,`enum`,`const`,`value`,`dataValue`]),o=(e,t)=>e===`data`?`data`:e===`map`?`object`:t===`channel`?`reference`:a.has(t)||t.startsWith(`x-`)?`data`:i.has(t)?`map`:`object`,s=(t,r,i=`object`,a=/* @__PURE__ */ new WeakMap)=>{if(i===`reference`)return r;let c=i===`object`&&e(r)&&typeof r.$ref==`string`?n(r):r;if(!e(c))return c;if(a.has(c))return a.get(c);let l=i===`object`&&e(t)&&typeof t.$ref==`string`?n(t):t,u=e(l)?{...l}:{};a.set(c,u);for(let[e,t]of Object.entries(c))if(t===null)delete u[e];else if(t!==void 0){let n=o(i,e);Object.defineProperty(u,e,{value:s(Object.hasOwn(u,e)?u[e]:void 0,t,n,a),enumerable:!0,configurable:!0,writable:!0})}return a.delete(c),u},c=(e,t)=>{if(t.length===0)return e;let r=t.reduce((e,t)=>{let r=n(t);return r?s(e,r):e},{}),i=s(r,Object.fromEntries(Object.entries(e).filter(([e])=>Object.hasOwn(r,e))));return{...Object.fromEntries(Object.entries(e).filter(([e])=>!Object.hasOwn(r,e))),...i}};export{r as n,n as r,c as t};
//# sourceMappingURL=resolve-traits-BWU3gs1p.js.map