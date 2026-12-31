var w=Object.defineProperty;var s=(_,k)=>w(_,"name",{value:k,configurable:!0});import{j as r}from"./jsx-runtime-CI4hjjks.js";import{B as i}from"./index-0JKWWUE9.js";import{K as e,a as c}from"./index-zpgda96b.js";import{c as d}from"./createLucideIcon-BG9rLDXY.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./index-BKa2ZyKm.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["path",{d:"M9 13a1 1 0 0 0-1-1H5.061a1 1 0 0 1-.75-1.811l6.836-6.835a1.207 1.207 0 0 1 1.707 0l6.835 6.835a1 1 0 0 1-.75 1.811H16a1 1 0 0 0-1 1v6a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z",key:"lh0v7k"}]],A=d("arrow-big-up",I);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]],H=d("command",D);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],z=d("corner-down-left",U),V={title:"Components/general/Kbd",component:e,tags:["autodocs"],argTypes:{children:{control:"text",description:"Tecla exibida (texto ou ícone)"}}},t={args:{children:"Esc"}},a={render:s(()=>r.jsxs("div",{style:{display:"flex",gap:8},children:[r.jsx(e,{children:r.jsx(H,{role:"img","aria-label":"Command"})}),r.jsx(e,{children:r.jsx(A,{role:"img","aria-label":"Shift"})}),r.jsx(e,{children:r.jsx(z,{role:"img","aria-label":"Enter"})})]}),"render")},n={render:s(()=>r.jsxs("div",{style:{display:"grid",gap:12,fontSize:"var(--text-sm)"},children:[r.jsxs(c,{children:[r.jsx(e,{children:"⌘"}),r.jsx(e,{children:"⇧"}),r.jsx(e,{children:"⌥"}),r.jsx(e,{children:"⌃"})]}),r.jsxs("p",{children:["Use"," ",r.jsxs(c,{children:[r.jsx(e,{children:"Ctrl"}),r.jsx("span",{children:"+"}),r.jsx(e,{children:"B"})]})," ","para abrir e fechar a barra lateral."]})]}),"render")},o={render:s(()=>r.jsxs("div",{style:{display:"flex",gap:8},children:[r.jsxs(i,{variant:"outline",children:["Aceitar ",r.jsx(e,{children:"⏎"})]}),r.jsxs(i,{variant:"outline",children:["Cancelar ",r.jsx(e,{children:"Esc"})]})]}),"render")};var l,p,m;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    children: "Esc"
  }
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var b,u,h,x,K;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8
  }}>
      <Kbd>
        <CommandIcon role="img" aria-label="Command" />
      </Kbd>
      <Kbd>
        <ArrowBigUpIcon role="img" aria-label="Shift" />
      </Kbd>
      <Kbd>
        <CornerDownLeftIcon role="img" aria-label="Enter" />
      </Kbd>
    </div>
}`,...(h=(u=a.parameters)==null?void 0:u.docs)==null?void 0:h.source},description:{story:"Ícones no lugar do texto.",...(K=(x=a.parameters)==null?void 0:x.docs)==null?void 0:K.description}}};var g,j,f,v,y;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "grid",
    gap: 12,
    fontSize: "var(--text-sm)"
  }}>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <p>
        Use{" "}
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>B</Kbd>
        </KbdGroup>{" "}
        para abrir e fechar a barra lateral.
      </p>
    </div>
}`,...(f=(j=n.parameters)==null?void 0:j.docs)==null?void 0:f.source},description:{story:"Atalho com várias teclas usando KbdGroup.",...(y=(v=n.parameters)==null?void 0:v.docs)==null?void 0:y.description}}};var C,B,E,G,S;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    gap: 8
  }}>
      <Button variant="outline">
        Aceitar <Kbd>⏎</Kbd>
      </Button>
      <Button variant="outline">
        Cancelar <Kbd>Esc</Kbd>
      </Button>
    </div>
}`,...(E=(B=o.parameters)==null?void 0:B.docs)==null?void 0:E.source},description:{story:"Dentro de um botão, como dica de atalho.",...(S=(G=o.parameters)==null?void 0:G.docs)==null?void 0:S.description}}};const F=["Default","ComIcone","Grupo","EmBotao"];export{a as ComIcone,t as Default,o as EmBotao,n as Grupo,F as __namedExportsOrder,V as default};
