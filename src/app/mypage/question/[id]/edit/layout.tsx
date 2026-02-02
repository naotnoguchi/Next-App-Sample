"use client"

import React from "react";
import {QuestionNewParamsProvider} from "@/context/QuestionNewParamsContext";

export default function MypageQuestionIdEditLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <QuestionNewParamsProvider>
            {children}
        </QuestionNewParamsProvider>
    )
}