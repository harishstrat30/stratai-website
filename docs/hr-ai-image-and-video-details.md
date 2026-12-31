# HR AI page: details for the two image/video slots

Page: /services/hr-ai-for-manufacturing/ (local). The mockup has two slots that need pictures. Both are filled today with stand-ins; this sheet says exactly what to make to replace them.

## 1. "Team photo with a factory HR team" (Responsible HR AI card, right column)

| | |
|---|---|
| Where | the card next to "How we use AI in HR responsibly", above the three team avatars and the Chandra Kumar quote |
| Shape | 3:2 landscape, 1200 x 800 px (shows about 660 px wide on desktop, full width on a phone) |
| File | WebP, under 150 KB. Save as `public/team/hr-team-factory.webp` |
| Now | a drawn illustration, `public/illustrations/hr-team-factory.svg` |
| Best | a REAL photo: the StratAI team with an HR executive and supervisors at a customer mill (with their consent). This slot is titled "team photo", so a generated picture of invented people must not be presented as the StratAI team. |
| If you want an AI-made picture | use it as an illustration, not a photo: no realistic faces, and keep the alt text starting with "Illustration:". |

Copy-paste prompt for an image tool (Gemini, ChatGPT):

> Flat vector illustration, 3:2 landscape, clean modern editorial style. An Indian spinning mill with a sawtooth roof in the background. In front, an HR executive, a supervisor and a worker stand around a table looking at a tablet that shows a bar chart with one orange bar. On the left, a black wall board lists attendance rows with ticks and one orange row with the number 38. A speech bubble above them is a WhatsApp-style chat. Faces are simple and abstract, no facial detail. Colours only: orange #FD6907, black #000000, grey #5D5E60, off-white #FEFEFE and light greys. No text except the number 38, no logos, no photo realism.

When the file is ready: tell me the file name. I set `WHY.card.photo` in `src/components/service-hr-ai/content.js` to `{ src: '/team/hr-team-factory.webp', alt: '...', width: 1200, height: 800 }`.

## 2. "UC06 · HR Intelligence demo video (20s)" (hero, right column)

| | |
|---|---|
| Where | the hero, right of the headline, with the caption "Watch: HR intelligence for a factory workforce in 20 seconds." |
| What the page does | a click-to-play thumbnail from YouTube; the video plays only after a click |
| Video | 16:9, 20 seconds, uploaded to the StratAI YouTube channel (@strat_ai). Title: "HR AI for manufacturing: HR intelligence in 20 seconds" |
| Thumbnail | 1280 x 720 px, set in YouTube Studio. A frame from the video plus the words "HR intelligence in 20 seconds" in the brand colours. |
| Now | empty on purpose: the hero shows the audit form card, so there is no fake demo |
| To switch on | send me the YouTube link; I put it in `VIDEO.url` in the same content.js |

Shot list and script: see `docs/hr-ai-video-brief.md`. Real footage and real screen recordings only; any numbers on screen marked "sample data".

Optional AI help for the video: an AI tool can make the thumbnail background or an animated title card (prompt for the thumbnail below), but the middle of the video should be a real screen recording of the tool.

> Flat vector illustration, 16:9, dark navy-black background. A simple factory attendance dashboard card with five rows, one highlighted orange, and a phone showing a WhatsApp chat in Tamil script (placeholder lines, no readable text). Bold empty space on the left for a title. Colours only: orange #FD6907, black, grey #5D5E60, off-white #FEFEFE. No people, no logos.
