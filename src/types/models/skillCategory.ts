import SkillSubCategory from "@/types/models/skillSubCategory";

export default interface SkillCategory {
    id: number
    categoryName: string
    sortNumber: number
    subCategories: SkillSubCategory[]
}