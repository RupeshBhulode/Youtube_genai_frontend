// Main Application Logic

/**
 * Load chat history on page load
 */
window.onload = async function() {
  await loadHistory();
  setupEventListeners();
};

/**
 * Load and display chat history
 */
async function loadHistory() {
  try {
    const records = await fetchHistory();

    const chatBox = document.getElementById('chatBox');
    chatBox.innerHTML = ""; // clear previous

    records.forEach(msg => {
      const formattedOutput = applyBold(msg.output);
      addMessage(msg.role, formattedOutput);
    });

   

    scrollToBottom();
  } catch (err) {
    alert("Error fetching history: " + err);
   
  }
}



async function handleKillSession() {
  try {
    // Clear messages from UI
    clearMessages();

    // Call backend to kill session
    await killSession();

  

  } catch (err) {
    alert("Error calling /kill_session: " + err);
  }
}

function show() {
  const box = document.getElementById("messageBox");
  box.innerHTML = `
    <div class="loader-container">
      <div class="loader"></div>
      <span class="processing-text">Data Processing<span class="dots"></span></span>
    </div>
  `;
}


function noshow() {
  const box = document.getElementById("messageBox");
  box.innerText = " ";
}

/**
 * Handle sending YouTube URL
 */
async function handleSendUrl() {
  const input = nameInput;
  if (!input) return;

  const urlValue = input.value.trim();
  if (!urlValue) {
    alert("Please enter a URL");
    return;
  }

  
 
  show();  // 🔄 show loader

  try {
    await submitYoutubeUrl(urlValue); // your existing API call
    await loadHistory();              // your existing history reload

  } catch (err) {
    noshow(); // hide loader on error
    alert("Error calling /yt_url_chunks_inmemory: " + err);
    return;
  }

  noshow(); // ✅ stop loader on success

  // hide the URL input area again
  const wrapper = document.getElementById('urlInputWrapper');
  if (wrapper) {
    wrapper.style.display = "none";
  }

  // optionally clear the input
  input.value = "";
  
}



/**
 * Handle sending chat message
 */
async function sendMessage() {
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text) return;

  // Show user's message immediately
  addMessage('user', text);
  scrollToBottom();
  input.value = "";

  // Once we have at least one message, ensure Kill Session button is shown
 
  
  

  if(hasData()){
    showTyping();
   
  try {
    const data = await sendQuery(text);
    
    // Assume backend returns a field "answer" as main response
    let botReply = data.answer || JSON.stringify(data);
    botReply = applyBold(botReply);

    hideTyping();
    addMessage('bot', botReply);
    scrollToBottom();
  } catch (err) {
    hideTyping();
    addMessage('bot', "Error calling /query_chunks: " + err);
    scrollToBottom();
  }
}
else
{
    

    data="I'm TubeChat, an AI assistant developed by Rupesh Bhulode.  I help users understand YouTube videos by analyzing their content and answering questions based on those videos.To continue, please upload a valid YouTube URL so I can analyze it."
    addMessage('bot', data);
    scrollToBottom();







}
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  // Allow Enter key to send message
  const userInput = document.getElementById('userInput');
  userInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
}









