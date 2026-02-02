'use client'

import React, {useEffect, useState} from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    CardBody,
    Center,
    Flex,
    FormLabel,
    Heading, HStack, Image,
    List,
    ListItem,
    Modal,
    ModalBody,
    ModalCloseButton,
    ModalContent,
    ModalFooter,
    ModalHeader,
    ModalOverlay,
    Select, SimpleGrid, Spacer,
    Spinner,
    Tag,
    Text,
    useDisclosure,
    useToast
} from "@chakra-ui/react";
import {FaRegCalendarAlt, FaRegCommentDots, FaRegStar, FaUser} from "react-icons/fa";
import {useRouter, useSearchParams} from "next/navigation";
import NextLink from "next/link";
import {formatLocalDateTimeToYyyyMmDd} from "@/utils/formatter";
import {getQuestionCategories, searchQuestions} from "@/actions";
import {getQuestionStatusDisplayName, QuestionStatus} from "@/types/enums/QuestionStatus";
import QuestionCategory from "@/types/models/questionCategory";
import QuestionSearchResult from "@/types/models/question-search-result";
import {Pagination} from "@/app/search/pagination";

export default function Page() {
    const [initialLoading, setInitialLoading] = useState(true)
    const [questionSearchResult, setQuestionSearchResult] = useState<QuestionSearchResult>()
    const router = useRouter()

    const searchParams = useSearchParams()
    const [categoryId, setCategoryId] = useState<number | undefined>(searchParams && searchParams.get("categoryId") ? Number(searchParams.get("categoryId")) : undefined)
    const [subCategoryId, setSubCategoryId] = useState<number | undefined>(searchParams && searchParams.get("categoryId") && searchParams.get("subCategoryId") ? Number(searchParams.get("subCategoryId")) : undefined)
    const [status, setStatus] = useState<QuestionStatus | undefined>(searchParams ? searchParams.get("status") as QuestionStatus || undefined : QuestionStatus.ALL)
    const page = searchParams && searchParams.get("page") ? Number(searchParams.get("page")) : 1
    const size = 3

    const [sortKey, setSortKey] = useState<'new' | 'old' | 'answer' | 'bookmark'>('new');

    const toast = useToast()
    const { isOpen, onOpen, onClose } = useDisclosure()
    const [categories, setCategories] = useState<QuestionCategory[]>([])


    const callGetQuestions = async () => {
        try {
            const params = new URLSearchParams()
            if (searchParams) {
                const categoryId = searchParams.get('categoryId')
                const subCategoryId = searchParams.get('subCategoryId')
                const status = searchParams.get('status')
                if (categoryId) params.append("categoryId", categoryId.toString())
                if (subCategoryId) params.append("subCategoryId", subCategoryId.toString())
                if (status && status != QuestionStatus.ALL) params.append("status", status.toString())
                params.append("page", page.toString())
                params.append("size", size.toString())
            }
            const response = await searchQuestions(params.toString())
            setQuestionSearchResult(response)
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        }
    }

    const callGetQuestionCategories = async () => {
        try {
            const response = await getQuestionCategories()
            setCategories(response)
        } catch (e: any) {
            toast({
                title: "エラーが発生しました",
                description: e.message,
                status: 'error',
                isClosable: true
            })
        }
    }

    const sortedQuestions = questionSearchResult && questionSearchResult?.content && [...questionSearchResult?.content].sort((a, b) => {
        if (sortKey === 'new') {
            return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
        } else if (sortKey === 'bookmark') {
            return b.bookmarkCount - a.bookmarkCount;
        } else if (sortKey === 'answer') {
            return b.answerCount - a.answerCount;
        }
        return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
    })

    const clearSearchParams = () => {
        setCategoryId(0)
        setSubCategoryId(0)
        setStatus(QuestionStatus.ALL)
    }

    const applySearchCriteria = () => {
        const params = new URLSearchParams()
        if (categoryId) params.append("categoryId", categoryId.toString())
        if (subCategoryId) params.append("subCategoryId", subCategoryId.toString())
        if (status && status != QuestionStatus.ALL) params.append("status", status)
        router.push(`?${params.toString()}`)
        onClose()
    }

    useEffect(() => {
        setInitialLoading(true)
        Promise.all([callGetQuestions(), callGetQuestionCategories()])
            .finally(() => setInitialLoading(false))
    }, [searchParams])

    if (initialLoading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <Flex justify='space-between' align='center' w='auto' mt={3} mx={3}>
                <Button size='sm' colorScheme='teal' borderRadius='full' onClick={onOpen}>絞り込み</Button>
                <Select w='auto' minWidth='120px' ml='auto' bg='white' value={sortKey} onChange={(e) => setSortKey(e.target.value as 'new' | 'old' | 'answer' | 'bookmark')}>
                    <option value='new'>新着順</option>
                    <option value='answer'>コメントが多い順</option>
                    <option value='bookmark'>人気順</option>
                </Select>
            </Flex>
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>絞り込み条件設定</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <FormLabel>カテゴリ</FormLabel>
                        <Select value={categoryId} onChange={e => setCategoryId(e.target.value ? Number(e.target.value) : undefined)}>
                            <option value={0}>全て</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>{category.categoryName}</option>
                            ))}
                        </Select>
                        <FormLabel>サブカテゴリ</FormLabel>
                        <Select value={subCategoryId} isDisabled={!categoryId} onChange={e => setSubCategoryId(e.target.value ? Number(e.target.value) : undefined)}>
                            <option value={0}>全て</option>
                            {categories.find(cat => cat.id === categoryId)?.subCategories.map((subCategory) => (
                                <option key={subCategory.id} value={subCategory.id}>
                                    {subCategory.subCategoryName}
                                </option>
                            ))}
                        </Select>
                        <FormLabel>ステータス</FormLabel>
                        <Select value={status} onChange={e => {setStatus(e.target.value as QuestionStatus)}}>
                            {Object.values(QuestionStatus).map((status) => (
                                <option key={status} value={status}>{getQuestionStatusDisplayName(status)}</option>
                            ))}
                        </Select>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant='ghost' mr={3} onClick={clearSearchParams}>クリア</Button>
                        <Button colorScheme='teal' onClick={applySearchCriteria}>適用</Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
            <Flex mx={3} align='center'>
                {searchParams?.get('categoryId') && <Tag size="sm" colorScheme='teal' borderRadius='full' mr={1}>{categories.find(cat => cat.id.toString() === searchParams.get('categoryId'))?.categoryName}</Tag>}
                {searchParams?.get('subCategoryId') && <Tag size="sm" colorScheme='teal' borderRadius='full' mr={1}>{categories.find(cat => cat.id.toString() === searchParams.get('categoryId'))?.subCategories.find(cat => cat.id.toString() === searchParams.get('subCategoryId'))?.subCategoryName}</Tag>}
                {searchParams?.get('status') && searchParams?.get('status') != QuestionStatus.ALL && <Tag size="sm" colorScheme='teal' borderRadius='full' mr={1}>{getQuestionStatusDisplayName(searchParams?.get('status') as QuestionStatus)}</Tag>}
                {(searchParams?.get('categoryId') || searchParams?.get('subCategoryId') || searchParams?.get('status')) && <Text>：</Text>}
                {questionSearchResult && <Text>{questionSearchResult.totalElements}件中 {(questionSearchResult.content.length > questionSearchResult.totalElements) ? questionSearchResult.totalElements : questionSearchResult.content.length}件表示</Text>}
            </Flex>
            <Box m={3}>
                <List spacing={3}>
                    {Array.isArray(sortedQuestions) && sortedQuestions.map((question) => (
                        <ListItem key={question.id}>
                            <NextLink href={`/question/${question.id}`} passHref>
                                <Card>
                                    <CardBody p={3}>
                                        <Flex align="center">
                                            <Box>
                                                <Tag size="sm" colorScheme='teal' borderRadius='full' mr={1}>{question.category.categoryName}</Tag>
                                                <Tag size="sm" colorScheme='teal' borderRadius='full' mr={1}>{question.subCategory.subCategoryName}</Tag>
                                                <Tag size="sm" colorScheme='teal' borderRadius='full'>{getQuestionStatusDisplayName(question.status)}</Tag>
                                                <Heading size='sm' noOfLines={1}>{question.title}</Heading>
                                                <Text fontSize='sm' noOfLines={2}>{question.description}</Text>
                                                <Flex align="center">
                                                    <Avatar size="sm" mr={2} src={question.user.profileImageUrl || ""} />
                                                    <Text fontSize="xs" color="gray">
                                                        {question.user.isDeleted ? "退会済みユーザ" : question.user.displayName}
                                                    </Text>
                                                </Flex>
                                                {/*<Flex mt={1}>
                                                    <FaUser color='gray' />
                                                    <Text fontSize='xs' color="gray" ml={1}>{question.user.isDeleted ? "退会済みユーザ" : question.user.displayName}</Text>
                                                </Flex>*/}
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
                                            <Spacer />
                                            {question.imageUrls.length > 0 && <Image alt="image" ml={3} boxSize="100px" objectFit="cover" cursor="pointer" src={question.imageUrls?.[0]} /> }
                                        </Flex>
                                    </CardBody>
                                </Card>
                            </NextLink>
                        </ListItem>
                    ))}
                </List>
            </Box>
            {questionSearchResult &&
                <Pagination currentPage={questionSearchResult.currentPage} totalPages={questionSearchResult.totalPages} basePath={`/search/question?${searchParams}`} />
            }
        </Box>
    )
}