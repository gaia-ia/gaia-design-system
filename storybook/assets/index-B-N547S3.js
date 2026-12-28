var t=Object.defineProperty;var n=(s,o)=>t(s,"name",{value:o,configurable:!0});import{j as r}from"./jsx-runtime-CI4hjjks.js";import{c as d}from"./clsx-DBe7CcG5.js";const e="_kbd_1du4o_1",p="_kbdGroup_1du4o_32",a={kbd:e,kbdGroup:p};function b({className:s,...o}){return r.jsx("kbd",{"data-slot":"kbd",className:d(a.kbd,s),...o})}n(b,"Kbd");function c({className:s,...o}){return r.jsx("kbd",{"data-slot":"kbd-group",className:d(a.kbdGroup,s),...o})}n(c,"KbdGroup");b.__docgenInfo={description:`Displays a keyboard key or shortcut. Accepts text or a small icon.
Inside a tooltip it switches to the inverted surface colors.

@component
@param {KbdProps} props - Standard kbd props.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The key.

@example
<Kbd>Esc</Kbd>`,methods:[],displayName:"Kbd"};c.__docgenInfo={description:`Groups several \`Kbd\` into one shortcut.

@component
@param {KbdGroupProps} props - Standard kbd props.
@param {string} [props.className] - Additional CSS class names.
@returns {JSX.Element} The key group.

@example
<KbdGroup>
  <Kbd>Ctrl</Kbd>
  <span>+</span>
  <Kbd>K</Kbd>
</KbdGroup>`,methods:[],displayName:"KbdGroup"};export{b as K,c as a};
