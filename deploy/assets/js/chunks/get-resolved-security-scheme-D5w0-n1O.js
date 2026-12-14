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
import{Nt as e,pn as t}from"./slugify-BMWs-GML.js";import{g as n}from"./reactivity.esm-bundler-Kj_yfNKK.js";import{D as r,i,n as a}from"./schema-B4EeWcwM.js";import{t as o}from"./is-object-DadRqpoV.js";import{l as s}from"./documentation-url-CdMKORx_.js";function c(e){return e.startsWith(`#`)}var l=(e,t)=>{Object.assign(e,t)},u=({hooks:o}={})=>{let c=n({});return{clearAuthSelectedSchemas:e=>{let t=s(c,e.documentName);if(!t)return;if(e.type===`document`){delete t.selected.document,o?.onAuthChange?.(e.documentName);return}r(e.method),r(e.path);let n=s(t.selected.path,e.path);n&&(delete n[e.method],o?.onAuthChange?.(e.documentName))},getAuthSecrets:(e,t)=>s(s(c,e)?.secrets,t),setAuthSecrets:(t,n,r)=>{t!==`__proto__`&&n!==`__proto__`&&(s(c,t)||(c[t]={secrets:{},selected:{document:void 0,path:void 0}}),c[t].secrets[n]=e(i,r),o?.onAuthChange?.(t))},clearAuthSecrets:(e,t)=>{delete s(c,e)?.secrets?.[t],o?.onAuthChange?.(e)},getAuthSelectedSchemas:e=>{let t=s(c,e.documentName)?.selected;return e.type===`document`?t?.document:s(s(t?.path,e.path),e.method)},setAuthSelectedSchemas:(e,t)=>{if(e.documentName===`__proto__`)return;s(c,e.documentName)||(c[e.documentName]={secrets:{},selected:{document:void 0,path:void 0}});let n=c[e.documentName];if(e.type===`document`)n.selected.document=t;else{r(e.path),r(e.method),n.selected.path||={},s(n.selected.path,e.path)||(n.selected.path[e.path]={});let i=n.selected.path[e.path];i[e.method]=t}o?.onAuthChange?.(e.documentName)},clearDocumentAuth:e=>{delete c[e],o?.onAuthChange?.(e)},load:t=>{let{__proto__:n,...r}=t;l(c,e(a,r)),Object.keys(r).forEach(e=>{o?.onAuthChange?.(e)})},export:()=>t(c)}},d=(e,{overrideDescription:t=!0}={})=>{let n=/* @__PURE__ */ new Set,r=e,i;for(;o(r)&&typeof r.$ref==`string`;){if(n.has(r))return;n.add(r),t&&i===void 0&&typeof r.description==`string`&&(i=r.description),r=r[`$ref-value`]}return o(r)&&i!==void 0?{...r,description:i}:r};export{l as i,u as n,c as r,d as t};
//# sourceMappingURL=get-resolved-security-scheme-D5w0-n1O.js.map