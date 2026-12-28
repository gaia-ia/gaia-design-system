var J=Object.defineProperty;var n=(l,H)=>J(l,"name",{value:H,configurable:!0});import{j as a}from"./jsx-runtime-CI4hjjks.js";import{A as t,a as e,b as r,c as P,d as T,e as Q}from"./index-xGfgZpNP.js";import"./index-BTKtewIM.js";import"./clsx-DBe7CcG5.js";import"./index-Dmcs-aFu.js";import"./index-eiDu6-Zx.js";import"./index-LmH21IaA.js";import"./index-CyvmFZYu.js";import"./index-CX8MsQtg.js";import"./index-Is_GtufT.js";import"./index-DcRoteZV.js";const U="_panel_4io3j_6",V={panel:U},s={woman:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",man:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",person:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80"},X=n(l=>a.jsx("div",{className:V.panel,children:a.jsx(l,{})}),"AvatarDecorator"),ia={title:"Components/general/Avatar",component:t,tags:["autodocs"],decorators:[X],argTypes:{size:{options:["default","sm","lg"],control:{type:"radio"},description:"Tamanho do avatar"},children:{control:!1,description:"Conteúdo interno do avatar"}}},o={args:{size:"default",children:a.jsxs(a.Fragment,{children:[a.jsx(e,{src:s.woman,alt:"Olivia Rhye"}),a.jsx(r,{children:"OR"})]})}},c={args:{size:"sm",children:a.jsxs(a.Fragment,{children:[a.jsx(e,{src:s.man,alt:"Noah Kim"}),a.jsx(r,{children:"NK"})]})}},i={args:{size:"lg",children:a.jsxs(a.Fragment,{children:[a.jsx(e,{src:s.person,alt:"Sophia Lee"}),a.jsx(r,{children:"SL"})]})}},m={args:{size:"default",children:a.jsx(r,{children:"ER"})}},d={args:{size:"default",children:a.jsxs(a.Fragment,{children:[a.jsx(e,{src:"https://invalid-url/avatar.png",alt:"Broken avatar"}),a.jsx(r,{children:"BR"})]})}},v={render:n(l=>a.jsxs(t,{...l,children:[a.jsx(e,{src:s.woman,alt:"Emma Wilson"}),a.jsx(r,{children:"EW"}),a.jsx(P,{})]}),"render"),args:{size:"default"}},p={render:n(()=>a.jsxs(T,{children:[a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.woman,alt:"Olivia Rhye"}),a.jsx(r,{children:"OR"})]}),a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.man,alt:"Noah Kim"}),a.jsx(r,{children:"NK"})]}),a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.person,alt:"Sophia Lee"}),a.jsx(r,{children:"SL"})]})]}),"render")},g={render:n(()=>a.jsxs(T,{children:[a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.woman,alt:"Olivia Rhye"}),a.jsx(r,{children:"OR"})]}),a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.man,alt:"Noah Kim"}),a.jsx(r,{children:"NK"})]}),a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.person,alt:"Sophia Lee"}),a.jsx(r,{children:"SL"})]}),a.jsx(Q,{children:"+4"})]}),"render")},u={render:n(()=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[a.jsxs(t,{size:"sm",children:[a.jsx(e,{src:s.woman,alt:"Small avatar"}),a.jsx(r,{children:"SM"})]}),a.jsxs(t,{size:"default",children:[a.jsx(e,{src:s.man,alt:"Default avatar"}),a.jsx(r,{children:"DF"})]}),a.jsxs(t,{size:"lg",children:[a.jsx(e,{src:s.person,alt:"Large avatar"}),a.jsx(r,{children:"LG"})]})]}),"render")};var A,h,x;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    size: "default",
    children: <>
        <AvatarImage src={avatarImages.woman} alt="Olivia Rhye" />
        <AvatarFallback>OR</AvatarFallback>
      </>
  }
}`,...(x=(h=o.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var j,f,F;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    size: "sm",
    children: <>
        <AvatarImage src={avatarImages.man} alt="Noah Kim" />
        <AvatarFallback>NK</AvatarFallback>
      </>
  }
}`,...(F=(f=c.parameters)==null?void 0:f.docs)==null?void 0:F.source}}};var k,b,z;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    size: "lg",
    children: <>
        <AvatarImage src={avatarImages.person} alt="Sophia Lee" />
        <AvatarFallback>SL</AvatarFallback>
      </>
  }
}`,...(z=(b=i.parameters)==null?void 0:b.docs)==null?void 0:z.source}}};var I,S,L;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    size: "default",
    children: <AvatarFallback>ER</AvatarFallback>
  }
}`,...(L=(S=m.parameters)==null?void 0:S.docs)==null?void 0:L.source}}};var R,w,G;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    size: "default",
    children: <>
        <AvatarImage src="https://invalid-url/avatar.png" alt="Broken avatar" />
        <AvatarFallback>BR</AvatarFallback>
      </>
  }
}`,...(G=(w=d.parameters)==null?void 0:w.docs)==null?void 0:G.source}}};var y,N,O;v.parameters={...v.parameters,docs:{...(y=v.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: args => <Avatar {...args}>
      <AvatarImage src={avatarImages.woman} alt="Emma Wilson" />
      <AvatarFallback>EW</AvatarFallback>
      <AvatarBadge />
    </Avatar>,
  args: {
    size: "default"
  }
}`,...(O=(N=v.parameters)==null?void 0:N.docs)==null?void 0:O.source}}};var K,B,C;p.parameters={...p.parameters,docs:{...(K=p.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => <AvatarGroup>
      <Avatar size="default">
        <AvatarImage src={avatarImages.woman} alt="Olivia Rhye" />
        <AvatarFallback>OR</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.man} alt="Noah Kim" />
        <AvatarFallback>NK</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.person} alt="Sophia Lee" />
        <AvatarFallback>SL</AvatarFallback>
      </Avatar>
    </AvatarGroup>
}`,...(C=(B=p.parameters)==null?void 0:B.docs)==null?void 0:C.source}}};var E,W,D;g.parameters={...g.parameters,docs:{...(E=g.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <AvatarGroup>
      <Avatar size="default">
        <AvatarImage src={avatarImages.woman} alt="Olivia Rhye" />
        <AvatarFallback>OR</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.man} alt="Noah Kim" />
        <AvatarFallback>NK</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.person} alt="Sophia Lee" />
        <AvatarFallback>SL</AvatarFallback>
      </Avatar>

      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
}`,...(D=(W=g.parameters)==null?void 0:W.docs)==null?void 0:D.source}}};var _,q,M;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    alignItems: "center",
    gap: "16px"
  }}>
      <Avatar size="sm">
        <AvatarImage src={avatarImages.woman} alt="Small avatar" />
        <AvatarFallback>SM</AvatarFallback>
      </Avatar>

      <Avatar size="default">
        <AvatarImage src={avatarImages.man} alt="Default avatar" />
        <AvatarFallback>DF</AvatarFallback>
      </Avatar>

      <Avatar size="lg">
        <AvatarImage src={avatarImages.person} alt="Large avatar" />
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
    </div>
}`,...(M=(q=u.parameters)==null?void 0:q.docs)==null?void 0:M.source}}};const ma=["Default","Small","Large","Fallback","BrokenImage","WithBadge","Group","GroupWithCount","SizesComparison"];export{d as BrokenImage,o as Default,m as Fallback,p as Group,g as GroupWithCount,i as Large,u as SizesComparison,c as Small,v as WithBadge,ma as __namedExportsOrder,ia as default};
