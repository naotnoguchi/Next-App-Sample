'use client'

import {
    Box,
    Button,
    Center,
    FormControl,
    FormLabel,
    Heading,
    Select, Spinner,
    Text,
    Textarea,
    useToast,
    VStack
} from "@chakra-ui/react";
import React, {useEffect, useState} from "react";
import {Input} from "@chakra-ui/input";
import {withPageAuthRequired} from "@auth0/nextjs-auth0/client";
import {useCareerParamsContext} from "@/context/CareerParamsContext";
import {CareerCategory, getCareerCategoryDisplayName} from "@/types/enums/CareerCategory";
import NextLink from "next/link";
import {getCareer} from "@/actions";
import {useRouter} from "next/navigation";
import PageHeader from "@/app/components/page-header";

export default function Page({ params }: { params: { id: number } }) {

    const [initialLoading, setInitialLoading] = useState<boolean>(false)
    const { careerParamsContext, setCareerParamsContext } = useCareerParamsContext()
    const categoryList = Object.values(CareerCategory)

    const router = useRouter()
    const toast = useToast()

    const fetch = async () => {
        setInitialLoading(true)
        try {
            const response = await getCareer(params.id)
            setCareerParamsContext({
                id: params.id,
                category: response.category,
                title: response.title,
                subTitle: response.subTitle,
                roleName: response.roleName,
                comment: response.comment,
                termFrom: response.termFrom.substring(0, 7),
                termTo: response.termTo ? response.termTo.substring(0, 7) : ""
            })
        } catch (e: any) {
            toast({
                title: "エラーが発生しました。",
                description: e.message,
                status: 'error',
                isClosable: true
            })
        } finally {
            setInitialLoading(false)
        }
    }

    const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        setCareerParamsContext({
            ...careerParamsContext,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        router.push(`/mypage/career/${params.id}/edit/confirm`)
    }

    useEffect(() => {
        if (!careerParamsContext.id) fetch().then(r => setInitialLoading(false))
    }, []);

    if (initialLoading) return (
        <Center height="30vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="経歴の編集" backToPath="/mypage/career" />
            <Box m={3}>
                <Text>編集する項目を入力してください。</Text>
                <Box as='form' onSubmit={handleSubmit}>
                    <FormControl my={5} isRequired>
                        <FormLabel>分類</FormLabel>
                        <Select name="category" value={careerParamsContext.category} bgColor="white" onChange={handleInputChange} >
                            <option value="" disabled>
                                選択して下さい
                            </option>
                            {categoryList.map((category) => (
                                <option key={category} value={category}>
                                    {getCareerCategoryDisplayName(category)}
                                </option>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl my={5} isRequired>
                        <FormLabel>名称（所属組織など）</FormLabel>
                        <Input type="text" name="title" value={careerParamsContext.title} bgColor="white" onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>所属（部署など）</FormLabel>
                        <Input type="text" name="subTitle" value={careerParamsContext.subTitle} bgColor="white" onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>役職</FormLabel>
                        <Input type="text" name="roleName" value={careerParamsContext.roleName} bgColor="white" onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>詳細</FormLabel>
                        <Textarea name="comment" value={careerParamsContext.comment} bgColor="white" onChange={handleInputChange} />
                    </FormControl >
                    <FormControl my={5} isRequired>
                        <FormLabel>開始年月</FormLabel>
                        <Input type="month" name="termFrom" value={careerParamsContext.termFrom} bgColor="white" onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>終了年月</FormLabel>
                        <Input type="month" name="termTo" value={careerParamsContext.termTo} bgColor="white" onChange={handleInputChange} />
                    </FormControl>
                    <VStack spacing={3}>
                        <Button as={NextLink} href="/mypage/career" borderRadius="full" w="full" boxShadow="md" colorScheme="gray">
                            キャンセル
                        </Button>
                        <Button type='submit' borderRadius="full" w="full" boxShadow="md" colorScheme="teal" >
                            確認
                        </Button>
                    </VStack>
                </Box>
            </Box>
        </Box>
    )
}