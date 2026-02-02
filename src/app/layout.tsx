import "./globals.css";
import {Providers} from "@/app/providers";
import MobileFooter from "@/app/components/mobile-footer";
import React from "react";
import MainLayout from "@/app/components/client/layout/main-layout";
import HeaderLayout from "@/app/components/server/layout/header-layout";
import FooterLayout from "@/app/components/server/layout/footer-layout";
import {Metadata} from "next";
import Head from "next/head";

export const metadata: Metadata = {
  title: "Ignisia",
  description: "副業・独立・起業を目指す人の相談プラットフォーム"
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {

    console.log('rendering: RootLayout')

    return (
        <>
            <Head>
                <meta
                    name="viewport"
                    content="user-scalable=no"
                />
            </Head>
            <html lang="ja">
                <body style={{backgroundColor: "white"}}>
                    <Providers>
                        <HeaderLayout />
                        <MainLayout>{children}</MainLayout>
                        <FooterLayout />
                        <MobileFooter />
                    </Providers>
                </body>
            </html>
        </>
    )
}
