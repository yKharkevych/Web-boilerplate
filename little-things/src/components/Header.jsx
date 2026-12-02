import { useAuth } from '../hooks/useAuth'
import '../styles/Header.scss'
import { LogOut } from 'lucide-react'

export const Header = () => {
    const { user, logout } = useAuth()
    const userName = user.displayName || user.email || '?'
    const initial = userName.charAt(0).toUpperCase()

    return (
        <header className="header">
            <h1 className="header-logo">
                Little Things ♡
            </h1>

            <div className="header-user">
                <div className="header-avatar">
                    {user.photoURL ? (<img src={user.photoURL} alt="" />) : (<span>{initial}</span>)}
                </div>

                <p className="header-name">{userName}</p>

                <button
                    className="header-logout"
                    type="button"
                    onClick={logout}
                    title="Вийти з акаунта"
                    aria-label="Вийти з акаунта"
                >
                    <LogOut size={20} />
                </button>
            </div>
        </header>
    )
}