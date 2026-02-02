"use client"

import {Avatar, Box, Button, Center, Flex, HStack, IconButton, Spinner, Text, useToast, VStack} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import NextLink from "next/link";
import {useFirebaseUser} from "@/context/firebase-auth-context";
import Message from "@/types/models/message";
import {auth} from "@/lib/firebase";
import {getMyConversations} from "@/actions";
import {set} from "@firebase/database";
import MessagePreview from "@/types/models/message-preview";
import {useRouter} from "next/navigation";
import dayjs from "dayjs";
import PageHeader from "@/app/components/page-header";
import {FaPlug, FaPlus} from "react-icons/fa";

export default function MessagePage() {
    const [loading, setLoading] = useState(false)
    const user = useFirebaseUser()
    const [previews, setPreviews] = useState<MessagePreview[]>()
    const toast = useToast()
    const router = useRouter()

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
                const response = await getMyConversations(token)
                setPreviews(response)
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                })
            } finally {
                setLoading(false)
            }
        }
        if (user) fetch().then()
    }, []);

    if (user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    if (user === null) return (
        <Box>
            <Box p={3} textAlign="center">
                <Text>ログインすると他のユーザと</Text>
                <Text>メッセージのやり取りができます。</Text>
                <Button as={NextLink} href={"/login"} my={3} borderRadius="full" height={8} colorScheme="teal">
                    <Text fontSize="sm">ログイン</Text>
                </Button>
            </Box>
        </Box>
    )

    return (
        <Box>
            <Box position="relative">
                <PageHeader title="メッセージ" />
                <IconButton aria-label="new" icon={<FaPlus />} variant="ghost" as={NextLink} href={"/message/new"} position="absolute" top={0} right={0} colorScheme="teal" borderRadius="full" size="lg" >追加</IconButton>
            </Box>
            <Box m={3}>
                <VStack spacing={0} w="full">
                    {previews && previews.map((preview) => (
                        <Box
                            key={preview.partnerId}
                            w="full"
                            px={4}
                            py={3}
                            borderBottom="1px"
                            borderColor="gray.100"
                            cursor="pointer"
                            onClick={() => router.push(`/message/${preview.partnerUsername}`)}
                            _hover={{ bg: "gray.50" }}
                        >
                            <HStack spacing={4} align="start">
                                <Avatar
                                    size="md"
                                    name={preview.partnerDisplayName}
                                    src={preview.partnerProfileImageUrl}
                                />
                                <Flex justify="space-between" w="full">
                                    <Box>
                                        <Text fontWeight="bold" fontSize="md">
                                            {preview.partnerDisplayName}
                                        </Text>
                                        <Text fontSize="sm" mt={1} noOfLines={1} color="gray.700">
                                            {preview.lastMessageContent}
                                        </Text>
                                    </Box>
                                    <Text fontSize="xs" color="gray.400">
                                        {dayjs(preview.lastMessageTime).format("MM/DD HH:mm")}
                                    </Text>
                                </Flex>
                            </HStack>
                        </Box>
                    ))}
                </VStack>
            </Box>
        </Box>
    )
}