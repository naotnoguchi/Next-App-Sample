"use client"

import {
    Box, Card, CardBody, Center,
    Flex,
    Heading,
    Spacer, Spinner,
    Text, useToast
} from "@chakra-ui/react";
import NextLink from "next/link";
import React, {useEffect, useState} from "react";
import TrendQuestions from "@/app/components/server/trend-questions";
import {getMyBookmarks, getMyQuestions} from "@/actions";
import {FaChevronRight, FaRegCalendarAlt, FaRegCommentDots, FaRegStar} from "react-icons/fa";
import {formatLocalDateTimeToYyyyMmDd} from "@/utils/formatter";
import QuestionMenu from "@/app/components/client/question-menu";
import Question from "@/types/models/question";
import Bookmark from "@/types/models/bookmark";
import {auth} from "@/lib/firebase";
import MyQuestions from "@/app/components/my-questions";

export default function LoginRootPage() {

    return (
        <Box m={3}>
            <Box>
                <Flex justifyContent='space-between' align='center'>
                    <Heading size='sm'>あなたの質問</Heading>
                    <NextLink href='/mypage/question'>
                        <Flex align='center'>
                            <Text>全て</Text>
                            <FaChevronRight />
                        </Flex>
                    </NextLink>
                </Flex>
            </Box>
            <MyQuestions />
            <Spacer height={5} />
            <Box>
                <Flex justifyContent='space-between' align='center'>
                    <Heading size='sm'>ブックマークした質問</Heading>
                    <NextLink href='/'>
                        <Flex align='center'>
                            <Text>全て</Text>
                            <FaChevronRight />
                        </Flex>
                    </NextLink>
                </Flex>
                <MyBookmarks />
            </Box>
            <Spacer height={5} />
            <Box>
                <Flex justifyContent='space-between' align='center'>
                    <Heading size='sm'>盛り上がっている質問</Heading>
                    <NextLink href='/'>
                        <Flex align='center'>
                            <Text>探す</Text>
                            <FaChevronRight />
                        </Flex>
                    </NextLink>
                </Flex>
            </Box>
        </Box>
    )
}

function MyBookmarks() {
    const [loading, setLoading] = useState(true)
    const [myBookmarks, setMyBookmarks] = useState<Bookmark[]>()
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
                const response = await getMyBookmarks(token)
                setMyBookmarks(response)
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                })
            }
        }
        fetch().then(r => setLoading(false))
    }, []);

    if (loading) return (
        <Center height="10vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            {myBookmarks?.length === 0 && <Text>お気に入りの質問はまだありません。</Text>}
            {myBookmarks?.map((bookmark) => (
                <NextLink key={bookmark.id} href={`/question/${bookmark.question.id}`} passHref>
                    <Card mt={3}>
                        <CardBody p={3}>
                            <Heading size='sm'>{bookmark.question.title}</Heading>
                            <Flex mt={1}>
                                <Flex mr={3}>
                                    <FaRegCalendarAlt color='gray' />
                                    <Text fontSize='xs' color="gray" ml={1}>{formatLocalDateTimeToYyyyMmDd(bookmark.question.createdDate)}</Text>
                                </Flex>
                                <Flex mr={3}>
                                    <FaRegStar color='gray' />
                                    <Text fontSize='xs' color="gray" ml={1}>{bookmark.question.bookmarkCount}</Text>
                                </Flex>
                                <Flex>
                                    <FaRegCommentDots color='gray' />
                                    <Text fontSize='xs' color="gray" ml={1}>{bookmark.question.answerCount}</Text>
                                </Flex>
                            </Flex>
                        </CardBody>
                    </Card>
                </NextLink>
            ))}
        </Box>
    )
}