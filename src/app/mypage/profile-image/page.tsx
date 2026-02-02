"use client";

import { useState } from "react";
import {
    Box,
    Button,
    FormControl,
    FormLabel,
    Avatar,
    Spinner,
    VStack,
    Text, useToast,
} from "@chakra-ui/react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, storage } from "@/lib/firebase";
import {updateProfileImage} from "@/actions";
import {useRouter} from "next/navigation";
import imageCompression from "browser-image-compression";
import PageHeader from "@/app/components/page-header";

export default function ProfileImageForm() {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [saving, setSaving] = useState(false)
    const toast = useToast()
    const router = useRouter()

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const user = auth.currentUser;
        if (!user) {
            toast({
                title: "ログイン認証が切れています",
                status: "error",
                isClosable: true
            })
            return
        }

        setUploading(true);

        try {
            const compressed = await imageCompression(file, {
                maxSizeMB: 0.5, // 最大サイズ（MB）
                maxWidthOrHeight: 512, // 縦横の最大サイズ（px）
                useWebWorker: true,
            });
            const fileRef = ref(storage, `profile-images/${user.uid}/${file.name}`);
            await uploadBytes(fileRef, compressed);
            const url = await getDownloadURL(fileRef);
            setImageUrl(url);
        } catch (e: any) {
            console.error("アップロード失敗:", e);
            toast({
                title: "アップロードに失敗しました",
                description: e.message,
                status: "error",
                isClosable: true
            })
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async () => {
        if (imageUrl) {
            setSaving(true)
            try {
                const token = await auth.currentUser?.getIdToken()
                if (!token) {
                    toast({
                        title: "ログイン認証が切れています",
                        status: "error",
                        isClosable: true
                    })
                    return
                }
                await updateProfileImage(imageUrl, token)
                toast({
                    title: "保存しました",
                    status: "success",
                    isClosable: true
                })
                router.push("/mypage")
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                })
            } finally {
                setSaving(false)
            }
        }
    }

    return (
        <Box>
            <PageHeader title="プロフィール画像" backToPath="/mypage" />
            <Box maxW="md" mx="auto" my={3} px={3}>
                <Box p={3} borderWidth={1} borderRadius="lg" boxShadow="md">
                    <VStack spacing={4} align="stretch">
                        <FormControl>
                            <FormLabel>画像をアップロード</FormLabel>
                            <input type="file" accept="image/*" onChange={handleFileChange} hidden={true}/>
                        </FormControl>

                        {uploading && <Spinner size="lg" />}

                        {imageUrl && (
                            <Box textAlign="center">
                                <Avatar size="xl" src={imageUrl} mb={2} />
                                <Text fontSize="sm" color="gray.500">
                                    プレビュー
                                </Text>
                            </Box>
                        )}

                        <Button colorScheme="teal" variant="outline" onClick={() => document.querySelector<HTMLInputElement>("input[type=file]")?.click()}>
                            ファイルを選択
                        </Button>

                        <Button colorScheme="teal" onClick={handleSave} isLoading={saving} isDisabled={!imageUrl}>
                            保存
                        </Button>
                    </VStack>
                </Box>

            </Box>
        </Box>
    );
}