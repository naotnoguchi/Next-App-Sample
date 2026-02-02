'use client'

import {useQuestionNewParams} from "@/context/QuestionNewParamsContext";
import {useRouter} from "next/navigation";
import {
    Box,
    Button,
    Card,
    CardBody,
    Heading,
    HStack, Image,
    Stack,
    StackDivider,
    Tag,
    Text,
    useToast,
    VStack
} from "@chakra-ui/react";
import React, {useState} from "react";
import NextLink from "next/link";
import {postQuestion} from "@/actions";
import {auth} from "@/lib/firebase";

export default function QuestionNewConfirmPage() {
    const {questionNewParams, setQuestionNewParams} = useQuestionNewParams()
    const [isProcessing, setIsProcessing] = useState<boolean>(false)

    const toast = useToast()
    const router = useRouter()

    const handleSubmit = async () => {
        setIsProcessing(true)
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
            const response = await postQuestion(questionNewParams, token)
            toast({
                title: "相談を投稿しました",
                status: "success",
                isClosable: true
            });
            const questionId = response?.id
            router.push(`/question/${questionId}`)
        } catch (e: any) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                description: e.message,
                isClosable: true,
            })
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <Box m={3}>
            <Heading size="md" textAlign="center">質問作成</Heading>
            <Text my={3}>以下の内容で質問を作成します。</Text>
            <Card my={3}>
                <CardBody>
                    <Stack divider={<StackDivider/>} spacing='3'>
                        <Box>
                            <Heading size='sm' mb={3}>カテゴリ</Heading>
                            <Text fontSize='sm'>{questionNewParams.categoryName}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm' mb={3}>サブカテゴリ</Heading>
                            <Text fontSize='sm'>{questionNewParams.subCategoryName}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm' mb={3}>タイトル</Heading>
                            <Text fontSize='sm'>{questionNewParams.title}</Text>
                        </Box>
                        <Box>
                            <Heading size='sm' mb={3}>本文</Heading>
                            <Text fontSize='sm' whiteSpace="pre-wrap">{questionNewParams.description}</Text>
                        </Box>
                        <Box>
                            <Heading size='xs' mb={3}>ハッシュタグ</Heading>
                            {questionNewParams.hashtags.map(hashtag => (
                                <Tag key={hashtag} mr={1} mb={1}>{hashtag}</Tag>
                            ))}
                        </Box>
                        <HStack mt={3} spacing={3} wrap="wrap">
                            {questionNewParams.imageUrls.map((url, i) => (
                                <Image key={i} src={url} boxSize="80px" objectFit="cover" borderRadius="md" />
                            ))}
                        </HStack>
                    </Stack>
                </CardBody>
            </Card>
            <VStack my={3} spacing={3}>
                <Button as={NextLink} href="/question/new/input" borderRadius="full" w="full" boxShadow="md" isDisabled={isProcessing}>修正</Button>
                <Button borderRadius="full" w="full" colorScheme="teal" boxShadow="md" onClick={handleSubmit} isLoading={isProcessing} isDisabled={isProcessing}>登録</Button>
            </VStack>
        </Box>
    )
}