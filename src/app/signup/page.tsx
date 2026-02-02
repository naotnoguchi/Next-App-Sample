// app/signup/page.tsx
"use client";

import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Heading,
    Input,
    Stack,
    Text,
    useToast,
    Link, Center, Spinner,
} from "@chakra-ui/react";
import {useEffect, useState} from "react";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import {useFirebaseUser} from "@/context/firebase-auth-context";

export default function SignUpPage() {
    const user = useFirebaseUser()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const router = useRouter();

    const handleSignUp = async () => {
        if (!email || !password) {
            toast({ title: "メールアドレスとパスワードを入力してください", status: "warning" });
            return;
        }

        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // メール確認を送信
            await sendEmailVerification(user);

            toast({
                title: "確認メールを送信しました",
                description: "メールを確認し、認証リンクをクリックしてください。",
                status: "success",
            });

            router.push("/verify-email");
        } catch (error: any) {
            console.error("登録エラー:", error);
            toast({ title: "登録に失敗しました", description: error.message, status: "error" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) router.replace("/")
    }, [user]);

    if (user === undefined) return (
        <Center height="70hv">
            <Spinner size="xl" thickness="4px" color="teal" />
        </Center>
    )

    return (
        <Box maxW="md" mx="auto" mt={10} p={6} borderWidth={1} borderRadius="lg">
            <Heading mb={6}>新規登録</Heading>
            <Stack spacing={4}>
                <FormControl>
                    <FormLabel>メールアドレス</FormLabel>
                    <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </FormControl>
                <FormControl>
                    <FormLabel>パスワード</FormLabel>
                    <Input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </FormControl>
                <Button
                    colorScheme="blue"
                    onClick={handleSignUp}
                    isLoading={loading}
                >
                    登録して確認メールを送る
                </Button>
                <Text fontSize="sm" textAlign="center">
                    すでにアカウントをお持ちの方は{' '}
                    <Link as={NextLink} href="/login" color="blue.500">
                        ログインはこちら
                    </Link>
                </Text>
            </Stack>
        </Box>
    );
}
