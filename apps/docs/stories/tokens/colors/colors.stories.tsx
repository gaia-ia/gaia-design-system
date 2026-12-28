import { Meta } from "@storybook/react";
import React from "react";

type SemanticToken = { name: string; use: string };
type SemanticGroup = {
  title: string;
  description: string;
  tokens: SemanticToken[];
};

// Tokens por papel, no padrão do shadcn/ui. Todo fundo tem um `-foreground`.
const semanticGroups: SemanticGroup[] = [
  {
    title: "Base",
    description: "Fundo da página e superfícies.",
    tokens: [
      { name: "--background", use: "Fundo da página" },
      { name: "--card", use: "Cards e painéis" },
      { name: "--popover", use: "Menus, popovers, selects e diálogos" },
      { name: "--muted", use: "Fundos discretos" },
    ],
  },
  {
    title: "Primária",
    description: "Ação principal (bronze): botão, item ativo, marcado.",
    tokens: [
      { name: "--primary", use: "Botão principal, marcado, ligado" },
      { name: "--primary-hover", use: "Hover do botão principal" },
      { name: "--primary-foreground", use: "Texto sobre a primária" },
      { name: "--primary-soft", use: "Seleção e destaque leve" },
      { name: "--primary-soft-foreground", use: "Texto sobre o suave" },
    ],
  },
  {
    title: "Neutros de ação",
    description: "Botão secundário, controles e hover de listas.",
    tokens: [
      { name: "--secondary", use: "Botão secundário, trilhos, chips" },
      { name: "--secondary-hover", use: "Hover do secundário" },
      { name: "--secondary-foreground", use: "Texto sobre o secundário" },
      { name: "--accent", use: "Hover de item de menu e de linha" },
      { name: "--accent-foreground", use: "Texto sobre o accent" },
    ],
  },
  {
    title: "Bordas e foco",
    description: "Divisórias, contorno dos campos (3:1) e anel de foco.",
    tokens: [
      { name: "--border", use: "Divisórias, cards, tabelas" },
      { name: "--input", use: "Borda dos campos" },
      { name: "--input-hover", use: "Borda dos campos no hover" },
      { name: "--ring", use: "Anel de foco" },
    ],
  },
  {
    title: "Destrutivo",
    description: "Ações que apagam ou desfazem, e erros.",
    tokens: [
      { name: "--destructive", use: "Botão destrutivo, erro em campo" },
      { name: "--destructive-foreground", use: "Texto sobre o destrutivo" },
      { name: "--destructive-soft", use: "Fundo de alerta de erro" },
      { name: "--destructive-soft-foreground", use: "Texto do alerta" },
    ],
  },
  {
    title: "Sidebar",
    description: "A navegação lateral tem tokens próprios.",
    tokens: [
      { name: "--sidebar", use: "Fundo" },
      { name: "--sidebar-foreground", use: "Texto" },
      { name: "--sidebar-primary", use: "Item ativo" },
      { name: "--sidebar-accent", use: "Hover de item" },
      { name: "--sidebar-border", use: "Borda" },
    ],
  },
];

// Hierarquia de texto, do mais forte ao mais fraco.
const textScale: (SemanticToken & { style: React.CSSProperties })[] = [
  {
    name: "--foreground-strong",
    use: "Títulos, item ativo, número em destaque",
    style: { fontSize: "var(--text-xl)", fontWeight: 600 },
  },
  {
    name: "--foreground",
    use: "Texto corrido, valor de campo, botão",
    style: { fontSize: "var(--text-base)" },
  },
  {
    name: "--foreground-soft",
    use: "Descrição e subtítulo, abaixo de um título",
    style: { fontSize: "var(--text-sm)" },
  },
  {
    name: "--muted-foreground",
    use: "Legenda, dica, placeholder, cabeçalho de tabela",
    style: { fontSize: "var(--text-xs)" },
  },
  {
    name: "--foreground-subtle",
    use: "Só ícone decorativo e separador, não texto",
    style: { fontSize: "var(--text-xs)" },
  },
];

const statuses = ["success", "warning", "info", "destructive"];
const charts = [1, 2, 3, 4, 5];
const radii = ["xs", "sm", "md", "lg", "xl", "2xl", "full"];
const shadows = ["xs", "sm", "md", "lg", "xl"];
const sizes = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"];

// ---------- utilidades ----------

const toHex = (rgb: string) => {
  const parts = rgb.match(/\d+(\.\d+)?/g)?.map(Number) ?? [];
  if (parts.length < 3) return "";
  return `#${parts
    .slice(0, 3)
    .map((v) => Math.round(v).toString(16).padStart(2, "0"))
    .join("")}`;
};

