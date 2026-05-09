export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      backgroundColor: '#0a0a0a',
      borderBottom: '1px solid #c9a84c',
      zIndex: 1000,
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <h1 style={{ color: '#c9a84c', fontSize: '1.5rem', letterSpacing: '3px' }}>
        BARBERÍA ELITE
      </h1>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <a href="#servicios" style={{ color: '#f5f5f5', textDecoration: 'none' }}>Servicios</a>
        <a href="#testimonios" style={{ color: '#f5f5f5', textDecoration: 'none' }}>Testimonios</a>
        <a href="#contacto" style={{ color: '#f5f5f5', textDecoration: 'none' }}>Contacto</a>
        <a href="#contacto" style={{
          backgroundColor: '#c9a84c',
          color: '#0a0a0a',
          padding: '0.5rem 1rem',
          borderRadius: '4px',
          textDecoration: 'none',
          fontWeight: 'bold'
        }}>Reservar</a>
      </div>
    </nav>
  )
}