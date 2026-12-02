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

export async function deleteEntry(id) {
    const db = await dbPromise
    await db.delete('entries', id)
}