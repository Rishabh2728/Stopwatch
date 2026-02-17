import { useEffect, useState } from 'react'

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60

  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function Watch() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])

  useEffect(() => {
    if (!isRunning) return undefined

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning])

  const handleStartPause = () => {
    setIsRunning((prevRunning) => !prevRunning)
  }

  const handleReset = () => {
    setIsRunning(false)
    setSeconds(0)
    setLaps([])
  }

  const handleLap = () => {
    if (seconds === 0) return
    setLaps((prevLaps) => [formatTime(seconds), ...prevLaps])
    setSeconds(0)
    console.log("Lap")
  }

  return (
    <section className="watch-card">
      <h1>Stopwatch</h1>
      <p className="watch-time">{formatTime(seconds)}</p>
      <div className="watch-actions">
        <button type="button" onClick={handleStartPause}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={handleReset}>
          Reset
        </button>
        <button type="button" onClick={handleLap}>
          Lap
        </button>
      </div>
      {laps.length > 0 && (
        <ul className="lap-list">
          {laps.map((lapTime, index) => (
            <li key={`${lapTime}-${index}`} className="lap-item">
              <span>Lap {laps.length - index}</span>
              <span>{lapTime}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Watch
