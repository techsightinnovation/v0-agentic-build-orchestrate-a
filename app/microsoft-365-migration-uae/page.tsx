import type { Metadata } from "next"
import { ServicePage } from "@/components/service-page"
import { serviceBySlug } from "@/lib/services"

const service = serviceBySlug("microsoft-365-migration-uae")

export const metadata: Metadata = {
  title: service.title,
  description: service.description,
  keywords: [service.keyword],
  alternates: { canonical: `https://www.techsightinnovation.com/${service.slug}` },
  openGraph: {
    title: service.title,
    description: service.description,
    type: "website",
    url: `https://www.techsightinnovation.com/${service.slug}`,
    siteName: "Techsight Innovations",
  },
  twitter: { card: "summary_large_image", title: service.title, description: service.description },
}

export default function Page() {
  return <ServicePage service={service} />
}
