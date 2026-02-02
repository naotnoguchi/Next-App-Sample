'use client'

import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
    Box,
    Button, Center, Collapse,
    Flex, Heading, Icon,
    IconButton,
    Menu, MenuButton, MenuItem, MenuList,
    Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader,
    ModalOverlay,
    Spinner,
    Tag, TagLabel,
    Text, Textarea, useColorModeValue,
    useDisclosure,
    useToast
} from "@chakra-ui/react";
import React, {useEffect, useRef, useState} from "react";
import SkillCategory from "@/types/models/skillCategory";
import UserSkill from "@/types/models/userSkills";
import {
    FaAngleDown, 
    FaAngleRight, 
    FaChevronDown,
    FaCommentAlt, 
    FaPlus, 
    FaRegCommentDots, 
    FaRegEdit, 
    FaTimes, 
    FaTrash
} from "react-icons/fa";
import Skill from "@/types/models/skill";
import NextLink from "next/link";
import {deleteUserSkills, getMySkills, getSkills, patchUserSkills, postUserSkills} from "@/actions";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";

export default function Page() {
    const [initialLoading, setInitialLoading] = useState<boolean>(true)

    const [userSkills, setUserSkills] = useState<UserSkill[] | undefined>(undefined)
    const [skills, setSkills] = useState<SkillCategory[] | undefined>(undefined)
    
    // コメントの表示状態を管理
    const [expandedComments, setExpandedComments] = useState<{ [key: number]: boolean }>({})
    
    // カテゴリーとサブカテゴリーの展開状態を管理
    const [expandedCategories, setExpandedCategories] = useState<{ [key: number]: boolean }>({})
    const [expandedSubCategories, setExpandedSubCategories] = useState<{ [key: number]: boolean }>({})

    const modalForAdd = useDisclosure()
    const modalForEdit = useDisclosure()
    const alertForRemove = useDisclosure()
    const [selectedSkillId, setSelectedSkillId] = useState<number | undefined>(undefined)
    const [selectedSkillName, setSelectedSkillName] = useState<string | undefined>(undefined)
    const [selectedUserSkillId, setSelectedUserSkillId] = useState<number | undefined>(undefined)
    const [selectedUserSkillName, setSelectedUserSkillName] = useState<string | undefined>(undefined)
    const [comment, setComment] = useState<string>("")
    const [trigger, setTrigger] = useState(false)
    const [isProcessing, setIsProcessing] = useState<boolean>(false)
    const [removeTarget, setRemoveTarget] = useState<number | undefined>(undefined)
    const cancelRef = useRef<HTMLButtonElement>(null)

    const toast = useToast()
    
    // カラースキーム
    const categoryBgColor = useColorModeValue('teal.50', 'teal.900')
    const subCategoryBgColor = useColorModeValue('gray.50', 'teal.800')
    const categoryColor = useColorModeValue('teal.600', 'teal.200')
    const borderColor = useColorModeValue('teal.100', 'teal.700')
    const commentBgColor = useColorModeValue('blue.50', 'blue.900')
    const skillItemBgColor = useColorModeValue('white', 'gray.700')

    const callGetUserSkills = async () => {
        setInitialLoading(true)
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
            const response = await getMySkills(token)
            if (response) setUserSkills(response)
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        } finally {
            setInitialLoading(false)
        }
    }

    const callGetSkills = async () => {
        setInitialLoading(true)
        try {
            const response = await getSkills()
            if (response) {
                setSkills(response)
                // 初期状態では全カテゴリーを展開
                const initialCategories: { [key: number]: boolean } = {}
                response.forEach(category => {
                    initialCategories[category.id] = true
                })
                setExpandedCategories(initialCategories)
            }
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        } finally {
            setInitialLoading(false)
        }
    }

    const isAlreadyAdded = (skillId: number) => {
        return userSkills?.some(userSkill => userSkill.skillId === skillId)
    }

    const handleSkillSelect = (skill: Skill) => {
        setComment("")
        setSelectedSkillId(skill.id)
        setSelectedSkillName(skill.skillName)
        modalForAdd.onOpen()
    }

    const handleSkillAdd = async () => {
        if (selectedSkillId) {
            setIsProcessing(true)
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
                await postUserSkills(selectedSkillId, comment, token)
                toast({
                    title: "スキルを追加しました",
                    status: "success",
                    isClosable: true,
                })
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: 'error',
                    isClosable: true
                })
            } finally {
                setIsProcessing(false)
                modalForAdd.onClose()
                setTrigger((prev) => !prev)
            }
        }
    }

    const handleSkillSelectForEdit = (userSkill: UserSkill) => {
        setComment(userSkill.comment)
        setSelectedUserSkillId(userSkill.id)
        setSelectedUserSkillName(userSkill.skillName)
        modalForEdit.onOpen()
    }

    const handleSkillEdit = async () => {
        if (selectedUserSkillId) {
            setIsProcessing(true)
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
                await patchUserSkills(selectedUserSkillId, comment, token)
                toast({
                    title: "コメントを更新しました",
                    status: "success",
                    isClosable: true,
                })
            } catch (e) {
                toast({
                    title: "エラーが発生しました。",
                    status: 'error',
                    duration: 9000,
                    isClosable: true
                })
            } finally {
                setIsProcessing(false)
                modalForEdit.onClose()
                setTrigger((prev) => !prev)
            }
        }
    }

    const handleRemoveAlert = (userSkillId: number, skillName: string) => {
        setRemoveTarget(userSkillId)
        setSelectedUserSkillName(skillName)
        alertForRemove.onOpen()
    }

    const handleSkillRemove = async () => {
        if (removeTarget) {
            setIsProcessing(true)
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
                await deleteUserSkills(removeTarget, token)
                toast({
                    title: "スキルを削除しました",
                    status: "success",
                    isClosable: true,
                })
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました。",
                    description: e.message,
                    status: 'error',
                    isClosable: true
                })
            } finally {
                alertForRemove.onClose()
                setTrigger((prev) => !prev)
                setIsProcessing(false)
            }
        }
    }
    
    // カテゴリーの展開・折りたたみを切り替える
    const toggleCategory = (categoryId: number) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryId]: !prev[categoryId]
        }))
    }
    
    // サブカテゴリーの展開・折りたたみを切り替える
    const toggleSubCategory = (subCategoryId: number) => {
        setExpandedSubCategories(prev => ({
            ...prev,
            [subCategoryId]: !prev[subCategoryId]
        }))
    }
    
    // コメントの表示・非表示を切り替える
    const toggleComment = (userSkillId: number) => {
        setExpandedComments(prev => ({
            ...prev,
            [userSkillId]: !prev[userSkillId]
        }))
    }

    useEffect(() => {
        setInitialLoading(true)
        callGetUserSkills()
        setInitialLoading(false)
    }, [trigger])

    useEffect(() => {
        setInitialLoading(true)
        callGetSkills()
        setInitialLoading(false)
    }, [])

    if (initialLoading) return (
        <Center height="30vh">
            <Spinner size="md" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="スキルの編集" />
            <Box m={3}>
                {/* 設定済みのスキル表示エリア */}
                <Box 
                    my={4} 
                    p={4} 
                    borderRadius="md" 
                    bg="white" 
                    boxShadow="sm"
                    border="1px"
                    borderColor={borderColor}
                >
                    <Heading size="md" mb={3} color="teal.600">設定済みのスキル</Heading>
                    
                    {!initialLoading && userSkills && userSkills.length === 0 && (
                        <Center py={4}>
                            <Text color="gray.500">スキルが未設定です</Text>
                        </Center>
                    )}
                    
                    {/* スキルを縦に一覧表示 */}
                    <Box>
                        {!initialLoading && userSkills && userSkills.length > 0 && userSkills.map((userSkill) => (
                            <Box 
                                key={userSkill.id} 
                                mb={2}
                                borderRadius="md"
                                boxShadow="sm"
                                overflow="hidden"
                                border="1px"
                                borderColor={borderColor}
                            >
                                <Flex 
                                    p={3} 
                                    bg={skillItemBgColor} 
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Flex alignItems="center">
                                        <Tag 
                                            size="lg" 
                                            borderRadius="full" 
                                            colorScheme="teal" 
                                            mr={2}
                                        >
                                            <TagLabel>{userSkill.skillName}</TagLabel>
                                        </Tag>
                                        {userSkill.comment && (
                                            <IconButton
                                                icon={<FaCommentAlt />}
                                                size="sm"
                                                aria-label="コメントを表示"
                                                variant="ghost"
                                                colorScheme="blue"
                                                onClick={() => toggleComment(userSkill.id)}
                                            />
                                        )}
                                    </Flex>
                                    
                                    <Menu placement="bottom-end">
                                        <MenuButton
                                            as={Button}
                                            rightIcon={<FaChevronDown />}
                                            variant="ghost"
                                            size="sm"
                                            colorScheme="gray"
                                            fontWeight="normal"
                                        >
                                            操作
                                        </MenuButton>
                                        <MenuList>
                                            {userSkill.comment ? (
                                                <MenuItem 
                                                    icon={<FaRegEdit />}
                                                    onClick={() => handleSkillSelectForEdit(userSkill)}
                                                >
                                                    コメントを編集
                                                </MenuItem>
                                            ) : (
                                                <MenuItem 
                                                    icon={<FaRegCommentDots />}
                                                    onClick={() => handleSkillSelectForEdit(userSkill)}
                                                >
                                                    コメントを追加
                                                </MenuItem>
                                            )}
                                            <MenuItem 
                                                icon={<FaTrash />} 
                                                color="red.500"
                                                onClick={() => handleRemoveAlert(userSkill.id, userSkill.skillName)}
                                            >
                                                削除
                                            </MenuItem>
                                        </MenuList>
                                    </Menu>
                                </Flex>
                                
                                {/* コメントの表示エリア - 展開時のみ表示 */}
                                <Collapse in={expandedComments[userSkill.id] || false} animateOpacity>
                                    <Box 
                                        p={3} 
                                        fontSize="sm" 
                                        bg={commentBgColor}
                                        borderTop="1px"
                                        borderColor="blue.100"
                                    >
                                        <Flex justifyContent="space-between" alignItems="center" mb={2}>
                                            <Text fontWeight="bold" color="blue.700">コメント</Text>
                                            <IconButton
                                                icon={<FaRegEdit />}
                                                size="xs"
                                                aria-label="コメントを編集"
                                                variant="ghost"
                                                colorScheme="blue"
                                                onClick={() => handleSkillSelectForEdit(userSkill)}
                                            />
                                        </Flex>
                                        <Text whiteSpace="pre-wrap" mb={2}>{userSkill.comment}</Text>
                                        <Button 
                                            size="xs" 
                                            variant="ghost" 
                                            onClick={() => toggleComment(userSkill.id)}
                                            colorScheme="blue"
                                        >
                                            閉じる
                                        </Button>
                                    </Box>
                                </Collapse>
                            </Box>
                        ))}
                    </Box>
                </Box>
                
                {/* スキル選択エリア */}
                <Box 
                    my={4} 
                    p={4} 
                    borderRadius="md" 
                    bg="white" 
                    boxShadow="sm"
                    border="1px"
                    borderColor={borderColor}
                >
                    <Heading size="md" mb={3} color="teal.600">スキルを追加する</Heading>
                    
                    {!initialLoading && skills && skills.map((category) => (
                        <Box 
                            key={category.id} 
                            mb={4} 
                            borderRadius="md" 
                            overflow="hidden"
                            border="1px"
                            borderColor={borderColor}
                        >
                            {/* カテゴリーヘッダー */}
                            <Flex 
                                p={3} 
                                bg={categoryBgColor} 
                                alignItems="center" 
                                justifyContent="space-between"
                                cursor="pointer"
                                onClick={() => toggleCategory(category.id)}
                                _hover={{ bg: 'teal.100' }}
                            >
                                <Flex alignItems="center">
                                    <Icon 
                                        as={expandedCategories[category.id] ? FaAngleDown : FaAngleRight} 
                                        mr={2} 
                                        color={categoryColor}
                                    />
                                    <Heading size="sm" color={categoryColor}>{category.categoryName}</Heading>
                                </Flex>
                            </Flex>
                            
                            {/* カテゴリーの中身 */}
                            <Collapse in={expandedCategories[category.id] || false} animateOpacity>
                                <Box p={2}>
                                    {category.subCategories.map((subCategory) => (
                                        <Box 
                                            key={subCategory.id} 
                                            mt={2} 
                                            mb={3} 
                                            borderRadius="md" 
                                            overflow="hidden"
                                            border="1px"
                                            borderColor={borderColor}
                                        >
                                            {/* サブカテゴリーヘッダー */}
                                            <Flex 
                                                p={2} 
                                                pl={4}
                                                bg={subCategoryBgColor} 
                                                alignItems="center" 
                                                justifyContent="space-between"
                                                cursor="pointer"
                                                onClick={() => toggleSubCategory(subCategory.id)}
                                                _hover={{ bg: 'teal.50' }}
                                            >
                                                <Flex alignItems="center">
                                                    <Icon 
                                                        as={expandedSubCategories[subCategory.id] ? FaAngleDown : FaAngleRight} 
                                                        mr={2} 
                                                        color={categoryColor}
                                                    />
                                                    <Text fontWeight="medium" color={categoryColor}>{subCategory.subCategoryName}</Text>
                                                </Flex>
                                            </Flex>
                                            
                                            {/* サブカテゴリーの中身 */}
                                            <Collapse in={expandedSubCategories[subCategory.id] || false} animateOpacity>
                                                <Box p={3}>
                                                    <Flex wrap="wrap" gap={2}>
                                                        {subCategory.skills.map((skill) => (
                                                            <Tag 
                                                                key={skill.id} 
                                                                size="md" 
                                                                borderRadius="full" 
                                                                variant={isAlreadyAdded(skill.id) ? "subtle" : "outline"} 
                                                                colorScheme={isAlreadyAdded(skill.id) ? "gray" : "teal"}
                                                                opacity={isAlreadyAdded(skill.id) ? 0.6 : 1}
                                                                px={3}
                                                                py={1}
                                                            >
                                                                <TagLabel>{skill.skillName}</TagLabel>
                                                                {!isAlreadyAdded(skill.id) && (
                                                                    <IconButton 
                                                                        aria-label="add" 
                                                                        icon={<FaPlus />} 
                                                                        size="xs"
                                                                        variant="ghost" 
                                                                        ml={1}
                                                                        onClick={() => handleSkillSelect(skill)}
                                                                    />
                                                                )}
                                                            </Tag>
                                                        ))}
                                                    </Flex>
                                                </Box>
                                            </Collapse>
                                        </Box>
                                    ))}
                                </Box>
                            </Collapse>
                        </Box>
                    ))}
                </Box>
                
                {/* スキル追加モーダル */}
                <Modal isOpen={modalForAdd.isOpen} onClose={modalForAdd.onClose}>
                    <ModalOverlay />
                    <ModalContent>
                        <ModalHeader>「{selectedSkillName}」を追加</ModalHeader>
                        <ModalCloseButton />
                        <ModalBody>
                            <Text mb={2}>スキルについてのコメント（任意）</Text>
                            <Textarea 
                                name="comment" 
                                value={comment} 
                                onChange={e => setComment(e.target.value)}
                                placeholder="例：3年の実務経験があります"
                                size="md"
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button colorScheme="gray" mr={3} onClick={modalForAdd.onClose} isDisabled={isProcessing}>キャンセル</Button>
                            <Button colorScheme="teal" onClick={handleSkillAdd} isLoading={isProcessing} isDisabled={isProcessing}>登録</Button>
                        </ModalFooter>
                    </ModalContent>
                </Modal>
                
                {/* スキル編集モーダル */}
                <Modal isOpen={modalForEdit.isOpen} onClose={modalForEdit.onClose}>
                    <ModalOverlay />
                    <ModalContent>
                        <ModalHeader>「{selectedUserSkillName}」のコメント編集</ModalHeader>
                        <ModalCloseButton />
                        <ModalBody>
                            <Text mb={2}>スキルについてのコメント</Text>
                            <Textarea 
                                name="comment" 
                                value={comment} 
                                onChange={e => setComment(e.target.value)}
                                placeholder="例：3年の実務経験があります"
                                size="md"
                            />
                        </ModalBody>
                        <ModalFooter>
                            <Button colorScheme="gray" mr={3} onClick={modalForEdit.onClose} isDisabled={isProcessing}>キャンセル</Button>
                            <Button colorScheme="teal" onClick={handleSkillEdit} isLoading={isProcessing} isDisabled={isProcessing}>更新</Button>
                        </ModalFooter>
                    </ModalContent>
                </Modal>
                
                {/* スキル削除確認ダイアログ */}
                <AlertDialog leastDestructiveRef={cancelRef} isOpen={alertForRemove.isOpen} onClose={alertForRemove.onClose}>
                    <AlertDialogOverlay>
                        <AlertDialogContent>
                            <AlertDialogHeader>スキル登録を解除</AlertDialogHeader>
                            <AlertDialogBody>「{selectedUserSkillName}」の登録を解除します。削除は取り消せません。よろしいですか？</AlertDialogBody>
                            <AlertDialogFooter>
                                <Button ref={cancelRef} onClick={alertForRemove.onClose} isDisabled={isProcessing}>キャンセル</Button>
                                <Button colorScheme="red" ml={3} onClick={handleSkillRemove} isLoading={isProcessing} isDisabled={isProcessing}>削除</Button>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialogOverlay>
                </AlertDialog>
                
                {/* 完了ボタン */}
                <Box mt={6} mb={4}>
                    <Button 
                        as={NextLink} 
                        href="/mypage/skill" 
                        borderRadius="full" 
                        w="full" 
                        boxShadow="md" 
                        colorScheme="teal"
                        size="lg"
                        py={6}
                    >
                        完了
                    </Button>
                </Box>
            </Box>
        </Box>
    )
}