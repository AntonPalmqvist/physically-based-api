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
import{Et as e,wt as t}from"./schema-B4EeWcwM.js";var n=e=>Object.keys(e).sort().join(`,`),r=(r,i,a,o,s={})=>{let c=i?.security??r.security??[],l=t(a,o,c),u=new Set(c.map(e=>n(e))),d=l.selectedSchemes[l.selectedIndex];if(d&&u.has(n(d)))return e(s,d);for(let t of l.selectedSchemes)if(u.has(n(t)))return e(s,t);return i?.security?.length?e(s,c[0]??{}):[]};export{r as t};
//# sourceMappingURL=filter-selected-security-GW2dk8QL.js.map