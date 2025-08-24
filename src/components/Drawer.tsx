import React, { useState } from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children }) => {
  return (
    <Transition show={isOpen} enter="transition ease-out duration-300" enterFrom="transform -translate-x-full" enterTo="transform translate-x-0" leave="transition ease-in duration-300" leaveFrom="transform translate-x-0" leaveTo="transform -translate-x-full">
      <div className="fixed inset-0 flex">
        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:bg-gray-200" onClick={onClose} aria-label="Close drawer">
              <span className="sr-only">Close panel</span>
              <svg className="h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">{children}</div>
        </div>
        <div className="flex-shrink-0 w-14" aria-hidden="true">
          {/* Empty div to maintain layout */}
        </div>
      </div>
    </Transition>
  );
};

export default Drawer;