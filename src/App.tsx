import { useState, type JSX } from 'react'

import type { Level } from './types/level'

import { WelcomeScreen } from './components/welcomeScreen/WelcomeScreen'
import { Field } from './components/field/Field'
import EndGame from './components/endGame/EndGame'

import './App.css'

export type StatusGame =  'not started' | 'going' | 'finished'

function App() {
  const [level, setLevel] = useState<Level>('low')
  const [statusGame, setStatusGame] = useState<StatusGame>('not started');

  function changeLevel(selectedLevel: Level): void {
    setLevel(selectedLevel);
    setStatusGame('going');
  }

  function restartGame() {
    console.log('restart');
    setStatusGame('not started');
  }
  

  const status: Record<StatusGame, JSX.Element> = {
    'not started': <WelcomeScreen changeLevel={changeLevel} />,
    'going': <Field level={level} finishedGame={() => setStatusGame('finished')} />,
    'finished': <EndGame restartGame={restartGame} />
  }

  return (
    <>
      {/* {level === '' ? <WelcomeScreen changeLevel={changeLevel} />: null}
      {level !== '' ? <Field level={level} /> : null} */}
      
      {status[statusGame]}
    </>
  )
}

export default App
