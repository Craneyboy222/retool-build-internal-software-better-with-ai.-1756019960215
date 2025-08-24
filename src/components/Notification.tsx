import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => (
  <div
    role="alert"
    className="bg-white shadow-lg rounded-lg p-4 max-w-sm mx-auto"
  >
    <div className="flex justify-between items-start">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <p className="mt-1 text-gray-600">{message}</p>
      </div>
      <button
        onClick={onClose}
        aria-label="Close notification"
        className="text-gray-500 hover:text-gray-700"
      >
        &times;
      </button>
    </div>
  </div>
);

export default Notification;
