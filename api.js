// API Functions

/**
 * Fetch chat history from server
 * @returns {Promise<Array>} - Array of chat records
 */
async function fetchHistory() {
  try {
    const response = await fetch(HISTORY_URL);
    const data = await response.json();
    let records = data.records || [];
    
    // Sort by timestamp (oldest first)
    records.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    
    return records;
  } catch (err) {
    console.error("Error fetching history:", err);
    throw err;
  }
}

/**
 * Send query to backend
 * @param {string} query - User's question
 * @returns {Promise<Object>} - Response from server
 */
async function sendQuery(query) {
  try {
    const url = QUERY_URL + "?q=" + encodeURIComponent(query);
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error sending query:", err);
    throw err;
  }
}

/**
 * Kill current session
 * @returns {Promise<void>}
 */
async function killSession() {
     try {
    
    
    await fetch(KILL_URL);
  } catch (err) {
    console.error("Error killing session:", err);
    throw err;
  }
}

/**
 * Submit YouTube URL to backend
 * @param {string} url - YouTube URL
 * @returns {Promise<void>}
 */
async function submitYoutubeUrl(url) {
  try {
    const params = new URLSearchParams({
      url: url,
      langs: 'hi,en',
      chunk_size: '300',
      overlap: '50',
      collection_name: 'video_chunks',
      persist_dir: 'chromadb_store',
      reset_collection: 'true'
    });
    
    const fullUrl = YT_URL + "?" + params.toString();
    const response = await fetch(fullUrl);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error submitting YouTube URL:", err);
    throw err;
  }
}

function toggleUrlInput() {
      const section = document.getElementById('urlUploadSection');
      if (!section) return;
      section.style.display =
        section.style.display === 'none' || section.style.display === ''
          ? 'block'
          : 'none';
    }