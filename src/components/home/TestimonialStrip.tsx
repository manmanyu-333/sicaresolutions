import { clientQuotes } from "@/content/testimonials";

function initials(name: string, place: string) {
  const compact = name.replace(/[^A-Za-z]/g, "");
  if (name.length <= 3 && name === name.toUpperCase()) return name.slice(0, 2);
  const placeInitial = place.replace(/[^A-Za-z]/g, "")[0] ?? "";
  return `${compact[0] ?? ""}${placeInitial}`.toUpperCase();
}

function QuoteList({ copy }: { copy: string }) {
  return (
    <ul className="ticker-seq" aria-hidden={copy === "b" ? true : undefined}>
      {clientQuotes.map((item, index) => (
        <li key={`${copy}-${item.id}`} className={`ticker-card ticker-card-${index % 4}`}>
          <span className="ticker-mark" aria-hidden="true">
            “
          </span>
          <blockquote>
            <p>{item.quote}</p>
          </blockquote>
          <footer>
            <span className="ticker-mono" aria-hidden="true">
              {initials(item.name, item.place)}
            </span>
            <span>
              {item.name} ({item.place})
            </span>
          </footer>
        </li>
      ))}
    </ul>
  );
}

export function TestimonialStrip() {
  return (
    <div className="ticker" tabIndex={0} aria-label="Kind words from families">
      <div className="ticker-track">
        <QuoteList copy="a" />
        <QuoteList copy="b" />
      </div>
    </div>
  );
}
