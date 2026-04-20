







const Result = ({ time, userTime, showDialog, timeReset }) => {


    const remainingTime = (time / 1000).toFixed(2)
    let score = Math.round((1 - time / (userTime * 1000)) * 100)
    if (score == 100)
        score = 0
    return (
        <dialog className="result-modal" ref={showDialog} >
            <h2>You {time != 0 ? "Win" : "Lost"}</h2>
            <h2>Your score {score}</h2>
            <p>The target time was <strong>{userTime} second{userTime === 1 ? "" : "s"}</strong></p>
            <p>You stoped the timer with<strong>{remainingTime} seconds left.</strong></p>
            <form method="dialog" onSubmit={timeReset}>
                <button>Close</button>
            </form>
        </dialog>
    )


}
export default Result