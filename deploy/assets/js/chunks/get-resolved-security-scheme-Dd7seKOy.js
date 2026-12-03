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
import{t as e}from"./is-object-HF_AGF-b.js";var t=(t,{overrideDescription:n=!0}={})=>{let r=/* @__PURE__ */ new Set,i=t,a;for(;e(i)&&typeof i.$ref==`string`;){if(r.has(i))return;r.add(i),n&&a===void 0&&typeof i.description==`string`&&(a=i.description),i=i[`$ref-value`]}return e(i)&&a!==void 0?{...i,description:a}:i};export{t};
//# sourceMappingURL=get-resolved-security-scheme-Dd7seKOy.js.map