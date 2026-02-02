"use client"

import React, {useEffect, useState} from "react";
import User from "@/types/models/user";
import {Avatar, Box, Center, HStack, Spinner, Text, useToast, VStack} from "@chakra-ui/react";
import {auth} from "@/lib/firebase";
import {getMyFollowees} from "@/actions";
import PageHeader from "@/app/components/page-header";
import NextLink from "next/link";

export default function MessageNewPage() {
    const [loading, setLoading] = useState(true)
    const [followees, setFollowees] = useState<User[] | undefined>(undefined)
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
                const response = await getMyFollowees(token)
                setFollowees(response)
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

    if (loading) return (
        <Center height="30vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="新規メッセージ" backToPath="/message" />
            <VStack m={3} spacing={4} align="stretch">
                {followees?.map((followee) => (
                    <HStack key={followee.id} spacing={4} align="center">
                        <Avatar size="md" src={followee.profileImageUrl} name={followee.displayName} />
                        <Box>
                            <NextLink href={`/message/${followee.username}`}>
                                <Text fontWeight="bold">{followee.displayName}</Text>
                                <Text fontSize="sm" color="gray.500">@{followee.username}</Text>
                            </NextLink>
                        </Box>
                    </HStack>
                ))}
            </VStack>
        </Box>
    )
}