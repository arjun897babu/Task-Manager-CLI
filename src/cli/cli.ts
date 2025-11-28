import { stdin, stdout } from "node:process";
import { createInterface, Interface } from "node:readline";
import { logger } from "../_default";

export default class CLI {
    private rl: Interface;

    constructor() {
        this.rl = createInterface({
            input: stdin,
            output: stdout,
            prompt: "task $ ",
        });
    }


    start() {
        logger.success(`
                    ████████╗ █████╗ ███████╗██╗  ██╗
                    ╚══██╔══╝██╔══██╗██╔════╝██║ ██╔╝
                       ██║   ███████║███████╗█████╔╝ 
                       ██║   ██╔══██║╚════██║██╔═██╗ 
                       ██║   ██║  ██║███████║██║  ██╗
                       ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝

                    ███╗   ███╗ █████╗ ███╗   ██╗ █████╗  ██████╗ ███████╗██████╗ 
                    ████╗ ████║██╔══██╗████╗  ██║██╔══██╗██╔════╝ ██╔════╝██╔══██╗
                    ██╔████╔██║███████║██╔██╗ ██║███████║██║  ███╗█████╗  ██████╔╝
                    ██║╚██╔╝██║██╔══██║██║╚██╗██║██╔══██║██║   ██║██╔══╝  ██╔══██╗
                    ██║ ╚═╝ ██║██║  ██║██║ ╚████║██║  ██║╚██████╔╝███████╗██║  ██║
                    ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝
                    `)
        logger.highlight(`Welcome to TASK MANAGER CLI`);
        logger.info(`\nA simple command-line tool to manage your daily tasks.\n`);
        this.prompt()
    }

    prompt() {
        this.rl.prompt();
    }

    onLine(handler: (line: string) => void) {
        this.rl.on('line', handler);
    }

    onClose(handler: () => void) {
        this.rl.on('close', handler);
    }

    close() {
        this.rl.close();
        process.exit(1)
    }
}
