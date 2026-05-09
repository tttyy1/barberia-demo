const testimonios = [
  { nombre: 'Martín G.', texto: 'El mejor corte que me hice en años. Atención increíble y ambiente muy bueno.', estrellas: '★★★★★' },
  { nombre: 'Lucas P.', texto: 'Vine por recomendación y no me arrepiento. Ya soy cliente fijo.', estrellas: '★★★★★' },
  { nombre: 'Diego R.', texto: 'Profesionales de verdad. El afeitado clásico es una experiencia única.', estrellas: '★★★★★' },
]

export default function Testimonios() {
  return (
    <section id="testimonios" style={{ padding: '5rem 2rem', backgroundColor: '#0a0a0a' }}>
      <style>{`
        .testimonio-card {
          background-color: #1a1a1a;
          border: 1px solid #333;
          border-radius: 8px;
          padding: 2rem;
          transition: border-color 0.3s;
        }
        .testimonio-card:hover {
          border-color: #c9a84c;
        }
      `}</style>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <p style={{ color: '#c9a84c', letterSpacing: '4px', textAlign: 'center', marginBottom: '0.5rem' }}>
          LO QUE DICEN
        </p>
        <h2 style={{ color: '#f5f5f5', fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>
          Nuestros Clientes
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {testimonios.map((t, i) => (
            <div key={i} className="testimonio-card">
              <p style={{ color: '#c9a84c', fontSize: '1.3rem', marginBottom: '1rem' }}>{t.estrellas}</p>
              <p style={{ color: '#aaaaaa', fontStyle: 'italic', marginBottom: '1.5rem' }}>"{t.texto}"</p>
              <p style={{ color: '#f5f5f5', fontWeight: 'bold' }}>— {t.nombre}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}