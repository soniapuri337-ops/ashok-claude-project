import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { askForm, home, site } from "@/data/site";
import { Reveal, SectionHead } from "@/components/Primitives";
import { Modal } from "@/components/Modal";

export function CpaQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const item = openIndex === null ? null : home.cpa.items[openIndex]!;

  const close = () => {
    setOpenIndex(null);
    setSent(false);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!item) return;
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();
    const body = [
      `Question: ${item.q}`,
      "",
      `Reply to: ${email}`,
      "",
      note ? `Notes: ${note}` : "Notes: none given",
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Question from the website: ${item.q}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="section bg-mist">
      <div className="container-site">
        <SectionHead eyebrow={home.cpa.eyebrow} heading={home.cpa.heading} line={home.cpa.line} />

        <ul className="mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {home.cpa.items.map((q, n) => (
            <Reveal as="li" key={q.q} delay={(n % 3) * 0.05} className="h-full">
              <button type="button" onClick={() => setOpenIndex(n)} className="cpa-cell">
                <span className="cpa-num">{String(n + 1).padStart(2, "0")}</span>
                <span className="cpa-q">{q.q}</span>
                <span className="cpa-go">
                  Read this
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <Modal open={item !== null} onClose={close} title={item?.q ?? ""} eyebrow={askForm.eyebrow}>
        {item ? (
          <>
            <p className="prose-line mt-5 text-[15.5px]">{item.detail}</p>

            {sent ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-7 border-t border-line pt-6 text-[15.5px] text-ink"
              >
                {askForm.sent}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-7 border-t border-line pt-6">
                <p className="text-[14.5px] text-inkSoft">{askForm.line}</p>

                <div className="mt-5">
                  <label htmlFor="ask-email" className="label">
                    {askForm.emailLabel}
                  </label>
                  <input
                    id="ask-email"
                    name="email"
                    type="email"
                    required
                    aria-required="true"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder={askForm.emailPlaceholder}
                    className="field"
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="ask-note" className="label">
                    {askForm.noteLabel}
                  </label>
                  <textarea
                    id="ask-note"
                    name="note"
                    rows={3}
                    placeholder={askForm.notePlaceholder}
                    className="field resize-none"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">
                    {askForm.submit}
                  </button>
                  <button type="button" onClick={close} className="btn btn-ghost w-full sm:w-auto">
                    {askForm.cancel}
                  </button>
                </div>
              </form>
            )}
          </>
        ) : null}
      </Modal>
    </section>
  );
}
