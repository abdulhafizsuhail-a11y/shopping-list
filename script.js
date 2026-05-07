const form = document.querySelector('#item-form');
const input = document.querySelector('#item-input');
const ul = document.querySelector('#item-list');
const buttonClear = document.querySelector('#clear');

const filter = document.querySelector('#filter');

function addItem(e) {
  const inputV = input.value;
  e.preventDefault();

  if (inputV === '') {
    alert('please insert something');
    return;
  }

  const li = document.createElement('li');
  li.textContent = inputV;

  // creating element
  function createButton(classes) {
    const button = document.createElement('button');
    button.className = classes;
    return button;
  }
  const button = createButton('remove-item btn-link text-red');

  function createIcon(classes) {
    const icon = document.createElement('i');
    icon.className = classes;
    return icon;
  }
  const icon = createIcon('fa-solid fa-xmark');

  button.appendChild(icon);
  li.appendChild(button);
  ul.appendChild(li);
  input.value = '';
  // ========================
  clearUl();
  // ========================
}

function removeItem(e) {
  if (e.target.classList.contains('fa-xmark')) {
    if (confirm('are you sure?!!!!!')) {
      e.target.parentElement.parentElement.remove();
    }
    // ================
    clearUl();
    // ===============
  }
}
function clearList() {
  ul.replaceChildren();
  // ==================
  clearUl();
  // ==================
}

// fucking essential ==============================

function clearUl() {
  const li = ul.querySelectorAll('li');
  if (li.length === 0) {
    buttonClear.style.display = 'none';
    filter.style.display = 'none';
  } else {
    buttonClear.style.display = 'block';
    filter.style.display = 'block';
  }
}

function filterItems(e) {
  console.log(e.target.value);
}
// Event listener

form.addEventListener('submit', addItem);
ul.addEventListener('click', removeItem);
buttonClear.addEventListener('click', clearList);
filter.addEventListener('input', filterItems);

// ===========
clearUl();
// ===========
