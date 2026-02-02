// app/login/page.tsx
"use client";

import {
    Box,
    Button,
    Divider,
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
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, OAuthProvider } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {useRouter} from "next/navigation";
import NextLink from "next/link";
import {useFirebaseUser} from "@/context/firebase-auth-context";

export default function LoginPage() {
    const user = useFirebaseUser()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const router = useRouter();

    const handleLogin = async () => {
        if (!email || !password) {
            toast({ title: "メールアドレスとパスワードを入力してください", status: "warning" });
            return;
        }

        setLoading(true);
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            if (!result.user.emailVerified) {
                toast({ title: "メールアドレスが確認されていません", status: "info" });
                router.push("/verify-email");
                return;
            }

            //toast({ title: "ログイン成功", status: "success" });
            window.location.href = "/";
            //router.push("/");
        } catch (error: any) {
            console.error("ログインエラー:", error);
            toast({ title: "ログインに失敗しました", description: error.message, status: "error" });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const provider = new GoogleAuthProvider();
            const result = await signInWithPopup(auth, provider);
            toast({ title: "Googleでログインしました", status: "success" });
            router.push("/");
        } catch (error: any) {
            toast({ title: "Googleログインに失敗しました", description: error.message, status: "error" });
        }
    };

    const handleAppleLogin = async () => {
        try {
            const provider = new OAuthProvider("apple.com");
            const result = await signInWithPopup(auth, provider);
            toast({ title: "Appleでログインしました", status: "success" });
            router.push("/");
        } catch (error: any) {
            toast({ title: "Appleログインに失敗しました", description: error.message, status: "error" });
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
            <Heading mb={6}>ログイン</Heading>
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
                <Button colorScheme="blue" onClick={handleLogin} isLoading={loading}>
                    ログイン
                </Button>
                <Divider my={4} />
                <Button onClick={handleGoogleLogin} colorScheme="red" variant="outline">
                    Googleでログイン
                </Button>
                <Button onClick={handleAppleLogin} colorScheme="gray" variant="outline">
                    Appleでログイン
                </Button>
                <Text fontSize="sm" textAlign="center">
                    アカウントをお持ちでない方は{' '}
                    <Link as={NextLink} href="/signup" color="blue.500">
                        新規登録はこちら
                    </Link>
                </Text>
            </Stack>
        </Box>
    );
}
