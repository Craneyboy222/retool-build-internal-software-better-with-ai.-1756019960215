import React from 'react';

export function Loader() {
  return <div className="loader">Loading...</div>;
}

export function Modal({ children, onClose }: { children: React.ReactNode, onClose: () => void }) {
  return (
    <div className="modal">
      <div className="modal-content">
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export function Button({ onClick, children }: { onClick: () => void, children: React.ReactNode }) {
  return <button onClick={onClick} className="btn">{children}</button>;
}