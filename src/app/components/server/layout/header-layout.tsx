import {Box, Container} from "@chakra-ui/react";
import CommonHeader from "@/app/components/common-header";

export default function HeaderLayout() {
    return (
        <Box bgColor="white" borderBottom="1px" borderColor="lightgray">
            <Container maxW="1280px">
                <CommonHeader />
            </Container>
        </Box>
    )
}