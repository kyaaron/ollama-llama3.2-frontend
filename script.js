const promptInput = document.getElementById("prompt-textbox");
const submitBtn = document.getElementById("submit-button");
const output = document.getElementById("response-paragraph");

submitBtn.addEventListener("click", function () {
  const prompt = promptInput.value;
  output.textContent = "Thinking...";

  // Send the prompt to Ollama
  fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "llama3.2",
      prompt: prompt,
      stream: false,
    }),
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      output.textContent = data.response;
    })
    .catch(function (error) {
      output.textContent = "Error: " + error.message;
    });
});