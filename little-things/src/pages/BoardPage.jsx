import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Slider } from '../components/Slider'
import { EntryGrid } from '../components/EntryGrid'
import { BoardControls } from '../components/BoardControls'
import { mockEntries } from '../data/mockEntries'
import '../styles/BoardPage.scss'

function BoardPage() {
    const [searchParams, setSearchParams] = useSearchParams()
    const type = searchParams.get('type')
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('newest')

    function handleTypeChange(newType) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)

            if (newType) {
                params.set('type', newType)
            } else {
                params.delete('type')
            }

            return params
        })
    }

    function handleEntryClick(entry) {
        console.log(entry)
    }

    const entries = mockEntries
        .filter(entry => !type || entry.type === type)
        .filter(entry => entry.title.toLowerCase().includes(search.trim().toLowerCase()))
        .sort((a, b) => {
            const dateA = a.eventDate || a.createdAt
            const dateB = b.eventDate || b.createdAt

            switch (sort) {
                case 'newest':
                    return new Date(dateB) - new Date(dateA)
                case 'oldest':
                    return new Date(dateA) - new Date(dateB)
                case 'az':
                    return a.title.localeCompare(b.title, 'uk')
                case 'za':
                    return b.title.localeCompare(a.title, 'uk')
                default:
                    return 0
            }
        })

    return (
        <div className="board-page">
            {!type && <Slider />}

            <h2 className="board-title">
                {type === 'memory' ? 'Спогади' : type === 'plan' ? 'Плани' : 'Моя дошка'}
            </h2>

            <BoardControls type={type} onTypeChange={handleTypeChange} search={search} onSearchChange={setSearch} sort={sort} onSortChange={setSort} />

            <p className="board-count">Знайдено записів: {entries.length}</p>

            <EntryGrid entries={entries} onEntryClick={handleEntryClick} />
        </div>
    )
}

export default BoardPage