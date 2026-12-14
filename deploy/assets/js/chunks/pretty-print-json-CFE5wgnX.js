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
var e=e=>{if(typeof e==`string`)try{let t=JSON.parse(e);return typeof t==`object`&&t?JSON.stringify(t,null,2):e}catch{return e}if(typeof e==`object`)try{return r(e)}catch(t){if(t===n)return i(e);throw t}return e?.toString()??``},t=1e5,n=/* @__PURE__ */ Error(`Expanded JSON exceeded the node limit`);function r(e){let r=[],i=0;return JSON.stringify(e,function(e,a){if(i+=1,i>t)throw n;if(typeof a!=`object`||!a)return a;for(;r.length>0&&r[r.length-1]!==this;)r.pop();return r.includes(a)?`[Circular]`:(r.push(a),a)},2)}function i(e){let t=/* @__PURE__ */ new Set;return JSON.stringify(e,(e,n)=>{if(typeof n==`object`&&n){if(t.has(n))return`[Circular]`;t.add(n)}return n},2)}export{e as t};
//# sourceMappingURL=pretty-print-json-CFE5wgnX.js.map