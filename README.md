# My_First_Ai_AGENT_GENIE
Genie – My First AI Agent built with JavaScript and LLM API integration. An AI-powered assistant that understands user prompts and executes tasks using custom tools.
# Genie – My First AI Agent 🤖

My first step into AI Agent Development.

Genie is a terminal-based AI agent built using JavaScript and the Groq LLM API. It understands natural language instructions, responds intelligently, and uses custom tools to perform tasks directly on the local system.

Unlike a basic chatbot that only generates text, Genie can interact with the terminal through implemented tools, execute commands, and perform practical operations based on user instructions.

## 🚀 Features

- **AI-Powered Conversations:** Understands and responds to natural language prompts.
- **Tool Calling:** Uses AI-generated tool calls to perform real actions.
- **Terminal Command Execution:** Executes commands through a custom `run_command` tool.
- **File & Folder Operations:** Creates files and directories and reads existing files.
- **System Inspection:** Retrieves useful operating system and development environment information.
- **Multi-Step Tasks:** Performs multiple tool operations based on a single instruction.
- **Error Handling:** Processes tool results and responds to command execution errors.
- **Groq API Integration:** Uses a large language model for intelligent reasoning and tool selection.

## 🛠️ Tech Stack

- JavaScript
- Node.js
- Groq API
- LLM Tool Calling
- Terminal / Command Line
- npm

## 📂 Project Structure

```text
Genie/
├── agent.js       # Main agent loop and tool orchestration
├── llm.js         # LLM API integration
├── tools.js       # Custom tools and command execution
├── package.json   # Project dependencies and scripts
├── .env           # API credentials (not committed)
└── README.md      # Project documentation
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd Genie
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure your API key

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Get your API key from [Groq Console](https://console.groq.com/).

### 5. Run Genie

```bash
node agent.js
```

## 💻 Example Prompts

```text
What operating system am I using?
```

```text
Create a folder named GenieDemo on my desktop.
```

```text
Create a text file containing my AI agent project details.
```

```text
Check whether Node.js is installed on my system.
```

```text
List the files in my current project directory.
```

## 🎯 Project Objective

The goal of this project was to understand how AI agents work beyond simple chatbot interactions.

Through Genie, I explored:

- Connecting an LLM to a JavaScript application.
- Understanding AI tool calling.
- Executing tools based on model-generated instructions.
- Managing conversations and tool responses.
- Building an agent capable of interacting with the local system.

## 🔒 Security Note

Genie can execute terminal commands through its implemented tools. Command execution may affect your local files and system.

Use it carefully and never expose your API key publicly.

## 🔮 Future Improvements

- Persistent conversation memory
- More system and development tools
- Better command execution safety
- Interactive multi-turn sessions
- Improved task planning and execution

## 👨‍💻 Developer

**Harshil Shah**

Computer Engineering Graduate | JavaScript Developer | AI Agent Development Enthusiast

This project represents my first hands-on implementation of an AI agent using JavaScript and LLM tool calling.

---
⭐ If you find this project interesting, feel free to explore it and share your feedback.
