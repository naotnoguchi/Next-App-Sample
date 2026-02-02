'use client'

import React, {createContext, ReactNode, useContext, useState} from "react";
import UserInfoEditParams from "@/types/params/UserInfoEditParams";

interface UserInfoEditParamsContextType {
    userInfoEditParams: UserInfoEditParams
    setUserInfoEditParams: (userInfoEditParams: UserInfoEditParams) => void
}

const UserInfoEditParamsContext = createContext<UserInfoEditParamsContextType | undefined>(undefined)

export const UserInfoEditParamsProvider: React.FC<{ children: ReactNode}> = ({ children }) => {
    const [userInfoEditParams, setUserInfoEditParams] = useState<UserInfoEditParams>({
        displayName: "",
        job: "",
        location: "",
        introduction: ""
    })

    return (
        <UserInfoEditParamsContext.Provider value={{ userInfoEditParams, setUserInfoEditParams }}>
            {children}
        </UserInfoEditParamsContext.Provider>
    )
}

export const useUserInfoEditParams = () => {
    const context = useContext(UserInfoEditParamsContext)
    if (!context) {
        throw new Error("userInfoEditParams must be used within a UserInfoEditParamsProvider")
    }
    return context
}