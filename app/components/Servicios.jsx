const servicios = [
  { nombre: 'Corte Clásico', precio: '$3.500', descripcion: 'Corte tradicional con tijera y máquina, acabado perfecto.' },
  { nombre: 'Corte + Barba', precio: '$5.500', descripcion: 'El combo completo. Corte y perfilado de barba profesional.' },
  { nombre: 'Afeitado Clásico', precio: '$3.000', descripcion: 'Afeitado con navaja, toalla caliente y productos premium.' },
  { nombre: 'Corte Infantil', precio: '$2.500', descripcion: 'Para los más chicos, con paciencia y buen trato.' },
]

export default function Servicios() {
  return (
    <section id="servicios" style={{ padding: '5rem 2rem', backgroundColor: '#1a1a1a' }}>
      <style>{`
        .card {
          background-color: #0a0a0a;
          border: 1px solid #333;
          border-radius: 8px;
          padding: 2rem;
          transition: border-color 0.3s;
        }
        .card:hover {
          border-color: #c9a84c;
        }
      `}</style>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <p style={{ color: '#c9a84c', letterSpacing: '4px', textAlign: 'center', marginBottom: '0.5rem' }}>
          LO QUE HACEMOS
        </p>
        <h2 style={{ color: '#f5f5f5', fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>
          Nuestros Servicios
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem'
        }}>
          {servicios.map((s, i) => (
            <div key={i} className="card">
              <h3 style={{ color: '#c9a84c', marginBottom: '0.5rem' }}>{s.nombre}</h3>
              <p style={{ color: '#aaaaaa', fontSize: '0.9rem', marginBottom: '1rem' }}>{s.descripcion}</p>
              <p style={{ color: '#f5f5f5', fontSize: '1.5rem', fontWeight: 'bold' }}>{s.precio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}