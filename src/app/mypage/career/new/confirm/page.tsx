'use client'

import {
    Box, Button, Card, CardBody,
    Heading, Stack, StackDivider,
    Text, useToast, VStack
} from "@chakra-ui/react";
import React, {useState} from "react";
import {useCareerParamsContext} from "@/context/CareerParamsContext";
import {useRouter} from "next/navigation";
import {postCareer} from "@/actions";
import {getCareerCategoryDisplayName} from "@/types/enums/CareerCategory";
import NextLink from "next/link";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function Page() {
    const [isProcessing, setIsProcessing] = useState<boolean>(false)
    const { careerParamsContext, setCareerParamsContext } = useCareerParamsContext()

    const toast = useToast()
    const router = useRouter()

    const handleSubmit = async () => {
        setIsProcessing(true)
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
            await postCareer(careerParamsContext, token)
            toast({
                title: "経歴を登録しました",
                status: "success",
                isClosable: true,
            })
            router.push("/mypage/career")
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
            <PageHeader title="経歴を登録" />
            <Box m={3}>
                <Text>以下の内容で登録します。</Text>
                <Card my={3}>
                    <CardBody>
                        <Stack divider={<StackDivider />} spacing={3} >
                            <Box>
                                <Heading size="sm">カテゴリ</Heading>
                                <Text fontSize='sm'>{getCareerCategoryDisplayName(careerParamsContext.category)}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">名称（所属組織など）</Heading>
                                <Text fontSize='sm'>{careerParamsContext.title}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">所属（部署など）</Heading>
                                <Text fontSize='sm'>{careerParamsContext.subTitle}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">役職</Heading>
                                <Text fontSize='sm'>{careerParamsContext.roleName}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">詳細</Heading>
                                <Text fontSize='sm' whiteSpace="pre-wrap">{careerParamsContext.comment}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">開始年月</Heading>
                                <Text fontSize='sm'>{careerParamsContext.termFrom}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">終了年月</Heading>
                                <Text fontSize='sm'>{careerParamsContext.termTo}</Text>
                            </Box>
                        </Stack>
                    </CardBody>
                </Card>
                <VStack spacing={3}>
                    <Button as={NextLink} href={'/mypage/career/new/input'} borderRadius="full" w="full" boxShadow="md" isDisabled={isProcessing}>修正</Button>
                    <Button borderRadius="full" w="full" colorScheme="teal" boxShadow="md" onClick={handleSubmit} isLoading={isProcessing} isDisabled={isProcessing}>登録</Button>
                    <Button as={NextLink} href={'/mypage/career'} mt={6} color="red" borderRadius="full" w="full" boxShadow="md" colorScheme="gray" isDisabled={isProcessing} >キャンセル</Button>
                </VStack>
            </Box>
        </Box>
    )
}