/** Contraste WCAG entre duas cores `rgb()`. */
const contrast = (a: string, b: string) => {
  const luminance = (rgb: string) => {
    const [r, g, b] = (rgb.match(/\d+(\.\d+)?/g) ?? []).map((part) => {
      const v = Number(part) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
};

/**
 * Hex da cor como ela aparece agora: segue o tema da barra (ou o painel, no
 * "Lado a lado"). Relê a cada render, depois que o tema novo foi aplicado.
 */
const useResolvedHex = () => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [hex, setHex] = React.useState("");

  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (ref.current) {
        setHex(toHex(getComputedStyle(ref.current).backgroundColor));
      }
    });
    return () => cancelAnimationFrame(id);
  });

  return { ref, hex };
};

const copy = (text: string) => {
  navigator.clipboard?.writeText(text).catch(() => {});
};

// ---------- estilos ----------

const s = {
  page: {
    // `width: 100%` porque, no "Lado a lado", a página fica numa coluna flex:
    // só com `margin: auto` ela tomaria a largura do conteúdo e vazaria.
    width: "100%",
    maxWidth: 1080,
    margin: "0 auto",
    padding: "40px 32px 64px",
    color: "var(--foreground)",
    fontFamily: "var(--font-sans)",
  } as React.CSSProperties,
  h1: {
    color: "var(--foreground-strong)",
    fontFamily: "var(--font-heading)",
    fontSize: 32,
    fontWeight: 600,
    letterSpacing: -0.6,
    margin: 0,
  } as React.CSSProperties,
  lead: {
    margin: "8px 0 0",
    fontSize: 15,
    lineHeight: 1.6,
    color: "var(--foreground-soft)",
    maxWidth: 680,
  },
  h2: {
    color: "var(--foreground-strong)",
    fontFamily: "var(--font-heading)",
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: -0.3,
    margin: "48px 0 4px",
  } as React.CSSProperties,
  h3: {
    color: "var(--foreground-strong)",
    fontFamily: "var(--font-heading)",
    fontSize: 15,
    fontWeight: 600,
    margin: 0,
  } as React.CSSProperties,
  muted: {
    fontSize: 13,
    lineHeight: 1.5,
    color: "var(--muted-foreground)",
    margin: "2px 0 0",
  },
  card: {
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-xl)",
    background: "var(--card)",
    overflow: "hidden",
  } as React.CSSProperties,
  mono: { fontFamily: "var(--font-mono)", fontSize: 12 },
  label: {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    color: "var(--muted-foreground)",
  },
};

