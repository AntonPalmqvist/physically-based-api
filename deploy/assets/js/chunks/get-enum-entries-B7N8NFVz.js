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
import{n as e,t}from"./is-object-DadRqpoV.js";var n=e=>({enum:Array.isArray(e?.enum)?e.enum:void 0,names:e?.[`x-enum-varnames`]??e?.[`x-enumNames`],descriptions:e?.[`x-enumDescriptions`]??e?.[`x-enum-descriptions`]}),r=({enum:n,names:r,descriptions:i}={},a)=>n?.length?(a===void 0?n:n.slice(0,a)).map((n,a)=>{let o=e(n)?JSON.stringify(n):void 0,s=o??String(n),c=Array.isArray(r)?r[a]:void 0,l;return Array.isArray(i)?l=i[a]:t(i)&&Object.hasOwn(i,s)&&(l=i[s]),{value:n,label:s,structured:o!==void 0,name:typeof c==`string`?c:void 0,description:typeof l==`string`&&l?l:void 0}}):[];export{n,r as t};
//# sourceMappingURL=get-enum-entries-B7N8NFVz.js.map