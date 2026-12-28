var F=Object.defineProperty;var a=(o,n)=>F(o,"name",{value:n,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{R as i}from"./index-BTKtewIM.js";const z=[{title:"Base",description:"Fundo da página e superfícies.",tokens:[{name:"--background",use:"Fundo da página"},{name:"--card",use:"Cards e painéis"},{name:"--popover",use:"Menus, popovers, selects e diálogos"},{name:"--muted",use:"Fundos discretos"}]},{title:"Primária",description:"Ação principal (bronze): botão, item ativo, marcado.",tokens:[{name:"--primary",use:"Botão principal, marcado, ligado"},{name:"--primary-hover",use:"Hover do botão principal"},{name:"--primary-foreground",use:"Texto sobre a primária"},{name:"--primary-soft",use:"Seleção e destaque leve"},{name:"--primary-soft-foreground",use:"Texto sobre o suave"}]},{title:"Neutros de ação",description:"Botão secundário, controles e hover de listas.",tokens:[{name:"--secondary",use:"Botão secundário, trilhos, chips"},{name:"--secondary-hover",use:"Hover do secundário"},{name:"--secondary-foreground",use:"Texto sobre o secundário"},{name:"--accent",use:"Hover de item de menu e de linha"},{name:"--accent-foreground",use:"Texto sobre o accent"}]},{title:"Bordas e foco",description:"Divisórias, contorno dos campos (3:1) e anel de foco.",tokens:[{name:"--border",use:"Divisórias, cards, tabelas"},{name:"--input",use:"Borda dos campos"},{name:"--input-hover",use:"Borda dos campos no hover"},{name:"--ring",use:"Anel de foco"}]},{title:"Destrutivo",description:"Ações que apagam ou desfazem, e erros.",tokens:[{name:"--destructive",use:"Botão destrutivo, erro em campo"},{name:"--destructive-foreground",use:"Texto sobre o destrutivo"},{name:"--destructive-soft",use:"Fundo de alerta de erro"},{name:"--destructive-soft-foreground",use:"Texto do alerta"}]},{title:"Sidebar",description:"A navegação lateral tem tokens próprios.",tokens:[{name:"--sidebar",use:"Fundo"},{name:"--sidebar-foreground",use:"Texto"},{name:"--sidebar-primary",use:"Item ativo"},{name:"--sidebar-accent",use:"Hover de item"},{name:"--sidebar-border",use:"Borda"}]}],g=[{name:"--foreground-strong",use:"Títulos, item ativo, número em destaque",style:{fontSize:"var(--text-xl)",fontWeight:600}},{name:"--foreground",use:"Texto corrido, valor de campo, botão",style:{fontSize:"var(--text-base)"}},{name:"--foreground-soft",use:"Descrição e subtítulo, abaixo de um título",style:{fontSize:"var(--text-sm)"}},{name:"--muted-foreground",use:"Legenda, dica, placeholder, cabeçalho de tabela",style:{fontSize:"var(--text-xs)"}},{name:"--foreground-subtle",use:"Só ícone decorativo e separador, não texto",style:{fontSize:"var(--text-xs)"}}],R=["success","warning","info","destructive"],C=[1,2,3,4,5],A=["xs","sm","md","lg","xl","2xl","full"],W=["xs","sm","md","lg","xl"],B=["xs","sm","base","lg","xl","2xl","3xl","4xl","5xl"],D=a(o=>{var r;const n=((r=o.match(/\d+(\.\d+)?/g))==null?void 0:r.map(Number))??[];return n.length<3?"":`#${n.slice(0,3).map(t=>Math.round(t).toString(16).padStart(2,"0")).join("")}`},"toHex"),H=a((o,n)=>{const r=a(l=>{const[d,p,x]=(l.match(/\d+(\.\d+)?/g)??[]).map($=>{const h=Number($)/255;return h<=.04045?h/12.92:((h+.055)/1.055)**2.4});return .2126*d+.7152*p+.0722*x},"luminance"),[t,u]=[r(o),r(n)].sort((l,d)=>l-d);return(u+.05)/(t+.05)},"contrast"),q=a(()=>{const o=i.useRef(null),[n,r]=i.useState("");return i.useEffect(()=>{const t=requestAnimationFrame(()=>{o.current&&r(D(getComputedStyle(o.current).backgroundColor))});return()=>cancelAnimationFrame(t)}),{ref:o,hex:n}},"useResolvedHex"),O=a(o=>{var n;(n=navigator.clipboard)==null||n.writeText(o).catch(()=>{})},"copy"),s={page:{width:"100%",maxWidth:1080,margin:"0 auto",padding:"40px 32px 64px",color:"var(--foreground)",fontFamily:"var(--font-sans)"},h1:{color:"var(--foreground-strong)",fontFamily:"var(--font-heading)",fontSize:32,fontWeight:600,letterSpacing:-.6,margin:0},lead:{margin:"8px 0 0",fontSize:15,lineHeight:1.6,color:"var(--foreground-soft)",maxWidth:680},h2:{color:"var(--foreground-strong)",fontFamily:"var(--font-heading)",fontSize:20,fontWeight:600,letterSpacing:-.3,margin:"48px 0 4px"},h3:{color:"var(--foreground-strong)",fontFamily:"var(--font-heading)",fontSize:15,fontWeight:600,margin:0},muted:{fontSize:13,lineHeight:1.5,color:"var(--muted-foreground)",margin:"2px 0 0"},card:{border:"1px solid var(--border)",borderRadius:"var(--radius-xl)",background:"var(--card)",overflow:"hidden"},mono:{fontFamily:"var(--font-mono)",fontSize:12},label:{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--muted-foreground)"}},f=a(o=>({display:"grid",gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, ${o}px), 1fr))`,gap:16,marginTop:16}),"grid"),k=a(({cssVar:o,size:n=40})=>{const{ref:r,hex:t}=q();return e.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:4},children:[e.jsx("div",{ref:r,title:t,style:{width:n,height:n,borderRadius:"var(--radius-lg)",background:`var(${o})`,boxShadow:"inset 0 0 0 1px var(--border)"}}),e.jsx("span",{style:s.label,children:t})]})},"Swatch"),I=a(({token:o,last:n})=>{const[r,t]=i.useState(!1);return e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"64px minmax(0, 1fr)",alignItems:"center",gap:16,padding:"12px 20px",borderBottom:n?"none":"1px solid var(--border)"},children:[e.jsx(k,{cssVar:o.name}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("button",{type:"button",onClick:a(()=>{O(`var(${o.name})`),t(!0),window.setTimeout(()=>t(!1),1200)},"onClick"),title:"Copiar var()",style:{...s.mono,padding:"2px 6px",margin:"0 0 4px -6px",border:"none",borderRadius:"var(--radius-sm)",background:"transparent",color:"var(--foreground)",fontWeight:500,cursor:"pointer"},children:r?"copiado ✓":o.name}),e.jsx("div",{style:{fontSize:13,color:"var(--muted-foreground)"},children:o.use})]})]})},"SemanticRow"),E=a(({group:o})=>e.jsxs("section",{style:s.card,children:[e.jsxs("header",{style:{padding:"16px 20px",borderBottom:"1px solid var(--border)"},children:[e.jsx("h3",{style:s.h3,children:o.title}),e.jsx("p",{style:s.muted,children:o.description})]}),o.tokens.map((n,r)=>e.jsx(I,{token:n,last:r===o.tokens.length-1},n.name))]}),"SemanticCard"),_=a(({token:o,last:n})=>{const r=i.useRef(null),[t,u]=i.useState("");return i.useEffect(()=>{const l=requestAnimationFrame(()=>{var p;const d=(p=r.current)==null?void 0:p.closest("section");if(r.current&&d){const x=H(getComputedStyle(r.current).color,getComputedStyle(d).backgroundColor);u(`${x.toFixed(1).replace(".",",")}:1`)}});return()=>cancelAnimationFrame(l)}),e.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"4px 24px",padding:"14px 20px",borderBottom:n?"none":"1px solid var(--border)"},children:[e.jsx("p",{ref:r,style:{...o.style,color:`var(${o.name})`},children:o.use}),e.jsxs("span",{style:s.label,children:[o.name," · ",t]})]})},"TextRow"),y=a(({bg:o,fg:n,label:r})=>e.jsxs("div",{style:{padding:"14px 16px",borderRadius:"var(--radius-lg)",background:`var(${o})`,color:`var(${n})`,boxShadow:"inset 0 0 0 1px var(--border)"},children:[e.jsx("div",{style:{fontSize:14,fontWeight:600},children:r}),e.jsxs("div",{style:{...s.mono,fontSize:11,marginTop:4},children:[o,e.jsx("br",{}),n]})]}),"Pair"),L={title:"Tokens",parameters:{layout:"fullscreen",options:{showPanel:!1},controls:{disable:!0},actions:{disable:!0}}},c=a(()=>e.jsxs("div",{style:s.page,children:[e.jsx("h1",{style:s.h1,children:"Cores"}),e.jsxs("p",{style:s.lead,children:["Tokens no padrão do ",e.jsx("strong",{children:"shadcn/ui"}),": cada cor tem um papel e todo fundo tem um ",e.jsx("code",{style:s.mono,children:"-foreground"})," para o texto. Os valores ficam em ",e.jsx("code",{style:s.mono,children:"@gaia-dev/theme/index.css"}),"; os componentes só leem os tokens, então mudar o visual é mudar esse arquivo. As cores seguem o tema da barra (use ",e.jsx("strong",{children:"Lado a lado"})," para comparar). Clique num nome para copiar o ",e.jsx("code",{style:s.mono,children:"var()"}),"."]}),e.jsx("h2",{style:s.h2,children:"Texto"}),e.jsx("p",{style:s.muted,children:"Do mais forte ao mais fraco. O número é o contraste sobre o card: texto para ler precisa de 4,5:1."}),e.jsx("section",{style:{...s.card,marginTop:16},children:g.map((o,n)=>e.jsx(_,{token:o,last:n===g.length-1},o.name))}),e.jsx("h2",{style:s.h2,children:"Tokens por papel"}),e.jsx("div",{style:f(320),children:z.map(o=>e.jsx(E,{group:o},o.title))}),e.jsx("h2",{style:s.h2,children:"Status"}),e.jsx("p",{style:s.muted,children:"Forte (texto, ícone, preenchimento) e suave (fundo de alerta e badge)."}),e.jsx("div",{style:f(220),children:R.map(o=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx(y,{bg:`--${o}`,fg:`--${o}-foreground`,label:o}),e.jsx(y,{bg:`--${o}-soft`,fg:`--${o}-soft-foreground`,label:`${o} soft`})]},o))}),e.jsx("h2",{style:s.h2,children:"Gráficos"}),e.jsx("p",{style:s.muted,children:"Ordem padrão das séries nos gráficos."}),e.jsx("div",{style:{display:"flex",gap:16,marginTop:12},children:C.map(o=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx(k,{cssVar:`--chart-${o}`,size:48}),e.jsxs("span",{style:s.label,children:["--chart-",o]})]},o))})]}),"Cores"),m=a(()=>e.jsxs("div",{style:s.page,children:[e.jsx("h1",{style:s.h1,children:"Fundamentos"}),e.jsxs("p",{style:s.lead,children:["Raio, sombra e tipografia. Os raios derivam de"," ",e.jsx("code",{style:s.mono,children:"--radius"}),": mude só ele para deixar tudo mais reto ou mais arredondado."]}),e.jsx("h2",{style:s.h2,children:"Raio"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:20,marginTop:16},children:A.map(o=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:72,height:72,background:"var(--primary-soft)",border:"1px solid var(--primary)",borderRadius:`var(--radius-${o})`}}),e.jsxs("span",{style:s.label,children:["--radius-",o]})]},o))}),e.jsx("h2",{style:s.h2,children:"Sombra"}),e.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:24,marginTop:16},children:W.map(o=>e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("div",{style:{width:120,height:72,background:"var(--card)",borderRadius:"var(--radius-lg)",boxShadow:`var(--shadow-${o})`}}),e.jsxs("span",{style:s.label,children:["--shadow-",o]})]},o))}),e.jsx("h2",{style:s.h2,children:"Tipografia"}),e.jsxs("p",{style:s.muted,children:[e.jsx("code",{style:s.mono,children:"--font-sans"})," no corpo,"," ",e.jsx("code",{style:s.mono,children:"--font-heading"})," nos títulos e"," ",e.jsx("code",{style:s.mono,children:"--font-mono"})," em código."]}),e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8,marginTop:16},children:B.map(o=>e.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:16},children:[e.jsxs("span",{style:{...s.label,width:96,flexShrink:0},children:["--text-",o]}),e.jsx("span",{style:{fontSize:`var(--text-${o})`,fontFamily:"var(--font-heading)",lineHeight:"var(--leading-tight)"},children:"Exemplo de título"})]},o))})]}),"Fundamentos");c.__docgenInfo={description:"",methods:[],displayName:"Cores"};m.__docgenInfo={description:"",methods:[],displayName:"Fundamentos"};var v,b,j;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`() => <div style={s.page}>
    <h1 style={s.h1}>Cores</h1>
    <p style={s.lead}>
      Tokens no padrão do <strong>shadcn/ui</strong>: cada cor tem um papel e
      todo fundo tem um <code style={s.mono}>-foreground</code> para o texto. Os
      valores ficam em <code style={s.mono}>@gaia-dev/theme/index.css</code>; os
      componentes só leem os tokens, então mudar o visual é mudar esse arquivo.
      As cores seguem o tema da barra (use <strong>Lado a lado</strong> para
      comparar). Clique num nome para copiar o <code style={s.mono}>var()</code>
      .
    </p>

    <h2 style={s.h2}>Texto</h2>
    <p style={s.muted}>
      Do mais forte ao mais fraco. O número é o contraste sobre o card: texto
      para ler precisa de 4,5:1.
    </p>
    <section style={{
    ...s.card,
    marginTop: 16
  }}>
      {textScale.map((token, i) => <TextRow key={token.name} token={token} last={i === textScale.length - 1} />)}
    </section>

    <h2 style={s.h2}>Tokens por papel</h2>
    <div style={grid(320)}>
      {semanticGroups.map(group => <SemanticCard key={group.title} group={group} />)}
    </div>

    <h2 style={s.h2}>Status</h2>
    <p style={s.muted}>
      Forte (texto, ícone, preenchimento) e suave (fundo de alerta e badge).
    </p>
    <div style={grid(220)}>
      {statuses.map(name => <div key={name} style={{
      display: "flex",
      flexDirection: "column",
      gap: 8
    }}>
          <Pair bg={\`--\${name}\`} fg={\`--\${name}-foreground\`} label={name} />
          <Pair bg={\`--\${name}-soft\`} fg={\`--\${name}-soft-foreground\`} label={\`\${name} soft\`} />
        </div>)}
    </div>

    <h2 style={s.h2}>Gráficos</h2>
    <p style={s.muted}>Ordem padrão das séries nos gráficos.</p>
    <div style={{
    display: "flex",
    gap: 16,
    marginTop: 12
  }}>
      {charts.map(n => <div key={n} style={{
      textAlign: "center"
    }}>
          <Swatch cssVar={\`--chart-\${n}\`} size={48} />
          <span style={s.label}>--chart-{n}</span>
        </div>)}
    </div>
  </div>`,...(j=(b=c.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};var S,T,w;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`() => <div style={s.page}>
    <h1 style={s.h1}>Fundamentos</h1>
    <p style={s.lead}>
      Raio, sombra e tipografia. Os raios derivam de{" "}
      <code style={s.mono}>--radius</code>: mude só ele para deixar tudo mais
      reto ou mais arredondado.
    </p>

    <h2 style={s.h2}>Raio</h2>
    <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: 20,
    marginTop: 16
  }}>
      {radii.map(r => <div key={r} style={{
      textAlign: "center"
    }}>
          <div style={{
        width: 72,
        height: 72,
        background: "var(--primary-soft)",
        border: "1px solid var(--primary)",
        borderRadius: \`var(--radius-\${r})\`
      }} />
          <span style={s.label}>--radius-{r}</span>
        </div>)}
    </div>

    <h2 style={s.h2}>Sombra</h2>
    <div style={{
    display: "flex",
    flexWrap: "wrap",
    gap: 24,
    marginTop: 16
  }}>
      {shadows.map(sh => <div key={sh} style={{
      textAlign: "center"
    }}>
          <div style={{
        width: 120,
        height: 72,
        background: "var(--card)",
        borderRadius: "var(--radius-lg)",
        boxShadow: \`var(--shadow-\${sh})\`
      }} />
          <span style={s.label}>--shadow-{sh}</span>
        </div>)}
    </div>

    <h2 style={s.h2}>Tipografia</h2>
    <p style={s.muted}>
      <code style={s.mono}>--font-sans</code> no corpo,{" "}
      <code style={s.mono}>--font-heading</code> nos títulos e{" "}
      <code style={s.mono}>--font-mono</code> em código.
    </p>
    <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginTop: 16
  }}>
      {sizes.map(size => <div key={size} style={{
      display: "flex",
      alignItems: "baseline",
      gap: 16
    }}>
          <span style={{
        ...s.label,
        width: 96,
        flexShrink: 0
      }}>
            --text-{size}
          </span>
          <span style={{
        fontSize: \`var(--text-\${size})\`,
        fontFamily: "var(--font-heading)",
        lineHeight: "var(--leading-tight)"
      }}>
            Exemplo de título
          </span>
        </div>)}
    </div>
  </div>`,...(w=(T=m.parameters)==null?void 0:T.docs)==null?void 0:w.source}}};const V=["Cores","Fundamentos"];export{c as Cores,m as Fundamentos,V as __namedExportsOrder,L as default};
