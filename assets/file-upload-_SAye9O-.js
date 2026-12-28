const e=`import { FileUpload, FileUploadDropzone, FileUploadList } from "@gaia-dev/ui";

export default function Example() {
  return (
    <FileUpload
      accept="image/*"
      maxSize={2 * 1024 * 1024}
      style={{ width: "100%", maxWidth: 420 }}
    >
      <FileUploadDropzone>
        <div style={{ textAlign: "center" }}>
          <strong>Solte uma imagem aqui</strong>
          <p style={{ color: "var(--muted-foreground)" }}>
            ou clique para escolher, até 2 MB
          </p>
        </div>
      </FileUploadDropzone>
      <FileUploadList />
    </FileUpload>
  );
}
`;export{e as default};
