import {CareerCategory} from "@/types/enums/CareerCategory";

export default interface Career {
    id: number
    category: CareerCategory | ""
    title: string
    subTitle: string
    roleName: string
    comment: string
    termFrom: string
    termTo: string
}