import User from "@/types/models/user";
import QuestionCategory from "@/types/models/questionCategory";
import QuestionSubCategory from "@/types/models/questionSubCategory";
import Hashtag from "@/types/models/hashtag";
import {QuestionStatus} from "@/types/enums/QuestionStatus";

export default interface Question {
    id: number
    title: string
    description: string
    imageUrls: string[]
    createdDate: string
    lastModifiedDate: string
    user: User
    category: QuestionCategory
    subCategory: QuestionSubCategory
    hashtags: Hashtag[]
    status: QuestionStatus
    isVisible: boolean
    answerCount: number
    bookmarkCount: number
    bookmarked: boolean
}