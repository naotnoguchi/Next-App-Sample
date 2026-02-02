export default interface User {
    id: number
    firebaseUid: string
    username: string
    email: string
    displayName: string
    job: string
    location: string
    introduction: string
    profileImageUrl: string
    isDeleted: boolean
    createdDate: string
    lastModifiedDate: string
    likeCount: number
    followCount: number
    followerCount: number
}