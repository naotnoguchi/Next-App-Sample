'use client'

import React, {createContext, ReactNode, useContext, useState} from "react";
import UserRegisterParams from "@/types/params/UserRegisterParams";

interface UserRegisterParamsContextType {
    userRegisterParams: UserRegisterParams
    setUserRegisterParams: (userRegisterParams: UserRegisterParams) => void
}

const UserRegisterParamsContext = createContext<UserRegisterParamsContextType | undefined>(undefined)

export const UserRegisterParamsProvider: React.FC<{ children: ReactNode}> = ({ children }) => {
    const [userRegisterParams, setUserRegisterParams] = useState<UserRegisterParams>({
        username: "",
        displayName: "",
        job: "",
        location: "",
        introduction: ""
    })

    return (
        <UserRegisterParamsContext.Provider value={{ userRegisterParams, setUserRegisterParams }}>
            {children}
        </UserRegisterParamsContext.Provider>
    )
}

export const useUserRegisterParams = () => {
    const context = useContext(UserRegisterParamsContext)
    if (!context) {
        throw new Error("userRegisterParams must be used within a UserRegisterParamsProvider")
    }
    return context
}