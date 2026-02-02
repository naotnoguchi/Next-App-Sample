'use server'

import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";

export async function postLikeByAnswerId(answerId: number, idToken: string) {
    return callSpringApiWithToken({
        path: `/answers/${answerId}/likes`,
        method: "POST",
        token: idToken
    })
}

export async function deleteLikeByQuestionId(answerId: number, idToken: string) {
    return callSpringApiWithToken({
        path: `/answers/${answerId}/likes`,
        method: "DELETE",
        token: idToken
    })
}