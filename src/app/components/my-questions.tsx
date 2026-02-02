"use client"

import React, {useEffect, useState} from "react";
import Question from "@/types/models/question";
import {
    Box,
    Button,
    Card,
    CardBody,
    Center,
    Flex,
    FormControl,
    FormLabel,
    Heading,
    IconButton,
    Menu,
    MenuButton,
    MenuItem,
    MenuList,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Spinner,
    Switch,
    Tag,
    Text,
    useDisclosure,
    useToast
} from "@chakra-ui/react";
import {auth} from "@/lib/firebase";
import {getMyQuestions, patchStatusByQuestionId, patchVisibleByQuestionId} from "@/actions";
import NextLink from "next/link";
import {FaEllipsisH, FaRegCalendarAlt, FaRegCommentDots, FaRegStar} from "react-icons/fa";
import {formatLocalDateTimeToYyyyMmDd} from "@/utils/formatter";
import {getQuestionStatusDisplayName, QuestionStatus} from "@/types/enums/QuestionStatus";
import {useRouter} from "next/navigation";

export default function MyQuestions() {
    const [loading, setLoading] = useState(true)
    const [myQuestions, setMyQuestions] = useState<Question[]>()
    const [includeHidden, setIncludeHidden] = useState(false);
    const [visibleQuestions, setVisibleQuestions] = useState<Question[]>();
    const [targetQuestion, setTargetQuestion] = useState<Question>()
    const modalForStatus = useDisclosure()
    const modalForVisible = useDisclosure()
    const [processing, setProcessing] = useState(false)
    const toast = useToast()
    const router = useRouter()

    const fetch = async () => {
        setLoading(true)
        try {
            const user = auth.currentUser
            const token = await user?.getIdToken()
            if (!token) {
                toast({
                    title: "ログインが必要です",
                    status: "info",
                    isClosable: true
                })
                return
            }
            const response = await getMyQuestions(token)
            const sortedQuestions = [...response].sort((a, b) => {
                return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime()
            })
            setMyQuestions(sortedQuestions)
        } catch (e: any) {
            toast({
                title: "エラーが発生しました。",
                description: e.message,
                status: 'error',
                isClosable: true
            })
        } finally {
            setLoading(false)
        }
    }

    const handleChangeStatus = async () => {
        if (!targetQuestion) return
        setProcessing(true)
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
            await patchStatusByQuestionId(targetQuestion.id, targetQuestion.status === "SOLVED" ? QuestionStatus.ANSWERED : QuestionStatus.SOLVED, token)
            setTargetQuestion(undefined)
            toast({
                title: `相談を${targetQuestion.status === "SOLVED" ? "未解決" : "解決済み"}にしました`,
                status: 'success',
                isClosable: true
            })
            fetch()
        } catch (e: any) {
            toast({
                title: "エラーが発生しました。",
                description: e.message,
                status: 'error',
                isClosable: true
            })
        } finally {
            setProcessing(false)
            modalForStatus.onClose()
        }
    }

    const handleChangeVisible = async () => {
        if (!targetQuestion) return
        setProcessing(true)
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
            await patchVisibleByQuestionId(targetQuestion.id, !targetQuestion.isVisible, token)
            setTargetQuestion(undefined)
            toast({
                title: `相談を${targetQuestion.isVisible ? "非公開" : "公開中"}にしました`,
                status: "success",
                isClosable: true
            })
            fetch()
        } catch (e: any) {
            toast({
                title: "エラーが発生しました。",
                description: e.message,
                status: 'error',
                isClosable: true
            })
        } finally {
            setProcessing(false)
            modalForVisible.onClose()
        }
    }

    useEffect(() => {
        fetch()
    }, []);

    useEffect(() => {
        if (includeHidden) {
            setVisibleQuestions(myQuestions);
        } else {
            setVisibleQuestions(myQuestions?.filter((q) => q.isVisible));
        }
    }, [includeHidden, myQuestions]);

    if (loading) return (
        <Center height="10vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <FormControl display="flex" alignItems="center" mb={4}>
                <FormLabel htmlFor="include-hidden" mb="0">
                    非公開を含める
                </FormLabel>
                <Switch
                    id="include-hidden"
                    colorScheme="teal"
                    isChecked={includeHidden}
                    onChange={(e) => setIncludeHidden(e.target.checked)}
                />
            </FormControl>
            {visibleQuestions?.length === 0 && <Text>あなたの相談はまだありません。</Text>}
            {visibleQuestions?.map((question) => (
                <Card key={question.id} mt={3}>
                    <CardBody p={0}>
                        <NextLink href={`/mypage/question/${question.id}`} passHref>
                            <Box p={3} position="relative">
                                <Tag size="sm" colorScheme={question.isVisible ? "teal" : "red"} mr={1}>{question.isVisible ? "公開中" : "非公開"}</Tag>
                                <Tag size="sm" colorScheme={question.status === "SOLVED" ? "gray" : "teal"}>{getQuestionStatusDisplayName(question.status)}</Tag>
                                <Heading size='sm'>{question.title}</Heading>
                                <Flex mt={3}>
                                    <Flex mr={3}>
                                        <FaRegCalendarAlt color='gray' />
                                        <Text fontSize='xs' color="gray" ml={1}>{formatLocalDateTimeToYyyyMmDd(question.createdDate)}</Text>
                                    </Flex>
                                    <Flex mr={3}>
                                        <FaRegStar color='gray' />
                                        <Text fontSize='xs' color="gray" ml={1}>{question.bookmarkCount}</Text>
                                    </Flex>
                                    <Flex>
                                        <FaRegCommentDots color='gray' />
                                        <Text fontSize='xs' color="gray" ml={1}>{question.answerCount}</Text>
                                    </Flex>
                                </Flex>
                            </Box>
                        </NextLink>
                        <Menu>
                            <MenuButton as={IconButton} aria-label='menu' icon={<FaEllipsisH />} variant='ghost' position='absolute' top='50%' transform='translateY(-50%)' right={3} zIndex={1} />
                            <MenuList zIndex={2}>
                                <MenuItem onClick={() => router.push(`/mypage/question/${question.id}/edit/input`)}>編集</MenuItem>
                                <MenuItem onClick={() => {setTargetQuestion(question); modalForStatus.onOpen();}}>{question.status === "SOLVED" ? "未解決" : "解決済み"}にする</MenuItem>
                                <MenuItem onClick={() => {setTargetQuestion(question); modalForVisible.onOpen();}}>{question.isVisible ? "非公開" : "公開"}にする</MenuItem>
                            </MenuList>
                        </Menu>
                    </CardBody>
                </Card>
            ))}
            <Modal isOpen={modalForStatus.isOpen} onClose={modalForStatus.onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>相談を{targetQuestion?.status === "SOLVED" ? "未解決" : "解決済み"}にする</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        相談を{targetQuestion?.status === "SOLVED" ? "未解決" : "解決済み"}にします。よろしいですか？
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="ghost" mr={1} onClick={modalForStatus.onClose}>キャンセル</Button>
                        <Button colorScheme="teal" onClick={handleChangeStatus} isLoading={processing} isDisabled={processing}>{targetQuestion?.status === "SOLVED" ? "未解決" : "解決済み"}にする</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
            <Modal isOpen={modalForVisible.isOpen} onClose={modalForVisible.onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>相談を{targetQuestion?.isVisible ? "非公開" : "公開中"}にする</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        相談を{targetQuestion?.isVisible ? "非公開" : "公開中"}にします。よろしいですか？
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="ghost" mr={1} onClick={modalForVisible.onClose}>キャンセル</Button>
                        <Button colorScheme="teal" onClick={handleChangeVisible} isLoading={processing} isDisabled={processing}>{targetQuestion?.isVisible ? "非公開" : "公開中"}にする</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    )
}