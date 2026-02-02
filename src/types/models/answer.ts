import User from "@/types/models/user";

export default interface Answer {
    id: number
    description: string
    imageUrls: string[]
    createdDate: string
    user: User
    likeCount: number
    liked: boolean
}