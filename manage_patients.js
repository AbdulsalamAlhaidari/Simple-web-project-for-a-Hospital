let patients = [];

// Function to render patients table
function renderPatients() {
    const patientsTableBody = document.getElementById('patientsTable').getElementsByTagName('tbody')[0];
    patientsTableBody.innerHTML = ''; // Clear existing rows

    patients.forEach(patient => {
        let row = patientsTableBody.insertRow();
        row.insertCell().textContent = patient.id;
        row.insertCell().textContent = patient.name;
        row.insertCell().textContent = patient.age;
        row.insertCell().textContent = patient.gender;
        row.insertCell().textContent = patient.address;
        row.insertCell().textContent = patient.roomNumber;
        row.insertCell().textContent = patient.department;
        row.insertCell().textContent = patient.doctorName;

        let actionsCell = row.insertCell();
        // Edit button
        let editButton = document.createElement('button');
        editButton.textContent = 'تعديل';
        editButton.className = 'button button-secondary';
        editButton.onclick = () => showEditPatientForm(patient);
        actionsCell.appendChild(editButton);

        // Delete button
        let deleteButton = document.createElement('button');
        deleteButton.textContent = 'حذف';
        deleteButton.className = 'button button-danger';
        deleteButton.style.marginRight = '5px';
        deleteButton.onclick = () => deletePatient(patient.id);
        actionsCell.appendChild(deleteButton);
    });
}

// Show add form
function showAddPatientForm() {
    document.getElementById('addPatientFormContainer').style.display = 'block';
}

// Hide add form
function hideAddPatientForm() {
    document.getElementById('addPatientFormContainer').style.display = 'none';
    document.getElementById('addPatientForm').reset();
}

// Show edit form with patient data
function showEditPatientForm(patient) {
    document.getElementById('editPatientId').value = patient.id;
    document.getElementById('editPatientName').value = patient.name;
    document.getElementById('editPatientAge').value = patient.age;
    document.getElementById('editPatientGender').value = patient.gender;
    document.getElementById('editPatientAddress').value = patient.address;
    document.getElementById('editRoomNumber').value = patient.roomNumber;
    document.getElementById('editDepartment').value = patient.department;
    document.getElementById('editDoctorName').value = patient.doctorName;
    document.getElementById('editPatientFormContainer').style.display = 'block';
}

// Hide edit form
function hideEditPatientForm() {
    document.getElementById('editPatientFormContainer').style.display = 'none';
    document.getElementById('editPatientForm').reset();
}

// Add patient event
document.getElementById('addPatientForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const id = Number(document.getElementById('patientId').value);
    // Prevent duplicate IDs
    if (patients.some(p => p.id === id)) {
        alert('يوجد مريض بنفس الرقم التعريفي.');
        return;
    }
    const patient = {
        id,
        name: document.getElementById('patientName').value,
        age: document.getElementById('patientAge').value,
        gender: document.getElementById('patientGender').value,
        address: document.getElementById('patientAddress').value,
        roomNumber: document.getElementById('roomNumber').value,
        department: document.getElementById('department').value,
        doctorName: document.getElementById('doctorName').value
    };
    patients.push(patient);
    hideAddPatientForm();
    renderPatients();
    alert('تمت إضافة المريض بنجاح!');
});

// Edit patient event
document.getElementById('editPatientForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const id = Number(document.getElementById('editPatientId').value);
    const index = patients.findIndex(p => p.id === id);
    if (index === -1) {
        alert('المريض غير موجود للتعديل.');
        return;
    }
    patients[index] = {
        id,
        name: document.getElementById('editPatientName').value,
        age: document.getElementById('editPatientAge').value,
        gender: document.getElementById('editPatientGender').value,
        address: document.getElementById('editPatientAddress').value,
        roomNumber: document.getElementById('editRoomNumber').value,
        department: document.getElementById('editDepartment').value,
        doctorName: document.getElementById('editDoctorName').value
    };
    hideEditPatientForm();
    renderPatients();
    alert('تم تعديل بيانات المريض بنجاح!');
});

// Delete patient function
function deletePatient(id) {
    if (!confirm(`هل أنت متأكد أنك تريد حذف المريض رقم ${id}?`)) return;
    patients = patients.filter(p => p.id !== id);
    renderPatients();
    alert('تم حذف المريض بنجاح!');
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    renderPatients();
});