import { useState } from 'react'
import Intro from './components/Intro'
import Question from './components/Question'
import Result from './components/Result'
import { questions } from './data/questions'
import { calculateResult } from './data/destinations'

export default function App() {
  const [step, setStep] = useState(0)      // 0=intro, 1-5=questions, 6=result
  const [answers, setAnswers] = useState([])

  const handleStart = () => setStep(1)

  const handleAnswer = (wi) => {
    const next = [...answers, wi]
    setAnswers(next)
    setStep(s => s + 1)
  }

  const handleRestart = () => {
    setAnswers([])
    setStep(0)
  }

  const result = step > questions.length ? calculateResult(answers) : null

  return (
    <div className="min-h-screen">
      {step === 0 && (
        <Intro onStart={handleStart} />
      )}
      {step >= 1 && step <= questions.length && (
        <Question
          key={step}
          question={questions[step - 1]}
          questionIndex={step - 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}
      {step > questions.length && result && (
        <Result result={result} onRestart={handleRestart} />
      )}
    </div>
  )
}
