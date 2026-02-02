'use client'

import { ChakraProvider } from '@chakra-ui/react'
import React from "react";
import {UserProvider} from "@/context/firebase-auth-context";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ChakraProvider>
            <UserProvider>
                {children}
            </UserProvider>
        </ChakraProvider>
    )
}