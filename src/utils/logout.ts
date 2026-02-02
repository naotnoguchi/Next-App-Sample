// utils/logout.ts
import { auth } from "@/lib/firebase";

export const logout = async () => {
    try {
        // Firebase の認証状態をクリア
        await auth.signOut();

        // __session Cookie を削除
        document.cookie = "__session=; path=/; max-age=0; secure; samesite=lax";

        // バックエンドのセッション削除
        await fetch("/api/auth/logout", { method: "POST" });
    } catch (error) {
        console.error("ログアウト失敗:", error);
    }
};