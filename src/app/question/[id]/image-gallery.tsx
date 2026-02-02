"use client"

import {
    Box,
    Image,
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalBody, ModalCloseButton,
} from "@chakra-ui/react";
import { useState } from "react";

export default function ImageGallery({ imageUrls }: { imageUrls: string[] }) {
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

    const handleClick = (url: string) => {
        setSelectedUrl(url);
        onOpen();
    };

    return (
        <Box>
            <Box display="flex" gap="10px" flexWrap="wrap">
                {imageUrls.map((url, i) => (
                    <Image
                        key={i}
                        src={url}
                        boxSize="100px"
                        borderRadius="md"
                        objectFit="cover"
                        cursor="pointer"
                        onClick={() => handleClick(url)}
                    />
                ))}
            </Box>

            <Modal isOpen={isOpen} onClose={onClose} isCentered size="xl">
                <ModalOverlay />
                <ModalContent bg="transparent" boxShadow="none">
                    <ModalCloseButton />
                    <ModalBody p={0}>
                        <Image src={selectedUrl ?? ""} w="100%" h="auto" borderRadius="md" />
                    </ModalBody>
                </ModalContent>
            </Modal>
        </Box>
    );
}