import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { Slider } from '../components/Slider'
import { EntryGrid } from '../components/EntryGrid'
import { BoardControls } from '../components/BoardControls'
import { Pagination } from '../components/Pagination'
import { EntryModal } from '../components/EntryModal'
import { useAuth } from '../hooks/useAuth'
import { getEntries, deleteEntry } from '../services/entryService'
import '../styles/BoardPage.scss'

function BoardPage() {
    const { user } = useAuth()
    const [searchParams, setSearchParams] = useSearchParams()
    const type = searchParams.get('type')

    const [userEntries, setUserEntries] = useState([])
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('newest')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [selectedEntry, setSelectedEntry] = useState(null)
    const navigate = useNavigate()

    const entriesPerPage = 10
    const currentPage = Math.max(1, parseInt(searchParams.get('page'), 10) || 1)

    useEffect(() => {
        let cancelled = false

        async function loadEntries() {
            setLoading(true)
            setError('')
            setUserEntries([])

            try {
                const data = await getEntries(user.uid)

                if (!cancelled) {
                    setUserEntries(data)
                }
            } catch (error) {
                console.error(error)

                if (!cancelled) {
                    setError('Не вдалося завантажити записи.')
                }
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }

        loadEntries()

        return () => {
            cancelled = true
        }
    }, [user.uid])

    function handleTypeChange(newType) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)

            if (newType) {
                params.set('type', newType)
            } else {
                params.delete('type')
            }

            params.delete('page')
            return params
        })
    }

    function handlePageChange(page) {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)

            if (page === 1) {
                params.delete('page')
            } else {
                params.set('page', page)
            }

            return params
        })
    }

    function handleSearchChange(value) {
        setSearch(value)
        handlePageChange(1)
    }

    function handleSortChange(value) {
        setSort(value)
        handlePageChange(1)
    }

    function handleEntryClick(entry) {
        setSelectedEntry(entry)
    }

    const entries = userEntries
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

    const totalPages = Math.ceil(entries.length / entriesPerPage)
    const activePage = Math.min(currentPage, Math.max(1, totalPages))
    const startIndex = (activePage - 1) * entriesPerPage
    const visibleEntries = entries.slice(startIndex, startIndex + entriesPerPage)

    function closeModal() {
        setSelectedEntry(null)
    }

    function handleEdit(entry) {
        closeModal()
        navigate(`/edit/${entry.id}`)
    }

    async function handleDelete(entry) {
        await deleteEntry(entry.id, user.uid)
        setUserEntries(prev => prev.filter(item => item.id !== entry.id))
        closeModal()
    }

    function handleComplete(entry) {
        closeModal()
        navigate(`/edit/${entry.id}`, { state: { isCompleting: true } })
    }

    return (
        <div className="board-page">
            {!type && <Slider />}

            <h2 className="board-title">
                {type === 'memory' ? 'Спогади' : type === 'plan' ? 'Плани' : 'Моя дошка'}
            </h2>

            <BoardControls type={type} onTypeChange={handleTypeChange} search={search} onSearchChange={handleSearchChange} sort={sort} onSortChange={handleSortChange} />
            
            {loading ? (
                <p className="board-loading">Завантаження записів...</p>
            ) : error ? (
                <p className="board-error" role="alert">{error}</p>
            ) : (
                <>
                    <p className="board-count">Знайдено записів: {entries.length}</p>

                    <EntryGrid entries={visibleEntries} onEntryClick={handleEntryClick} />

                    <Pagination currentPage={activePage} totalPages={totalPages} onPageChange={handlePageChange} />
                </>
            )}

            {selectedEntry && (
                    <EntryModal entry={selectedEntry} onClose={closeModal} onEdit={handleEdit} onDelete={handleDelete} onComplete={handleComplete} />
            )}
        </div>
    )
}

export default BoardPage