'use client'

import {
    Box,
    Button,
    Card,
    CardBody, Center,
    Heading, Spinner,
    Stack,
    StackDivider,
    Text, useToast, VStack
} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {useUserRegisterParams} from "@/context/UserRegisterParamsContext";
import NextLink from "next/link";
import {getMe, postUser} from "@/actions";
import {useAppUser, useFirebaseUser} from "@/context/firebase-auth-context";
import {auth} from "@/lib/firebase";

export default function UserRegisterConfirm() {
    const user = useFirebaseUser()
    const userContext = useAppUser()
    const { userRegisterParams, setUserRegisterParams } = useUserRegisterParams()
    const [isProcessing, setIsProcessing] = useState(false)
    const router = useRouter()
    const toast = useToast()

    const handleSubmit = async () => {
        setIsProcessing(true)
        try {
            if (user && user.email) {
                const token = await auth.currentUser?.getIdToken()
                if (!token) {
                    toast({
                        title: "ログインが必要です",
                        status: "info",
                        isClosable: true
                    })
                    return
                }
                await postUser(user.email, userRegisterParams, token)
                toast({ title: "会員登録が完了しました", status: "success" })
                userContext.refreshUser
                router.push("/")
            }
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        } finally {
            setIsProcessing(false)
        }
    }

    useEffect(() => {
        if (userRegisterParams.username == "" || userRegisterParams.displayName == "") {
            router.push('/user-register/input')
        }
    }, []);

    if (user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    if (user === null) router.push("/login")

    return (
        <Box m={3}>
            <Heading size="md" textAlign="center">会員情報登録</Heading>
            <Text my={3}>以下の内容で会員情報を登録します。</Text>
            <Card my={3}>
                <CardBody>
                    <Stack divider={<StackDivider />} spacing={3}>
                        <Box>
                            <Heading size='xs' mb={3}>メールアドレス</Heading>
                            <Text>{user?.email}</Text>
                        </Box>
                        <Box>
                            <Heading size='xs' mb={3}>ユーザID</Heading>
                            <Text>{userRegisterParams.username}</Text>
                        </Box>
                        <Box>
                            <Heading size='xs' mb={3}>表示名</Heading>
                            <Text>{userRegisterParams.displayName}</Text>
                        </Box>
                        <Box>
                            <Heading size='xs' mb={3}>職業</Heading>
                            <Text>{userRegisterParams.job}</Text>
                        </Box>
                        <Box>
                            <Heading size='xs' mb={3}>居住地</Heading>
                            <Text>{userRegisterParams.location}</Text>
                        </Box>
                        <Box>
                            <Heading size='xs' mb={3}>自己紹介</Heading>
                            <Text whiteSpace="pre-wrap">{userRegisterParams.introduction}</Text>
                        </Box>
                    </Stack>
                </CardBody>
            </Card>
            <VStack my={3} spacing={3}>
                <Button as={NextLink} href='/user-register/input' borderRadius="full" w="full" boxShadow="md" isDisabled={isProcessing}>修正</Button>
                <Button borderRadius="full" w="full" colorScheme="teal" boxShadow="md" onClick={handleSubmit} isLoading={isProcessing} isDisabled={isProcessing}>登録</Button>
            </VStack>
        </Box>
    )
}