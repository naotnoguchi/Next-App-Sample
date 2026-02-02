'use client'

import {Tab, TabList, Tabs} from "@chakra-ui/tabs";
import {Box, Text} from "@chakra-ui/react";
import React from "react";
import {usePathname, useRouter} from "next/navigation";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    const router = useRouter()
    const pathName = usePathname()
    const tabIndex = getTabIndex(pathName!.toString())

    const handleTabsChange = (index: number) => {
        const path = index === 0 ? '/search/question' : '/search/user';
        router.push(path);
    };

    return (
        <Box>
            <Tabs index={tabIndex} onChange={handleTabsChange} isFitted size="lg" colorScheme='teal' bgColor="white">
                <TabList>
                    <Tab >
                        <Text fontWeight="bold" >質問</Text>
                    </Tab>
                    <Tab >
                        <Text fontWeight="bold" >ユーザ</Text>
                    </Tab>
                </TabList>
            </Tabs>
            <Box>{children}</Box>
        </Box>
    )
}

// URLパスに基づいてタブのインデックスを返す関数.
function getTabIndex(path: string) {
    if (path.includes('question')) {
        return 0
    } else if (path.includes('user')) {
        return 1
    }
    return 0
}