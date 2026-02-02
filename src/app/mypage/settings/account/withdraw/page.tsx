'use client'

import {
    AlertDialog, AlertDialogBody,
    AlertDialogContent, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogOverlay, Box,
    Button, Heading,
    Text,
    useDisclosure, useToast, VStack
} from "@chakra-ui/react";
import React, {useRef, useState} from "react";
import NextLink from "next/link";
import {deleteMe} from "@/actions";
import {logout} from "@/utils/logout";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function Page() {
    const { isOpen, onOpen, onClose } = useDisclosure()
    const cancelRef = useRef<HTMLButtonElement>(null)
    const [isProcessing, setIsProcessing] = useState(false)
    const toast = useToast()

    const handleWithdraw = async () => {
        setIsProcessing(true)
        try {
            const token = await auth.currentUser?.getIdToken()
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "info",
                    isClosable: true
                })
                return
            }
            await deleteMe(token)
            await logout()
            window.location.href = "/mypage/settings/account/withdraw/complete"
        } catch (e: any) {
            toast({ title: "エラーが発生しました", description: e.message, status: "error" });
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <Box>
            <PageHeader title="アカウント削除" backToPath="/mypage/settings/account" />
            <Box m={3}>
                <Text my={3}>
                    アカウントを削除すると各種機能が利用できなくなります。
                </Text>
                <VStack spacing={3}>
                    <Button as={NextLink} href="/mypage/settings/account" my={3} borderRadius="full" w="full" boxShadow="md" colorScheme="gray">戻る</Button>
                    <Button my={3} borderRadius="full" w="full" boxShadow="md" colorScheme='red' onClick={onOpen}>アカウント削除</Button>
                </VStack>
                <AlertDialog leastDestructiveRef={cancelRef} isOpen={isOpen} onClose={onClose} >
                    <AlertDialogOverlay>
                        <AlertDialogContent mx={3}>
                            <AlertDialogHeader fontSize="lg" fontWeight="bold" >
                                アカウント削除
                            </AlertDialogHeader>
                            <AlertDialogBody>
                                アカウントを削除します。よろしいですか？
                            </AlertDialogBody>
                            <AlertDialogFooter>
                                <Button ref={cancelRef} onClick={onClose} isDisabled={isProcessing} >
                                    キャンセル
                                </Button>
                                <Button colorScheme="red" onClick={handleWithdraw} ml={3} isLoading={isProcessing} isDisabled={isProcessing} >
                                    削除
                                </Button>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialogOverlay>
                </AlertDialog>
            </Box>
        </Box>
    )
}