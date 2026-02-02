"use client"

import {Button, useToast} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import {useAppUser, useFirebaseUser} from "@/context/firebase-auth-context";
import {auth} from "@/lib/firebase";
import {checkFollowStatus, checkUsernameStatus, followUser, unfollowUser} from "@/actions";

type props = {
    username: string
}

export default function FollowButton({ username }: props) {
    const [loading, setLoading] = useState(true)
    const [processing, setProcessing] = useState(false)
    const user = useFirebaseUser()
    const userContext = useAppUser()
    const toast = useToast()

    const isMe = userContext.appUser?.username === username

    const [beingFollowed, setBeingFollowed] = useState<boolean>()

    const handleFollowButton = async () => {
        setProcessing(true)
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
            if (beingFollowed) {
                await unfollowUser(username, token)
                toast({
                    title: "フォロー解除しました",
                    status: "success",
                    isClosable: true
                })
            } else {
                await followUser(username, token)
                toast({
                    title: "フォローしました",
                    status: "success",
                    isClosable: true
                })
            }
            fetch().then()
        } catch (e: any) {
            toast({
                title: "エラーが発生しました",
                description: e.message,
                status: "error",
                isClosable: true
            })
        } finally {
            setProcessing(false)
        }
    }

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
            const response = await checkFollowStatus(username, token)
            setBeingFollowed(response)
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

    useEffect(() => {
        if (user) fetch().then()
    }, []);

    if (!user || isMe || loading) return null

    return (
        <Button colorScheme="teal" borderRadius="full" onClick={handleFollowButton} isLoading={processing}>
            {beingFollowed ? "フォロー解除" : "フォロー"}
        </Button>
    )
}