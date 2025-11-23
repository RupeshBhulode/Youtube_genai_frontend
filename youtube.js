// youtube.js

const STORAGE_KEY = "savedName";

// 1) Get single URL from localStorage
function getUrlFromLocalDB() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ;  // returns a string or null
}

// 2) Fetch title & thumbnail using noembed API
async function getMetaFromUrl(url) {
  const apiUrl = `https://noembed.com/embed?url=${encodeURIComponent(url)}`;

  const res = await fetch(apiUrl);
  if (!res.ok) throw new Error("Failed to fetch metadata");

  const data = await res.json();
  return {
    title: data.title || "No title",
    thumbnail: data.thumbnail_url || "",
  };             
}

// 3) Render inside #youtube div (single card)
async function renderUrl() {
  const container = document.getElementById("youtube");
  container.innerHTML = ""; // clear previous

  const url = getUrlFromLocalDB();
  if (!url) {
  container.innerHTML = `<p style="color: white;">Upload URL</p>`;
  return;
}

  // Temporary loading
  const card = document.createElement("div");
  card.className = "youtube-card";
card.innerHTML = `<p>Loading: ${url}...</p>`;
  container.appendChild(card);

  try {
    const meta = await getMetaFromUrl(url);

    card.innerHTML = `
  <img src="${meta.thumbnail}">
  <h3>${meta.title}</h3>
`;
  } catch (err) {
    card.innerHTML = `<p>Failed to load info for: ${url}</p>`;
  }
}

// Make it callable from other files too
window.renderYoutubePreview = renderUrl;

// Run once when page loads
document.addEventListener("DOMContentLoaded", renderUrl);
