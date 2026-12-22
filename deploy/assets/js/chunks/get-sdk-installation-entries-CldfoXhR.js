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
import{Dt as e,Tt as t}from"./schema-VHNK6qiC.js";var n=e=>Object.keys(e).sort().join(`,`),r=(r,i,a,o,s={})=>{let c=i?.security??r.security??[],l=t(a,o,c),u=new Set(c.map(e=>n(e))),d=l.selectedSchemes[l.selectedIndex];if(d&&u.has(n(d)))return e(s,d);for(let t of l.selectedSchemes)if(u.has(n(t)))return e(s,t);return i?.security?.length?e(s,c[0]??{}):[]},i=e=>Array.isArray(e)?e.flatMap(e=>{let t=typeof e?.lang==`string`&&e.lang.trim();if(!t)return[];let n=typeof e.description==`string`&&e.description.trim()?e.description:``,r=typeof e.source==`string`?e.source.trim():``,i=typeof e.label==`string`&&e.label.trim()||t;return n||r?[{lang:t,label:i,description:n,source:r}]:[]}):[];export{r as n,i as t};
//# sourceMappingURL=get-sdk-installation-entries-CldfoXhR.js.map