"use client"

import {
    Box,
    Image,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalOverlay,
    useDisclosure
} from "@chakra-ui/react";
import React from "react";

type props = {
    imageUrl: string
}
export default function ProfileImage({ imageUrl }: props) {
    const { isOpen, onOpen, onClose } = useDisclosure();

    return (
        <Box>
            <Image
                src={imageUrl || "https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_user_3.png"}
                alt="profile"
                borderRadius="full"  // 画像を丸くする
                boxSize="120px"  // 画像のサイズ
                objectFit="cover"
                position="absolute"  // 親ボックス内での位置を絶対指定
                top="50%"  // 親要素の高さに対する位置
                left="60px"  // 親要素の幅に対する位置
                transform="translate(-50%, -50%)"  // 画像の中央を基準に配置
                onClick={onOpen}
            />

            <Modal isOpen={isOpen} onClose={onClose} isCentered size="xl">
                <ModalOverlay />
                <ModalContent bg="transparent" boxShadow="none">
                    <ModalCloseButton />
                    <ModalBody p={0}>
                        <Image src={imageUrl} w="100%" h="auto" borderRadius="md" />
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>


    )
}