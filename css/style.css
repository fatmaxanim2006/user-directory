const users = [
  { name: "Aysel Mammadova", email: "aysel@example.com", city: "Baku" },
  { name: "Elvin Hasanov", email: "elvin@example.com", city: "Ganja" },
  { name: "Nigar Aliyeva", email: "nigar@example.com", city: "Sumqayit" },
  { name: "Rashad Guliyev", email: "rashad@example.com", city: "Baku" },
  { name: "Leyla Ismayilova", email: "leyla@example.com", city: "Shaki" },
];

const searchInput = document.getElementById("search");
const list = document.getElementById("user-list");
const sortSelect = document.getElementById("sort");

// Filter logic (we will move this to js/filter.js later)
function filterUsers(allUsers, query) {
  const q = query.trim().toLowerCase();
  if (!q) return allUsers;
  return allUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
  );
}

function render(items) {
  list.innerHTML = "";
  items.forEach((u) => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${u.name}</strong><span>${u.email} · ${u.city}</span>`;
    list.appendChild(li);
  });
}

function sortUsers(items, order) {
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
  return order === "desc" ? sorted.reverse() : sorted;
}

function update() {
  const filtered = filterUsers(users, searchInput.value);
  render(sortUsers(filtered, sortSelect.value));
}

searchInput.addEventListener("input", update);
sortSelect.addEventListener("change", update);

update();