"use client"

import React, {useEffect, useState} from "react";
import Message from "@/types/models/message";
import {auth} from "@/lib/firebase";
import {Box, Button, Center, HStack, Spinner, Text, Textarea, useToast, VStack} from "@chakra-ui/react";
import {checkFollowStatus, followUser, getConversation, sendMessage} from "@/actions";
import {useAppUser, useFirebaseUser} from "@/context/firebase-auth-context";
import {Input} from "@chakra-ui/input";
import PageHeader from "@/app/components/page-header";

export default function MessageUserPage({ params }: {params: { username: string }}) {
    const userContext = useAppUser()
    const [loading, setLoading] = useState(false)
    const [messages, setMessages] = useState<Message[]>()
    const [followStatus, setFollowStatus] = useState<boolean | undefined>()
    const [checking, setChecking] = useState(true)
    const [following, setFollowing] = useState(false)
    const [input, setInput] = useState("")
    const [sending, setSending] = useState(false)
    const toast = useToast()

    useEffect(() => {
        const fetch = async () => {
            setLoading(true)
            try {
                const token = await auth.currentUser?.getIdToken()
                if (!token) {
                    toast({
                        title: "ログインが必要です",
                        status: "error",
                        isClosable: true
                    })
                    return
                }
                const response = await getConversation(params.username, token)
                setMessages(response)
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
        fetch().then()
    }, []);

    const check = async () => {
        setChecking(true)
        try {
            const token = await auth.currentUser?.getIdToken()
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "error",
                    isClosable: true
                })
                return
            }
            const response = await checkFollowStatus(params.username, token)
            setFollowStatus(response)
        } catch (e: any) {
            toast({
                title: "エラーが発生しました",
                description: e.message,
                status: "error",
                isClosable: true
            })
        } finally {
            setChecking(false)
        }
    }

    useEffect(() => {
        check().then(r => null)
    }, []);

    const handleFollow = async () => {
        setFollowing(true)
        try {
            const token = await auth.currentUser?.getIdToken()
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "error",
                    isClosable: true
                })
                return
            }
            await followUser(params.username, token)
            toast({
                title: "フォローしました",
                status: "success",
                isClosable: true
            })
            await check()
        } catch (e: any) {
            toast({
                title: "エラーが発生しました",
                description: e.message,
                status: "error",
                isClosable: true
            })
        } finally {
            setFollowing(false)
        }
    }

    const handleSend = async () => {
        setSending(true)
        try {
            const token = await auth.currentUser?.getIdToken()
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "error",
                    isClosable: true
                })
                return
            }
            await sendMessage(params.username, input, token)
            setInput("")
            const response = await getConversation(params.username, token)
            setMessages(response)
        } catch (e: any) {
            toast({
                title: "エラーが発生しました",
                description: e.message,
                status: "error",
                isClosable: true
            })
        } finally {
            setSending(false)
        }
    }

    if (loading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title={`${params.username}`} backToPath="/message" />
            <VStack spacing={4} p={4}>
                <VStack spacing={3} align="stretch" w="full">
                    {messages && messages.map(msg => (
                        <HStack key={msg.id} justify={msg.sender.id === userContext.appUser?.id ? "flex-end" : "flex-start"}>
                            <Box
                                p={3}
                                borderRadius="md"
                                bg={msg.sender.id === userContext.appUser?.id ? "teal.100" : "white"}
                            >
                                <Text>{msg.content}</Text>
                            </Box>
                        </HStack>
                    ))}
                </VStack>

                {checking
                    ? null
                    : followStatus
                        ? <HStack w="full" align="end">
                            <Textarea value={input} fontSize="16px" bg="white" onChange={(e) => setInput(e.target.value)} placeholder="メッセージを入力" />
                            <Button onClick={handleSend} colorScheme="teal" isDisabled={!input} isLoading={sending}>送信</Button>
                        </HStack>
                        : <VStack bg="white" p={3} w="full" maxW="640px">
                            <Text>フォローするとメッセージを送れます</Text>
                            <Button colorScheme="teal" borderRadius="full" onClick={handleFollow} isLoading={following}>フォロー</Button>
                        </VStack>
                }
            </VStack>
        </Box>
    )
}