'use client'

import React, {useEffect, useState} from "react";
import User from "@/types/models/user";
import {
    Avatar,
    Box,
    Card,
    CardBody,
    Center,
    Flex,
    Heading,
    List,
    ListItem,
    Spinner,
    Text,
    useToast
} from "@chakra-ui/react";
import NextLink from "next/link";
import {getUsers} from "@/actions";

export default function Page() {
    const [initialLoading, setInitialLoading] = useState(false)
    const [users, setUsers] = useState<User[]>([])
    const toast = useToast()

    const callGetUsers = async () => {
        try {
            const response = await getUsers()
            setUsers(response)
        } catch (e) {
            toast({
                title: "エラーが発生しました。",
                status: 'error',
                duration: 9000,
                isClosable: true
            })
        }
    }

    useEffect(() => {
        setInitialLoading(true)
        callGetUsers().then(() => setInitialLoading(false))
    }, []);

    if (initialLoading) return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )

    return (
        <Box m={3}>
            <List spacing={3}>
                {Array.isArray(users) && users.map((user) => (
                    <ListItem key={user.id}>
                        <NextLink href={`/user/${user.username}`} passHref>
                            <Card>
                                <CardBody p={3}>
                                    <Flex align="center">
                                        <Avatar name={user.displayName} src={user.profileImageUrl || "https://kotonohaworks.com/free-icons/wp-content/uploads/kkrn_icon_user_3.png"} size="lg" mr={1} />
                                        <Box>
                                            <Heading size='sm'>{user.displayName}</Heading>
                                            <Text fontSize='xs'>{user.job}</Text>
                                            <Text fontSize='xs'>{user.location}</Text>
                                            <Text fontSize='xs'>{user.introduction}</Text>
                                            <Text fontSize='xs'>もらったいいね数：{user.likeCount}</Text>
                                        </Box>
                                    </Flex>
                                </CardBody>
                            </Card>
                        </NextLink>
                    </ListItem>
                ))}
            </List>
        </Box>
    )
}