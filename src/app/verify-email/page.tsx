// app/verify-email/page.tsx
"use client";

import {
    Box,
    Button,
    Heading,
    Stack,
    Text,
    useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { sendEmailVerification } from "firebase/auth";

export default function VerifyEmailPage() {
    const [emailVerified, setEmailVerified] = useState(false);
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const router = useRouter();

    useEffect(() => {
        const interval = setInterval(async () => {
            await auth.currentUser?.reload();
            const user = auth.currentUser;
            if (user?.emailVerified) {
                clearInterval(interval);
                setEmailVerified(true);
                toast({ title: "メール確認が完了しました", status: "success" });
                router.push("/user-register/input");
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [toast, router]);

    const handleResend = async () => {
        try {
            setLoading(true);
            if (auth.currentUser) {
                await sendEmailVerification(auth.currentUser);
                toast({
                    title: "確認メールを再送信しました",
                    status: "info",
                });
            }
        } catch (e: any) {
            toast({ title: "再送信に失敗しました", description: e.message, status: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box maxW="md" mx="auto" mt={10} p={6} borderWidth={1} borderRadius="lg" textAlign="center">
    <Heading mb={4}>メールアドレスを確認してください</Heading>
        <Text mb={6}>ご登録のメールアドレスに確認リンクを送信しました。<br />確認リンクをクリックした後、この画面は自動的に切り替わります。</Text>
    <Stack spacing={4}>
    <Button onClick={handleResend} isLoading={loading} colorScheme="blue">
        確認メールを再送信
        </Button>
        </Stack>
        </Box>
    );
}
