export default function ServiceDetail({ service, onBack, whatsapp }) {
  const message = encodeURIComponent(`Hello, I'd like to enquire about ${service.name}.`)

  return (
    <main className="detail-page" id="top">
      <section className="detail-hero">
        <button className="back-link" type="button" onClick={onBack}>
          ← Back to services
        </button>

        <p className="eyebrow">
          <span /> {service.category}
        </p>

        <div className="detail-title-row">
          <span className="detail-icon">{service.icon}</span>
          <h1>{service.name}</h1>
        </div>

        <p className="detail-lede">{service.fullDescription || service.shortDescription}</p>

        <a
          className="button button-primary"
          href={`https://wa.me/${whatsapp}?text=${message}`}
          target="_blank"
          rel="noreferrer"
        >
          Enquire on WhatsApp <span>↗</span>
        </a>
      </section>
    </main>
  )
}
