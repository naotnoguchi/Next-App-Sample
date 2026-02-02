import {
    Avatar,
    Box,
    Card,
    CardBody,
    Flex,
    Heading,
    HStack,
    IconButton,
    Image,
    Spacer,
    Tag,
    Text,
    VStack
} from "@chakra-ui/react";
import ImageGallery from "@/app/question/[id]/image-gallery";
import {formatLocalDateTimeToYyyyMmDd} from "@/utils/formatter";
import BookmarkButton from "@/app/question/[id]/bookmark-button";
import {FaRegBookmark, FaRegComment, FaRegCommentDots, FaRegShareSquare} from "react-icons/fa";
import NextLink from "next/link";
import AnswerSection from "@/app/question/[id]/answer-section";
import React from "react";
import Question from "@/types/models/question";
import {ShareButton} from "@/app/question/[id]/share-button";
import dayjs from "dayjs";

type Props = {
    question: Question
}

export default function QuestionComponent({ question }: Props) {
    console.log("rendering: QuestionComponent")
    return (
        <Box>
            <Box py={10} px={3} bgColor="white">
                <VStack spacing={5} position="relative" width="100%">
                    {/*<Image
                        src="https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_faq_1.png"
                        alt="アイコン"
                        boxSize="100px"  // 画像のサイズ
                    />*/}
                    <Heading fontSize="xl">{question?.title}</Heading>
                    <Text fontSize="sm" whiteSpace="pre-wrap" >{question?.description}</Text>
                    <ImageGallery imageUrls={question.imageUrls} />
                    <Text fontSize="xs" color="gray" width="full" textAlign="center">{formatLocalDateTimeToYyyyMmDd(question?.createdDate)}に投稿</Text>
                </VStack>
            </Box>
            <HStack m={3}>
                <BookmarkButton question={question} />
                <IconButton aria-label="comment" icon={<FaRegCommentDots />} size="lg" fontSize="24px" variant="solid" bg="white" borderRadius="full" />
                <Text>{question.answerCount}</Text>
                <Spacer />
                <ShareButton />
            </HStack>
            <VStack align="start" m={3}>
                <Box>
                    <Text fontWeight="bold" fontSize="sm" mb={1}>カテゴリ</Text>
                    <Tag size="md" colorScheme='teal' borderRadius='full' mr={3}>{question?.category.categoryName}</Tag>
                    <Tag size="md" colorScheme='teal' borderRadius='full' >{question?.subCategory.subCategoryName}</Tag>
                </Box>
                <Box>
                    <Text fontWeight="bold" fontSize="sm" mb={1}>タグ</Text>
                    {question?.hashtags.map(hashtag => (
                        <Tag key={hashtag.id} mr={3} mb={1} fontSize="xs">#{hashtag.hashtagName}</Tag>
                    ))}
                </Box>
            </VStack>
            <Card bgColor="white" m={3}>
                <NextLink href={`/user/${question?.user.username}`} passHref>
                    <CardBody>
                        <Heading mb={3} fontSize="sm">投稿したユーザ</Heading>
                        <Flex alignItems="flex-start">
                            <Avatar name={question.user.isDeleted ? "退会済みユーザ" : question.user.displayName} src={question.user.profileImageUrl || "https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_user_3.png"} size="md" mr={1} />
                            <Box>
                                <Text as='b' fontSize="sm">{question.user.isDeleted ? "退会済みユーザ" : question.user.displayName}</Text>
                            </Box>
                        </Flex>
                    </CardBody>
                </NextLink>
            </Card>
            <AnswerSection params={{questionId: question.id}} />
        </Box>
    )
}