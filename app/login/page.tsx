"use client";

import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { googleAuth } from "@/lib/api";

export default function HomePage() {
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!;

    const handleSuccess = async (credentialResponse: any) => {
        try {
            const id_token = credentialResponse.credential;
            console.log("✅ Google ID Token:", id_token);

            const data = await googleAuth(id_token);
            console.log("✅ Backend response:", data);

            alert(`Login success! Welcome ${data?.user?.full_name || "user"}`);
        } catch (error: any) {
            console.error("❌ Error:", error.response?.data || error.message);
            alert("Login failed!");
        }
    };

    const handleError = () => {
        console.log("❌ Google Login failed");
    };

    return (
        <main className="flex min-h-screen flex-col items-center justify-center">
            <GoogleOAuthProvider clientId={clientId}>
                <h1 className="text-2xl mb-4 font-semibold">Google Login Test</h1>
                <GoogleLogin
                    onSuccess={handleSuccess}
                    onError={handleError}
                    useOneTap
                />
            </GoogleOAuthProvider>
        </main>
    );
}
