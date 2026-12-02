import { useSearchParams } from 'react-router-dom'
import { Slider } from '../components/Slider'

function BoardPage() {
    const [searchParams] = useSearchParams()
    const type = searchParams.get('type')

    return (
        <div className="board-page">
            {!type && <Slider />}

            <h2>
                {type === 'memory' 
                    ? 'Спогади' 
                    : type === 'plan' 
                        ? 'Плани' 
                        : 'Моя дошка'}
            </h2>
        </div>
    )
}

export default BoardPage