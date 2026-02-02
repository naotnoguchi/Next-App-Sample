"use client";

import { Box, Flex, Heading, Button, Icon } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import {FaChevronLeft} from "react-icons/fa";

type Props = {
    title: string;
    backToPath?: string; // 指定パスがあればそっちへ、なければブラウザバック
};

export default function PageHeader({ title, backToPath }: Props) {
    const router = useRouter();

    //const handleBack = () => {
    //    if (backToPath) {
    //        router.push(backToPath);
    //    } else {
    //        router.back();
    //    }
    //};

    return (
        <Box py={3} borderBottom="1px" borderColor="gray.200" bgColor="white">
            <Flex align="center" justify="center" position="relative">
                {/* 左側：戻るボタン */}
                {backToPath && <Button
                    leftIcon={<FaChevronLeft />}
                    size="sm"
                    variant="ghost"
                    position="absolute"
                    left={0}
                    onClick={() => router.push(backToPath)}
                >
                    戻る
                </Button>}

                {/* 中央：ヘッダー */}
                <Heading size="md">{title}</Heading>
            </Flex>
        </Box>
    );
}