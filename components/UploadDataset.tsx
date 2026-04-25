"use client";

import { useState, useRef } from "react";
import { Upload, CheckCircle, AlertTriangle, Loader2, X, FileText } from "lucide-react";

interface IngestResult {
  ingested: number;
  errors: number;
  message: string;
}

export default function UploadDataset() {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<IngestResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const processFile = async (file: File) => {
    setUploading(true);
    setError(null);
    setResult(null);

    try {
      const ext = file.name.split(".").pop()?.toLowerCase();
      let records: Record<string, unknown>[] = [];

      if (ext === "json") {
        const text = await file.text();
        const parsed = JSON.parse(text);
        records = Array.isArray(parsed) ? parsed : [parsed];
      } else if (ext === "csv") {
        const text = await file.text();
        const lines = text.trim().split("\n");
        const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
        records = lines.slice(1).map((line) => {
          const values = line.split(",").map((v) => v.trim().replace(/"/g, ""));
          return Object.fromEntries(headers.map((h, i) => [h, values[i] ?? ""]));
        });
      } else if (ext === "xlsx" || ext === "xls") {
        const buffer = await file.arrayBuffer();
        const { read, utils } = await import("xlsx");
        const wb = read(buffer, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        records = utils.sheet_to_json(ws);
      } else {
        throw new Error("Unsupported format. Please use JSON, CSV, or XLSX.");
      }

      const res = await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-6">
        <h2 className="text-lg font-bold text-white mb-1">Upload Facility Dataset</h2>
        <p className="text-xs text-slate-400">
          Load your own data. Supports JSON, CSV, XLSX — we normalize field names automatically.
        </p>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
          dragging
            ? "border-cyan-500/60 bg-cyan-500/5"
            : "border-white/10 hover:border-cyan-500/30 hover:bg-white/2"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
      >
        <input
          ref={fileRef}
          type="file"
          accept=".json,.csv,.xlsx,.xls"
          className="hidden"
          onChange={handleFileChange}
        />

        {uploading ? (
          <div className="flex flex-col items-center gap-3 text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin text-cyan-400" />
            <span className="text-sm">Processing dataset...</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Upload className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">
                Drop your dataset here or click to browse
              </p>
              <p className="text-xs text-slate-500 mt-1">
                JSON · CSV · XLSX · Up to 10,000 records
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
              <div className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                facility_name
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                state/district
              </div>
              <div className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                notes
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Result */}
      {result && (
        <div className="mt-4 glass rounded-xl p-4 border border-emerald-500/20 flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-emerald-300">{result.message}</p>
            {result.errors > 0 && (
              <p className="text-xs text-amber-400 mt-1">
                {result.errors} records had validation errors and were skipped.
              </p>
            )}
          </div>
          <button onClick={() => setResult(null)} className="ml-auto text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {error && (
        <div className="mt-4 glass rounded-xl p-4 border border-red-500/20 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-300">Upload failed</p>
            <p className="text-xs text-slate-400 mt-1">{error}</p>
          </div>
          <button onClick={() => setError(null)} className="ml-auto text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
