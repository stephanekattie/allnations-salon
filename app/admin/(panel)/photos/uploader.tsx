"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
import { PHOTO_BUCKET } from "@/lib/photo-slots";
import { registerPhoto } from "./actions";

const MAX_SIDE = 2000;

/** Shrinks big phone photos to at most 2000px and saves them as JPEG. Falls back to the original file. */
async function prepare(file: File): Promise<{ blob: Blob; ext: string; width?: number; height?: number }> {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    if (blob) return { blob, ext: "jpg", width, height };
  } catch {
    // Browser couldn't read the image; upload it as it is.
  }
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
  return { blob: file, ext };
}

export function PhotoUploader({ salonId, slot, label = "+ Add photos", multiple = true }: { salonId: string; slot?: string; label?: string; multiple?: boolean }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function upload(files: FileList) {
    setError(null);
    const supabase = createClient();
    const list = Array.from(files);

    for (const [i, file] of list.entries()) {
      setStatus(`Uploading ${i + 1} of ${list.length}…`);
      const { blob, ext, width, height } = await prepare(file);
      const path = `${salonId}/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(PHOTO_BUCKET)
        .upload(path, blob, { contentType: blob.type || "image/jpeg", cacheControl: "31536000" });
      if (uploadError) {
        setError(`"${file.name}" couldn't be uploaded: ${uploadError.message}`);
        continue;
      }

      const result = await registerPhoto({ path, slot, width, height });
      if (result.error) setError(result.error);
    }

    setStatus(null);
    if (input.current) input.current.value = "";
    router.refresh();
  }

  return (
    <div className="stack" style={{ gap: 8 }}>
      <label className="btn btn-gold" style={{ cursor: status ? "default" : "pointer", alignSelf: "flex-start" }}>
        {status ?? label}
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple={multiple}
          hidden
          disabled={!!status}
          onChange={(e) => e.target.files?.length && upload(e.target.files)}
        />
      </label>
      {error && <p className="notice notice-error" style={{ margin: 0 }}>{error}</p>}
    </div>
  );
}
