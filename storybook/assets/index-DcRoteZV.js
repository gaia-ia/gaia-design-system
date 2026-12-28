var S=Object.defineProperty;var o=(e,t)=>S(e,"name",{value:t,configurable:!0});import{r as d}from"./index-BTKtewIM.js";var f={exports:{}},i={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var u=d;function p(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}o(p,"is");var l=typeof Object.is=="function"?Object.is:p,v=u.useState,E=u.useEffect,y=u.useLayoutEffect,h=u.useDebugValue;function m(e,t){var r=t(),a=v({inst:{value:r,getSnapshot:t}}),n=a[0].inst,s=a[1];return y(function(){n.value=r,n.getSnapshot=t,c(n)&&s({inst:n})},[e,r,t]),E(function(){return c(n)&&s({inst:n}),e(function(){c(n)&&s({inst:n})})},[e]),h(r),r}o(m,"useSyncExternalStore$2");function c(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!l(e,r)}catch{return!0}}o(c,"checkIfSnapshotChanged");function x(e,t){return t()}o(x,"useSyncExternalStore$1");var w=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?x:m;i.useSyncExternalStore=u.useSyncExternalStore!==void 0?u.useSyncExternalStore:w;f.exports=i;var j=f.exports;export{j as s};
