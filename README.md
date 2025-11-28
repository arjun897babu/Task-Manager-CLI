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

### Production Mode

Build and run the compiled application:
```bash
npm start
```

### Available Commands

Once the CLI is running, use the following commands:

#### Add a Task
```
add <task description>
```
Example:
```
$ add Buy groceries
Task abc123 saved
```

#### List All Tasks
```
list -a
```
Displays all your tasks with their IDs, status, and creation dates.

#### List a Specific Task
```
list <taskId>
```
Example:
```
$ list abc123
```
Shows details of a specific task.

#### Update a Task
```
update <taskId> <new description>
```
Modifies the description of an existing task.

#### Mark Task Status
```
mark <taskId> <status>
```
Change task status to either `done` or `in-progress`.

#### Delete a Task
```
delete <taskId>
```
Removes a task from your list.

#### Help
```
help
```
Displays usage information for all commands.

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