import React, { useEffect, useRef } from 'react'

type Props = {
  onChar: (value: string) => void
  onDelete: () => void
  onEnter: () => void
  guesses: string[]
  currentGuess: string
  isRevealing?: boolean
  onGuessChange: (value: string) => void
  onEnterWithValue: (value: string) => void
}

export const Keyboard = ({
  currentGuess,
  onGuessChange,
  onEnterWithValue,
}: Props) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const isComposingRef = useRef(false)
  const justFinishedComposingRef = useRef(false)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (currentGuess === '') {
      if (inputRef.current) inputRef.current.value = ''
    }
  }, [currentGuess])

  const handleCompositionStart = () => {
    isComposingRef.current = true
    justFinishedComposingRef.current = false
  }

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    isComposingRef.current = false
    justFinishedComposingRef.current = true
    onGuessChange(e.currentTarget.value)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isComposingRef.current || justFinishedComposingRef.current) {
      justFinishedComposingRef.current = false
      return
    }
    onGuessChange(e.target.value)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isComposingRef.current) {
      // inputの現在値を直接渡す
      const currentValue = inputRef.current?.value ?? ''
      onEnterWithValue(currentValue)
    }
  }

  const handleSubmit = () => {
    const currentValue = inputRef.current?.value ?? ''
    onEnterWithValue(currentValue)
  }

  return (
    <div className="flex flex-col items-center mt-4 gap-2">
      <div className="flex items-center gap-2 w-full max-w-sm px-4">
        <input
          ref={inputRef}
          type="text"
          defaultValue=""
          onCompositionStart={handleCompositionStart}
          onCompositionEnd={handleCompositionEnd}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className="
            flex-1 border-2 border-gray-300 rounded-lg px-3 py-2
            text-lg text-center focus:outline-none focus:border-blue-500
            dark:bg-gray-800 dark:border-gray-600 dark:text-white
          "
          placeholder="観測点名を入力..."
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        <button
          onClick={() => {
            if (inputRef.current) {
              inputRef.current.value = inputRef.current.value.slice(0, -1)
              onGuessChange(inputRef.current.value)
            }
          }}
          className="px-3 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg text-sm font-bold hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          ⌫
        </button>
        <button
          onClick={handleSubmit}
          className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-bold hover:bg-blue-600"
        >
          決定
        </button>
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Enterキーまたは「決定」ボタンで送信
      </p>
    </div>
  )
}