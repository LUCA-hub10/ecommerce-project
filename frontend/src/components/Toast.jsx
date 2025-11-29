import React from "react";

const Toast = ({ message, show }) => {
  return (
    <div
      className={`toast align-items-center text-white bg-success border-0 position-fixed bottom-0 end-0 m-3 ${
        show ? "show" : "hide"
      }`}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      style={{ minWidth: "200px" }}
    >
      <div className="d-flex">
        <div className="toast-body">{message}</div>
        <button
          type="button"
          className="btn-close btn-close-white me-2 m-auto"
          data-bs-dismiss="toast"
          aria-label="Close"
        ></button>
      </div>
    </div>
  );
};

export default Toast;
