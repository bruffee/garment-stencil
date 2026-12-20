# Garment Pattern Stencil Generator

A cross-platform **React + TypeScript + Vite + Tailwind + Capacitor** app for generating printable garment pattern stencils for Men, Women, and Kids.

## Tech Stack
- **Web App / PWA:** React 18, TypeScript, Vite, Tailwind CSS
- **Mobile (iOS & Android):** Capacitor 6 (same codebase, zero rewrite)
- **CI/CD:** GitHub Actions workflow deploying directly to GitHub Pages

## Quick Start (Local)
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages (1-Click)
1. Push this repository to GitHub (`main` branch).
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Every push to `main` automatically builds and publishes your app.

## Transition to iOS & Android Later
When you are ready for the App Store or Google Play:
```bash
npm install @capacitor/ios @capacitor/android
npx cap add ios
npx cap add android
npm run cap:sync
npm run cap:ios      # Opens Xcode
npm run cap:android  # Opens Android Studio
```
