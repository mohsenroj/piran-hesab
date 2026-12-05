
import { useState } from 'react'

type Customer = {
  id: number
  name: string
  type: string
  nationalId: string
  phone: string
  services: string
  monthlyFee: string
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const [customers, setCustomers] = useState<Customer[]>([])
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({
    name: '',
    type: 'حقیقی',
    nationalId: '',
    phone: '',
    services: '',
    monthlyFee: ''
  })

  const menu = [
    ['dashboard', 'داشبورد'],
    ['customers', 'مدیریت مشتریان'],
    ['contracts', 'قراردادها'],
    ['invoices', 'فاکتورها'],
    ['payments', 'دریافت‌ها'],
    ['tax', 'پرونده‌های مالیاتی'],
    ['tasks', 'وظایف'],
    ['reports', 'گزارش‌ها']
  ]

  function addCustomer(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) return

    setCustomers([...customers, {
      ...form,
      id: Date.now()
    }])

    setForm({
      name: '',
      type: 'حقیقی',
      nationalId: '',
      phone: '',
      services: '',
      monthlyFee: ''
    })
  }

  const filtered = customers.filter(c =>
    c.name.includes(search) ||
    c.phone.includes(search) ||
    c.nationalId.includes(search)
  )

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>پیران حساب</h2>
        <p className="brand">PIRAN HESAB</p>
        {menu.map(([id, title]) => (
          <button
            key={id}
            className={page === id ? 'active' : ''}
            onClick={() => setPage(id)}
          >
            {title}
          </button>
        ))}
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>{menu.find(item => item[0] === page)?.[1]}</h1>
            <p>سامانه مدیریت مالی و مالیاتی</p>
          </div>
          <span className="admin">مدیر سیستم</span>
        </header>

        {page === 'dashboard' && (
          <>
            <h2>خلاصه وضعیت مجموعه</h2>
            <section className="cards">
              <article>
                <span>تعداد مشتریان</span>
                <strong>{customers.length}</strong>
              </article>
              <article><span>قراردادهای فعال</span><strong>۰</strong></article>
              <article><span>فاکتورهای پرداخت‌نشده</span><strong>۰</strong></article>
              <article><span>وظایف باز</span><strong>۰</strong></article>
            </section>
            <section className="welcome">
              <h2>به پیران حساب خوش آمدید</h2>
              <p>مدیریت یکپارچه امور حسابداری، مالی و مالیاتی</p>
            </section>
          </>
        )}

        {page === 'customers' && (
          <>
            <section className="welcome">
              <h2>ثبت مشتری جدید</h2>
              <form onSubmit={addCustomer}>
                <input placeholder="نام و نام خانوادگی یا نام شرکت"
                  value={form.name}
                  onChange={e => setForm({...form, name:e.target.value})}
                  required />
                <select value={form.type}
                  onChange={e => setForm({...form, type:e.target.value})}>
                  <option>حقیقی</option>
                  <option>حقوقی</option>
                </select>
                <input placeholder="کد ملی یا شناسه ملی"
                  value={form.nationalId}
                  onChange={e => setForm({...form, nationalId:e.target.value})} />
                <input placeholder="شماره تماس"
                  value={form.phone}
                  onChange={e => setForm({...form, phone:e.target.value})} />
                <input placeholder="خدمات مورد استفاده"
                  value={form.services}
                  onChange={e => setForm({...form, services:e.target.value})} />
                <input placeholder="حق‌الزحمه ماهانه"
                  value={form.monthlyFee}
                  onChange={e => setForm({...form, monthlyFee:e.target.value})} />
                <button type="submit">ثبت مشتری</button>
              </form>
            </section>

            <section className="welcome">
              <h2>فهرست مشتریان ({customers.length})</h2>
              <input placeholder="جست‌وجوی نام، تلفن یا کد ملی"
                value={search}
                onChange={e => setSearch(e.target.value)} />
              {filtered.map(c => (
                <article key={c.id}>
                  <strong>{c.name}</strong>
                  <p>{c.type} | {c.phone}</p>
                  <p>کد ملی: {c.nationalId}</p>
                  <p>خدمات: {c.services}</p>
                  <p>حق‌الزحمه ماهانه: {c.monthlyFee}</p>
                </article>
              ))}
              {filtered.length === 0 && <p>هنوز مشتری ثبت نشده است.</p>}
            </section>
          </>
        )}

        {!['dashboard', 'customers'].includes(page) && (
          <section className="welcome">
            <h2>{menu.find(item => item[0] === page)?.[1]}</h2>
            <p>این بخش در مراحل بعدی تکمیل می‌شود.</p>
          </section>
        )}
      </main>
    </div>
  )
}
