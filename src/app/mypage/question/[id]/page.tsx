"use client"

import React, {useEffect, useState} from "react";
import Question from "@/types/models/question";
import {auth} from "@/lib/firebase";
import {Center, Spinner, useToast} from "@chakra-ui/react";
import {getQuestionByQuestionId} from "@/actions";
import QuestionComponent from "@/app/question/question";

export default function MypageQuestionIdPage({ params }: { params: { id: number } }) {
    const [loading, setLoading] = useState(true)
    const [question, setQuestion] = useState<Question>()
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
                const response = await getQuestionByQuestionId(params.id, token)
                setQuestion(response)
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

    if (loading || !question) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <QuestionComponent question={question} />
    )
}