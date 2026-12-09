const promptTextbox = document.querySelector("#prompt-textbox");
const submitButton = document.querySelector("#submit-button");
const responseParagraph = document.querySelector("#response-paragraph");

submitButton.addEventListener("click", () => {
    const promptTextboxValue = promptTextbox.value;

    console.log("Hello!");
    console.log(promptTextboxValue);

    responseParagraph.innerText = promptTextboxValue;
})