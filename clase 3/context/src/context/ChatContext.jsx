import React, { createContext, useReducer, useContext } from 'react';

// Estado inicial
const initialState = {
  messages: [],
  history: [],
  currentConversation: null,
  loading: false
};

const chatReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_MESSAGE':
      return {
        ...state,
        messages: [...state.messages, action.payload]
      };
    
    case 'SAVE_CONVERSATION':
      const newConversation = {
        id: Date.now(),
        messages: state.messages,
        timestamp: new Date().toISOString(),
        title: state.messages[0]?.content?.substring(0, 30) || 'Nueva conversación'
      };
      return {
        ...state,
        history: [newConversation, ...state.history],
        messages: []
      };
    
    case 'LOAD_CONVERSATION':
      const conversation = state.history[action.payload];
      return {
        ...state,
        messages: conversation.messages,
        currentConversation: action.payload
      };
    
    case 'DELETE_CONVERSATION':
      const newHistory = state.history.filter((_, index) => index !== action.payload);
      return {
        ...state,
        history: newHistory,
        currentConversation: null,
        messages: state.currentConversation === action.payload ? [] : state.messages
      };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    default:
      return state;
  }
};


export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  
  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat debe ser usado dentro de ChatProvider');
  }
  return context;
};

