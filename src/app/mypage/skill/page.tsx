"use client"

import React, {useEffect, useState} from "react";
import {
    Box, 
    Button, 
    Center, 
    Collapse,
    Flex,
    Heading, 
    Icon,
    Spinner, 
    Tag, 
    TagLabel,
    TagRightIcon,
    Text, 
    useColorModeValue, 
    useToast, 
    VStack
} from "@chakra-ui/react";
import NextLink from "next/link";
import {getMySkills} from "@/actions";
import UserSkill from "@/types/models/userSkills";
import {auth} from "@/lib/firebase";
import PageHeader from "@/app/components/page-header";
import { FaAngleDown, FaAngleRight, FaComment } from "react-icons/fa";

export default function Page() {
    const [loading, setLoading] = useState(false)
    const [mySkills, setMySkills] = useState<UserSkill[]>()
    const toast = useToast()

    // カテゴリーとサブカテゴリーの展開状態を管理
    const [expandedCategories, setExpandedCategories] = useState<{ [key: number]: boolean }>({})
    const [expandedSubCategories, setExpandedSubCategories] = useState<{ [key: number]: boolean }>({})
    // スキルコメントの展開状態を管理
    const [expandedComments, setExpandedComments] = useState<{ [key: number]: boolean }>({})

    // カラースキーム
    const categoryBgColor = useColorModeValue('teal.50', 'teal.900')
    const subCategoryBgColor = useColorModeValue('gray.50', 'teal.800')
    const categoryColor = useColorModeValue('teal.600', 'teal.200')
    const borderColor = useColorModeValue('teal.100', 'teal.700')
    const skillItemBgColor = useColorModeValue('white', 'gray.700')
    const commentBgColor = useColorModeValue('gray.50', 'gray.600')

    useEffect(() => {
        const fetch = async () => {
            setLoading(true)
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
                setMySkills(response)

                // スキルがある場合、カテゴリーを初期展開
                if (response && response.length > 0) {
                    const categories: { [key: number]: boolean } = {};
                    const subCategories: { [key: number]: boolean } = {};

                    response.forEach(skill => {
                        categories[skill.categoryId] = true;
                        subCategories[skill.subCategoryId] = true;
                    });

                    setExpandedCategories(categories);
                    setExpandedSubCategories(subCategories);
                }
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                })
            }
        }
        fetch().then(r => setLoading(false))
    }, []);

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

    // コメントの展開・折りたたみを切り替える
    const toggleComment = (skillId: number) => {
        setExpandedComments(prev => ({
            ...prev,
            [skillId]: !prev[skillId]
        }))
    }

    // スキルをカテゴリーとサブカテゴリーでグループ化する
    const groupSkillsByCategory = (skills: UserSkill[]) => {
        const groupedSkills: {
            [categoryId: number]: {
                categoryName: string;
                categorySortNumber: number;
                subCategories: {
                    [subCategoryId: number]: {
                        subCategoryName: string;
                        subCategorySortNumber: number;
                        skills: UserSkill[];
                    }
                }
            }
        } = {};

        skills.forEach(skill => {
            // カテゴリーが存在しない場合は作成
            if (!groupedSkills[skill.categoryId]) {
                groupedSkills[skill.categoryId] = {
                    categoryName: skill.categoryName,
                    categorySortNumber: skill.categorySortNumber,
                    subCategories: {}
                };
            }

            // サブカテゴリーが存在しない場合は作成
            if (!groupedSkills[skill.categoryId].subCategories[skill.subCategoryId]) {
                groupedSkills[skill.categoryId].subCategories[skill.subCategoryId] = {
                    subCategoryName: skill.subCategoryName,
                    subCategorySortNumber: skill.subCategorySortNumber,
                    skills: []
                };
            }

            // スキルをサブカテゴリーに追加
            groupedSkills[skill.categoryId].subCategories[skill.subCategoryId].skills.push(skill);
        });

        return groupedSkills;
    };

    if (loading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    // スキルをグループ化
    const groupedSkills = mySkills && mySkills.length > 0 ? groupSkillsByCategory(mySkills) : null;

    return (
        <Box>
            <PageHeader title="スキル" backToPath="/mypage" />
            <Box m={3}>
                {mySkills?.length === 0 && <Text my={3}>スキルを設定しましょう！</Text>}

                {groupedSkills && (
                    <Box 
                        my={4} 
                        borderRadius="md" 
                        overflow="hidden"
                        boxShadow="sm"
                    >
                        {/* カテゴリーごとに表示 */}
                        {Object.entries(groupedSkills)
                            .sort(([, a], [, b]) => a.categorySortNumber - b.categorySortNumber)
                            .map(([categoryId, category]) => (
                                <Box 
                                    key={categoryId} 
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
                                        onClick={() => toggleCategory(parseInt(categoryId))}
                                        _hover={{ bg: 'teal.100' }}
                                    >
                                        <Flex alignItems="center">
                                            <Icon 
                                                as={expandedCategories[parseInt(categoryId)] ? FaAngleDown : FaAngleRight} 
                                                mr={2} 
                                                color={categoryColor}
                                            />
                                            <Heading size="sm" color={categoryColor}>{category.categoryName}</Heading>
                                        </Flex>
                                    </Flex>

                                    {/* カテゴリーの中身 */}
                                    <Collapse in={expandedCategories[parseInt(categoryId)] || false} animateOpacity>
                                        <Box p={2}>
                                            {Object.entries(category.subCategories)
                                                .sort(([, a], [, b]) => a.subCategorySortNumber - b.subCategorySortNumber)
                                                .map(([subCategoryId, subCategory]) => (
                                                    <Box 
                                                        key={subCategoryId} 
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
                                                            onClick={() => toggleSubCategory(parseInt(subCategoryId))}
                                                            _hover={{ bg: 'teal.50' }}
                                                        >
                                                            <Flex alignItems="center">
                                                                <Icon 
                                                                    as={expandedSubCategories[parseInt(subCategoryId)] ? FaAngleDown : FaAngleRight} 
                                                                    mr={2} 
                                                                    color={categoryColor}
                                                                />
                                                                <Text fontWeight="medium" color={categoryColor}>{subCategory.subCategoryName}</Text>
                                                            </Flex>
                                                        </Flex>

                                                        {/* サブカテゴリーの中身 */}
                                                        <Collapse in={expandedSubCategories[parseInt(subCategoryId)] || false} animateOpacity>
                                                            <Box p={3} bg={skillItemBgColor}>
                                                                <Flex wrap="wrap" gap={2}>
                                                                    {subCategory.skills
                                                                        .sort((a, b) => a.skillSortNumber - b.skillSortNumber)
                                                                        .map((skill) => (
                                                                            <Box key={skill.id} mr={1} mb={3}>
                                                                                <Tag 
                                                                                    size="md" 
                                                                                    colorScheme="teal" 
                                                                                    borderRadius="full"
                                                                                    cursor={skill.comment ? "pointer" : "default"}
                                                                                    onClick={() => skill.comment && toggleComment(skill.id)}
                                                                                >
                                                                                    <TagLabel>{skill.skillName}</TagLabel>
                                                                                    {skill.comment && (
                                                                                        <TagRightIcon 
                                                                                            as={FaComment} 
                                                                                            boxSize="12px" 
                                                                                            ml={1}
                                                                                        />
                                                                                    )}
                                                                                </Tag>
                                                                                {skill.comment && (
                                                                                    <Collapse in={expandedComments[skill.id] || false} animateOpacity>
                                                                                        <Box 
                                                                                            mt={1} 
                                                                                            p={2} 
                                                                                            bg={commentBgColor} 
                                                                                            borderRadius="md" 
                                                                                            fontSize="sm"
                                                                                            maxW="300px"
                                                                                        >
                                                                                            {skill.comment}
                                                                                        </Box>
                                                                                    </Collapse>
                                                                                )}
                                                                            </Box>
                                                                        ))
                                                                    }
                                                                </Flex>
                                                            </Box>
                                                        </Collapse>
                                                    </Box>
                                                ))
                                            }
                                        </Box>
                                    </Collapse>
                                </Box>
                            ))
                        }
                    </Box>
                )}

                <VStack textAlign="center" spacing={3}>
                    <Button as={NextLink} href="/mypage" borderRadius="full" w="full" boxShadow="md" colorScheme="gray">戻る</Button>
                    <Button as={NextLink} href="/mypage/skill/edit" borderRadius="full" w="full" boxShadow="md" colorScheme="teal">編集</Button>
                </VStack>
            </Box>
        </Box>
    )
}
