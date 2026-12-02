import { useEffect, useRef } from 'react'
import { X, Heart, Sparkles, CalendarDays, Pencil, Trash2, Check } from 'lucide-react'
import { useImageUrl } from '../hooks/useImageUrl'
import '../styles/EntryModal.scss'

export const EntryModal = ({ entry, onClose, onEdit, onDelete, onComplete }) => {
    const dialogRef = useRef(null)
    const imageUrl = useImageUrl(entry.image)
    const isMemory = entry.type === 'memory'

    useEffect(() => {
        const dialog = dialogRef.current
        dialog.showModal()

        return () => dialog.close()
    }, [])

    function formatDate(date, timeZone) {
        return new Date(date).toLocaleDateString('uk-UA', { timeZone })
    }

    function handleBackdropClick(e) {
        if (e.target === e.currentTarget) {
            onClose()
        }
    }

    return (
        <dialog ref={dialogRef} className="entry-modal" onClick={handleBackdropClick} onCancel={e => { e.preventDefault(); onClose() }} aria-labelledby="modal-title">
            <div className="entry-modal-inner">
                <div className="entry-modal-header">
                    <span className="entry-modal-type">
                        {isMemory ? <Heart size={18} /> : <Sparkles size={18} />}
                        {isMemory ? 'Спогад' : 'План'}
                    </span>

                    <button type="button" className="entry-modal-close" onClick={onClose} aria-label="Закрити">
                        <X size={24} />
                    </button>
                </div>

                <div className={`entry-modal-body ${entry.image ? '' : 'without-image'}`}>
                    {imageUrl && (
                        <img className="entry-modal-image" src={imageUrl} alt={entry.title} />
                    )}

                    <div className="entry-modal-details">
                        <h2 id="modal-title" className="entry-modal-title">{entry.title}</h2>

                        {entry.description && (
                            <p className="entry-modal-description">{entry.description}</p>
                        )}

                        <div className="entry-modal-dates">
                            {isMemory && entry.eventDate && (
                                <p>
                                    <CalendarDays size={16} />
                                    Дата події: {formatDate(entry.eventDate, 'UTC')}
                                </p>
                            )}

                            <p>
                                <CalendarDays size={16} />
                                Створено: {formatDate(entry.createdAt)}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="entry-modal-actions">
                    {!isMemory && (
                        <button type="button" className="modal-complete" onClick={() => onComplete(entry)} disabled={!onComplete}>
                            <Check size={18} /> Перетворити на спогад
                        </button>
                    )}

                    <div className="entry-modal-buttons">
                        <button type="button" className="modal-edit" onClick={() => onEdit(entry)} disabled={!onEdit}>
                            <Pencil size={18} /> Редагувати
                        </button>

                        <button type="button" className="modal-delete" onClick={() => onDelete(entry)} disabled={!onDelete}>
                            <Trash2 size={18} /> Видалити
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    )
}