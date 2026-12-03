import { useState, useEffect } from 'react'

export function useImageUrl(image) {
    const [imageUrl, setImageUrl] = useState('')

    useEffect(() => {
        const url = image ? URL.createObjectURL(image) : ''

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setImageUrl(url)

        return () => {
            if (url) URL.revokeObjectURL(url)
        }
    }, [image])

    return imageUrl
}