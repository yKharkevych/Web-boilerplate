import { useAuth } from '../hooks/useAuth'

function BoardPage() {
    const { user, logout } = useAuth()

    return (
        <div>
            <h1>Little Things ♡</h1>
        </div>
    )
}

export default BoardPage