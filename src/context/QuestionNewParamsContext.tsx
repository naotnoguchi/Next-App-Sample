'use client'

import React, {createContext, ReactNode, useContext, useState} from "react";
import QuestionNewParams from "@/types/params/QuestionNewParams";



interface QuestionNewParamsContextType {
    questionNewParams: QuestionNewParams
    setQuestionNewParams: (questionNewParams: QuestionNewParams) => void
}

const QuestionNewParamsContext = createContext<QuestionNewParamsContextType | undefined>(undefined)

export const QuestionNewParamsProvider: React.FC<{ children: ReactNode}> = ({ children }) => {
    const [questionNewParams, setQuestionNewParams] = useState<QuestionNewParams>({
        categoryId: 0,
        categoryName: "",
        subCategoryId: 0,
        subCategoryName: "",
        title: "",
        description: "",
        imageUrls: [],
        hashtags: []
    })

    return (
        <QuestionNewParamsContext.Provider value={{ questionNewParams, setQuestionNewParams }}>
            {children}
        </QuestionNewParamsContext.Provider>
    )
}

export const useQuestionNewParams = () => {
    const context = useContext(QuestionNewParamsContext)
    if (!context) {
        throw new Error("questionNewParams must be used within a QuestionNewParamsProvider")
    }
    return context
}