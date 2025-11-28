import chalk from 'chalk';
import { ITask } from '../constants/constants';

export default class Logger {

    private format(args: any) {
        return args.map(String).join(' ');
    }

    log(...args: any) {
        console.log(chalk.whiteBright(this.format(args)));
    }

    warning(...args: any) {
        console.log(chalk.yellow(this.format(args)));
    }

    highlight(...args: any) {
        console.log(chalk.bgCyanBright(this.format(args)));
    }

    info(...args: any) {
        console.log(chalk.greenBright(this.format(args)));
    }
    error(...args: any) {
        console.log(chalk.redBright(this.format(args)));
    }
    success(...args: any) {
        console.log(chalk.blueBright(this.format(args)));
    }

    logTasks(tasks: ITask[]) {

        tasks.forEach((t, i) => {
            console.log(
                chalk.white(`${i + 1}. `) +
                chalk.cyan(`[${t.id}] `) +
                chalk.greenBright(t.task) +
                chalk.redBright(` (${t.status})`)
            );
        });

    }



}
