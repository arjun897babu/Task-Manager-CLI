import path from "path";
import { ErrorType, ITask, Status } from "../constants/constants";
import { existsSync, readFileSync, writeFileSync } from "fs";
import BaseError from "../error/error";

export default class FileManager {
    private filePath: string = path.join(process.cwd(), 'tasks.json');

    create(generatedTask: ITask) {
        const tasks = this.readFile();
        tasks.push(generatedTask)
        this.writeFile(tasks)
    }

    get() {
        return this.readFile()
    }
    getSingle(taskId: string) {
        const data = this.readFile()
        return data.find((task) => task.id == taskId);
    }

    update(task: ITask) {

        const tasks = this.readFile();

        const index = tasks.findIndex((tsk) => tsk.id == task.id);

        if (index === -1) throw new BaseError(`Task ${task.id} is not found`, ErrorType.WARNING);

        tasks[index] = {
            ...tasks[index],
            ...task
        }

        this.writeFile(tasks)
    }

    delete(taskId: string) {
        const tasks = this.readFile();
        const filteredTasks = tasks.filter((tsk) => tsk.id !== taskId);
        this.writeFile(filteredTasks)
    }

    private writeFile(task: ITask[]) {
        writeFileSync(this.filePath, JSON.stringify(task, null, 2), 'utf-8')
    }

    private readFile(): ITask[] {

        try {
            if (!existsSync(this.filePath)) {
                return []
            }
            const jsonData = readFileSync(this.filePath, 'utf-8');
            if (!jsonData.trim()) return []
            return JSON.parse(jsonData) as ITask[]
        } catch (error) {
            throw new BaseError(`corrupted JSON file.`, ErrorType.ERROR)
        }
    }
}