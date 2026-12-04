# Tone Studio

A ringtone maker that runs entirely in your phone's browser and installs to the Home Screen like an app.

**Open it:** https://techiraavi.github.io/tone-studio/

Pick a song or video on your phone, or search free songs that artists share under open licences (via [Openverse](https://openverse.org)). Trim the best part on a waveform, add fades, and save it in the right format: MP3 under 30 seconds for iPhone (M4A optional), MP3 for Android. Every tone you save is kept in **My ringtones** on the home screen, so you can play it, hear it as an incoming call, open it again in the editor to change the cut, save it again or delete it later.

## Install on your phone

On iPhone, open the link in Safari, then tap **Share → Add to Home Screen**. On Android, open it in Chrome and tap **Install** (or **⋮ → Add to Home screen**).

## Set the ringtone

On iPhone with iOS 26 or later, tap **Save to phone**, then **Use as Ringtone** in the share menu (or open the file in Files → Share → Use as Ringtone). Older iOS versions use GarageBand; the steps are in the app. On Android, save the MP3 and pick it in **Settings → Sound → Phone ringtone**.

## Notes

All audio processing happens on the phone; nothing is uploaded. Free-song search results show each track's licence. Songs downloaded inside Apple Music, Spotify or YouTube Music are DRM-protected and can't be opened.

The app is a single `index.html` with a web manifest and a small service worker (`sw.js`) for offline use. Bump `VERSION` in `sw.js` when you change `index.html`.
