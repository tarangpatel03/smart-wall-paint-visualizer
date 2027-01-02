import { HighlightWord } from "@/components/ui";
import { LEGAL_UPDATED, PRIVACY_SECTIONS, TERMS_ITEMS } from "@/constants";

const Terms = () => (
  <div className="page-container pt-6 pb-16 md:pt-8 md:pb-[72px]">
    <article className="flex max-w-[720px] flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-h3 md:text-h2">
          Terms and <HighlightWord tone="butter">Privacy</HighlightWord>
        </h1>
        <p className="text-body-sm text-ink-muted">
          Last updated: {LEGAL_UPDATED}
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="font-display text-h5">Terms of use</h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-ink-soft">
          {TERMS_ITEMS.map((item) => (
            <li key={item.title}>
              <b className="font-bold text-ink">{item.title}</b> {item.body}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="font-display text-h5">Privacy</h2>
        {PRIVACY_SECTIONS.map((section) => (
          <div key={section.title} className="flex flex-col gap-2">
            <h3 className="text-body font-bold">{section.title}</h3>
            <ul className="flex list-disc flex-col gap-2 pl-5 text-body text-ink-soft">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </article>
  </div>
);

export default Terms;
