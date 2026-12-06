import type { CSSProperties } from "react";
import { testimonials, type Testimonial } from "@/content/testimonials";

function isQuote(item: Testimonial): item is Extract<Testimonial, { type: "quote" }> {
  return item.type === "quote";
}

const quotes = testimonials.filter(isQuote);

export function TestimonialStrip() {
  return (
    <ul className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {quotes.map((item, index) => (
        <li
          key={item.id}
          className="stagger-rise flex min-h-full flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_rgb(64_51_79_/_0.06)]"
          style={{ "--i": index } as CSSProperties}
        >
          <blockquote className="text-[1.2rem] font-bold leading-[1.45] text-purple">
            <p>“{item.quote}”</p>
          </blockquote>
          <footer className="mt-5 text-[16px] leading-normal text-purple/80">
            {item.name}
            {item.place ? `, ${item.place}` : ""}
          </footer>
        </li>
      ))}
    </ul>
  );
}
