import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <div className="not-found__code">404</div>
        <h1>Sayfa bulunamadı</h1>
        <p>Aradığınız sayfa taşınmış veya kaldırılmış olabilir.</p>
        <Link href="/" className="btn btn--wine">
          Ana sayfaya dön
        </Link>
      </div>
    </section>
  )
}
