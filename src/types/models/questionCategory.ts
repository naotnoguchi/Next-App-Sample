import QuestionSubCategory from "@/types/models/questionSubCategory";

export default interface QuestionCategory {
    id: number
    categoryName: string
    sortNumber: number
    subCategories: QuestionSubCategory[]
}