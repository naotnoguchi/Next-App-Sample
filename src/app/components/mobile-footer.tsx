"use client"

import {Button, Flex, Text, useColorModeValue} from "@chakra-ui/react";
import {FaBell, FaHome, FaRegComment, FaSearch, FaUser} from "react-icons/fa";
import NextLink from 'next/link';
import {usePathname, useRouter} from "next/navigation";
import {useFirebaseUser} from "@/context/firebase-auth-context";

export default function MobileFooter() {
    const bgColor = useColorModeValue('gray.100', 'gray.900')
    const router = useRouter()
    const pathname = usePathname();
    const user = useFirebaseUser()

    const handleActivityButton = () => {
        router.push("/activity")
    }

    const handleMessageButton = () => {
        router.push("/message")
    }

    const handleMypageButton = () => {
        router.push("/mypage")
    }

    const isRoot = pathname === "/"
    const excludePaths = ["/signup", "/login", "/verify-email"]
    const isExcludePath =
        !pathname ||
        excludePaths.some((path) => pathname === path) ||
        pathname?.startsWith("/user-register")

    if(user === undefined || (user === null && isRoot) || isExcludePath) return null

    return(
        <Flex
            display={{ base: "flex", md: "none" }}
            as="nav"
            position="fixed"
            bottom="-1px"
            left="0"
            right="0"
            height={14}
            px={5}
            alignItems="center"
            justifyContent="space-between"
            bg={bgColor}
            boxShadow="sm"
            borderY="1px"
            borderColor="lightgray"
            zIndex="10"
        >
            <NextLink href="/" passHref>
                <Button
                    variant="solid"
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    width="50px"
                >
                    <FaHome size="24px"/>
                    <Text fontSize="2xs">ホーム</Text>
                </Button>
            </NextLink>
            <NextLink href="/search" passHref>
                <Button
                    variant="solid"
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                    justifyContent="center"
                    width="50px"
                >
                    <FaSearch size="24px" />
                    <Text fontSize="2xs">探す</Text>
                </Button>
            </NextLink>
            <Button
                variant="solid"
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                width="50px"
                onClick={handleActivityButton}
            >
                <FaBell size="24px" />
                <Text fontSize="2xs">アクティビティ</Text>
            </Button>
            <Button
                variant="solid"
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                width="50px"
                onClick={handleMessageButton}
            >
                <FaRegComment size="24px" />
                <Text fontSize="2xs">メッセージ</Text>
            </Button>
            <Button
                variant="solid"
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                width="50px"
                onClick={handleMypageButton}
            >
                <FaUser size="24px" />
                <Text fontSize="2xs">マイページ</Text>
            </Button>
        </Flex>
    )
}