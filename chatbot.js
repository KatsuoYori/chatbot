
(function () {
  const style = document.createElement("style");
  style.textContent = `
    .chat-container {
      position: fixed;
      bottom: 95px;
      right: 25px;
      width: 360px;
      height: 480px;
      background-color: #fff;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      z-index: 1000;
      display: none;
    }
    .chat-header {
      background-color: #f06f72;
      color: white;
      padding: 15px;
      text-align: center;
      font-size: 1.2em;
      font-weight: bold;
    }
    .chat-box {
      padding: 15px;
      height: 400px;
      overflow-y: auto;
      background: #fafafa;
    }
    .chat-input {
      display: flex;
      border-top: 1px solid #ccc;
    }
    .chat-input input {
      flex-grow: 1;
      padding: 12px;
      border: none;
      outline: none;
      font-size: 1em;
    }
    .chat-input button {
      background-color: #f06f72;
      color: white;
      border: none;
      padding: 0 20px;
      cursor: pointer;
      font-size: 1em;
    }
    .msg {
      margin: 10px 0;
      max-width: 80%;
      padding: 10px 15px;
      border-radius: 20px;
      line-height: 1.4em;
    }
    .user {
      background-color: #e0f7fa;
      align-self: flex-end;
      margin-left: auto;
      color: #007B8A;
    }
    .bot {
      background-color: #f0f0f0;
      align-self: flex-start;
      margin-right: auto;
      color: #444;
    }
    #chat-toggle {
      position: fixed;
      bottom: 25px;
      right: 25px;
      width: 60px;
      height: 60px;
      background-color: #f06f72;
      color: white;
      font-size: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
      z-index: 999;
    }
    .bot-typing {
      padding: 10px;
      font-style: italic;
      color: #999;
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement("div");
  container.innerHTML = `
    <div class="chat-container" id="chatbot">
      <div class="chat-header">Asistente Virtual STAGMI</div>
      <div id="chat" class="chat-box"></div>
      <div class="bot-typing" id="botTyping" style="display:none;">✍️ STAGMI está escribiendo...</div>
      <div class="chat-input">
        <input type="text" id="input" placeholder="Escribe tu pregunta..." />
        <button onclick="sendMessage()">Enviar</button>
      </div>
    </div>
    <div id="chat-toggle" onclick="toggleChat()">💬</div>
  `;
  document.body.appendChild(container);

  const chatBox = container.querySelector("#chat");
  const input = container.querySelector("#input");

  input?.addEventListener("keydown", function (e) {
    if (e.key === "Enter") sendMessage();
  });

  function addMessage(sender, text) {
    const msg = document.createElement("div");
    msg.classList.add("msg", sender);
    msg.innerText = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMessage("user", text);
    input.value = "";
    document.getElementById("botTyping").style.display = "block";

    try {
      const res = await fetch("https://aprendizteg.app.n8n.cloud/webhook/stagmi-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pregunta: text })
      });

      const data = await res.json();
      document.getElementById("botTyping").style.display = "none";
      addMessage("bot", data.respuesta || "Lo siento, no entendí eso.");
    } catch (err) {
      console.error(err);
      document.getElementById("botTyping").style.display = "none";
      addMessage("bot", "Error al contactar con el asistente.");
    }
  }

  function toggleChat() {
    const chat = document.getElementById("chatbot");
    chat.style.display = chat.style.display === "none" ? "flex" : "none";
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("chatbot").style.display = "none";
  });
})();
