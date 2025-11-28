import { logger } from "../_default";
import { BuiltInCMD, ErrorType, type ParsedCommand } from "../constants/constants";
import BaseError from "../error/error";

export default class Helper {

    private helpText = `
            Usage: task <command> [options]

            commands used in Task Manager CLI:

            add     <task>                  Add a new task
            update  <taskId>                Edit an existing task
            delete  <taskId>                Delete an existing task
            mark    <taskId> <status>       Mark a task as in-progress or done

            list -a                         List all tasks
            list <taskId>                   Show a specific task
            list <progression>              List tasks filtered by progression (in-progress, done)

        `.trim()

    CLIUsage() {
        logger.log(this.helpText);
        process.exit(1)
    }

    isCMDExists(cmd: string = '') {
        const isExists = Object.values(BuiltInCMD).includes(cmd as BuiltInCMD);
        if (!isExists) {
            logger.warning(`unknown option : ${cmd}`);
            this.CLIUsage()
        }
    }

    parseCommand(cmd: string): ParsedCommand {

        if (!cmd.trim()) {
            this.CLIUsage()
        }

        const args = [];
        let current = "";
        let inSingleQuote = false;
        let inDoubleQuote = false;

        for (let i = 0; i < cmd.length; i++) {
            const ch = cmd[i];

            //  Inside single quotes
            if (inSingleQuote) {
                if (ch === "'") inSingleQuote = false;
                else current += ch;
                continue;
            }

            // Inside double quotes 
            if (inDoubleQuote) {
                if (ch === '"') inDoubleQuote = false;
                else if (ch === "\\") {
                    if (i + 1 < cmd.length) {
                        const next = cmd[++i];
                        current += next;
                    }
                } else {
                    current += ch;
                }
                continue;
            }

            // Outside quotes
            if (ch === "'") inSingleQuote = true;
            else if (ch === '"') inDoubleQuote = true;
            else if (ch === "\\") {
                if (i + 1 < cmd.length) {
                    const next = cmd[++i];
                    current += next;
                }
            }
            else if (ch === " " || ch === "\t") {
                if (current !== "") {
                    args.push(current);
                    current = "";
                }
            }
            else {
                current += ch;
            }
        }

        if (inSingleQuote || inDoubleQuote) {
            //invalid user input  
            throw new BaseError("Un-closed quote in command.", ErrorType.ERROR);
        }

        if (current !== "") {
            args.push(current);
        }

        const [command = '', ...restArgs] = args;

        return [command, restArgs]
    }

    handleError(err: unknown) {
        if (err instanceof BaseError) {
            switch (err.errorType) {
                case ErrorType.INFO:
                    logger.info(err.message);
                    break;
                case ErrorType.WARNING:
                    logger.warning(err.message);
                    break;
                case ErrorType.ERROR:
                    logger.error(err.message);
                    break;
            }
            return;
        }
        logger.error('Unexpected system error: Restarting the CLI');
    }


}