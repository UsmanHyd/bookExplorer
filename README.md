# BookExplorer

A React Native Expo app to search for books and view ratings using Google Books API.

## Features

- 🔍 **Search books & authors** dynamically as you type
- ⭐ **View user ratings** from Google Books
- 📱 **Cross-platform** (Android, iOS, Web)
- 🎨 **Clean UI** with book covers and details
- ⚠️ **Error handling** with user-friendly messages

## Requirements

- Node.js (v16+)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Android Studio (for APK build) or Android device

## Setup

### 1. Clone the repository

  git clone <your-repo-url>
  cd BookExplorer

### 2. Install dependencies
  npm install

### 3. Configure Google Books API
  Go to Google Cloud Console
  Create a project and enable Books API
  Create an API key (Credentials → API key)
  Add to .env:
    # filepath: .env
    EXPO_PUBLIC_GOOGLE_BOOKS_API_KEY=YOUR_API_KEY_HERE
    EXPO_PUBLIC_BOOKS_API_URL_ANDROID=http://10.0.2.2:3000

### 4. Start the app
  npx expo start

Then:

  Press a for Android emulator
  Press w for Web
  Scan QR code with Expo Go for real device
