"use client"

import {
    Box, Button,
    Card,
    CardBody, Center,
    Heading, Spinner,
    StackDivider,
    Text,
    VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import React from "react";
import {useFirebaseUser} from "@/context/firebase-auth-context";
import PageHeader from "@/app/components/page-header";

export default  function Page() {
    const user = useFirebaseUser()

    if (user === undefined) return (
        <Center height="30vh">
            <Spinner size="md" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="アカウント" backToPath="/mypage/settings" />
            <Box m={3}>
                <Card my={3}>
                    <CardBody p={0}>
                        <VStack divider={<StackDivider />} spacing={0} align='stretch'>
                            <Text m={3}>メールアドレス：{user?.email}</Text>
                        </VStack>
                    </CardBody>
                </Card>
                <VStack spacing={3}>
                    <Button as={NextLink} href="/mypage/settings" borderRadius="full" w="full" boxShadow="md" colorScheme="gray">戻る</Button>
                    <Button as={NextLink} href="/mypage/settings/account/withdraw" mt={10} borderRadius="full" w="full" boxShadow="md" colorScheme='red'>アカウント削除</Button>
                </VStack>
            </Box>
        </Box>
    )
}