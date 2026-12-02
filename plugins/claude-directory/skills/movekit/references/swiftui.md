# iOS and SwiftUI

Use `AVQueuePlayer` with `AVPlayerLooper` rendered in an `AVPlayerLayer` with no transport controls (iOS 15 or newer).

## Setup checklist

- Bundle the `movekit/` folder reference (`catalog.json`, MP4 clips, and WebP posters) inside your app target.
- Decode `catalog.json` on startup into a lightweight `MoveKitClip` model (`id`, `name`, `video` URL, optional `poster` URL).
- Configure `AVQueuePlayer` muted with `preventsDisplaySleepDuringVideoPlayback = false`, attach `AVPlayerLooper`, and show the WebP poster until `timeControlStatus == .playing`.
- Respect the system Reduce Motion accessibility preference: keep showing the poster when Reduce Motion is enabled unless the user taps to play.
- Size the video container to a 16:9 aspect ratio with `.resizeAspect` so the figure is never cropped.
- Configure `AVAudioSession` once at launch with `.ambient` and `.mixWithOthers` so silent loops never interrupt the user's music.
- In long lists, render only the WebP poster in each row and mount a single looping player for the active row.

Full copy-paste SwiftUI implementation: https://movekit.com/docs/agents
