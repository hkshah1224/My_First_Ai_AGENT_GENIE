import { exec } from "child_process";
import os  from "os";
import { promisify } from "util";

const execAsync=promisify(exec);
export const TOOLS = [
    {
    type:"function",
    function:{
    name:"run_command",
    description:`Run a command on the computer.The OS is ${os.platform()}.`,
    parameters:{
        type:"object",
        properties:{
            command:{
                type:"string",
                description:`The command to run.Keep in mind that the OS is ${os.platform()}.`,
            }
        },
    }
    }
}
]
async function runCommand(command) {
    try {
        const { stdout, stderr } = await execAsync(command);
        return{
            status: "success",
            stdout: stdout,
            stderr: stderr,
        };
    } catch (error) {
        return{
            status: "error",
            error: error.message,
        };
    }
    
}
export async function runTool(toolName,toolArgs){
    switch (toolName){
        case "run_command":
        return await runCommand(toolArgs.command);
    default:
        throw new Error(`Tool ${toolName} not found.`);
    
}
}