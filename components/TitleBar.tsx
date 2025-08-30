
import React from 'react';

interface TitleBarProps {
  title: string;
}

const TrafficLight: React.FC<{ color: string }> = ({ color }) => (
  <div className={`w-3 h-3 rounded-full ${color}`}></div>
);

const TitleBar: React.FC<TitleBarProps> = ({ title }) => {
  return (
    <div className="h-9 bg-gray-200 flex items-center justify-between px-3 cursor-grab active:cursor-grabbing border-b border-gray-300">
      <div className="flex items-center space-x-2">
        <TrafficLight color="bg-red-500" />
        <TrafficLight color="bg-yellow-500" />
        <TrafficLight color="bg-green-500" />
      </div>
      <h1 className="text-sm font-medium text-gray-700 select-none">{title}</h1>
      <div className="w-16"></div> {/* Spacer */}
    </div>
  );
};

export default TitleBar;
