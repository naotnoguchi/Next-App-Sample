"use client"

import {useQuestionNewParams} from "@/context/QuestionNewParamsContext";
import React, {useState} from "react";
import {
    Box, Button,
    Card,
    CardBody,
    Heading,
    HStack,
    Image,
    Stack,
    StackDivider,
    Tag,
    Text,
    useToast,
    VStack
} from "@chakra-ui/react";
import {useRouter} from "next/navigation";
import {auth} from "@/lib/firebase";
import {updateQuestion} from "@/actions";
import NextLink from "next/link";
import PageHeader from "@/app/components/page-header";

export default function MypageQuestionIdEditConfirmPage({ params }: { params: { id: number } }) {
    const {questionNewParams, setQuestionNewParams} = useQuestionNewParams()
    const [isProcessing, setIsProcessing] = useState(false)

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
            const response = await updateQuestion(params.id, questionNewParams, token)
            toast({
                title: "変更内容を保存しました",
                status: "success",
                isClosable: true
            });
            router.push("/mypage/question")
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
        <Box>
            <PageHeader title="変更内容の確認" />
            <Text m={3}>以下の内容で変更内容を保存します。</Text>
            <Card m={3}>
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
                <Button as={NextLink} href={`/mypage/question/${params.id}/edit/input`} borderRadius="full" w="full" boxShadow="md" isDisabled={isProcessing}>修正</Button>
                <Button borderRadius="full" w="full" colorScheme="teal" boxShadow="md" onClick={handleSubmit} isLoading={isProcessing} isDisabled={isProcessing}>登録</Button>
            </VStack>
        </Box>
    )
}