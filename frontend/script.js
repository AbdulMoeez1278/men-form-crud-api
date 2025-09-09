const form = document.getElementById("userForm");
const userList = document.getElementById("userList");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const firstname = document.getElementById("firstname").value;
  const lastname = document.getElementById("lastname").value;
  const city = document.getElementById("city").value;

  const res = await fetch("http://localhost:3000/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstname, lastname, city }),
  });

  const data = await res.json();
  console.log("User added:", data);
  form.reset();
  loadUsers();
});

async function loadUsers() {
  const res = await fetch("http://localhost:3000/api/users");
  const users = await res.json();
  userList.innerHTML = users
    .map(
      (user, i) => `
        <tr>
          <td class="p-3">
            <input type="checkbox" name="selectedUsers" value="${
              user._id
            }" class="w-4 h-4 text-blue-600 rounded" />
          </td>
          <td class="p-3">${i + 1}</td>
          <td class="p-3">${user.firstname}</td>
          <td class="p-3">${user.lastname}</td>
          <td class="p-3">${user.city}</td>
          <td class="p-3 flex gap-3 justify-center">
            <!-- Edit Button -->
            <button type="submit" formaction="/update/${
              user._id
            }" formmethod="POST" title="Update"
  class="text-blue-600 hover:text-blue-800">
  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
       viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
          d="M11 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5
             M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
</button>


            <!-- Delete Button -->
            <button type="submit" formaction="/delete/${
              user._id
            }" formmethod="POST" title="Delete"
                    class="text-red-600 hover:text-red-800">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none"
                   viewBox="0 0 24 22" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </td>
        </tr>
      `
    )
    .join("");
}

loadUsers();

// bulk delete
document.getElementById("selectAll").addEventListener("change", function () {
  const checkboxes = document.querySelectorAll('input[name="selectedUsers"]');
  checkboxes.forEach((cb) => (cb.checked = this.checked));

  console.log(this.checked);
});
