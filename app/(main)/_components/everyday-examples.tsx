const examples = [
  {
    who: 'Clinics & pharmacies',
    before: 'You find out a medicine is out of stock when a patient asks for it.',
    after: 'Stock updates as items are dispensed, with an alert before you drop below two weeks of supply.',
  },
  {
    who: 'NGOs',
    before: 'The donor report takes two weeks of copying numbers from field spreadsheets.',
    after: 'Field officers submit from a phone and the report builds itself overnight.',
  },
  {
    who: 'Schools',
    before: 'Fees are tracked in a notebook and three different Excel files.',
    after: 'One record per student — see who has paid, and who has not, in seconds.',
  },
  {
    who: 'Businesses & SACCOs',
    before: 'Nobody is sure which branch or product actually makes money.',
    after: 'Sales, costs, and margins by branch, product, and week on one dashboard.',
  },
  {
    who: 'Government',
    before: 'The same figure is different in every department’s file.',
    after: 'One shared source of truth that every department reads from, with the right access.',
  },
  {
    who: 'Any team',
    before: 'Only one person knows where the files are — and they are on leave.',
    after: 'Data lives in a secure, backed-up system, not on one person’s laptop.',
  },
] as const;

export default function EverydayExamples() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {examples.map((item) => (
        <div
          key={item.who}
          className="flex min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-blue)]">{item.who}</p>
          <p className="mt-3 text-base font-semibold leading-snug text-[var(--foreground)]">{item.before}</p>
          <div className="mt-4 border-t border-[var(--border)] pt-4">
            <p className="text-xs font-semibold text-[var(--muted)]">With Metis</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.after}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
