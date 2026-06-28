# POS Billing App

## Project Overview

This project is a simple React Native CLI Point of Sale (POS) billing application built with TypeScript, Redux Toolkit, React Navigation, and AsyncStorage. It is designed to be beginner-friendly, clean, and easy to understand while covering the required assessment features.

## Features

- Billing screen with 5 hardcoded products
- Add, increase, decrease, and remove items from the cart
- Flat discount input
- Automatic GST calculation with default 5%
- Receipt preview screen with a printed-bill style layout
- Billing history screen that loads saved invoices
- Settings screen for store details, billing, and receipt preferences
- Local persistence with AsyncStorage
- Redux-based state management for billing, settings, and invoices

## Tech Stack

- React Native CLI
- TypeScript
- Redux Toolkit
- React Navigation
- AsyncStorage
- Functional components only

## Folder Structure

```text
src/
  components/
  hooks/
  navigation/
  screens/
  services/
  store/
  types/
  utils/
  assets/
```

## Installation

```bash
npm install
```

## How to Run

1. Start Metro:

```bash
npm start
```

2. Run the Android app:

```bash
npm run android
```

## APK Generation

To build an Android APK, use:

```bash
cd android
./gradlew assembleRelease
```

The APK will be generated at:

```text
android/app/build/outputs/apk/release/app-release.apk
```

## Redux Explanation

- billingSlice handles cart items, quantities, discount, GST, subtotal, and grand total.
- settingsSlice stores store details, GST settings, currency symbol, receipt message, and auto print preference.
- invoiceSlice stores the current invoice and the invoice history.

## Architecture

The application follows a simple flow:

1. The user adds products on the billing screen.
2. The cart totals are calculated in Redux.
3. When the bill is generated, an invoice is created and stored in Redux and AsyncStorage.
4. The receipt preview screen displays the invoice in a formatted POS-style layout.
5. The history screen lists previously generated invoices.
6. Settings are stored in Redux and persisted locally for automatic updates across the app.

## Screenshots

Capture these screens for the submission:

- Billing Screen
- Receipt Preview
- Billing History
- Settings

## Future Improvements

- Add invoice search and filtering
- Improve receipt styling
- Add export to PDF
- Add item categories
