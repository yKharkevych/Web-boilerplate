import { Outlet } from 'react-router-dom'
import { Header } from '../components/Header'
import { Navigation } from '../components/Navigation'
import '../styles/MainLayout.scss'

export const MainLayout = () => {
    return (
        <div className="main-layout">
            <div className="main-layout-top">
                <Header />
                <Navigation />
            </div>
            <main className="main-content">
                
                <Outlet />
            </main>
        </div>
    )
}