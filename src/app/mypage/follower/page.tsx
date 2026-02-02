"use client"

import React, {useEffect, useState} from "react";
import User from "@/types/models/user";
import {Avatar, Box, Center, Heading, HStack, Spinner, Text, useToast, VStack} from "@chakra-ui/react";
import {getFollowersByUsername, getMyFollowees, getMyFollowers} from "@/actions";
import NextLink from "next/link";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function MypageFollowerPage() {
    const [loading, setLoading] = useState(true)
    const [followers, setFollowers] = useState<User[]>()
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
                const response = await getMyFollowers(token)
                setFollowers(response)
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
            <PageHeader title="あなたをフォロー" backToPath="/mypage" />
            <VStack m={3} spacing={4} align="stretch">
                {followers?.map((follower) => (
                    <HStack key={follower.id} spacing={4} align="center">
                        <Avatar size="md" src={follower.profileImageUrl} name={follower.displayName} />
                        <Box>
                            <NextLink href={`/${follower.username}`}>
                                <Text fontWeight="bold">{follower.displayName}</Text>
                                <Text fontSize="sm" color="gray.500">@{follower.username}</Text>
                            </NextLink>
                        </Box>
                    </HStack>
                ))}
            </VStack>
        </Box>
    )
}