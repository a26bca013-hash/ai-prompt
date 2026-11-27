
// Get HTML Elements
const role = document.getElementById("role");
const task = document.getElementById("task");
const context = document.getElementById("context");
const constraints = document.getElementById("constraints");
const format = document.getElementById("format");

const output = document.getElementById("output");

const generateBtn = document.getElementById("generateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const sampleBtn = document.getElementById("sampleBtn");

const message = document.getElementById("message");


// Generate Prompt Function
generateBtn.addEventListener("click", function () {

    // Get input values
    const roleValue = role.value.trim();
    const taskValue = task.value.trim();
    const contextValue = context.value.trim();
    const constraintsValue = constraints.value.trim();
    const formatValue = format.value;

    // Check required fields
    if (!roleValue || !taskValue) {
        message.textContent =
            "Please enter at least a Role and Task!";
        return;
    }

    // Build the prompt
    let prompt = `Act as ${roleValue}.\n\n`;

    prompt += `Task:\n${taskValue}\n\n`;

    if (contextValue !== "") {
        prompt += `Context:\n${contextValue}\n\n`;
    }

    if (constraintsValue !== "") {
        prompt += `Constraints:\n${constraintsValue}\n\n`;
    }

    if (formatValue !== "") {
        prompt += `Output Format:\n${formatValue}\n\n`;
    }

    prompt += "Please provide a clear, accurate, and helpful response.";

    // Display generated prompt
    output.value = prompt;

    message.textContent = "Your prompt has been generated successfully!";
});


// Copy Prompt Function
copyBtn.addEventListener("click", async function () {

    if (output.value.trim() === "") {
        message.textContent = "Generate a prompt before copying!";
        return;
    }

    try {
        await navigator.clipboard.writeText(output.value);
        message.textContent = "Prompt copied successfully!";
    } catch (error) {
        // Fallback for browsers without clipboard access
        output.select();
        const copied = document.execCommand("copy");

        message.textContent = copied
            ? "Prompt copied successfully!"
            : "Unable to copy. Please select and copy manually.";
    }
});


// Clear All Function
clearBtn.addEventListener("click", function () {

    role.value = "";
    task.value = "";
    context.value = "";
    constraints.value = "";
    format.value = "";

    output.value = "";
    message.textContent = "All fields have been cleared!";
});


// Sample Prompt Function
sampleBtn.addEventListener("click", function () {

    role.value = "an experienced computer science teacher";

    task.value =
        "Explain Artificial Intelligence and its applications.";

    context.value =
        "The explanation is for a first-year college student who is new to AI.";

    constraints.value =
        "Use simple English, provide real-world examples, and keep the explanation under 500 words.";

    format.value = "Bullet Points";

    message.textContent =
        "Sample details loaded! Click Generate Prompt.";
});
