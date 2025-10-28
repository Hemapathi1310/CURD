
            let form = document.getElementById("crudForm");
            let nameInput = document.getElementById("name");
            let emailInput = document.getElementById("email");
            let tableBody = document.querySelector("#dataTable tbody");
            let submitBtn = document.getElementById("submitBtn");

            let editIndex = null;

            
            let data = JSON.parse(localStorage.getItem("crudData")) || [];

            
            function renderTable() {
                tableBody.innerHTML = "";
                data.forEach((item, index) => {
                    let row = `
          <tr>
            <td>${item.name}</td>
            <td>${item.email}</td>
            <td class="actions">
              <button onclick="editData(${index})">Edit</button>
              <button class="delete" onclick="deleteData(${index})">Delete</button>
            </td>
          </tr>
        `;
                    tableBody.innerHTML += row;
                });
                localStorage.setItem("crudData", JSON.stringify(data));
            }

        
            form.addEventListener("submit", (e) => {
                e.preventDefault();
                let name = nameInput.value.trim();
                let email = emailInput.value.trim();

                if (editIndex === null) {
                    
                    data.push({ name, email });
                } else {
                    
                    data[editIndex] = { name, email };
                    editIndex = null;
                    submitBtn.textContent = "Add";
                }

                nameInput.value = "";
                emailInput.value = "";
                renderTable();
            });

            
            function editData(index) {
                nameInput.value = data[index].name;
                emailInput.value = data[index].email;
                editIndex = index;
                submitBtn.textContent = "Update";
            }

           
            function deleteData(index) {
                if (confirm("Are you sure to delete this record?")) {
                    data.splice(index, 1);
                    renderTable();
                }
            }

            renderTable();
        