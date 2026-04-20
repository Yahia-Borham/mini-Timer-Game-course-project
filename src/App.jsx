




import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

export default function App() {

  return (
    <>
      <Player />
      <div id="challenges">
        <TimerChallenge title={"Easy"} userTime={5} />
        <TimerChallenge title={"Normal"} userTime={4} />
        <TimerChallenge title={"Hard"} userTime={3} />
        <TimerChallenge title={"Grounded"} userTime={1} />

      </div>

    </>
  );
}

