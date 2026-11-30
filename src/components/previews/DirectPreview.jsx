import { CheckCheck } from 'lucide-react'
import { DIRECT } from '../../lib/directContent.js'

// Static card artwork for the Direct Order Agent: the first messages of the real order, and the kitchen ticket it ends in.
// Content comes from DIRECT.demo in lib/directContent.js, so the card and the /direct page never disagree.
const { chat, ticket: T, contact, status } = DIRECT.demo

export default function DirectPreview() {
  return (
    <div className="flex h-full w-full overflow-hidden bg-saffron-soft text-[#111b21]">
      <div className="flex w-[58%] shrink-0 flex-col bg-chat-bg">
        <div className="flex items-center gap-2 bg-[#0b3d2e] px-3 py-2 text-white">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15 text-[0.7rem] font-semibold">R</span>
          <span className="leading-tight">
            <span className="block text-[0.78rem] font-semibold">{contact}</span>
            <span className="block text-[0.62rem] text-white/70">{status}</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 overflow-hidden px-2.5 py-3 text-[0.72rem] leading-snug">
          {chat.slice(0, 5).map((m, i) =>
            m.from === 'user' ? (
              <p key={i} className="max-w-[88%] self-end rounded-[8px] rounded-tr-[2px] bg-chat-out px-2 py-1 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                {m.text}
                <CheckCheck size={12} className="ml-1 inline text-[#53bdeb]" aria-hidden="true" />
              </p>
            ) : (
              <p key={i} className="max-w-[88%] self-start rounded-[8px] rounded-tl-[2px] bg-white px-2 py-1 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]">
                {m.text}
              </p>
            ),
          )}
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center p-3">
        <div className="slip w-full max-w-[11rem] rotate-[1.4deg]">
          <div className="slip-inner mono px-3 pb-4 pt-3 text-[0.64rem] leading-[1.5] text-ink">
            <p className="flex justify-between"><b>{T.id}</b><span>{T.time}</span></p>
            <p className="text-mute">{T.via}</p>
            <hr className="my-2 border-0 border-t border-dashed border-ink/40" />
            {T.items.map((x) => <p key={x}>{x}</p>)}
            <hr className="my-2 border-0 border-t border-dashed border-ink/40" />
            <p>{T.address}</p>
            <p className="mt-1 flex justify-between"><b>{T.pay}</b><b>{T.total}</b></p>
          </div>
        </div>
      </div>
    </div>
  )
}
