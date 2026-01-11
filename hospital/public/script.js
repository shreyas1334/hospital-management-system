function loadPatients() {
  fetch("/patients")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("list");
      list.innerHTML = "";

      data.forEach(p => {
        list.innerHTML += `
          <tr>
            <td>${p.name}</td>
            <td>${p.age}</td>
            <td>
              <td>
  <td class="actions">
  <button class="edit" onclick="editPatient(${p.id}, '${p.name}', ${p.age})">Edit</button>
  <button class="delete" onclick="deletePatient(${p.id})">Delete</button>
</td>
</td>

            </td>
          </tr>
        `;
      });
    });
}

function save() {
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;

  if (!name || !age) {
    alert("Enter name and age");
    return;
  }

  if (id) {
    fetch(`/patients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age })
    }).then(() => {
      clearForm();
      loadPatients();
    });
  } else {
    fetch("/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age })
    }).then(() => {
      clearForm();
      loadPatients();
    });
  }
}

function editPatient(id, name, age) {
  document.getElementById("id").value = id;
  document.getElementById("name").value = name;
  document.getElementById("age").value = age;
}

function deletePatient(id) {
  fetch(`/patients/${id}`, { method: "DELETE" })
    .then(() => loadPatients());
}

function clearForm() {
  document.getElementById("id").value = "";
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
}

window.onload = loadPatients;
