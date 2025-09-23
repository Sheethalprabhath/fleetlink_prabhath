import { useMemo, useState } from 'react'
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

interface Vehicle {
	_id: string
	name: string
	capacityKg: number
	tyres: number
}

export default function SearchBookPage() {
	const [capacityRequired, setCapacityRequired] = useState<number | ''>('')
	const [fromPincode, setFromPincode] = useState('')
	const [toPincode, setToPincode] = useState('')
	const [startTime, setStartTime] = useState<string>('')
	const [loading, setLoading] = useState(false)
	const [results, setResults] = useState<Vehicle[]>([])
	const [eta, setEta] = useState<number | null>(null)
	const [error, setError] = useState<string | null>(null)
	const [feedback, setFeedback] = useState<string | null>(null)
	const location = useLocation()

	const startIso = useMemo(() => (startTime ? new Date(startTime).toISOString() : ''), [startTime])

	async function searchAvailability() {
		setLoading(true)
		setError(null)
		setFeedback(null)
		try {
			const res = await axios.get(`${API_BASE}/api/vehicles/available`, {
				params: {
					capacityRequired: capacityRequired === '' ? '' : Number(capacityRequired),
					fromPincode,
					toPincode,
					startTime: startIso,
				},
			})
			setResults(res.data.vehicles)
			setEta(res.data.estimatedRideDurationHours)
		} catch (err: any) {
			setError(err?.response?.data?.message || err.message)
		} finally {
			setLoading(false)
		}
	}

	function clearForm() {
		setCapacityRequired('')
		setFromPincode('')
		setToPincode('')
		setStartTime('')
		setResults([])
		setEta(null)
		setError(null)
		setFeedback(null)
	}

	async function bookNow(vehicleId: string) {
		setLoading(true)
		setError(null)
		setFeedback(null)
		try {
			await axios.post(`${API_BASE}/api/bookings`, {
				vehicleId,
				fromPincode,
				toPincode,
				startTime: startIso,
				customerId: 'demo-customer-1',
			})
			setFeedback('Booking confirmed!')
			await searchAvailability()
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
						<h2>Search Availability</h2>
						<div className="form-panel">
							<div className="form-grid">
								<label>
									Capacity Required
									<input type="number" value={capacityRequired} onChange={(e) => setCapacityRequired(e.target.value === '' ? '' : Number(e.target.value))} />
								</label>
								<label>
									Start Date & Time
									<input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
								</label>
								<label>
									To Pincode
									<input value={toPincode} onChange={(e) => setToPincode(e.target.value)} />
								</label>
								<label>
									From Pincode
									<input value={fromPincode} onChange={(e) => setFromPincode(e.target.value)} />
								</label>
							</div>
							<div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
								<button className="btn sm primary" onClick={searchAvailability} disabled={loading || !fromPincode || !toPincode || !startTime}>
									{loading ? 'Searching...' : 'Search'}
								</button>
								<button className="btn sm secondary" onClick={clearForm} disabled={loading}>Clear</button>
							</div>
						</div>

						{eta !== null && (
							<p style={{ marginTop: 12 }}>Estimated Ride Duration: {eta} hours</p>
						)}
						{error && <p style={{ color: 'salmon' }}>{error}</p>}
						{feedback && <p style={{ color: 'lightgreen' }}>{feedback}</p>}

						<h3 style={{ marginTop: 24 }}>Available Vehicles</h3>
						{results.length > 0 ? (
							<div style={{ overflowX: 'auto', marginTop: 16 }}>
								<table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
									<thead>
										<tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
											<th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151' }}>Vehicle Name</th>
											<th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151' }}>Capacity (kg)</th>
											<th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151' }}>Tyres</th>
											<th style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 600, color: '#374151' }}>ETA (hours)</th>
											<th style={{ padding: '12px 16px', textAlign: 'center', fontWeight: 600, color: '#374151' }}>Action</th>
										</tr>
									</thead>
									<tbody>
										{results.map((v, index) => (
											<tr key={v._id} style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: index % 2 === 0 ? 'white' : '#f8fafc' }}>
												<td style={{ padding: '12px 16px', color: '#1f2937', fontWeight: 500 }}>{v.name}</td>
												<td style={{ padding: '12px 16px', color: '#6b7280' }}>{v.capacityKg}</td>
												<td style={{ padding: '12px 16px', color: '#6b7280' }}>{v.tyres}</td>
												<td style={{ padding: '12px 16px', color: '#6b7280' }}>{eta ?? '-'}</td>
												<td style={{ padding: '12px 16px', textAlign: 'center' }}>
													<button 
														disabled={loading} 
														onClick={() => bookNow(v._id)}
														style={{
															backgroundColor: '#3b82f6',
															color: 'white',
															border: 'none',
															padding: '8px 16px',
															borderRadius: 6,
															cursor: loading ? 'not-allowed' : 'pointer',
															fontWeight: 500,
															opacity: loading ? 0.6 : 1,
															transition: 'background-color 0.2s'
														}}
														onMouseOver={(e) => {
															if (!loading) e.currentTarget.style.backgroundColor = '#2563eb'
														}}
														onMouseOut={(e) => {
															if (!loading) e.currentTarget.style.backgroundColor = '#3b82f6'
														}}
													>
														{loading ? 'Booking...' : 'Book Now'}
													</button>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						) : (
							!loading && <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280', backgroundColor: 'white', borderRadius: 8, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>No vehicles available</div>
						)}
					</div>
				</main>
			</div>
		</div>
	)
}
