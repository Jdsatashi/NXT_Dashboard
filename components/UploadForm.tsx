"use client";

import { useState } from "react";
import { toast, Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ENV from "@/utils/env";

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [key, setKey] = useState("");

  async function handleUpload() {
    if (!file) return toast.error("Please select file");
    setUploading(true);

    try {
      // 1️⃣ Request backend key
      const createRes = await fetch(
        `${ENV.API_FILEUPLOAD_URL}/files/create-file`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ service: "celpip", file_name: file.name }),
        }
      );

      const { path } = await createRes.json();
      setKey(path);

      // 2️⃣ Decide upload route
      const uploadRoute =
        file.size > 100 * 1024 * 1024
          ? `${window.location.origin}/api/upload/multipart`
          : `${window.location.origin}/api/upload/simple`;
      console.log(`Upload route: ${uploadRoute}`);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("key", path);

      const uploadRes = await fetch(uploadRoute, {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) throw new Error(`Upload failed: ${uploadRes.status}`);

      toast.success("✅ Uploaded successfully to R2!");

      // 3️⃣ Notify backend to process/convert
      await fetch(`${ENV.API_FILEUPLOAD_URL}/files/upload`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: "celpip", path }),
      });

      toast.success("🎉 File conversion complete!");
    } catch (err: any) {
      console.error(err);
      console.log(err);
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-12 border rounded-xl p-6 bg-card">
      <Toaster richColors position="top-center" />
      <h2 className="font-semibold text-lg mb-4">Upload to R2 Test</h2>

      <Input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
      />
      <Button
        className="mt-4 w-full"
        onClick={handleUpload}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : "Upload File"}
      </Button>

      {key && (
        <p className="text-xs mt-3 text-muted-foreground">
          Uploaded key: <span className="font-mono">{key}</span>
        </p>
      )}
    </div>
  );
}
