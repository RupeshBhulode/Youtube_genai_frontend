// Utility Functions

/**
 * Apply bold formatting to text
 * @param {string} text - The text to format
 * @returns {string} - Formatted HTML string
 */
function applyBold(text) {
  if (!text) return "";

  // 1) **word** → <b>word</b>
  text = text.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
 
  // 2) *word* → <b>word</b>
  text = text.replace(/\*(.+?)\*/g, '<b>$1</b>');
  
  // 3) "word" → <b>word</b>
  text = text.replace(/"([^"]+)"/g, '<b>$1</b>');
  
  // 4) Add line breaks after questions
  text = text.replace(/\?\s*/g, '?<br><br>- ');
  
  // 5) Add line breaks after periods
  text = text.replace(/\.\s*/g, '.<br> -  ');
  
  // 6) Remove empty bullet line at the end
  text = text.replace(/- *$/gm, '');
  
  // 7) *xyz : → <b>xyz</b> :
  text = text.replace(/\*\s*([^:\n]+)\s*:/g, '<b>$1</b> :');

  return text;
}

/**
 * Scroll chat container to bottom
 */
function scrollToBottom() {
  const chatBox = document.getElementById('chatBox');
  chatBox.scrollTop = chatBox.scrollHeight;
}