const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

function sendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;

  addMessage(message, "user");
  userInput.value = "";

  setTimeout(() => {
    botReply(message);
  }, 600);
}

function addMessage(text, sender) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(userMessage) {
  let reply = "I'm still learning 🤖";

  if (userMessage.toLowerCase().includes("hello")) {
    reply = "Hello! How can I help you?";
  } else if (userMessage.toLowerCase().includes("name")) {
    reply = "I'm your AI chatbot!";
  } else if (userMessage.toLowerCase().includes("how are you")) {
    reply = "I'm fyn!what about you";
  }
  else if (userMessage.toLowerCase().includes("bye")){
    reply = "Goodbye! Have a nice day";
  }

  addMessage(reply, "bot");
}
