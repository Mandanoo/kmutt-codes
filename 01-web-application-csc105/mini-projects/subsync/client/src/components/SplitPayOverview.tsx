const toneClasses = {
      green : {
            border: "border-[#2C9A68]/55",
            amount: "text-accent-lime",
            badge: "bg-[#2C9A68]/20 text-accent-lime"
      },
      amber: {
            border: "border-[#B59B28]/55",
            amount: "text-accent-amber",
            badge: "bg-[#B59B28]/20 text-accent-amber"
      }
} as const;

type SplitPayment = {
      service: string;
      members: string;
      share: string;
      amount: string;
      tone: "green" | "amber";
      state: string;
};

type SplitPaymentCardProps = {
      item: SplitPayment;
}

export function SplitPayOverview({ item }: SplitPaymentCardProps) {
      const tone = toneClasses[item.tone];

      return (
            <article
                  className={`rounded-[18px] border ${tone.border} bg-[#0d1f36]/80 backdrop-blur-xl px-4 py-4 shadow-soft transition hover:-translate-y-0.5 cursor-pointer sm:px-5 sm:py-5`}
                  >
                        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                              <div>
                                    <h3 className="text-[1.4rem] leading-none text-white sm:text-[2rem]">{item.service}</h3>
                                    <p className="mt-2 text-sm text-slate-300/80 sm:text-base">
                                          {item.members} &middot; {item.share}
                                    </p>
                              </div>
                              <span className={`self-start rounded-full px-3 py-1 text-sm font-semibold ${tone.badge}`}>{item.state}</span>
                        </div>
                        <div className={`mt-5 text-[1.6rem] font-semibold leading-none sm:mt-8 sm:text-[2rem] ${tone.amount}`}>{item.amount}</div>
            </article>
      );
}
