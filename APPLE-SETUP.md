# Put the app on your iPhone with TestFlight

You have the Apple Developer Program, so the cloud build can sign the app and send it to
TestFlight. Do this setup once. After that, a new build is one tap.

Every step below works in Safari on the phone. Keep the Key ID, the Issuer ID, and the Team ID
somewhere safe as you go.

## 1. Register the bundle ID

1. Go to `developer.apple.com` and sign in. Open **Account**.
2. Open **Certificates, Identifiers & Profiles**, then **Identifiers**.
3. Tap **+**, choose **App IDs**, tap **Continue**, choose **App**, tap **Continue**.
4. Description: `EZ-AUTOBODY`.
5. Bundle ID: choose **Explicit**, then type `com.ezautobody.app`. It must match exactly.
6. No capabilities are needed. Tap **Continue**, then **Register**.

## 2. Make the app in App Store Connect

1. Go to `appstoreconnect.apple.com` and sign in.
2. Open **Apps**, tap **+**, then **New App**.
3. Platform: **iOS**.
4. Name: `EZ-AUTOBODY`. If that name is taken, use `EZ-AUTOBODY Guides`.
5. Primary language: **English (U.S.)**.
6. Bundle ID: pick `com.ezautobody.app` from the list.
7. SKU: `ezautobody1`. Leave user access on **Full Access**.
8. Tap **Create**. You do not need screenshots or a description for internal testing.

## 3. Make the App Store Connect API key

1. In App Store Connect, open **Users and Access**, then the **Integrations** tab.
2. Open **App Store Connect API**, then **Team Keys**.
3. Tap **+**. Name it `github-actions`. Access: **App Manager**. Tap **Generate**.
4. Copy the **Issuer ID** at the top of the page. It looks like a long UUID.
5. Copy the **Key ID** next to your new key. It is 10 characters.
6. Tap **Download API Key**. It saves as `AuthKey_XXXXXXXXXX.p8` in Files.
   You get one download only. Keep the file.

## 4. Find your Team ID

1. Go back to `developer.apple.com` and open **Account**.
2. Open **Membership details**.
3. Copy the **Team ID**, 10 characters, like `A1B2C3D4E5`.

## 5. Add four secrets to GitHub

1. Open `github.com/BloqzTech/ez-autobody` and sign in to GitHub.
2. Open **Settings**, then **Secrets and variables**, then **Actions**.
3. Tap **New repository secret** four times, once for each:

| Secret name | Value |
| --- | --- |
| `ASC_KEY_ID` | the Key ID from step 3 |
| `ASC_ISSUER_ID` | the Issuer ID from step 3 |
| `ASC_KEY_P8` | the whole text of the `.p8` file |
| `APPLE_TEAM_ID` | the Team ID from step 4 |

For `ASC_KEY_P8`: open the `.p8` file in Files, select all the text, and paste it whole.
It must start with `-----BEGIN PRIVATE KEY-----` and end with `-----END PRIVATE KEY-----`.
A secret can hold many lines, so paste it as it is.

## 6. Build and upload

1. In the repo, open **Actions**, then **iOS TestFlight**.
2. Tap **Run workflow**, keep **upload** on true, then tap **Run workflow**.
3. Wait 10 to 25 minutes. The first run creates the signing certificate and the profile itself.
4. A green check means the app is in TestFlight. The run also keeps the `.ipa` file as an
   artifact, if you want to save a copy.

## 7. Install it from TestFlight

1. Install the **TestFlight** app from the App Store on your iPhone.
2. In App Store Connect, open your app, then **TestFlight**, then **Internal Testing**.
3. Tap **+** beside Internal Testing, name the group `Me`, and add your Apple ID email.
4. When Apple finishes processing the build, it shows in TestFlight on the phone. Tap **Install**.

Each build works for 90 days. Run the workflow again for a new build. The build number grows by
itself with each run, so TestFlight accepts it.

## If a run fails

Open the failed run, tap the red step, and read the last lines. The setup steps above fix the
usual four things: a wrong bundle ID, a missing secret, an `.p8` pasted without its BEGIN and END
lines, or a name in App Store Connect that does not match the bundle ID. Send me the error lines
and I will fix the workflow.
