import { FileText, Upload, X } from "lucide-react";
import { useRef, useState, type ChangeEvent, type DragEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";

interface UploadReceiptModalProps {
  onClose: () => void;
  onUpload: (file: File) => void | Promise<void>;
}

export default function UploadReceiptModal({ onClose, onUpload }: UploadReceiptModalProps) {
  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf"];

  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null); // selected receipt file
  const [dragging, setDragging] = useState(false); // drag-over highlight state
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = (selectedFile: File) => {
  if (!ALLOWED_TYPES.includes(selectedFile.type)) {
    setError("Receipt must be a PNG, JPG, or PDF.");
    return;
  }

  if (selectedFile.size > MAX_FILE_SIZE) {
    setError("Receipt must be 10MB or smaller.");
    return;
  }

  setError("");
  setFile(selectedFile);
};


  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const selectedFile = event.dataTransfer.files[0];
    if (selectedFile) {
      handleFile(selectedFile);
    }
  };

  const handleSubmit = async () => {
    if (!file || isUploading) {
      return;
    }

    try {
      setIsUploading(true);
      setError("");
      await onUpload(file);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-[min(400px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-white/10 bg-[#0f1b2d] p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20"
        >
          <X className="h-3 w-3" strokeWidth={2.2} />
        </button>

        <h2 className="mb-1 text-xl font-bold text-white">Upload Receipt</h2>
        <div className="mb-5 h-px bg-white/10" />

        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,application/pdf"
          className="hidden"
          onChange={handleInputChange}
        />

        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-8 transition-all ${
            dragging
              ? "border-violet-400 bg-violet-400/10"
              : "border-white/20 bg-[#162240] hover:border-white/40 hover:bg-[#1a2a50]"
          }`}
        >
          {file ? (
            <div className="flex flex-col items-center gap-1 text-center">
              <div className="mb-1 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/20">
                <FileText className="h-5 w-5 text-violet-300" strokeWidth={1.8} />
              </div>
              <p className="max-w-[200px] truncate text-sm font-semibold text-white">{file.name}</p>
              <p className="text-xs text-white/40">{(file.size / 1024).toFixed(0)} KB</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1 text-center">
              <Upload className="mb-1 h-7 w-7 text-white/40" strokeWidth={1.8} />
              <p className="text-sm font-semibold text-white">Drop your file here</p>
              <p className="text-xs text-white/40">PNG, JPG, PDF max 10MB</p>
            </div>
          )}
        </div>

        {file && (
          <button
            onClick={handleRemove}
            className="mt-3 w-full text-center text-xs text-red-400/70 transition-colors hover:text-red-400"
          >
            Remove file
          </button>
        )}

        {error && (
          <p className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
            {error}
          </p>
        )}

        <div className="mt-5 flex gap-3">
          <button
            onClick={onClose}
            disabled={isUploading}
            className="flex-1 rounded-xl border border-white/10 py-2.5 text-sm font-semibold text-white/60 transition-colors hover:bg-white/5"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!file || isUploading}
            className={`flex-1 rounded-xl py-2.5 text-sm font-bold transition-all ${
              file && !isUploading
                ? "cursor-pointer bg-violet-500 text-white hover:bg-violet-400"
                : "cursor-not-allowed bg-violet-500/30 text-white/30"
            }`}
          >
            {isUploading ? "Uploading..." : "Upload Receipt"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
