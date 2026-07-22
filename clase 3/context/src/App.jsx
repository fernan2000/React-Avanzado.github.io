import React from 'react';
import { ChatProvider } from './context/ChatContext';
import { Chat } from './components/Chat';
import { History } from './components/History';

function App() {
  return (
    <ChatProvider>
      <div className="flex h-screen bg-gray-100">
        <History />
        <div className="flex-1">
          <Chat />
        </div>
      </div>
    </ChatProvider>
  );
}

export default App;
