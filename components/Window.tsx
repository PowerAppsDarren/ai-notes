
import React, { useRef } from 'react';
import TitleBar from './TitleBar';
import useDraggable from '../hooks/useDraggable';

interface WindowProps {
  title: string;
  children: React.ReactNode;
}

const Window: React.FC<WindowProps> = ({ title, children }) => {
  const windowRef = useRef<HTMLDivElement>(null);
  const titleBarRef = useRef<HTMLDivElement>(null);

  useDraggable(windowRef, titleBarRef);

  return (
    <div
      ref={windowRef}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-gray-100 rounded-xl shadow-2xl flex flex-col overflow-hidden border border-black/10"
      style={{ minWidth: '400px', minHeight: '300px' }}
    >
      <div ref={titleBarRef}>
        <TitleBar title={title} />
      </div>
      <div className="flex-grow p-4 overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default Window;
