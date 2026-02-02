import {Box, Button, Text, VStack} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";
import {FaBell, FaHome, FaRegComment, FaSearch, FaUser} from "react-icons/fa";

export default function Sidebar() {
    return (
        <Box m={3} p={3} bgColor="white">
            <VStack spacing={0} overflow="hidden">
                <Button as={NextLink} href='/' leftIcon={<FaHome />} variant="ghost" borderRadius="0" width="100%" height={12} justifyContent="left">
                    <Text>ホーム</Text>
                </Button>
                <Button as={NextLink} href='/search' leftIcon={<FaSearch />} variant="ghost" borderRadius="0" width="100%" height={12} justifyContent="left">
                    <Text>探す</Text>
                </Button>
                <Button as={NextLink} href='/activity' leftIcon={<FaBell />} variant="ghost" borderRadius="0" width="100%" height={12} justifyContent="left">
                    <Text>アクティビティ</Text>
                </Button>
                <Button as={NextLink} href='/message' leftIcon={<FaRegComment />} variant="ghost" borderRadius="0" width="100%" height={12} justifyContent="left">
                    <Text>メッセージ</Text>
                </Button>
                <Button as={NextLink} href='/mypage' leftIcon={<FaUser />} variant="ghost" borderRadius="0" width="100%" height={12} justifyContent="left">
                    <Text>マイページ</Text>
                </Button>
            </VStack>
        </Box>
    )
}