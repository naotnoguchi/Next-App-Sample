'use server'

import {callSpringApiWithToken} from "@/utils/call-spring-api-with-token";
import User from "@/types/models/user";
import UserInfoEditParams from "@/types/params/UserInfoEditParams";
import UserRegisterParams from "@/types/params/UserRegisterParams";
import Career from "@/types/models/career";
import UserSkill from "@/types/models/userSkills";
import Question from "@/types/models/question";
import Bookmark from "@/types/models/bookmark";
import Message from "@/types/models/message";
import MessagePreview from "@/types/models/message-preview";

export async function postUser(email: string, userRegisterParams: UserRegisterParams, idToken: string) {
    return callSpringApiWithToken<User>({
        path: "/users",
        method: "POST",
        token: idToken,
        body: {
            email: email,
            username: userRegisterParams.username,
            displayName: userRegisterParams.displayName,
            job: userRegisterParams.job,
            location: userRegisterParams.location,
            introduction: userRegisterParams.introduction,
        }
    })
}

export async function getMe(idToken: string) {
    return callSpringApiWithToken<User>({
        path: "/users/me",
        method: "GET",
        token: idToken
    })
}

export async function patchMe(userInfoEditParams: UserInfoEditParams, idToken: string) {
    return callSpringApiWithToken<User>({
        path: "/users/me",
        method: "PATCH",
        token: idToken,
        body: {
            displayName: userInfoEditParams.displayName,
            job: userInfoEditParams.job,
            location: userInfoEditParams.location,
            introduction: userInfoEditParams.introduction
        }
    })
}

export async function deleteMe(idToken: string) {
    return callSpringApiWithToken<string>({
        path: "/users/me",
        method: "DELETE",
        token: idToken
    })
}

export async function getUsers() {
    return callSpringApiWithToken<User[]>({
        path: "/users",
        method: "GET"
    })
}

export async function getUserByUsername(username: string) {
    return callSpringApiWithToken<User>({
        path: `/users/${username}`,
        method: "GET"
    })
}

export async function checkUsernameStatus(username: String) {
    type usernameStatus = {
        isAvailable: boolean
    }
    const response = await callSpringApiWithToken<usernameStatus>({
        path: `/username/${username}/status`,
        method: "GET"
    })
    return response.isAvailable
}

export async function getCareersByUsername(username: string) {
    return callSpringApiWithToken<Career[]>({
        path: `/users/${username}/careers`,
        method: "GET"
    })
}

export async function getUserSkillsByUsername(username: string) {
    return callSpringApiWithToken<UserSkill[]>({
        path: `/users/${username}/user-skills`,
        method: "GET"
    })
}

export async function getMyQuestions(idToken: string) {
    return callSpringApiWithToken<Question[]>({
        path: "/users/me/questions",
        method: "GET",
        token: idToken
    })
}

export async function getMyCareers(idToken: string) {
    return callSpringApiWithToken<Career[]>({
        path: "/users/me/careers",
        method: "GET",
        token: idToken
    })
}

export async function getMySkills(idToken: string) {
    return callSpringApiWithToken<UserSkill[]>({
        path: "/users/me/user-skills",
        method: "GET",
        token: idToken
    })
}

export async function getMyBookmarks(idToken: string) {
    return callSpringApiWithToken<Bookmark[]>({
        path: "/users/me/bookmarks",
        method: "GET",
        token: idToken
    })
}

export async function updateProfileImage(profileImageUrl: string, idToken: string) {
    return await callSpringApiWithToken({
        path: "/users/me/profile-image",
        method: "PATCH",
        token: idToken,
        body: {
            profileImageUrl: profileImageUrl
        }
    })
}

export async function getMyFollowees(idToken: string) {
    return await callSpringApiWithToken<User[]>({
        path: `/users/me/followees`,
        method: "GET",
        token: idToken
    })
}

export async function getMyFollowers(idToken: string) {
    return await callSpringApiWithToken<User[]>({
        path: `/users/me/followers`,
        method: "GET",
        token: idToken
    })
}

export async function getFolloweesByUsername(username: string) {
    return await callSpringApiWithToken<User[]>({
        path: `/users/${username}/followees`,
        method: "GET"
    })
}

export async function getFollowersByUsername(username: string) {
    return await callSpringApiWithToken<User[]>({
        path: `/users/${username}/followers`,
        method: "GET"
    })
}

export async function followUser(username: string, idToken: string) {
    return await callSpringApiWithToken({
        path: `/users/${username}/follows`,
        method: "POST",
        token: idToken
    })
}

export async function unfollowUser(username: string, idToken: string) {
    return await callSpringApiWithToken({
        path: `/users/${username}/follows`,
        method: "DELETE",
        token: idToken
    })
}

export async function checkFollowStatus(username: string, idToken: string) {
    return await callSpringApiWithToken<boolean>({
        path: `/users/${username}/follows/status`,
        method: "GET",
        token: idToken
    })
}

export async function sendMessage(username: string, content: string, idToken: string) {
    return await callSpringApiWithToken({
        path: `/users/${username}/messages`,
        method: "POST",
        token: idToken,
        body: {
            content: content
        }
    })
}

export async function getConversation(username: string, idToken: string) {
    return await callSpringApiWithToken<Message[]>({
        path: `/users/${username}/messages`,
        method: "GET",
        token: idToken
    })
}

export async function getMyConversations(idToken: string) {
    return await callSpringApiWithToken<MessagePreview[]>({
        path: "/users/me/messages",
        method: "GET",
        token: idToken
    })
}