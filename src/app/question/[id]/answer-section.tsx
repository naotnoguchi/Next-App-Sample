"use client"

import {
    Avatar,
    Box,
    Center,
    Divider,
    Flex,
    Heading,
    List,
    ListItem,
    Spinner,
    Text,
    useToast,
    VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import {formatLocalDateTimeToYyyyMmDd} from "@/utils/formatter";
import ImageGallery from "@/app/question/[id]/image-gallery";
import LikeButton from "@/app/question/[id]/like-button";
import AnswerForm from "@/app/question/[id]/answer-form";
import React, {useEffect, useState} from "react";
import Answer from "@/types/models/answer";
import {auth} from "@/lib/firebase";
import {getAnswersByQuestionId} from "@/actions";

export default function AnswerSection({ params }: { params: { questionId: number }}) {
    const [loading, setLoading] = useState(false)
    const [answers, setAnswers] = useState<Answer[] | undefined>(undefined)
    const toast = useToast()

    useEffect(() => {
        const fetch = async () => {
            setLoading(true)
            try {
                const token = await auth.currentUser?.getIdToken()
                const response = await getAnswersByQuestionId(params.questionId, token)
                response.sort((a, b) => new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime())
                setAnswers(response)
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
        <Center height="20vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <Box my={3} p={3} bgColor="white">
                <Heading size="sm">{answers?.length === 0 ? "まだコメントがありません。" : answers?.length+"件のコメント"}</Heading>
                <List my={3}>
                    <VStack divider={<Divider />} alignItems="left">
                        {Array.isArray(answers) && answers?.length > 0 && answers.map(answer => (
                            <ListItem key={answer.id}>
                                <Flex alignItems="flex-start">
                                    <NextLink href={`/${answer.user.username}`} passHref >
                                        <Avatar name={answer.user.isDeleted ? "退会済みユーザ" : answer.user.displayName} src={answer.user.profileImageUrl || "https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_user_3.png"} size="md"/>
                                    </NextLink>
                                    <Box mx={3}>
                                        <Text>
                                            <Box as="span" fontWeight="bold" fontSize="sm">{answer.user.isDeleted ? "退会済みユーザ" : answer.user.displayName}</Box>{' '}
                                            <Box as="span" color="gray" fontSize="xs">{formatLocalDateTimeToYyyyMmDd(answer.createdDate)}</Box>
                                        </Text>
                                        <Text fontSize='sm' whiteSpace="pre-wrap">{answer.description}</Text>
                                        <ImageGallery imageUrls={answer.imageUrls} />
                                        <LikeButton answer={answer} />
                                    </Box>
                                </Flex>
                            </ListItem>
                        ))}
                    </VStack>
                </List>
            </Box>
            <AnswerForm questionId={params.questionId} />
        </Box>
    )
}