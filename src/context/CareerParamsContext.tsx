'use client'

import Career from "@/types/models/career";
import React, {createContext, ReactNode, useContext, useState} from "react";

interface CareerParamsContextType {
    careerParamsContext: Career
    setCareerParamsContext: (careerParams: Career) => void
}

const CareerParamsContext = createContext<CareerParamsContextType | undefined>(undefined)

export const CareerParamsProvider: React.FC<{ children: ReactNode }> = ({ children}) => {
    const [careerParamsContext, setCareerParamsContext] = useState<Career>({
        id: 0,
        category: "",
        title: "",
        subTitle: "",
        roleName: "",
        comment: "",
        termFrom: "",
        termTo: ""
    })

    return (
        <CareerParamsContext.Provider value={{ careerParamsContext, setCareerParamsContext }}>
            { children }
        </CareerParamsContext.Provider>
    )
}

export const useCareerParamsContext = () => {
    const context = useContext(CareerParamsContext)
    if (!context) {
        throw new Error("careerParams must be used within a CareerParamsProvider")
    }
    return context
}