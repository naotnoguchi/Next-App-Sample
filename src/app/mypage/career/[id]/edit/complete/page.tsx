import {Box, Button, Heading, Text} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";

export default function Page() {
    return (
        <Box m={3}>
            <Heading size="md" textAlign="center">キャリアの編集</Heading>
            <Text my={3}>キャリアの編集が保存されました。</Text>
            <Button as={NextLink} href="/mypage/career" my={12} borderRadius="full" w="full" boxShadow="md" colorScheme='teal' >キャリアへ戻る</Button>
        </Box>
    )
}