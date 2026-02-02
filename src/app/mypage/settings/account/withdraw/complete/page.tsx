import {Box, Button, Heading, Text} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";

export default function Page() {
    return (
        <Box m={3}>
            <Heading size="md" textAlign="center">アカウント削除完了</Heading>
            <Text my={3}>アカウント削除が完了しました。</Text>
            <Text my={3}>ご利用ありがとうございました。</Text>
            <Button as={NextLink} href='/' borderRadius="full" w="full" boxShadow="md" colorScheme='teal'>TOPへ</Button>
        </Box>
    )
}