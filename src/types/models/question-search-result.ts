import Question from "@/types/models/question";

export default interface QuestionSearchResult {
    content: Question[]
    totalPages: number
    totalElements: number
    currentPage: number
    pageSize: number
}