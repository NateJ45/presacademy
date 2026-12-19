# Pictures for the Site Guide

The guides are written pages and pictures only. There are no video clips (decided 2026-12-19).
A picture earns its place when words alone would leave someone hunting for a button; most pages need
none. The pictures and the marks on them are listed in `src/sanity/guides/shots.ts`.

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

Each shot must close what the last one opened: take two from the same screen one at a time, by adding
the key to the command. Crop `offering-status` to the box itself and cut a half-shown card off
`quick-update-tiles` before placing the marks.
