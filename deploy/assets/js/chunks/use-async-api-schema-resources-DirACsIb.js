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
import{C as e,P as t,dt as n,v as r}from"./reactivity.esm-bundler-Kj_yfNKK.js";import{A as i,C as a,E as o,G as s,H as c,U as l,Z as u,at as d,c as f,d as p,f as m,l as h,tt as g,u as _,x as v,z as y}from"./runtime-core.esm-bundler-D2Y8_tFw.js";import{y as b}from"./ScalarTooltip3.vue-ClOs96jl.js";import{t as x}from"./resolver-BWscWmAj.js";var S=Symbol(),C=e=>{let t=o(S,void 0);t&&(t.value=e)},w=()=>{let e=r();return l(S,e),{id:e}},T=/* @__PURE__ */ v({inheritAttrs:!1,__name:`ScalarCard`,props:{label:{}},setup(e){let{id:n}=w(),r=f(()=>e.label?{"aria-label":e.label}:n.value?{"aria-labelledby":n.value}:{}),{cx:a}=b();return(e,n)=>(c(),m(`div`,i({role:`group`},{...r.value,...t(a)(`scalar-card bg-b-2 flex flex-col rounded-2xl p-1`)}),[s(e.$slots,`default`)],16))}}),E=/* @__PURE__ */ v({inheritAttrs:!1,__name:`ScalarCardSection`,setup(e){let{cx:r}=b();return(e,i)=>(c(),m(`div`,n(a(t(r)(`scalar-card-content flex overflow-auto`))),[s(e.$slots,`default`)],16))}}),D=[`id`],O={key:0,class:`flex max-w-full`},k=/* @__PURE__ */ v({inheritAttrs:!1,__name:`ScalarCardHeader`,setup(e){let{cx:r}=b(),i=u();return C(i),(e,o)=>(c(),_(E,n(a(t(r)(`scalar-card-header flex-wrap gap-y-1 leading-[22px] font-medium py-[6.75px] px-3 shrink-0`))),{default:d(()=>[h(`div`,{id:t(i),class:`scalar-card-header-title min-w-0 flex-auto`},[s(e.$slots,`default`)],8,D),e.$slots.actions?(c(),m(`div`,O,[s(e.$slots,`actions`)])):p(``,!0)]),_:3},16))}}),A=Symbol(`async-api-schema-resources`),j=t=>{let n=x(),r=o(A,()=>n),i=e(),a;return g(t,({format:e,value:t,resources:n},o,s)=>{let c=!0;s(()=>{c=!1}),i.value=n?.deferred?void 0:n,a=r()(e,t,n).then(e=>{c&&(i.value=e)})},{immediate:!0,deep:!0,flush:`sync`}),y(()=>a),i};export{T as a,E as i,j as n,k as r,A as t};
//# sourceMappingURL=use-async-api-schema-resources-DirACsIb.js.map