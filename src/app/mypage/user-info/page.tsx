"use client"

import {
    Box,
    Button,
    Card,
    CardBody,
    Center,
    Heading, Spinner,
    Stack,
    StackDivider,
    Text,
    useToast,
    VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import {getMe} from "@/actions";
import React, {useEffect, useState} from "react";
import User from "@/types/models/user";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function UserInfo() {
    const [loading, setLoading] = useState(true)
    const [me, setMe] = useState<User>()
    const toast = useToast()

    useEffect(() => {
        const fetch = async () => {
            setLoading(true)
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
                const response = await getMe(token)
                setMe(response)
            } catch (e: any) {
                toast({
                    title: "会員情報の取得に失敗しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                });
            }
        }
        fetch().then(r => setLoading(false))
    }, []);

    if (loading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="会員情報" backToPath="/mypage" />
            <Card m={3}>
                <CardBody>
                    <Stack divider={<StackDivider />} spacing={3}>
                        <Box>
                            <Heading size='sm'>ユーザID</Heading>
                            <Text>{me?.username}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm'>表示名</Heading>
                            <Text>{me?.displayName}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm'>職業</Heading>
                            <Text>{me?.job}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm'>居住地</Heading>
                            <Text>{me?.location}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm'>自己紹介</Heading>
                            <Text whiteSpace="pre-wrap">{me?.introduction}</Text>
                        </Box>
                    </Stack>
                </CardBody>
            </Card>
            <VStack m={3} textAlign="center" spacing={3}>
                <Button as={NextLink} href="/mypage" borderRadius="full" w="full" boxShadow="md" >戻る</Button>
                <Button as={NextLink} href="/mypage/user-info/edit/input" borderRadius="full" w="full" colorScheme="teal" boxShadow="md">編集</Button>
            </VStack>
        </Box>
    )
}