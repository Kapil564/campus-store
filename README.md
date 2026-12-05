# campusstore-mobile (CampusStore)

**CampusStore** is a mobile campus-essentials browsing app built with Expo and React Native. Students can explore everyday items needed on campus—stationery, snacks, study gear, reusable bottles, and room essentials. This project is a browsing interface (not an e-commerce checkout app).

## Assignment 1 — Foundation: CampusStore Home

Summary of Assignment 1 changes:
- Configured safe area support with `SafeAreaProvider` and `SafeAreaView` from `react-native-safe-area-context` in `App.tsx`.
- Built the static **CampusStore** Home screen with a campus-themed navy and amber header (`CampusStore` title, `Campus Hub` badge in a `flexDirection: 'row'` layout, tagline `"Ready for your next class"`, and campus location text).
- Added an uncontrolled search `TextInput` with an informative placeholder.
- Added a `ScrollView` containing the `"Shop by Category"` section title and short introductory text (no category cards).
- Organized all layout, spacing, contrast, and typography styles inside `StyleSheet.create`, keeping every piece of text inside `<Text>`.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Expo development server:
   ```bash
   npx expo start
   ```
   *(If local Wi-Fi blocks the connection to your phone, use `npx expo start --tunnel`.)*
3. Open **Expo Go** on your phone and scan the QR code printed in the terminal.

## Checks

- Typecheck: `npx tsc --noEmit`
- Lint: `npx expo lint`
