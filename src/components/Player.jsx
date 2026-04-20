




import { useState, useRef } from "react";


export default function Player() {

  const [labelName, setLableName] = useState("unknown entity")
  const playerName = useRef()

  const PutName = () => {

    setLableName(playerName.current.value)

  }

  return (
    <section id="player">
      <h2>Welcome {labelName}</h2>
      <p>
        <input type="text" ref={playerName} />
        <button onClick={PutName}>Set Name</button>
      </p>
    </section>
  );
}


