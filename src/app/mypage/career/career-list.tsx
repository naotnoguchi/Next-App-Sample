'use client'

import React, {useEffect, useRef, useState} from "react";
import Career from "@/types/models/career";
import {
    AlertDialog, AlertDialogBody, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogOverlay,
    Box, Button, Center, Flex, Heading, IconButton, Menu, MenuButton, MenuItem, MenuList, 
    Spacer, Spinner, Tag, Text, useDisclosure, useToast
} from "@chakra-ui/react";
import {deleteCareer, getMyCareers} from "@/actions";
import {FaEllipsisH, FaBriefcase, FaGraduationCap, FaUserTie, FaLaptopCode} from "react-icons/fa";
import NextLink from "next/link";
import {auth} from "@/lib/firebase";
import { CareerCategory } from "@/types/enums/CareerCategory";
import dayjs from "dayjs";

export default function CareerList() {

    const [initialLoading, setInitialLoading] = useState<boolean>(true)
    const [careers, setCareers] = useState<Career[] | undefined>(undefined)
    const [selectedCareerId, setSelectedCareerId] = useState<number | null>(null);

    const toast = useToast()

    const { isOpen, onOpen, onClose } = useDisclosure()
    const cancelRef = useRef<HTMLButtonElement>(null)
    const [processing, setProcessing] = useState<boolean>(false)

    const fetchCareer = async () => {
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
            const response = await getMyCareers(token)
            // 時系列順にソート（新しいものが上）
            const sortedCareers = response.sort((a, b) => 
                new Date(b.termFrom).getTime() - new Date(a.termFrom).getTime()
            );
            setCareers(sortedCareers)
            setInitialLoading(false)
        } catch (e: any) {
            setInitialLoading(false)
            toast({
                title: "エラーが発生しました",
                description: e.message,
                status: 'error',
                isClosable: true
            })
        }
    }

    const handleDeleteCareer = async (careerId: number) => {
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
            const response = await deleteCareer(careerId, token)
            toast({
                title: "経歴を削除しました。",
                status: 'success',
                isClosable: true,
            })
            fetchCareer()
        } catch (e: any) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                description: e.message,
                isClosable: true
            })
        } finally {
            onClose()
            setProcessing(false)
        }
    }

    const handleOpenDeleteDialog = (careerId: number) => {
        setSelectedCareerId(careerId);
        onOpen();
    }

    // dayjsを使用して年月だけを表示するように変更
    const formatTimeRange = (termFrom: string, termTo?: string): string => {
        const fromDate = dayjs(termFrom).format('YYYY年MM月');
        if (!termTo) return `${fromDate} 〜 現在`;
        return `${fromDate} 〜 ${dayjs(termTo).format('YYYY年MM月')}`;
    }

    // アイコンを取得
    const getCareerIcon = (category: string) => {
        switch (category) {
            case CareerCategory.SCHOOL:
                return <FaGraduationCap size={24} />;
            case CareerCategory.SELF_EMPLOYED:
                return <FaLaptopCode size={24} />;
            case CareerCategory.WORKPLACE:
                return <FaBriefcase size={24} />;
            default:
                return <FaUserTie size={24} />;
        }
    }

    // 色を取得
    const getCareerColor = (category: string): string => {
        switch (category) {
            case CareerCategory.SCHOOL:
                return '#3182CE'; // blue
            case CareerCategory.SELF_EMPLOYED:
                return '#805AD5'; // purple
            case CareerCategory.WORKPLACE:
                return '#38A169'; // green
            default:
                return '#718096'; // gray
        }
    }

    useEffect(() => {
        fetchCareer()
    }, []);

    if (initialLoading) return (
        <Center height="30vh">
            <Spinner size="md" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box my={3} mx={2} position="relative">
            {Array.isArray(careers) && careers.length === 0 && <Center height="10vh">経歴が登録されていません。</Center>}
            
            {Array.isArray(careers) && careers.length > 0 && (
                <Box position="relative">
                    {/* 左側のタイムライン - ページの左端近くに配置 */}
                    <Box 
                        position="absolute" 
                        left="4px" 
                        top="0" 
                        bottom="0" 
                        width="2px" 
                        bg="gray.200"
                        zIndex={1}
                    />
                    
                    {careers.map((career, index) => {
                        const color = getCareerColor(career.category);
                        
                        return (
                            <Box key={career.id} position="relative" mb={3}>
                                {/* タイムライン上の丸印 */}
                                <Box
                                    position="absolute"
                                    left="0"
                                    top="20px"
                                    width="10px"
                                    height="10px"
                                    borderRadius="50%"
                                    bg={color}
                                    border="2px solid white"
                                    zIndex={2}
                                />
                                
                                {/* カードとそれにつながる横線を一体化 */}
                                <Flex>
                                    {/* 横線部分 */}
                                    <Box
                                        width="30px"
                                        minWidth="30px"
                                        position="relative"
                                    >
                                        <Box
                                            position="absolute"
                                            left="5px"
                                            top="24px"
                                            right="0"
                                            height="2px"
                                            bg="gray.200"
                                        />
                                    </Box>
                                    
                                    {/* カード部分 - 横線とぴったりくっつける */}
                                    <Box
                                        flex="1"
                                        p={3}
                                        borderRadius="md"
                                        boxShadow="md"
                                        bg="white"
                                        borderLeft={`4px solid ${color}`}
                                    >
                                        <Flex justifyContent="space-between" alignItems="flex-start" mb={3}>
                                            <Flex alignItems="center">
                                                {/* アイコンをカード内に表示 */}
                                                <Box color={color} mr={3}>
                                                    {getCareerIcon(career.category)}
                                                </Box>
                                                <Heading size="sm">{career.title}</Heading>
                                            </Flex>
                                            <Menu>
                                                <MenuButton 
                                                    as={IconButton} 
                                                    icon={<FaEllipsisH />} 
                                                    variant="ghost" 
                                                    size="sm"
                                                />
                                                <MenuList>
                                                    <MenuItem as={NextLink} href={`/mypage/career/${career.id}/edit/input`}>編集</MenuItem>
                                                    <MenuItem onClick={() => handleOpenDeleteDialog(career.id)}>削除</MenuItem>
                                                </MenuList>
                                            </Menu>
                                        </Flex>
                                        
                                        <Box ml={10}> {/* アイコンの横幅分余白を開ける */}
                                            {career.subTitle && (
                                                <Text fontSize="sm" color="gray.600" mb={2}>{career.subTitle}</Text>
                                            )}
                                            {career.roleName && (
                                                <Tag size="sm" colorScheme="teal" mb={2}>{career.roleName}</Tag>
                                            )}
                                            {career.comment && (
                                                <Text fontSize="sm" mt={2}>{career.comment}</Text>
                                            )}
                                            
                                            {/* 日付表示 */}
                                            <Text fontSize="sm" color="gray.500" mt={2} textAlign="right">
                                                {formatTimeRange(career.termFrom, career.termTo)}
                                            </Text>
                                        </Box>
                                    </Box>
                                </Flex>
                            </Box>
                        );
                    })}
                </Box>
            )}

            {/* 削除確認ダイアログ */}
            <AlertDialog leastDestructiveRef={cancelRef} isOpen={isOpen} onClose={onClose}>
                <AlertDialogOverlay>
                    <AlertDialogContent mx={3}>
                        <AlertDialogHeader>
                            経歴を削除
                        </AlertDialogHeader>
                        <AlertDialogBody>
                            削除は取り消せません。
                            よろしいですか？
                        </AlertDialogBody>
                        <AlertDialogFooter>
                            <Button ref={cancelRef} onClick={onClose} isDisabled={processing}>
                                キャンセル
                            </Button>
                            <Button 
                                colorScheme="red" 
                                onClick={() => selectedCareerId && handleDeleteCareer(selectedCareerId)} 
                                isDisabled={processing} 
                                isLoading={processing}
                            >
                                削除
                            </Button>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialogOverlay>
            </AlertDialog>
        </Box>
    )
}