import { useState, useRef } from "react";
import { CSSTransition } from "react-transition-group";

const CssTr = () => {
  const nodeRef = useRef(null);
  let [show, setShow] = useState(true);

  const toggleShow = () => {
    setShow(!show);
  }
  return (
    <>
      <CSSTransition
        nodeRef={nodeRef}
        in={show}
        timeout={3000}
        classNames="cssSquare"
      >
        <div
          ref={nodeRef}
          className="cssSquare"
        >
          Hello
        </div>
      </CSSTransition>
      <button className="btn btn-primary" onClick={toggleShow}>Show</button>
    </>
  )
};

export default CssTr;