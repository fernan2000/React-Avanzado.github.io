import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Esquema de validación con Yup
const schema = yup.object().shape({
  nombre: yup
    .string()
    .required('El nombre es obligatorio')
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(50, 'El nombre no puede tener más de 50 caracteres'),
  
  email: yup
    .string()
    .required('El email es obligatorio')
    .email('Ingresa un email válido'),
  
  edad: yup
    .number()
    .required('La edad es obligatoria')
    .min(18, 'Debes ser mayor de 18 años')
    .max(100, 'Edad no válida')
    .typeError('La edad debe ser un número'),
  
  telefono: yup
    .string()
    .matches(/^\d{10}$/, 'El teléfono debe tener 10 dígitos')
    .required('El teléfono es obligatorio'),
  
  direccion: yup
    .string()
    .required('La dirección es obligatoria')
    .min(5, 'Dirección muy corta'),
  
  terminos: yup
    .boolean()
    .oneOf([true], 'Debes aceptar los términos y condiciones')
});

const UserForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
    watch
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange', // Valida en cada cambio
    defaultValues: {
      nombre: '',
      email: '',
      edad: '',
      telefono: '',
      direccion: '',
      terminos: false
    }
  });

  // Para ver los valores en tiempo real (opcional)
  const formValues = watch();

  const onSubmit = async (data) => {
    try {
      // Simular envío a API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Datos del formulario:', data);
      alert('✅ ¡Formulario enviado con éxito!');
      
      // Resetear formulario después de enviar
      reset();
    } catch (error) {
      console.error('Error al enviar:', error);
      alert('❌ Error al enviar el formulario');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-2xl">
      {/* Título del formulario */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Registro de Usuario
        </h2>
        <p className="text-gray-500 text-sm">
          Completa todos los campos para registrarte
        </p>
        <div className="w-20 h-1 bg-blue-500 mx-auto mt-2 rounded-full"></div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Campo: Nombre */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Nombre Completo <span className="text-red-500">*</span>
          </label>
          <input
            {...register('nombre')}
            type="text"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
              errors.nombre
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
            }`}
            placeholder="Juan Pérez"
          />
          {errors.nombre && (
            <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
              <span>⚠️</span> {errors.nombre.message}
            </p>
          )}
        </div>

        {/* Campo: Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Correo Electrónico <span className="text-red-500">*</span>
          </label>
          <input
            {...register('email')}
            type="email"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
              errors.email
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
            }`}
            placeholder="ejemplo@correo.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
              <span>⚠️</span> {errors.email.message}
            </p>
          )}
        </div>

        {/* Campo: Edad */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Edad <span className="text-red-500">*</span>
          </label>
          <input
            {...register('edad')}
            type="number"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
              errors.edad
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
            }`}
            placeholder="25"
            min="18"
            max="100"
          />
          {errors.edad && (
            <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
              <span>⚠️</span> {errors.edad.message}
            </p>
          )}
        </div>

        {/* Campo: Teléfono */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Teléfono <span className="text-red-500">*</span>
          </label>
          <input
            {...register('telefono')}
            type="tel"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
              errors.telefono
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
            }`}
            placeholder="1234567890"
            maxLength="10"
          />
          {errors.telefono && (
            <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
              <span>⚠️</span> {errors.telefono.message}
            </p>
          )}
        </div>

        {/* Campo: Dirección */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Dirección <span className="text-red-500">*</span>
          </label>
          <input
            {...register('direccion')}
            type="text"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
              errors.direccion
                ? 'border-red-500 focus:ring-red-200 bg-red-50'
                : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
            }`}
            placeholder="Calle 123, Colonia Centro"
          />
          {errors.direccion && (
            <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
              <span>⚠️</span> {errors.direccion.message}
            </p>
          )}
        </div>

        {/* Campo: Términos y Condiciones */}
        <div className="flex items-start gap-3 pt-2">
          <input
            {...register('terminos')}
            type="checkbox"
            className="mt-1 w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
          />
          <div>
            <label className="text-sm text-gray-700 cursor-pointer">
              Acepto los <span className="text-blue-600 hover:underline cursor-pointer">términos y condiciones</span>
              <span className="text-red-500"> *</span>
            </label>
            {errors.terminos && (
              <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                <span>⚠️</span> {errors.terminos.message}
              </p>
            )}
          </div>
        </div>

        {/* Botón Enviar */}
        <button
          type="submit"
          disabled={isSubmitting || !isValid}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enviando...
            </span>
          ) : (
            'Registrar Usuario'
          )}
        </button>

        {/* Mensaje de campos obligatorios */}
        <p className="text-xs text-gray-400 text-center mt-2">
          <span className="text-red-500">*</span> Campos obligatorios
        </p>
      </form>

      {/* Mostrar datos en tiempo real (solo para desarrollo) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <details>
            <summary className="text-sm font-semibold text-gray-600 cursor-pointer">
              📊 Datos del formulario (debug)
            </summary>
            <pre className="mt-2 text-xs text-gray-700 overflow-x-auto">
              {JSON.stringify(formValues, null, 2)}
            </pre>
          </details>
        </div>
      )}
    </div>
  );
};

export default UserForm;