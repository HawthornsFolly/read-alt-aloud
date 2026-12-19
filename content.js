// OPTIONAL: Leave empty ("") to use your browser/system default voice (recommended for all languages).
// Or type a specific voice name inside the quotes, e.g., "Nia", "Sonia", "Ryan", or "Hazel".
const PREFERRED_VOICE_NAME = "";

let currentHoveredAlt = "";
let fadeTimeout = null;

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

function findAltAtPoint(x, y) {
  const elements = document.elementsFromPoint(x, y);
  for (const el of elements) {
    if (el.tagName === "IMG" && el.alt && el.alt.trim().toLowerCase() !== "image") {
      return el.alt.trim();
    }
    const nestedImg = el.querySelector?.("img[alt]");
    if (nestedImg && nestedImg.alt && nestedImg.alt.trim().toLowerCase() !== "image") {
      return nestedImg.alt.trim();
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

function runSpeech(text) {
  window.speechSynthesis.cancel();
  if (fadeTimeout) clearTimeout(fadeTimeout);

  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const chosenVoice = getPreferredVoice();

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
    utterance.onerror = () => removeSubtitle(0);

    window.speechSynthesis.speak(utterance);
  });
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

document.addEventListener("mousemove", (event) => {
  currentHoveredAlt = findAltAtPoint(event.clientX, event.clientY);
}, { passive: true });

document.addEventListener("contextmenu", (event) => {
  currentHoveredAlt = findAltAtPoint(event.clientX, event.clientY);
}, true);

document.addEventListener("keydown", (event) => {
  if (event.altKey && event.key.toLowerCase() === "r") {
    event.preventDefault();
    const textToSpeak = currentHoveredAlt || "No ALT text found under cursor.";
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
    sendResponse({ alt: currentHoveredAlt });
  }
  if (request.action === "speakText") {
    speakWithSubtitles(request.text);
  }
  if (request.action === "stopText") {
    window.speechSynthesis.cancel();
    removeSubtitle(0);
  }
});
