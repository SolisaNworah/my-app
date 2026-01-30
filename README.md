# Farm Management App

A React Native mobile application for managing farm data, including farm names, crop types, and fertilizer usage tracking.

## How to Run

### Prerequisites

- npm
- Expo Go app on your mobile device

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd my-app
```

2. Start the development server:

```bash
npx expo start
```

3. Scan the QR code on your iPhone using the Expo Go app

## How Data is Stored

The app uses SQLite for local data storage through the `expo-sqlite` library. Data is stored entirely on the device and remains there between app sessions.

## Assumptions and Shortcuts

- **Predefined Crop Types:** Limited to 10 predefined crop categories
- **No Data Validation:** Assumes users will enter valid farm names
- **No Edit/Delete Functionality:** Currently only supports adding and viewing farms
- **Basic Error Handling:** Simple console logging and alerts (no comprehensive error reporting)
- **No Search/Filter:** All farms are displayed without search or filtering capabilities
- **Minimal Form Validation:** Only checks if fields are filled, not content validity

## What to Improve

- Edit/delete existing farm entries
- Search and filter farms by name or crop type
- Improve input validation
