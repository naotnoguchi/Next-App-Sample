'use client'

import {UserRegisterParamsProvider} from "@/context/UserRegisterParamsContext";
import React, {useEffect} from "react";
import {auth} from "@/lib/firebase";
import {getMe} from "@/actions";
import {useRouter} from "next/navigation";
import {useToast} from "@chakra-ui/react";

export default function UserRegisterLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const router = useRouter()
    const toast = useToast()

    useEffect(() => {
        const checkMe = async () => {
            try {
                const token = await auth.currentUser?.getIdToken()
                if (!token) {
                    router.replace("/signup")
                    return
                }
                await getMe(token)
                router.replace("/")
            } catch (e: any) {
                if (e.message?.includes("404")) {
                    return
                }
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                })
            }
        }
        checkMe().then()

    }, []);

    return (
        <UserRegisterParamsProvider>
            {children}
        </UserRegisterParamsProvider>
    )
}