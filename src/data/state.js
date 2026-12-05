let items = [];
let nextId = 1;
export const getItems = () => {
	return [...items];
};
export const addItem = (item) => {
	const newItem = {
		id: nextId++,
		...item,
	};
	items.push(newItem);
	return newItem;
};
export const getItemById = (id) => {
	return items.find((item) => item.id === id);
};
export const updateItem = (id, updatedData) => {
	const index = items.findIndex((item) => item.id === id);
	if (index === -1) {
		return false;
	}
	items[index] = {
		...items[index],
		...updatedData,
	};
	return true;
};
export const deleteItem = (id) => {
	const index = items.findIndex((item) => item.id === id);
	if (index === -1) {
		return false;
	}
	items.splice(index, 1);
	return true;
};

export const searchItems = (keyword) => {
	return items.filter(
		(item) =>
			item.name.toLowerCase().includes(keyword.toLowerCase()) ||
			item.location.toLowerCase().includes(keyword.toLowerCase()) ||
			item.category.toLowerCase().includes(keyword.toLowerCase()) ||
			item.status.toLowerCase().includes(keyword.toLowerCase()),
	);
};
