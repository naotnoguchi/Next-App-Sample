'use server'

import SkillCategory from "@/types/models/skillCategory";
import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";

export async function getSkills() {
    return callSpringApiWithToken<SkillCategory[]>({
        path: "/skills",
        method: "GET"
    })
}