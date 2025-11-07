let doctors = {};

// Utility: render the table rows based on `doctors` object
function renderDoctors() {
    const tbody = document.getElementById('doctorsTable').querySelector('tbody');
    tbody.innerHTML = '';

    Object.keys(doctors).forEach(id => {
        const doc = doctors[id];
        const row = tbody.insertRow();
        row.insertCell().textContent = id;
        row.insertCell().textContent = doc.name;
        row.insertCell().textContent = doc.department;
        row.insertCell().textContent = doc.address;

        const actionsCell = row.insertCell();
        // Edit button
        const editBtn = document.createElement('button');
        editBtn.textContent = 'تعديل';
        editBtn.className = 'button button-secondary';
        editBtn.onclick = () => showEditDoctorForm(doc);
        actionsCell.appendChild(editBtn);

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'حذف';
        deleteBtn.className = 'button button-danger';
        deleteBtn.style.marginRight = '5px';
        deleteBtn.addEventListener('click', () => deleteDoctor(id));
        actionsCell.appendChild(deleteBtn);
    });
}

// Show add form
function showAddDoctorForm() {
    document.getElementById('addDoctorFormContainer').style.display = 'block';
}

// Hide add form and reset
function hideAddDoctorForm() {
    document.getElementById('addDoctorFormContainer').style.display = 'none';
    document.getElementById('addDoctorForm').reset();
}

// Show edit form with pre-filled data
function showEditDoctorForm(doctor) {
    document.getElementById('editDoctorIdOriginal').value = doctor.id;
    document.getElementById('editDoctorId').value = doctor.id;
    document.getElementById('editDoctorName').value = doctor.name;
    document.getElementById('editDoctorDepartment').value = doctor.department;
    document.getElementById('editDoctorAddress').value = doctor.address;
    document.getElementById('editDoctorFormContainer').style.display = 'block';
}

// Hide edit form and reset
function hideEditDoctorForm() {
    document.getElementById('editDoctorFormContainer').style.display = 'none';
    document.getElementById('editDoctorForm').reset();
}

// Add new doctor event
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('addDoctorForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('doctorId').value;
        if (doctors[id]) {
            alert('الطبيب بهذا الرقم موجود بالفعل.');
            return;
        }
        const dept = document.getElementById('doctorDepartment').value;
        const name = document.getElementById('doctorName').value;
        const addr = document.getElementById('doctorAddress').value;
        doctors[id] = { id, department: dept, name, address: addr };
        alert('تمت إضافة الطبيب بنجاح!');
        hideAddDoctorForm();
        renderDoctors();
    });

    // Edit doctor event
    document.getElementById('editDoctorForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const id = document.getElementById('editDoctorId').value;
        if (!doctors[id]) {
            alert('الطبيب غير موجود.');
            return;
        }
        const dept = document.getElementById('editDoctorDepartment').value;
        const name = document.getElementById('editDoctorName').value;
        const addr = document.getElementById('editDoctorAddress').value;
        doctors[id] = { id, department: dept, name, address: addr };
        alert('تم تعديل بيانات الطبيب بنجاح!');
        hideEditDoctorForm();
        renderDoctors();
    });

    // Initial render
    renderDoctors();
});

// Delete doctor confirmation
function deleteDoctor(id) {
    if (!confirm(`هل أنت متأكد أنك تريد حذف الطبيب رقم ${id}؟`)) return;
    if (doctors[id]) {
        delete doctors[id];
        alert('تم حذف الطبيب بنجاح!');
        renderDoctors();
    } else {
        alert('الطبيب غير موجود.');
    }
}
