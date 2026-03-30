const API = "http://localhost:5000/contacts";
let contactsData = [];

// LOAD
async function loadContacts() {
    const res = await fetch(API);
    contactsData = await res.json();
    displayContacts(contactsData);
}

// DISPLAY
function displayContacts(data) {
    const list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(c => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${c.name} - ${c.phone}
            <button onclick="editContact(${c.id}, '${c.name}', '${c.phone}')">Edit</button>
            <button onclick="deleteContact(${c.id})">Delete</button>
        `;
        list.appendChild(li);
    });
}

// ADD
async function addContact() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const error = document.getElementById("error");
error.innerText = ""; // clear old error

  // ❌ Empty validation
  if (name === "" || phone === "") {
    error.innerText=("Name and Phone cannot be empty!");
    return;
  }

  // ❌ Phone validation (10 digits)
  if (phone.length !== 10 || isNaN(phone)) {
   error.innerText=("Phone number must be 10 digits!");
    return;
  }

  // ✅ Only runs if valid
  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone })
  });

  loadContacts();
}

// DELETE
async function deleteContact(id) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    loadContacts();
}

// EDIT
function editContact(id, oldName, oldPhone) {
    const newName = prompt("Edit name:", oldName);
    const newPhone = prompt("Edit phone:", oldPhone);

    if (newName && newPhone) {
        fetch(`${API}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: newName, phone: newPhone })
        }).then(() => loadContacts());
    }
}

// SEARCH
function searchContact() {
    const query = document.getElementById("search").value.toLowerCase();

    const filtered = contactsData.filter(c =>
        c.name.toLowerCase().includes(query) ||
        c.phone.includes(query)
    );

    displayContacts(filtered);
}

// INITIAL LOAD
loadContacts();