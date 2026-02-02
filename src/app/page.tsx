"use client"

import LandingPage from "@/app/components/server/landing-page";
import LoginRootPage from "@/app/components/client/login-root-page";
import {useFirebaseUser} from "@/context/firebase-auth-context";
import {Center, Spinner} from "@chakra-ui/react";
import React from "react";

export default function Page() {
    const user = useFirebaseUser()

    if (user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    if (user === null) {
        return (
            <LandingPage />
        )
    }

    return (
        <LoginRootPage />
    )
}
