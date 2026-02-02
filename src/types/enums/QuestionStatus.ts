export enum QuestionStatus {
    ALL = 'ALL',
    NEW = 'NEW',
    ANSWERED = 'ANSWERED',
    SOLVED = 'SOLVED'
}

const QuestionStatusDisplayName: Record<QuestionStatus, string> = {
    [QuestionStatus.ALL]: '全て',
    [QuestionStatus.NEW]: '未解決',
    [QuestionStatus.ANSWERED]: '未解決',
    [QuestionStatus.SOLVED]: '解決済み'
}

export function getQuestionStatusDisplayName(status: QuestionStatus): string {
    return QuestionStatusDisplayName[status]
}