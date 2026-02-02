// context/firebase-auth-context.tsx
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onIdTokenChanged, User as firebaseUser } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {usePathname, useRouter} from "next/navigation";
import {getMe} from "@/actions";
import User from "@/types/models/user";
import {useToast} from "@chakra-ui/react";


type UserContextType = {
    appUser: User | null;
    loading: boolean;
    refreshUser: () => Promise<void>;
};

const FirebaseAuthContext = createContext<firebaseUser | null | undefined>(undefined);
const AppUserContext = createContext<UserContextType>({
    appUser: null,
    loading: true,
    refreshUser: async () => {},
});

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [firebaseUser, setFirebaseUser] = useState<firebaseUser | null | undefined>(undefined);
    const [appUser, setAppUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true);
    const pathname = usePathname()
    const router = useRouter();
    const toast = useToast()

    const fetchAppUser = async () => {
        console.log("try")
        try {
            const token = await auth.currentUser?.getIdToken();
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "error",
                    isClosable: true
                })
                return
            }
            const response = await getMe(token)
            setAppUser(response)
        } catch (e: any) {
            if (e.message?.includes("404") && !pathname?.startsWith("/user-register")) {
                router.replace("/user-register/input");
            }
        }
    }

    useEffect(() => {
        // ユーザー状態を監視（ログイン/ログアウト）
        const unsubscribeAuth = auth.onAuthStateChanged(async (firebaseUser) => {
            console.log("[firebase-auth-context]onAuthStateChange. firebaseUser: "+firebaseUser+", firebaseUser.emailVerified: "+firebaseUser?.emailVerified)
            if (firebaseUser) {
                setFirebaseUser(firebaseUser)
                if (!firebaseUser.emailVerified && pathname != "/verify-email") {
                    router.replace("/verify-email");
                } else {
                    fetchAppUser().then()
                }
            }
        });

        // トークンが更新されたことを監視
        const unsubscribeToken = onIdTokenChanged(auth, setFirebaseUser);

        return () => {
            unsubscribeAuth();
            unsubscribeToken();
        };
    }, []);

    return (
        <FirebaseAuthContext.Provider value={firebaseUser}>
            <AppUserContext.Provider
                value={{
                    appUser,
                    loading,
                    refreshUser: fetchAppUser, // 外部から明示的に呼べるようにする
                }}
            >
                {children}
            </AppUserContext.Provider>
        </FirebaseAuthContext.Provider>
    );
};

export const useFirebaseUser = () => useContext(FirebaseAuthContext);
export const useAppUser = () => useContext(AppUserContext);