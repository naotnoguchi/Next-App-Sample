"use client"

import {
    Box,
    Button,
    Center, CloseButton,
    Flex,
    FormControl,
    FormLabel, HStack, IconButton, Image,
    Select, Spacer,
    Spinner,
    Tag,
    Textarea,
    useToast, VStack
} from "@chakra-ui/react";
import PageHeader from "@/app/components/page-header";
import React, {useEffect, useState} from "react";
import {auth} from "@/lib/firebase";
import {getQuestionByQuestionId, getQuestionCategories} from "@/actions";
import {useQuestionNewParams} from "@/context/QuestionNewParamsContext";
import QuestionCategory from "@/types/models/questionCategory";
import {useRouter} from "next/navigation";
import {Input} from "@chakra-ui/input";
import {FaTimes} from "react-icons/fa";
import {ImageUploadInput} from "@/utils/image-upload-input";
import NextLink from "next/link";

export default function MypageQuestionIdEditPage({ params }: { params: { id: number } }) {
    const [loading, setLoading] = useState(true)
    const {questionNewParams, setQuestionNewParams} = useQuestionNewParams()
    const [hashtag, setHashtag] = useState<string>("")
    const [categories, setCategories] = useState<QuestionCategory[]>()
    const router = useRouter()
    const toast = useToast()

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement> | React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target
        setQuestionNewParams({
            ...questionNewParams,
            [name]: name === 'categoryId' || name === 'subCategoryId'
                ? Number(value)
                : value
        })
    }

    const handleAddHashtag = () => {
        setQuestionNewParams({
            ...questionNewParams,
            hashtags: [...questionNewParams.hashtags, hashtag]
        })
        setHashtag("")
    }

    const handleRemoveHashtag = (hashtagToRemove: String) => {
        setQuestionNewParams({
            ...questionNewParams,
            hashtags: questionNewParams.hashtags.filter((hashtag) => hashtag !== hashtagToRemove)
        })
        setHashtag("")
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        // カテゴリ名は確認画面で必要なので変換してセット.
        setQuestionNewParams({
            ...questionNewParams,
            categoryName: categories?.find(category => category.id === questionNewParams.categoryId)?.categoryName,
            subCategoryName: categories?.find(cat => cat.id === questionNewParams.categoryId)?.subCategories.find(subCat => subCat.id === questionNewParams.subCategoryId)?.subCategoryName
        })
        router.push(`/mypage/question/${params.id}/edit/confirm`)
    }

    useEffect(() => {
        const fetch = async () => {
            setLoading(true)
            try {
                const token = await auth.currentUser?.getIdToken()
                if (!token) {
                    toast({
                        title: "ログインが必要です",
                        status: "error",
                        isClosable: true
                    })
                    return
                }
                const response = await getQuestionByQuestionId(params.id, token)
                setQuestionNewParams({
                    categoryId: response.category.id,
                    categoryName: undefined,
                    subCategoryId: response.subCategory.id,
                    subCategoryName: undefined,
                    title: response.title,
                    description: response.description,
                    imageUrls: response.imageUrls,
                    hashtags: response.hashtags.map(h => h.hashtagName.toString())
                })
            } catch (e: any) {
                toast({
                    title: "エラーが発生しました",
                    description: e.message,
                    status: "error",
                    isClosable: true
                })
            } finally {
                setLoading(false)
            }
        }
        if (questionNewParams.title.length === 0) fetch()
    }, []);

    useEffect(() => {
        const fetch = async () => {
            setLoading(true)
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
            } finally {
                setLoading(false)
            }
        }
        fetch()
    }, []);

    if (loading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="相談内容を編集" backToPath="/mypage/question" />
            <Box as='form' m={3} onSubmit={handleSubmit}>
                <FormControl isRequired my={3}>
                    <FormLabel>カテゴリ</FormLabel>
                    <Select name="categoryId" value={questionNewParams.categoryId} placeholder='選択して下さい。' bgColor='white' onChange={handleInputChange} >
                        {categories?.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.categoryName}
                            </option>
                        ))}
                    </Select>
                </FormControl>
                <FormControl isRequired my={3}>
                    <FormLabel>サブカテゴリ</FormLabel>
                    <Select name="subCategoryId" value={questionNewParams.subCategoryId} placeholder='選択して下さい。' bgColor='white' onChange={handleInputChange} >
                        {categories?.find(cat => cat.id === questionNewParams.categoryId)?.subCategories.map((subCategory) => (
                            <option key={subCategory.id} value={subCategory.id}>
                                {subCategory.subCategoryName}
                            </option>
                        ))}
                    </Select>
                </FormControl>
                <FormControl isRequired my={3}>
                    <FormLabel>タイトル</FormLabel>
                    <Input type="text" name="title" value={questionNewParams.title} bgColor='white' onChange={handleInputChange} />
                </FormControl>
                <FormControl isRequired my={3}>
                    <FormLabel>本文</FormLabel>
                    <Textarea name="description" value={questionNewParams.description} rows={5} bgColor='white' onChange={handleInputChange} />
                </FormControl>
                <FormControl my={3}>
                    <FormLabel>タグ</FormLabel>
                    <Flex align='center'>
                        <Input type="text" name="hashtag" value={hashtag} mr={3} bgColor='white' onChange={(e) => setHashtag(e.target.value)} />
                        <Button borderRadius="full" colorScheme="teal" boxShadow="md" onClick={handleAddHashtag}>追加</Button>
                    </Flex>
                    <Flex>
                        <Flex wrap="wrap">
                            {questionNewParams.hashtags.map(hashtag => (
                                <Flex key={hashtag}  mt={3} ml={3} alignItems="center">
                                    <Tag>{hashtag}</Tag>
                                    <IconButton icon={<FaTimes />} variant="gohst" aria-label="cancel" size="sm" onClick={() => handleRemoveHashtag(hashtag)}/>
                                </Flex>
                            ))}
                        </Flex>
                    </Flex>
                </FormControl>
                <FormControl>
                    <FormLabel>画像を添付</FormLabel>
                    <ImageUploadInput
                        onImageUpload={(url) =>
                            setQuestionNewParams({
                                ...questionNewParams,
                                imageUrls: [...questionNewParams.imageUrls, url]
                            })
                        }
                    />
                </FormControl>
                <HStack mt={3} spacing={3} wrap="wrap">
                    {questionNewParams.imageUrls.map((url, i) => (
                        <Box key={i} position="relative" boxSize="80px">
                            <Image
                                src={url}
                                boxSize="80px"
                                objectFit="cover"
                                borderRadius="md"
                            />
                            <CloseButton
                                size="sm"
                                position="absolute"
                                top="-8px"
                                right="-8px"
                                color="white"
                                bg="rgba(0,0,0,0.6)"
                                borderRadius="full"
                                onClick={() => {
                                    const newUrls = questionNewParams.imageUrls.filter((_, index) => index !== i);
                                    setQuestionNewParams({ ...questionNewParams, imageUrls: newUrls });
                                }}
                            />
                        </Box>
                    ))}
                </HStack>
                <Spacer h={10}/>
                <VStack spacing={3}>
                    <Button as={NextLink} href="/mypage/question" borderRadius="full" w="full" boxShadow="md" >キャンセル</Button>
                    <Button type="submit" borderRadius="full" w="full" colorScheme="teal" boxShadow="md">確認</Button>
                </VStack>
            </Box>
        </Box>
    )
}