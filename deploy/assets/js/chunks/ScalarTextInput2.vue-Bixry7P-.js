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
import{A as e,G as t,H as n,Q as r,R as i,at as a,d as o,f as s,k as c,l,ot as u,u as d,x as f}from"./runtime-core.esm-bundler-DdXWfH0E.js";import{F as p,ht as m,y as h}from"./reactivity.esm-bundler-Vb6EyNpD.js";import{j as g,y as _}from"./ScalarTooltip3.vue-B0j2dy2d.js";import{s as v}from"./ScalarComboboxPopover2.vue-D2QnJps6.js";var y={class:`relative flex flex-1 items-center`},b={key:0,class:`whitespace-nowrap text-transparent select-none`},x=[`aria-readonly`,`readonly`],S={key:1,class:`absolute inset-0 flex items-center overflow-hidden whitespace-nowrap select-none`},C={key:0,class:`text-c-2`},w={class:`text-transparent`},T={key:1,class:`text-c-2`},E=/* @__PURE__ */ f({inheritAttrs:!1,__name:`ScalarTextInput`,props:/*@__PURE__*/ c({readonly:{type:Boolean}},{modelValue:{},modelModifiers:{}}),emits:/*@__PURE__*/ c([`click`],[`update:modelValue`]),setup(c,{emit:f}){let E=f,D=r(c,`modelValue`),O=h(),{stylingAttrsCx:k,otherAttrs:A}=_();i(()=>{`autofocus`in A.value&&O.value?.focus()});function j(e){E(`click`,e),c.readonly?O.value?.select():O.value?.focus()}return(r,i)=>(n(),d(p(v),e({is:`div`},p(k)(`cursor-text bg-b-1 text-c-1 dark:bg-b-1.5`),{onClick:j}),{default:a(()=>[l(`div`,y,[r.$slots.prefix?(n(),s(`div`,b,[t(r.$slots,`prefix`)])):o(``,!0),u(l(`input`,e({ref_key:`input`,ref:O,"onUpdate:modelValue":i[0]||=e=>D.value=e,"aria-readonly":c.readonly||void 0,class:`z-1 min-w-0 flex-1 rounded-none border-none bg-transparent placeholder:font-[inherit] focus-within:outline-none`,readonly:c.readonly},p(A)),null,16,x),[[g,D.value]]),r.$slots.prefix||r.$slots.suffix?(n(),s(`div`,S,[r.$slots.prefix?(n(),s(`span`,C,[t(r.$slots,`prefix`)])):o(``,!0),l(`span`,w,m(D.value||r.$attrs.placeholder),1),r.$slots.suffix?(n(),s(`span`,T,[t(r.$slots,`suffix`)])):o(``,!0)])):o(``,!0)]),t(r.$slots,`aside`)]),_:3},16))}});export{E as t};
//# sourceMappingURL=ScalarTextInput2.vue-Bixry7P-.js.map