const grid = (min: number): React.CSSProperties => ({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}px), 1fr))`,
  gap: 16,
  marginTop: 16,
});

// ---------- peças ----------

const Swatch = ({ cssVar, size = 40 }: { cssVar: string; size?: number }) => {
  const { ref, hex } = useResolvedHex();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <div
        ref={ref}
        title={hex}
        style={{
          width: size,
          height: size,
          borderRadius: "var(--radius-lg)",
          background: `var(${cssVar})`,
          boxShadow: "inset 0 0 0 1px var(--border)",
        }}
      />
      <span style={s.label}>{hex}</span>
    </div>
  );
};

const SemanticRow = ({
  token,
  last,
}: {
  token: SemanticToken;
  last: boolean;
}) => {
  const [copied, setCopied] = React.useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "64px minmax(0, 1fr)",
        alignItems: "center",
        gap: 16,
        padding: "12px 20px",
        borderBottom: last ? "none" : "1px solid var(--border)",
      }}
    >
      <Swatch cssVar={token.name} />
      <div style={{ minWidth: 0 }}>
        <button
          type="button"
          onClick={() => {
            copy(`var(${token.name})`);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1200);
          }}
          title="Copiar var()"
          style={{
            ...s.mono,
            padding: "2px 6px",
            margin: "0 0 4px -6px",
            border: "none",
            borderRadius: "var(--radius-sm)",
            background: "transparent",
            color: "var(--foreground)",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          {copied ? "copiado ✓" : token.name}
        </button>
        <div style={{ fontSize: 13, color: "var(--muted-foreground)" }}>
          {token.use}
        </div>
      </div>
    </div>
  );
};

const SemanticCard = ({ group }: { group: SemanticGroup }) => (
  <section style={s.card}>
    <header
      style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}
    >
      <h3 style={s.h3}>{group.title}</h3>
      <p style={s.muted}>{group.description}</p>
    </header>
    {group.tokens.map((token, i) => (
      <SemanticRow
        key={token.name}
        token={token}
        last={i === group.tokens.length - 1}
      />
    ))}
  </section>
);

/** Um degrau da hierarquia de texto, com o contraste medido sobre o card. */
const TextRow = ({
  token,
  last,
}: {
  token: (typeof textScale)[number];
  last: boolean;
}) => {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const [ratio, setRatio] = React.useState("");

  // Relê a cada render, depois que o tema novo foi aplicado.
  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      const card = ref.current?.closest("section");
      if (ref.current && card) {
        const value = contrast(
          getComputedStyle(ref.current).color,
          getComputedStyle(card).backgroundColor,
        );
        setRatio(`${value.toFixed(1).replace(".", ",")}:1`);
      }
    });
    return () => cancelAnimationFrame(id);
  });

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "4px 24px",
        padding: "14px 20px",
        borderBottom: last ? "none" : "1px solid var(--border)",
      }}
    >
      <p ref={ref} style={{ ...token.style, color: `var(${token.name})` }}>
        {token.use}
      </p>
      <span style={s.label}>
        {token.name} · {ratio}
      </span>
    </div>
  );
};

/** Par fundo + texto: mostra como o texto fica sobre a cor. */
const Pair = ({ bg, fg, label }: { bg: string; fg: string; label: string }) => (
  <div
    style={{
      padding: "14px 16px",
      borderRadius: "var(--radius-lg)",
      background: `var(${bg})`,
      color: `var(${fg})`,
      boxShadow: "inset 0 0 0 1px var(--border)",
    }}
  >
    <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
    <div style={{ ...s.mono, fontSize: 11, marginTop: 4 }}>
      {bg}
      <br />
      {fg}
    </div>
  </div>
);

// ---------- páginas ----------

const meta: Meta = {
  title: "Tokens",
  parameters: {
    layout: "fullscreen",
    // Página de referência: sem painel de Controls/Actions.
    options: { showPanel: false },
    controls: { disable: true },
    actions: { disable: true },
  },
};

export default meta;

export const Cores = () => (
  <div style={s.page}>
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
    <section style={{ ...s.card, marginTop: 16 }}>
      {textScale.map((token, i) => (
        <TextRow
          key={token.name}
          token={token}
          last={i === textScale.length - 1}
        />
      ))}
    </section>

    <h2 style={s.h2}>Tokens por papel</h2>
    <div style={grid(320)}>
      {semanticGroups.map((group) => (
        <SemanticCard key={group.title} group={group} />
      ))}
    </div>

    <h2 style={s.h2}>Status</h2>
    <p style={s.muted}>
      Forte (texto, ícone, preenchimento) e suave (fundo de alerta e badge).
    </p>
    <div style={grid(220)}>
      {statuses.map((name) => (
        <div
          key={name}
          style={{ display: "flex", flexDirection: "column", gap: 8 }}
        >
          <Pair bg={`--${name}`} fg={`--${name}-foreground`} label={name} />
          <Pair
            bg={`--${name}-soft`}
            fg={`--${name}-soft-foreground`}
            label={`${name} soft`}
          />
        </div>
      ))}
    </div>

    <h2 style={s.h2}>Gráficos</h2>
    <p style={s.muted}>Ordem padrão das séries nos gráficos.</p>
    <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
      {charts.map((n) => (
        <div key={n} style={{ textAlign: "center" }}>
          <Swatch cssVar={`--chart-${n}`} size={48} />
          <span style={s.label}>--chart-{n}</span>
        </div>
      ))}
    </div>
  </div>
);

export const Fundamentos = () => (
  <div style={s.page}>
    <h1 style={s.h1}>Fundamentos</h1>
    <p style={s.lead}>
      Raio, sombra e tipografia. Os raios derivam de{" "}
      <code style={s.mono}>--radius</code>: mude só ele para deixar tudo mais
      reto ou mais arredondado.
    </p>

    <h2 style={s.h2}>Raio</h2>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 16 }}>
      {radii.map((r) => (
        <div key={r} style={{ textAlign: "center" }}>
          <div
            style={{
              width: 72,
              height: 72,
              background: "var(--primary-soft)",
              border: "1px solid var(--primary)",
              borderRadius: `var(--radius-${r})`,
            }}
          />
          <span style={s.label}>--radius-{r}</span>
        </div>
      ))}
    </div>

    <h2 style={s.h2}>Sombra</h2>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 16 }}>
      {shadows.map((sh) => (
        <div key={sh} style={{ textAlign: "center" }}>
          <div
            style={{
              width: 120,
              height: 72,
              background: "var(--card)",
              borderRadius: "var(--radius-lg)",
              boxShadow: `var(--shadow-${sh})`,
            }}
          />
          <span style={s.label}>--shadow-{sh}</span>
        </div>
      ))}
    </div>

    <h2 style={s.h2}>Tipografia</h2>
    <p style={s.muted}>
      <code style={s.mono}>--font-sans</code> no corpo,{" "}
      <code style={s.mono}>--font-heading</code> nos títulos e{" "}
      <code style={s.mono}>--font-mono</code> em código.
    </p>
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        marginTop: 16,
      }}
    >
      {sizes.map((size) => (
        <div
          key={size}
          style={{ display: "flex", alignItems: "baseline", gap: 16 }}
        >
          <span style={{ ...s.label, width: 96, flexShrink: 0 }}>
            --text-{size}
          </span>
          <span
            style={{
              fontSize: `var(--text-${size})`,
              fontFamily: "var(--font-heading)",
              lineHeight: "var(--leading-tight)",
            }}
          >
            Exemplo de título
          </span>
        </div>
      ))}
    </div>
  </div>
);
