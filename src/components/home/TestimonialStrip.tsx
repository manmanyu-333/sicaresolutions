import { testimonials, type Testimonial } from "@/content/testimonials";

function isQuote(item: Testimonial): item is Extract<Testimonial, { type: "quote" }> {
  return item.type === "quote";
}

const quotes = testimonials.filter(isQuote);

function QuoteList({ copy }: { copy: string }) {
  return (
    <ul className="ticker-seq" aria-hidden={copy === "b" ? true : undefined}>
      {quotes.map((item) => (
        <li key={`${copy}-${item.id}`} className="ticker-card">
          <blockquote>
            <p>“{item.quote}”</p>
          </blockquote>
          <footer>
            {item.name}
            {item.place ? `, ${item.place}` : ""}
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
