import { openDB } from 'idb'

export const dbPromise = openDB('little-things', 1, {
    upgrade(db) {
        const store = db.createObjectStore('entries', {
            keyPath: 'id'
        })

        store.createIndex('userId', 'userId')
    }
})