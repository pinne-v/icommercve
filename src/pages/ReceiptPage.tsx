import { useRef, useState } from 'react'
import { ArrowLeft, Check, Copy, Download } from 'lucide-react'
import html2canvas from 'html2canvas'
import { formatDate } from '../data'
import type { PageProps, Receipt } from '../types'

interface ReceiptPageProps extends PageProps { receipt: Receipt | null }

export default function ReceiptPage({ navigate, receipt }: ReceiptPageProps) {
  const receiptRef = useRef<HTMLElement>(null)
  const [toast, setToast] = useState('')
  const data = receipt
  const rows = data ? data.orderType === 'Edit Foto'
    ? [
      ['Tanggal order', formatDate(data.orderDate)],
      ['Username', `@${data.username.replace(/^@/, '')}`],
      ['Akun lain', data.alternateAccount],
      ['Chara/muse', data.muse],
      ['Warna', data.color],
      ['Ukuran', data.size],
      ['Jenis edit', data.photoEditTypes.join(', ')],
      ['Jumlah grid', data.gridCount],
      ['Detail request', data.notes],
      ['Referensi', data.referenceLink || '-'],
      ['Inrush', data.inrush || '-'],
    ]
    : [
      ['Tanggal order', formatDate(data.orderDate)],
      ['Username', `@${data.username.replace(/^@/, '')}`],
      ['Akun lain', data.alternateAccount],
      ['Chara/muse', data.muse],
      ['Durasi', data.videoDuration],
      ['Lagu (menit/detik)', data.songCut],
      ['Jenis video', data.videoTypes.join(', ')],
      ['Konsep', data.videoConcept],
      ['Rasio video', data.videoRatio],
      ['Detail request', data.notes],
      ['Referensi', data.referenceLink || '-'],
      ['Inrush', data.inrush || '-'],
    ] : []
  const receiptTitle = data?.orderType === 'Edit Video' ? 'FORMAT VIDEO' : 'FORMAT EDIT FOTO'
  const receiptCode = data ? data.receiptCode ?? `RC-${data.orderId.replace(/^IC-/, '')} - @i.commercve` : ''
  const copyText = data ? `${receiptCode}\n${receiptTitle}\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}` : ''

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(copyText)
      notify('Teks struk disalin')
    } catch { notify('Clipboard tidak tersedia di browser ini') }
  }
  const save = async () => {
    if (!receiptRef.current) return
    try {
      const canvas = await html2canvas(receiptRef.current, { backgroundColor: '#ffffff', scale: 4, useCORS: true })
      const link = document.createElement('a')
      link.download = `${data?.orderId ?? 'icommercve-struk'}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      notify('Struk tersimpan sebagai PNG')
    } catch { notify('Struk gagal disimpan. Coba lagi.') }
  }

  if (!data) return <main className="receipt-page page-enter"><header className="order-brand">@ commercve · 2025</header><div className="order-title-row"><button className="icon-button back-button" aria-label="Kembali ke formulir" onClick={() => navigate('/order-form')}><ArrowLeft size={20} /></button><h1>ORDER FORM</h1></div><section className="empty-receipt"><p>Belum ada data pesanan.</p><button className="receipt-action primary" onClick={() => navigate('/order-form')}>EDIT</button></section><footer className="subpage-footer">@ commercve · 2025</footer></main>

  return (
    <main className="receipt-page page-enter">
      <header className="order-brand">@ commercve · 2025</header>
      <div className="order-title-row"><button className="icon-button back-button" aria-label="Kembali ke formulir" onClick={() => navigate('/order-form')}><ArrowLeft size={20} /></button><h1>{data.orderType === 'Edit Video' ? 'VIDEO FORM' : 'FOTO FORM'}</h1></div>
      <section className="receipt-card" ref={receiptRef}>
        <p className="receipt-code">{receiptCode}</p>
        <h2>{receiptTitle}</h2>
        <div className="receipt-fields">{rows.map(([label, value]) => <div className="receipt-field" key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>
      <div className="receipt-actions"><button className="receipt-action primary" onClick={save}><Download size={16} /> SIMPAN</button><button className="receipt-action primary" onClick={() => navigate('/order-form')}>EDIT</button><button className="receipt-action primary" onClick={copy}><Copy size={16} /> SALIN TEXT</button></div>
      <footer className="subpage-footer">@ commercve · 2025</footer>
      {toast && <div className="toast" role="status"><Check size={15} />{toast}</div>}
    </main>
  )
}
