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
import{t as e}from"./ScalarFormInput.vue-BXrb79O_.js";import{g as t}from"./dist-Bz2-fuMQ.js";import{A as n,G as r,H as i,Q as a,R as o,at as s,d as c,f as l,k as u,l as d,ot as f,u as p,x as m}from"./runtime-core.esm-bundler-JzwlKbG8.js";import{P as h,mt as g,v as _}from"./reactivity.esm-bundler-DCHuswOq.js";import{U as v}from"./ScalarCodeBlock.vue-DE7LNgaf.js";var y={class:`relative flex flex-1 items-center`},b={key:0,class:`whitespace-nowrap text-transparent select-none`},x=[`aria-readonly`,`readonly`],S={key:1,class:`absolute inset-0 flex items-center overflow-hidden whitespace-nowrap select-none`},C={key:0,class:`text-c-2`},w={class:`text-transparent`},T={key:1,class:`text-c-2`},E=/* @__PURE__ */ m({inheritAttrs:!1,__name:`ScalarTextInput`,props:/*@__PURE__*/ u({readonly:{type:Boolean}},{modelValue:{},modelModifiers:{}}),emits:/*@__PURE__*/ u([`click`],[`update:modelValue`]),setup(u,{emit:m}){let E=m,D=a(u,`modelValue`),O=_(),{stylingAttrsCx:k,otherAttrs:A}=t();o(()=>{`autofocus`in A.value&&O.value?.focus()});function j(e){E(`click`,e),u.readonly?O.value?.select():O.value?.focus()}return(t,a)=>(i(),p(h(e),n({is:`div`},h(k)(`cursor-text bg-b-1 text-c-1 dark:bg-b-1.5`),{onClick:j}),{default:s(()=>[d(`div`,y,[t.$slots.prefix?(i(),l(`div`,b,[r(t.$slots,`prefix`)])):c(``,!0),f(d(`input`,n({ref_key:`input`,ref:O,"onUpdate:modelValue":a[0]||=e=>D.value=e,"aria-readonly":u.readonly||void 0,class:`z-1 min-w-0 flex-1 rounded-none border-none bg-transparent placeholder:font-[inherit] focus-within:outline-none`,readonly:u.readonly},h(A)),null,16,x),[[v,D.value]]),t.$slots.prefix||t.$slots.suffix?(i(),l(`div`,S,[t.$slots.prefix?(i(),l(`span`,C,[r(t.$slots,`prefix`)])):c(``,!0),d(`span`,w,g(D.value||t.$attrs.placeholder),1),t.$slots.suffix?(i(),l(`span`,T,[r(t.$slots,`suffix`)])):c(``,!0)])):c(``,!0)]),r(t.$slots,`aside`)]),_:3},16))}});export{E as t};
//# sourceMappingURL=ScalarTextInput.vue-kW3ZxUd4.js.map