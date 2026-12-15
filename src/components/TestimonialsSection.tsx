import type { PageCopy } from "@/lib/content";
import type { Testimonial } from "@/lib/content";

export default function TestimonialsSection({ testimonials, copy }: { testimonials: Testimonial[]; copy: PageCopy }) {
  const visible = testimonials.filter((item) => item.quote);
  return (
    <section className="testimonial-section" aria-labelledby="testimonial-title">
      <header><p>{copy.testimonialsLabel}</p><h2 id="testimonial-title">{copy.testimonialsHeading}</h2></header>
      <div className="testimonial-grid">
        {visible.map((item, index) => (
          <blockquote key={`${item.name}-${index}`}>
            <p>“{item.quote}”</p>
            <footer>{item.name}<span>{[item.role, item.company].filter(Boolean).join(" · ")}</span></footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
