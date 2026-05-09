export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      backgroundColor: '#0a0a0a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem',
      paddingTop: '80px'
    }}>
      <div>
        <p style={{ color: '#c9a84c', letterSpacing: '4px', marginBottom: '1rem' }}>
          BARBERÍA PREMIUM
        </p>
        <h2 style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          color: '#f5f5f5',
          lineHeight: 1.1,
          marginBottom: '1.5rem'
        }}>
          Tu mejor versión<br />
          <span style={{ color: '#c9a84c' }}>empieza acá</span>
        </h2>
        <p style={{ color: '#aaaaaa', fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: '500px', margin: '0 auto 2.5rem' }}>
          Cortes modernos, atención personalizada y la mejor experiencia para el hombre de hoy.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contacto" style={{
            backgroundColor: '#c9a84c',
            color: '#0a0a0a',
            padding: '1rem 2rem',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1rem'
          }}>
            Reservar turno
          </a>
          <a href="#servicios" style={{
            border: '1px solid #c9a84c',
            color: '#c9a84c',
            padding: '1rem 2rem',
            borderRadius: '4px',
            textDecoration: 'none',
            fontSize: '1rem'
          }}>
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  )
}