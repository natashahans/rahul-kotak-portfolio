import type { Testimonial } from "@/lib/content";

export default function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const visible = testimonials.filter((item) => item.quote).slice(0, 3);
  return (
    <section className="testimonial-section" aria-labelledby="testimonial-title">
      <header><p>Client perspective</p><h2 id="testimonial-title">Trusted to carry the idea through.</h2></header>
      <div className="testimonial-grid">
        {visible.map((item, index) => (
          <blockquote key={`${item.name}-${index}`}>
            <p>“{item.quote}”</p>
            <footer>{item.name}<span>{item.role} · {item.company}</span></footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
