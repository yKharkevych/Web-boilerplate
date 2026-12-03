import { dbPromise } from './database'

export async function addEntry(entry) {
    const db = await dbPromise
    await db.add('entries', entry)
}

export async function getEntries(userId) {
    const db = await dbPromise
    return await db.getAllFromIndex('entries', 'userId', userId)
}

export async function updateEntry(entry) {
    const db = await dbPromise
    await db.put('entries', entry)
}

export async function deleteEntry(id, userId) {
    const db = await dbPromise
    const transaction = db.transaction('entries', 'readwrite')
    const entry = await transaction.store.get(id)

    if (!entry || entry.userId !== userId) {
        throw new Error('Запис не знайдено.')
    }

    await transaction.store.delete(id)
    await transaction.done
}

export async function getEntry(id, userId) {
    const db = await dbPromise
    const entry = await db.get('entries', id)

    if (!entry || entry.userId !== userId) {
        throw new Error('Запис не знайдено.')
    }

    return entry
}