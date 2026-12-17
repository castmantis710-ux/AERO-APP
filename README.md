# AERO Companion

Fresh GitHub starter repository for the AERO Android companion app.

## Stack
- React + TypeScript + Vite
- Capacitor 7
- GitHub Actions Android APK build

## Run locally
```bash
npm install
npm run dev
```

## Create Android project locally (first time)
```bash
npm install
npx cap add android
npm run build
npx cap sync android
```
Commit the generated `android/` directory to GitHub.

## GitHub Actions
The workflow at `.github/workflows/main.yml` builds a debug APK and uploads it as an artifact.

## Important hardware status
The current UI includes a camera stream view using the known ESP32-CAM URL and front-end remote controls.
Motor control, Bluetooth commands, AI provider integration, face enrollment/recognition, game engines,
Cloudflare D1 reminders, and firmware diagnostics require verified hardware/service protocols.
The drive buttons intentionally do not send guessed commands. Do not use the UI as a physical safety system.

Default camera endpoints from the current test setup:
- Stream: `http://10.215.149.85:81/stream`
- Capture: `http://10.215.149.85/capture`

Hotspot-assigned IP addresses may change. Update them in app settings.
