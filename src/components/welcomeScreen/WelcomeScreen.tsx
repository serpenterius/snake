import type { Level } from '../../types/level'

import './welcomeScreen.css'

type Props = {
    changeLevel: (level: Level) => void
}

export function WelcomeScreen({changeLevel}: Props) {
    return (
        <div className="welcome">
            <p>Выберите сложность</p>

            <div className='levels'>
                <button onClick={() => changeLevel('low')}>Low</button>
                <button onClick={() => changeLevel('medium')}>Medium</button>
                <button onClick={() => changeLevel('high')}>High</button>
            </div>
        </div>
    )
}