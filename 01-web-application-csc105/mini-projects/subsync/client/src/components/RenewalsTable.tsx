type Renewal = {
      service: string;
      cost: string;
      costNote: string;
      nextBilling: string;
      billingNote: string;
      daysUntilBilling: number;
      status: string;
      tone: "amber" | "green" | "violet" | "coral";
};

type RenewalsTableProps = {
      renewals: Renewal[];
};

const getRowToneClass = (daysUntilBilling: number) => {
      if (daysUntilBilling <= 3) return "bg-red-500/25 hover:bg-red-500/35";
      if (daysUntilBilling <= 7) return "bg-amber-400/25 hover:bg-amber-400/35";
      if (daysUntilBilling <= 30) return "bg-slate-500/22 hover:bg-slate-500/32";
      return "bg-slate-500/18 hover:bg-slate-500/28";
};

export function RenewalsTable({ renewals }: RenewalsTableProps) {
      return (
            <div className="overflow-x-auto overflow-y-hidden rounded-[22px] border border-slate-400/20 bg-white/[0.035] backdrop-blur-xl shadow-soft">
                        <table className="w-full min-w-[560px] border-collapse sm:min-w-full">
                              <thead className="bg-[#162840]/90 text-left">
                                    <tr className="font-display text-sm uppercase tracking-[0.06em] text-slate-200/85 sm:text-[1.1rem]">
                                          <th className="px-4 py-4 font-medium whitespace-nowrap sm:px-7 sm:py-5">Service</th>
                                          <th className="px-4 py-4 font-medium whitespace-nowrap sm:px-7 sm:py-5">Cost</th>
                                          <th className="px-4 py-4 font-medium whitespace-nowrap sm:px-7 sm:py-5">Next Billing</th>
                                          <th className="px-4 py-4 font-medium whitespace-nowrap sm:px-7 sm:py-5">Status</th>
                                    </tr>
                              </thead>
                              <tbody>
                                    {renewals.map((renewal) => (
                                          <tr
                                                key={renewal.service}
                                                className={`border-t border-white/10 transition cursor-pointer ${getRowToneClass(renewal.daysUntilBilling)}`}
                                          >
                                                <td className="px-4 py-4 text-base text-white sm:px-7 sm:text-[1.15rem]">{renewal.service}</td>
                                                <td className="px-4 py-4 sm:px-7">
                                                      <div className="text-base font-semibold text-white sm:text-[1.1rem]">{renewal.cost}</div>
                                                      <div className="text-xs text-white sm:text-sm">{renewal.costNote}</div>
                                                </td>
                                                <td className="px-4 py-4 sm:px-7">
                                                      <div className="text-base font-semibold text-white sm:text-[1.1rem]">{renewal.nextBilling}</div>
                                                      <div className="text-xs text-white sm:text-sm">{renewal.billingNote}</div>
                                                </td>
                                                <td className="px-4 py-4 text-base font-semibold text-white sm:px-7 sm:text-[1.1rem]">
                                                      {renewal.status}
                                                </td>
                                          </tr>
                                    ))}
                              </tbody>
                        </table>
            </div>
      );
}
