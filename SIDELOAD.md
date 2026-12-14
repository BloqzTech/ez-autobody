# Build the apps in the cloud

The site is the one real copy. Both builds copy it into `www/` and wrap it with Capacitor.
App id: `com.ezautobody.app`. App name: `EZ-AUTOBODY`. Change either in `capacitor.config.json`
before you put an app in a store.

## Android: a side-load APK

Runs by itself on every push to `main`. The first build took 2 minutes 19 seconds.

1. Open `github.com/BloqzTech/ez-autobody/actions` and sign in as `@BloqzTech`.
2. Tap **Android APK**, then the newest run with the green check.
3. At the bottom of the run page, download **ez-autobody-apk**.
4. Unzip it. Inside is `app-debug.apk`.
5. Send the APK to the Android phone or tablet. Mail, a cloud drive, or a cable all work.
6. On the Android device, allow installs from your file manager or browser:
   Settings > Apps > Special app access > Install unknown apps.
7. Tap the APK, tap **Install**, then **Open**.

Play Protect may say the app is unrecognized. Choose **Install anyway**. This is a debug build:
it is fine for your own device, and it is not made for the Play Store.

## iOS: TestFlight

You have the Apple Developer Program, so the app can be signed and sent to TestFlight.
Do the setup once, about 20 minutes: `APPLE-SETUP.md` has every step, from the bundle ID to
the four GitHub secrets.

After setup: **Actions** > **iOS TestFlight** > **Run workflow**. A macOS runner builds, signs,
and uploads the app, then TestFlight installs it on the iPhone. Each build works for 90 days.

There is also **iOS app** (Actions > iOS app > Run workflow). It makes an unsigned app for the
iOS Simulator only. You do not need it now.

## Until the first TestFlight build

Open the live site in Safari and choose **Share > Add to Home Screen**.


## App icon

The Add to Home Screen icon is `icon.png` at the site root. Every page points at that name.
Add it in Files with **+ > Photos**, then rename it to `icon.png`. A square PNG of 1024 by
1024 looks best. Publish the site again after the file is in place: tap **Run** in the chat,
or ask me and I publish it.
