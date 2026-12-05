import {
	getItems,
	addItem,
	updateItem,
	getItemById,
	deleteItem,
	searchItems,
} from './data/state.js';
import { validateItem, cleanText } from './utils/helpers.js';
import { simulateAsync } from './utils/asyncSim.js';
import { renderItems } from './ui/render.js';

const form = document.querySelector('#itemForm');
const itemId = document.querySelector('#itemId');
const itemName = document.querySelector('#itemName');
const category = document.querySelector('#category');
const location = document.querySelector('#location');
const email = document.querySelector('#email');
const status = document.querySelector('#status');
const description = document.querySelector('#description');
const searchInput = document.querySelector('#searchInput');
const errorMessage = document.querySelector('#errorMessage');
const loadingMessage = document.querySelector('#loadingMessage');
const submitButton = document.querySelector('#submitButton');

const loadItems = async () => {
	try {
		loadingMessage.textContent = 'Loading data...';
		const data = await simulateAsync(getItems());
		renderItems(data);
	} catch (error) {
		errorMessage.textContent = error.message;
	} finally {
		loadingMessage.textContent = '';
	}
};
const resetForm = () => {
	form.reset();
	itemId.value = '';
	submitButton.textContent = 'Add Report';
	errorMessage.textContent = '';
};
const getFormData = () => {
	return {
		name: cleanText(itemName.value),
		category: category.value,
		location: cleanText(location.value),
		email: cleanText(email.value),
		status: status.value,
		description: cleanText(description.value),
	};
};
form.addEventListener('submit', async (event) => {
	event.preventDefault();
	const formData = getFormData();
	const error = validateItem(formData);
	if (error) {
		errorMessage.textContent = error;
		return;
	}
	try {
		submitButton.disabled = true;
		loadingMessage.textContent = 'Saving data...';
		await simulateAsync(formData);
		const id = Number(itemId.value);
		if (id) {
			updateItem(id, formData);
		} else {
			addItem(formData);
		}
		renderItems(getItems());
		resetForm();
	} catch (error) {
		errorMessage.textContent = error.message;
	} finally {
		submitButton.disabled = false;
		loadingMessage.textContent = '';
	}
});
document.querySelector('#itemList').addEventListener('click', (event) => {
	const id = Number(event.target.dataset.id);
	if (event.target.classList.contains('edit-btn')) {
		const item = getItemById(id);
		if (!item) return;
		const {
			id: currentId,
			name,
			category: currentCategory,
			location: currentLocation,
			email: currentEmail,
			status: currentStatus,
			description: currentDescription,
		} = item;
		itemId.value = currentId;
		itemName.value = name;
		category.value = currentCategory;
		location.value = currentLocation;
		email.value = currentEmail;
		status.value = currentStatus;
		description.value = currentDescription;
		submitButton.textContent = 'Update Report';
		errorMessage.textContent = '';
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	}
	if (event.target.classList.contains('delete-btn')) {
		const confirmed = confirm(
			'Are you sure you want to delete this report?',
		);
		if (!confirmed) return;
		deleteItem(id);
		renderItems(getItems());
		resetForm();
	}
});
searchInput.addEventListener('input', () => {
	const keyword = searchInput.value.trim();
	const filteredItems = searchItems(keyword);
	renderItems(filteredItems);
});
loadItems();
