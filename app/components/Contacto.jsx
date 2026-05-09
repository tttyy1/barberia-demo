export default function Contacto() {
  return (
    <>
      <section id="contacto" style={{ padding: '5rem 2rem', backgroundColor: '#1a1a1a' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <p style={{ color: '#c9a84c', letterSpacing: '4px', marginBottom: '0.5rem' }}>
            CONTACTO
          </p>
          <h2 style={{ color: '#f5f5f5', fontSize: '2.5rem', marginBottom: '1rem' }}>
            Reservá tu turno
          </h2>
          <p style={{ color: '#aaaaaa', marginBottom: '3rem' }}>
            Escribinos por WhatsApp y te respondemos al instante.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
            <a href="https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20un%20turno"
              target="_blank"
              style={{
                backgroundColor: '#25D366',
                color: '#fff',
                padding: '1rem 2.5rem',
                borderRadius: '4px',
                textDecoration: 'none',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                display: 'inline-block'
              }}>
              📱 Escribinos por WhatsApp
            </a>
            <p style={{ color: '#aaaaaa' }}>📍 Av. Corrientes 1234, Buenos Aires</p>
            <p style={{ color: '#aaaaaa' }}>🕐 Lun a Sáb: 9:00 - 20:00</p>
          </div>
        </div>
      </section>

      {/* Botón flotante WhatsApp */}
      <a href="https://wa.me/5491100000000?text=Hola!%20Quiero%20reservar%20un%20turno"
        target="_blank"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#25D366',
          color: '#fff',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.8rem',
          textDecoration: 'none',
          boxShadow: '0 4px 15px rgba(37,211,102,0.4)',
          zIndex: 999
        }}>
        💬
      </a>
    </>
  )
}