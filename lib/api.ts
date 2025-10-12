// lib/api.ts
import axios from "axios";

export async function googleAuth(id_token: string) {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    const response = await axios.post(apiUrl!, { id_token });
    return response.data;
}