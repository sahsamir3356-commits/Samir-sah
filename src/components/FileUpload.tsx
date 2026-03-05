import React, { useState } from 'react';
import { CloudUpload, Info, CheckCircle2 } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect(file);
    }
  };

  return (
    <section className="space-y-3">
      <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">Upload Payment Proof</h2>
      <div className="flex flex-col items-center justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#2bee6c]/30 rounded-xl cursor-pointer bg-[#2bee6c]/5 dark:bg-slate-800/50 hover:bg-[#2bee6c]/10 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {fileName ? (
              <>
                <CheckCircle2 className="text-[#2bee6c] mb-2 w-8 h-8" />
                <p className="mb-1 text-sm text-slate-700 dark:text-slate-300 font-medium">{fileName}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Click to change file</p>
              </>
            ) : (
              <>
                <CloudUpload className="text-[#2bee6c] mb-2 w-8 h-8" />
                <p className="mb-1 text-sm text-slate-700 dark:text-slate-300 font-medium">Click to upload screenshot</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">PNG, JPG or PDF (Max 5MB)</p>
              </>
            )}
          </div>
          <input className="hidden" type="file" onChange={handleFileChange} accept="image/*,.pdf" />
        </label>
      </div>
      <div className="flex gap-2 items-start bg-blue-50 dark:bg-blue-900/10 p-3 rounded-lg border border-blue-100 dark:border-blue-900/20">
        <Info className="text-blue-500 w-4 h-4 mt-0.5 shrink-0" />
        <p className="text-[11px] text-blue-700 dark:text-blue-300 leading-tight">
          Your uploaded receipt is encrypted and only visible to the shop administrator for verification.
        </p>
      </div>
    </section>
  );
};
