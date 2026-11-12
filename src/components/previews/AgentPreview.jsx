import { Inbox, GitBranch, Bot, Ticket, UserCheck } from 'lucide-react'

const STEPS = [
  { Icon: Inbox, label: 'Customer request', detail: '"Where is my order?"' },
  { Icon: GitBranch, label: 'Intent classification', detail: 'Classified as: order status' },
  { Icon: Bot, label: 'Automated response', detail: 'Retrieves the relevant order information and drafts a reply' },
  { Icon: Ticket, label: 'Order and ticket management', detail: 'Ticket created or updated in the database' },
  { Icon: UserCheck, label: 'Human escalation', detail: 'Passed to your team when a person is needed' },
]

// Illustrative workflow: classification, response, tickets, escalation.
export default function AgentPreview() {
  return (
    <div className="h-full overflow-hidden bg-white p-5 text-[#1B2420]">
      <p className="label text-[#6B746E]">Support flow</p>
      <ol className="mt-3.5">
        {STEPS.map(({ Icon, label, detail }, i) => (
          <li key={label} className="relative flex gap-4 pb-4 last:pb-0">
            {i < STEPS.length - 1 && <span className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-px bg-[#D9DDD8]" aria-hidden="true" />}
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#101613] bg-[#D5F25C] text-[#101613]">
              <Icon size={17} strokeWidth={1.75} />
            </span>
            <div className="pt-0.5">
              <p className="text-[14px] font-semibold">{label}</p>
              <p className="text-[13px] leading-[1.5] text-[#5A635D]">{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
