import { useState } from 'react'
import axios from 'axios'
import { Link, useLocation } from 'react-router-dom'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

const HomeIcon = () => (
	<svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 8h-3v9h-5v-6H11v6H6v-9H3l9-8z"/></svg>
)
const SearchIcon = () => (
	<svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM9.5 14C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
)
const TruckIcon = () => (
	<svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h13v10h5l-3-5h-2V3H3v14h2a3 3 0 006 0h2a3 3 0 006 0h1v-4h-5v2H3V3zm5 14a1 1 0 11-2 0 1 1 0 012 0zm10 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>
)
const UserIcon = () => (
	<svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z"/></svg>
)
const LogoutIcon = () => (
	<svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M16 13v-2H7V8l-5 4 5 4v-3h9zm3-10H11v2h8v14h-8v2h8c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>
)
const LogoIcon = () => (
	<svg className="icon" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6 6 .9-4.5 4.3 1 6-5.5-3-5.5 3 1-6L3 8.9 9 8z"/></svg>
)

export default function AddVehiclePage() {
	const [name, setName] = useState('')
	const [capacityKg, setCapacityKg] = useState<number | ''>('')
	const [tyres, setTyres] = useState<number | ''>('')
	const [loading, setLoading] = useState(false)
	const [message, setMessage] = useState<string | null>(null)
	const [error, setError] = useState<string | null>(null)
	const location = useLocation()

	async function onSubmit(e: React.FormEvent) {
		e.preventDefault()
		setLoading(true)
		setError(null)
		setMessage(null)
		try {
			const res = await axios.post(`${API_BASE}/api/vehicles`, {
				name,
				capacityKg: typeof capacityKg === 'string' ? Number(capacityKg) : capacityKg,
				tyres: typeof tyres === 'string' ? Number(tyres) : tyres,
			})
			setMessage(`Created vehicle ${res.data.name}`)
			setName('')
			setCapacityKg('')
			setTyres('')
		} catch (err: any) {
			setError(err?.response?.data?.message || err.message)
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="page" style={{ background: '#1e3a8a' }}>
			<div className="topbar"><span className="brandwrap"><LogoIcon /> <span className="brand">FleetLink</span></span></div>
			<div className="content two-col">
				<aside className="sidebar">
					<div className="title">Dashboard</div>
					<div className="menu">
						<Link to="/" className={location.pathname === '/' ? 'active' : ''}><HomeIcon /> Home</Link>
						<Link to="/search" className={location.pathname === '/search' ? 'active' : ''}><SearchIcon /> Search & Book</Link>
						<Link to="/add-vehicle" className={location.pathname === '/add-vehicle' ? 'active' : ''}><TruckIcon /> Add Vehicle</Link>
					</div>
					<div className="footer">
						<Link to="#"><UserIcon /> Profile</Link>
						<Link to="#"><LogoutIcon /> Logout</Link>
					</div>
				</aside>
				<main>
					<div className="main-area" style={{ background: 'white', minHeight: '100vh', padding: '24px' }}>
						<h2>Add Vehicle</h2>
						<div className="form-panel">
							<form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 640 }}>
								<label>
									Name
									<input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
								</label>
								<label>
									Capacity (KG)
									<input type="number" value={capacityKg} onChange={(e) => setCapacityKg(e.target.value === '' ? '' : Number(e.target.value))} required />
								</label>
								<label>
									Tyres
									<input type="number" value={tyres} onChange={(e) => setTyres(e.target.value === '' ? '' : Number(e.target.value))} required />
								</label>
								<button className="btn primary" type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
							</form>
						</div>
						{message && <p style={{ color: '#065f46' }}>{message}</p>}
						{error && <p style={{ color: '#7f1d1d' }}>{error}</p>}
					</div>
				</main>
			</div>
		</div>
	)
}
