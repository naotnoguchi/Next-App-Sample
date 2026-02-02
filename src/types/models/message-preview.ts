export default interface MessagePreview {
    partnerId: number;
    partnerUsername: string;
    partnerDisplayName: string;
    partnerProfileImageUrl?: string;
    lastMessageContent: string;
    lastMessageTime: string;
}