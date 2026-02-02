'use client'

import {useCareerParamsContext} from "@/context/CareerParamsContext";
import {getCareerCategoryDisplayName} from "@/types/enums/CareerCategory";
import {useRouter} from "next/navigation";
import {
    Box,
    Button,
    Card,
    CardBody,
    Heading,
    Stack,
    StackDivider,
    Text,
    useToast,
    VStack
} from "@chakra-ui/react";
import React, {useState} from "react";
import NextLink from "next/link";
import {patchCareer} from "@/actions";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function Page({ params }: { params: { id: number } }) {

    const { careerParamsContext, setCareerParamsContext } = useCareerParamsContext()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const toast = useToast()
    const router = useRouter()

    const handleSubmit = async () => {
        setIsSubmitting(true)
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
            await patchCareer(careerParamsContext, token)
            toast({
                title: "変更しました",
                status: "success",
                isClosable: true
            })
            router.push(`/mypage/career`)
        } catch (e: any) {
            toast({
                title: "エラーが発生しました",
                status: 'error',
                description: e.message,
                isClosable: true,
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Box>
            <PageHeader title="経歴の編集" />
            <Box m={3}>
                <Text >以下の内容で登録します。</Text>
                <Card my={3}>
                    <CardBody p={3}>
                        <Stack divider={<StackDivider />} spacing={3}>
                            <Box>
                                <Heading size="sm">カテゴリ</Heading>
                                <Text pt='2' fontSize='sm'>{getCareerCategoryDisplayName(careerParamsContext.category)}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">名称（所属組織など）</Heading>
                                <Text pt='2' fontSize='sm'>{careerParamsContext.title}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">所属（部署など）</Heading>
                                <Text pt='2' fontSize='sm'>{careerParamsContext.subTitle}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">役職</Heading>
                                <Text pt='2' fontSize='sm'>{careerParamsContext.roleName}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">詳細</Heading>
                                <Text pt='2' fontSize='sm' whiteSpace="pre-wrap">{careerParamsContext.comment}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">開始年月</Heading>
                                <Text pt='2' fontSize='sm'>{careerParamsContext.termFrom}</Text>
                            </Box>
                            <Box>
                                <Heading size="sm">終了年月</Heading>
                                <Text pt='2' fontSize='sm'>{careerParamsContext.termTo}</Text>
                            </Box>
                        </Stack>
                    </CardBody>
                </Card>
                <VStack spacing={3}>
                    <Button as={NextLink} href={`/mypage/career/${params.id}/edit/input`} borderRadius="full" w="full" boxShadow="md" colorScheme="gray" isDisabled={isSubmitting}>修正</Button>
                    <Button borderRadius="full" w="full" boxShadow="md" colorScheme="teal" onClick={handleSubmit} isLoading={isSubmitting} isDisabled={isSubmitting}>保存</Button>
                    <Button as={NextLink} href={'/mypage/career'} mt={6} color="red" borderRadius="full" w="full" boxShadow="md" colorScheme="gray" isDisabled={isSubmitting} >キャンセル</Button>
                </VStack>
            </Box>
        </Box>
    )
}