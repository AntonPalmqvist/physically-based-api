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
import{Gn as e,Un as t,m as n}from"./slugify-BMWs-GML.js";import{t as r}from"./make-url-absolute-BDPqgBZE.js";import{t as i}from"./is-object-DadRqpoV.js";var a=(e,t)=>e&&t in e&&Object.hasOwn(e,t)?e[t]:void 0,o=e=>Object.keys(e),s=t=>{let n=e(t);if(n?.serializedValue!==void 0)return{source:`serialized`,value:n.serializedValue};if(n?.dataValue!==void 0)return{source:`data`,value:n.dataValue};if(n?.value!==void 0)return{source:`value`,value:n.value}},c=(e,t,r)=>{if(e?.source===`serialized`)return e.value;if(e?.source===`data`&&n(t))return JSON.stringify(e.value,null,r)};function l(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}var u=/* @__PURE__ */ new Set([`http:`,`https:`,`mailto:`,`tel:`,`ftp:`,`ftps:`,`sms:`]),d=/^([a-z][a-z0-9+.-]*):/i,f=/[\u0000-\u0020\u007f-\u009f]/g,p=e=>{if(!e)return!1;let t=e.replace(f,``);if(!t)return!1;let n=d.exec(t)?.[1];return!n||u.has(`${n.toLowerCase()}:`)},m=e=>p(e)?e:void 0,h=`__scalar_documentation_base_uri`,g=e=>{let n=t(e),r=i(n)?a(n,h):void 0;return typeof r==`string`?r:void 0},_=(e,t)=>{let n=m(e),i=g(t);return n&&i?m(r(n,{baseUrl:i})):n};export{l as a,o as c,m as i,a as l,g as n,s as o,_ as r,c as s,h as t};
//# sourceMappingURL=documentation-url-CdMKORx_.js.map