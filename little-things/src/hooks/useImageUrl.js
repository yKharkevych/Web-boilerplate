import { useState, useEffect } from 'react'

export function useImageUrl(image) {
    const [imageUrl, setImageUrl] = useState('')

    useEffect(() => {
        if (!image) {
            setImageUrl('')
            return
        }

        const url = URL.createObjectURL(image)
        setImageUrl(url)

        return () => URL.revokeObjectURL(url)
    }, [image])

    return imageUrl
}