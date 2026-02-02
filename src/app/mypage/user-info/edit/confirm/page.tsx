'use client'

import {useUserInfoEditParams} from "@/context/UserInfoEditParamsContext";
import {Box, Button, Card, CardBody, Heading, Stack, StackDivider, Text, useToast, VStack} from "@chakra-ui/react";
import React, {useState} from "react";
import NextLink from "next/link";
import {patchMe} from "@/actions";
import {useRouter} from "next/navigation";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function UserInfoEditConfirm() {
    const { userInfoEditParams, setUserInfoEditParams } = useUserInfoEditParams()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const router = useRouter()
    const toast = useToast()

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
            await patchMe(userInfoEditParams, token)
            toast({ title: "会員情報を変更しました", status: "success" });
            router.push('/mypage/user-info')
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Box>
            <PageHeader title="会員情報編集" />
            <Box m={3}>
                <Text>以下の内容で会員情報の変更を行います。</Text>
                <Card my={3}>
                    <CardBody>
                        <Stack divider={<StackDivider/>} spacing={3}>
                            <Box>
                                <Heading size='sm'>表示名</Heading>
                                <Text fontSize='sm'>{userInfoEditParams.displayName}</Text>
                            </Box>
                            <Box>
                                <Heading size='sm'>職業</Heading>
                                <Text fontSize='sm'>{userInfoEditParams.job}</Text>
                            </Box>
                            <Box>
                                <Heading size='sm'>居住地</Heading>
                                <Text fontSize='sm'>{userInfoEditParams.location}</Text>
                            </Box>
                            <Box>
                                <Heading size='sm'>自己紹介</Heading>
                                <Text fontSize='sm' whiteSpace="pre-wrap">{userInfoEditParams.introduction}</Text>
                            </Box>
                        </Stack>
                    </CardBody>
                </Card>
                <VStack>
                    <Button as={NextLink} href={'/mypage/user-info/edit/input'} borderRadius="full" w="full" boxShadow="md" colorScheme='gray' isDisabled={isSubmitting}>修正</Button>
                    <Button borderRadius="full" w="full" boxShadow="md" colorScheme='teal' onClick={handleSubmit} isLoading={isSubmitting} isDisabled={isSubmitting}>保存</Button>
                    <Button as={NextLink} href={'/mypage/user-info'} mt={6} color="red" borderRadius="full" w="full" boxShadow="md" colorScheme="gray" isDisabled={isSubmitting} >キャンセル</Button>
                </VStack>
            </Box>
        </Box>
    )
}