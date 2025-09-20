import { Link } from 'react-router-dom'

export default function HomePage() {
	return (
		<div style={{ minHeight: '100vh', display: 'grid', gridTemplateRows: 'auto 1fr', background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)', color: 'white' }}>
			<header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px' }}>
				<div style={{ fontWeight: 700 }}>FleetLink</div>
				<nav style={{ display: 'flex', gap: 12 }}>
					<Link to="/search" style={{ background: 'white', color: '#0f172a', padding: '8px 14px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>Search & Book</Link>
					<Link to="/add-vehicle" style={{ background: 'transparent', color: 'white', border: '1px solid white', padding: '8px 14px', borderRadius: 8, textDecoration: 'none', fontWeight: 600 }}>Add Vehicle</Link>
				</nav>
			</header>
			<main style={{ display: 'grid', placeItems: 'center', padding: 24 }}>
				<div style={{ textAlign: 'center' }}>
					<h1 style={{ fontSize: 48, marginBottom: 12 }}>FleetLink</h1>
					<p style={{ fontSize: 18, opacity: 0.9, maxWidth: 640, margin: '0 auto' }}>
						Reliable logistics vehicle management and bookings for your B2B operations.
					</p>
				</div>
			</main>
		</div>
	)
}
