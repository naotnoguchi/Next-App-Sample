"use client";

import {Avatar, Box, Button, FormControl, FormLabel, Input, Spinner, Text, useToast, VStack} from "@chakra-ui/react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage, auth } from "@/lib/firebase";
import imageCompression from "browser-image-compression";
import {useState} from "react";

export function ImageUploadInput({
    onImageUpload,
}: {
    onImageUpload: (url: string) => void;
}) {
    const [uploading, setUploading] = useState(false);
    const toast = useToast()

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        const user = auth.currentUser;
        if (!user) return;

        setUploading(true);

        try {
            for (const file of files) {
                const compressed = await imageCompression(file, {
                    maxSizeMB: 1.0, // 最大サイズ（MB）
                    maxWidthOrHeight: 1024, // 縦横の最大サイズ（px）
                    useWebWorker: true,
                });
                const fileRef = ref(storage, `qa-images/${user.uid}/${file.name}`);
                await uploadBytes(fileRef, compressed);
                const url = await getDownloadURL(fileRef);
                onImageUpload(url); // ✅ 1枚ごとに親へ報告
            }
        } catch (e: any) {
            toast({
                title: "アップロードに失敗しました",
                description: e.message,
                status: "error",
                isClosable: true
            })
        } finally {
            e.target.value = ""; // 同じファイル再選択を許容
            setUploading(false);
        }
    };

    return (
        <VStack spacing={4} align="stretch">
            <input type="file" accept="image/*" onChange={handleUpload} hidden={true}/>

            {uploading
                ? <Spinner size="lg"/>
                : <Button colorScheme="teal" variant="outline"
                      onClick={() => document.querySelector<HTMLInputElement>("input[type=file]")?.click()}>
                    ファイルを選択
                </Button>
            }
        </VStack>
    );
}