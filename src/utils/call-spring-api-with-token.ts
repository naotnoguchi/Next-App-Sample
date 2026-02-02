// lib/api/callSpringApiWithToken.ts
"use server";

import { API_BASE_URL } from "@/config/apiConfig";

type ApiOptions = {
    path: string;
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    token?: string;
    body?: any;
};

export async function callSpringApiWithToken<T>({
    path,
    method = "GET",
    token,
    body,
}: ApiOptions): Promise<T> {
    const url = `${API_BASE_URL}${path}`;
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    console.log(`[callSpringApiWithToken] ${method} ${url}`);
    if (token) {
        console.log(`[callSpringApiWithToken] Bearer Token (short): ${token.slice(0, 10)}...`);
    }
    if (body) {
        console.log(`[callSpringApiWithToken] Request Body:`, body);
    }

    try {
        const res = await fetch(url, {
            method,
            headers,
            cache: "no-store",
            ...(body ? { body: JSON.stringify(body) } : {}),
        });

        console.log(`[callSpringApiWithToken] Response Status: ${res.status}`);

        if (!res.ok) {
            const text = await res.text().catch(() => "");
            console.error(`[callSpringApiWithToken] Error Body: ${text}`);
            throw new Error(res.status+": "+text);
        }

        if (res.status === 204 || res.headers.get("content-length") === "0") {
            return null as T;
        }

        const contentType = res.headers.get("content-type");

        if (contentType?.includes("application/json")) {
            const json = await res.json();
            console.log(`[callSpringApiWithToken] Response JSON:`, json);
            return json as T;
        } else {
            const text = await res.text();
            console.log(`[callSpringApiWithToken] Response Text:`, text);
            return text as T;
        }
    } catch (err) {
        console.error("[callSpringApiWithToken] 呼び出し失敗:", err);
        throw err;
    }
}