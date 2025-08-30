import { TrashIcon, PencilSquareIcon } from '@heroicons/react/24/solid';

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  return (
    <div className="flex items-center gap-3 justify-between border-b border-gray-300 p-3 shadow-sm rounded">
      {/* Texto de la tarea */}
      <span className={tarea.completed ? 'line-through text-gray-500' : 'text-gray-800'}>
        {tarea.text}
      </span>

      {/* Checkbox para completar */}
      <input
        className="w-4 h-4"
        type="checkbox"
        checked={tarea.completed}
        onChange={() => toggleCompleted(tarea.id)}
      />

      {/* Botones de acción */}
      <div className="flex gap-2">
        {/* ✏️ Botón Editar */}
        <button onClick={() => editarTarea(tarea.id)}>
          <PencilSquareIcon className="w-5 h-5 text-yellow-500" />
        </button>

        {/* 🗑 Botón Eliminar */}
        <button onClick={() => eliminarTarea(tarea.id)}>
          <TrashIcon className="w-5 h-5 text-red-500" />
        </button>
      </div>
    </div>
  );
}
