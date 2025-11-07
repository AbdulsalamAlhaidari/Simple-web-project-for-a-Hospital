let appointments = [];

// Function to render appointments table
function renderAppointments() {
    const tbody = document.getElementById('appointmentsTable').getElementsByTagName('tbody')[0];
    const filterVal = document.getElementById('filterDoctorId').value;
    tbody.innerHTML = '';

    appointments
        .filter(appt => {
            if (!filterVal) return true;
            return String(appt.doctorId) === filterVal;
        })
        .forEach(appt => {
            let row = tbody.insertRow();
            row.insertCell().textContent = appt.doctorId;
            row.insertCell().textContent = appt.doctorName;
            row.insertCell().textContent = appt.patientId;
            row.insertCell().textContent = appt.patientName;
            row.insertCell().textContent = appt.sessionStart;
            row.insertCell().textContent = appt.sessionEnd;

            let actionsCell = row.insertCell();
            // Edit button
            let editBtn = document.createElement('button');
            editBtn.textContent = 'تعديل';
            editBtn.className = 'button button-secondary';
            editBtn.onclick = () => showEditAppointmentForm(appt);
            actionsCell.appendChild(editBtn);

            // Delete button
            let delBtn = document.createElement('button');
            delBtn.textContent = 'حذف';
            delBtn.className = 'button button-danger';
            delBtn.style.marginRight = '5px';
            delBtn.onclick = () => deleteAppointment(appt);
            actionsCell.appendChild(delBtn);
        });
}

// Show/hide book form
function showBookAppointmentForm() {
    document.getElementById('bookAppointmentFormContainer').style.display = 'block';
}
function hideBookAppointmentForm() {
    document.getElementById('bookAppointmentFormContainer').style.display = 'none';
    document.getElementById('bookAppointmentForm').reset();
}

// Show/hide edit form
function showEditAppointmentForm(appt) {
    document.getElementById('editAppointmentOriginalDoctorId').value = appt.doctorId;
    document.getElementById('editAppointmentOriginalPatientId').value = appt.patientId;
    document.getElementById('editAppointmentOriginalStartTime').value = appt.sessionStart;

    document.getElementById('editAppointmentDoctorInfo').textContent =
        `الطبيب: ${appt.doctorName} (ID: ${appt.doctorId})`;
    document.getElementById('editAppointmentPatientInfo').textContent =
        `المريض: ${appt.patientName} (ID: ${appt.patientId})`;

    document.getElementById('editSessionStart').value = appt.sessionStart;
    document.getElementById('editSessionEnd').value = appt.sessionEnd;

    document.getElementById('editAppointmentFormContainer').style.display = 'block';
}
function hideEditAppointmentForm() {
    document.getElementById('editAppointmentFormContainer').style.display = 'none';
    document.getElementById('editAppointmentForm').reset();
}

// Add new appointment
document.getElementById('bookAppointmentForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const doctorId = Number(document.getElementById('appointmentDoctorId').value);
    const patientId = Number(document.getElementById('appointmentPatientId').value);
    const sessionStart = document.getElementById('sessionStart').value;
    const sessionEnd = document.getElementById('sessionEnd').value;

    // Prevent duplicate same-doctor/patient/time
    if (appointments.some(a => a.doctorId === doctorId && a.patientId === patientId && a.sessionStart === sessionStart)) {
        alert('هذا الموعد موجود بالفعل.');
        return;
    }

    const appt = {
        doctorId,
        doctorName: `طبيب ${doctorId}`,
        patientId,
        patientName: `مريض ${patientId}`,
        sessionStart,
        sessionEnd
    };
    appointments.push(appt);
    hideBookAppointmentForm();
    renderAppointments();
    alert('تم حجز الموعد بنجاح!');
});

// Edit existing appointment
document.getElementById('editAppointmentForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const origDoc = Number(document.getElementById('editAppointmentOriginalDoctorId').value);
    const origPat = Number(document.getElementById('editAppointmentOriginalPatientId').value);
    const origStart = document.getElementById('editAppointmentOriginalStartTime').value;
    const newStart = document.getElementById('editSessionStart').value;
    const newEnd = document.getElementById('editSessionEnd').value;

    const idx = appointments.findIndex(a =>
        a.doctorId === origDoc && a.patientId === origPat && a.sessionStart === origStart
    );
    if (idx === -1) {
        alert('الموعد غير موجود للتعديل.');
        return;
    }
    appointments[idx].sessionStart = newStart;
    appointments[idx].sessionEnd = newEnd;

    hideEditAppointmentForm();
    renderAppointments();
    alert('تم تعديل الموعد بنجاح!');
});

// Delete appointment
function deleteAppointment(appt) {
    if (!confirm(`هل أنت متأكد أنك تريد حذف الموعد للطبيب ${appt.doctorId} والمريض ${appt.patientId}؟`)) return;
    appointments = appointments.filter(a =>
        !(a.doctorId === appt.doctorId && a.patientId === appt.patientId && a.sessionStart === appt.sessionStart)
    );
    renderAppointments();
    alert('تم حذف الموعد بنجاح!');
}

// Filter input event
document.getElementById('filterDoctorId').addEventListener('keyup', renderAppointments);

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', renderAppointments);
