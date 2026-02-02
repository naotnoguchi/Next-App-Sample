'use client'

import {UserInfoEditParamsProvider} from "@/context/UserInfoEditParamsContext";
import React from "react";

export default function UserInfoEditLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    console.log('rendering: UserInfoEditLayout')

    return (
        <UserInfoEditParamsProvider>
            {children}
        </UserInfoEditParamsProvider>
    )
}