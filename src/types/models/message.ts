import User from "@/types/models/user";

export default interface Message {
    id: number
    sender: User
    receiver: User
    content: string
    createdDate: string
}