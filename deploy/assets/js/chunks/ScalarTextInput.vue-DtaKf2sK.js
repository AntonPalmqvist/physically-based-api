/*!
*    _____ _________    __    ___    ____
*   / ___// ____/   |  / /   /   |  / __ \
*   \__ \/ /   / /| | / /   / /| | / /_/ /
*  ___/ / /___/ ___ |/ /___/ ___ |/ _, _/
* /____/\____/_/  |_/_____/_/  |_/_/ |_|
*
* @scalar/api-reference 1.86.1
*
* Website: https://scalar.com
* GitHub:  https://github.com/scalar/scalar
* License: https://github.com/scalar/scalar/blob/main/LICENSE
**/
import{t as e}from"./ScalarFormInput.vue-CZXj1fRY.js";import{N as t,y as n}from"./dist-CPQuNtZt.js";import{A as r,G as i,H as a,Q as o,R as s,at as c,d as l,f as u,k as d,l as f,ot as p,u as m,x as h}from"./runtime-core.esm-bundler-CtS7BitT.js";import{P as g,mt as _,v}from"./reactivity.esm-bundler-CzkCs8MP.js";var y={class:`relative flex flex-1 items-center`},b={key:0,class:`whitespace-nowrap text-transparent select-none`},x=[`aria-readonly`,`readonly`],S={key:1,class:`absolute inset-0 flex items-center overflow-hidden whitespace-nowrap select-none`},C={key:0,class:`text-c-2`},w={class:`text-transparent`},T={key:1,class:`text-c-2`},E=/* @__PURE__ */ h({inheritAttrs:!1,__name:`ScalarTextInput`,props:/*@__PURE__*/ d({readonly:{type:Boolean}},{modelValue:{},modelModifiers:{}}),emits:/*@__PURE__*/ d([`click`],[`update:modelValue`]),setup(d,{emit:h}){let E=h,D=o(d,`modelValue`),O=v(),{stylingAttrsCx:k,otherAttrs:A}=n();s(()=>{`autofocus`in A.value&&O.value?.focus()});function j(e){E(`click`,e),d.readonly?O.value?.select():O.value?.focus()}return(n,o)=>(a(),m(g(e),r({is:`div`},g(k)(`cursor-text bg-b-1 text-c-1 dark:bg-b-1.5`),{onClick:j}),{default:c(()=>[f(`div`,y,[n.$slots.prefix?(a(),u(`div`,b,[i(n.$slots,`prefix`)])):l(``,!0),p(f(`input`,r({ref_key:`input`,ref:O,"onUpdate:modelValue":o[0]||=e=>D.value=e,"aria-readonly":d.readonly||void 0,class:`z-1 min-w-0 flex-1 rounded-none border-none bg-transparent placeholder:font-[inherit] focus-within:outline-none`,readonly:d.readonly},g(A)),null,16,x),[[t,D.value]]),n.$slots.prefix||n.$slots.suffix?(a(),u(`div`,S,[n.$slots.prefix?(a(),u(`span`,C,[i(n.$slots,`prefix`)])):l(``,!0),f(`span`,w,_(D.value||n.$attrs.placeholder),1),n.$slots.suffix?(a(),u(`span`,T,[i(n.$slots,`suffix`)])):l(``,!0)])):l(``,!0)]),i(n.$slots,`aside`)]),_:3},16))}});export{E as t};
//# sourceMappingURL=ScalarTextInput.vue-DtaKf2sK.js.map