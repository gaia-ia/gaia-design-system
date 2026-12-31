var sn=Object.defineProperty;var r=(s,u)=>sn(s,"name",{value:u,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{B as t}from"./index-0JKWWUE9.js";import{D as d,a as i,b as a,c,d as o,e as nn,f as e,g as tn,h as dn,i as an,j as p,k as P,l as un,m as v}from"./index-CW18U94e.js";import{g as cn}from"./portalContainer-G--ASSoU.js";import{r as l}from"./index-BTKtewIM.js";import{U as m,C as T}from"./user-CsFeBQJ_.js";import{S,T as pn,U as ln,M as mn,C as hn}from"./user-plus-4eUNsF-x.js";import{L as g}from"./log-out-BOnzklNd.js";import{M as xn}from"./mail-wPEcwW-q.js";import"./clsx-DBe7CcG5.js";import"./createLucideIcon-BG9rLDXY.js";import"./index-BKa2ZyKm.js";import"./menu.module-DKtuMraG.js";import"./array-C4T5nVsL.js";import"./dom-D5clMmLg.js";import"./index-Dpt15Cmv.js";import"./index-Bnli3EYL.js";import"./index-CVxSsH6X.js";import"./index-BbBQQHoS.js";import"./index-Yi2WvacX.js";import"./index-DnXgWLmA.js";import"./index-CX8MsQtg.js";import"./index-zmhDRtRR.js";import"./aria-hidden-CSB5n4lA.js";import"./index-DyE7fsaP.js";import"./index-DSo5zP-6.js";import"./index-cIs0y0zf.js";import"./index-CO05WqVn.js";import"./index-rGLrgXZg.js";import"./index-7rdC2_fx.js";import"./index-Dnsu9ash.js";import"./chevron-right-CpL6gCZO.js";import"./check-zsCJ3mx7.js";import"./circle-3tYPEzNW.js";const Mn="_wrapper_16l3r_1",Dn="_dark_16l3r_6",wn="_light_16l3r_7",en={wrapper:Mn,dark:Dn,light:wn},k=r(({theme:s,children:u})=>{const[b,f]=l.useState(null);return n.jsx(cn,{value:b,children:n.jsx("div",{ref:f,className:en[s],children:u})})},"ThemePanel"),jn=r(s=>n.jsxs("div",{className:en.wrapper,children:[n.jsx(k,{theme:"dark",children:n.jsx(s,{})}),n.jsx(k,{theme:"light",children:n.jsx(s,{})})]}),"DropdownMenuDecorator"),Cn=r(()=>n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Abrir Menu"})}),n.jsxs(a,{children:[n.jsx(c,{children:"Minha Conta"}),n.jsx(o,{}),n.jsxs(nn,{children:[n.jsxs(e,{children:[n.jsx(m,{}),"Perfil"]}),n.jsxs(e,{children:[n.jsx(T,{}),"Faturamento"]}),n.jsxs(e,{children:[n.jsx(S,{}),"Configurações"]})]}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(g,{}),"Sair"]})]})]}),"DropdownMenuExample"),se={title:"Components/general/DropdownMenu",component:Cn,tags:["autodocs"],decorators:[jn]},h={},x={render:r(()=>n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Inset"})}),n.jsxs(a,{children:[n.jsx(c,{inset:!0,children:"Minha Conta"}),n.jsx(o,{}),n.jsx(e,{inset:!0,children:"Perfil"}),n.jsx(e,{inset:!0,children:"Faturamento"}),n.jsx(e,{inset:!0,children:"Configurações"}),n.jsx(o,{}),n.jsx(e,{inset:!0,children:"Sair"})]})]}),"render")},M={render:r(()=>n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Destrutivo"})}),n.jsxs(a,{children:[n.jsx(c,{children:"Conta"}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(m,{}),"Perfil"]}),n.jsxs(e,{children:[n.jsx(S,{}),"Configurações"]}),n.jsx(o,{}),n.jsxs(e,{variant:"destructive",children:[n.jsx(pn,{}),"Excluir conta"]})]})]}),"render")},In=r(()=>{const[s,u]=l.useState(!0),[b,f]=l.useState(!1),[rn,on]=l.useState(!0);return n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Checkboxes"})}),n.jsxs(a,{children:[n.jsx(c,{children:"Visibilidade"}),n.jsx(o,{}),n.jsx(P,{checked:s,onCheckedChange:u,children:"Exibir status"}),n.jsx(P,{checked:b,onCheckedChange:f,children:"Exibir painel lateral"}),n.jsx(P,{checked:rn,onCheckedChange:on,children:"Exibir atividade recente"})]})]})},"CheckboxExample"),D={render:r(()=>n.jsx(In,{}),"render")},Sn=r(()=>{const[s,u]=l.useState("system");return n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Rádio"})}),n.jsxs(a,{children:[n.jsx(c,{children:"Tema"}),n.jsx(o,{}),n.jsxs(un,{value:s,onValueChange:u,children:[n.jsx(v,{value:"light",children:"Claro"}),n.jsx(v,{value:"dark",children:"Escuro"}),n.jsx(v,{value:"system",children:"Sistema"})]})]})]})},"RadioExample"),w={render:r(()=>n.jsx(Sn,{}),"render")},j={render:r(()=>n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Sub-menu"})}),n.jsxs(a,{children:[n.jsxs(nn,{children:[n.jsxs(e,{children:[n.jsx(m,{}),"Perfil"]}),n.jsxs(tn,{children:[n.jsxs(dn,{children:[n.jsx(ln,{}),"Convidar usuários"]}),n.jsxs(an,{children:[n.jsxs(e,{children:[n.jsx(xn,{}),"Por e-mail"]}),n.jsxs(e,{children:[n.jsx(mn,{}),"Por mensagem"]}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(hn,{}),"Mais opções"]})]})]})]}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(g,{}),"Sair"]})]})]}),"render")},C={render:r(()=>n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Atalhos"})}),n.jsxs(a,{children:[n.jsxs(e,{children:[n.jsx(m,{}),"Perfil",n.jsx(p,{children:"⇧⌘P"})]}),n.jsxs(e,{children:[n.jsx(T,{}),"Faturamento",n.jsx(p,{children:"⌘B"})]}),n.jsxs(e,{children:[n.jsx(S,{}),"Configurações",n.jsx(p,{children:"⌘S"})]}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(g,{}),"Sair",n.jsx(p,{children:"⇧⌘Q"})]})]})]}),"render")},I={render:r(()=>n.jsxs(d,{children:[n.jsx(i,{asChild:!0,children:n.jsx(t,{children:"Com Itens Desabilitados"})}),n.jsxs(a,{children:[n.jsx(c,{children:"Conta"}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(m,{}),"Perfil"]}),n.jsxs(e,{disabled:!0,children:[n.jsx(T,{}),"Faturamento",n.jsx(p,{children:"⌘B"})]}),n.jsxs(e,{disabled:!0,children:[n.jsx(S,{}),"Configurações"]}),n.jsx(o,{}),n.jsxs(e,{children:[n.jsx(g,{}),"Sair"]})]})]}),"render")};var B,E,W;h.parameters={...h.parameters,docs:{...(B=h.parameters)==null?void 0:B.docs,source:{originalSource:"{}",...(W=(E=h.parameters)==null?void 0:E.docs)==null?void 0:W.source}}};var L,_,U;x.parameters={...x.parameters,docs:{...(L=x.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Inset</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel inset>Minha Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>Perfil</DropdownMenuItem>
        <DropdownMenuItem inset>Faturamento</DropdownMenuItem>
        <DropdownMenuItem inset>Configurações</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem inset>Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...(U=(_=x.parameters)==null?void 0:_.docs)==null?void 0:U.source}}};var R,F,A;M.parameters={...M.parameters,docs:{...(R=M.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Destrutivo</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserIcon />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings2Icon />
          Configurações
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Excluir conta
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...(A=(F=M.parameters)==null?void 0:F.docs)==null?void 0:A.source}}};var O,y,G;D.parameters={...D.parameters,docs:{...(O=D.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <CheckboxExample />
}`,...(G=(y=D.parameters)==null?void 0:y.docs)==null?void 0:G.source}}};var q,N,Q;w.parameters={...w.parameters,docs:{...(q=w.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <RadioExample />
}`,...(Q=(N=w.parameters)==null?void 0:N.docs)==null?void 0:Q.source}}};var V,z,H;j.parameters={...j.parameters,docs:{...(V=j.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Sub-menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <UserIcon />
            Perfil
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <UserPlusIcon />
              Convidar usuários
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem>
                <MailIcon />
                Por e-mail
              </DropdownMenuItem>
              <DropdownMenuItem>
                <MessageSquareIcon />
                Por mensagem
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <PlusCircleIcon />
                Mais opções
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...(H=(z=j.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};var J,K,X;C.parameters={...C.parameters,docs:{...(J=C.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Atalhos</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />
          Perfil
          <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CreditCardIcon />
          Faturamento
          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings2Icon />
          Configurações
          <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sair
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...(X=(K=C.parameters)==null?void 0:K.docs)==null?void 0:X.source}}};var Y,Z,$;I.parameters={...I.parameters,docs:{...(Y=I.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: () => <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>Com Itens Desabilitados</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <UserIcon />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <CreditCardIcon />
          Faturamento
          <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <Settings2Icon />
          Configurações
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOutIcon />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
}`,...($=(Z=I.parameters)==null?void 0:Z.docs)==null?void 0:$.source}}};const te=["Default","WithInset","WithDestructive","WithCheckboxItems","WithRadioItems","WithSubMenu","WithShortcuts","WithDisabledItems"];export{h as Default,D as WithCheckboxItems,M as WithDestructive,I as WithDisabledItems,x as WithInset,w as WithRadioItems,C as WithShortcuts,j as WithSubMenu,te as __namedExportsOrder,se as default};
