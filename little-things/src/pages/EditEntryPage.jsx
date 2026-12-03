import { useState, useEffect } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getEntry } from '../services/entryService'
import { EntryForm } from '../components/EntryForm'

export const EditEntryPage = () => {
    const { id } = useParams()
    const { user } = useAuth()
    const { state } = useLocation()

    const [entry, setEntry] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let cancelled = false

        async function loadEntry() {
            setLoading(true)
            setError('')

            try {
                const data = await getEntry(id, user.uid)

                if (!cancelled) setEntry(data)
            } catch (error) {
                console.error(error)
                if (!cancelled) setError('Не вдалося завантажити запис.')
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        loadEntry()

        return () => {
            cancelled = true
        }
    }, [id, user.uid])

    if (loading) return <p className="board-loading">Завантаження запису...</p>
    if (error) return <p className="board-error" role="alert">{error}</p>
    if (!entry) return null

    return <EntryForm key={`${entry.id}-${!!state?.isCompleting}`} entry={state?.isCompleting ? { ...entry, type: 'memory' } : entry} />
}