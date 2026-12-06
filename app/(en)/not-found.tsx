export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <h1 style={{ fontFamily: "var(--font-playfair), 'Playfair Display', serif", fontSize: '3rem', color: '#8b2635' }}>404</h1>
      <p style={{ color: '#6a5a4a' }}>Page not found.</p>
      <a href="/en" style={{ color: '#8b2635', fontSize: '0.85rem' }}>← Back to the homepage</a>
    </div>
  )
}
