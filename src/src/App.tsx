import { useState } from 'react'

export default function App() {
  const [page, setPage] = useState('dashboard')

  const menu = [
    ['dashboard', 'داشبورد'],
    ['customers', 'مدیریت مشتریان'],
    ['contracts', 'قراردادها'],
    ['invoices', 'فاکتورها'],
    ['payments', 'دریافت‌ها'],
    ['tax', 'پرونده‌های مالیاتی'],
    ['tasks', 'وظایف'],
    ['reports', 'گزارش‌ها'],
  ]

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

        {page === 'dashboard' ? (
          <>
            <h2>خلاصه وضعیت مجموعه</h2>
            <section className="cards">
              <article><span>تعداد مشتریان</span><strong>۰</strong></article>
              <article><span>قراردادهای فعال</span><strong>۰</strong></article>
              <article><span>فاکتورهای پرداخت‌نشده</span><strong>۰</strong></article>
              <article><span>وظایف باز</span><strong>۰</strong></article>
            </section>
            <section className="welcome">
              <h2>به پیران حساب خوش آمدید</h2>
              <p>مدیریت یکپارچه امور حسابداری، مالی و مالیاتی</p>
            </section>
          </>
        ) : (
          <section className="welcome">
            <h2>{menu.find(item => item[0] === page)?.[1]}</h2>
            <p>این بخش در مراحل بعدی تکمیل و به پایگاه داده متصل می‌شود.</p>
          </section>
        )}
      </main>
    </div>
  )
}
