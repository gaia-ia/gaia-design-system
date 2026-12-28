var Re=Object.defineProperty;var o=(n,r)=>Re(n,"name",{value:r,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as p}from"./index-BTKtewIM.js";import{B as H}from"./index-DMcmHG7z.js";import{c as b}from"./clsx-DBe7CcG5.js";import{U as $e}from"./upload-Dd-DACDw.js";import{c as Ce}from"./createLucideIcon-BG9rLDXY.js";import{X as Ae}from"./x-Djq5NFJc.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Be=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Ve=Ce("file-text",Be);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qe=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}]],Oe=Ce("file",qe);function Te(n){const r=["Bytes","KB","MB","GB","TB"];if(n===0)return"n/a";const t=Math.floor(Math.log(n)/Math.log(1024));return t===0?n+" "+r[t]:(n/Math.pow(1024,t)).toFixed(1)+" "+r[t]}o(Te,"convertBytesToReadable");const Xe=["jpg","jpeg","png","gif","webp"],Je=["mp4","mov","avi","wmv","flv","mkv"];function We(n){var t;const r=(t=n.split(".").pop())==null?void 0:t.toLowerCase();return Xe.includes(r)?"IMAGE":Je.includes(r)?"VIDEO":void 0}o(We,"isImageOrVideo");const Se=p.createContext(null);function E(){const n=p.useContext(Se);if(!n)throw new Error("FileUpload sub-components must be used inside <FileUpload>");return n}o(E,"useFileUpload");const He="_root_71tab_1",Ge="_hiddenInput_71tab_12",Qe="_srOnly_71tab_14",Ye="_dropzone_71tab_27",Ze="_dropzoneContent_71tab_69",Ke="_dropzoneIcon_71tab_77",et="_dropzoneTitle_71tab_83",tt="_trigger_71tab_88",nt="_list_71tab_126",rt="_item_71tab_138",ot="_itemPreview_71tab_155",st="_itemPreviewImage_71tab_167",at="_itemPreviewIcon_71tab_173",lt="_itemMetadata_71tab_179",it="_itemName_71tab_186",dt="_itemSize_71tab_193",ct="_itemError_71tab_197",pt="_itemProgress_71tab_201",mt="_itemProgressFill_71tab_210",ut="_itemDelete_71tab_221",ft="_itemDeleteIcon_71tab_254",gt="_clear_71tab_260",m={root:He,hiddenInput:Ge,srOnly:Qe,dropzone:Ye,dropzoneContent:Ze,dropzoneIcon:Ke,dropzoneTitle:et,trigger:tt,list:nt,item:rt,itemPreview:ot,itemPreviewImage:st,itemPreviewIcon:at,itemMetadata:lt,itemName:it,itemSize:dt,itemError:ct,itemProgress:pt,itemProgressFill:mt,itemDelete:ut,itemDeleteIcon:ft,clear:gt};function ie(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`}o(ie,"generateId");function ht(n,r){if(!r)return!0;const t=r.split(",").map(a=>a.trim().toLowerCase()),s=n.name.toLowerCase(),l=n.type.toLowerCase();return t.some(a=>{if(!a)return!1;if(a.startsWith("."))return s.endsWith(a);if(a.endsWith("/*")){const d=a.slice(0,-1);return l.startsWith(d)}return l===a})}o(ht,"fileMatchesAccept");const D=o(({id:n,value:r,defaultValue:t,onValueChange:s,onUpload:l,onFileValidate:a,onFileReject:d,accept:f,maxSize:h,maxFiles:v,multiple:x=!1,disabled:g=!1,className:te,children:ne,...re})=>{const L=p.useId(),I=n??`file-upload-${L}`,$=p.useRef(null),A=r!==void 0,[oe,se]=p.useState(""),[ae,k]=p.useState(""),[i,j]=p.useState(()=>(t??[]).map(u=>({id:ie(),file:u,progress:0,status:"idle"})));p.useEffect(()=>{A&&j(u=>{const c=[];for(const U of r){const _=u.find(B=>B.file===U);_?c.push(_):c.push({id:ie(),file:U,progress:0,status:"idle"})}return c})},[A,r]);const C=p.useCallback(u=>{s==null||s(u.map(c=>c.file))},[s]),de=p.useCallback((u,c)=>{if(!ht(u,f))return`File type not accepted. Allowed: ${f}`;if(h!==void 0&&u.size>h)return`File exceeds max size of ${Te(h)}`;if(v!==void 0&&c>=v)return`Maximum of ${v} file${v===1?"":"s"} allowed`;if(a){const U=a(u);if(U)return U}return null},[f,h,v,a]),T=p.useCallback((u,c)=>{j(U=>U.map(_=>_.id===u?{..._,...c}:_))},[]),le=p.useCallback(u=>{if(g)return;const c=[],U=[];let _=i.length;for(const S of u){const z=de(S,_);if(z){d==null||d(S,z),U.push(`${S.name}: ${z}`);continue}if(c.push({id:ie(),file:S,progress:0,status:"idle"}),_+=1,!x)break}if(U.length>0&&k(U.join(". ")),c.length===0)return;const B=x?[...i,...c]:c.slice(0,1);if(j(B),C(B),l){const S=c.map(F=>F.file);c.forEach(F=>T(F.id,{status:"uploading",progress:0}));const z=o(F=>{var y;return(y=c.find(w=>w.file===F))==null?void 0:y.id},"findIdByFile");Promise.resolve(l(S,{onProgress:o((F,y)=>{const w=z(F);w&&T(w,{progress:Math.max(0,Math.min(100,y))})},"onProgress"),onSuccess:o(F=>{const y=z(F);y&&(T(y,{status:"success",progress:100}),se(`${F.name} enviado`))},"onSuccess"),onError:o((F,y)=>{const w=z(F);w&&(T(w,{status:"error",error:y}),k(`${F.name}: ${y}`))},"onError")})).catch(F=>{const y=F instanceof Error?F.message:"Falha no envio";c.forEach(w=>T(w.id,{status:"error",error:y})),k(y)})}},[g,i,de,d,x,l,C,T]),ce=p.useCallback(u=>{const c=i.filter(U=>U.id!==u);j(c),C(c)},[i,C]),pe=p.useCallback(()=>{j([]),C([])},[C]),me=p.useCallback(()=>{var u;g||(u=$.current)==null||u.click()},[g]),ue=i.some(u=>u.status==="error"),Le=p.useMemo(()=>({files:i,inputId:I,multiple:x,disabled:g,accept:f,maxSize:h,maxFiles:v,invalid:ue,openFileDialog:me,addFiles:le,removeFile:ce,clearFiles:pe}),[i,I,x,g,f,h,v,ue,me,le,ce,pe]),ke=o(u=>{const c=u.target.files;!c||c.length===0||(le(Array.from(c)),u.target.value="")},"handleInputChange");return e.jsx(Se.Provider,{value:Le,children:e.jsxs("div",{className:b(m.root,te),"data-slot":"file-upload","data-disabled":g?"":void 0,...re,children:[e.jsx("input",{ref:$,id:I,type:"file",className:m.hiddenInput,accept:f,multiple:x,disabled:g,onChange:ke,tabIndex:-1,"aria-hidden":"true"}),ne,e.jsx("div",{role:"status","aria-live":"polite","aria-atomic":"true",className:m.srOnly,"data-slot":"file-upload-status",children:oe}),e.jsx("div",{role:"alert","aria-live":"assertive","aria-atomic":"true",className:m.srOnly,"data-slot":"file-upload-alert",children:ae})]})})},"FileUpload");D.displayName="FileUpload";const P=o(({className:n,children:r,onClick:t,onKeyDown:s,onDragEnter:l,onDragLeave:a,onDragOver:d,onDrop:f,...h})=>{const{addFiles:v,openFileDialog:x,disabled:g,invalid:te,multiple:ne}=E(),[re,L]=p.useState(!1),I=p.useRef(0),$=o(i=>{t==null||t(i),!i.defaultPrevented&&x()},"handleClick"),A=o(i=>{s==null||s(i),!i.defaultPrevented&&(g||(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),x()))},"handleKeyDown"),oe=o(i=>{l==null||l(i),!g&&(i.preventDefault(),I.current+=1,i.dataTransfer.types.includes("Files")&&L(!0))},"handleDragEnter"),se=o(i=>{a==null||a(i),!g&&(I.current=Math.max(0,I.current-1),I.current===0&&L(!1))},"handleDragLeave"),ae=o(i=>{d==null||d(i),!g&&i.preventDefault()},"handleDragOver"),k=o(i=>{if(f==null||f(i),g)return;i.preventDefault(),I.current=0,L(!1);const j=Array.from(i.dataTransfer.files);j.length!==0&&v(ne?j:j.slice(0,1))},"handleDrop");return e.jsx("div",{role:"button",tabIndex:g?-1:0,"data-slot":"file-upload-dropzone","data-disabled":g?"":void 0,"data-dragging":re?"":void 0,"data-invalid":te?"":void 0,"aria-disabled":g||void 0,className:b(m.dropzone,n),onClick:$,onKeyDown:A,onDragEnter:oe,onDragLeave:se,onDragOver:ae,onDrop:k,...h,children:r??e.jsxs("div",{className:m.dropzoneContent,children:[e.jsx($e,{className:m.dropzoneIcon,"aria-hidden":"true"}),e.jsx(H,{variant:"small_body_medium",className:m.dropzoneTitle,children:"Drag files here or click to browse"})]})})},"FileUploadDropzone");P.displayName="FileUploadDropzone";const R=o(({children:n,className:r,onClick:t,disabled:s,...l})=>{const{openFileDialog:a,disabled:d}=E(),f=s||d,h=o(v=>{t==null||t(v),!v.defaultPrevented&&a()},"handleClick");return e.jsx("button",{type:"button","data-slot":"file-upload-trigger","data-disabled":f?"":void 0,disabled:f,className:b(m.trigger,r),onClick:h,...l,children:n??"Browse files"})},"FileUploadTrigger");R.displayName="FileUploadTrigger";const N=o(({className:n,orientation:r="vertical",children:t,...s})=>{const{files:l}=E(),a=l.length>0;return!a&&!t?null:e.jsx("div",{"data-slot":"file-upload-list","data-orientation":r,"data-state":a?"active":"inactive",className:b(m.list,n),...s,children:t??l.map(d=>e.jsxs(Q,{value:d.file,children:[e.jsx(Y,{}),e.jsx(Z,{}),e.jsx(K,{}),e.jsx(ee,{})]},d.id))})},"FileUploadList");N.displayName="FileUploadList";const Ee=p.createContext(null);function G(){const n=p.useContext(Ee);if(!n)throw new Error("FileUploadItem sub-components must be used inside <FileUploadItem>");return n}o(G,"useItem");const Q=p.forwardRef(({value:n,className:r,children:t,...s},l)=>{const{files:a}=E(),d=a.find(f=>f.file===n);return d?e.jsx(Ee.Provider,{value:{item:d},children:e.jsx("div",{ref:l,"data-slot":"file-upload-item","data-status":d.status,className:b(m.item,r),...s,children:t})}):null});Q.displayName="FileUploadItem";const Y=o(({className:n,...r})=>{const{item:t}=G(),s=We(t.file.name),[l,a]=p.useState(null);return p.useEffect(()=>{if(s!=="IMAGE"){a(null);return}const d=URL.createObjectURL(t.file);return a(d),()=>URL.revokeObjectURL(d)},[t.file,s]),e.jsx("div",{"data-slot":"file-upload-item-preview",className:b(m.itemPreview,n),...r,children:s==="IMAGE"&&l?e.jsx("img",{src:l,alt:t.file.name,className:m.itemPreviewImage}):s==="VIDEO"?e.jsx(Oe,{className:m.itemPreviewIcon,"aria-hidden":"true"}):e.jsx(Ve,{className:m.itemPreviewIcon,"aria-hidden":"true"})})},"FileUploadItemPreview");Y.displayName="FileUploadItemPreview";const Z=o(({className:n,...r})=>{const{item:t}=G();return e.jsxs("div",{"data-slot":"file-upload-item-metadata",className:b(m.itemMetadata,n),...r,children:[e.jsx(H,{variant:"small_body_medium",className:m.itemName,children:t.file.name}),e.jsx(H,{variant:"caption",className:m.itemSize,children:Te(t.file.size)}),t.error&&e.jsx(H,{variant:"caption",className:m.itemError,children:t.error})]})},"FileUploadItemMetadata");Z.displayName="FileUploadItemMetadata";const K=o(({className:n,...r})=>{const{item:t}=G();return t.status==="idle"||t.status==="error"?null:e.jsx("div",{"data-slot":"file-upload-item-progress","data-state":t.status,className:b(m.itemProgress,n),role:"progressbar","aria-label":`Progresso do envio de ${t.file.name}`,"aria-valuenow":t.progress,"aria-valuemin":0,"aria-valuemax":100,...r,children:e.jsx("div",{className:m.itemProgressFill,style:{width:`${t.progress}%`}})})},"FileUploadItemProgress");K.displayName="FileUploadItemProgress";const ee=o(({children:n,className:r,onClick:t,disabled:s,...l})=>{const{item:a}=G(),{removeFile:d,disabled:f}=E(),h=s||f,v=o(x=>{t==null||t(x),!x.defaultPrevented&&d(a.id)},"handleClick");return e.jsx("button",{type:"button","data-slot":"file-upload-item-delete","data-disabled":h?"":void 0,disabled:h,"aria-label":`Remove ${a.file.name}`,className:b(m.itemDelete,r),onClick:v,...l,children:n??e.jsx(Ae,{className:m.itemDeleteIcon,"aria-hidden":"true"})})},"FileUploadItemDelete");ee.displayName="FileUploadItemDelete";const M=o(({children:n,className:r,onClick:t,disabled:s,...l})=>{const{clearFiles:a,disabled:d,files:f}=E(),h=s||d||f.length===0,v=o(x=>{t==null||t(x),!x.defaultPrevented&&a()},"handleClick");return e.jsx("button",{type:"button","data-slot":"file-upload-clear","data-disabled":h?"":void 0,disabled:h,className:b(m.clear,r),onClick:v,...l,children:n??"Clear all"})},"FileUploadClear");M.displayName="FileUploadClear";D.__docgenInfo={description:'Root of the FileUpload compound component.\n\nOwns the file list state (controlled via `value`/`onValueChange` or uncontrolled via\n`defaultValue`), runs the validation pipeline (`accept`, `maxSize`, `maxFiles`,\n`onFileValidate`), and provides context to all sub-components.\n\nWhen `onUpload` is supplied, accepted files trigger an upload pass with progress,\nsuccess, and error callbacks that update item state in place.\n\n@component\n@param {FileUploadProps} props - Props for the root.\n@returns {JSX.Element} The compound provider plus a hidden native `<input type="file">`.\n\n@example\n<FileUpload accept="image/*" maxSize={5 * 1024 * 1024} multiple>\n  <FileUploadDropzone>Drop files here</FileUploadDropzone>\n  <FileUploadTrigger>Browse</FileUploadTrigger>\n  <FileUploadList />\n</FileUpload>',methods:[],displayName:"FileUpload",props:{multiple:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}};P.__docgenInfo={description:`Drag-and-drop surface for the FileUpload.

Listens to native HTML5 drag events and forwards valid drops to the root.
Acts as a focusable button: pressing \`Enter\` or \`Space\` opens the native picker.
Exposes \`data-disabled\`, \`data-dragging\`, and \`data-invalid\` for styling.

@component
@param {FileUploadDropzoneProps} props - Props for the dropzone.
@returns {JSX.Element} The drop surface.

@example
<FileUploadDropzone>Drag files here or click to browse</FileUploadDropzone>`,methods:[],displayName:"FileUploadDropzone"};R.__docgenInfo={description:`Button that opens the native file picker.

Inherits \`disabled\` from the root. Forwards arbitrary button props so consumers
can swap in their own styling via \`className\` while keeping behavior.

@component
@param {FileUploadTriggerProps} props - Props for the trigger button.
@returns {JSX.Element} A \`<button>\` element.

@example
<FileUploadTrigger>Choose files</FileUploadTrigger>`,methods:[],displayName:"FileUploadTrigger"};N.__docgenInfo={description:`Container for selected file items.

If no \`children\` are provided, automatically renders a default \`FileUploadItem\`
(with preview, metadata, progress, and delete) for each file in context. Pass
children to fully control the rendering.

@component
@param {FileUploadListProps} props - Props for the list container.
@returns {JSX.Element | null} The list, or \`null\` when no files are present and no children are passed.

@example
<FileUploadList />

@example
<FileUploadList>
  {files.map((file) => (
    <FileUploadItem key={file.name} value={file}>
      <FileUploadItemPreview />
      <FileUploadItemMetadata />
      <FileUploadItemProgress />
      <FileUploadItemDelete />
    </FileUploadItem>
  ))}
</FileUploadList>`,methods:[],displayName:"FileUploadList",props:{orientation:{defaultValue:{value:'"vertical"',computed:!1},required:!1}}};Q.__docgenInfo={description:`Single file row.

Looks up the matching \`FileWithState\` from context by reference equality and
provides it to its descendants (preview, metadata, progress, delete).

@component
@param {FileUploadItemProps} props - Props; \`value\` must reference a \`File\` currently in the list.
@returns {JSX.Element | null} The item row, or \`null\` if the file is no longer present.

@example
<FileUploadItem value={file}>
  <FileUploadItemPreview />
  <FileUploadItemMetadata />
  <FileUploadItemDelete />
</FileUploadItem>`,methods:[],displayName:"FileUploadItem",props:{value:{required:!0,tsType:{name:"File"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};Y.__docgenInfo={description:`Renders an image thumbnail for image files or a file-type icon otherwise.

Image previews use \`URL.createObjectURL\` and revoke the URL on unmount to avoid leaks.

@component
@returns {JSX.Element} A thumbnail or icon for the current item's file.`,methods:[],displayName:"FileUploadItemPreview"};Z.__docgenInfo={description:`Displays the file name, human-readable size, and any per-item error.

Uses \`convertBytesToReadable\` for the size string and the \`Body\` typography
component for consistent styling.

@component
@returns {JSX.Element} The metadata block for the current item.`,methods:[],displayName:"FileUploadItemMetadata"};K.__docgenInfo={description:'Linear progress bar for the current item.\n\nRenders only while `status === "uploading"` (or `status === "success"` with\n`progress === 100`), driven by the values reported through the root\'s\n`onUpload` helpers.\n\n@component\n@returns {JSX.Element | null} The progress bar, or `null` when the item is idle or errored.',methods:[],displayName:"FileUploadItemProgress"};ee.__docgenInfo={description:`Button that removes the current item from the list.

@component
@param {FileUploadItemDeleteProps} props - Props for the delete button.
@returns {JSX.Element} A \`<button>\` element with an \`X\` icon by default.

@example
<FileUploadItemDelete aria-label="Remove file" />`,methods:[],displayName:"FileUploadItemDelete"};M.__docgenInfo={description:`Button that clears every file from the list.

Disabled automatically when the list is empty or the root is disabled.

@component
@param {FileUploadClearProps} props - Props for the clear button.
@returns {JSX.Element} A \`<button>\` element.

@example
<FileUploadClear>Remove all</FileUploadClear>`,methods:[],displayName:"FileUploadClear"};const _t={title:"Components/inputs/FileUpload",component:D,tags:["autodocs"],argTypes:{id:{control:{type:"text"},description:"Identificador único do input de arquivo"},accept:{control:{type:"text"},description:"Tipos de arquivo aceitos (formato HTML `accept`)"},maxSize:{control:{type:"number"},description:"Tamanho máximo por arquivo em bytes"},maxFiles:{control:{type:"number"},description:"Número máximo de arquivos permitidos na lista"},multiple:{control:{type:"boolean"},description:"Permite seleção de múltiplos arquivos"},disabled:{control:{type:"boolean"},description:"Desabilita a interação com o componente"}}},V={args:{multiple:!0},render:o(n=>e.jsxs(D,{...n,children:[e.jsx(P,{}),e.jsx(R,{}),e.jsx(N,{}),e.jsx(M,{})]}),"render")},q={args:{multiple:!0,maxFiles:5},render:o(n=>e.jsxs(D,{...n,children:[e.jsx(P,{children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("strong",{children:"Drop up to 5 files here"}),e.jsx("p",{style:{color:"var(--muted-foreground)",marginTop:4},children:"or click to browse"})]})}),e.jsx(N,{}),e.jsx(M,{})]}),"render")},O={render:o(()=>{const n=o(()=>{const[r,t]=p.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsxs(D,{multiple:!0,accept:"image/*",maxSize:2097152,onFileValidate:o(s=>s.name.toLowerCase().includes("test")?"Filenames containing 'test' are not allowed":null,"onFileValidate"),onFileReject:o((s,l)=>t(a=>[...a,`${s.name}: ${l}`]),"onFileReject"),children:[e.jsx(P,{children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("strong",{children:"Images only, max 2 MB each"}),e.jsx("p",{style:{color:"var(--muted-foreground)",marginTop:4},children:'Filenames with "test" will be rejected'})]})}),e.jsx(N,{}),e.jsx(M,{})]}),r.length>0&&e.jsxs("div",{style:{padding:12,borderRadius:"var(--radius-md)",border:"1px solid var(--destructive)",background:"var(--destructive-soft)",color:"var(--destructive-soft-foreground)"},children:[e.jsx("strong",{style:{color:"var(--destructive)"},children:"Rejected files"}),e.jsx("ul",{style:{margin:"8px 0 0",paddingLeft:18},children:r.map((s,l)=>e.jsx("li",{children:s},l))})]})]})},"ValidationDemo");return e.jsx(n,{})},"render")},X={render:o(()=>e.jsxs(D,{multiple:!0,onUpload:o(async(n,{onProgress:r,onSuccess:t})=>{await Promise.all(n.map(s=>new Promise(l=>{let a=0;const d=setInterval(()=>{a+=10,r(s,a),a>=100&&(clearInterval(d),t(s),l())},200)})))},"onUpload"),children:[e.jsx(P,{children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("strong",{children:"Drop files to simulate upload"}),e.jsx("p",{style:{color:"var(--muted-foreground)",marginTop:4},children:"Each file fills 0–100% over ~2s"})]})}),e.jsx(N,{}),e.jsx(M,{})]}),"render")},J={args:{disabled:!0,multiple:!0},render:o(n=>e.jsxs(D,{...n,children:[e.jsx(P,{}),e.jsx(R,{}),e.jsx(N,{})]}),"render")},W={render:o(()=>{const n=o(()=>{const[r,t]=p.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsxs(D,{multiple:!0,value:r,onValueChange:t,children:[e.jsx(P,{}),e.jsx(R,{}),e.jsx(N,{children:r.map(s=>e.jsxs(Q,{value:s,children:[e.jsx(Y,{}),e.jsx(Z,{}),e.jsx(K,{}),e.jsx(ee,{})]},`${s.name}-${s.size}`))}),e.jsx(M,{})]}),e.jsxs("p",{style:{color:"var(--muted-foreground)"},children:["Current value: ",r.length," file",r.length===1?"":"s"]})]})},"ControlledDemo");return e.jsx(n,{})},"render")};var fe,ge,he;V.parameters={...V.parameters,docs:{...(fe=V.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  args: {
    multiple: true
  },
  render: args => <FileUpload {...args}>
      <FileUploadDropzone />
      <FileUploadTrigger />
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
}`,...(he=(ge=V.parameters)==null?void 0:ge.docs)==null?void 0:he.source}}};var ve,Fe,xe;q.parameters={...q.parameters,docs:{...(ve=q.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  args: {
    multiple: true,
    maxFiles: 5
  },
  render: args => <FileUpload {...args}>
      <FileUploadDropzone>
        <div style={{
        textAlign: "center"
      }}>
          <strong>Drop up to 5 files here</strong>
          <p style={{
          color: "var(--muted-foreground)",
          marginTop: 4
        }}>
            or click to browse
          </p>
        </div>
      </FileUploadDropzone>
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
}`,...(xe=(Fe=q.parameters)==null?void 0:Fe.docs)==null?void 0:xe.source}}};var Ue,ye,be;O.parameters={...O.parameters,docs:{...(Ue=O.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  render: () => {
    const ValidationDemo = () => {
      const [rejections, setRejections] = useState<string[]>([]);
      return <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 12
      }}>
          <FileUpload multiple accept="image/*" maxSize={2 * 1024 * 1024} onFileValidate={file => file.name.toLowerCase().includes("test") ? "Filenames containing 'test' are not allowed" : null} onFileReject={(file, message) => setRejections(prev => [...prev, \`\${file.name}: \${message}\`])}>
            <FileUploadDropzone>
              <div style={{
              textAlign: "center"
            }}>
                <strong>Images only, max 2 MB each</strong>
                <p style={{
                color: "var(--muted-foreground)",
                marginTop: 4
              }}>
                  Filenames with &quot;test&quot; will be rejected
                </p>
              </div>
            </FileUploadDropzone>
            <FileUploadList />
            <FileUploadClear />
          </FileUpload>

          {rejections.length > 0 && <div style={{
          padding: 12,
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--destructive)",
          background: "var(--destructive-soft)",
          color: "var(--destructive-soft-foreground)"
        }}>
              <strong style={{
            color: "var(--destructive)"
          }}>
                Rejected files
              </strong>
              <ul style={{
            margin: "8px 0 0",
            paddingLeft: 18
          }}>
                {rejections.map((line, i) => <li key={i}>{line}</li>)}
              </ul>
            </div>}
        </div>;
    };
    return <ValidationDemo />;
  }
}`,...(be=(ye=O.parameters)==null?void 0:ye.docs)==null?void 0:be.source}}};var Ie,je,_e;X.parameters={...X.parameters,docs:{...(Ie=X.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: () => <FileUpload multiple onUpload={async (files, {
    onProgress,
    onSuccess
  }) => {
    await Promise.all(files.map(file => new Promise<void>(resolve => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        onProgress(file, progress);
        if (progress >= 100) {
          clearInterval(interval);
          onSuccess(file);
          resolve();
        }
      }, 200);
    })));
  }}>
      <FileUploadDropzone>
        <div style={{
        textAlign: "center"
      }}>
          <strong>Drop files to simulate upload</strong>
          <p style={{
          color: "var(--muted-foreground)",
          marginTop: 4
        }}>
            Each file fills 0–100% over ~2s
          </p>
        </div>
      </FileUploadDropzone>
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
}`,...(_e=(je=X.parameters)==null?void 0:je.docs)==null?void 0:_e.source}}};var we,De,Pe;J.parameters={...J.parameters,docs:{...(we=J.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    disabled: true,
    multiple: true
  },
  render: args => <FileUpload {...args}>
      <FileUploadDropzone />
      <FileUploadTrigger />
      <FileUploadList />
    </FileUpload>
}`,...(Pe=(De=J.parameters)==null?void 0:De.docs)==null?void 0:Pe.source}}};var Ne,ze,Me;W.parameters={...W.parameters,docs:{...(Ne=W.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  render: () => {
    const ControlledDemo = () => {
      const [files, setFiles] = useState<File[]>([]);
      return <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 12
      }}>
          <FileUpload multiple value={files} onValueChange={setFiles}>
            <FileUploadDropzone />
            <FileUploadTrigger />
            <FileUploadList>
              {files.map(file => <FileUploadItem key={\`\${file.name}-\${file.size}\`} value={file}>
                  <FileUploadItemPreview />
                  <FileUploadItemMetadata />
                  <FileUploadItemProgress />
                  <FileUploadItemDelete />
                </FileUploadItem>)}
            </FileUploadList>
            <FileUploadClear />
          </FileUpload>
          <p style={{
          color: "var(--muted-foreground)"
        }}>
            Current value: {files.length} file{files.length === 1 ? "" : "s"}
          </p>
        </div>;
    };
    return <ControlledDemo />;
  }
}`,...(Me=(ze=W.parameters)==null?void 0:ze.docs)==null?void 0:Me.source}}};const wt=["Default","Multiple","WithValidation","WithDirectUpload","Disabled","Controlled"];export{W as Controlled,V as Default,J as Disabled,q as Multiple,X as WithDirectUpload,O as WithValidation,wt as __namedExportsOrder,_t as default};
