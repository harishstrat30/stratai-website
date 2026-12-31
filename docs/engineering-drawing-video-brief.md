# 2D-to-3D video: brief for the Engineering Drawing AI page

Written 2026-12-22. The page is ready for this video (see `VIDEO` in `src/components/solution-engineering-drawing/content.js`).
Nobody has recorded it yet, so the hero shows the short audit form for now.

## What the video must be
- About 20 seconds, landscape 16:9, 1080p or higher (the schema says `PT20S`; change `duration` in `schema.js` if it is longer).
- A **real screen recording of the real tool** turning a real drawing (use a drawing you have the right to show, with customer names removed) into a 3D model, dimension sheet and BOM. Do not use a mock-up or an animation that shows output the tool did not produce.
- No voice needed. Add captions as burned-in text so it works muted.

## Shot list (about 20 seconds)
1. 0-3 s: a PDF drawing opens (title card text: "2D drawing in").
2. 3-8 s: the AI marks the views, dimensions and title block.
3. 8-14 s: the 3D model builds from the views.
4. 14-18 s: the dimension sheet and BOM appear; one unclear item is flagged.
5. 18-20 s: an engineer clicks approve. End card: StratAI logo and stratai.io.

## YouTube fields
- **Title (under 70 characters):** 2D to 3D CAD Conversion with AI | Engineering Drawing AI | StratAI
- **Description:**
  Engineering drawing AI reads a 2D drawing and drafts the 3D CAD model, dimension sheet and bill of materials. A qualified engineer checks every output before it is used.
  Free half-day AI audit for Indian manufacturers: https://stratai.io/solutions/engineering-drawing-ai/
  Built in Coimbatore by StratAI.
- **Thumbnail:** 1280x720, a clear frame of the 3D model next to the 2D drawing, with no extra text (the page uses this thumbnail as its social image).
- **Playlist / tags:** engineering drawing AI, 2D to 3D CAD conversion, BOM extraction, AI for manufacturing, Coimbatore.

## When it is uploaded
Give the YouTube link. Then in `content.js` set `VIDEO.url`, and in `schema.js` set `uploadDate` to the real upload date.
The hero then shows the video, the video markup is added, and the social image becomes the video thumbnail.
