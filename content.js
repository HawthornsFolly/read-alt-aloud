// OPTIONAL: Leave empty ("") to use your browser/system default voice (recommended for all languages).
// Or type a specific voice name inside the quotes, e.g., "Nia", "Sonia", "Ryan", or "Hazel".
const PREFERRED_VOICE_NAME = "";

let lastMouseX = 0;
let lastMouseY = 0;
let fadeTimeout = null;

document.addEventListener("mousemove", (event) => {
  lastMouseX = event.clientX;
  lastMouseY = event.clientY;
}, { passive: true });

function showSubtitle(text) {
  if (fadeTimeout) clearTimeout(fadeTimeout);
  let box = document.getElementById("read-alt-aloud-subtitle");
  if (!box) {
    box = document.createElement("div");
    box.id = "read-alt-aloud-subtitle";
    Object.assign(box.style, {
      position: "fixed",
      bottom: "36px",
      left: "50%",
      transform: "translateX(-50%)",
      maxWidth: "680px",
      width: "85%",
      backgroundColor: "rgba(15, 18, 24, 0.88)",
      color: "#f8fafc",
      padding: "12px 20px",
      borderRadius: "10px",
      fontSize: "15px",
      lineHeight: "1.45",
      fontFamily: "system-ui, -apple-system, sans-serif",
      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
      backdropFilter: "blur(8px)",
      zIndex: "2147483647",
      textAlign: "center",
      pointerEvents: "none",
      transition: "opacity 0.3s ease",
      opacity: "1"
    });
    document.body.appendChild(box);
  }
  box.style.opacity = "1";
  box.textContent = text;
}

function removeSubtitle(delay = 0) {
  if (fadeTimeout) clearTimeout(fadeTimeout);
  const existing = document.getElementById("read-alt-aloud-subtitle");
  if (!existing) return;

  if (delay > 0) {
    fadeTimeout = setTimeout(() => {
      existing.style.opacity = "0";
      setTimeout(() => existing.remove(), 300);
    }, delay);
  } else {
    existing.remove();
  }
}

function isValidAlt(alt) {
  if (!alt) return false;
  const clean = alt.trim();
  return clean.length > 0 && clean.toLowerCase() !== "image";
}

function isPointInside(rect, x, y) {
  return rect.width > 0 && rect.height > 0 && x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

function findAltAtPoint(x, y) {
  // 1. Check all visible <img> tags on the page whose exact screen box contains the cursor
  const allImgs = document.querySelectorAll("img");
  for (const img of allImgs) {
    const rect = img.getBoundingClientRect();
    if (isPointInside(rect, x, y)) {
      if (isValidAlt(img.alt)) {
        return img.alt.trim();
      }
      // Cursor is directly on an image that has NO valid ALT text — stop immediately so we never grab another image's ALT!
      const parentLabel = img.closest?.("[aria-label]")?.getAttribute("aria-label");
      if (isValidAlt(parentLabel)) {
        return parentLabel.trim();
      }
      return "";
    }
  }

  return "";
}

function getPreferredVoice() {
  const target = PREFERRED_VOICE_NAME.trim();
  if (!target) return null;
  const voices = window.speechSynthesis.getVoices();
  const wordRegex = new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
  return voices.find(v => wordRegex.test(v.name)) || null;
}

function runSpeech(text, useFallback = false) {
  window.speechSynthesis.cancel();
  if (fadeTimeout) clearTimeout(fadeTimeout);

  setTimeout(() => {
    const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
    const chosenVoice = useFallback ? null : getPreferredVoice();

    sentences.forEach((sentence, index) => {
      const cleanSentence = sentence.trim();
      if (!cleanSentence) return;

      const utterance = new SpeechSynthesisUtterance(cleanSentence);
      if (chosenVoice) utterance.voice = chosenVoice;
      utterance.rate = 0.95;

      utterance.onstart = () => showSubtitle(cleanSentence);
      utterance.onend = () => {
        if (index === sentences.length - 1) {
          removeSubtitle(3000);
        }
      };
      utterance.onerror = (e) => {
        if (e.error === "canceled" || e.error === "interrupted") return;
        if (!useFallback && chosenVoice) {
          runSpeech(text, true);
        } else {
          removeSubtitle(0);
        }
      };

      window.speechSynthesis.speak(utterance);
    });
  }, 40);
}

function speakWithSubtitles(text) {
  if (!PREFERRED_VOICE_NAME.trim()) {
    runSpeech(text);
    return;
  }

  let attempts = 0;
  function waitForVoice() {
    if (getPreferredVoice() || attempts >= 20) {
      runSpeech(text);
    } else {
      attempts++;
      setTimeout(waitForVoice, 100);
    }
  }
  waitForVoice();
}

window.speechSynthesis.getVoices();
window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();

document.addEventListener("contextmenu", (event) => {
  lastMouseX = event.clientX;
  lastMouseY = event.clientY;
}, true);

document.addEventListener("keydown", (event) => {
  if (event.altKey && event.key.toLowerCase() === "r") {
    event.preventDefault();
    const liveAlt = findAltAtPoint(lastMouseX, lastMouseY);
    const textToSpeak = liveAlt || "No ALT text found under cursor.";
    speakWithSubtitles(textToSpeak);
  }

  if (event.altKey && event.key.toLowerCase() === "s") {
    event.preventDefault();
    window.speechSynthesis.cancel();
    removeSubtitle(0);
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getHoveredAlt") {
    sendResponse({ alt: findAltAtPoint(lastMouseX, lastMouseY) });
  }
  if (request.action === "speakText") {
    speakWithSubtitles(request.text);
  }
  if (request.action === "stopText") {
    window.speechSynthesis.cancel();
    removeSubtitle(0);
  }
});
