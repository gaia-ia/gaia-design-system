var w=Object.defineProperty;var a=(r,l)=>w(r,"name",{value:l,configurable:!0});import{j as o}from"./jsx-runtime-CI4hjjks.js";import{D as q,a as B,b as f,c as T,d as F,e as v,f as E,g as y}from"./index-EFiN3kUk.js";import{B as e}from"./index-DuU9YlST.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./portalContainer-B83ki3VO.js";import"./x-Djq5NFJc.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-CsIdF94y.js";import"./index-DkaQ5Psy.js";import"./index-Is_GtufT.js";import"./index-Dmcs-aFu.js";import"./index-CRXplATn.js";import"./index-LmH21IaA.js";import"./index-DwpnCU7Y.js";import"./index-DarWrmAx.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-eiDu6-Zx.js";import"./index-Eixs7D3d.js";import"./index-CtjSdJy4.js";import"./index-BfzjeOFm.js";import"./index-CRqn7NKM.js";import"./index-BbUaxElA.js";const L=a(({title:r="Título do Dialog",description:l="Descrição do dialog vai aqui.",showCloseButton:N=!0,hasFooter:S=!0})=>o.jsxs(q,{children:[o.jsx(B,{asChild:!0,children:o.jsx(e,{children:"Abrir Dialog"})}),o.jsxs(f,{showCloseButton:N,children:[o.jsxs(T,{children:[o.jsx(F,{children:r}),o.jsx(v,{children:l})]}),o.jsx("p",{children:"Conteúdo principal do dialog."}),S&&o.jsxs(E,{children:[o.jsx(e,{children:"Confirmar"}),o.jsx(y,{asChild:!0,children:o.jsx(e,{variant:"secondary",children:"Cancelar"})})]})]})]}),"DialogExample"),so={title:"Components/general/Dialog",component:L,tags:["autodocs"],argTypes:{title:{control:"text",description:"Título exibido no cabeçalho do dialog"},description:{control:"text",description:"Descrição exibida abaixo do título"},showCloseButton:{control:"boolean",description:"Se deve exibir o botão de fechar no canto superior direito"},hasFooter:{control:"boolean",description:"Se deve exibir o rodapé com botões de ação"}}},i={args:{title:"Título do Dialog",description:"Descrição do dialog vai aqui.",showCloseButton:!0,hasFooter:!0}},t={args:{title:"Dialog sem Botão de Fechar",description:"Este dialog não possui o ícone de fechar no canto.",showCloseButton:!1,hasFooter:!0}},s={args:{title:"Dialog sem Rodapé",description:"Este dialog não possui botões de ação no rodapé.",showCloseButton:!0,hasFooter:!1}},n={render:a(()=>o.jsxs(q,{children:[o.jsx(B,{asChild:!0,children:o.jsx(e,{children:"Abrir Dialog"})}),o.jsxs(f,{children:[o.jsxs(T,{children:[o.jsx(F,{children:"Dialog com Conteúdo Longo"}),o.jsx(v,{children:"Este dialog demonstra como o componente se comporta com bastante conteúdo."})]}),o.jsxs("div",{children:[o.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl."}),o.jsx("p",{style:{marginTop:"12px"},children:"Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget nisl."}),o.jsx("p",{style:{marginTop:"12px"},children:"Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."})]}),o.jsxs(E,{children:[o.jsx(e,{children:"Confirmar"}),o.jsx(y,{asChild:!0,children:o.jsx(e,{variant:"secondary",children:"Cancelar"})})]})]})]}),"render")};var c,d,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    title: "Título do Dialog",
    description: "Descrição do dialog vai aqui.",
    showCloseButton: true,
    hasFooter: true
  }
}`,...(u=(d=i.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};var m,g,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    title: "Dialog sem Botão de Fechar",
    description: "Este dialog não possui o ícone de fechar no canto.",
    showCloseButton: false,
    hasFooter: true
  }
}`,...(p=(g=t.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var h,D,x;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    title: "Dialog sem Rodapé",
    description: "Este dialog não possui botões de ação no rodapé.",
    showCloseButton: true,
    hasFooter: false
  }
}`,...(x=(D=s.parameters)==null?void 0:D.docs)==null?void 0:x.source}}};var C,j,b;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <Dialog>
      <DialogTrigger asChild>
        <Button>Abrir Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog com Conteúdo Longo</DialogTitle>
          <DialogDescription>
            Este dialog demonstra como o componente se comporta com bastante
            conteúdo.
          </DialogDescription>
        </DialogHeader>
        <div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl, eget
            ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies
            ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl eget
            nisl.
          </p>
          <p style={{
          marginTop: "12px"
        }}>
            Nullam auctor, nisl eget ultricies ultrices, nisl nisl aliquet nisl,
            eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget
            ultricies ultrices, nisl nisl aliquet nisl, eget ultricies nisl nisl
            eget nisl.
          </p>
          <p style={{
          marginTop: "12px"
        }}>
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
            nisi ut aliquip ex ea commodo consequat.
          </p>
        </div>
        <DialogFooter>
          <Button>Confirmar</Button>
          <DialogClose asChild>
            <Button variant="secondary">Cancelar</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
}`,...(b=(j=n.parameters)==null?void 0:j.docs)==null?void 0:b.source}}};const no=["Default","WithoutCloseButton","WithoutFooter","LongContent"];export{i as Default,n as LongContent,t as WithoutCloseButton,s as WithoutFooter,no as __namedExportsOrder,so as default};
