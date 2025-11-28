#!/usr/bin/env node
import { helper, logger } from "./_default";
import CLI from "./cli/cli";
import { BuiltInCMD, ErrorType, Status } from "./constants/constants";
import BaseError from "./error/error";
import Task from "./task/task";

const task = new Task();
const cli = new CLI();

cli.onLine((command) => {
    try {
        const [cmd, arg] = helper.parseCommand(command);

        switch (cmd) {
            case BuiltInCMD.ADD: {

                if (
                    !arg.length
                    || arg.length > 1
                ) throw new BaseError(`[add] Usage: add <task>`, ErrorType.WARNING)

                const { id } = task.add(arg[0]);
                logger.success(`Task ${id} saved`);

                break;
            }

            case BuiltInCMD.UPDATE: {
                if (
                    arg.length
                    !== 2
                ) throw new BaseError(` [mark] Usage: mark <taskId> <task> `, ErrorType.WARNING);

                const [taskId = '', newTask = ''] = arg;

                task.update(taskId, newTask);

                logger.success(`Task ${taskId} updated successfully`);
                break;
            }


            case BuiltInCMD.LIST: {

                if (!arg.length || arg.length > 1) {
                    throw new BaseError(`[list] Usage: list -a  OR  list <taskId>`, ErrorType.WARNING);
                }

                const [value] = arg;

                if (value === BuiltInCMD.LIST_ALL) {
                    const tasks = task.list();

                    if (!tasks.length) {
                        logger.warning('Tasks not found');
                        break;
                    }
                    logger.logTasks(tasks);
                    break;
                }

                const singleTask = task.listSingle(value);

                if (!singleTask) {
                    logger.warning(`Task ${value} not found`);
                    break;
                }

                logger.logTasks([singleTask]);
                break;
            }

            case BuiltInCMD.MARK: {

                if (
                    arg.length
                    !== 2
                ) throw new BaseError(` [mark] Usage: mark <taskId> <in-progress or done> `, ErrorType.WARNING);

                const [taskId = '', status] = arg;

                if (!status || !Object.values(Status).includes(status as Status)) {
                    throw new BaseError(` [mark] Usage: mark <taskId> <in-progress or done> `, ErrorType.WARNING);
                }

                task.updateStatus(taskId, status as Status);

                logger.success(`Task ${taskId} updated successfully`);
                break;
            }

            case BuiltInCMD.DELETE: {

                if (
                    arg.length !== 1
                ) throw new BaseError(` [delete] Usage: delete <taskId> `, ErrorType.WARNING)

                const [taskId = ''] = arg

                task.delete(taskId);

                logger.success(`Task ${taskId} updated successfully`);
                break
            }

            case BuiltInCMD.HELP:
                helper.CLIUsage()
                break
            case BuiltInCMD.EXIT:
                logger.success(`Exiting Task Manager....`);
                cli.close();
                break;
            default:
                helper.CLIUsage()
        }



    } catch (error) {
        helper.handleError(error);
    } finally {
        cli.prompt()
    }
})

cli.start()