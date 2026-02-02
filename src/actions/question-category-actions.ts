'use server'

import QuestionCategory from "@/types/models/questionCategory";
import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";

export async function getQuestionCategories() {
    return callSpringApiWithToken<QuestionCategory[]>({
        path: "/question-categories",
        method: "GET"
    })
}