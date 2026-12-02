import { useState, useEffect } from 'react'
import '../styles/EntryCard.scss'

export const EntryCard = ({ entry, onClick }) => {
    const [imageUrl, setImageUrl] = useState('')

    useEffect(() => {
        if (!entry.image) {
            setImageUrl('')
            return
        }

        const url = URL.createObjectURL(entry.image)
        setImageUrl(url)

        return () => URL.revokeObjectURL(url)
    }, [entry.image])

    return (
        <button className={`entry-card ${entry.type}`} type="button" onClick={() => onClick(entry)}>
            {entry.image && imageUrl && (
                <img className="entry-image" src={imageUrl} alt={entry.title} loading="lazy" />
            )}

            <div className="entry-content">
                <h3 className="entry-title">{entry.title}</h3>

                {entry.type === 'memory' && entry.eventDate && (
                    <time className="entry-date" dateTime={entry.eventDate}>
                        {new Date(entry.eventDate).toLocaleDateString('uk-UA', {
                            timeZone: 'UTC'
                        })}
                    </time>
                )}
            </div>
        </button>
    )
}