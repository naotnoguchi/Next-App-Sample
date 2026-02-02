'use server'

import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";
import Career from "@/types/models/career";

export async function deleteCareer(careerId: number, idToken: string) {
    return callSpringApiWithToken({
        path: `/careers/${careerId}`,
        method: "DELETE",
        token: idToken
    })
}

export async function postCareer(params: Career, idToken: string) {
    const termFromParam = params.termFrom ? `${params.termFrom}-01` : ''
    const termToParam = params.termTo ? `${params.termTo}-01` : ''
    return callSpringApiWithToken({
        path: "/careers",
        method: "POST",
        token: idToken,
        body: {
            category: params.category,
            title: params.title,
            subTitle: params.subTitle,
            roleName: params.roleName,
            comment: params.comment,
            termFrom: termFromParam,
            termTo: termToParam
        }
    })
}

export async function getCareer(careerId: number) {
    return callSpringApiWithToken<Career>({
        path: `/careers/${careerId}`,
        method: "GET"
    })
}

export async function patchCareer(params: Career, idToken: string) {
    const termFromParam = params.termFrom ? `${params.termFrom}-01` : ''
    const termToParam = params.termTo ? `${params.termTo}-01` : ''
    return callSpringApiWithToken({
        path: `/careers/${params.id}`,
        method: "PATCH",
        token: idToken,
        body: {
            category: params.category,
            title: params.title,
            subTitle: params.subTitle,
            roleName: params.roleName,
            comment: params.comment,
            termFrom: termFromParam,
            termTo: termToParam
        }
    })
}