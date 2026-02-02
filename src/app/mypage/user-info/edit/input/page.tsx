'use client'

import {
    Box,
    Button,
    Center,
    FormControl,
    FormLabel,
    Heading,
    Spinner,
    Text,
    Textarea,
    useToast,
    VStack
} from "@chakra-ui/react";
import {Input} from "@chakra-ui/input";
import React, {useEffect, useState} from "react";
import {useUserInfoEditParams} from "@/context/UserInfoEditParamsContext";
import NextLink from "next/link";
import {getMe} from "@/actions";
import {useRouter} from "next/navigation";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function Page() {
    const [initialLoading, setInitialLoading] = useState<boolean>(false)

    const { userInfoEditParams, setUserInfoEditParams } = useUserInfoEditParams()

    const router = useRouter()
    const toast = useToast()

    const callGetMe = async () => {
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
            const response = await getMe(token)
            setUserInfoEditParams(response)
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        setUserInfoEditParams({
            ...userInfoEditParams,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        router.push('/mypage/user-info/edit/confirm')
    }

    useEffect(() => {
        if (userInfoEditParams.displayName.length === 0) {
            setInitialLoading(true)
            callGetMe().then(() => setInitialLoading(false))
        }
    }, []);

    if (initialLoading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="会員情報編集" backToPath="/mypage/user-info" />
            <Box m={3}>
                <Text my={3}>編集する情報を入力してください。</Text>
                <Box as='form' onSubmit={handleSubmit}>
                    <FormControl isRequired my={3}>
                        <FormLabel>表示名</FormLabel>
                        <Input type="text" name="displayName" value={userInfoEditParams.displayName} placeholder="" bgColor="white"
                               onChange={handleInputChange}/>
                    </FormControl>
                    <FormControl my={3}>
                        <FormLabel>職業</FormLabel>
                        <Input type="text" name="job" value={userInfoEditParams.job} placeholder="" bgColor="white"
                               onChange={handleInputChange}/>
                    </FormControl>
                    <FormControl my={3}>
                        <FormLabel>居住地</FormLabel>
                        <Input type="text" name="location" value={userInfoEditParams.location} placeholder="" bgColor="white"
                               onChange={handleInputChange}/>
                    </FormControl>
                    <FormControl my={3}>
                        <FormLabel>自己紹介</FormLabel>
                        <Textarea name="introduction" value={userInfoEditParams.introduction}
                                  placeholder="" bgColor="white" onChange={handleInputChange}/>
                    </FormControl>
                    <VStack spacing={3}>
                        <Button as={NextLink} href={'/mypage/user-info'} borderRadius="full" w="full" boxShadow="md">キャンセル</Button>
                        <Button type='submit' borderRadius="full" w="full" colorScheme="teal" boxShadow="md">確認</Button>
                    </VStack>
                </Box>
            </Box>
        </Box>
    )
}