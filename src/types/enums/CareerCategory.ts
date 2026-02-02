export enum CareerCategory {
    WORKPLACE = "WORKPLACE",
    SCHOOL = "SCHOOL",
    SELF_EMPLOYED = "SELF_EMPLOYED"
}

const CareerCategoryDisplayNames: Record<CareerCategory, string> = {
    [CareerCategory.WORKPLACE]: "職場",
    [CareerCategory.SCHOOL]: "学校",
    [CareerCategory.SELF_EMPLOYED]: "個人事業"
}

export function getCareerCategoryDisplayName(category: CareerCategory | ""): string {
    if (category === "") {
        return ""
    } else {
        return CareerCategoryDisplayNames[category]
    }
}