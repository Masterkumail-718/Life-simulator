# Life mobile release

1. On a Mac install Node, Xcode, its command line tools and the native tooling required by the chosen Capacitor version. Launch Xcode once and accept its licence. In Xcode Settings → Accounts sign in to the Apple developer team.
2. Run `npm ci`. For a mobile build only, install matching Capacitor packages with `npm install --no-save --package-lock=false @capacitor/core@8 @capacitor/cli@8 @capacitor/ios@8 @capacitor/android@8`. These are optional local build tools. They are excluded from the web dependency manifest.
3. Replace the placeholder appId in capacitor.config.json with the registered bundle identifier. Run `npm run build:ios`. It builds dist, adds a missing platform and syncs. Run `npx cap open ios`. For Android use `npm run build:android` then `npx cap open android`.
4. Select App target → Signing & Capabilities → team, automatic signing and the same bundle identifier. Set version and build number under General. Populate AppIcon in Assets.xcassets and the splash asset used by LaunchScreen.storyboard. Check launch layout on multiple sizes.
5. Select a connected trusted device, enable Developer Mode and run. Check offline play, audio, safe areas, local persistence, export/import, accessibility, performance and production dev-menu absence. Verify audio permissions in SOUNDS.md.
6. Select Any iOS Device, Product → Archive, then Organizer → Validate App. Review signing and privacy reports before any distribution.

## Store checklist

- Confirm no data leaves the device, including via SDKs. Use “Data Not Collected” only after verifying the final build. Publish a privacy policy covering local saves and user exports.
- Complete the age rating questionnaire for fictional crime, gambling-like trading, habits, illness, grief and mature themes. Describe these gently in the listing.
- Prepare device screenshots, title, description, keywords, support contact, copyright and review notes. Remove placeholders and verify entitlements before submission. The paid flag is a development stub.

