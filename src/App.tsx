import { useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import InfoPage from './pages/InfoPage'
import OrderFormPage from './pages/OrderFormPage'
import PriceListPage from './pages/PriceListPage'
import ReceiptPage from './pages/ReceiptPage'
import { emptyOrder, services } from './data'
import type { OrderDraft, Receipt } from './types'

const ORDER_STORAGE_KEY = 'icommercve-order-v2'
const RECEIPT_STORAGE_KEY = 'icommercve-receipt-v2'

function readStorage<T>(key: string, fallback: T): T {
  try {
    const stored = sessionStorage.getItem(key)
    return stored ? { ...fallback, ...JSON.parse(stored) } : fallback
  } catch {
    return fallback
  }
}

function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [order, setOrder] = useState<OrderDraft>(() => readStorage(ORDER_STORAGE_KEY, emptyOrder))
  const [receipt, setReceipt] = useState<Receipt | null>(() => {
    try {
      const stored = sessionStorage.getItem(RECEIPT_STORAGE_KEY)
      return stored ? JSON.parse(stored) as Receipt : null
    } catch {
      return null
    }
  })

  useEffect(() => {
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order))
  }, [order])

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (nextPath: string) => {
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const selectService = (serviceName: string) => {
    const selected = services.find((service) => service.name === serviceName)
    if (!selected) return
    setOrder((current) => ({
      ...current,
      orderType: selected.page === 3 ? 'Edit Video' : 'Edit Foto',
    }))
  }

  const submitOrder = (draft: OrderDraft) => {
    const nextId = Number(localStorage.getItem('icommercve-order-sequence') ?? '1')
    const nextReceipt: Receipt = {
      ...draft,
      orderId: `IC-${String(nextId).padStart(3, '0')}`,
      receiptCode: `RC-${Math.random().toString(36).slice(2, 8).toUpperCase()} - @i.commercve`,
    }
    localStorage.setItem('icommercve-order-sequence', String(nextId + 1))
    sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify(nextReceipt))
    setOrder(draft)
    setReceipt(nextReceipt)
    navigate('/receipt')
  }

  if (path === '/more-info') return <InfoPage navigate={navigate} />
  if (path === '/pricelist') return <PriceListPage navigate={navigate} onSelectService={selectService} />
  if (path === '/order-form') return <OrderFormPage navigate={navigate} order={order} setOrder={(nextOrder) => setOrder(nextOrder)} onSubmit={submitOrder} />
  if (path === '/receipt') return <ReceiptPage navigate={navigate} receipt={receipt} />
  return <HomePage navigate={navigate} />
}

export default App
