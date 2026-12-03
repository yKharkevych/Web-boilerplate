import { useImageUrl } from '../hooks/useImageUrl'
import '../styles/EntryCard.scss'

export const EntryCard = ({ entry, onClick }) => {
    const imageUrl = useImageUrl(entry.image)

    return (
        <button className={`entry-card ${entry.type} ${!entry.image ? 'without-image' : ''}`} type="button" onClick={() => onClick(entry)}>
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