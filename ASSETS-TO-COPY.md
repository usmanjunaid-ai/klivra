# Media for the two portfolio projects

The two project pages (`/work/ai-customer-support-agent` and `/work/ai-outbound-system`) use the SAME file paths as
your personal portfolio site. Copy these folders from the portfolio's `public/` into this project's `public/` and
everything lights up. Any file that is missing is hidden automatically (cards fall back to an illustrative preview),
so nothing breaks in the meantime.

    public/images/projects/ai-outbound-system/
        overview.png  full-architecture.png  all-leads.png  review-queue.png  run-pipeline.png
    public/images/projects/ai-customer-support-agent/
        routing-trace-chat.png  full-architecture.png  empty-state-chat.png  refund-policy-chat.png  order-tracking-chat.png
    public/images/ai-outbound-demo-video.mp4
    public/images/ai-customer-support-demo-video.mp4
    public/demo/outbound-dashboard/        (the whole built mock dashboard, with index.html)
    public/demo/ai-support-dashboard/      (the whole built mock chat UI, with index.html)

GitHub buttons: set `repoUrl` on each project in `src/lib/projects.js`. The button appears once it is not empty.
Delete this file before you deploy if you like; it is not used by the site.
