import { useState, useRef } from "react";
import { Transition } from "react-transition-group";

const TransitionComp = () => {
  const nodeRef = useRef(null);
  let [show, setShow] = useState(true);

  const toggleShow = () => {
    setShow(!show);
  }
  return (
    <>
      <Transition
        nodeRef={nodeRef}
        in={show}
        timeout={2000}
        onEnter={(node) => {
          console.log("Enter");
        }}
        onExit={(node) => {
          console.log("Exit");
        }}
      >
        {state =>
          <div
            ref={nodeRef}
            className={`square square-${state}`}
          >
            {`square square-${state}`}
          </div>}
      </Transition>
      <button className="btn btn-primary" onClick={toggleShow}>Show</button>
    </>
  )
};

export default TransitionComp;