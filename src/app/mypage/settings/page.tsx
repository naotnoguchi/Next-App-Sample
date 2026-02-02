'use client'

import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader,
    AlertDialogOverlay,
    Box, Button, Card, CardBody,
    Heading,
    StackDivider,
    useDisclosure, VStack
} from "@chakra-ui/react";
import React, {useRef, useState} from "react";
import NextLink from "next/link";
import {logout} from "@/utils/logout";
import PageHeader from "@/app/components/page-header";

export default function Settings() {
    const { isOpen, onOpen, onClose } = useDisclosure()
    const cancelRef = useRef<HTMLButtonElement>(null)
    const [isProcessing, setIsProcessing] = useState<boolean>(false)

    const handleLogout = async () => {
        setIsProcessing(true)
        await logout()
        window.location.href = "/"
    }

    return (
        <Box>
            <PageHeader title="設定" backToPath="/mypage" />
            <Box m={3}>
                <Card my={3}>
                    <CardBody p={0}>
                        <VStack divider={<StackDivider />} spacing={0} align='stretch'>
                            <Button py={6} as={NextLink} href="/mypage" variant="ghost" borderRadius='0' justifyContent='flex-start'>公開設定</Button>
                            <Button py={6} as={NextLink} href="/mypage" variant="ghost" borderRadius='0' justifyContent='flex-start'>通知設定</Button>
                            <Button py={6} as={NextLink} href="/mypage/settings/account" variant="ghost" borderRadius='0' justifyContent='flex-start'>アカウント</Button>
                        </VStack>
                    </CardBody>
                </Card>
                <Button as={NextLink} href="/mypage" borderRadius="full" w="full" boxShadow="md" colorScheme="gray">戻る</Button>
                <Button mt={10} borderRadius="full" w="full" boxShadow="md" colorScheme="red" onClick={onOpen}>ログアウト</Button>
                <AlertDialog leastDestructiveRef={cancelRef} isOpen={isOpen} onClose={onClose} >
                    <AlertDialogOverlay>
                        <AlertDialogContent mx={3}>
                            <AlertDialogHeader fontSize="lg" fontWeight="bold" >
                                ログアウト
                            </AlertDialogHeader>
                            <AlertDialogBody>
                                ログアウトします。
                                よろしいですか？
                            </AlertDialogBody>
                            <AlertDialogFooter>
                                <Button ref={cancelRef} onClick={onClose} isDisabled={isProcessing} >
                                    キャンセル
                                </Button>
                                <Button colorScheme="red" onClick={handleLogout} ml={3} isLoading={isProcessing} isDisabled={isProcessing} >
                                    ログアウト
                                </Button>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialogOverlay>
                </AlertDialog>
            </Box>
        </Box>
    )
}