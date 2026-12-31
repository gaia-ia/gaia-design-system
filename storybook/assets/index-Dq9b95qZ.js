var s=Object.defineProperty;var o=(e,t)=>s(e,"name",{value:t,configurable:!0});import{j as n}from"./jsx-runtime-CI4hjjks.js";import{c as i}from"./clsx-DBe7CcG5.js";import{f as l}from"./portalContainer-G--ASSoU.js";import{P as c,a as d,b as m,c as v,d as h}from"./index-wC-Dxl94.js";const g="_popoverContent_1c4tj_1",P={popoverContent:g};function f({...e}){return n.jsx(c,{"data-slot":"popover",...e})}o(f,"Popover");function u({...e}){return n.jsx(m,{"data-slot":"popover-trigger",...e})}o(u,"PopoverTrigger");function b({className:e,align:t="center",sideOffset:r=4,...p}){const a=l();return n.jsx(v,{container:a??void 0,children:n.jsx(h,{"data-slot":"popover-content",align:t,sideOffset:r,className:i(P.popoverContent,e),...p})})}o(b,"PopoverContent");function x({...e}){return n.jsx(d,{"data-slot":"popover-anchor",...e})}o(x,"PopoverAnchor");f.__docgenInfo={description:`The root wrapper that manages the open/close state of the popover.

This component should wrap \`PopoverTrigger\` and \`PopoverContent\`.
It supports both controlled and uncontrolled usage.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Root>} props - Props passed to Radix's \`Popover.Root\`.
@returns {JSX.Element}

@example
<Popover>
  <PopoverTrigger>Open</PopoverTrigger>
  <PopoverContent>Popover body</PopoverContent>
</Popover>`,methods:[],displayName:"Popover"};x.__docgenInfo={description:`Optional anchor used to control where the popover content is positioned.

When provided, the popover aligns to the anchor instead of the trigger.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Anchor>} props - Anchor props.
@returns {JSX.Element}

@example
<PopoverAnchor>
  <span ref={customAnchorRef} />
</PopoverAnchor>`,methods:[],displayName:"PopoverAnchor"};b.__docgenInfo={description:`The floating content element shown when the popover is open.

Positioned relative to the trigger or anchor, with optional alignment and offset.

Accessibility: Radix renders it with \`role="dialog"\`, which needs an accessible name.
Pass \`aria-label\` (short text) or \`aria-labelledby\` (id of a heading inside the content);
both are forwarded to the content element.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Content>} props - Popover content props.
@param {string} [props.aria-label] - Accessible name of the popover dialog.
@param {string} [props.aria-labelledby] - Id of the element that names the popover dialog.
@param {string} [props.className] - Optional class name(s) for styling.
@param {"start" | "center" | "end"} [props.align="center"] - Alignment relative to the trigger.
@param {number} [props.sideOffset=4] - Pixel offset between the trigger and content.
@returns {JSX.Element}

@example
<PopoverContent align="end" sideOffset={8} aria-label="Detalhes">
  <p>This is a popover!</p>
</PopoverContent>`,methods:[],displayName:"PopoverContent",props:{align:{defaultValue:{value:'"center"',computed:!1},required:!1},sideOffset:{defaultValue:{value:"4",computed:!1},required:!1}}};u.__docgenInfo={description:`The interactive element that opens the popover when triggered (e.g. clicked).

Usually a button, icon, or other focusable element.

@component
@param {React.ComponentProps<typeof PopoverPrimitive.Trigger>} props - Props passed to Radix's \`Popover.Trigger\`.
@returns {JSX.Element}

@example
<PopoverTrigger>
  <Button>Toggle</Button>
</PopoverTrigger>`,methods:[],displayName:"PopoverTrigger"};export{f as P,u as a,b,x as c};
