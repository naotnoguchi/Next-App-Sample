'use server'

import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";
import Question from "@/types/models/question";
import Answer from "@/types/models/answer";
import QuestionNewParams from "@/types/params/QuestionNewParams";
import {QuestionStatus} from "@/types/enums/QuestionStatus";
import QuestionSearchResult from "@/types/models/question-search-result";

export async function searchQuestions(param: string) : Promise<QuestionSearchResult> {
    return callSpringApiWithToken<QuestionSearchResult>({
        path: `/questions?${param ? param : ""}`,
        method: "GET"
    })
}

export async function getQuestionByQuestionId(questionId: number, idToken: string | undefined) {
    return callSpringApiWithToken<Question>({
        path: `/questions/${questionId}`,
        method: "GET",
        ...(idToken ? { token: idToken } : {})
    })
}

export async function postQuestion(params: QuestionNewParams, idToken: string) {
    return callSpringApiWithToken<Question>({
        path: "/questions",
        method: "POST",
        token: idToken,
        body: {
            title: params.title,
            description: params.description,
            imageUrls: params.imageUrls,
            categoryId: params.categoryId,
            subCategoryId: params.subCategoryId,
            hashtags: params.hashtags
        }
    })
}

export async function updateQuestion(questionId: number, params: QuestionNewParams, idToken: string) {
    return callSpringApiWithToken<Question>({
        path: `/questions/${questionId}`,
        method: "PATCH",
        token: idToken,
        body: {
            title: params.title,
            description: params.description,
            imageUrls: params.imageUrls,
            categoryId: params.categoryId,
            subCategoryId: params.subCategoryId,
            hashtags: params.hashtags
        }
    })
}

export async function postBookmarkByQuestionId(questionId: number, idToken: string) {
    return callSpringApiWithToken({
        path: `/questions/${questionId}/bookmarks`,
        method: "POST",
        token: idToken
    })
}

export async function deleteBookmarkByQuestionId(questionId: number, idToken: string) {
    return callSpringApiWithToken({
        path: `/questions/${questionId}/bookmarks`,
        method: "DELETE",
        token: idToken
    })
}

export async function getAnswersByQuestionId(questionId: number, idToken: string | undefined) {
    return await callSpringApiWithToken<Answer[]>({
        path: `/questions/${questionId}/answers`,
        method: "GET",
        ...(idToken ? { token: idToken } : {})
    })
}

export async function postAnswerByQuestionId(questionId: number, comment: string, imageUrls: string[], idToken: string) {
    return callSpringApiWithToken<Answer>({
        path: `/questions/${questionId}/answers`,
        method: "POST",
        token: idToken,
        body: {
            description: comment,
            imageUrls: imageUrls
        }
    })
}

export async function patchStatusByQuestionId(questionId: number, status: QuestionStatus, idToken: string) {
    return callSpringApiWithToken({
        path: `/questions/${questionId}/status`,
        method: "PATCH",
        token: idToken,
        body: {
            status: status
        }
    })
}

export async function patchVisibleByQuestionId(questionId: number, isVisible: boolean, idToken: string) {
    return callSpringApiWithToken({
        path: `/questions/${questionId}/visible`,
        method: "PATCH",
        token: idToken,
        body: {
            isVisible: isVisible
        }
    })
}

export async function isQuestionBookmark(questionId: number, idToken: string) {
    return callSpringApiWithToken<boolean>({
        path: `/questions/${questionId}/bookmark-status`,
        method: "GET",
        token: idToken
    })
}