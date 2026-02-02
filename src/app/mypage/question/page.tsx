"use client"

import React, {useEffect, useState} from "react";
import Question from "@/types/models/question";
import {auth} from "@/lib/firebase";
import {Box, Card, CardBody, Center, Spinner, Text, useToast} from "@chakra-ui/react";
import {getMyQuestions} from "@/actions";
import PageHeader from "@/app/components/page-header";
import MyQuestions from "@/app/components/my-questions";

export default function MypageQuestionPage() {
    const [loading, setLoading] = useState(true)
    const [myQuestions, setMyQuestions] = useState<Question[]>()
    const toast = useToast()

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
                const response = await getMyQuestions(token)
                setMyQuestions(response)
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
        fetch()
    }, []);

    if (loading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box>
            <PageHeader title="相談を管理" backToPath="/mypage" />
            <Box m={3}>
                <MyQuestions />
            </Box>
        </Box>
    )
}