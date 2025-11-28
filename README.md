# Project URL: https://roadmap.sh/projects/task-tracker

# Task Manager CLI

A simple and efficient command-line tool to manage your daily tasks. Built with Node.js and TypeScript.

## Features

- **Add tasks** - Create new tasks to keep track of your work
- **List tasks** - View all tasks or check a specific task
- **Update tasks** - Modify existing tasks
- **Mark tasks** - Mark tasks as done or in-progress
- **Delete tasks** - Remove tasks you no longer need
- **Color-coded output** - Easy-to-read terminal output with color formatting

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone or download the project:
```bash
git clone <repository-url>
cd task-manager-cli
```

2. Install dependencies:
```bash
npm install
```

## Build

To compile TypeScript to JavaScript:
```bash
npm run build
```

This will generate compiled files in the `dist/` directory.

## Usage

### Development Mode

Run the application in development mode with ts-node:
```bash
npm run dev
```
 

#### Help
```
help
```
Displays usage information for all commands.

## Install Globally (make `task` available)

You can make the CLI available system-wide as the `task` command. Two common approaches are shown below.

- Using `npm link` (recommended for local development):

```powershell
npm run build    # ensure `dist/index.js` exists
npm link         # registers this package globally under the name in package.json
# now you can run `task` from any folder
task --help
```
 

Notes:
- If your `package.json` `bin` field points to the compiled `dist/index.js`, build first with `npm run build` before linking or installing globally.
- To remove the global link during development:

```powershell
npm unlink -g task-manager-cli
```

## Run the CLI via `task` (examples)

After linking or installing globally you can run commands with the `task` binary exactly like the interactive CLI.

```powershell
# Add a new task
task add "Buy groceries"

# List all tasks
task list -a

# List a specific task
task list <taskId>

# Update a task
task update <taskId> "New description"

# Mark a task as done
task mark <taskId> done

# Delete a task
task delete <taskId>
```

## Project Structure

```
task-manager-cli/
├── src/
│   ├── cli/                    # CLI interface logic
│   │   ├── cli.ts
│   │   └── cli-helper.ts
│   ├── constants/              # Application constants
│   │   └── constants.ts
│   ├── error/                  # Error handling
│   │   └── error.ts
│   ├── file/                   # File operations
│   │   └── file-manager.ts
│   ├── logger/                 # Logging utilities
│   │   └── logger.ts
│   ├── task/                   # Task management logic
│   │   └── task.ts
│   ├── _default.ts             # Default exports
│   └── index.ts                # Application entry point
├── dist/                       # Compiled JavaScript (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Technical Stack

- **Language**: TypeScript
- **Runtime**: Node.js
- **Key Dependencies**:
  - `chalk` - Terminal string styling for colored output
- **Development Dependencies**:
  - `typescript` - TypeScript compiler
  - `ts-node` - Execute TypeScript directly
  - `@types/node` - TypeScript definitions for Node.js

## Task Properties

Each task contains the following properties:

- `id` - Unique identifier for the task
- `task` - The task description
- `status` - Current status (`in-progress` or `done`)
- `createdAt` - Timestamp when the task was created
- `updatedAt` - Timestamp when the task was last modified

## Author

Arjun Babu

## License

ISC