import {searchQuestions} from "@/actions";
import {Box, Card, Flex, Heading, SimpleGrid, Text} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";
import {FaRegCalendarAlt, FaRegCommentDots, FaRegStar, FaUser} from "react-icons/fa";
import {formatLocalDateTimeToYyyyMmDd} from "@/utils/formatter";

export default async function TrendQuestions() {
    const questionSearchResult = await searchQuestions('')
    const sortedQuestions = questionSearchResult.content.sort((a, b) => (b.answerCount - a.answerCount))

    return (
        <SimpleGrid mt={3} spacing={3} templateColumns="repeat(auto-fill, minmax(200px, 1fr))">
            {sortedQuestions.slice(0,6).map((question) => (
                <NextLink key={question.id} href={`/question/${question.id}`} passHref>
                    <Card height='350px'>
                        <Box height='50%' bgColor='gray' borderTopRadius="inherit"></Box>
                        <Box p={3} height='50%' display='flex' flexDirection='column' justifyContent='space-between'>
                            <Box>
                                <Heading size='sm' noOfLines={2}>{question.title}</Heading>
                                <Text fontSize='sm' noOfLines={3}>{question.description}</Text>
                            </Box>
                            <Box>
                                <Flex mt={1}>
                                    <FaUser color='gray' />
                                    <Text fontSize='xs' color="gray" ml={1}>{question.user.isDeleted ? "退会済みユーザ" : question.user.displayName}</Text>
                                </Flex>
                                <Flex mt={1}>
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
                        </Box>
                    </Card>
                </NextLink>
            ))}
        </SimpleGrid>
    )
}