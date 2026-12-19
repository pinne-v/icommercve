import { useState, type FormEvent } from 'react'
import { ArrowLeft, Check } from 'lucide-react'
import { conceptOptions, photoEditOptions, sizeOptions, videoEditOptions, videoRatioOptions } from '../data'
import type { OrderDraft, PageProps } from '../types'

interface OrderFormPageProps extends PageProps {
  order: OrderDraft
  setOrder: (order: OrderDraft) => void
  onSubmit: (order: OrderDraft) => void
}

type ChoiceField = 'photoEditTypes' | 'videoTypes'

export default function OrderFormPage({ navigate, order, setOrder, onSubmit }: OrderFormPageProps) {
  const [errors, setErrors] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<'Edit Foto' | 'Edit Video'>(order.orderType)
  const update = (patch: Partial<OrderDraft>) => setOrder({ ...order, ...patch })
  const switchTab = (tab: 'Edit Foto' | 'Edit Video') => {
    setActiveTab(tab)
    update({ orderType: tab })
  }
  const toggleChoice = (field: ChoiceField, choice: string) => {
    const current = order[field]
    const next = current.includes(choice) ? current.filter((value) => value !== choice) : [...current, choice]
    setOrder({ ...order, [field]: next })
  }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const missingChoice = activeTab === 'Edit Foto'
      ? order.photoEditTypes.length === 0 || !order.size
      : order.videoTypes.length === 0 || !order.videoRatio || !order.videoConcept
    if (missingChoice) {
      setErrors(['Lengkapi pilihan yang tersedia sebelum menyimpan.'])
      return
    }
    setErrors([])
    onSubmit({ ...order, orderType: activeTab })
  }

  return (
    <main className="order-page page-enter">
      <header className="order-brand">@ commercve · 2025</header>
      <div className="order-title-row"><button className="icon-button back-button" aria-label="Kembali ke menu utama" onClick={() => navigate('/')}><ArrowLeft size={20} /></button><h1>ORDER FORM</h1></div>
      <form className="order-form" onSubmit={submit} noValidate>
        <div className="order-tabs" role="tablist" aria-label="Jenis pesanan">
          <button type="button" role="tab" aria-selected={activeTab === 'Edit Foto'} className={activeTab === 'Edit Foto' ? 'active' : ''} onClick={() => switchTab('Edit Foto')}><strong>EDIT FOTO</strong><small>custom, moodboard, design &amp; story</small></button>
          <button type="button" role="tab" aria-selected={activeTab === 'Edit Video'} className={activeTab === 'Edit Video' ? 'active' : ''} onClick={() => switchTab('Edit Video')}><strong>EDIT VIDEO</strong><small>custom, moodboard, design &amp; story</small></button>
        </div>

        <section className="form-section account-section">
          <div className="form-section-heading"><span className="section-index">01</span><h2>INFO AKUN</h2></div>
          <div className="account-fields">
            <label className="field"><span>Tanggal order</span><input required type="date" value={order.orderDate} onChange={(event) => update({ orderDate: event.target.value })} /></label>
            <label className="field"><span>Username</span><input required minLength={2} value={order.username} onChange={(event) => update({ username: event.target.value.replace(/^@/, '') })} placeholder="@username" /></label>
            <label className="field account-other"><span>Username akun lain atau nomor telp</span><input required minLength={2} value={order.alternateAccount} onChange={(event) => update({ alternateAccount: event.target.value })} /></label>
          </div>
        </section>

        <section className="form-section detail-section">
          <div className="form-section-heading"><span className="section-index">01</span><h2>{activeTab === 'Edit Foto' ? 'DETAIL DESAIN' : 'DETAIL VIDEO'}</h2></div>
          <div className="detail-fields">
            <label className="field"><span>Muse (sertakan username social medianya)</span><input required value={order.muse} onChange={(event) => update({ muse: event.target.value })} /></label>
            {activeTab === 'Edit Foto' ? <>
              <label className="field"><span>Warna</span><input required value={order.color} onChange={(event) => update({ color: event.target.value })} /></label>
              <ChoiceGroup label="Jenis Edit" options={photoEditOptions} selected={order.photoEditTypes} onToggle={(choice) => toggleChoice('photoEditTypes', choice)} className="photo-edits" />
              <label className="field"><span>Jumlah grid</span><input required type="number" min="1" step="1" value={order.gridCount} onChange={(event) => update({ gridCount: event.target.value })} /></label>
              <ChoiceGroup label="Ukuran" options={sizeOptions} selected={order.size ? [order.size] : []} onToggle={(choice) => update({ size: order.size === choice ? '' : choice })} className="size-choice" />
            </> : <>
              <label className="field"><span>Durasi</span><input required value={order.videoDuration} onChange={(event) => update({ videoDuration: event.target.value })} placeholder="isi angka" /></label>
              <ChoiceGroup label="Jenis Edit" options={videoEditOptions} selected={order.videoTypes} onToggle={(choice) => toggleChoice('videoTypes', choice)} className="video-edits" />
              <label className="field"><span>Potongan menit/detik lagunya</span><input required value={order.songCut} onChange={(event) => update({ songCut: event.target.value })} placeholder="contoh : 1.50-2.00" /></label>
              <ChoiceGroup label="Rasio Video" options={videoRatioOptions} selected={order.videoRatio ? [order.videoRatio] : []} onToggle={(choice) => update({ videoRatio: order.videoRatio === choice ? '' : choice })} className="video-ratio" />
              <ChoiceGroup label="Konsep" options={conceptOptions} selected={order.videoConcept ? [order.videoConcept] : []} onToggle={(choice) => update({ videoConcept: order.videoConcept === choice ? '' : choice })} className="video-concept" />
            </>}
            <fieldset className="rush-choice">
              <legend>Inrush? (3-4 hari pengerjaan)</legend>
              <div className="choice-pills">
                {(['Y', 'N'] as const).map((choice) => <label className={`choice-pill ${order.inrush === choice ? 'selected' : ''}`} key={choice}><input required name="inrush" type="radio" value={choice} checked={order.inrush === choice} onChange={() => update({ inrush: choice })} /><span>{choice}</span></label>)}
              </div>
              <small>jika tidak pengerjaan 7 hari</small>
            </fieldset>
          </div>
        </section>

        <section className="request-section">
          <label className="field"><span>Detail request</span><textarea required rows={3} value={order.notes} onChange={(event) => update({ notes: event.target.value })} placeholder="contoh : buat garang, mau couple an, mau ada chara bla bla bla" /></label>
          <label className="field reference-field"><span>Link Referensi</span><input type="url" value={order.referenceLink} onChange={(event) => update({ referenceLink: event.target.value })} /><small>Boleh disini boleh kirim di dm</small></label>
        </section>
        {errors.length > 0 && <div className="form-errors" role="alert">{errors.map((error) => <p key={error}>{error}</p>)}</div>}
        <div className="form-actions"><button className="submit-order" type="submit">LANJUT KE STRUK <Check size={15} /></button></div>
      </form>
      <footer className="subpage-footer">@ commercve · 2025</footer>
    </main>
  )
}

interface ChoiceGroupProps {
  label: string
  options: string[]
  selected: string[]
  onToggle: (choice: string) => void
  className: string
}

function ChoiceGroup({ label, options, selected, onToggle, className }: ChoiceGroupProps) {
  return (
    <div className={`choice-field ${className}`}>
      <span>{label}</span>
      <div className="choice-pills" role="group" aria-label={label}>
        {options.map((choice) => <button key={choice} type="button" aria-pressed={selected.includes(choice)} className={`choice-pill ${selected.includes(choice) ? 'selected' : ''}`} onClick={() => onToggle(choice)}>{choice}</button>)}
      </div>
    </div>
  )
}
