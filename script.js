// 1. Inisialisasi: Ambil data dari Local Storage saat halaman dimuat
// Kalau kosong (null), kita pakai array kosong []
let projects = JSON.parse(localStorage.getItem("agencyProjects")) || [];

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

// Fungsi untuk menyimpan ke Local Storage
function saveToLocalStorage() {
  // Local Storage hanya bisa simpan Text/String, jadi Array harus diubah jadi JSON String
  localStorage.setItem("agencyProjects", JSON.stringify(projects));
}

// 2. Fungsi Render: Menampilkan data dari Array ke HTML
function renderProjects() {
  taskList.innerHTML = ""; // Kosongkan tabel dulu biar gak dobel

  projects.forEach((project, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${project.name}</td>
            <td>${project.client}</td>
            <td>${project.date}</td>
            <td><span class="status-badge">${project.status}</span></td>
            <td>
                <button class="delete-btn" onclick="deleteProject(${index})">
                    Hapus
                </button>
            </td>
        `;
    taskList.appendChild(row);
  });
}

// 3. Event Listener: Saat Form disubmit (Tambah Data)
taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil value dari input
  const newProject = {
    name: document.getElementById("projectName").value,
    client: document.getElementById("clientName").value,
    date: document.getElementById("deadline").value,
    status: document.getElementById("status").value,
  };

  // Masukkan ke Array 'projects'
  projects.push(newProject);

  // Simpan ke storage & Tampilkan ulang
  saveToLocalStorage();
  renderProjects();

  // Reset form
  taskForm.reset();
});

// 4. Fungsi Hapus Data
// Kita butuh 'index' untuk tahu data urutan ke berapa yang dihapus
window.deleteProject = function (index) {
  // Konfirmasi dulu biar gak kepencet
  if (confirm("Yakin mau hapus data ini?")) {
    projects.splice(index, 1); // Hapus 1 data pada urutan 'index'
    saveToLocalStorage(); // Update penyimpanan
    renderProjects(); // Render ulang tabel
  }
};

// Panggil fungsi render saat pertama kali script jalan
renderProjects();
