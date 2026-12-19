import { ArrowLeft, ArrowUpRight, Clock3, MessageCircle, RefreshCw } from 'lucide-react'
import type { PageProps } from '../types'

export default function InfoPage({ navigate }: PageProps) {
  return (
    <main className="info-page page-enter">
      <header className="subpage-header"><button className="icon-button back-button" aria-label="Kembali ke menu utama" onClick={() => navigate('/')}><ArrowLeft size={18} /></button><a className="wordmark" href="/" onClick={(event) => { event.preventDefault(); navigate('/') }}>© commercve · 2025</a><span className="page-marker">INFO / 01</span></header>
      <section className="info-intro"><div><p className="eyebrow">READ THIS</p><h1>MORE<br /><span>INFO</span></h1><p className="info-lead">Hal yang perlu kamu ketahui sebelum pesanan dibuat.</p></div><div className="info-apple" role="img" aria-label="Gambar apel i.commercve" /></section>
      <section className="info-list" aria-label="Ketentuan pemesanan">
        <article className="info-row"><span className="info-number">01</span><span className="info-icon"><RefreshCw size={16} /></span><div><h2>REVISI</h2><p>Termasuk <strong>2 kali revisi gratis</strong> untuk kesalahan dari pihak saya. Revisi berlaku sampai 1 minggu setelah hasil dikirim.</p></div></article>
        <article className="info-row"><span className="info-number">02</span><span className="info-icon"><Clock3 size={16} /></span><div><h2>BATAS REVISI</h2><p>Perubahan konsep atau permintaan tambahan dikenakan biaya. Revisi tidak dapat dilakukan setelah batas waktu berakhir.</p></div></article>
        <article className="info-row"><span className="info-number">03</span><span className="info-icon"><Clock3 size={16} /></span><div><h2>WAKTU PENGERJAAN</h2><p>Pengerjaan standar <strong>7–14 hari</strong>. Pesanan kilat selesai 3–4 hari (bisa lebih cepat) dengan biaya tambahan Rp 5.000.</p></div></article>
        <article className="info-row"><span className="info-number">04</span><span className="info-icon"><InfoIcon /></span><div><h2>BIAYA INRUSH</h2><p>Tema cyber, separador, dan intro memiliki tarif kilat tersendiri.</p></div></article>
        <article className="info-row"><span className="info-number">05</span><span className="info-icon"><MessageCircle size={16} /></span><div><h2>KEBUTUHAN LAIN</h2><p>Untuk setup SQ/account/BA atau permintaan edit yang belum tercantum, DM kebutuhanmu untuk diskusi harga.</p></div><button className="info-link" onClick={() => window.open('https://www.instagram.com/i.commercve/', '_blank', 'noopener,noreferrer')} aria-label="Buka Instagram"><ArrowUpRight size={16} /></button></article>
      </section>
      <div className="info-bottom"><span>TURN IDEAS INTO DESIGN</span><button className="pill-button pill-sage" onClick={() => navigate('/order-form')}>ORDER HERE<ArrowUpRight size={14} /></button></div>
      <footer className="subpage-footer"><span>© commercve · 2025</span></footer>
    </main>
  )
}

function InfoIcon() {
  return <span aria-hidden="true">!</span>
}
