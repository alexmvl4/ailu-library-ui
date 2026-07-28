import { Upload, type UploadFile } from '@ailu-ui/react';
import { useState } from 'react';

export function UploadPreview() {
  const [archivos, setArchivos] = useState<UploadFile[]>([
    { id: 'demo-1', name: 'credencial-socio.pdf', size: 284_120, status: 'done' },
    { id: 'demo-2', name: 'rutina-agosto.xlsx', size: 51_400, status: 'uploading', progress: 62 },
  ]);

  return (
    <Upload
      className="max-w-md"
      multiple
      maxSize={5 * 1024 * 1024}
      value={archivos}
      onChange={setArchivos}
      description="PDF, JPG o PNG · hasta 5 MB por archivo"
    />
  );
}
