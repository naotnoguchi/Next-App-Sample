'use server'

import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";

export async function postUserSkills(skillId: number, comment: string, idToken: string) {
    return callSpringApiWithToken({
        path: "/user-skills",
        method: "POST",
        token: idToken,
        body: {
            skillId: skillId,
            comment: comment
        }
    })
}

export async function patchUserSkills(userSkillId: number, comment: string, idToken: string) {
    return await callSpringApiWithToken({
        path: `/user-skills/${userSkillId}`,
        method: "PATCH",
        token: idToken,
        body: {
            comment: comment
        }
    })
}

export async function deleteUserSkills(userSkillId: number, idToken: string) {
    return await callSpringApiWithToken({
        path: `/user-skills/${userSkillId}`,
        method: "DELETE",
        token: idToken
    })
}