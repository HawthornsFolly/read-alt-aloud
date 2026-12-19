Read ALT Aloud

A lightweight, universal browser extension for Microsoft Edge, Google Chrome, and Brave that lets you hear and read an image's ALT text description without opening pop-ups or breaking focus from the artwork.
Designed to turn image descriptions on X (Twitter) and across the web into an effortless, cinema-style gallery audio guide.

Features

• Hover + Shortcut (Alt + R): Hover your mouse cursor over any image on X's timeline (or any webpage) and press Alt + R to hear its ALT text spoken aloud.
• Synced Live Subtitles: Displays a clean, single-sentence caption bar at the bottom of your screen in sync with the narration so your view of the artwork is never blocked.
• Instant Stop (Alt + S): Press Alt + S (or right-click and select Stop reading ALT) to stop narration and clear subtitles at any time. (Also stops other browser text-to-speech extensions like Read Aloud).
• Right-Click Menu: Right-click on full-screen images or standard web photos and choose Read ALT aloud.
• Universal & Private: Uses your browser or operating system's default voice out of the box—working across languages and platforms with zero external servers, tracking, or data collection.

Installation (Takes 60 Seconds)

1. Click the green <> Code button at the top of this page and select Download ZIP.
2. Extract (unzip) the downloaded folder anywhere on your computer (for example, your Desktop).
3. Open your browser's extensions page:
	• Microsoft Edge: Go to edge://extensions
	• Google Chrome: Go to chrome://extensions
	• Brave: Go to brave://extensions
4. Turn on Developer mode (toggle switch in the sidebar or top-right corner).
5. Click Load unpacked and select the extracted folder containing manifest.json.

How to Use

• On X's Timeline: Hover your cursor over an image and press Alt + R. Press Alt + S to stop.
• On Full-Screen Images & Other Sites: Right-click the image and select Read ALT aloud, or use Alt + R while hovering over it.
(Note: If an image does not have an ALT description attached, the extension will let you know.)

Optional: Customising Your Narrator Voice

By default, Read ALT Aloud uses your browser or system's built-in voice so it works immediately in any language.
If you want to hand-pick a specific voice installed in your browser (for example, Microsoft Edge's natural voices like Nia, Aled, Sonia, or Ryan):
1. Open content.js in Notepad or any text editor.
2. On line 3, type the voice name inside the quotes:javascript
const PREFERRED_VOICE_NAME = "Nia";
Use code with caution.
3. Save the file and click Reload on the extension in edge://extensions.

Files Included

• manifest.json — Extension configuration and permissions.
• content.js — Detects hovered images, handles shortcuts (Alt + R / Alt + S), and renders live cinema subtitles.
• background.js — Adds the right-click context menu options.
• README.md / README.txt — Setup and usage instructions.
README.txt

READ ALT ALOUD

A lightweight, universal browser extension for Microsoft Edge, Google Chrome, and Brave that lets you hear and read an image's ALT text description without opening pop-ups or breaking focus from the artwork.
Designed to turn image descriptions on X (Twitter) and across the web into an effortless, cinema-style gallery audio guide.

FEATURES

• Hover + Shortcut (Alt + R): Hover your mouse cursor over any image on X's timeline (or any webpage) and press Alt + R to hear its ALT text spoken aloud.
• Synced Live Subtitles: Displays a clean, single-sentence caption bar at the bottom of your screen in sync with the narration so your view of the artwork is never blocked.
• Instant Stop (Alt + S): Press Alt + S (or right-click and select "Stop reading ALT") to stop narration and clear subtitles at any time. (Also stops other browser text-to-speech extensions like Read Aloud).
• Right-Click Menu: Right-click on full-screen images or standard web photos and choose "Read ALT aloud".
• Universal & Private: Uses your browser or operating system's default voice out of the box—working across languages and platforms with zero external servers, tracking, or data collection.

INSTALLATION (TAKES 60 SECONDS)

1. Unzip the downloaded folder anywhere on your computer (for example, your Desktop).
2. Open your browser's extensions page:
	• Microsoft Edge: Go to edge://extensions
	• Google Chrome: Go to chrome://extensions
	• Brave: Go to brave://extensions
3. Turn on "Developer mode" (toggle switch in the sidebar or top-right corner).
4. Click "Load unpacked" and select the extracted folder containing manifest.json.

HOW TO USE

• On X's Timeline: Hover your cursor over an image and press Alt + R. Press Alt + S to stop.
• On Full-Screen Images & Other Sites: Right-click the image and select "Read ALT aloud", or use Alt + R while hovering over it.
(Note: If an image does not have an ALT description attached, the extension will let you know.)

OPTIONAL: CUSTOMISING YOUR NARRATOR VOICE

By default, Read ALT Aloud uses your browser or system's built-in voice so it works immediately in any language.
If you want to hand-pick a specific voice installed in your browser (for example, Microsoft Edge's natural voices like Nia, Aled, Sonia, or Ryan):
1. Open content.js in Notepad or any text editor.
2. On line 3, type the voice name inside the quotes:
const PREFERRED_VOICE_NAME = "Nia";
3. Save the file and click "Reload" on the extension in edge://extensions.

FILES INCLUDED

• manifest.json - Extension configuration and permissions.
• content.js - Detects hovered images, handles shortcuts (Alt + R / Alt + S), and renders live cinema subtitles.
• background.js - Adds the right-click context menu options.
• README.md / README.txt - Setup and usage instructions.

Quick Reminder When Uploading to GitHub

Make sure you upload your final content.js, background.js, README.md, and README.txt together (with const PREFERRED_VOICE_NAME = ""; in the GitHub copy of content.js, while keeping "Nia" in your own local folder if you prefer her voice!).
Once those updated files are committed on GitHub, let me know if you need anything else—or whenever you're ready to craft the next piece in your Zarathustra series!
