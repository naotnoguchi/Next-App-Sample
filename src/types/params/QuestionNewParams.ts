export default interface QuestionNewParams {
    categoryId: number
    categoryName: string | undefined
    subCategoryId: number
    subCategoryName: string | undefined
    title: string
    description: string
    imageUrls: string[]
    hashtags: string[]
}