import readline from "readline";
import { llmClient, MODEL } from "./llm.js";
import { runTool, TOOLS } from "./tools.js";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

async function runAgent(messages) {

    while (true) {

        const response = await llmClient.chat.completions.create({
            messages: messages,
            model: MODEL,
            tools: TOOLS,
        });

        const assistantMessage = response.choices[0].message;

        // Add assistant message to conversation history
        messages.push(assistantMessage);

        if (assistantMessage.tool_calls?.length > 0) {

            for (const toolCall of assistantMessage.tool_calls) {

                const toolName = toolCall.function.name;

                console.log("Tool Call: ", toolName);

                const toolArgs = JSON.parse(toolCall.function.arguments);

                const toolCallId = toolCall.id;

                const toolResponse = await runTool(toolName, toolArgs);

                messages.push({
                    role: "tool",
                    tool_call_id: toolCallId,
                    name: toolName,
                    content: JSON.stringify(toolResponse),
                });

            }

        } else {

            console.log("Assistant: ", assistantMessage.content);
            break;

        }
    }

}

async function main() {

    const messages = [
        {
            role: "system",
            content: `You are a helpful computer assistant, Genie.
            You can answer questions and help with tasks to perform actions on the computer.`,
        },
    ];

    rl.question("Ask Anything: ", async (userInput) => {

        messages.push({ role: "user", content: userInput });

        await runAgent(messages);

        rl.close();

    });
}

main();
