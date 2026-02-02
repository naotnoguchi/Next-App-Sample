"use client"

import {
    Box, Button, Flex,
    Heading,
    Image,
    Spacer,
    Text
} from "@chakra-ui/react";
import NextLink from "next/link";
import {useFirebaseUser} from "@/context/firebase-auth-context";
import {usePathname} from "next/navigation";

export default function CommonHeader() {
    const user = useFirebaseUser()
    const pathname = usePathname()

    if (pathname && pathname.startsWith("/user-register")) return

    return (
        <Flex
            height={14}
            width="100%"
            maxWidth="1280px"
            mx="auto"
            px={1}
            alignItems="center"
        >
            <NextLink href={"/"} passHref>
                <Heading size="md">
                    <Flex alignItems="center">
                        <Image alt="logo" boxSize={10} src="https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_otoiawase_1.png" />
                        <Text p={1} >Entre Seed</Text>
                    </Flex>
                </Heading>
            </NextLink>
            <Spacer />
            <Box>
                {user === null &&
                    <Button as={NextLink} href='/login' colorScheme="teal" size="sm" borderRadius="full">ログイン</Button>
                }
                {user &&
                    <Button as={NextLink} href='/question/new/input' colorScheme="teal" size="sm" borderRadius="full">質問作成</Button>
                }
            </Box>
        </Flex>
    )
}