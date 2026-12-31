var te=Object.defineProperty;var a=(t,o)=>te(t,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{c as y}from"./clsx-DBe7CcG5.js";import{C as ie}from"./chevron-down-B8D3wiAL.js";import{r as p}from"./index-BTKtewIM.js";import{c as ce}from"./index-CVxSsH6X.js";import{a as ae}from"./index-Bnli3EYL.js";import{u as se}from"./index-BKa2ZyKm.js";import{c as de}from"./dom-D5clMmLg.js";import{u as F}from"./index-7rdC2_fx.js";import{P as G}from"./index-DnXgWLmA.js";import{c as U,C as le,a as pe,b as ue}from"./index-BlR43v22.js";import{u as me}from"./index-DyE7fsaP.js";import{u as fe}from"./index-BbBQQHoS.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-Dpt15Cmv.js";import"./index-CX8MsQtg.js";import"./index-CO05WqVn.js";var ge=Object.defineProperty,u=a((t,o)=>ge(t,"name",{value:o,configurable:!0}),"__name"),he={Multiple:"multiple"},C={Vertical:"vertical",Horizontal:"horizontal"},Ae={LTR:"ltr"},m="Accordion",xe=["Home","End","ArrowDown","ArrowUp","ArrowLeft","ArrowRight"],[D,{useGetCollection:ve,createCollectionScope:Ce}]=ae(m),[w,io]=ce(m,[Ce,U]),V=U(),be=p.forwardRef(u(a(function(o,i){const{type:n,...c}=o,s=c,r=c;return e.jsx(D.Provider,{scope:o.__scopeAccordion,children:n===he.Multiple?e.jsx(we,{...r,ref:i}):e.jsx(ye,{...s,ref:i})})},"Accordion2"),"Accordion")),[Y,Ie]=w(m),[J,_e]=w(m,{collapsible:!1}),ye=p.forwardRef(u(a(function(o,i){const{value:n,defaultValue:c,onValueChange:s=u(()=>{},"onValueChange"),collapsible:r=!1,...l}=o,[d,f]=F({prop:n,defaultProp:c??"",onChange:s,caller:m});return e.jsx(Y,{scope:o.__scopeAccordion,value:p.useMemo(()=>d?[d]:[],[d]),onItemOpen:f,onItemClose:p.useCallback(()=>r&&f(""),[r,f]),children:e.jsx(J,{scope:o.__scopeAccordion,collapsible:r,children:e.jsx(Q,{...l,ref:i})})})},"AccordionImplSingle2"),"AccordionImplSingle")),we=p.forwardRef(u(a(function(o,i){const{value:n,defaultValue:c,onValueChange:s=u(()=>{},"onValueChange"),...r}=o,[l,d]=F({prop:n,defaultProp:c??[],onChange:s,caller:m}),f=p.useCallback(x=>d((h=[])=>[...h,x]),[d]),A=p.useCallback(x=>d((h=[])=>h.filter(P=>P!==x)),[d]);return e.jsx(Y,{scope:o.__scopeAccordion,value:l,onItemOpen:f,onItemClose:A,children:e.jsx(J,{scope:o.__scopeAccordion,collapsible:!0,children:e.jsx(Q,{...r,ref:i})})})},"AccordionImplMultiple2"),"AccordionImplMultiple")),[Re,R]=w(m),Q=p.forwardRef(u(a(function(o,i){const{__scopeAccordion:n,disabled:c,dir:s,orientation:r=C.Vertical,...l}=o,d=p.useRef(null),f=se(d,i),A=ve(n),h=fe(s)===Ae.LTR,P=de(o.onKeyDown,I=>{var L;if(!xe.includes(I.key))return;const oe=A(),ne=I.target,j=oe.filter(([,E])=>!E.element.disabled),_=j.findIndex(([,E])=>E.element===ne),K=j.size;if(_===-1)return;I.preventDefault();let g=_;const N=0,T=K-1,S=u(()=>{g=_+1,g>T&&(g=N)},"moveNext"),k=u(()=>{g=_-1,g<N&&(g=T)},"movePrev");switch(I.key){case"Home":g=N;break;case"End":g=T;break;case"ArrowRight":r===C.Horizontal&&(h?S():k());break;case"ArrowDown":r===C.Vertical&&S();break;case"ArrowLeft":r===C.Horizontal&&(h?k():S());break;case"ArrowUp":r===C.Vertical&&k();break}const re=g%K;(L=j.at(re))==null||L.element.focus()});return e.jsx(Re,{scope:n,disabled:c,direction:s,orientation:r,children:e.jsx(D.Slot,{scope:n,children:e.jsx(G.div,{...l,"data-orientation":r,ref:f,onKeyDown:c?void 0:P})})})},"AccordionImpl2"),"AccordionImpl")),O="AccordionItem",[Pe,q]=w(O),je=p.forwardRef(u(a(function(o,i){const{__scopeAccordion:n,value:c,...s}=o,r=R(O,n),l=Ie(O,n),d=V(n),f=me(),A=c&&l.value.includes(c)||!1,x=r.disabled||o.disabled;return e.jsx(Pe,{scope:n,open:A,disabled:x,triggerId:f,children:e.jsx(le,{"data-orientation":r.orientation,"data-state":M(A),...d,...s,ref:i,disabled:x,open:A,onOpenChange:a(h=>{h?l.onItemOpen(c):l.onItemClose(c)},"onOpenChange")})})},"AccordionItem2"),"AccordionItem")),Ne="AccordionHeader",Te=p.forwardRef(u(a(function(o,i){const{__scopeAccordion:n,...c}=o,s=R(m,n),r=q(Ne,n);return e.jsx(G.h3,{"data-orientation":s.orientation,"data-state":M(r.open),"data-disabled":r.disabled?"":void 0,...c,ref:i})},"AccordionHeader2"),"AccordionHeader")),$="AccordionTrigger",Se=p.forwardRef(u(a(function(o,i){const{__scopeAccordion:n,...c}=o,s=R(m,n),r=q($,n),l=_e($,n),d=V(n);return e.jsx(D.ItemSlot,{scope:n,children:e.jsx(pe,{"aria-disabled":r.open&&!l.collapsible||void 0,"data-orientation":s.orientation,id:r.triggerId,...d,...c,ref:i})})},"AccordionTrigger2"),"AccordionTrigger")),ke="AccordionContent",Ee=p.forwardRef(u(a(function(o,i){const{__scopeAccordion:n,...c}=o,s=R(m,n),r=q(ke,n),l=V(n);return e.jsx(ue,{role:"region","aria-labelledby":r.triggerId,"data-orientation":s.orientation,...l,...c,ref:i,style:{"--radix-accordion-content-height":"var(--radix-collapsible-content-height)","--radix-accordion-content-width":"var(--radix-collapsible-content-width)",...o.style}})},"AccordionContent2"),"AccordionContent"));function M(t){return t?"open":"closed"}a(M,"getState");u(M,"getState");const Oe="_root_1h7fp_1",De="_item_1h7fp_7",Ve="_header_1h7fp_17",qe="_trigger_1h7fp_21",Me="_chevron_1h7fp_59",He="_content_1h7fp_75",Ke="_contentInner_1h7fp_88",v={root:Oe,item:De,header:Ve,trigger:qe,chevron:Me,content:He,contentInner:Ke};function H({className:t,...o}){return e.jsx(be,{"data-slot":"accordion",className:y(v.root,t),...o})}a(H,"Accordion");function X({className:t,...o}){return e.jsx(je,{"data-slot":"accordion-item",className:y(v.item,t),...o})}a(X,"AccordionItem");function Z({children:t,className:o,...i}){return e.jsx(Te,{className:v.header,children:e.jsxs(Se,{"data-slot":"accordion-trigger",className:y(v.trigger,o),...i,children:[t,e.jsx(ie,{className:v.chevron,"aria-hidden":!0})]})})}a(Z,"AccordionTrigger");function ee({children:t,className:o,...i}){return e.jsx(Ee,{"data-slot":"accordion-content",className:y(v.content,o),...i,children:e.jsx("div",{className:v.contentInner,children:t})})}a(ee,"AccordionContent");H.__docgenInfo={description:`Lista de seções que expandem e recolhem (Radix Accordion), no padrão shadcn.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Root>} props - Props do Radix \`Accordion.Root\` (\`type\`, \`collapsible\`, \`value\`…).
@returns {React.ReactElement} O accordion.

@example
<Accordion type="single" collapsible>
  <AccordionItem value="a">
    <AccordionTrigger>Pergunta</AccordionTrigger>
    <AccordionContent>Resposta</AccordionContent>
  </AccordionItem>
</Accordion>`,methods:[],displayName:"Accordion"};ee.__docgenInfo={description:`Conteúdo da seção, animado ao abrir e fechar.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Content>} props - Props do Radix \`Accordion.Content\`.
@returns {React.ReactElement} O conteúdo.
@example
<AccordionContent>Resposta</AccordionContent>`,methods:[],displayName:"AccordionContent"};X.__docgenInfo={description:`Uma seção do accordion.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Item>} props - Props do Radix \`Accordion.Item\` (\`value\` obrigatório).
@returns {React.ReactElement} O item.
@example
<AccordionItem value="a">…</AccordionItem>`,methods:[],displayName:"AccordionItem"};Z.__docgenInfo={description:`Botão que abre e fecha a seção, com chevron.

@component
@param {React.ComponentProps<typeof AccordionPrimitive.Trigger>} props - Props do Radix \`Accordion.Trigger\`.
@returns {React.ReactElement} O cabeçalho com o botão.
@example
<AccordionTrigger>Pergunta</AccordionTrigger>`,methods:[],displayName:"AccordionTrigger"};const co={title:"Components/general/Accordion",component:H,tags:["autodocs"]},b=a(()=>{const t=[{question:"Product Information",answer:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"Our flagship product combines cutting-edge technology with sleek design. Built with premium materials, it offers unparalleled performance and reliability."}),e.jsx("p",{children:"Key features include advanced processing capabilities, and an intuitive user interface designed for both beginners and experts."})]})},{question:"Shipping Details",answer:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"We offer worldwide shipping through trusted courier partners. Standard delivery takes 3-5 business days, while express shipping ensures delivery within 1-2 business days."}),e.jsx("p",{children:"All orders are carefully packaged and fully insured. Track your shipment in real-time through our dedicated tracking portal."})]})},{question:"Return Policy",answer:e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"We stand behind our products with a comprehensive 30-day return policy. If you're not completely satisfied, simply return the item in its original condition."}),e.jsx("p",{children:"Our hassle-free return process includes free return shipping and full refunds processed within 48 hours of receiving the returned item."})]})}];return e.jsx(H,{type:"single",collapsible:!0,className:"w-full",defaultValue:"item-0",children:t.map(({question:o,answer:i},n)=>e.jsxs(X,{value:`item-${n}`,children:[e.jsx(Z,{children:o}),e.jsx(ee,{className:"flex flex-col gap-4 text-balance",children:i})]},n))})},"Default");b.__docgenInfo={description:"",methods:[],displayName:"Default"};var z,W,B;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`() => {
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
}`,...(B=(W=b.parameters)==null?void 0:W.docs)==null?void 0:B.source}}};const ao=["Default"];export{b as Default,ao as __namedExportsOrder,co as default};
