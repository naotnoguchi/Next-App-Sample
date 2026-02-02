import {Box, Center, Spinner} from "@chakra-ui/react";

export default function Loading() {
    return (
        <Center height="50vh">
            <Spinner size="xl" thickness='4px' color="teal"/>
        </Center>
    )
}