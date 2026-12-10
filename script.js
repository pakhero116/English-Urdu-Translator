
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const translateBtn = document.getElementById("translateBtn");
const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const swapBtn = document.getElementById("swapBtn");

const status = document.getElementById("status");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");

// Use your n8n TEST webhook URL for now
const WEBHOOK_URL = "https://abworkflow11.app.n8n.cloud/webhook/english-urdu-translator";

let sourceLanguage = "English";
let targetLanguage = "Urdu";

// Translate text using n8n and OpenRouter
translateBtn.addEventListener("click", async function () {

    const text = inputText.value.trim();

    if (text === "") {
        status.textContent = "Please enter some text first!";
        return;
    }

    translateBtn.disabled = true;
    status.textContent = "Translating...";
    outputText.value = "";

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: "POST",
           headers: {
    "Content-Type": "application/x-www-form-urlencoded"
},
body: new URLSearchParams({
    text: text,
    sourceLanguage: sourceLanguage,
    targetLanguage: targetLanguage
})
        });

        if (!response.ok) {
            throw new Error("Translation request failed");
        }

        const data = await response.json();

        outputText.value = data.translation;
        status.textContent = "Translation completed!";

    } catch (error) {
        status.textContent =
            "Translation failed. Please check your connection.";
        console.error(error);

    } finally {
        translateBtn.disabled = false;
    }
});

// Clear text
clearBtn.addEventListener("click", function () {
    inputText.value = "";
    outputText.value = "";
    status.textContent = "";
});

// Copy translation
copyBtn.addEventListener("click", async function () {
    if (!outputText.value.trim()) {
        status.textContent = "Nothing to copy!";
        return;
    }

    try {
        await navigator.clipboard.writeText(outputText.value);
        status.textContent = "Translation copied!";
    } catch (error) {
        status.textContent = "Unable to copy text.";
    }
});

// Swap languages
swapBtn.addEventListener("click", function () {
    const oldInput = inputText.value;

    inputText.value = outputText.value;
    outputText.value = oldInput;

    [sourceLanguage, targetLanguage] =
        [targetLanguage, sourceLanguage];

    sourceLang.textContent = sourceLanguage;
    targetLang.textContent = targetLanguage;

    status.textContent = "";
});
