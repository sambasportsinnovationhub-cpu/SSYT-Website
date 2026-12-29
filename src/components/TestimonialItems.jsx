import { TESTIMONIALS } from "../data/testimonials";

// The slides inside an `.owl-carousel.testimonial-carousel`. The parent page
// owns the carousel wrapper and its useOwlCarousel() call.
function TestimonialItems() {
  return TESTIMONIALS.map(({ name, role, photo, quote }) => (
    <div className="testimonial-item text-center" key={name}>
      <img
        loading="lazy"
        src={photo}
        alt={`Portrait of ${name}, ${role}`}
        width={100}
        height={100}
        className="testimonial-avatar rounded-circle mx-auto mb-4"
        style={{ width: 100, height: 100, objectFit: "cover" }}
      />
      <div className="testimonial-text rounded text-center p-4">
        <p>
          {quote.map((part, i) => (
            <span key={i} lang={part.lang}>{part.text}</span>
          ))}
        </p>
        {/* h3 styled as h5, so headings don't skip a level under the section h2. */}
        <h3 className="h5 mb-1">{name}</h3>
        <span className="fst-italic">{role}</span>
      </div>
    </div>
  ));
}

export default TestimonialItems;
