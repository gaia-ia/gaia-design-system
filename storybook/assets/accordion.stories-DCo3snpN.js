var se=Object.defineProperty;var l=(o,r)=>se(o,"name",{value:r,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as y}from"./clsx-DBe7CcG5.js";import{C as de}from"./chevron-down-B8D3wiAL.js";import{R as d}from"./index-BTKtewIM.js";import{c as le}from"./index-Dmcs-aFu.js";import{c as pe}from"./index-CgpUccZ1.js";import{u as ue}from"./index-Is_GtufT.js";import{c as me}from"./index-DkaQ5Psy.js";import{u as L}from"./index-DwpnCU7Y.js";import{P as W}from"./index-CyvmFZYu.js";import{c as B,R as fe,T as ge,b as he}from"./index-Dy42sRO8.js";import{u as xe}from"./index-CRXplATn.js";import{u as Ae}from"./index-8tXnoqaU.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-LmH21IaA.js";import"./index-CX8MsQtg.js";import"./index-CRqn7NKM.js";var p="Accordion",ve=["Home","End","ArrowDown","ArrowUp","ArrowLeft","ArrowRight"],[S,Ce,be]=pe(p),[_,to]=le(p,[be,B]),O=B(),F=d.forwardRef((o,r)=>{const{type:n,...i}=o,c=i,t=i;return e.jsx(S.Provider,{scope:o.__scopeAccordion,children:n==="multiple"?e.jsx(we,{...t,ref:r}):e.jsx(Ie,{...c,ref:r})})});F.displayName=p;var[U,ye]=_(p),[G,_e]=_(p,{collapsible:!1}),Ie=d.forwardRef((o,r)=>{const{value:n,defaultValue:i,onValueChange:c=l(()=>{},"onValueChange"),collapsible:t=!1,...s}=o,[a,u]=L({prop:n,defaultProp:i??"",onChange:c,caller:p});return e.jsx(U,{scope:o.__scopeAccordion,value:d.useMemo(()=>a?[a]:[],[a]),onItemOpen:u,onItemClose:d.useCallback(()=>t&&u(""),[t,u]),children:e.jsx(G,{scope:o.__scopeAccordion,collapsible:t,children:e.jsx(Y,{...s,ref:r})})})}),we=d.forwardRef((o,r)=>{const{value:n,defaultValue:i,onValueChange:c=l(()=>{},"onValueChange"),...t}=o,[s,a]=L({prop:n,defaultProp:i??[],onChange:c,caller:p}),u=d.useCallback(h=>a((f=[])=>[...f,h]),[a]),g=d.useCallback(h=>a((f=[])=>f.filter(w=>w!==h)),[a]);return e.jsx(U,{scope:o.__scopeAccordion,value:s,onItemOpen:u,onItemClose:g,children:e.jsx(G,{scope:o.__scopeAccordion,collapsible:!0,children:e.jsx(Y,{...t,ref:r})})})}),[Re,I]=_(p),Y=d.forwardRef((o,r)=>{const{__scopeAccordion:n,disabled:i,dir:c,orientation:t="vertical",...s}=o,a=d.useRef(null),u=ue(a,r),g=Ce(n),f=Ae(c)==="ltr",w=me(o.onKeyDown,v=>{var z;if(!ve.includes(v.key))return;const ce=v.target,R=g().filter(T=>{var M;return!((M=T.ref.current)!=null&&M.disabled)}),C=R.findIndex(T=>T.ref.current===ce),V=R.length;if(C===-1)return;v.preventDefault();let m=C;const j=0,P=V-1,N=l(()=>{m=C+1,m>P&&(m=j)},"moveNext"),k=l(()=>{m=C-1,m<j&&(m=P)},"movePrev");switch(v.key){case"Home":m=j;break;case"End":m=P;break;case"ArrowRight":t==="horizontal"&&(f?N():k());break;case"ArrowDown":t==="vertical"&&N();break;case"ArrowLeft":t==="horizontal"&&(f?k():N());break;case"ArrowUp":t==="vertical"&&k();break}const ae=m%V;(z=R[ae].ref.current)==null||z.focus()});return e.jsx(Re,{scope:n,disabled:i,direction:c,orientation:t,children:e.jsx(S.Slot,{scope:n,children:e.jsx(W.div,{...s,"data-orientation":t,ref:u,onKeyDown:i?void 0:w})})})}),b="AccordionItem",[je,D]=_(b),J=d.forwardRef((o,r)=>{const{__scopeAccordion:n,value:i,...c}=o,t=I(b,n),s=ye(b,n),a=O(n),u=xe(),g=i&&s.value.includes(i)||!1,h=t.disabled||o.disabled;return e.jsx(je,{scope:n,open:g,disabled:h,triggerId:u,children:e.jsx(fe,{"data-orientation":t.orientation,"data-state":ne(g),...a,...c,ref:r,disabled:h,open:g,onOpenChange:l(f=>{f?s.onItemOpen(i):s.onItemClose(i)},"onOpenChange")})})});J.displayName=b;var Q="AccordionHeader",X=d.forwardRef((o,r)=>{const{__scopeAccordion:n,...i}=o,c=I(p,n),t=D(Q,n);return e.jsx(W.h3,{"data-orientation":c.orientation,"data-state":ne(t.open),"data-disabled":t.disabled?"":void 0,...i,ref:r})});X.displayName=Q;var E="AccordionTrigger",Z=d.forwardRef((o,r)=>{const{__scopeAccordion:n,...i}=o,c=I(p,n),t=D(E,n),s=_e(E,n),a=O(n);return e.jsx(S.ItemSlot,{scope:n,children:e.jsx(ge,{"aria-disabled":t.open&&!s.collapsible||void 0,"data-orientation":c.orientation,id:t.triggerId,...a,...i,ref:r})})});Z.displayName=E;var ee="AccordionContent",oe=d.forwardRef((o,r)=>{const{__scopeAccordion:n,...i}=o,c=I(p,n),t=D(ee,n),s=O(n);return e.jsx(he,{role:"region","aria-labelledby":t.triggerId,"data-orientation":c.orientation,...s,...i,ref:r,style:{"--radix-accordion-content-height":"var(--radix-collapsible-content-height)","--radix-accordion-content-width":"var(--radix-collapsible-content-width)",...o.style}})});oe.displayName=ee;function ne(o){return o?"open":"closed"}l(ne,"getState");var Pe=F,Ne=J,ke=X,Te=Z,Ee=oe;const Se="_root_1l4z0_1",Oe="_item_1l4z0_7",De="_header_1l4z0_17",qe="_trigger_1l4z0_21",Ve="_chevron_1l4z0_59",ze="_content_1l4z0_75",Me="_contentInner_1l4z0_88",x={root:Se,item:Oe,header:De,trigger:qe,chevron:Ve,content:ze,contentInner:Me};function q({className:o,...r}){return e.jsx(Pe,{"data-slot":"accordion",className:y(x.root,o),...r})}l(q,"Accordion");function re({className:o,...r}){return e.jsx(Ne,{"data-slot":"accordion-item",className:y(x.item,o),...r})}l(re,"AccordionItem");function te({children:o,className:r,...n}){return e.jsx(ke,{className:x.header,children:e.jsxs(Te,{"data-slot":"accordion-trigger",className:y(x.trigger,r),...n,children:[o,e.jsx(de,{className:x.chevron,"aria-hidden":!0})]})})}l(te,"AccordionTrigger");function ie({children:o,className:r,...n}){return e.jsx(Ee,{"data-slot":"accordion-content",className:y(x.content,r),...n,children:e.jsx("div",{className:x.contentInner,children:o})})}l(ie,"AccordionContent");q.__docgenInfo={description:`Lista de seções que expandem e recolhem (Radix Accordion), no padrão shadcn.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Root>} props - Props do Radix \`Accordion.Root\` (\`type\`, \`collapsible\`, \`value\`…).
@returns {React.ReactElement} O accordion.

@example
<Accordion type="single" collapsible>
  <AccordionItem value="a">
    <AccordionTrigger>Pergunta</AccordionTrigger>
    <AccordionContent>Resposta</AccordionContent>
  </AccordionItem>
</Accordion>`,methods:[],displayName:"Accordion"};ie.__docgenInfo={description:`Conteúdo da seção, animado ao abrir e fechar.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Content>} props - Props do Radix \`Accordion.Content\`.
@returns {React.ReactElement} O conteúdo.
@example
<AccordionContent>Resposta</AccordionContent>`,methods:[],displayName:"AccordionContent"};re.__docgenInfo={description:`Uma seção do accordion.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Item>} props - Props do Radix \`Accordion.Item\` (\`value\` obrigatório).
@returns {React.ReactElement} O item.
@example
<AccordionItem value="a">…</AccordionItem>`,methods:[],displayName:"AccordionItem"};te.__docgenInfo={description:`Botão que abre e fecha a seção, com chevron.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Trigger>} props - Props do Radix \`Accordion.Trigger\`.
@returns {React.ReactElement} O cabeçalho com o botão.
@example
<AccordionTrigger>Pergunta</AccordionTrigger>`,methods:[],displayName:"AccordionTrigger"};const io={title:"Components/general/Accordion",component:q,tags:["autodocs"]},A=l(()=>{const o=[{question:"Product Information",answer:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability."}),e.jsx("p",{children:"Key features include advanced processing capabilities, and an intuitive user interface designed for both beginners and experts."})]})},{question:"Shipping Details",answer:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"We offer worldwide shipping through trusted courier partners. Standard delivery takes 3-5 business days, while express shipping ensures delivery within 1-2 business days."}),e.jsx("p",{children:"All orders are carefully packaged and fully insured. Track your shipment in real-time through our dedicated tracking portal."})]})},{question:"Return Policy",answer:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"We stand behind our products with a comprehensive 30-day return policy. If you're not completely satisfied, simply return the item in its original condition."}),e.jsx("p",{children:"Our hassle-free return process includes free return shipping and full refunds processed within 48 hours of receiving the returned item."})]})}];return e.jsx(q,{type:"single",collapsible:!0,className:"w-full",defaultValue:"item-0",children:o.map(({question:r,answer:n},i)=>e.jsxs(re,{value:`item-${i}`,children:[e.jsx(te,{children:r}),e.jsx(ie,{className:"flex flex-col gap-4 text-balance",children:n})]},i))})},"Default");A.__docgenInfo={description:"",methods:[],displayName:"Default"};var H,K,$;A.parameters={...A.parameters,docs:{...(H=A.parameters)==null?void 0:H.docs,source:{originalSource:`() => {
  const qa: Item[] = [{
    question: "Product Information",
    answer: <>
          <p>
            Our flagship product combines cutting-edge technology with sleek
            design. Built with premium materials, it offers unparalleled
            performance and reliability.
          </p>
          <p>
            Key features include advanced processing capabilities, and an
            intuitive user interface designed for both beginners and experts.
          </p>
        </>
  }, {
    question: "Shipping Details",
    answer: <>
          <p>
            We offer worldwide shipping through trusted courier partners.
            Standard delivery takes 3-5 business days, while express shipping
            ensures delivery within 1-2 business days.
          </p>
          <p>
            All orders are carefully packaged and fully insured. Track your
            shipment in real-time through our dedicated tracking portal.
          </p>
        </>
  }, {
    question: "Return Policy",
    answer: <>
          <p>
            We stand behind our products with a comprehensive 30-day return
            policy. If you&apos;re not completely satisfied, simply return the
            item in its original condition.
          </p>
          <p>
            Our hassle-free return process includes free return shipping and
            full refunds processed within 48 hours of receiving the returned
            item.
          </p>
        </>
  }];
  return <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
      {qa.map(({
      question,
      answer
    }, index) => <AccordionItem key={index} value={\`item-\${index}\`}>
          <AccordionTrigger>{question}</AccordionTrigger>
          <AccordionContent className="flex flex-col gap-4 text-balance">
            {answer}
          </AccordionContent>
        </AccordionItem>)}
    </Accordion>;
}`,...($=(K=A.parameters)==null?void 0:K.docs)==null?void 0:$.source}}};const co=["Default"];export{A as Default,co as __namedExportsOrder,io as default};
