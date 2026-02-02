import {
    Box,
    Button,
    VStack
} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";
import CareerListComponent from "@/app/mypage/career/career-list";
import PageHeader from "@/app/components/page-header";

export default function Page() {

    return (
        <Box>
            <PageHeader title="経歴" backToPath="/mypage" />
            <Box m={3}>
                <CareerListComponent />
                <VStack textAlign="center" spacing={3}>
                    <Button as={NextLink} href={'/mypage/career/new/input'} borderRadius='full' w='full' boxShadow='md' colorScheme='teal'>経歴を登録</Button>
                    <Button as={NextLink} href="/mypage" borderRadius="full" w="full" boxShadow="md" colorScheme="gray">戻る</Button>
                </VStack>
            </Box>
        </Box>
    )
}