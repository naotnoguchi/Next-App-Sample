import {Box, Button, Card, CardBody, Center, Container, Flex, Heading, Text, VStack} from "@chakra-ui/react";
import TrendQuestions from "@/app/components/server/trend-questions";
import NextLink from "next/link";
import {FaSearch} from "react-icons/fa";

export default function LandingPage() {
    console.log("LandingPage.")

    return (
        <Box>
            <Container
                height="calc(100vh - 52px)"
                maxW="100vw"
                bgImage="/images/lp-bg-1.jpg"
                bgSize="cover"
                bgPosition="center"
                bgRepeat="no-repeat"
            >
                <Center height="80%">
                    <VStack>
                        <Heading>Entre Seed</Heading>
                        <Text>副業・独立・起業を目指す人の</Text>
                        <Text>相談プラットフォーム</Text>
                        <Button as={NextLink} href='/signup' colorScheme="teal" borderRadius="full">いますぐ参加する</Button>
                        <NextLink href="/search" passHref>
                            <Center>
                                <Flex align='center'>
                                    <FaSearch />
                                    <Text>相談を見てみる</Text>
                                </Flex>
                            </Center>
                        </NextLink>
                    </VStack>
                </Center>
                <Box height='20%'></Box>
            </Container>
            <Container maxW="1300px">
                <Heading textAlign="center" my={4}>こんな相談があります！</Heading>
                <VStack my={10}>
                    <Button as={NextLink} href='/signup' colorScheme="teal" borderRadius="full">いますぐ参加する</Button>
                    <NextLink href="/search" passHref>
                        <Center>
                            <Flex align='center'>
                                <FaSearch />
                                <Text>相談を見てみる</Text>
                            </Flex>
                        </Center>
                    </NextLink>
                </VStack>
            </Container>
            <Container my={32} maxW="1120px">
                <Heading my={4} textAlign="center">こんなお悩みありませんか？</Heading>
                <Card height="1000px" bgColor="white">
                    <CardBody>
                        <Text>お悩みセクション</Text>
                    </CardBody>
                </Card>
            </Container>
            <Container py={32} maxW="1120px">
                <Heading my={4} textAlign="center">こんな機能があります！</Heading>
                <Card height="1000px" bgColor="white">
                    <CardBody>
                        <VStack>
                            <Heading size="md">質問を投稿する</Heading>
                            <Text>あなたの質問を投稿して、他の参加者にみてもらえます。</Text>
                            <Heading size="md">議論する</Heading>
                            <Text>質問に対して議論できます。</Text>
                            <Heading size="md">プロフィールを公開する</Heading>
                            <Text>自分のキャリアややりたいことをプロフィールに記載して公開できます。</Text>
                        </VStack>
                    </CardBody>
                </Card>
            </Container>
        </Box>
    )
}