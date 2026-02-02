'use client'

import {Box, Button, FormControl, FormLabel, Heading, Select, Text, Textarea, VStack} from "@chakra-ui/react";
import React from "react";
import NextLink from "next/link";
import {useCareerParamsContext} from "@/context/CareerParamsContext";
import {CareerCategory, getCareerCategoryDisplayName} from "@/types/enums/CareerCategory";
import {Input} from "@chakra-ui/input";
import {useRouter} from "next/navigation";
import PageHeader from "@/app/components/page-header";

export default function Page() {

    const { careerParamsContext, setCareerParamsContext } = useCareerParamsContext()
    const categoryList = Object.values(CareerCategory)
    const router = useRouter()

    const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement> | React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        setCareerParamsContext({
            ...careerParamsContext,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        router.push('/mypage/career/new/confirm')
    }

    return (
        <Box>
            <PageHeader title="経歴を登録" backToPath="/mypage/career" />
            <Box m={3}>
                <Text my={3}>登録する経歴情報を入力してください。</Text>
                <Box as='form' onSubmit={handleSubmit}>
                    <FormControl my={5} isRequired>
                        <FormLabel>分類</FormLabel>
                        <Select name="category" value={careerParamsContext.category} bgColor='white' onChange={handleInputChange} >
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
                        <Input type="text" name="title" value={careerParamsContext.title} bgColor='white' onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>所属（部署など）</FormLabel>
                        <Input type="text" name="subTitle" value={careerParamsContext.subTitle} bgColor='white' onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>役職</FormLabel>
                        <Input type="text" name="roleName" value={careerParamsContext.roleName} bgColor='white' onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>詳細</FormLabel>
                        <Textarea name="comment" value={careerParamsContext.comment} bgColor='white' onChange={handleInputChange} />
                    </FormControl >
                    <FormControl my={5} isRequired>
                        <FormLabel>開始年月</FormLabel>
                        <Input type="month" name="termFrom" value={careerParamsContext.termFrom} bgColor='white' onChange={handleInputChange} />
                    </FormControl>
                    <FormControl my={5}>
                        <FormLabel>終了年月</FormLabel>
                        <Input type="month" name="termTo" value={careerParamsContext.termTo} bgColor='white' onChange={handleInputChange} />
                    </FormControl>
                    <VStack spacing={3}>
                        <Button as={NextLink} href={'/mypage/career'} borderRadius="full" w="full" boxShadow="md">キャンセル</Button>
                        <Button type='submit' borderRadius="full" w="full" colorScheme="teal" boxShadow="md">確認</Button>
                    </VStack>
                </Box>
            </Box>
        </Box>
    )
}