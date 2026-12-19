export type OrderType = 'Edit Foto' | 'Edit Video'

export interface OrderDraft {
  orderType: OrderType
  orderDate: string
  username: string
  alternateAccount: string
  muse: string
  color: string
  photoEditTypes: string[]
  gridCount: string
  size: string
  videoDuration: string
  songCut: string
  videoTypes: string[]
  videoConcept: string
  videoRatio: string
  inrush: '' | 'Y' | 'N'
  notes: string
  referenceLink: string
}

export interface Receipt extends OrderDraft {
  orderId: string
  receiptCode: string
}

export interface PackageOption {
  label: string
  price: number | null
  rush?: number
}

export interface ServiceOption {
  name: string
  page: 1 | 2 | 3
  rushLabel?: string
  packages: PackageOption[]
}

export interface PageProps {
  navigate: (path: string) => void
}
