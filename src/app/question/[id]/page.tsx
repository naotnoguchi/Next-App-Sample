import React from "react";
import {getQuestionByQuestionId} from "@/actions";
import {notFound} from "next/navigation";
import QuestionComponent from "@/app/question/question";

export default async function QuestionPage({ params }: { params: { id: number } }) {
    const question = await getQuestionByQuestionId(params.id, undefined).catch(() => notFound())
    return (
        <QuestionComponent question={question} />
    )
}