// lib/api.ts
import ENV from "@/utils/env";
import axios from "axios";

export async function googleAuth(id_token: string) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const response = await axios.post(apiUrl!, { id_token });
  return response.data;
}

export async function createFile(service: string, fileName: string) {
  const res = await fetch(`${ENV.API_FILEUPLOAD_URL}/files/create-file`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service, fileName }),
  });

  if (!res.ok) throw new Error(`Create file failed (${res.status})`);
  return res.json();
}

export async function notifyBackend(service: string, path: string) {
  const res = await fetch(`${ENV.API_FILEUPLOAD_URL}/files/upload`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ service, path }),
  });

  if (!res.ok) throw new Error(`Notify backend failed (${res.status})`);
  return res.json();
}
