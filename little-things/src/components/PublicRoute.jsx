import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function PublicRoute() {
    const { user, loading } = useAuth()

    if (loading) {
        return <p>Завантаження...</p>
    }

    if (user) {
        return <Navigate to="/board" replace />
    }

    return <Outlet />
}

export default PublicRoute