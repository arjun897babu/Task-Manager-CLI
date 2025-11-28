#!/usr/bin/env node
import { helper, logger } from "./_default";
import CLI from "./cli/cli";
import { BuiltInCMD, ErrorType } from "./constants/constants";
import BaseError from "./error/error";
import Task from "./task/task";

const task = new Task();
const cli = new CLI();

cli.onLine((command) => {
    try {
        const [cmd, arg] = helper.parseCommand(command);

        switch (cmd) {
            case BuiltInCMD.ADD:
                if (!arg.length) throw new BaseError(`[add] Usage: add <task>`, ErrorType.WARNING)
                if (arg.length > 1) throw new BaseError(`Invalid usage: add <task>`, ErrorType.INFO)

                const { id } = task.add(arg[0]);
                logger.success(`Task ${id} saved`);

                break;

            case BuiltInCMD.UPDATE:
            case BuiltInCMD.LIST:
                if (!arg.length) throw new BaseError(` [list] Usage: list -a  OR  list <taskId> `, ErrorType.WARNING)
                if (arg.length > 1) throw new BaseError(` [list] Usage: list -a  OR  list <taskId> `, ErrorType.WARNING)

                if (arg[0] === BuiltInCMD.LIST_ALL) {
                    const tasks = task.list();
                    logger.highlight(tasks);
                } else {
                    const singleTask = task.listSingle(arg[0]);
                    logger.highlight(singleTask);
                }
                
                break;
            case BuiltInCMD.MARK:
            case BuiltInCMD.HELP:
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