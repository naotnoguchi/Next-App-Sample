import Skill from "@/types/models/skill";

export default interface SkillSubCategory {
    id: number
    subCategoryName: string
    sortNumber: number
    skills: Skill[]
}