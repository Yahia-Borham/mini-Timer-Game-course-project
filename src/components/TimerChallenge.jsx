






import { useState, useRef } from "react"
import Result from "./Result"

const TimerChallenge = ({ title, userTime }) => {

    const [time, setTime] = useState(userTime * 1000)
    const gameStart = time < (userTime * 1000) && time > 0
    const showenTime = Math.ceil((time / 1000))
    const stopTimer = useRef()
    const showDialog = useRef()

    const StartTimer = () => {

        stopTimer.current = setInterval(() => {
            setTime(previousTime => previousTime - 10)
        }, 10)

    }

    if (time <= 0) {
        clearInterval(stopTimer.current)
        showDialog.current.showModal()
    }


    const FinishTimer = () => {

        clearTimeout(stopTimer.current)
        showDialog.current.showModal()

    }


    const timeReset = () => {

        setTime(userTime * 1000)

    }

    return (
        <>
            {<Result showDialog={showDialog} time={time} userTime={userTime} timeReset={timeReset} />}
            <section className="challenge">
                <h2>{title}</h2>
                {time === 0 && <p>You Lost!</p>}
                <p className="challenge-time">{showenTime} second{showenTime > 1 ? "s" : ""}</p>
                <p><button onClick={gameStart ? FinishTimer : StartTimer}>{gameStart ? "Stop" : "Start"}Challenge</button></p>
                <p className={gameStart ? "active" : undefined}>{gameStart ? "Time is runnning..." : "Timer inactivate"}</p>
            </section>
        </>
    )

}
export default TimerChallenge