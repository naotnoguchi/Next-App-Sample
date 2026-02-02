import {Box, Container} from "@chakra-ui/react";
import Footer from "@/app/components/footer";

export default function FooterLayout() {
    return (
        <Box bgColor="white" borderTop="1px" borderColor="lightgray">
            <Container maxW="1280px">
                <Footer />
            </Container>
        </Box>
    )
}