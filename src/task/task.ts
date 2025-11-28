import { randomUUID } from "node:crypto";
import { ErrorType, ITask, Status } from "../constants/constants";
import FileManager from "../file/file-manager";
import BaseError from "../error/error";

const fileManager = new FileManager();

export default class Task {

    add(task: string = '') {
        const generatedTask = this.generateTask(task);
        fileManager.create(generatedTask);
        return {
            id: generatedTask.id
        }
    }

    list() {
        return fileManager.get()
    }

    listSingle(taskId: string = '') {
        return fileManager.getSingle(taskId)
    }

    update(taskId: string, newTask: string) {
        const existingTask = fileManager.getSingle(taskId)
        if (!existingTask) {
            throw new BaseError(`Task ${taskId} is not found`, ErrorType.WARNING)
        };

        const updatedTask = this.generateUpdatedTask({ ...existingTask, task: newTask });
        fileManager.update(updatedTask)

    }

    updateStatus(taskId: string, status: Status) {
        const existingTask = fileManager.getSingle(taskId)

        if (!existingTask) {
            throw new BaseError(`Task ${taskId} is not found`, ErrorType.WARNING)
        };

        const updatedTask = this.generateUpdatedTask({ ...existingTask, status });
        fileManager.update(updatedTask)
    }

    delete(taskId: string = '') {
        const existingTask = fileManager.getSingle(taskId)

        if (!existingTask) {
            throw new BaseError(`Task ${taskId} is not found`, ErrorType.WARNING)
        };

        fileManager.delete(taskId)
    }

    private generateTask(task: string = ''): ITask {
        const date = new Date().toISOString();

        return {
            id: this.generateId(),
            status: Status.IN_PROGRESS,
            task,
            createdAt: date,
            updatedAt: date
        }
    }

    private generateUpdatedTask(data: ITask): ITask {

        return {
            ...data,
            updatedAt: new Date().toISOString()
        }
    }

    private generateId() {
        return randomUUID();
    }
}