(function () {
  const currentScript = document.currentScript;
  // NOTE: Production me URL change karna mat bhulna
  const API_URL = "https://botify-ai-nine.vercel.app/api/chat"; 
  const OWNER_ID = currentScript ? currentScript.getAttribute("data-owner-id") : null;

  if (!OWNER_ID) {
    console.error("BotifyAI: owner-id not provided in script tag.");
    return;
  }

  // --- 1. INJECT STYLES (CSS) ---
  const style = document.createElement("style");
  style.innerHTML = `
    /* Font Import */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

    /* Animations */
    @keyframes slideIn {
      from { opacity: 0; transform: translateY(20px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-5px); }
      100% { transform: translateY(0px); }
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.7); }
      70% { box-shadow: 0 0 0 15px rgba(37, 99, 235, 0); }
      100% { box-shadow: 0 0 0 0 rgba(37, 99, 235, 0); }
    }

    /* Chat Button */
    .botify-launcher {
      position: fixed;
      bottom: 20px;
      right: 20px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 10px 25px rgba(37, 99, 235, 0.4);
      z-index: 99999;
      transition: all 0.3s ease;
      animation: float 3s ease-in-out infinite;
    }
    .botify-launcher:hover {
      transform: scale(1.1) rotate(5deg);
      box-shadow: 0 15px 35px rgba(37, 99, 235, 0.5);
    }
    .botify-launcher svg {
      width: 30px;
      height: 30px;
      fill: white;
    }

    /* Chat Box Container */
    .botify-container {
      position: fixed;
      bottom: 100px;
      right: 20px;
      width: 380px;
      height: 600px;
      max-height: 80vh;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-radius: 20px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.15);
      display: none; /* Toggled by JS */
      flex-direction: column;
      overflow: hidden;
      z-index: 99999;
      font-family: 'Inter', sans-serif;
      border: 1px solid rgba(0,0,0,0.05);
      animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Header */
    .botify-header {
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      padding: 20px;
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .botify-header h3 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
    }
    .botify-header p {
      margin: 0;
      font-size: 12px;
      opacity: 0.8;
    }

    /* Messages Area */
    .botify-messages {
      flex: 1;
      padding: 20px;
      overflow-y: auto;
      background-color: #f8fafc;
      display: flex;
      flex-direction: column;
      gap: 12px;
      scrollbar-width: thin;
      scrollbar-color: #cbd5e1 transparent;
    }
    .botify-messages::-webkit-scrollbar {
      width: 6px;
    }
    .botify-messages::-webkit-scrollbar-thumb {
      background-color: #cbd5e1;
      border-radius: 20px;
    }

    /* Message Bubbles */
    .msg-row {
      display: flex;
      width: 100%;
    }
    .msg-user {
      justify-content: flex-end;
    }
    .msg-bot {
      justify-content: flex-start;
    }
    .msg-bubble {
      max-width: 80%;
      padding: 12px 16px;
      border-radius: 16px;
      font-size: 14px;
      line-height: 1.5;
      box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    }
    .msg-user .msg-bubble {
      background: #2563eb;
      color: white;
      border-bottom-right-radius: 4px;
    }
    .msg-bot .msg-bubble {
      background: white;
      color: #1e293b;
      border: 1px solid #e2e8f0;
      border-bottom-left-radius: 4px;
    }

    /* Input Area */
    .botify-input-wrapper {
      padding: 15px;
      background: white;
      border-top: 1px solid #f1f5f9;
      display: flex;
      gap: 10px;
      align-items: center;
    }
    .botify-input {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #f1f5f9;
      border-radius: 25px;
      outline: none;
      font-size: 14px;
      transition: border-color 0.2s;
    }
    .botify-input:focus {
      border-color: #2563eb;
    }
    .botify-send-btn {
      background: #2563eb;
      color: white;
      border: none;
      width: 45px;
      height: 45px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, background 0.2s;
    }
    .botify-send-btn:hover {
      background: #1d4ed8;
      transform: scale(1.05);
    }
    .botify-send-btn svg {
      width: 20px;
      height: 20px;
      fill: none;
      stroke: white;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* Responsive */
    @media (max-width: 480px) {
      .botify-container {
        width: 100% !important;
        height: 100% !important;
        max-height: 100% !important;
        bottom: 0 !important;
        right: 0 !important;
        border-radius: 0 !important;
      }
      .botify-launcher {
        bottom: 15px;
        right: 15px;
      }
    }
  `;
  document.head.appendChild(style);

  // --- 2. CREATE CHAT BUTTON ---
  const button = document.createElement("div");
  button.className = "botify-launcher";
  // Chat Icon SVG
  button.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
    </svg>
  `;
  document.body.appendChild(button);

  // --- 3. CREATE CHAT BOX ---
  const chatBox = document.createElement("div");
  chatBox.className = "botify-container";

  // Header (Design Addition - No logic change)
  const header = document.createElement("div");
  header.className = "botify-header";
  header.innerHTML = `
    <div>
      <h3>AI Assistant</h3>
      <p>Ask me anything</p>
    </div>
    <div style="cursor:pointer; opacity:0.7;" id="botify-close">✕</div>
  `;
  chatBox.appendChild(header);

  // Messages Container
  const messages = document.createElement("div");
  messages.className = "botify-messages";
  
  // Welcome Message (Optional - Purely visual)
  const welcomeMsg = document.createElement("div");
  welcomeMsg.className = "msg-row msg-bot";
  welcomeMsg.innerHTML = `<div class="msg-bubble">Hello! 👋 How can I help you today?</div>`;
  messages.appendChild(welcomeMsg);

  // Input Container
  const inputWrapper = document.createElement("div");
  inputWrapper.className = "botify-input-wrapper";

  const input = document.createElement("input");
  input.className = "botify-input";
  input.placeholder = "Type your message...";
  
  // Add Enter key support (Small UX Fix)
  input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      sendBtn.click();
    }
  });

  const sendBtn = document.createElement("button");
  sendBtn.className = "botify-send-btn";
  // Send Icon SVG
  sendBtn.innerHTML = `
    <svg viewBox="0 0 24 24">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  `;

  inputWrapper.appendChild(input);
  inputWrapper.appendChild(sendBtn);

  chatBox.appendChild(messages);
  chatBox.appendChild(inputWrapper);

  document.body.appendChild(chatBox);

  // --- 4. LOGIC (UNCHANGED) ---

  // Toggle Open/Close
  const toggleChat = () => {
    if (chatBox.style.display === "none" || chatBox.style.display === "") {
      chatBox.style.display = "flex";
      // Change button icon to 'X' (Visual only)
      button.innerHTML = `<span style="font-size:30px; line-height:0;">×</span>`;
    } else {
      chatBox.style.display = "none";
      // Change button icon back to Chat
      button.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
        </svg>
      `;
    }
  };

  button.addEventListener("click", toggleChat);
  header.querySelector("#botify-close").addEventListener("click", toggleChat);

  // Send Message Logic
  sendBtn.addEventListener("click", async function () {
    const text = input.value.trim();
    if (!text) return;

    // User Message UI
    const userMsgRow = document.createElement("div");
    userMsgRow.className = "msg-row msg-user";
    const userBubble = document.createElement("div");
    userBubble.className = "msg-bubble";
    userBubble.innerText = text;
    userMsgRow.appendChild(userBubble);
    messages.appendChild(userMsgRow);

    input.value = "";
    messages.scrollTop = messages.scrollHeight;

    // Loading State (Visual Only)
    const loadingRow = document.createElement("div");
    loadingRow.className = "msg-row msg-bot";
    loadingRow.innerHTML = `<div class="msg-bubble" style="color:#666; font-style:italic;">Typing...</div>`;
    messages.appendChild(loadingRow);
    messages.scrollTop = messages.scrollHeight;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ownerId: OWNER_ID,
          message: text,
        }),
      });

      const data = await res.json();
      
      // Remove loading
      messages.removeChild(loadingRow);

      // Bot Message UI
      const botMsgRow = document.createElement("div");
      botMsgRow.className = "msg-row msg-bot";
      const botBubble = document.createElement("div");
      botBubble.className = "msg-bubble";
      botBubble.innerText = data.data || "No response";
      botMsgRow.appendChild(botBubble);
      messages.appendChild(botMsgRow);

    } catch (error) {
      // Remove loading
      messages.removeChild(loadingRow);
      console.error("Chat Error:", error);
    }

    messages.scrollTop = messages.scrollHeight;
  });

})();