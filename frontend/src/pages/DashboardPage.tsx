import { Link } from 'react-router-dom'

function StatCard({ title, value, sub }: { title: string; value: string; sub?: string }) {
	return (
		<div className="card">
			<div className="card-title">{title}</div>
			<div className="card-value">{value}</div>
			{sub && <div className="card-sub">{sub}</div>}
		</div>
	)
}

export default function DashboardPage() {
	return (
		<div className="layout">
			<header className="navbar">
				<div className="brand">FleetLink</div>
				<nav className="navlinks">
					<Link to="/dashboard">Dashboard</Link>
					<Link to="/search">Search & Book</Link>
					<Link to="/add-vehicle">Add Vehicle</Link>
				</nav>
			</header>
			<main className="main">
				<h2 className="page-title">Dashboard</h2>
				<section className="grid">
					<StatCard title="Total Vehicles" value="24" sub="Active in fleet" />
					<StatCard title="Available Now" value="17" sub="Capacity-ready" />
					<StatCard title="Bookings Today" value="12" sub="Ongoing + scheduled" />
					<StatCard title="Utilization" value="71%" sub="Past 24 hours" />
				</section>
				<section className="panel">
					<div className="panel-header">Quick Actions</div>
					<div className="actions">
						<Link className="btn primary" to="/search">Search & Book</Link>
						<Link className="btn" to="/add-vehicle">Add Vehicle</Link>
					</div>
				</section>
			</main>
		</div>
	)
}








