
import React from 'react';
import Window from './components/Window';
import NotesApp from './components/NotesApp';

const App: React.FC = () => {
  return (
    <main className="h-screen w-screen bg-gray-200 overflow-hidden relative">
      {/* Desktop Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')"}}
      ></div>
      <div className="absolute inset-0 bg-black/10"></div>

      {/* Application Window */}
      <div className="flex items-center justify-center h-full w-full">
        <Window title="AI Notes">
          <NotesApp />
        </Window>
      </div>
    </main>
  );
};

export default App;
