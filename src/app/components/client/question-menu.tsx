//'use client'
//
//import {
//    Box,
//    Button,
//    IconButton,
//    Menu,
//    MenuButton,
//    MenuItem,
//    MenuList,
//    Modal,
//    ModalBody,
//    ModalCloseButton,
//    ModalContent,
//    ModalFooter,
//    ModalHeader,
//    ModalOverlay,
//    useDisclosure, useToast
//} from "@chakra-ui/react";
//import {FaEllipsisH} from "react-icons/fa";
//import React, {useState} from "react";
//import {patchStatusByQuestionId} from "@/actions";
//import {QuestionStatus} from "@/types/enums/QuestionStatus";
//import {auth} from "@/lib/firebase";
//import Question from "@/types/models/question";
//import {useRouter} from "next/navigation";
//
//type Props = {
//    question: Question
//}
//
//export default function QuestionMenu({ question }: Props) {
//    const { isOpen, onOpen, onClose } = useDisclosure()
//    const toast = useToast()
//    const router = useRouter()
//    const [processing, setProcessing] = useState(false)
//
//    const handleClose = async () => {
//        setProcessing(true)
//        try {
//            const token = await auth.currentUser?.getIdToken()
//            if (!token) {
//                toast({
//                    title: "ログインが必要です",
//                    status: "info",
//                    isClosable: true
//                })
//                return
//            }
//            await patchStatusByQuestionId(question.id, QuestionStatus.SOLVED, token)
//            toast({
//                title: "相談を解決済みにしました",
//                status: 'success',
//                isClosable: true
//            })
//        } catch (e: any) {
//            toast({
//                title: "エラーが発生しました。",
//                description: e.message,
//                status: 'error',
//                isClosable: true
//            })
//        } finally {
//            setProcessing(false)
//            onClose()
//        }
//    }
//
//    return (
//        <Box>
//            <Menu>
//                <MenuButton as={IconButton} aria-label='menu' icon={<FaEllipsisH />} variant='ghost' />
//                <MenuList>
//                    <MenuItem onClick={() => router.push(`/mypage/question/${question.id}/edit`)}>編集</MenuItem>
//                    <MenuItem onClick={onOpen}>{question.status === "SOLVED" ? "未解決" : "解決済み"}にする</MenuItem>
//                    <MenuItem onClick={onOpen}>{question.isVisible ? "非公開" : "公開"}にする</MenuItem>
//                </MenuList>
//            </Menu>
//            <Modal isOpen={isOpen} onClose={onClose}>
//                <ModalOverlay />
//                <ModalContent>
//                    <ModalHeader>質問を解決済みにする</ModalHeader>
//                    <ModalCloseButton />
//                    <ModalBody>
//                        質問を解決済みにします。よろしいですか？
//                    </ModalBody>
//                    <ModalFooter>
//                        <Button onClick={onClose}>キャンセル</Button>
//                        <Button onClick={handleClose} isLoading={processing} isDisabled={processing}>解決済み</Button>
//                    </ModalFooter>
//                </ModalContent>
//            </Modal>
//        </Box>
//    )
//}