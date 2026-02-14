import { useState } from "react";
import pushup from "./images/pusht.jpg"

function IncDec() {

  var imageUrl = pushup;

  var state1 = useState(0);
  var reps = state1[0];
  var setReps = state1[1];

  var state2 = useState("");
  var message = state2[0];
  var Message = state2[1];

  function increase() {
    setReps(reps + 1);
    Message("💪 Do one more rep!");

    setTimeout(function () {
      Message("");
    }, 2000)
  }

  function decrease() {
    if (reps > 0) {
      setReps(reps - 1);
      Message("");
    } else {
      Message("🔥 You can still do one rep!");
    }
  }

  return (
    <div
      className="container"
      style={{ backgroundImage: "url(" + imageUrl + ")" }}
    >
      <div className="blur-layer"></div>

      <div className="card">
        <img src={imageUrl} alt="pushup" className="top-image"></img>

        <div className="card-content">
          <h2>Push-Up Tracker</h2>

          <h1 className="count">{reps}</h1>

          <div className="button-group">
            <button className="btn red" onClick={decrease}>−</button>
            <button className="btn green" onClick={increase}>+</button>
          </div>

          <p className="message">{message}</p>
        </div>
      </div>
    </div>
  );
}

export default IncDec;
