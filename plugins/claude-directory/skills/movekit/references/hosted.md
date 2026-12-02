# MoveKit Hosted

MoveKit Hosted serves licensed clips directly from MoveKit URLs while a buyer's Hosted subscription is active. The app plays the URLs like any standard video URL, with no API calls from the shipped app.

## Setup

1. Follow the Hosted setup guide at https://movekit.com/docs/hosted during a build step to generate `movekit/embeds.json` (with `exerciseId`, `slug`, `name`, `video.url`, and `poster.url`) and `movekit/catalog.json` (muscles, equipment, and form cues).
2. Keep `movekit/embeds.json` in a private repository and out of public folders or downloadable directories: Hosted URLs are for playback inside the buyer's own products.

## Playback changes by platform

| Platform | Video | Poster |
| --- | --- | --- |
| Web and React | `src={item.video.url}` | `poster={item.poster.url}` |
| React Native and Expo | `useVideoPlayer({ uri: item.video.url }, ...)` | `<Image source={{ uri: item.poster.url }} />` |
| SwiftUI | `AVPlayerItem(url: url)` | `AsyncImage(url: posterUrl)` |
| Jetpack Compose | `MediaItem.fromUri(item.video.url)` | `AsyncImage(model = item.poster.url, ...)` |
| Flutter | `VideoPlayerController.networkUrl(Uri.parse(item.video.url))` | `Image.network(item.poster.url)` |

Keep the poster visible while a remote video loads or if the network is offline.

## AI workout chatbots

For AI workout chatbots (Claude Messages API, OpenAI Responses API, Agent SDKs, or ChatKit), ground exercise selections against `movekit/embeds.json` and render 16:9 looping video cards. Full guide: https://movekit.com/docs/guides/ai-workout-chatbot.

## When Hosted is not enabled

Read current Hosted terms at https://movekit.com/docs/hosted (or call `get_buying_facts`) before quoting pricing or limits, and offer the self-hosted lane as well. Never start a purchase or activate Hosted on the user's behalf.
