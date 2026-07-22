import React, { useContext, useState } from 'react';
import { ChatContext } from '../context/ChatContext';

export const History = () => {
  const { state, dispatch } = useContext(ChatContext);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const loadConversation = (index) => {
    dispatch({ type: 'LOAD_CONVERSATION', payload: index });
  };

  const deleteConversation = (index) => {
    if (window.confirm('¿Eliminar esta conversación?')) {
      dispatch({ type: 'DELETE_CONVERSATION', payload: index });
    }
  };

  return (
    <div className="w-72 bg-gray-50 h-screen overflow-y-auto border-r border-gray-200 flex flex-col shadow-md">
      <div className="p-4 border-b border-gray-200 bg-white">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
          📜 Historial
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          {state.history.length} conversaciones guardadas
        </p>
      </div>

      <div className="flex-1 p-3 space-y-2 overflow-y-auto">
        {state.history.length === 0 ? (
          <div className="text-center text-gray-400 mt-10">
            <p className="text-2xl">🗂️</p>
            <p className="text-sm">Sin conversaciones</p>
            <p className="text-xs">Empieza un chat y guárdalo</p>
          </div>
        ) : (
          state.history.map((conv, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div
                className="p-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150"
                onClick={() => loadConversation(index)}
              >
                <p className="font-medium text-gray-800 text-sm truncate">
                  {conv.title || 'Nueva conversación'}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-gray-400">
                    {new Date(conv.timestamp).toLocaleDateString('es-ES', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                    {conv.messages.length} msgs
                  </span>
                </div>
              </div>
              {hoveredIndex === index && (
                <button
                  onClick={() => deleteConversation(index)}
                  className="w-full bg-red-50 text-red-600 text-xs font-medium py-2 hover:bg-red-100 transition-colors duration-150 flex items-center justify-center gap-1"
                >
                  🗑️ Eliminar
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

