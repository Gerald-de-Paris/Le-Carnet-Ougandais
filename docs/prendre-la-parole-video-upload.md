# Prendre la Parole — manual video uploads

The Prendre la Parole page has six reserved volume slots. Upload each original video to `public/videos/` using the exact filename below.

| Volume | Topic | Exact filename |
|---|---|---|
| I | L'heure et le temps | `prendre-la-parole-vol-i.mp4` |
| II | Au restaurant | `prendre-la-parole-vol-ii.mp4` |
| III | Faire du shopping | `prendre-la-parole-vol-iii.mp4` |
| IV | Les vêtements | `prendre-la-parole-vol-iv.mp4` |
| V | L'argent et le paiement | `prendre-la-parole-vol-v.mp4` |
| VI | Les compliments | `prendre-la-parole-vol-vi.mp4` |

## How to upload

1. Open the GitHub repository.
2. Open `public/videos/`.
3. Choose **Add file → Upload files**.
4. Select your MP4 and keep the exact filename from the table.
5. Commit the upload to `main` after this homepage/video PR is merged. If you want to upload before the PR is merged, upload the files to the branch `redesign/homepage-editorial-magazine` instead.
6. After Vercel deploys, open **Prendre la Parole**. The matching volume automatically replaces its reserved placeholder with a video player.

## Recommended video format

- MP4 container, H.264 video and AAC audio.
- Landscape 16:9 framing where possible.
- Keep the original quality; do not upscale a low-resolution clip.
- Do not rename the file after upload. The page looks for the exact filenames listed above.
- Upload each episode to its matching volume. Do not reuse the same filename for a different episode.

The page checks whether each video file exists. A volume without an uploaded video keeps the filename and upload instructions visible. A volume with a valid video file shows a normal player with controls and no autoplay.

No CMS, database or external video platform is required. You continue uploading the MP4s manually to GitHub.
