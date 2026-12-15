# Kids Fun World

A colourful, English-only learning game for young children, designed mobile-first.

## Features
- Animal, number, colour, ABC, fruit and vehicle lessons.
- Simple multiple-choice quizzes and star rewards.
- English speech using the browser's built-in speech synthesis.
- Progressive Web App manifest and service-worker app-shell caching.

## Run locally
Open `index.html` in a browser for basic play. Service-worker offline caching and PWA installation require serving the project over HTTPS or localhost.

## Publish with GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/ (root)**, then Save.
4. Wait for the Pages deployment to finish and open the published URL once while online. Reopen it once more online so the service worker can cache the app shell.

## Offline and voice notes
The app shell is cached after the first successful online visit. English speech depends on the device/browser speech engine and an installed English voice; browser speech voices are not bundled by this starter project, and some devices may require downloading an English voice in system settings for offline speech.

## Project files
- `index.html` – app structure
- `style.css` – responsive styling
- `app.js` – lessons, quizzes, rewards and voice
- `manifest.json` – install metadata
- `service-worker.js` – offline app-shell cache

This is a starter web app, not yet a native Android APK.
