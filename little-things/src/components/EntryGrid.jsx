import { EntryCard } from './EntryCard'
import '../styles/EntryGrid.scss'

export const EntryGrid = ({ entries, onEntryClick }) => {
    if (entries.length === 0) {
        return <p className="entry-empty">Поки тут немає записів ♡</p>
    }

    return (
        <div className="entry-grid">
            {entries.map(entry => (
                <EntryCard key={entry.id} entry={entry} onClick={onEntryClick} />
            ))}
        </div>
    )
}