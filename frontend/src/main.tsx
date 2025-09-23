import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import AddVehiclePage from './pages/AddVehiclePage'
import SearchBookPage from './pages/SearchBookPage'

const router = createBrowserRouter([
	{ path: '/', element: <SearchBookPage /> },
	{ path: '/search', element: <SearchBookPage /> },
	{ path: '/add-vehicle', element: <AddVehiclePage /> },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>,
)
