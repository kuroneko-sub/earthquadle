import { Cell } from './Cell'
import { unicodeSplit } from '../../lib/words'

type Props = {
  guess: string
  solution: string
  className: string
}

export const CurrentRow = ({ guess, solution, className }: Props) => {
  const splitGuess = unicodeSplit(guess)
  // 入力中は入力した文字のみ表示（空マスなし）
  // ゲーム終了後などsolutionと同じ長さになった場合は揃える
  const emptyCells = splitGuess.length < solution.length
    ? Array.from(Array(solution.length - splitGuess.length))
    : []
  const classes = `flex justify-center mb-1 ${className}`

  return (
    <div className={classes}>
      {splitGuess.map((letter, i) => (
        <Cell key={i} value={letter} />
      ))}
      {emptyCells.map((_, i) => (
        <Cell key={i} />
      ))}
    </div>
  )
}