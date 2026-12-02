import { Search } from 'lucide-react'
import '../styles/BoardControls.scss'

export const BoardControls = ({ type, onTypeChange, search, onSearchChange, sort, onSortChange }) => {
    return (
        <div className="board-controls">
            <div className="board-filters">
                <button type="button" className={!type ? 'active' : ''} onClick={() => onTypeChange(null)}>
                    Усі записи
                </button>
                <button type="button" className={type === 'memory' ? 'active' : ''} onClick={() => onTypeChange('memory')}>
                    Спогади
                </button>
                <button type="button" className={type === 'plan' ? 'active' : ''} onClick={() => onTypeChange('plan')}>
                    Плани
                </button>
            </div>

            <div className="board-tools">
                <div className="board-search">
                    <Search size={18} />
                    <input type="search" placeholder="Знайти запис..." value={search} onChange={e => onSearchChange(e.target.value)} aria-label="Пошук записів" />
                </div>

                <select className="board-sort" value={sort} onChange={e => onSortChange(e.target.value)} aria-label="Сортування записів">
                    <option value="newest">Спочатку нові</option>
                    <option value="oldest">Спочатку старі</option>
                    <option value="az">За назвою: А–Я</option>
                    <option value="za">За назвою: Я–А</option>
                </select>
            </div>
        </div>
    )
}