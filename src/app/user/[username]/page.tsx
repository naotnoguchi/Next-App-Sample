import React from "react";
import {
    Box, Card, CardBody, Collapse, Flex,
    Heading,
    Icon,
    List,
    Tag,
    TagLabel,
    TagRightIcon,
    Text
} from "@chakra-ui/react";
import {Tab, TabList, TabPanel, TabPanels, Tabs} from "@chakra-ui/tabs";
import {getCareersByUsername, getUserByUsername, getUserSkillsByUsername} from "@/actions";
import {notFound} from "next/navigation";
import FollowButton from "@/app/user/[username]/follow-button";
import ProfileImage from "@/app/user/[username]/profile-image";
import UserCareerTimeline from "@/app/user/[username]/user-career-timeline";
import UserSkill from "@/types/models/userSkills";
import CommentIcon from "@/app/user/[username]/comment-icon";
import SkillTag from "@/app/user/[username]/skill-tag";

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

export default async function Page({ params }: { params: { username: string } }) {
    const targetUser = await getUserByUsername(params.username).catch(() => notFound())
    const careers = await getCareersByUsername(params.username)
    // キャリアを日付順に並べ替え（新しい順）- サーバー側でも事前ソート
    const sortedCareers = careers.sort((a, b) => 
        new Date(b.termFrom).getTime() - new Date(a.termFrom).getTime()
    );
    const userSkills = await getUserSkillsByUsername(params.username)

    // スキルをグループ化
    const groupedSkills = userSkills && userSkills.length > 0 ? groupSkillsByCategory(userSkills) : null;

    // カラースキーム - サーバーコンポーネント用に静的な値を使用
    const categoryBgColor = 'teal.50'
    const subCategoryBgColor = 'gray.50'
    const categoryColor = 'teal.600'
    const borderColor = 'teal.100'
    const skillItemBgColor = 'white'
    const commentBgColor = 'gray.50'

    return (
        <Box>
            <Box m={3} position="relative" width="100%" height="120px">
                <ProfileImage imageUrl={targetUser.profileImageUrl} />
            </Box>
            <Box m={3}>
                <Flex justify="space-between" align="center">
                    <Heading size="md">{targetUser.isDeleted ? "退会済みユーザ" : targetUser?.displayName} {targetUser?.username!}</Heading>
                    <FollowButton username={targetUser.username} />
                </Flex>
                <Text fontSize="sm">{targetUser?.job}</Text>
                <Text fontSize="sm">{targetUser?.location}</Text>

                {/* いいね数、フォロー数、フォロワー数を横並びに表示 */}
                <Flex justify="center" align="center" gap={12} my={4}>
                    <Box textAlign="center" minW="60px">
                        <Text fontWeight="bold" fontSize="lg">{targetUser.likeCount}</Text>
                        <Text fontSize="sm" color="gray.500">いいね</Text>
                    </Box>
                    <Box textAlign="center" minW="60px">
                        <Text fontWeight="bold" fontSize="lg">{targetUser.followCount}</Text>
                        <Text fontSize="sm" color="gray.500">フォロー</Text>
                    </Box>
                    <Box textAlign="center" minW="60px">
                        <Text fontWeight="bold" fontSize="lg">{targetUser.followerCount}</Text>
                        <Text fontSize="sm" color="gray.500">フォロワー</Text>
                    </Box>
                </Flex>
            </Box>
            <Card m={3}>
                <CardBody p={0}>
                    <Tabs variant='line' size="md" isFitted colorScheme='teal' bg="white" minH="400px" borderRadius='full'>
                        <TabList>
                            <Tab>
                                <Text fontWeight="bold">自己紹介</Text>
                            </Tab>
                            <Tab>
                                <Text fontWeight="bold">キャリア</Text>
                            </Tab>
                            <Tab>
                                <Text fontWeight="bold">スキル</Text>
                            </Tab>
                        </TabList>
                        <TabPanels>
                            <TabPanel>
                                <Text whiteSpace="pre-wrap">{targetUser?.introduction}</Text>
                            </TabPanel>
                            <TabPanel>
                                {/* 新しいタイムラインコンポーネントを使用 - ソート済みデータを渡す */}
                                <UserCareerTimeline careers={sortedCareers} />
                            </TabPanel>
                            <TabPanel>
                                {targetUser &&
                                    <Box>
                                        {Array.isArray(userSkills) && userSkills.length === 0 && 
                                            <Text>スキルがまだ登録されていません。</Text>
                                        }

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
                                                            >
                                                                <Flex alignItems="center">
                                                                    <Heading size="sm" color={categoryColor}>{category.categoryName}</Heading>
                                                                </Flex>
                                                            </Flex>

                                                            {/* カテゴリーの中身 */}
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
                                                                            >
                                                                                <Flex alignItems="center">
                                                                                    <Text fontWeight="medium" color={categoryColor}>{subCategory.subCategoryName}</Text>
                                                                                </Flex>
                                                                            </Flex>

                                                                            {/* サブカテゴリーの中身 */}
                                                                            <Box p={3} bg={skillItemBgColor}>
                                                                                <Flex wrap="wrap" gap={2}>
                                                                                    {subCategory.skills
                                                                                        .sort((a, b) => a.skillSortNumber - b.skillSortNumber)
                                                                                        .map((skill) => (
                                                                                            <Box key={skill.id} mr={1}>
                                                                                                <SkillTag 
                                                                                                    skill={skill}
                                                                                                    commentBgColor={commentBgColor}
                                                                                                />
                                                                                            </Box>
                                                                                        ))
                                                                                    }
                                                                                </Flex>
                                                                            </Box>
                                                                        </Box>
                                                                    ))
                                                                }
                                                            </Box>
                                                        </Box>
                                                    ))
                                                }
                                            </Box>
                                        )}
                                    </Box>
                                }
                            </TabPanel>
                        </TabPanels>
                    </Tabs>
                </CardBody>
            </Card>
        </Box>
    )
}
