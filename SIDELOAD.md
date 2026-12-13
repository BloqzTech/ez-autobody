# Build the apps in the cloud

The site is the one real copy. Both builds copy it into `www/` and wrap it with Capacitor.
App id: `com.ezautobody.app`. App name: `EZ-AUTOBODY`. Change either in `capacitor.config.json`
before you put an app in a store.

## Android: a side-load APK

Runs by itself on every push to `main`.

1. Open this repo on GitHub, tap **Actions**, then **Android APK**.
2. Open the newest run and wait for the green check.
3. At the bottom of the run page, download **ez-autobody-apk**.
4. Unzip it. Inside is `app-debug.apk`.
5. Send the APK to the Android phone or tablet. Mail, cloud drive, or a cable all work.
6. On the Android device, allow installs from your file manager or browser:
   Settings > Apps > Special app access > Install unknown apps.
7. Tap the APK, tap **Install**, then **Open**.

Play Protect may say the app is unrecognized. Choose **Install anyway**. This is a debug build:
it is fine for your own device, and it is not made for the Play Store.

## iOS: the cloud build

The iOS workflow runs only when you start it: **Actions** > **iOS app** > **Run workflow**.
A macOS runner needs about 10 to 20 minutes. You can start it from Safari on the phone.

It makes an **unsigned** app for the iOS Simulator. Apple only installs apps on an iPhone when
Apple has signed them, so this build does not land on your iPhone by itself. Two ways to finish the job:

1. **Apple ID, free, needs a Mac or a PC.** Build or download the app there, then sign it with
   AltStore or Sideloadly using your Apple ID. The app works for 7 days, then you sign it again.
2. **Apple Developer Program (99 dollars a year).** Create a certificate and a provisioning
   profile, add them to this repo as secrets, and the cloud build can export a signed IPA.
   TestFlight then installs it on your iPhone and keeps working for 90 days at a time.

Want the signed IPA path? Ask in the chat and we add it once you have the account.

## Until then

Open the live site in Safari and choose **Share > Add to Home Screen**. You get an icon that
opens the guides like an app.
