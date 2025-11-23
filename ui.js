// UI Functions

let typingDiv = null;

/**
 * Add a message bubble to chat
 * @param {string} role - 'user' or 'bot'
 * @param {string} text - Message content
 */
function addMessage(role, text) {
  const chatBox = document.getElementById('chatBox');
  const div = document.createElement('div');
  div.classList.add('message');

  if (role === 'user') {
    div.classList.add('user');
  } else {
    div.classList.add('bot');
  }

  div.innerHTML = `<b>${role}:</b> ${text}`;
  chatBox.appendChild(div);
}

/**
 * Show typing indicator
 */
function showTyping() {
  // Avoid duplicates
  if (typingDiv) return;

  const chatBox = document.getElementById('chatBox');
  typingDiv = document.createElement('div');
  typingDiv.classList.add('message', 'typing-indicator');

  typingDiv.innerHTML = `
    <span><b>Bot is thinking</b></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;

  chatBox.appendChild(typingDiv);
  scrollToBottom();
}

/**
 * Hide typing indicator
 */
function hideTyping() {
  if (typingDiv && typingDiv.parentNode) {
    typingDiv.parentNode.removeChild(typingDiv);
  }
  typingDiv = null;
}

/**
 * Render floating controls (Kill session OR URL input)
 * @param {boolean} hasMessages - Whether chat has messages
 */



/**
 * Clear all messages from chat UI
 */
function clearMessages() {
  document.getElementById('chatBox').innerHTML = "";
}


