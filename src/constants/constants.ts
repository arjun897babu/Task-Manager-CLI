export enum BuiltInCMD {
    ADD = 'add',
    UPDATE = 'update',
    DELETE = 'delete',
    MARK = 'mark',
    LIST = 'list',
    LIST_ALL = '-a',
    HELP = 'help',
    EXIT='exit'

}

export enum Status {
    IN_PROGRESS = 'in-progress',
    DONE = 'done'
}

export type ParsedCommand = [command: string, args: string[] | []];

export type ITask = {
    task: string,
    id: string,
    status: Status,
    createdAt: string,
    updatedAt: string
}
export enum ErrorType {
    INFO = 'info',
    WARNING = 'warning',
    ERROR = 'error'
}

export const quoteRegex = /"([^"]*)"|"([^']*)"|(\s+)/g;
export const nonWhitespaceRegex = /^(\S+)/