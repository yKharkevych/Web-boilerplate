import { ChevronLeft, ChevronRight } from 'lucide-react'
import '../styles/Pagination.scss'

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    if (totalPages <= 1) return null

    return (
        <div className="pagination">
            <button type="button" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Попередня сторінка">
                <ChevronLeft size={20} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
                <button key={index + 1} type="button" className={currentPage === index + 1 ? 'active' : ''} onClick={() => onPageChange(index + 1)} aria-current={currentPage === index + 1 ? 'page' : undefined}>
                    {index + 1}
                </button>
            ))}

            <button type="button" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Наступна сторінка">
                <ChevronRight size={20} />
            </button>
        </div>
    )
}