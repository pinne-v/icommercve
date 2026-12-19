import type { OrderDraft, ServiceOption } from './types'

export const services: ServiceOption[] = [
  { name: 'Costum Edit', page: 1, rushLabel: '1grid/Rp.3.000', packages: [{ label: '1 grid', price: 15000, rush: 3000 }, { label: '3 grid', price: 25000 }, { label: '6 grid', price: 40000 }, { label: '9 grid', price: 50000 }] },
  { name: 'Puzzle Theme', page: 1, rushLabel: '3grid/Rp.10.000', packages: [{ label: '3 grid', price: 30000, rush: 10000 }, { label: '6 grid', price: 45000 }, { label: '9 grid', price: 50000 }, { label: '12 grid', price: 65000 }] },
  { name: 'Story Needs', page: 1, rushLabel: '1grid/Rp.3.000', packages: [{ label: 'S. edits', price: 10000, rush: 3000 }, { label: 'S. notes', price: 15000 }, { label: 'S. frame', price: 15000 }] },
  { name: 'Moodboard Basic', page: 1, rushLabel: '1grid/Rp.1.000', packages: [{ label: '3 grid', price: 3000, rush: 1000 }, { label: '6 grid', price: 6000 }, { label: '9 grid', price: 9000 }] },
  { name: 'Moodstagram', page: 1, rushLabel: '1grid/Rp.1.000', packages: [{ label: '3 grid', price: 4000, rush: 1000 }, { label: '6 grid', price: 8000 }, { label: '9 grid', price: 12000 }] },
  { name: 'Icons', page: 2, rushLabel: '1grid/Rp.3.000', packages: [{ label: '1 icons', price: 10000, rush: 3000 }] },
  { name: 'Twibbon Birthday', page: 2, rushLabel: '1grid/Rp.3.000', packages: [{ label: '1 twibbon', price: 15000, rush: 3000 }] },
  { name: 'Highlight Costum', page: 2, rushLabel: '1grid/Rp.1.000', packages: [{ label: '1 grid', price: 2000, rush: 1000 }, { label: '7 grid', price: 12000 }] },
  { name: 'Highlight Basic', page: 2, rushLabel: '1grid/Rp.1.000', packages: [{ label: '1 grid', price: 800, rush: 1000 }, { label: '7 grid', price: 5000 }] },
  { name: 'Highlight Moodstagram', page: 2, rushLabel: '1grid/Rp.1.000', packages: [{ label: '1 grid', price: 1000, rush: 1000 }, { label: '7 grid', price: 7000 }] },
  { name: 'Bio Instagram', page: 2, packages: [{ label: '', price: 5000 }] },
  { name: 'Video Edit', page: 3, rushLabel: 'Rp.10.000', packages: [{ label: '15 detik', price: 25000, rush: 10000 }, { label: '30 detik', price: 35000 }, { label: '40 detik', price: 45000 }] },
  { name: 'Story Video', page: 3, rushLabel: 'Rp.10.000', packages: [{ label: '15 detik', price: 25000, rush: 10000 }, { label: '30 detik', price: 35000 }, { label: '40 detik', price: 45000 }] },
]

export const formatPrice = (amount: number) => `Rp ${amount.toLocaleString('id-ID')}`

export const formatDate = (value: string) => {
  if (!value) return '-'
  const [year, month, day] = value.split('-')
  return `${day}/${month}/${year.slice(-2)}`
}

export const photoEditOptions = ['Costum edit', 'MB basic', 'TWB', 'Moodstagram', 'Bio', 'Icons', 'Story edit', 'Story frame', 'Story Notes', 'Highlight Costum', 'Highlight Basic', 'Highlight Moodstagram']
export const videoEditOptions = ['Intro', 'FMV', 'Couple']
export const videoRatioOptions = ['16:9', '9:16', '4:3']
export const conceptOptions = ['Dark', 'Soft']
export const sizeOptions = ['1:1', '4:5']

export const emptyOrder: OrderDraft = {
  orderType: 'Edit Foto' as const,
  orderDate: '',
  username: '',
  alternateAccount: '',
  muse: '',
  color: '',
  photoEditTypes: [],
  gridCount: '',
  size: '',
  videoDuration: '',
  songCut: '',
  videoTypes: [],
  videoConcept: '',
  videoRatio: '',
  inrush: '',
  notes: '',
  referenceLink: '',
}
