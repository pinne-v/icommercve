import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { services } from '../data'
import type { PageProps } from '../types'

interface PriceListPageProps extends PageProps {
  onSelectService: (serviceName: string) => void
}

const screenshotPrice = (amount: number) => `Rp.${amount.toLocaleString('id-ID')}`

function getPriceLines(service: (typeof services)[number]) {
  if (service.name === 'Bio Instagram') return [screenshotPrice(service.packages[0].price ?? 0)]

  const lines = service.packages.map((option) => `${option.label} : ${screenshotPrice(option.price ?? 0)}`)
  const rush = service.packages.find((option) => option.rush !== undefined)
  if (rush) lines.push('inrush tax :', service.rushLabel ?? `${rush.label.replace(/\s/g, '')}/Rp.${rush.rush?.toLocaleString('id-ID')}`)
  return lines
}

export default function PriceListPage({ navigate, onSelectService }: PriceListPageProps) {
  const [page, setPage] = useState(0)
  const grouped = services.filter((service) => service.page === page + 1)
  if (page === 0) grouped.push(services.find((service) => service.name === 'Puzzle Theme')!)

  return (
    <main className="price-page page-enter">
      <header className="price-brand">@ commercve · 2025</header>
      <div className="price-banner"><button className="icon-button back-button" aria-label="Kembali ke menu utama" onClick={() => navigate('/')}><ArrowLeft size={20} /></button><h1>PRICE LIST</h1></div>
      <p className="price-intro">WHAT CAN WE CREATE FOR YOU?<br />From simple edits to custom visual projects<br />find the right service for your next idea.</p>
      <div className="price-content" key={page}>
        <div className={`price-grid price-grid-${page + 1}`}>
          {grouped.map((service, index) => (
            <article className={`price-card price-card-${index + 1}`} key={`${service.name}-${index}`}>
              <h2>{service.name}</h2>
              <div className="price-lines">{getPriceLines(service).map((line, lineIndex) => <span key={`${line}-${lineIndex}`}>{line}</span>)}</div>
              <button className="price-card-order" onClick={() => { onSelectService(service.name); navigate('/order-form') }} aria-label={`Order ${service.name}`}><ArrowUpRight size={15} /></button>
            </article>
          ))}
        </div>
      </div>
      {page < 2 && <button className="next-button" onClick={() => setPage(page + 1)}><span>NEXT</span><span className="next-arrow"><ArrowRight size={17} /></span></button>}
      <footer className="subpage-footer">@ commercve · 2025</footer>
    </main>
  )
}
