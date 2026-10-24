'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { CheckCircle2, CircleDollarSign, Droplets, LayoutDashboard, LogOut, PackageCheck, Plus, Search, Shirt, Trash2, UserRound, WashingMachine } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'

type Service = { id: number; service_name: string; price_per_kg: number; express_fee_per_kg: number }
type Order = {
  id: number; customer_name: string; whatsapp: string; service_id: number | null; weight: number
  is_express: boolean; total_price: number; status: string; order_date: string; created_at: string
  services: { service_name: string } | null
}

const STATUSES = ['Diproses', 'Dicuci', 'Disetrika', 'Selesai', 'Diambil']
const rupiah = (n: number) => `Rp ${Number(n).toLocaleString('id-ID')}`
const dayKey = (d: string | Date) => new Date(d).toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
const input = 'h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-sky-200'
const primary = 'rounded-xl bg-sky-500 text-white hover:bg-sky-600'

export default function DashboardPage() {
  const supabase = useMemo(() => createClient(), [])
  const [tab, setTab] = useState<'orders' | 'services'>('orders')
  const [query, setQuery] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [userName, setUserName] = useState('Admin')
  const [loading, setLoading] = useState(true)
  const [msg, setMsg] = useState('')
  const [sName, setSName] = useState('')
  const [sPrice, setSPrice] = useState('')
  const [sExpress, setSExpress] = useState('')

  const load = useCallback(async () => {
    const [o, s, u] = await Promise.all([
      supabase
        .from('orders')
        .select('*, services(service_name)')
        .order('order_date', { ascending: false })
        .order('created_at', { ascending: false }),
      supabase.from('services').select('*').order('id'),
      supabase.from('users').select('full_name').maybeSingle(),
    ])
    const err = o.error ?? s.error
    if (err) setMsg('Gagal memuat data: ' + err.message)
    setOrders((o.data as Order[]) ?? [])
    setServices((s.data as Service[]) ?? [])
    setUserName(u.data?.full_name ?? 'Admin')
    setLoading(false)
  }, [supabase])

  useEffect(() => { load() }, [load])

  const filtered = useMemo(() => orders.filter((o) => o.customer_name.toLowerCase().includes(query.toLowerCase())), [orders, query])
  const today = orders.filter((o) => o.order_date === dayKey(new Date()))
  const omzet = today.reduce((sum, o) => sum + Number(o.total_price), 0)
  const active = orders.filter((o) => !['Selesai', 'Diambil'].includes(o.status)).length
  const done = orders.filter((o) => ['Selesai', 'Diambil'].includes(o.status)).length

  async function updateStatus(id: number, status: string) {
    setMsg('')
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    if (error) setMsg(error.message)
    await load()
  }

  async function addService(e: React.FormEvent) {
    e.preventDefault()
    setMsg('')
    const { error } = await supabase.from('services').insert({
      service_name: sName.trim(), price_per_kg: Number(sPrice), express_fee_per_kg: Number(sExpress || 0),
    })
    if (error) { setMsg(error.message); return }
    setSName(''); setSPrice(''); setSExpress('')
    await load()
  }

  async function deleteService(id: number) {
    if (!confirm('Hapus layanan ini? Order lama tetap tersimpan.')) return
    const { error } = await supabase.from('services').delete().eq('id', id)
    if (error) setMsg(error.message)
    await load()
  }

  const tabBtn = (t: 'orders' | 'services', label: string) => (
    <button onClick={() => setTab(t)} className={`border-b-2 pb-4 text-sm font-semibold transition ${tab === t ? 'border-sky-500 text-sky-700' : 'border-transparent text-slate-400 hover:text-slate-700'}`}>{label}</button>
  )

  return (
    <main className="min-h-svh bg-sky-50 text-slate-950">
      <header className="border-b border-sky-100 bg-white/90 px-5 py-4 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex size-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600"><WashingMachine className="size-5" /><Droplets className="absolute -right-1 -top-1 size-3.5 fill-sky-300" /></div>
            <span className="font-semibold tracking-tight text-slate-900">Bubble Soft</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block"><p className="text-sm font-semibold text-slate-800">{userName}</p><p className="text-xs text-slate-400">Admin Toko</p></div>
            <div className="flex size-10 items-center justify-center rounded-full bg-sky-100 text-sky-600"><UserRound className="size-5" /></div>
            <form action="/auth/signout" method="post"><Button type="submit" variant="ghost" size="sm" className="text-slate-500"><LogOut data-icon="inline-start" />Logout</Button></form>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-sky-600"><LayoutDashboard className="size-4" /> Overview</p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Selamat datang kembali.</h1>
        <p className="mb-8 mt-1 text-sm text-slate-500">Kelola operasional laundry dengan lebih mudah hari ini.</p>

        {msg && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{msg}</p>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={CircleDollarSign} label="Total Omzet Hari Ini" value={rupiah(omzet)} />
          <Stat icon={PackageCheck} label="Total Order Hari Ini" value={String(today.length)} />
          <Stat icon={Shirt} label="Pesanan Diproses" value={String(active)} />
          <Stat icon={CheckCircle2} label="Pesanan Selesai" value={String(done)} />
        </div>

        <Card className="mt-8 rounded-2xl border-sky-100 shadow-sm">
          <CardHeader className="border-b border-sky-100 pb-0"><div className="flex gap-6">{tabBtn('orders', 'Daftar Pesanan')}{tabBtn('services', 'Katalog Layanan')}</div></CardHeader>
          <CardContent className="p-5 sm:p-6">
            {loading ? <p className="py-10 text-center text-sm text-slate-400">Memuat data...</p> : tab === 'orders' ? (
              <>
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative max-w-sm flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari nama pelanggan..." className={`${input} w-full pl-9`} /></div>
                  <Button onClick={() => setShowAdd(true)} className={primary}><Plus data-icon="inline-start" />Tambah Order Baru</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-sm">
                    <thead><tr className="border-b border-slate-100 text-xs text-slate-400">{['ID', 'Tanggal', 'Pelanggan', 'No WA', 'Layanan', 'Berat', 'Total', 'Status'].map((h) => <th key={h} className="pb-3 font-medium">{h}</th>)}</tr></thead>
                    <tbody>
                      {filtered.map((o) => (
                        <tr key={o.id} className="border-b border-slate-50 last:border-0">
                          <td className="py-4 font-semibold text-sky-600">#FW-{o.id}</td>
                          <td className="py-4 text-slate-500">{new Date(`${o.order_date}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                          <td className="py-4 font-medium text-slate-700">{o.customer_name}</td>
                          <td className="py-4 text-slate-500">{o.whatsapp}</td>
                          <td className="py-4 text-slate-500">{o.services?.service_name ?? 'Layanan dihapus'}{o.is_express && ' (Ekspres)'}</td>
                          <td className="py-4 text-slate-500">{o.weight} kg</td>
                          <td className="py-4 font-semibold text-slate-700">{rupiah(o.total_price)}</td>
                          <td className="py-4">
                            <select aria-label={`Status #FW-${o.id}`} value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className={`rounded-full border-0 px-3 py-1 text-xs font-medium outline-none ${['Selesai', 'Diambil'].includes(o.status) ? 'bg-emerald-50 text-emerald-600' : 'bg-sky-50 text-sky-600'}`}>
                              {STATUSES.map((s) => <option key={s} disabled={STATUSES.indexOf(s) < STATUSES.indexOf(o.status)}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filtered.length === 0 && <p className="py-10 text-center text-sm text-slate-400">Belum ada pesanan.</p>}
                </div>
              </>
            ) : (
              <>
                <form onSubmit={addService} className="mb-5 flex flex-col gap-3 sm:flex-row">
                  <input required value={sName} onChange={(e) => setSName(e.target.value)} placeholder="Nama layanan" className={`${input} flex-1`} />
                  <input required type="number" min="1" value={sPrice} onChange={(e) => setSPrice(e.target.value)} placeholder="Harga / kg" className={`${input} sm:w-36`} />
                  <input type="number" min="0" value={sExpress} onChange={(e) => setSExpress(e.target.value)} placeholder="Ekspres / kg" className={`${input} sm:w-36`} />
                  <Button type="submit" className={primary}><Plus data-icon="inline-start" />Tambah Layanan</Button>
                </form>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead><tr className="border-b border-slate-100 text-xs text-slate-400">{['ID', 'Nama Layanan', 'Harga / kg', 'Biaya Ekspres / kg', 'Aksi'].map((h) => <th key={h} className="pb-3 font-medium">{h}</th>)}</tr></thead>
                    <tbody>
                      {services.map((s) => (
                        <tr key={s.id} className="border-b border-slate-50 last:border-0">
                          <td className="py-4 font-semibold text-sky-600">L-{String(s.id).padStart(3, '0')}</td>
                          <td className="py-4 font-medium text-slate-700">{s.service_name}</td>
                          <td className="py-4 text-slate-500">{rupiah(s.price_per_kg)}</td>
                          <td className="py-4 text-slate-500">{rupiah(s.express_fee_per_kg)}</td>
                          <td className="py-3"><Button size="icon" variant="ghost" aria-label="Hapus layanan" onClick={() => deleteService(s.id)}><Trash2 className="size-4 text-rose-400" /></Button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {services.length === 0 && <p className="py-10 text-center text-sm text-slate-400">Katalog masih kosong. Tambahkan layanan di atas.</p>}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
      {showAdd && <AddOrder services={services} onClose={() => setShowAdd(false)} onSaved={() => { setShowAdd(false); load() }} />}
    </main>
  )
}

function Stat({ icon: Icon, label, value }: { icon: typeof CircleDollarSign; label: string; value: string }) {
  return (
    <Card className="rounded-2xl border-sky-100 shadow-sm"><CardContent className="flex items-center gap-4 p-5">
      <div className="flex size-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600"><Icon className="size-5" /></div>
      <div><p className="text-xs text-slate-400">{label}</p><p className="mt-1 text-xl font-semibold text-slate-900">{value}</p></div>
    </CardContent></Card>
  )
}

function AddOrder({ services, onClose, onSaved }: { services: Service[]; onClose: () => void; onSaved: () => void }) {
  const supabase = useMemo(() => createClient(), [])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [serviceId, setServiceId] = useState<number | ''>(services[0]?.id ?? '')
  const [orderDate, setOrderDate] = useState(dayKey(new Date()))
  const [weight, setWeight] = useState(1)
  const [express, setExpress] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const service = services.find((s) => s.id === serviceId)
  const wa = phone.replace(/[\s-]/g, '')
  const waOk = /^\+?[0-9]{8,15}$/.test(wa)
  const total = service ? weight * (service.price_per_kg + (express ? service.express_fee_per_kg : 0)) : 0
  const canSave = !!service && !!name.trim() && waOk && weight > 0 && !!orderDate && !saving

  async function save() {
    setSaving(true); setError('')
    const { error } = await supabase.from('orders').insert({
      customer_name: name.trim(), whatsapp: wa, service_id: serviceId, weight, is_express: express, order_date: orderDate,
    })
    setSaving(false)
    if (error) setError(error.message); else onSaved()
  }

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-900/30 px-4">
      <Card className="w-full max-w-lg rounded-2xl border-sky-100 shadow-xl">
        <CardHeader><CardTitle>Tambah Order Baru</CardTitle><CardDescription>Masukkan detail cucian pelanggan.</CardDescription></CardHeader>
        <CardContent className="flex flex-col gap-4">
          {services.length === 0 && <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-700">Harap buat minimal 1 layanan di Katalog terlebih dahulu!</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Pelanggan" className={input} />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="No WhatsApp" type="tel" className={input} />
          </div>
          {phone && !waOk && <p className="-mt-2 text-xs text-red-500">Format nomor WhatsApp tidak valid!</p>}
          <select value={serviceId} onChange={(e) => setServiceId(Number(e.target.value))} className={input}>
            {services.map((s) => <option key={s.id} value={s.id}>{s.service_name} ({rupiah(s.price_per_kg)}/kg)</option>)}
          </select>
          <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">Tanggal Order
            <input type="date" value={orderDate} onChange={(e) => setOrderDate(e.target.value)} className={`${input} font-normal text-slate-700`} />
          </label>
          <input type="number" min="0.1" step="0.1" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className={input} />
          {weight <= 0 && <p className="-mt-2 text-xs text-red-500">Berat cucian wajib lebih dari 0 kg!</p>}
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" checked={express} onChange={(e) => setExpress(e.target.checked)} className="size-4 accent-sky-500" />
            Layanan Ekspres{service ? ` (+${rupiah(service.express_fee_per_kg)}/kg)` : ''}
          </label>
          <div className="rounded-xl bg-sky-50 p-4"><p className="text-xs text-slate-500">Estimasi harga</p><p className="mt-1 text-xl font-semibold text-sky-700">{rupiah(total)}</p></div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} className="rounded-xl">Batal</Button>
            <Button onClick={save} disabled={!canSave} className={primary}>{saving ? 'Menyimpan...' : 'Simpan Order'}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}