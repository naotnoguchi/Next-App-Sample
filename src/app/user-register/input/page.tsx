'use client'

import {Input} from "@chakra-ui/input";
import {
    Box,
    Button, Center,
    FormControl,
    FormHelperText,
    FormLabel,
    Heading,
    Spinner,
    Text,
    Textarea
} from "@chakra-ui/react";
import React, {useState} from "react";
import {useUserRegisterParams} from "@/context/UserRegisterParamsContext";
import NextLink from "next/link";
import {checkUsernameStatus} from "@/actions";
import {useRouter} from "next/navigation";
import {useFirebaseUser} from "@/context/firebase-auth-context";

export default function Page() {
    const user = useFirebaseUser()
    const {userRegisterParams, setUserRegisterParams} = useUserRegisterParams()
    const [isAvailableUsername, setIsAvailableUsername] = useState(true)

    const isError = !userRegisterParams.username || !isAvailableUsername || !userRegisterParams.displayName
    const router = useRouter()

    const usernameRegex = /^[a-zA-Z0-9](?!.*[._]{2})[a-zA-Z0-9._]{1,30}[a-zA-Z0-9]$/

    const forbiddenUsernames = [
        'admin', 'support', 'root', 'login', 'me', 'auth',
        'null', 'undefined', 'api', 'user', 'about', 'you'
    ]

    const validateUsername = async (username: string) => {
        return (await checkUsernameStatus(username)
            && (username.length > 2 && username.length < 33)
            && usernameRegex.test(username)
            && !forbiddenUsernames.includes(username.toLowerCase())
        )
    }

    const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        setUserRegisterParams({
            ...userRegisterParams,
            [e.target.name]: e.target.value
        })
        if (e.target.name === "username" && e.target.value) {
            setIsAvailableUsername(await validateUsername(e.target.value))
        }
    }

    if (user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    if (user === null) router.push("/login")

    return (
        <Box m={3}>
            <Heading size="md" textAlign="center">会員情報登録</Heading>
            <Text my={3}>登録する情報を入力してください。</Text>
            <Box as='form'>
                <FormControl isReadOnly my={3}>
                    <FormLabel>メールアドレス</FormLabel>
                    <Input type="email" name="email" value={user?.email || ''} bgColor='white'/>
                </FormControl>
                <FormControl isRequired my={3}>
                    <FormLabel>ユーザID</FormLabel>
                    <Input type="text" name="username" value={userRegisterParams.username} placeholder="taro001"
                           bgColor='white' onChange={handleInputChange}/>
                    {userRegisterParams.username != ""
                        ? (isAvailableUsername
                            ? <FormHelperText>利用できます。</FormHelperText>
                            : <FormHelperText>利用できません。</FormHelperText>)
                        : ""}
                </FormControl>
                <FormControl isRequired my={3}>
                    <FormLabel>表示名</FormLabel>
                    <Input type="text" name="displayName" value={userRegisterParams.displayName} placeholder="山田太郎"
                           bgColor='white' onChange={handleInputChange}/>
                </FormControl>
                <FormControl my={3}>
                    <FormLabel>職業</FormLabel>
                    <Input type="text" name="job" value={userRegisterParams.job} placeholder="会社員" bgColor='white'
                           onChange={handleInputChange}/>
                </FormControl>
                <FormControl my={3}>
                    <FormLabel>居住地</FormLabel>
                    <Input type="text" name="location" value={userRegisterParams.location} placeholder="東京都渋谷区"
                           bgColor='white' onChange={handleInputChange}/>
                </FormControl>
                <FormControl my={3}>
                    <FormLabel>自己紹介</FormLabel>
                    <Textarea name="introduction" value={userRegisterParams.introduction}
                              placeholder="よろしくお願いします。" bgColor='white' onChange={handleInputChange}/>
                </FormControl>
            </Box>
            <Button as={NextLink} href={'/user-register/confirm'} borderRadius="full" w="full" colorScheme="teal"
                    boxShadow="md" isDisabled={isError}>確認
            </Button>
        </Box>
    )
}