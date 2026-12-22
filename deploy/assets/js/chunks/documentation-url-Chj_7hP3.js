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
import{Jn as e,Kn as t,d as n}from"./get-x-badges-DKY3s9Po.js";import{t as r}from"./make-url-absolute-CckHNlHY.js";import{t as i}from"./is-object-B6NuKZzm.js";var a=(e,t)=>e&&t in e&&Object.hasOwn(e,t)?e[t]:void 0,o=e=>Object.keys(e),s=t=>{let n=e(t);if(n?.serializedValue!==void 0)return{source:`serialized`,value:n.serializedValue};if(n?.dataValue!==void 0)return{source:`data`,value:n.dataValue};if(n?.value!==void 0)return{source:`value`,value:n.value}},c=(e,t,r)=>{if(e?.source===`serialized`)return e.value;if(e?.source===`data`&&n(t))return JSON.stringify(e.value,null,r)};function l(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}var u=e=>!!(e?.[`x-internal`]||e?.[`x-scalar-ignore`]),d=/* @__PURE__ */ new Set([`http:`,`https:`,`mailto:`,`tel:`,`ftp:`,`ftps:`,`sms:`]),f=/^([a-z][a-z0-9+.-]*):/i,p=/[\u0000-\u0020\u007f-\u009f]/g,m=e=>{if(!e)return!1;let t=e.replace(p,``);if(!t)return!1;let n=f.exec(t)?.[1];return!n||d.has(`${n.toLowerCase()}:`)},h=e=>m(e)?e:void 0,g=`__scalar_documentation_base_uri`,_=e=>{let n=t(e),r=i(n)?a(n,g):void 0;return typeof r==`string`?r:void 0},v=(e,t)=>{let n=h(e),i=_(t);return n&&i?h(r(n,{baseUrl:i})):n};export{u as a,c,h as i,o as l,_ as n,l as o,v as r,s,g as t,a as u};
//# sourceMappingURL=documentation-url-Chj_7hP3.js.map