import './endGame.css'

type Props = {
    restartGame: () => void
}

export default function EndGame({restartGame}: Props) {
    return (
        <div className="end-game-wrapper">
            <p>Вы проиграли</p>
            <button onClick={() => restartGame} className='retry-button'>
                <b>Начать игру заново</b>
            </button>
        </div>
    )
}