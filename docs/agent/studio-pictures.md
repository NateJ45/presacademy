# Pictures for the Site Guide

**The recorded clips are gone (2026-12-19).** Six short clips showed the Studio as it was before its
new interface. Nathan decided the guides are written pages and pictures only, so the clips, their
captions and posters, and the scripts that recorded them were removed. `src/sanity/guides/videos.ts`
stays as an empty list because the shared kit still imports it. The shared recorder
(`tools/tutorial-videos/record.mjs`) belongs to the starter and is left alone.

The six pictures in `src/sanity/guides/shots.ts` also predate the new interface. They are to be
retaken when the guides are rewritten (`docs/agent/guide-audit.md`).

## Sample data

The Academy's real dataset holds few courses, terms and people, and a picture must never carry a real
person. Run the capture script with the sample-data module preloaded: `tools/studio-media/sample-data.mjs`
answers the Studio's reads from `tools/studio-media/sample-data.json` (an invented teacher, three
courses, two terms, two events and a notice), and nothing is sent to Sanity for them. Edit that JSON to
change what a picture shows.

## Take the pictures

`tools/guide-shots/capture.mjs` makes the Site Guide's screenshots from
`tools/guide-shots/shots.json` (desk) and `phone.json` (a narrow screen), with the same sample
data. It prints the entry for `src/sanity/guides/shots.ts`; write the alt text yourself.

```
node --import ./tools/studio-media/sample-data.mjs tools/guide-shots/capture.mjs --serve
node --import ./tools/studio-media/sample-data.mjs tools/guide-shots/capture.mjs --config tools/guide-shots/phone.json --serve
```
