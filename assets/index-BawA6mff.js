import{c as u,r,j as e,B as p}from"./index-CI7GP4pU.js";import{C as d}from"./check-DQPbXtP8.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],h=u("copy",x),C=({text:a,label:i,className:s})=>{const[t,o]=r.useState(!1);r.useEffect(()=>{if(!t)return;const n=setTimeout(()=>o(!1),2e3);return()=>clearTimeout(n)},[t]);const c=async()=>{await navigator.clipboard.writeText(a),o(!0)};return e.jsx(p,{variant:"ghost",size:"icon-sm",className:s,"aria-label":t?"Copiado":i,onClick:c,children:t?e.jsx(d,{"aria-hidden":!0}):e.jsx(h,{"aria-hidden":!0})})};export{C};
