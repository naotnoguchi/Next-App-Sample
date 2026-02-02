import Question from "@/types/models/question";

export default interface Bookmark {
    id: number
    createdDate: string
    lastModifiedDate: string
    question: Question
}