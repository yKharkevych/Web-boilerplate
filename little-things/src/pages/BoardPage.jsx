import { useAuth } from '../hooks/useAuth'

function BoardPage() {
    const { user, logout } = useAuth()

    return (
        <div>
            <h1>Little Things ♡</h1>
            <h2>Привіт, {user.displayName || user.email}!</h2>

            <button onClick={logout}>
                Вийти з акаунта
            </button>
        </div>
    )
}

export default BoardPage