import {Box, Heading, Spacer, Text} from "@chakra-ui/react";
import React from "react";

export default function Footer() {
    return (
        <Box px={3} pb={14}>
            <Spacer height={3}/>
            <Heading size="sm">Entre Seed</Heading>
            <Spacer height={1}/>
            <Text fontSize="xs" color="gray">副業・独立・起業の相談を、もっと気軽に、多くの人に。</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">Entre Seed について</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">お知らせ・リリース</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">料金プラン</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">利用規約</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">プライバシーポリシー</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">特商法表記</Text>
            <Spacer height={3}/>
            <Text fontSize="xs">お問い合わせ</Text>
            <Spacer height={3}/>
        </Box>
    )
}