'use client'

import React, {useState} from "react";
import {
    Box,
    Button, Card, CardBody, CloseButton, Flex, FormControl, FormLabel, Heading, HStack, Image,
    Spinner, Text, Textarea, useDisclosure, useToast
} from "@chakra-ui/react";
import {postAnswerByQuestionId} from "@/actions";
import {useRouter} from "next/navigation";
import {auth} from "@/lib/firebase";
import {useFirebaseUser} from "@/context/firebase-auth-context";
import NextLink from "next/link";
import {ImageUploadInput} from "@/utils/image-upload-input";

type Props = {
    questionId: number
}
export default function AnswerForm({ questionId }: Props) {

    const user = useFirebaseUser()

    const [comment, setComment] = useState("")
    const [imageUrls, setImageUrls] = useState<string[]>([])
    const [isAnswering, setIsAnswering] = useState<boolean>(false)

    const router = useRouter()
    const toast = useToast()

    const handleAnswer = async () => {
        setIsAnswering(true)
        try {
            const token = await auth.currentUser?.getIdToken()
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "info",
                    isClosable: true
                })
                return
            }
            await postAnswerByQuestionId(questionId, comment, imageUrls, token)
            setComment('')
            setImageUrls([])
            router.refresh()
        } catch (e: any) {
            toast({
                title: 'エラーが発生しました',
                description: e.message,
                status: 'error',
                isClosable: true
            })
        }
        setIsAnswering(false)
    }

    if (user === undefined || isAnswering) return (
        <Flex height="10vh" alignItems="center" justifyContent="center">
            <Spinner size="xl" thickness='4px' color="teal" />
        </Flex>
    )

    if (user) {
        return (
            <Box p={3} bgColor='white'>
                <Heading size='sm'>回答する</Heading>
                <Flex justifyContent="flex-end">
                    <Text fontSize="sm" color="blue.400" onClick={() => setComment("")}>入力をクリア</Text>
                </Flex>
                <FormControl mb={3}>
                    <Textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder='回答を入力して下さい'
                        size='sm'
                        rows={5}
                    />
                </FormControl>
                <FormControl>
                    <FormLabel fontSize="sm">画像を添付</FormLabel>
                    <ImageUploadInput onImageUpload={(url) => setImageUrls((prev) => [...prev, url])} />
                </FormControl>
                <HStack mt={3} spacing={3} wrap="wrap">
                    {imageUrls.map((url, i) => (
                        <Box key={i} position="relative" boxSize="80px">
                            <Image
                                src={url}
                                boxSize="80px"
                                objectFit="cover"
                                borderRadius="md"
                            />
                            <CloseButton
                                size="sm"
                                position="absolute"
                                top="-8px"
                                right="-8px"
                                color="white"
                                bg="rgba(0,0,0,0.6)"
                                borderRadius="full"
                                onClick={() => {
                                    const newUrls = imageUrls.filter((_, index) => index !== i);
                                    setImageUrls(newUrls)
                                }}
                            />
                        </Box>
                    ))}
                </HStack>
                <Flex justifyContent="flex-end">
                    <Button mt={3} size='sm' borderRadius='full' colorScheme="teal" onClick={handleAnswer} isDisabled={!comment}>送信</Button>
                </Flex>
            </Box>
        )
    }

    return (
        <Card m={3} bgColor="white" textAlign="center">
            <CardBody>
                <Text fontSize="sm">ログインしてディスカッションに参加しましょう</Text>
                <Button as={NextLink} href='/login' mt={3} borderRadius="full" height={8} colorScheme="teal">
                    <Text fontSize="sm">ログイン</Text>
                </Button>
            </CardBody>
        </Card>
    )
}