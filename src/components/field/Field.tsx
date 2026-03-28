import { useState, useEffect, useRef } from 'react'


import type { Level } from '../../types/level'
import { Cell } from '../cell/Cell'
import { Snake } from '../snake/Snake'

import './field.css'

type Coordinates = {
    width: number,
    height: number
}

type Props = {
    level: Level
    finishedGame: () => void
}

type FieldItem = 'cell' | 'snake' 

type Direction = 'w' | 'a' | 's' | 'd'


export function Field({level, finishedGame}: Props) {
    const LEVEL_MAP: Record<Level, Coordinates> = {
        'low': {width: 15, height: 15},
        'medium': {width: 30, height: 30},
        'high': {width: 40, height: 40}

    }
    const FIELD_SIZE: Coordinates = getLevel(level);
    const SNAKE_SPAWN_POSITION: Coordinates = {
        height: Math.floor(FIELD_SIZE.height / 2),
        width: Math.floor(FIELD_SIZE.width / 2)
    }
    const [snakePosition, setSnakePosition] = useState<Coordinates>(SNAKE_SPAWN_POSITION);
    let directionRef = useRef<Direction>('d');
    let nextDirection = useRef<Direction | string>('')

    const directionConflicts: Record<Direction, Direction> = {
        'a': 'd',
        'd': 'a',
        'w': 's',
        's': 'w'
    }

    useEffect(() => {
        function handleKey(e: KeyboardEvent) {
            if(['w', 'a', 's', 'd'].includes(e.key)) {
                if(directionConflicts[e.key as Direction] === directionRef.current || nextDirection.current !== '') {
                    return
                }

                nextDirection.current = e.key;
                directionRef.current = e.key as Direction;


                // prevDirectionRef.current = directionRef.current;
            }
        }

        document.addEventListener('keydown', handleKey);

        const tick = setInterval(() => {
            setSnakePosition(prev => {
                const result = updateSnake(
                    prev, // Координаты змейки
                    directionRef.current, // Направление, которое выбрал юзер.
                );

                nextDirection.current = '';
                return result
            });   
        }, 1000)

        return () => {
            document.removeEventListener('keydown', handleKey);
            clearInterval(tick);
        }
    }, [])

    useEffect(() => {
        if(
            snakePosition.height < 0 ||
            snakePosition.width < 0 ||
            snakePosition.height >= FIELD_SIZE.height ||
            snakePosition.width >= FIELD_SIZE.width
        ) {
            finishedGame();
        }
    }, [snakePosition])

    // Аргумент: уровень сложности.
    //Возвращает: объект, содержащий ширину и высоту поля.
    function getLevel(level: Level): Coordinates {
        return LEVEL_MAP[level]
    }

    // Аргументы: Ширина и высота поля. Координаты змеи.
    // Возвращает: Двумерную матрицу поля
    function renderField(FIELD_SIZE: Coordinates, snakePosition: Coordinates) {
        const {width, height} = FIELD_SIZE;
        let matrix: FieldItem[][] = [];

        for(let i = 0; i < height; i++) {
            let matrixRow : FieldItem[] = [];

            for(let j = 0; j < width; j++) {
                // Условие означает: если клетка является центром поля, то она будет клеткой змеи. Если нет - пустой клеткой
                if(i === snakePosition.height && j === snakePosition.width) {
                    matrixRow = [...matrixRow, 'snake']
                } else {
                    matrixRow = [...matrixRow, 'cell'];
                }
            }

            matrix = [...matrix, matrixRow];
        }
        return matrix
    }


    // Эта функция должна получать координаты змеи, и направление движения. После чего вытаскивать из Record то, что нужно сделать с координатами. После чего - возвращать объект.
    function updateSnake(snakeCoordinates: Coordinates, direction: Direction): Coordinates {
        let snake = {...snakeCoordinates};

        switch(direction) {
            case 'w':
                snake.height -= 1;
                break;
            case 'a':
                snake.width -= 1;
                break;
            case 's':
                snake.height += 1;
                break;
            case 'd':
                snake.width += 1;
                break;
        }
        return snake
    }

    return (
        <div className={`field ${level}`}>
            {
                renderField(FIELD_SIZE, snakePosition).map((item, height) => {
                    return item.map((item, width) => {
                        return item === 'cell' ? <Cell key={height + '-' + width}/> : <Snake key={height + '-' + width}/>
                    })
                })
            }
        </div>
    )
}
