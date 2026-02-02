'use client'

import Answer from "@/types/models/answer";
import User from "@/types/models/user";
import {Flex, IconButton, Text, useToast} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import {FaHeart, FaRegHeart} from "react-icons/fa";
import {deleteLikeByQuestionId, getMe, postLikeByAnswerId} from "@/actions";
import {useAppUser, useFirebaseUser} from "@/context/firebase-auth-context";
import {auth} from "@/lib/firebase";

type Props = {
    answer: Answer
}
export default function LikeButton({ answer }: Props) {
    const user = useFirebaseUser()
    const userContext = useAppUser()
    const [isLiking, setIsLiking] = useState<boolean>(false)
    const toast = useToast()

    const handleLike = async () => {
        if (!user) {
            toast({
                title: 'ログインが必要です',
                status: 'info',
                isClosable: true,
            })
        } else {
            setIsLiking(true)
            try {
                const token = await auth.currentUser?.getIdToken();
                if (!token) {
                    toast({
                        title: 'ログインが必要です',
                        status: 'info',
                        isClosable: true,
                    })
                    return
                }
                if (!answer.liked) {
                    await postLikeByAnswerId(answer.id, token)
                    answer.liked = true
                    answer.likeCount += 1
                    toast({
                        title: "いいねしました",
                        status: "success",
                        isClosable: true
                    })
                } else {
                    await deleteLikeByQuestionId(answer.id, token)
                    answer.liked = false
                    answer.likeCount -= 1
                    toast({
                        title: "いいねを解除しました",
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
            setIsLiking(false)
        }
    }

    return (
        <Flex width="full" alignItems="center">
            <IconButton aria-label="like" variant="ghost" colorScheme={answer.liked ? "red" : "gray"} icon={answer.liked ? <FaHeart /> : <FaRegHeart />} size="xs" fontSize={15} borderRadius="full" isDisabled={answer.user.id === userContext.appUser?.id} isLoading={isLiking} onClick={handleLike}/>
            <Text fontSize='sm' color='gray'>{answer.likeCount}</Text>
        </Flex>
    )
}