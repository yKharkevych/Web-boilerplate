import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Plus, ChevronDown } from 'lucide-react'
import '../styles/Navigation.scss'

export const Navigation = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const location = useLocation()
    const isBoardActive = location.pathname === '/board'

    function closeDropdown() {
        setIsDropdownOpen(false)
    }

    return (
        <nav className="navigation">
            <NavLink to="/new" className="navigation-link" onClick={closeDropdown}>
                <Plus size={18}/>Новий запис
            </NavLink>
            <div className="navigation-item">
                <button type="button" className={`navigation-toggle ${isBoardActive ? 'active' : ''}`} onClick={() => setIsDropdownOpen(!isDropdownOpen)} aria-expanded={isDropdownOpen}>
                    Моя дошка <ChevronDown size={18} className={isDropdownOpen ? 'rotated' : ''}/>
                    {isDropdownOpen && (
                        <div className='navigation-dropdown'>
                            <Link to="/board" onClick={closeDropdown}>Усі записи</Link>
                            <Link to="/board?type=memory" onClick={closeDropdown}>Спогади</Link>
                            <Link to="/board?type=plan" onClick={closeDropdown}>Плани</Link>
                        </div>
                    )}
                </button>
            </div>
            <NavLink to="/profile" className="navigation-link" onClick={closeDropdown}>Профіль</NavLink>
            <NavLink to="/contacts" className="navigation-link" onClick={closeDropdown}>Контакти</NavLink>
        </nav>
    )
}