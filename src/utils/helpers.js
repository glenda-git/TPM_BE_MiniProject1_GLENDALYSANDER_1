export const generateId = () => {
	return Date.now();
};
export const validateItem = (item) => {
	if (!item.name.trim()) {
		return 'Item name must be filled!';
	}
	if (!item.category) {
		return 'Category must chosen!';
	}
	if (!item.location.trim()) {
		return 'Location must be filled!';
	}
	if (!item.email.trim()) {
		return 'Email must be filled!';
	}
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email)) {
		return 'Email invalid!';
	}
	if (!item.status) {
		return 'Status must chosen!';
	}
	if (!item.description.trim()) {
		return 'Description must be filled!';
	}
	return '';
};
export const cleanText = (text) => {
	return text.trim();
};
