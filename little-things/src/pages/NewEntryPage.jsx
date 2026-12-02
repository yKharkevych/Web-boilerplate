import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, Sparkles, ImagePlus, X } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { addEntry } from '../services/entryService'
import '../styles/NewEntryPage.scss'

export const NewEntryPage = () => {
    const { user } = useAuth()
    const navigate = useNavigate()
    const fileInput = useRef(null)

    const [type, setType] = useState('memory')
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [eventDate, setEventDate] = useState('')
    const [image, setImage] = useState(null)
    const [preview, setPreview] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const today = new Date().toLocaleDateString('sv-SE')

    useEffect(() => {
        if (!image) return

        const url = URL.createObjectURL(image)
        setPreview(url)

        return () => URL.revokeObjectURL(url)
    }, [image])

    function handleTypeChange(newType) {
        setType(newType)
        setError('')
    }

    function handleImageChange(e) {
        const file = e.target.files[0]
        if (!file) return

        setError('')

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setError('Оберіть фотографію у форматі JPG, PNG або WebP.')
            e.target.value = ''
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Розмір фотографії не повинен перевищувати 5 МБ.')
            e.target.value = ''
            return
        }

        setImage(file)
    }

    function removeImage() {
        setImage(null)
        setPreview('')
        fileInput.current.value = ''
    }

    async function handleSubmit(e) {
        e.preventDefault()
        setError('')

        if (loading) return

        if (!title.trim()) {
            setError('Введіть назву запису.')
            return
        }

        if (type === 'memory') {
            if (!image) {
                setError('Додайте фотографію спогаду.')
                return
            }

            if (!eventDate) {
                setError('Оберіть дату події.')
                return
            }

            if (eventDate > today) {
                setError('Дата спогаду не може бути в майбутньому.')
                return
            }
        }

        const entry = {
            id: crypto.randomUUID(),
            userId: user.uid,
            type,
            title: title.trim(),
            description: description.trim(),
            image,
            createdAt: new Date().toISOString(),
            eventDate: type === 'memory' ? eventDate : null
        }

        setLoading(true)

        try {
            await addEntry(entry)
            navigate('/board')
        } catch (error) {
            console.error(error)
            setError('Не вдалося зберегти запис. Спробуйте ще раз.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="new-entry-page">
            <h2 className="new-entry-title">Новий запис ♡</h2>
            <p className="new-entry-subtitle">Збережи те, що важливо для тебе</p>

            <form className="new-entry-form" onSubmit={handleSubmit} noValidate>
                <div className="entry-type">
                    <button type="button" className={type === 'memory' ? 'active' : ''} onClick={() => handleTypeChange('memory')} aria-pressed={type === 'memory'}>
                        <Heart size={20} /> Спогад
                    </button>
                    <button type="button" className={type === 'plan' ? 'active' : ''} onClick={() => handleTypeChange('plan')} aria-pressed={type === 'plan'}>
                        <Sparkles size={20} /> План
                    </button>
                </div>

                <div className="new-entry-fields">
                    <div className="entry-upload">
                        <label htmlFor="entry-image">
                            Фотографія {type === 'memory' ? '*' : ''}
                        </label>

                        <input ref={fileInput} type="file" id="entry-image" accept="image/jpeg,image/png,image/webp" onChange={handleImageChange} hidden />

                        {image ? (
                            <div className="entry-preview">
                                <img src={preview} alt="Обрана фотографія" />
                                <button type="button" className="remove-image" onClick={removeImage} aria-label="Видалити фотографію">
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <button type="button" className="entry-upload-area" onClick={() => fileInput.current.click()}>
                                <ImagePlus size={42} />
                                <span>Додати фотографію</span>
                                <small>JPG, PNG, WebP · до 5 МБ</small>
                            </button>
                        )}

                        <p className="entry-upload-hint">
                            {type === 'memory' ? "Обов'язкове поле" : "Необов'язкове поле"}
                        </p>
                    </div>

                    <div className="entry-details">
                        <div className="new-entry-field">
                            <label htmlFor="entry-title">Назва *</label>
                            <input type="text" id="entry-title" value={title} onChange={e => setTitle(e.target.value)} maxLength={100} placeholder={type === 'memory' ? 'Мій особливий день' : 'Моя маленька мрія'} required />
                        </div>

                        <div className="new-entry-field">
                            <label htmlFor="entry-description">Опис</label>
                            <textarea id="entry-description" value={description} onChange={e => setDescription(e.target.value)} maxLength={2000} rows={6} placeholder="Розкажи трохи більше..." />
                        </div>

                        {type === 'memory' && (
                            <div className="new-entry-field">
                                <label htmlFor="event-date">Дата події *</label>
                                <input type="date" id="event-date" value={eventDate} max={today} onChange={e => setEventDate(e.target.value)} required />
                            </div>
                        )}
                    </div>
                </div>

                {error && <p className="new-entry-error" role="alert">{error}</p>}

                <div className="new-entry-actions">
                    <button type="button" className="entry-cancel" onClick={() => navigate('/board')} disabled={loading}>
                        Скасувати
                    </button>
                    <button type="submit" className="entry-save" disabled={loading}>
                        {loading ? 'Збереження...' : type === 'memory' ? 'Зберегти спогад' : 'Зберегти план'}
                    </button>
                </div>
            </form>
        </div>
    )
}