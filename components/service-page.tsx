import Link from "next/link"
import { SERVICES, type Service } from "@/lib/services"

const WA = "https://wa.me/971504827314"
const EMAIL = "mailto:aadnan@techsightinnovation.com"

export function ServicePage({ service }: { service: Service }) {
  const url = `https://www.techsightinnovation.com/${service.slug}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.h1,
        description: service.description,
        url,
        provider: { "@id": "https://www.techsightinnovation.com/#organization" },
        areaServed: ["Sharjah", "Dubai", "United Arab Emirates"],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Techsight Innovations", item: "https://www.techsightinnovation.com" },
          { "@type": "ListItem", position: 2, name: service.h1, item: url },
        ],
      },
    ],
  }
  const others = SERVICES.filter((s) => s.slug !== service.slug)
  return (
    <div className="bg-[#F5F4F0] text-[#111] min-h-screen font-sans antialiased">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-4xl mx-auto">
          <p className="text-[11px] tracking-widest text-black/40 uppercase">
            <Link href="/" className="hover:text-black/70">Techsight Innovations</Link> · Sharjah, UAE
          </p>
          <h1 className="mt-5 text-4xl md:text-6xl font-light tracking-tight leading-[1.05]">{service.h1}</h1>
          <p className="mt-8 text-base md:text-lg text-black/60 leading-relaxed">{service.intro}</p>
          <p className="mt-6 text-sm text-black/45 leading-relaxed">
            We are an AI company and 80% of our work is done by AI — even this page was prepared by our AI agent and reviewed by Shaikh.
          </p>

          <h2 className="mt-16 text-2xl md:text-3xl font-light tracking-tight">What is included</h2>
          <ul className="mt-6 space-y-3">
            {service.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm md:text-base text-black/60 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-black/30 shrink-0" />{p}
              </li>
            ))}
          </ul>

          <div className="mt-14 rounded-2xl border border-black/10 bg-white p-8">
            <h2 className="text-2xl font-light tracking-tight">Talk to Techsight</h2>
            <p className="mt-3 text-sm text-black/50 leading-relaxed">
              January terms: audits and PDFOffice 100% upfront; AI implementation 60% upfront, 40% on delivery.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={WA} data-track="service_whatsapp_click" data-track-service={service.slug} className="px-5 py-3 rounded-xl bg-[#111] text-white text-sm tracking-wide">WhatsApp Techsight</a>
              <a href={EMAIL} data-track="service_email_click" data-track-service={service.slug} className="px-5 py-3 rounded-xl border border-black/15 text-sm tracking-wide">aadnan@techsightinnovation.com</a>
              <Link href="/contact" data-track="service_contact_link_click" data-track-service={service.slug} className="px-5 py-3 rounded-xl border border-black/15 text-sm tracking-wide">Contact form</Link>
            </div>
          </div>

          <h2 className="mt-16 text-2xl md:text-3xl font-light tracking-tight">Frequently asked questions</h2>
          <div className="mt-6 space-y-6">
            {service.faqs.map((f) => (
              <div key={f.q} className="border-t border-black/[0.08] pt-6">
                <h3 className="text-base font-normal">{f.q}</h3>
                <p className="mt-2 text-sm text-black/55 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-2xl md:text-3xl font-light tracking-tight">Other Techsight services</h2>
          <ul className="mt-6 grid md:grid-cols-2 gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="block rounded-xl border border-black/[0.08] bg-white px-5 py-4 text-sm text-black/60 hover:text-black">
                  {s.h1}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-xs text-black/30">
            Techsight Innovations FZE LLC · Sharjah Publishing City Free Zone, UAE ·{" "}
            <a href="https://pdfoffice.techsightinnovation.com" className="underline">PDFOffice free PDF tools</a>
          </p>
        </div>
      </main>
    </div>
  )
}
