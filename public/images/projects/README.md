# Project proof (screenshots, GIFs, repo links)

Each project's "Proof" section on its detail page is driven by the
`proof` field in `src/data/projects.js`. It renders nothing until you
fill it in — no broken layout, no empty section — so you can ship this
now and populate it as you get assets.

## 1. Repo link

Set `proof.repoUrl` to the GitHub URL for that project. Make sure the
repo has a clean README before you link it — that's often the first
thing a client or recruiter clicks.

```js
proof: {
  repoUrl: "https://github.com/yourname/ai-outbound-system",
  ...
}
```

## 2. Screenshots / GIFs / recordings

Add files to:

    public/images/projects/ai-outbound-system/
    public/images/projects/ai-customer-support-agent/

Then reference them in `proof.media` in `projects.js` — each entry needs
a `type` (`"image"`, `"gif"`, or `"video"`), a `src` path starting with
`/images/projects/...`, and a short `caption`:

```js
proof: {
  repoUrl: "https://github.com/yourname/ai-outbound-system",
  media: [
    { type: "image", src: "/images/projects/ai-outbound-system/scored-lead.png", caption: "A scored lead with reasoning (redacted)" },
    { type: "gif", src: "/images/projects/ai-outbound-system/langgraph-run.gif", caption: "LangGraph run trace in LangSmith" },
  ],
}
```

Commented-out example entries matching this format are already sitting
in `projects.js` next to each project — uncomment and edit them once you
have the real files, or add your own.

## What to actually capture

For the **AI Outbound System**:
- A redacted screenshot of a scored lead (HOT/WARM/COLD + the reasoning
  behind the score)
- A GIF or short recording of the LangGraph run in LangSmith — this
  shows the graph actually executing, not just its diagram
- Optionally: a terminal recording of the pipeline processing a batch
  of leads end to end

For the **AI Customer Support Agent**:
- A redacted screenshot or GIF of a real conversation being classified
  and routed to the right domain agent
- A Streamlit demo recording — a query going in, a routed response
  coming out

## Redacting real output

If a screenshot has real names, emails, or company data in it, blur or
black those out before adding the file — the point is to prove the
system works, not to expose anyone's data.

## Recording GIFs/screen recordings

Any screen recorder works (QuickTime, OBS, ScreenToGif, etc.) — export
as `.gif` for something short and looping, or `.mp4`/`.webm` (use
`type: "video"`) for anything longer than a few seconds, since video
files compress far better than GIF for longer clips.