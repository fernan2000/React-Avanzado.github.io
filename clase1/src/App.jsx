import UserForm from './components/UserForm';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
            Proyecto FrontEnd Avanzado
          </h1>
          <p className="text-gray-600 text-lg">
            Parte 1 - Tailwind CSS + React Hook Form
          </p>
          <div className="mt-2 flex justify-center gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              ⚛️ React
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-cyan-100 text-cyan-800">
              🎨 Tailwind
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
              📋 React Hook Form
            </span>
          </div>
        </header>

        {/* Formulario */}
        <UserForm />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm border-t border-gray-200 pt-6">
          <p>© 2024 Proyecto React Avanzado - Todos los derechos reservados</p>
          <p className="mt-1 text-xs text-gray-400">
            Rama: <span className="font-mono bg-gray-100 px-2 py-0.5 rounded">parte-1</span>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;