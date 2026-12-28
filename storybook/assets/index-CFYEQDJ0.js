var s=Object.defineProperty;var r=(e,a)=>s(e,"name",{value:a,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{c as p}from"./clsx-DBe7CcG5.js";import{R as i}from"./index-DMDeDdh8.js";const l="_separator_1e92b_1",m={separator:l};function c({className:e,orientation:a="horizontal",decorative:o=!0,...t}){return n.jsx(i,{"data-slot":"separator",decorative:o,orientation:a,className:p(m.separator,e),...t})}r(c,"Separator");c.__docgenInfo={description:`Visually or semantically separates content (Radix \`Separator\`).

@component
@param {SeparatorProps} props - Props of Radix \`Separator.Root\`.
@param {"horizontal" | "vertical"} [props.orientation="horizontal"] - Axis of the line. A vertical separator takes the parent's height.
@param {boolean} [props.decorative=true] - When true it is purely visual (\`role="none"\`); set false to expose \`role="separator"\` to assistive technologies.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The separator line.

@example
<Separator />

@example
<div style={{ display: "flex", height: 20 }}>
  Blog <Separator orientation="vertical" /> Docs
</div>`,methods:[],displayName:"Separator",props:{orientation:{defaultValue:{value:'"horizontal"',computed:!1},required:!1},decorative:{defaultValue:{value:"true",computed:!1},required:!1}}};export{c as S};
