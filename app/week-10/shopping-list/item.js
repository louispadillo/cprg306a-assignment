export default function Item({ name, quantity, category, onSelect, onDelete }) {
  return (
    <li
      onClick={onSelect}
      className="cursor-pointer rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:border-blue-400 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
          <p className="mt-1 text-sm text-slate-600">
            Buy {quantity} · {category}
          </p>
        </div>

        {onDelete && (
          <button
            type="button"
            onClick={(event) => {
              // Do not trigger the meal-ideas selection when deleting.
              event.stopPropagation();
              onDelete();
            }}
            aria-label={`Delete ${name}`}
            className="rounded-md border border-red-200 px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        )}
      </div>
    </li>
  );
}
