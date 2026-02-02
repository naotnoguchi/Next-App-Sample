'use client'

import {ReactNode} from "react";
import {CareerParamsProvider} from "@/context/CareerParamsContext";

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {

    return (
        <CareerParamsProvider>
            { children }
        </CareerParamsProvider>
    )
}