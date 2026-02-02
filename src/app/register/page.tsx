// app/register/page.tsx
"use client";

import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Input,
    VStack,
    Text,
    useToast,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { auth } from "@/lib/firebase";
import { updateProfile, updatePassword } from "firebase/auth";

export default function RegisterPage() {
    const router = useRouter();
    const toast = useToast();
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        const user = auth.currentUser;

        if (!user) {
            toast({ title: "未認証の状態です", status: "error" });
            return;
        }

        if (password.length < 8 || !/\d/.test(password)) {
            toast({
                title: "パスワードが不正です",
                description: "8文字以上で、少なくとも1つの数字を含めてください。",
                status: "warning",
            });
            return;
        }

        try {
            await updateProfile(user, { displayName: name });
            await updatePassword(user, password);
            toast({ title: "登録完了", status: "success" });
            router.push("/");
        } catch (error: any) {
            toast({ title: "エラー", description: error.message, status: "error" });
        }
    };

    return (
        <Box maxW="md" mx="auto" mt={20} p={6} borderWidth={1} borderRadius="md">
            <form onSubmit={handleRegister}>
                <VStack spacing={4} align="stretch">
                    <Text fontSize="lg" fontWeight="bold" textAlign="center">
                        プロフィール登録
                    </Text>
                    <FormControl isRequired>
                        <FormLabel>名前</FormLabel>
                        <Input
                            placeholder="名前"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </FormControl>
                    <FormControl isRequired>
                        <FormLabel>パスワード</FormLabel>
                        <Input
                            placeholder="パスワード"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </FormControl>
                    <Button type="submit" colorScheme="blue">
                        登録
                    </Button>
                </VStack>
            </form>
        </Box>
    );
}
