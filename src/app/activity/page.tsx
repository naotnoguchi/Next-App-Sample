"use client"

import {Box, Button, Center, Spinner, Text} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";
import {useFirebaseUser} from "@/context/firebase-auth-context";

export default function Page() {
    const user = useFirebaseUser()

    if (user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    if (user === null) return (
        <Box>
            <Box p={3} textAlign="center">
                <Text>ログインすると最近の活動が確認できます。</Text>
                <Button as={NextLink} href={"/login"} my={3} borderRadius="full" height={8} colorScheme="teal">
                    <Text fontSize="sm">ログイン</Text>
                </Button>
            </Box>
        </Box>
    )

    return (
        <Box>
            <Box p={3}>
                アクティビティ画面は開発中です。
            </Box>
        </Box>
    )
}