'use client'

import React from "react";
import Career from "@/types/models/career";
import {
    Box, Center, Flex, Heading, Text, Tag
} from "@chakra-ui/react";
import {FaBriefcase, FaGraduationCap, FaUserTie, FaLaptopCode} from "react-icons/fa";
import { CareerCategory } from "@/types/enums/CareerCategory";
import dayjs from "dayjs";

type Props = {
    careers: Career[]
}

export default function UserCareerTimeline({ careers }: Props) {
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

    // キャリアを日付順に並べ替え（新しい順）
    const sortedCareers = [...careers].sort((a, b) => 
        new Date(b.termFrom).getTime() - new Date(a.termFrom).getTime()
    );

    if (careers.length === 0) {
        return <Center height="10vh">キャリアがまだ登録されていません。</Center>;
    }

    return (
        <Box my={3} mx={2} position="relative">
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
                
                {sortedCareers.map((career, index) => {
                    const color = getCareerColor(career.category);
                    
                    return (
                        <Box key={career.id} position="relative" mb={8}>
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
                                    p={4}
                                    borderRadius="md"
                                    boxShadow="md"
                                    bg="white"
                                    borderLeft={`4px solid ${color}`}
                                >
                                    <Flex alignItems="flex-start" mb={3}>
                                        <Flex alignItems="center">
                                            {/* アイコンをカード内に表示 */}
                                            <Box color={color} mr={3}>
                                                {getCareerIcon(career.category)}
                                            </Box>
                                            <Heading size="sm">{career.title}</Heading>
                                        </Flex>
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
        </Box>
    );
}