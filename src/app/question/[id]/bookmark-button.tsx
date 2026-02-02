'use client'

import {Flex, IconButton, Spinner, Text, useToast} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import Question from "@/types/models/question";
import {deleteBookmarkByQuestionId, getMe, isQuestionBookmark, postBookmarkByQuestionId} from "@/actions";
import {FaBookmark, FaRegBookmark, FaRegStar, FaStar} from "react-icons/fa";
import User from "@/types/models/user";
import {useAppUser, useFirebaseUser} from "@/context/firebase-auth-context";
import {auth} from "@/lib/firebase";

type Props = {
    question: Question
}
export default function BookmarkButton({ question }: Props) {
    const [loading, setLoading] = useState(true)
    const user = useFirebaseUser()
    const userContext = useAppUser()
    const [isBookmarked, setIsBookmarked] = useState(false)
    const [isBookmarking, setIsBookmarking] = useState<boolean>(false)
    const toast = useToast()

    useEffect(() => {
        const fetch = async () => {
            if (user) {
                setLoading(true)
                try {
                    const token = await auth.currentUser?.getIdToken()
                    if (!token) {
                        toast({
                            title: "ログイン認証が切れています",
                            status: "error",
                            isClosable: true
                        })
                        return
                    }
                    const response = await isQuestionBookmark(question.id, token)
                    setIsBookmarked(response)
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
        }
        fetch().then()
    }, []);

    const handleBookmark = async () => {
        if (!user) {
            toast({
                title: 'ログインが必要です',
                status: 'info',
                isClosable: true,
            })
        } else {
            setIsBookmarking(true)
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
                if (!isBookmarked) {
                    await postBookmarkByQuestionId(question.id, token)
                    setIsBookmarked(true)
                    question.bookmarkCount += 1
                    toast({
                        title: "相談をブックマークしました",
                        status: "success",
                        isClosable: true
                    })
                } else {
                    await deleteBookmarkByQuestionId(question.id, token)
                    setIsBookmarked(false)
                    question.bookmarkCount -= 1
                    toast({
                        title: "相談のブックマークを解除しました",
                        status: "success",
                        isClosable: true
                    })
                }
            } catch (e: any) {
                toast({
                    title: 'エラーが発生しました',
                    description: e.message,
                    status: 'error',
                    isClosable: true
                })
            }
            setIsBookmarking(false)
        }
    }

    if (user === undefined || loading) return null

    return (
        <Flex align="center">
            <IconButton aria-label="bookmark" variant="solid" bg="white" icon={isBookmarked ? <FaBookmark /> : <FaRegBookmark />} size="lg" fontSize="24px" borderRadius="full" isDisabled={question?.user.id === userContext.appUser?.id} isLoading={isBookmarking} onClick={handleBookmark}/>
            <Text ml={1}>{question?.bookmarkCount}</Text>
        </Flex>
    )
}