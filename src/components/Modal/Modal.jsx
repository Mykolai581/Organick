import { useRef } from "react";
import { Transition } from "react-transition-group";
import "./Modal.css";

export default function Modal({ isOpen, onClose, children }) {
  const nodeRef = useRef(null);

  function onWrapperClick(e) {
    if (e.target.classList.contains("modal__wrapper")) onClose();
  }

  return (
    <Transition
      in={isOpen}
      timeout={300}
      mountOnEnter
      unmountOnExit
      nodeRef={nodeRef}
    >
      {(state) => (
        <div ref={nodeRef} className={`modal modal--${state}`}>
          <div className="modal__wrapper" onClick={onWrapperClick}>
            <div className="modal__content">
              <button className="modal__close-button" onClick={onClose}>
                ✖
              </button>
              {children}
            </div>
          </div>
        </div>
      )}
    </Transition>
  );
}
