var Be=Object.defineProperty;var n=(t,o)=>Be(t,"name",{value:o,configurable:!0});import{j as e}from"./jsx-runtime-CI4hjjks.js";import{r as d}from"./index-BTKtewIM.js";import{B as A}from"./index-DMcmHG7z.js";import{c as I}from"./clsx-DBe7CcG5.js";import{U as Ve}from"./upload-Dd-DACDw.js";import{c as Ee}from"./createLucideIcon-BG9rLDXY.js";import{X as Oe}from"./x-Djq5NFJc.js";/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xe=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Je=Ee("file-text",Xe);/**
 * @license lucide-react v0.554.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}]],He=Ee("file",We);function Re(t){const o=["Bytes","KB","MB","GB","TB"];if(t===0)return"n/a";const r=Math.floor(Math.log(t)/Math.log(1024));return r===0?t+" "+o[r]:(t/Math.pow(1024,r)).toFixed(1)+" "+o[r]}n(Re,"convertBytesToReadable");const Ge=["jpg","jpeg","png","gif","webp"],Qe=["mp4","mov","avi","wmv","flv","mkv"];function Ye(t){var r;const o=(r=t.split(".").pop())==null?void 0:r.toLowerCase();return Ge.includes(o)?"IMAGE":Qe.includes(o)?"VIDEO":void 0}n(Ye,"isImageOrVideo");const ke=d.createContext(null);function C(){const t=d.useContext(ke);if(!t)throw new Error("FileUpload sub-components must be used inside <FileUpload>");return t}n(C,"useFileUpload");const Ze="_root_ude18_1",Ke="_hiddenInput_ude18_12",et="_srOnly_ude18_14",tt="_dropzone_ude18_27",rt="_dropzoneContent_ude18_69",nt="_dropzoneIcon_ude18_77",ot="_dropzoneTitle_ude18_83",st="_trigger_ude18_88",at="_list_ude18_126",it="_item_ude18_138",lt="_itemPreview_ude18_155",dt="_itemPreviewImage_ude18_167",ct="_itemPreviewIcon_ude18_173",pt="_itemMetadata_ude18_179",ut="_itemName_ude18_186",mt="_itemSize_ude18_193",ft="_itemError_ude18_197",gt="_rejection_ude18_201",ht="_itemProgress_ude18_205",vt="_itemProgressFill_ude18_214",Ft="_itemDelete_ude18_225",xt="_itemDeleteIcon_ude18_258",Ut="_clear_ude18_264",p={root:Ze,hiddenInput:Ke,srOnly:et,dropzone:tt,dropzoneContent:rt,dropzoneIcon:nt,dropzoneTitle:ot,trigger:st,list:at,item:it,itemPreview:lt,itemPreviewImage:dt,itemPreviewIcon:ct,itemMetadata:pt,itemName:ut,itemSize:mt,itemError:ft,rejection:gt,itemProgress:ht,itemProgressFill:vt,itemDelete:Ft,itemDeleteIcon:xt,clear:Ut},yt={dropzone:"Arraste arquivos aqui ou clique para escolher",browse:"Escolher arquivos",clear:"Limpar tudo",remove:n(t=>`Remover ${t}`,"remove"),progress:n(t=>`Progresso do envio de ${t}`,"progress"),uploaded:n(t=>`${t} enviado`,"uploaded"),uploadFailed:"Falha no envio",invalidType:n(t=>`Tipo de arquivo não aceito. Use: ${t}`,"invalidType"),tooLarge:n(t=>`O arquivo passa do limite de ${t}`,"tooLarge"),tooMany:n(t=>`Máximo de ${t} ${t===1?"arquivo":"arquivos"}`,"tooMany")};function ue(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`}n(ue,"generateId");function jt(t,o){if(!o)return!0;const r=o.split(",").map(a=>a.trim().toLowerCase()),s=t.name.toLowerCase(),i=t.type.toLowerCase();return r.some(a=>{if(!a)return!1;if(a.startsWith("."))return s.endsWith(a);if(a.endsWith("/*")){const l=a.slice(0,-1);return i.startsWith(l)}return i===a})}n(jt,"fileMatchesAccept");const w=n(({id:t,value:o,defaultValue:r,onValueChange:s,onUpload:i,onFileValidate:a,onFileReject:l,accept:g,maxSize:x,maxFiles:v,multiple:h=!1,disabled:m=!1,labels:B,className:oe,children:se,...ae})=>{const U=d.useMemo(()=>({...yt,...B}),[B]),z=d.useId(),k=t??`file-upload-${z}`,V=d.useRef(null),O=o!==void 0,[ie,le]=d.useState(""),[de,u]=d.useState(""),[M,ce]=d.useState(""),[D,$]=d.useState(()=>(r??[]).map(f=>({id:ue(),file:f,progress:0,status:"idle"})));d.useEffect(()=>{O&&$(f=>{const c=[];for(const j of o){const b=f.find(X=>X.file===j);b?c.push(b):c.push({id:ue(),file:j,progress:0,status:"idle"})}return c})},[O,o]);const S=d.useCallback(f=>{s==null||s(f.map(c=>c.file))},[s]),me=d.useCallback((f,c)=>{if(!jt(f,g))return U.invalidType(g??"");if(x!==void 0&&f.size>x)return U.tooLarge(Re(x));if(h&&v!==void 0&&c>=v)return U.tooMany(v);if(a){const j=a(f);if(j)return j}return null},[g,x,v,h,a,U]),E=d.useCallback((f,c)=>{$(j=>j.map(b=>b.id===f?{...b,...c}:b))},[]),pe=d.useCallback(f=>{if(m)return;const c=[],j=[];let b=D.length;for(const R of f){const T=me(R,b);if(T){l==null||l(R,T),j.push(`${R.name}: ${T}`);continue}if(c.push({id:ue(),file:R,progress:0,status:"idle"}),b+=1,!h)break}if(ce(j.join(". ")),c.length===0)return;const X=h?[...D,...c]:c.slice(0,1);if($(X),S(X),i){const R=c.map(F=>F.file);c.forEach(F=>E(F.id,{status:"uploading",progress:0}));const T=n(F=>{var y;return(y=c.find(_=>_.file===F))==null?void 0:y.id},"findIdByFile");Promise.resolve(i(R,{onProgress:n((F,y)=>{const _=T(F);_&&E(_,{progress:Math.max(0,Math.min(100,y))})},"onProgress"),onSuccess:n(F=>{const y=T(F);y&&(E(y,{status:"success",progress:100}),le(U.uploaded(F.name)))},"onSuccess"),onError:n((F,y)=>{const _=T(F);_&&(E(_,{status:"error",error:y}),u(`${F.name}: ${y}`))},"onError")})).catch(F=>{const y=F instanceof Error?F.message:U.uploadFailed;c.forEach(_=>E(_.id,{status:"error",error:y})),u(y)})}},[m,D,me,l,h,i,S,E,U]),fe=d.useCallback(f=>{const c=D.filter(j=>j.id!==f);$(c),ce(""),S(c)},[D,S]),ge=d.useCallback(()=>{$([]),ce(""),S([])},[S]),he=d.useCallback(()=>{var f;m||(f=V.current)==null||f.click()},[m]),ve=M!==""||D.some(f=>f.status==="error"),Ae=d.useMemo(()=>({files:D,inputId:k,multiple:h,disabled:m,accept:g,maxSize:x,maxFiles:v,invalid:ve,labels:U,openFileDialog:he,addFiles:pe,removeFile:fe,clearFiles:ge}),[D,k,h,m,g,x,v,ve,U,he,pe,fe,ge]),qe=n(f=>{const c=f.target.files;!c||c.length===0||(pe(Array.from(c)),f.target.value="")},"handleInputChange");return e.jsx(ke.Provider,{value:Ae,children:e.jsxs("div",{className:I(p.root,oe),"data-slot":"file-upload","data-disabled":m?"":void 0,...ae,children:[e.jsx("input",{ref:V,id:k,type:"file",className:p.hiddenInput,accept:g,multiple:h,disabled:m,onChange:qe,tabIndex:-1,"aria-hidden":"true"}),se,e.jsx("div",{role:"status","aria-live":"polite","aria-atomic":"true",className:p.srOnly,"data-slot":"file-upload-status",children:ie}),e.jsx("div",{role:"alert","aria-live":"assertive","aria-atomic":"true",className:p.srOnly,"data-slot":"file-upload-alert",children:de}),M&&e.jsx(A,{variant:"caption",role:"alert",className:p.rejection,"data-slot":"file-upload-rejection",children:M})]})})},"FileUpload");w.displayName="FileUpload";const P=n(({className:t,children:o,onClick:r,onKeyDown:s,onDragEnter:i,onDragLeave:a,onDragOver:l,onDrop:g,...x})=>{const{addFiles:v,openFileDialog:h,disabled:m,invalid:B,multiple:oe,labels:se}=C(),[ae,U]=d.useState(!1),z=d.useRef(0),k=n(u=>{r==null||r(u),!u.defaultPrevented&&h()},"handleClick"),V=n(u=>{s==null||s(u),!u.defaultPrevented&&(m||(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),h()))},"handleKeyDown"),O=n(u=>{i==null||i(u),!m&&(u.preventDefault(),z.current+=1,u.dataTransfer.types.includes("Files")&&U(!0))},"handleDragEnter"),ie=n(u=>{a==null||a(u),!m&&(z.current=Math.max(0,z.current-1),z.current===0&&U(!1))},"handleDragLeave"),le=n(u=>{l==null||l(u),!m&&u.preventDefault()},"handleDragOver"),de=n(u=>{if(g==null||g(u),m)return;u.preventDefault(),z.current=0,U(!1);const M=Array.from(u.dataTransfer.files);M.length!==0&&v(oe?M:M.slice(0,1))},"handleDrop");return e.jsx("div",{role:"button",tabIndex:m?-1:0,"data-slot":"file-upload-dropzone","data-disabled":m?"":void 0,"data-dragging":ae?"":void 0,"data-invalid":B?"":void 0,"aria-disabled":m||void 0,className:I(p.dropzone,t),onClick:k,onKeyDown:V,onDragEnter:O,onDragLeave:ie,onDragOver:le,onDrop:de,...x,children:o??e.jsxs("div",{className:p.dropzoneContent,children:[e.jsx(Ve,{className:p.dropzoneIcon,"aria-hidden":"true"}),e.jsx(A,{variant:"small_body_medium",className:p.dropzoneTitle,children:se.dropzone})]})})},"FileUploadDropzone");P.displayName="FileUploadDropzone";const q=n(({children:t,className:o,onClick:r,disabled:s,...i})=>{const{openFileDialog:a,disabled:l,labels:g}=C(),x=s||l,v=n(h=>{r==null||r(h),!h.defaultPrevented&&a()},"handleClick");return e.jsx("button",{type:"button","data-slot":"file-upload-trigger","data-disabled":x?"":void 0,disabled:x,className:I(p.trigger,o),onClick:v,...i,children:t??g.browse})},"FileUploadTrigger");q.displayName="FileUploadTrigger";const N=n(({className:t,orientation:o="vertical",children:r,...s})=>{const{files:i}=C(),a=i.length>0;return!a&&!r?null:e.jsx("div",{"data-slot":"file-upload-list","data-orientation":o,"data-state":a?"active":"inactive",className:I(p.list,t),...s,children:r??i.map(l=>e.jsxs(K,{value:l.file,children:[e.jsx(ee,{}),e.jsx(te,{}),e.jsx(re,{}),e.jsx(ne,{})]},l.id))})},"FileUploadList");N.displayName="FileUploadList";const $e=d.createContext(null);function Z(){const t=d.useContext($e);if(!t)throw new Error("FileUploadItem sub-components must be used inside <FileUploadItem>");return t}n(Z,"useItem");const K=d.forwardRef(({value:t,className:o,children:r,...s},i)=>{const{files:a}=C(),l=a.find(g=>g.file===t);return l?e.jsx($e.Provider,{value:{item:l},children:e.jsx("div",{ref:i,"data-slot":"file-upload-item","data-status":l.status,className:I(p.item,o),...s,children:r})}):null});K.displayName="FileUploadItem";const ee=n(({className:t,...o})=>{const{item:r}=Z(),s=Ye(r.file.name),[i,a]=d.useState(null);return d.useEffect(()=>{if(s!=="IMAGE"){a(null);return}const l=URL.createObjectURL(r.file);return a(l),()=>URL.revokeObjectURL(l)},[r.file,s]),e.jsx("div",{"data-slot":"file-upload-item-preview",className:I(p.itemPreview,t),...o,children:s==="IMAGE"&&i?e.jsx("img",{src:i,alt:r.file.name,className:p.itemPreviewImage}):s==="VIDEO"?e.jsx(He,{className:p.itemPreviewIcon,"aria-hidden":"true"}):e.jsx(Je,{className:p.itemPreviewIcon,"aria-hidden":"true"})})},"FileUploadItemPreview");ee.displayName="FileUploadItemPreview";const te=n(({className:t,...o})=>{const{item:r}=Z();return e.jsxs("div",{"data-slot":"file-upload-item-metadata",className:I(p.itemMetadata,t),...o,children:[e.jsx(A,{variant:"small_body_medium",className:p.itemName,children:r.file.name}),e.jsx(A,{variant:"caption",className:p.itemSize,children:Re(r.file.size)}),r.error&&e.jsx(A,{variant:"caption",className:p.itemError,children:r.error})]})},"FileUploadItemMetadata");te.displayName="FileUploadItemMetadata";const re=n(({className:t,...o})=>{const{item:r}=Z(),{labels:s}=C();return r.status==="idle"||r.status==="error"?null:e.jsx("div",{"data-slot":"file-upload-item-progress","data-state":r.status,className:I(p.itemProgress,t),role:"progressbar","aria-label":s.progress(r.file.name),"aria-valuenow":r.progress,"aria-valuemin":0,"aria-valuemax":100,...o,children:e.jsx("div",{className:p.itemProgressFill,style:{width:`${r.progress}%`}})})},"FileUploadItemProgress");re.displayName="FileUploadItemProgress";const ne=n(({children:t,className:o,onClick:r,disabled:s,...i})=>{const{item:a}=Z(),{removeFile:l,disabled:g,labels:x}=C(),v=s||g,h=n(m=>{r==null||r(m),!m.defaultPrevented&&l(a.id)},"handleClick");return e.jsx("button",{type:"button","data-slot":"file-upload-item-delete","data-disabled":v?"":void 0,disabled:v,"aria-label":x.remove(a.file.name),className:I(p.itemDelete,o),onClick:h,...i,children:t??e.jsx(Oe,{className:p.itemDeleteIcon,"aria-hidden":"true"})})},"FileUploadItemDelete");ne.displayName="FileUploadItemDelete";const L=n(({children:t,className:o,onClick:r,disabled:s,...i})=>{const{clearFiles:a,disabled:l,files:g,labels:x}=C(),v=s||l||g.length===0,h=n(m=>{r==null||r(m),!m.defaultPrevented&&a()},"handleClick");return e.jsx("button",{type:"button","data-slot":"file-upload-clear","data-disabled":v?"":void 0,disabled:v,className:I(p.clear,o),onClick:h,...i,children:t??x.clear})},"FileUploadClear");L.displayName="FileUploadClear";w.__docgenInfo={description:'Root of the FileUpload compound component.\n\nOwns the file list state (controlled via `value`/`onValueChange` or uncontrolled via\n`defaultValue`), runs the validation pipeline (`accept`, `maxSize`, `maxFiles`,\n`onFileValidate`), and provides context to all sub-components.\n\nWhen `onUpload` is supplied, accepted files trigger an upload pass with progress,\nsuccess, and error callbacks that update item state in place.\n\n@component\n@param {FileUploadProps} props - Props for the root.\n@returns {JSX.Element} The compound provider plus a hidden native `<input type="file">`.\n\n@example\n<FileUpload accept="image/*" maxSize={5 * 1024 * 1024} multiple>\n  <FileUploadDropzone>Drop files here</FileUploadDropzone>\n  <FileUploadTrigger>Browse</FileUploadTrigger>\n  <FileUploadList />\n</FileUpload>',methods:[],displayName:"FileUpload",props:{multiple:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}};P.__docgenInfo={description:`Drag-and-drop surface for the FileUpload.

Listens to native HTML5 drag events and forwards valid drops to the root.
Acts as a focusable button: pressing \`Enter\` or \`Space\` opens the native picker.
Exposes \`data-disabled\`, \`data-dragging\`, and \`data-invalid\` for styling.

@component
@param {FileUploadDropzoneProps} props - Props for the dropzone.
@returns {JSX.Element} The drop surface.

@example
<FileUploadDropzone>Drag files here or click to browse</FileUploadDropzone>`,methods:[],displayName:"FileUploadDropzone"};q.__docgenInfo={description:`Button that opens the native file picker.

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
</FileUploadList>`,methods:[],displayName:"FileUploadList",props:{orientation:{defaultValue:{value:'"vertical"',computed:!1},required:!1}}};K.__docgenInfo={description:`Single file row.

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
</FileUploadItem>`,methods:[],displayName:"FileUploadItem",props:{value:{required:!0,tsType:{name:"File"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""}}};ee.__docgenInfo={description:`Renders an image thumbnail for image files or a file-type icon otherwise.

Image previews use \`URL.createObjectURL\` and revoke the URL on unmount to avoid leaks.

@component
@returns {JSX.Element} A thumbnail or icon for the current item's file.`,methods:[],displayName:"FileUploadItemPreview"};te.__docgenInfo={description:`Displays the file name, human-readable size, and any per-item error.

Uses \`convertBytesToReadable\` for the size string and the \`Body\` typography
component for consistent styling.

@component
@returns {JSX.Element} The metadata block for the current item.`,methods:[],displayName:"FileUploadItemMetadata"};re.__docgenInfo={description:'Linear progress bar for the current item.\n\nRenders only while `status === "uploading"` (or `status === "success"` with\n`progress === 100`), driven by the values reported through the root\'s\n`onUpload` helpers.\n\n@component\n@returns {JSX.Element | null} The progress bar, or `null` when the item is idle or errored.',methods:[],displayName:"FileUploadItemProgress"};ne.__docgenInfo={description:`Button that removes the current item from the list.

@component
@param {FileUploadItemDeleteProps} props - Props for the delete button.
@returns {JSX.Element} A \`<button>\` element with an \`X\` icon by default.

@example
<FileUploadItemDelete aria-label="Remove file" />`,methods:[],displayName:"FileUploadItemDelete"};L.__docgenInfo={description:`Button that clears every file from the list.

Disabled automatically when the list is empty or the root is disabled.

@component
@param {FileUploadClearProps} props - Props for the clear button.
@returns {JSX.Element} A \`<button>\` element.

@example
<FileUploadClear>Remove all</FileUploadClear>`,methods:[],displayName:"FileUploadClear"};const Mt={title:"Components/inputs/FileUpload",component:w,tags:["autodocs"],argTypes:{id:{control:{type:"text"},description:"Identificador único do input de arquivo"},accept:{control:{type:"text"},description:"Tipos de arquivo aceitos (formato HTML `accept`)"},maxSize:{control:{type:"number"},description:"Tamanho máximo por arquivo em bytes"},maxFiles:{control:{type:"number"},description:"Número máximo de arquivos permitidos na lista"},multiple:{control:{type:"boolean"},description:"Permite seleção de múltiplos arquivos"},disabled:{control:{type:"boolean"},description:"Desabilita a interação com o componente"}}},J={args:{multiple:!0},render:n(t=>e.jsxs(w,{...t,children:[e.jsx(P,{}),e.jsx(q,{}),e.jsx(N,{}),e.jsx(L,{})]}),"render")},W={args:{multiple:!0,maxFiles:5},render:n(t=>e.jsxs(w,{...t,children:[e.jsx(P,{children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("strong",{children:"Drop up to 5 files here"}),e.jsx("p",{style:{color:"var(--muted-foreground)",marginTop:4},children:"or click to browse"})]})}),e.jsx(N,{}),e.jsx(L,{})]}),"render")},H={render:n(()=>{const t=n(()=>{const[o,r]=d.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsxs(w,{multiple:!0,accept:"image/*",maxSize:2097152,onFileValidate:n(s=>s.name.toLowerCase().includes("test")?"Filenames containing 'test' are not allowed":null,"onFileValidate"),onFileReject:n((s,i)=>r(a=>[...a,`${s.name}: ${i}`]),"onFileReject"),children:[e.jsx(P,{children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("strong",{children:"Images only, max 2 MB each"}),e.jsx("p",{style:{color:"var(--muted-foreground)",marginTop:4},children:'Filenames with "test" will be rejected'})]})}),e.jsx(N,{}),e.jsx(L,{})]}),o.length>0&&e.jsxs("div",{style:{padding:12,borderRadius:"var(--radius-md)",border:"1px solid var(--destructive)",background:"var(--destructive-soft)",color:"var(--destructive-soft-foreground)"},children:[e.jsx("strong",{style:{color:"var(--destructive)"},children:"Rejected files"}),e.jsx("ul",{style:{margin:"8px 0 0",paddingLeft:18},children:o.map((s,i)=>e.jsx("li",{children:s},i))})]})]})},"ValidationDemo");return e.jsx(t,{})},"render")},G={render:n(()=>e.jsxs(w,{multiple:!0,onUpload:n(async(t,{onProgress:o,onSuccess:r})=>{await Promise.all(t.map(s=>new Promise(i=>{let a=0;const l=setInterval(()=>{a+=10,o(s,a),a>=100&&(clearInterval(l),r(s),i())},200)})))},"onUpload"),children:[e.jsx(P,{children:e.jsxs("div",{style:{textAlign:"center"},children:[e.jsx("strong",{children:"Drop files to simulate upload"}),e.jsx("p",{style:{color:"var(--muted-foreground)",marginTop:4},children:"Each file fills 0–100% over ~2s"})]})}),e.jsx(N,{}),e.jsx(L,{})]}),"render")},Q={args:{disabled:!0,multiple:!0},render:n(t=>e.jsxs(w,{...t,children:[e.jsx(P,{}),e.jsx(q,{}),e.jsx(N,{})]}),"render")},Y={render:n(()=>{const t=n(()=>{const[o,r]=d.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsxs(w,{multiple:!0,value:o,onValueChange:r,children:[e.jsx(P,{}),e.jsx(q,{}),e.jsx(N,{children:o.map(s=>e.jsxs(K,{value:s,children:[e.jsx(ee,{}),e.jsx(te,{}),e.jsx(re,{}),e.jsx(ne,{})]},`${s.name}-${s.size}`))}),e.jsx(L,{})]}),e.jsxs("p",{style:{color:"var(--muted-foreground)"},children:["Current value: ",o.length," file",o.length===1?"":"s"]})]})},"ControlledDemo");return e.jsx(t,{})},"render")};var Fe,xe,Ue;J.parameters={...J.parameters,docs:{...(Fe=J.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  args: {
    multiple: true
  },
  render: args => <FileUpload {...args}>
      <FileUploadDropzone />
      <FileUploadTrigger />
      <FileUploadList />
      <FileUploadClear />
    </FileUpload>
}`,...(Ue=(xe=J.parameters)==null?void 0:xe.docs)==null?void 0:Ue.source}}};var ye,je,Ie;W.parameters={...W.parameters,docs:{...(ye=W.parameters)==null?void 0:ye.docs,source:{originalSource:`{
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
}`,...(Ie=(je=W.parameters)==null?void 0:je.docs)==null?void 0:Ie.source}}};var be,_e,we;H.parameters={...H.parameters,docs:{...(be=H.parameters)==null?void 0:be.docs,source:{originalSource:`{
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
}`,...(we=(_e=H.parameters)==null?void 0:_e.docs)==null?void 0:we.source}}};var De,Pe,Ne;G.parameters={...G.parameters,docs:{...(De=G.parameters)==null?void 0:De.docs,source:{originalSource:`{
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
}`,...(Ne=(Pe=G.parameters)==null?void 0:Pe.docs)==null?void 0:Ne.source}}};var ze,Me,Te;Q.parameters={...Q.parameters,docs:{...(ze=Q.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  args: {
    disabled: true,
    multiple: true
  },
  render: args => <FileUpload {...args}>
      <FileUploadDropzone />
      <FileUploadTrigger />
      <FileUploadList />
    </FileUpload>
}`,...(Te=(Me=Q.parameters)==null?void 0:Me.docs)==null?void 0:Te.source}}};var Ce,Le,Se;Y.parameters={...Y.parameters,docs:{...(Ce=Y.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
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
}`,...(Se=(Le=Y.parameters)==null?void 0:Le.docs)==null?void 0:Se.source}}};const Tt=["Default","Multiple","WithValidation","WithDirectUpload","Disabled","Controlled"];export{Y as Controlled,J as Default,Q as Disabled,W as Multiple,G as WithDirectUpload,H as WithValidation,Tt as __namedExportsOrder,Mt as default};
