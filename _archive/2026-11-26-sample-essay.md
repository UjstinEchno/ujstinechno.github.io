---
title: "Sample essay"
date: 2026-11-26
type: essay
# Optional: shown on the writing page instead of the first paragraph
summary: "A sample essay. Essays get their own page; the writing page shows only this summary and a link."
# Optional: file in assets/img/ that appears beside the cursor when hovering this post on the homepage
image: studio.jpg
---
This is the first paragraph of a sample essay. Anything with `type: essay` in its header is listed on the writing page as a title, a short summary and a link, and is read on its own page.

## Headings

Use `##` for section headings. Paragraphs, lists, links and block quotes all work as you would expect.

> A block quote is styled with a red rule on the left.

## Images and audio

An image from `assets/img/`:

![Studio]({{ '/assets/img/studio.jpg' | relative_url }})

Audio is plain HTML. Put the file in `assets/audio/` and add a line like this:

~~~html
<audio controls src="/assets/audio/your-recording.mp3"></audio>
~~~

Delete this file when you no longer need it.
