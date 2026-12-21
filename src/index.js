function displayContent(response) {
  console.log("Content generated");

  new Typewriter("#content", {
    strings: response.data.answer,
    autoStart: true,
    delay: 50,
    cursor: "",
  });
}

function generateContent(event) {
  event.preventDefault();

  let instructionsInput = document.querySelector("#user-instructions");
  let apiKey = `a16ob917f988d0b7fd435d6b9d4a73ft`;
  let prompt = `Generate a creative content about ${instructionsInput.value}`;
  let context = `You are a creative ai content generator expert who writes short, motivational and inspirational poems. Generate a four-line poem in basic HTML and follow the user's instructions.Sign the poem with <br> <strong>SheCodes AI</strong> </br>at the end of the poem not at the begining.`;

  let apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let contentElement = document.querySelector("#content");

  contentElement.classList.remove("hidden");

  contentElement.innerHTML = `<div class="loading">⌛Generating content about ${instructionsInput.value}</div>`;

  console.log("Generating content");
  console.log("Prompt:", prompt);
  console.log("Context:", context);

  axios.get(apiURL).then(displayContent);
}

let contentFormElement = document.querySelector("#content-generator-form");
contentFormElement.addEventListener("submit", generateContent);
