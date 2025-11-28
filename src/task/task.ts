import { randomUUID } from "node:crypto";
import { ErrorType, ITask, Status } from "../constants/constants";
import FileManager from "../file/file-manager";
import { helper, logger } from "../_default";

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

    listSingle(taskId: string='') {
        return fileManager.getSingle(taskId)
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