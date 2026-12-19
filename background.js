chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: "read-alt-aloud",
      title: "Read ALT aloud",
      contexts: ["all"]
    });

    chrome.contextMenus.create({
      id: "stop-alt-aloud",
      title: "Stop reading ALT",
      contexts: ["all"]
    });
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!tab?.id) return;

  if (info.menuItemId === "stop-alt-aloud") {
    chrome.tabs.sendMessage(tab.id, { action: "stopText" }, () => void chrome.runtime.lastError);
    return;
  }

  if (info.menuItemId === "read-alt-aloud") {
    chrome.tabs.sendMessage(tab.id, { action: "getHoveredAlt" }, (response) => {
      if (chrome.runtime.lastError) return;
      const altText = response?.alt || "No ALT text found for this image.";
      chrome.tabs.sendMessage(tab.id, { action: "speakText", text: altText }, () => void chrome.runtime.lastError);
    });
  }
});
