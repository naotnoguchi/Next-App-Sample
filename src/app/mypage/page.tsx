"use client"

import {
    Box, Button, Card, CardBody, Center, Flex, IconButton,
    Image, Spinner,
    StackDivider,
    Text, useToast,
    VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import {getMe} from "@/actions";
import {useFirebaseUser} from "@/context/firebase-auth-context";
import React, {useEffect, useState} from "react";
import User from "@/types/models/user";
import {auth} from "@/lib/firebase";
import {FaRegEdit} from "react-icons/fa";

export default function Page() {
    const [loading, setLoading] = useState(false)
    const user = useFirebaseUser()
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
                    title: "エラーが発生しました",
                    status: "error",
                    isClosable: true
                })
            }
        }
        if (user) fetch().then(r => setLoading(false))

    }, []);

    if (loading || user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )


    if (user === null) {
        return (
            <Box m={3} textAlign="center">
                <Text>ログインするとマイページを確認できます。</Text>
                <Button
                    as={NextLink}
                    href={"/login"}
                    my={3}
                    borderRadius="full"
                    w="full"
                    boxShadow="md"
                    colorScheme="teal"
                >
                    ログイン
                </Button>
            </Box>
        );
    }

    return (
        <Box>
            <Box>
                <VStack m={3}>
                    <Box position="relative" w="150px" h="150px" mx="auto">
                        <Image
                            src={me?.profileImageUrl || "https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_user_3.png"}
                            alt="プロフィール画像"
                            borderRadius="full"
                            boxSize="100%"
                            objectFit="cover"
                        />

                        <IconButton
                            as={NextLink}
                            href="/mypage/profile-image"
                            aria-label="画像を変更"
                            icon={<FaRegEdit />}
                            color="black"
                            size="sm"
                            fontSize="lg"
                            colorScheme="teal"
                            position="absolute"
                            bottom="0"
                            right="0"
                            borderRadius="full"
                            boxShadow="md"
                            bg="white"
                            _hover={{ bg: "gray.100" }}
                        />
                    </Box>
                    <Text fontWeight="bold" fontSize="xl">{me?.displayName}</Text>
                    
                    <Box maxWidth="400px" width="100%" mx="auto">
                        <Flex justify="center" align="center" w="full" my={4}>
                            <Box textAlign="center" w="33%" px={2}>
                                <Text fontWeight="bold" fontSize="lg">{me?.likeCount}</Text>
                                <Text fontSize="sm" color="gray.500">いいね</Text>
                            </Box>
                            <Box as={NextLink} href="/mypage/followee" textAlign="center" w="33%" px={2}>
                                <Text fontWeight="bold" fontSize="lg">{me?.followCount}</Text>
                                <Text fontSize="sm" color="gray.500">フォロー</Text>
                            </Box>
                            <Box as={NextLink} href="/mypage/follower" textAlign="center" w="33%" px={2}>
                                <Text fontWeight="bold" fontSize="lg">{me?.followerCount}</Text>
                                <Text fontSize="sm" color="gray.500">フォロワー</Text>
                            </Box>
                        </Flex>
                    </Box>
                </VStack>
            </Box>
            <Box>
                <Card m={3}>
                    <CardBody p={0}>
                        <VStack divider={<StackDivider />} spacing={0} align="stretch">
                            <Button py={6} as={NextLink} href="/mypage/user-info" variant="ghost" borderRadius="0" justifyContent="flex-start">会員情報</Button>
                            <Button py={6} as={NextLink} href="/mypage/question" variant="ghost" borderRadius="0" justifyContent="flex-start">相談を管理</Button>
                            <Button py={6} as={NextLink} href="/mypage/career" variant="ghost" borderRadius="0" justifyContent="flex-start">経歴</Button>
                            <Button py={6} as={NextLink} href="/mypage/skill" variant="ghost" borderRadius="0" justifyContent="flex-start">スキル</Button>
                            <Button py={6} as={NextLink} href="/mypage/followee" variant="ghost" borderRadius="0" justifyContent="flex-start">フォロー</Button>
                            <Button py={6} as={NextLink} href="/mypage/follower" variant="ghost" borderRadius="0" justifyContent="flex-start">フォロワー</Button>
                            <Button py={6} as={NextLink} href={`/user/${me?.username}`} variant="ghost" borderRadius="0" justifyContent="flex-start">自分のプロフィール画面を確認</Button>
                            <Button py={6} as={NextLink} href="/mypage/settings" variant="ghost" borderRadius="0" justifyContent="flex-start">設定</Button>
                        </VStack>
                    </CardBody>
                </Card>
            </Box>
        </Box>
    );
}