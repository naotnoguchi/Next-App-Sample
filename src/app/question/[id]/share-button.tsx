"use client";

import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalCloseButton,
    ModalBody,
    Button,
    VStack,
    useDisclosure,
    useToast, IconButton,
} from "@chakra-ui/react";
import { useClipboard } from "@chakra-ui/react";
import {FaShareAlt, FaTwitter, FaLink, FaRegShareSquare} from "react-icons/fa";
import { SiLine } from "react-icons/si";
import { usePathname } from "next/navigation";
import {FaXTwitter} from "react-icons/fa6";

export function ShareButton() {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const pathname = usePathname();
    const toast = useToast();

    const shareUrl =
        typeof window !== "undefined"
            ? `${window.location.origin}${pathname}`
            : "";

    const { onCopy } = useClipboard(shareUrl);

    const handleNativeShare = async () => {
        if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
            try {
                await navigator.share({
                    title: "相談をシェア",
                    url: shareUrl,
                });
                return;
            } catch (e) {
                console.warn("ネイティブシェア失敗:", e);
            }
        } else {
            toast({
                title: "この環境ではネイティブ共有が使えません",
                status: "info",
                duration: 2000,
            });
        }
    };

    const handleCopy = () => {
        onCopy();
        toast({
            title: "リンクをコピーしました",
            status: "success",
            duration: 2000,
        });
    };

    return (
        <>
            <IconButton aria-label="share" icon={<FaRegShareSquare />} onClick={onOpen} size="lg" fontSize="24px" variant="solid" bg="white" borderRadius="full" />

            <Modal isOpen={isOpen} onClose={onClose} isCentered>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>この相談を共有</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack spacing={4} py={4}>
                            <Button leftIcon={<FaLink />} w="100%" onClick={handleCopy}>
                                リンクをコピー
                            </Button>

                            <Button
                                as="a"
                                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=相談をチェック！`}
                                target="_blank"
                                leftIcon={<FaXTwitter />}
                                w="100%"
                                variant="solid"
                                bg="black"
                                color="white"
                                _hover={{ bg: "gray.700" }}
                            >
                                Xで共有
                            </Button>

                            <Button
                                as="a"
                                href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(
                                    shareUrl
                                )}`}
                                target="_blank"
                                leftIcon={<SiLine />}
                                w="100%"
                                colorScheme="green"
                            >
                                LINE で共有
                            </Button>

                            <Button w="100%" onClick={handleNativeShare}>
                                その他
                            </Button>
                        </VStack>
                    </ModalBody>
                </ModalContent>
            </Modal>
        </>
    );
}