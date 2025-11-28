import { ErrorType } from "../constants/constants";

export default class BaseError extends Error {
    errorType: ErrorType
    constructor(message: string, errorType: ErrorType) {
        super(message);
        this.errorType = errorType
    }
}