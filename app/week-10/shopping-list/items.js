"use client";

function ItemCard({ item, onSelect, onDelete }) {
  function handleDelete(event) {
    // stop the click from also selecting the item
    event.stopPropagation();
    onDelete(item.id);
  }

  return (
    <li onClick={() => onSelect(item)} className="flex flex-col border border-dark-600 w-[500px] rounded-3xl p-4 text-dark-900 bg-white cursor-pointer hover:border-blue-500">
      <p className="bg-dark-600 flex flex-row rounded-full px-3 py-1 text-[12px] w-fit">{item.category}</p>
      <h3 className="text-2xl font-semibold tracking-tighter pb-4 pt-1">{item.name}</h3>
      <div className="flex flex-row justify-between items-center">
        <p className="tracking-tighter text-dark-700">Quantity: {item.quantity}</p>
        <button
          type="button"
          onClick={handleDelete}
          aria-label={`Delete ${item.name}`}
          className="px-4 py-2 text-[14px] rounded-xl font-medium tracking-tighter text-dark-900 bg-white border border-dark-600 hover:border-blue-500 enabled:active:scale-95 transition-transform duration-100"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default function Items({ items, sortBy, onItemSelect, onItemDelete }){

    // sort a copy of the items prop so the original is never changed
    const sortedItems = [...items].sort((a,b) => {
        if (sortBy === "name") {
            return a.name.localeCompare(b.name)
        }
        return a.category.localeCompare(b.category)
    });

    // return list if sortBy is group
    if (sortBy === "group") {
        const categories = [...new Set(sortedItems.map((item) => item.category))];

        return (
            <div className="flex flex-col gap-4">
                {categories.map((category) =>  (
                    <div key={category} className="flex flex-col gap-2 p-2 bg-dark-600 rounded-4xl">
                        <h2 className="text-xl font-bold tracking-tighter text-dark-900 capitalize py-2 pl-3">
                            {category}
                        </h2>
                        <ul className="gap-1 flex flex-col">
                            {sortedItems
                                .filter((item) => item.category === category)
                                .map((item) => (
                                    <ItemCard key={item.id} item={item} onSelect={onItemSelect} onDelete={onItemDelete} />
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        );
    }

    // return list when sortBy is name or category
    return(
        <ul className="gap-2 flex flex-col">
            {sortedItems.map((item) =>
                <ItemCard key={item.id} item={item} onSelect={onItemSelect} onDelete={onItemDelete} />
            )}
        </ul>
    );
}
