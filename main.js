// ====== data ======
const quotes = [
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Dream big, start small, act now.", author: "Unknown" },
    { text: "Every day is a new beginning.", author: "Unknown" },
    { text: "You are capable of amazing things.", author: "Unknown" },
    { text: "Small progress is still progress.", author: "Unknown" }
  ];
  
  const images = [
    // Use freely available illustrations (these are example URLs; replace if you want local images)
    "https://images.unsplash.com/photo-1501426026826-31c667bdf23d?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80&auto=format&fit=crop"
  ];
  
  const gradients = [
    "from-purple-500 to-pink-500",
    "from-blue-500 to-cyan-400",
    "from-green-500 to-lime-400",
    "from-orange-500 to-yellow-400",
    "from-gray-800 to-gray-600"
  ];
  
  // ====== helpers ======
  function random(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  
  function elem(id) {
    return document.getElementById(id);
  }
  
  // ====== main update function ======
  function updateApp() {
    const q = random(quotes);
    elem("quote").textContent = q.text;
    elem("author").textContent = q.author ? `— ${q.author}` : "";
    elem("image").src = random(images);
  }
  
  // ====== mood handling ======
  function setMood(index) {
    const app = elem("app");
    const grad = gradients[index] || gradients[1];
    // replace className while preserving layout classes
    app.className = `h-screen w-screen flex items-center justify-center bg-gradient-to-r ${grad} transition-all duration-700`;
  }
  
  // ====== share (simple copy-to-clipboard) ======
  async function shareCurrent() {
    const quote = elem("quote").textContent;
    const author = elem("author").textContent;
    const text = `${quote} ${author} — via Motivation Board`;
    if (navigator.share) {
      // mobile/native share
      try {
        await navigator.share({ text, title: "Motivation Board" });
        return;
      } catch (err) {
        // fall back to copy
      }
    }
    // fallback copy to clipboard
    try {
      await navigator.clipboard.writeText(text);
      alert("Quote copied to clipboard. Share it anywhere!");
    } catch (err) {
      alert("Could not copy to clipboard. Try selecting the text manually.");
    }
  }
  
  // ====== wiring up events ======
  document.addEventListener("DOMContentLoaded", () => {
    // initial load
    updateApp();
    elem("mood").value = 1;
    setMood(1);
  
    // events
    elem("btn").addEventListener("click", updateApp);
    elem("mood").addEventListener("input", (e) => {
      setMood(parseInt(e.target.value, 10));
    });
    elem("shareBtn").addEventListener("click", shareCurrent);
  });
  