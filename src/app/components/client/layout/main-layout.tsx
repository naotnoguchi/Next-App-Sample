'use client'

import {Box, Center, Container, Grid, GridItem, Spinner} from "@chakra-ui/react";
import Sidebar from "@/app/components/sidebar";
import {usePathname} from "next/navigation";
import {useFirebaseUser} from "@/context/firebase-auth-context";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()
    const user = useFirebaseUser()

    if (user === undefined) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    const rootPath = "/"
    const excludePaths = ["/signup", "/login", "/verify-email"]
    const excludePathHead = ["/user-register"]

    if (pathname) {
        if ((!user && pathname === rootPath)) return (
            <>{children}</>
        )
        if (excludePaths.some((path) => pathname === path)
            || excludePathHead.some((head) => pathname.startsWith(head))
        ) return (
            <Container maxW="960px">{children}</Container>
        )

    }

    return (
        <Box bgColor="whitesmoke">
            <Container maxW="1300px" p={0}>
                <Grid
                    templateAreas={{
                        base: `"main"`,
                        md: `"sidebar main"`,
                    }}
                    templateColumns={{ base: "1fr", md: "280px 1fr" }}
                >
                    <GridItem area="sidebar" display={{ base: "none", md: "block" }}>
                        <Sidebar />
                    </GridItem>
                    <GridItem area="main" m={{
                        base: 0,
                        md: 3
                    }}>
                        {children}
                    </GridItem>
                </Grid>
            </Container>
        </Box>
    )
}