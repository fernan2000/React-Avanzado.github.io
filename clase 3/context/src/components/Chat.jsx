import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../context/ChatContext';
import { useOllama } from '../hooks/useOllama';

export const Chat = () => {
  const { state, dispatch } = useChat();
  const { sendMessage, loading, error } = useOllama();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);


  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;



    dispatch({
      type: 'ADD_MESSAGE',
      payload: { 
        role: 'user', 
        content: input, 
        timestamp: new Date().toISOString() 
      }
    });

    const userMessage = input;
    setInput('');
    dispatch({ type: 'SET_LOADING', payload: true });


    const response = await sendMessage(userMessage);
    
    if (response) {
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { 
          role: 'assistant', 
          content: response, 
          timestamp: new Date().toISOString() 
        }
      });
    }

    dispatch({ type: 'SET_LOADING', payload: false });
  };

  const handleNewChat = () => {
    if (state.messages.length > 0) {
      dispatch({ type: 'SAVE_CONVERSATION' });
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <h1 className="text-xl font-semibold text-gray-800">
            💬 Chat con DeepSeek
          </h1>
          <button
            onClick={handleNewChat}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2 text-sm font-medium shadow-sm"
          >
            <span>+</span> Nueva conversación
          </button>
        </div>
      </div>



      <div className="flex-1 overflow-y-auto p-4 max-w-4xl w-full mx-auto space-y-4">
        {state.messages.length === 0 ? (
          <div className="text-center text-gray-400 mt-20">
            <p className="text-2xl mb-2">👋</p>
            <p className="text-lg font-medium">¡Hola! Soy DeepSeek</p>
            <p className="text-sm">Pregúntame lo que quieras</p>
          </div>
        ) : (
          state.messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-white text-gray-800 rounded-bl-none border border-gray-200'
                }`}
              >
                <div className="whitespace-pre-wrap break-words">
                  {msg.content}
                </div>
                <div className={`text-xs mt-1 ${
                  msg.role === 'user' ? 'text-blue-200' : 'text-gray-400'
                }`}>
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))
        )}
        
        {/* Indicador de carga */}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl rounded-bl-none px-5 py-3 shadow-sm border border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        
        {/* Error */}
        {error && (
          <div className="text-center text-red-500 text-sm bg-red-50 p-3 rounded-lg">
            ⚠️ Error: {error}
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>


      <div className="bg-white border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe tu mensaje..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 font-medium shadow-sm flex items-center gap-2"
          >
            {loading ? (
              <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              'Enviar →'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

