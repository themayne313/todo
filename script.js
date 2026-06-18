// انتخاب عناصر
const formEl = document.querySelector('#item-form');
const inputEl = document.querySelector('#item-input');
const submitEl = document.querySelector('.btn');
const invalidInput = document.querySelector('#input-invalid');
const itemList = document.querySelector('#item-list');
const remBtn = document.querySelector('#items-clear');
const filterItem = document.querySelector('#filter');
let isEdit = false ;


function displayLoadItem() {
    const itemsFromStorage = getFromStorage();
    itemsFromStorage.forEach(item => createEl('li', 'list-item', item));
    changeUi();
}

function createEl(el, className, item) {
    const li = document.createElement(el);
    li.className = className;
    li.textContent = item;
    itemList.appendChild(li);

    const icon = document.createElement('i');
    icon.className = 'bi bi-x fs-5 text-danger';
    li.appendChild(icon);

    return li;
}

function getFromStorage() {
    return JSON.parse(localStorage.getItem('item')) || [];
}
function addToStorage(item) {
    const itemsFromStorage = getFromStorage();
    itemsFromStorage.push(item);
    localStorage.setItem('item', JSON.stringify(itemsFromStorage));
}


function removeItemFromLocal(item) {
    let itemsFromStorage = getFromStorage();
    itemsFromStorage = itemsFromStorage.filter(storageItem => storageItem !== item);
    localStorage.setItem('item', JSON.stringify(itemsFromStorage));
}

const addItem = (js) => {
    js.preventDefault();
    const newItem = inputEl.value.trim();

    if (newItem === '') {
        invalidInput.innerText = 'Please fill the field...';
        inputEl.classList.add('invalid-field');
        setTimeout(() => {
            invalidInput.innerText = '';
            inputEl.classList.remove('invalid-field');
        }, 5000);
        return;
    } else {
        inputEl.value = '';
    }
    if (isEdit) {
        const itemToEdit = document.querySelector('.edit-mode');
        removeItemFromLocal(itemToEdit.textContent);
        itemToEdit.remove();
        submitEl.innerHTML = "<i class='bi bi-plus'></i> Add Item";
        submitEl.classList.replace('btn-primary','btn-dark');
        isEdit= false ;
    }

    createEl('li', 'list-item', newItem);
    addToStorage(newItem);
    changeUi();
}


const remItem = (e) => {
    if (e.target.classList.contains('text-danger')) {
        const li = e.target.parentElement;
        const itemText = li.firstChild.textContent.trim();
        li.remove();
        removeItemFromLocal(itemText);
        changeUi();
    } else {
        setItemToEdit(e.target);
    }
}


function setItemToEdit(item) {
    isEdit = true ;
    itemList.querySelectorAll('li').forEach(item => item.classList.remove('edit-mode'))

    item.classList.add('edit-mode');
    inputEl.value = item.textContent;
    submitEl.innerHTML = "<i class='bi bi-pencil-fill'></i> Replace It";
    submitEl.classList.replace('btn-dark','btn-primary');

}


const remBtnHandle = (e) => {
    e.preventDefault();
    itemList.innerHTML = '';
    localStorage.removeItem('item');
    changeUi();
}


const filterItems = (e) => {
    const searchText = e.target.value.toLowerCase();
    document.querySelectorAll('.list-item').forEach(item => {
        const itemText = item.firstChild.textContent.toLowerCase();
        item.style.display = itemText.includes(searchText) ? 'flex' : 'none';
    });
}


function changeUi() {
    const items = document.querySelectorAll('li');
    if (items.length === 0) {
        filterItem.style.display = 'none';
        remBtn.style.display = 'none';
    } else {
        filterItem.style.display = 'block';
        remBtn.style.display = 'block';
    }
}


formEl.addEventListener('submit', addItem);
itemList.addEventListener('click', remItem);
remBtn.addEventListener('click', remBtnHandle);
filterItem.addEventListener('input', filterItems);
document.addEventListener('DOMContentLoaded', displayLoadItem);
