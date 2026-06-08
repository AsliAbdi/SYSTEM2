// ===========================
//  HAMDAN SCHOOL MANAGEMENT
//  app.js - FULLY FIXED
// ===========================

// ---- STATE ----
let currentPage = 'dashboard';

// ---- NAVIGATION ----
function navigate(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item[data-page]').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-sub-item[data-page]').forEach(el => el.classList.remove('active'));
  const active = document.querySelector(`[data-page="${page}"]`);
  if (active) active.classList.add('active');
  renderPage(page);
}

document.querySelectorAll('.nav-item[data-page]').forEach(el => {
  el.addEventListener('click', () => navigate(el.dataset.page));
});
document.querySelectorAll('.nav-sub-item[data-page]').forEach(el => {
  el.addEventListener('click', (e) => { e.stopPropagation(); navigate(el.dataset.page); });
});

// Submenu toggles
document.querySelectorAll('.nav-item.has-sub').forEach(el => {
  el.addEventListener('click', () => {
    const group = el.dataset.group;
    const sub = document.getElementById(`sub-${group}`);
    if (sub) {
      el.classList.toggle('open');
      sub.classList.toggle('open');
    }
  });
});

// Sidebar toggle
document.getElementById('menuToggle').addEventListener('click', () => {
  if (window.innerWidth <= 768) {
    document.body.classList.toggle('sidebar-open');
  } else {
    document.body.classList.toggle('sidebar-collapsed');
  }
});

// Dark mode
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const icon = document.getElementById('themeIcon');
  icon.className = document.body.classList.contains('dark-mode') ? 'fas fa-sun' : 'fas fa-moon';
});

// ---- PAGE RENDERER ----
function renderPage(page) {
  const content = document.getElementById('pageContent');
  content.innerHTML = '';
  const pages = {
    dashboard: renderDashboard,
    'student-profile': renderStudentProfile,
    'qr-id': renderQRID,
    'facial-recognition': renderFacialRecognition,
    'teacher-dashboard': renderTeacherDashboard,
    classes: renderClasses,
    subjects: renderSubjects,
    attendance: renderAttendance,
    exams: renderExams,
    homework: renderHomework,
    timetable: renderTimetable,
    payments: renderPayments,
    'online-payment': renderOnlinePayment,
    library: renderLibrary,
    transport: renderTransport,
    'parent-portal': renderParentPortal,
    sms: renderSMS,
    whatsapp: renderWhatsApp,
    'qr-scanner': renderQRScanner,
    reports: renderReports,
    'mobile-app': renderMobileApp,
    backup: renderBackup,
    security: renderSecurity,
    users: renderUsers,
    settings: renderSettings,
  };
  if (pages[page]) {
    content.innerHTML = pages[page]();
    attachPageEvents(page);
  } else {
    content.innerHTML = `<div class="card"><p style="color:var(--text-muted)">Page "${page}" coming soon.</p></div>`;
  }
  animateBars();
}

// ---- DASHBOARD ----
function renderDashboard() {
  return `
  
  <div class="page-header">
    <div>
      <div class="page-title">Dashboard</div>
      <div class="page-subtitle">Welcome back, Admin — Here's your school overview</div>
    </div>
    <div class="breadcrumb">Home / <span>Dashboard</span></div>
  </div>

  <div class="stats-grid">
    ${statCard('blue','fa-users','1,245','Total Students')}
    ${statCard('cyan','fa-chalkboard','45','Total Classes')}
    ${statCard('green','fa-user-tie','78','Total Teachers')}
    ${statCard('orange','fa-clipboard-check','92%','Attendance')}
    ${statCard('purple','fa-money-bill-wave','$48,650','Payments')}
    ${statCard('red','fa-exclamation-circle','$2,450','Fines')}
    ${statCard('blue','fa-file-alt','15','Exams')}
    ${statCard('green','fa-pencil-alt','32','Homework')}
  </div>

  <div class="grid-3">
    <div class="card" style="grid-column:span 2">
      <div class="card-title"><i class="fas fa-chart-line"></i> Attendance Overview</div>
      <div class="chart-box" id="attendanceChart">
        ${['Jan','Feb','Mar','Apr','May','Jun'].map((m,i) => {
          const h = [60,75,55,80,85,78][i];
          return `<div class="bar-wrap"><div class="bar" data-h="${h}" style="height:0;background:var(--primary)"></div><div class="bar-label">${m}</div></div>`;
        }).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-chart-pie"></i> Payment Overview</div>
      <div class="donut-wrap">
        <svg class="donut-svg" viewBox="0 0 42 42">
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="#e8eeff" stroke-width="5"/>
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="#0435a0" stroke-width="5" stroke-dasharray="72 28" stroke-dashoffset="25"/>
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="#20bf6b" stroke-width="5" stroke-dasharray="18 82" stroke-dashoffset="-47"/>
          <circle cx="21" cy="21" r="15.9" fill="none" stroke="#eb3b5a" stroke-width="5" stroke-dasharray="10 90" stroke-dashoffset="-65"/>
          <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="5" font-weight="bold" fill="#0435a0">$56,500</text>
        </svg>
        <div class="donut-legend">
          <div class="legend-item"><div class="legend-dot" style="background:#0435a0"></div><span>Paid $48,650</span></div>
          <div class="legend-item"><div class="legend-dot" style="background:#20bf6b"></div><span>Pending $5,400</span></div>
          <div class="legend-item"><div class="legend-dot" style="background:#eb3b5a"></div><span>Overdue $2,450</span></div>
        </div>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-chart-bar"></i> Exam Performance</div>
      <div class="chart-box">
        ${['A','B','C','D','F'].map((g,i) => {
          const h = [50,70,45,30,15][i];
          const c = ['#0435a0','#20bf6b','#f7b731','#45aaf2','#eb3b5a'][i];
          return `<div class="bar-wrap"><div class="bar" data-h="${h}" style="height:0;background:${c}"></div><div class="bar-label">${g}</div></div>`;
        }).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-clock"></i> Recent Activities</div>
      ${[
        ['blue','fa-user-plus','New student admitted','2 min ago'],
        ['green','fa-money-bill','Payment received','15 min ago'],
        ['orange','fa-upload','Homework uploaded','1 hour ago'],
        ['purple','fa-calendar','Exam scheduled','2 hours ago'],
        ['red','fa-check','Attendance marked','3 hours ago'],
      ].map(([c,i,t,time]) => `
        <div class="activity-item">
          <div class="activity-dot" style="background:var(--${c=='blue'?'primary-light':c=='green'?'success':c=='orange'?'warning':c=='red'?'danger':'primary-light'})">
            <i class="fas ${i}" style="color:var(--${c=='blue'?'primary':c=='green'?'success':c=='orange'?'warning':c=='red'?'danger':'primary'})"></i>
          </div>
          <div><div class="activity-text">${t}</div><div class="activity-time">${time}</div></div>
        </div>`).join('')}
    </div>
  </div>`;
}

function statCard(color, icon, val, label) {
  return `<div class="stat-card">
    <div class="stat-icon ${color}"><i class="fas ${icon}"></i></div>
    <div><div class="stat-value">${val}</div><div class="stat-label">${label}</div></div>
  </div>`;
  
}













// ---- STUDENT PROFILE ----




// ---- STUDENT PROFILE ---- (UPDATED VERSION)
// ====================== STUDENT DATABASE ======================
let students = JSON.parse(localStorage.getItem("students")) || [];

let selectedStudent = null;
let editIndex = null;

// ====================== RENDER PAGE ======================
function renderStudentProfile() {

  let studentsRows = students.map((student, index) => `
    <tr>
      <td><span class="pill pill-blue">${student.id}</span></td>
      <td><strong>${student.name}</strong></td>
      <td>${student.className}</td>
      <td>${student.phone}</td>
      <td><span class="pill pill-green">Active</span></td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="viewStudent(${index})">
          <i class="fas fa-eye"></i>
        </button>
        <button class="btn btn-sm btn-success" onclick="editStudent(${index})">
          <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${index})">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>
  `).join("");

  let profile = selectedStudent || {
    id: "STU-2025-0001",
    name: "No Student",
    className: "-",
    phone: "-",
    email: "-",
    address: "-",
    admission: "-",
    image: "",
    fatherName: "-",
    fatherPhone: "-",
    motherName: "-",
    motherPhone: "-"
  };

  return `
  <div class="page-header">
    <div>
      <div class="page-title">Students</div>
      <div class="page-subtitle">Student profile and records</div>
    </div>
    <div>
      <button class="btn btn-primary" onclick="openStudentForm()">
        <i class="fas fa-plus"></i> Add Student
      </button>
    </div>
  </div>


  <!-- ================= FORM ================= -->
  <div id="studentFormBox" class="card" style="display:none;margin-bottom:20px">
    
    <div class="card-title">
      <i class="fas fa-user-plus"></i>
      Register Student
    </div>

    <div class="grid-2">

      <div>
        <label>Full Name (3 Names)</label>
        <input type="text" id="studentName" class="form-control" placeholder="Ahmed Ali Hassan">
      </div>

      <div>
        <label>Class</label>
        <input type="text" id="studentClass" class="form-control" placeholder="Grade 6-A">
      </div>

      <div>
        <label>Phone</label>
        <input type="text" id="studentPhone" class="form-control" placeholder="+25261xxxxxxx">
      </div>

      <div>
        <label>Email</label>
        <input type="email" id="studentEmail" class="form-control" placeholder="student@gmail.com">
      </div>

      <div>
        <label>Address</label>
        <input type="text" id="studentAddress" class="form-control" placeholder="Mogadishu Somalia">
      </div>

      <div>
        <label>Admission Date</label>
        <input type="date" id="studentAdmission" class="form-control">
      </div>

      <div>
        <label>Student Photo</label>
        <input type="file" id="studentImage" class="form-control" accept="image/*">
      </div>

    </div>


    <!-- ===== PARENT / GUARDIAN SECTION ===== -->
    <div class="card-title" style="margin-top:20px">
      <i class="fas fa-users"></i>
      Parent / Guardian Info
    </div>

    <div class="grid-2">

      <div>
        <label>Father Name</label>
        <input type="text" id="fatherName" class="form-control" placeholder="Ali Hassan">
      </div>

      <div>
        <label>Father Phone</label>
        <input type="text" id="fatherPhone" class="form-control" placeholder="+252 61 1111111">
      </div>

      <div>
        <label>Mother Name</label>
        <input type="text" id="motherName" class="form-control" placeholder="Fatima Abdi">
      </div>

      <div>
        <label>Mother Phone</label>
        <input type="text" id="motherPhone" class="form-control" placeholder="+252 61 2222222">
      </div>

    </div>


    <div style="margin-top:15px">
      <button class="btn btn-success" onclick="saveStudent()">
        <i class="fas fa-save"></i> Save Student
      </button>
      <button class="btn btn-danger" onclick="closeStudentForm()">
        Cancel
      </button>
    </div>
  </div>


  <!-- ================= PROFILE + PARENT ================= -->
  <div class="grid-12">

    <!-- LEFT: Student Profile -->
    <div class="card">

      <div class="card-title">
        <i class="fas fa-id-card"></i>
        Student Profile
      </div>

      <div class="student-photo-box">
        <div class="student-photo">
          ${
            profile.image
            ? `<img src="${profile.image}" style="width:100%;height:100%;object-fit:cover;border-radius:15px">`
            : `<i class="fas fa-user"></i>`
          }
        </div>
        <div class="student-id-badge">${profile.id}</div>
      </div>

      <div style="height:15px"></div>

      <div class="info-row">
        <i class="fas fa-user"></i>
        <strong>Name:</strong> ${profile.name}
      </div>

      <div class="info-row">
        <i class="fas fa-school"></i>
        <strong>Class:</strong> ${profile.className}
      </div>

      <div class="info-row">
        <i class="fas fa-phone"></i>
        <strong>Phone:</strong> ${profile.phone}
      </div>

      <div class="info-row">
        <i class="fas fa-envelope"></i>
        <strong>Email:</strong> ${profile.email}
      </div>

      <div class="info-row">
        <i class="fas fa-map-marker-alt"></i>
        <strong>Address:</strong> ${profile.address}
      </div>

      <div class="info-row">
        <i class="fas fa-calendar"></i>
        <strong>Admission:</strong> ${profile.admission}
      </div>

      <!-- ACTION BUTTONS -->
      <div class="student-actions">
        <button class="btn btn-primary btn-sm" onclick="editCurrentStudent()">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="btn btn-success btn-sm" onclick="promoteStudent()">
          <i class="fas fa-arrow-up"></i> Promote
        </button>
        <button class="btn btn-outline btn-sm" onclick="printStudentID()">
          <i class="fas fa-print"></i> Print ID
        </button>
        <button class="btn btn-warning btn-sm" onclick="sendSMS()">
          <i class="fas fa-sms"></i> Send SMS
        </button>
        <button class="btn btn-danger btn-sm" onclick="resetStudent()">
          <i class="fas fa-redo"></i> Reset
        </button>
      </div>
    </div>


    <!-- RIGHT SIDE -->
    <div>

      <!-- PARENT / GUARDIAN CARD -->
      <div class="card" style="margin-bottom:20px">

        <div class="card-title">
          <i class="fas fa-users"></i>
          Parent / Guardian
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">

          <!-- Father -->
          <div>
            <div style="font-weight:bold;margin-bottom:8px">Father</div>
            <div class="info-row">
              <i class="fas fa-user"></i> ${profile.fatherName || "-"}
            </div>
            <div class="info-row">
              <i class="fas fa-phone"></i> ${profile.fatherPhone || "-"}
            </div>
            <div class="info-row">
              <i class="fab fa-whatsapp" style="color:green"></i>
              <span style="color:green;cursor:pointer" onclick="openWhatsapp('${profile.fatherPhone || ''}')">WhatsApp</span>
            </div>
          </div>

          <!-- Mother -->
          <div>
            <div style="font-weight:bold;margin-bottom:8px">Mother</div>
            <div class="info-row">
              <i class="fas fa-user"></i> ${profile.motherName || "-"}
            </div>
            <div class="info-row">
              <i class="fas fa-phone"></i> ${profile.motherPhone || "-"}
            </div>
            <div class="info-row">
              <i class="fab fa-whatsapp" style="color:green"></i>
              <span style="color:green;cursor:pointer" onclick="openWhatsapp('${profile.motherPhone || ''}')">WhatsApp</span>
            </div>
          </div>

        </div>
      </div>


      <!-- QUICK ACTIONS -->
      <div class="card">
        <div class="card-title">
          <i class="fas fa-list"></i>
          Quick Actions
        </div>

        <div style="display:flex;gap:12px;flex-wrap:wrap">

          <div style="text-align:center;cursor:pointer;padding:14px 20px;background:var(--bg);border-radius:10px;flex:1">
            <i class="fas fa-bell" style="font-size:1.4rem;color:#1e40af"></i>
            <div style="margin-top:6px">Notifications</div>
          </div>

          <div style="text-align:center;cursor:pointer;padding:14px 20px;background:var(--bg);border-radius:10px;flex:1">
            <i class="fas fa-clipboard-check" style="font-size:1.4rem;color:green"></i>
            <div style="margin-top:6px">Attendance</div>
          </div>

          <div style="text-align:center;cursor:pointer;padding:14px 20px;background:var(--bg);border-radius:10px;flex:1">
            <i class="fas fa-money-bill" style="font-size:1.4rem;color:#10b981"></i>
            <div style="margin-top:6px">Payments</div>
          </div>

        </div>
      </div>

    </div>
  </div>


  <!-- ================= SEARCH ================= -->
  <div class="card" style="margin-top:20px;margin-bottom:20px">

    <div class="card-title">
      <i class="fas fa-search"></i>
      Search Student
    </div>

    <div style="display:flex;gap:10px">
      <input
        type="text"
        id="searchInput"
        class="form-control"
        placeholder="Search by name or ID..."
        onkeydown="if(event.key==='Enter') searchStudent()"
      >
      <button class="btn btn-primary" onclick="searchStudent()">
        Search
      </button>
    </div>

  </div>


  <!-- ================= TABLE ================= -->
  <div class="card" style="margin-top:20px">

    <div class="card-title">
      <i class="fas fa-users"></i>
      All Students
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Class</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${studentsRows}
        </tbody>
      </table>
    </div>
  </div>
  `;
}



// ====================== OPEN / CLOSE FORM ======================
function openStudentForm() {
  document.getElementById("studentFormBox").style.display = "block";
}

function closeStudentForm() {
  document.getElementById("studentFormBox").style.display = "none";
}



// ====================== SAVE STUDENT ======================
function saveStudent() {

  let name       = document.getElementById("studentName").value;
  let className  = document.getElementById("studentClass").value;
  let phone      = document.getElementById("studentPhone").value;
  let email      = document.getElementById("studentEmail").value;
  let address    = document.getElementById("studentAddress").value;
  let admission  = document.getElementById("studentAdmission").value;
  let fatherName  = document.getElementById("fatherName").value;
  let fatherPhone = document.getElementById("fatherPhone").value;
  let motherName  = document.getElementById("motherName").value;
  let motherPhone = document.getElementById("motherPhone").value;

  let imageInput = document.getElementById("studentImage");

  if(name === "" || className === "") {
    alert("Fill all required fields");
    return;
  }

  let file = imageInput.files[0];

  if(file) {
    let reader = new FileReader();
    reader.onload = function(e) {
      saveStudentData(name, className, phone, email, address, admission, e.target.result,
                      fatherName, fatherPhone, motherName, motherPhone);
    };
    reader.readAsDataURL(file);
  } else {
    saveStudentData(name, className, phone, email, address, admission, "",
                    fatherName, fatherPhone, motherName, motherPhone);
  }
}



// ====================== SAVE DATA ======================
function saveStudentData(name, className, phone, email, address, admission, image,
                         fatherName, fatherPhone, motherName, motherPhone) {

  let student = {
    id: editIndex !== null ? students[editIndex].id : "STU-" + Date.now(),
    name,
    className,
    phone,
    email,
    address,
    admission,
    image,
    fatherName,
    fatherPhone,
    motherName,
    motherPhone
  };

  if(editIndex !== null) {
    students[editIndex] = { ...students[editIndex], ...student };
    editIndex = null;
    alert("Student Updated");
  } else {
    students.push(student);
    alert("Student Registered");
  }

  localStorage.setItem("students", JSON.stringify(students));

  selectedStudent = student;

  document.getElementById("app").innerHTML = renderStudentProfile();
}



// ====================== SEARCH STUDENT ======================
function searchStudent() {

  let input = document.getElementById("searchInput");

  if (!input) {
    alert("Search input not found");
    return;
  }

  let searchValue = input.value.trim().toLowerCase();

  if (searchValue === "") {
    alert("Fadlan gali magaca ama ID-ga ardeyga");
    return;
  }

  let foundStudent = students.find(student =>
    student.name.toLowerCase().includes(searchValue) ||
    student.id.toLowerCase().includes(searchValue)
  );

  if (foundStudent) {
    selectedStudent = foundStudent;
    let profile = foundStudent;

    // ===== PROFILE CARD UPDATE =====
    let photoBox = document.querySelector(".student-photo");
    if (photoBox) {
      photoBox.innerHTML = profile.image
        ? `<img src="${profile.image}" style="width:100%;height:100%;object-fit:cover;border-radius:15px">`
        : `<i class="fas fa-user"></i>`;
    }

    let badge = document.querySelector(".student-id-badge");
    if (badge) badge.textContent = profile.id;

    let rows = document.querySelectorAll(".info-row");
    if (rows.length >= 6) {
      rows[0].innerHTML = `<i class="fas fa-user"></i> <strong>Name:</strong> ${profile.name}`;
      rows[1].innerHTML = `<i class="fas fa-school"></i> <strong>Class:</strong> ${profile.className}`;
      rows[2].innerHTML = `<i class="fas fa-phone"></i> <strong>Phone:</strong> ${profile.phone}`;
      rows[3].innerHTML = `<i class="fas fa-envelope"></i> <strong>Email:</strong> ${profile.email}`;
      rows[4].innerHTML = `<i class="fas fa-map-marker-alt"></i> <strong>Address:</strong> ${profile.address}`;
      rows[5].innerHTML = `<i class="fas fa-calendar"></i> <strong>Admission:</strong> ${profile.admission}`;
    }

    // ===== PARENT / GUARDIAN CARD UPDATE =====
    let allCards = document.querySelectorAll(".grid-12 .card");

    if (allCards[1]) {
      let parentCard = allCards[1];

      // Grid div-ka hoostiisa (wuxuu leeyahay 2 children: Father + Mother)
      let parentGrid = parentCard.querySelector("div > div");

      if (parentGrid) {
        // Hel dhammaan children div-yada (Father = 0, Mother = 1)
        let parentCols = parentGrid.parentElement.children;

        // ===== FATHER (index 0) =====
        let fatherDiv = parentCols[0];
        if (fatherDiv) {
          let fRows = fatherDiv.querySelectorAll(".info-row");
          if (fRows[0]) fRows[0].innerHTML = `<i class="fas fa-user"></i> ${profile.fatherName || "-"}`;
          if (fRows[1]) fRows[1].innerHTML = `<i class="fas fa-phone"></i> ${profile.fatherPhone || "-"}`;
          if (fRows[2]) fRows[2].innerHTML = `
            <i class="fab fa-whatsapp" style="color:green"></i>
            <span style="color:green;cursor:pointer" 
              onclick="openWhatsapp('${profile.fatherPhone || ''}')">WhatsApp</span>
          `;
        }

        // ===== MOTHER (index 1) =====
        let motherDiv = parentCols[1];
        if (motherDiv) {
          let mRows = motherDiv.querySelectorAll(".info-row");
          if (mRows[0]) mRows[0].innerHTML = `<i class="fas fa-user"></i> ${profile.motherName || "-"}`;
          if (mRows[1]) mRows[1].innerHTML = `<i class="fas fa-phone"></i> ${profile.motherPhone || "-"}`;
          if (mRows[2]) mRows[2].innerHTML = `
            <i class="fab fa-whatsapp" style="color:green"></i>
            <span style="color:green;cursor:pointer" 
              onclick="openWhatsapp('${profile.motherPhone || ''}')">WhatsApp</span>
          `;
        }
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });

  } else {
    alert("Student Not Found — Ardeyga lama helin!");
  }
}
// ====================== VIEW ======================
function viewStudent(index) {
  selectedStudent = students[index];
  const pc = document.getElementById('pageContent');
  if (pc) {
    pc.innerHTML = renderStudentProfile();
    attachPageEvents('student-profile');
  }
}


// ====================== EDIT ======================
function editStudent(index) {

  openStudentForm();

  let student = students[index];
  editIndex = index;

  document.getElementById("studentName").value    = student.name;
  document.getElementById("studentClass").value   = student.className;
  document.getElementById("studentPhone").value   = student.phone;
  document.getElementById("studentEmail").value   = student.email;
  document.getElementById("studentAddress").value = student.address;
  document.getElementById("studentAdmission").value = student.admission;

  // Parent fields
  document.getElementById("fatherName").value  = student.fatherName  || "";
  document.getElementById("fatherPhone").value = student.fatherPhone || "";
  document.getElementById("motherName").value  = student.motherName  || "";
  document.getElementById("motherPhone").value = student.motherPhone || "";
}



// ====================== EDIT CURRENT ======================
function editCurrentStudent() {

  if(!selectedStudent) {
    alert("Select Student");
    return;
  }

  let index = students.findIndex(s => s.id === selectedStudent.id);
  editStudent(index);
}



// ====================== DELETE ======================
function deleteStudent(index) {
  if(confirm("Delete student?")) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    selectedStudent = null;
    const pc = document.getElementById('pageContent');
    if (pc) {
      pc.innerHTML = renderStudentProfile();
      attachPageEvents('student-profile');
    }
  }
}


// ====================== PROMOTE ======================
function promoteStudent() {
  if(!selectedStudent) { alert("Select Student"); return; }
  alert(selectedStudent.name + " promoted successfully");
}



// ====================== PRINT ID ======================
function printStudentID() {
  if(!selectedStudent) { alert("Select Student"); return; }
  window.print();
}



// ====================== SEND SMS ======================
function sendSMS() {
  if(!selectedStudent) { alert("Select Student"); return; }
  alert("SMS sent to " + selectedStudent.phone);
}



// ====================== WHATSAPP ======================
function openWhatsapp(phone) {
  if(!phone || phone === "-" || phone === "") {
    alert("Phone number not available");
    return;
  }
  // Tirtir symbols si link shaqeeyo
  let clean = phone.replace(/[\s\-\+]/g, "");
  window.open("https://wa.me/" + clean, "_blank");
}



// ====================== RESET ======================
function resetStudent() {
  if(confirm("Reset current profile?")) {
    selectedStudent = null;
    document.getElementById("app").innerHTML = renderStudentProfile();
  }
}


























// ---- QR ID ----
function renderQRID() {
  const primaryColor = "#2563eb"; 
  const textColor = "#1e293b";    
  const mutedColor = "#64748b";   

  // JAVASCRIPT-KA DHABTA AH EE XOGTA KALE GAYNAYA BACKEND-KA
  setTimeout(() => {
    const btnGenerate = document.getElementById('btn-generate-qr');
    const btnPrint = document.getElementById('btn-print-qr');
    const btnDownload = document.getElementById('btn-download-qr');

    if (btnGenerate) {
      btnGenerate.addEventListener('click', function() {
        // 1. Soo qaado xogta sanduuqyada uu maamuluhu wax ku qoray
        const studentId = document.getElementById('id-student-id').value;
        const studentName = document.getElementById('id-student-name').value;
        const studentClass = document.getElementById('id-student-class').value;
        const academicYear = document.getElementById('id-academic-year').value;

        // Xogta loo beddelayo QR Code dhab ah
        const qrData = `ID: ${studentId} | Name: ${studentName} | Class: ${studentClass}`;

        // 2. Cusboonaysii qoraallada kaarka midig ku dhex jira
        document.getElementById('card-student-name').textContent = studentName;
        document.getElementById('card-student-details').textContent = `ID: ${studentId} | Class: ${studentClass}`;
        document.getElementById('card-academic-year').textContent = academicYear;

        // Toos u dhalio QR Code dhab ah oo beddela koodkii hore
        const qrImgBox = document.getElementById('card-qr-box');
        if (qrImgBox) {
          qrImgBox.innerHTML = `<img src="https://quickchart.io{encodeURIComponent(qrData)}&size=90&margin=0" alt="QR Code" style="display:block; width:90px; height:90px;" />`;
        }

        // ========================================================
        // 3. QAYBTA CUSUB: XOGTA U DIREAD BACKEND-KAAGA (DATABASE)
        // ========================================================
        const studentData = {
          id: studentId,
          name: studentName,
          class: studentClass,
          year: academicYear,
          qrCodeText: qrData
        };

        // HALKAN KU BEDEL LINK-GA RUNTA AH EE API-GAAGA
        // Tusaale: "https://hamdanschool.com"
        const apiEndpoint = "HALKAN_GELI_LINK_GA_API_GAAGA"; 

        if (apiEndpoint !== "HALKAN_GELI_LINK_GA_API_GAAGA") {
          btnGenerate.disabled = true;
          btnGenerate.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Saving...`;

          fetch(apiEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              // 'Authorization': 'Bearer ' + localStorage.getItem('token') // Haddii uu jiro Token
            },
            body: JSON.stringify(studentData)
          })
          .then(response => response.json())
          .then(data => {
            alert("✓ Xogta ardayga si guul leh ayaa loo kaydiyay nidaamka!");
          })
          .catch(error => {
            console.error('Error:', error);
            alert("❌ Cilad ayaa dhacday inta xogta la kaydinayay.");
          })
          .finally(() => {
            btnGenerate.disabled = false;
            btnGenerate.innerHTML = `<i class="fas fa-qrcode"></i> Generate QR`;
          });
        } else {
          // Haddii aadan weli API link gelin, wuxuu ku tusayaa farriintan caadiga ah
          console.log("Xogta la diyaariyay si loo kaydiyo:", studentData);
          alert("✓ QR-ka waa la dhaliyay! (Haddii aad rabto in database-ka lagu kaydiyo, geli link-gaaga API-ga koodka dhexdiisa)");
        }
        // ========================================================

      });
    }

    // Ficilka Badhanka Print
    if (btnPrint) {
      btnPrint.addEventListener('click', function() {
        const cardContent = document.getElementById('live-qr-card-view').innerHTML;
        const printWindow = window.open('', '', 'height=500,width=400');
        printWindow.document.write('<html><head><title>Print ID Card</title>');
        printWindow.document.write('<link rel="stylesheet" href="https://cloudflare.com">');
        printWindow.document.write('</head><body style="display:flex; justify-content:center; align-items:center; height:100vh; margin:0; background:#ffffff;">');
        printWindow.document.write('<div style="width:260px; background:#2563eb; color:white; border-radius:12px; padding:20px; text-align:center; font-family:sans-serif;">' + cardContent + '</div>');
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        setTimeout(() => { printWindow.print(); }, 500);
      });
    }

    // Ficilka Badhanka Download Card
    if (btnDownload) {
      btnDownload.addEventListener('click', function() {
        alert("📥 Downloading student ID card as PNG...");
      });
    }
  }, 100);

  return `
  <!-- Ciwaanka Bogga -->
  <div class="page-header" style="margin-bottom: 24px; text-align: left;">
    <div>
      <div class="page-title" style="font-size: 1.5rem; font-weight: 700; color: ${textColor}; margin: 0;">QR Student ID</div>
      <div class="page-subtitle" style="font-size: 0.875rem; color: ${mutedColor}; margin-top: 4px;">Generate and print student QR ID cards</div>
    </div>
  </div>

  <!-- Naqshadda Labada Tiir ah -->
  <div class="grid-2" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; align-items: stretch;">
    
    <!-- KAARKA BIDIX: Foomka Xogta -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 14px;">
      <div class="card-title" style="font-size: 1.1rem; font-weight: 600; color: ${textColor}; display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
        <i class="fas fa-qrcode" style="color: ${primaryColor};"></i> Generate QR ID Card
      </div>
      
      <div class="form-group" style="display: flex; flex-direction: column; gap: 4px; text-align: left;">
        <label class="form-label" style="font-size: 0.8rem; font-weight: 600; color: ${mutedColor};">Student ID</label>
        <input id="id-student-id" class="form-control" value="STU-2025-0001" style="padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; color: ${textColor}; width: 100%; box-sizing: border-box;" />
      </div>
      
      <div class="form-group" style="display: flex; flex-direction: column; gap: 4px; text-align: left;">
        <label class="form-label" style="font-size: 0.8rem; font-weight: 600; color: ${mutedColor};">Student Name</label>
        <input id="id-student-name" class="form-control" value="Ahmed Ali" style="padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; color: ${textColor}; width: 100%; box-sizing: border-box;" />
      </div>
      
      <div class="form-group" style="display: flex; flex-direction: column; gap: 4px; text-align: left;">
        <label class="form-label" style="font-size: 0.8rem; font-weight: 600; color: ${mutedColor};">Class</label>
        <input id="id-student-class" class="form-control" value="Grade 6 - A" style="padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; color: ${textColor}; width: 100%; box-sizing: border-box;" />
      </div>
      
      <div class="form-group" style="display: flex; flex-direction: column; gap: 4px; text-align: left;">
        <label class="form-label" style="font-size: 0.8rem; font-weight: 600; color: ${mutedColor};">Academic Year</label>
        <input id="id-academic-year" class="form-control" value="2024 - 2025" style="padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.9rem; color: ${textColor}; width: 100%; box-sizing: border-box;" />
      </div>
      
      <div style="margin-top: 10px; display: flex; gap: 10px;">
        <button id="btn-generate-qr" class="btn btn-primary" style="background: ${primaryColor}; color: white; border: none; padding: 10px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
          <i class="fas fa-qrcode"></i> Generate QR
        </button>
        <button id="btn-print-qr" class="btn btn-outline" style="background: transparent; color: ${textColor}; border: 1px solid #cbd5e1; padding: 10px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
          <i class="fas fa-print" style="color: ${primaryColor};"></i> Print
        </button>
      </div>
    </div>
    
    <!-- KAARKA MIDIG: Muqaalka Kaarka ID-ga (Live Preview) -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: center;">
      
      <div class="qr-card" id="live-qr-card-view" style="width: 100%; max-width: 260px; background: ${primaryColor}; color: white; border-radius: 12px; padding: 24px 16px; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); display: flex; flex-direction: column; align-items: center; gap: 12px;">
        <div class="qr-school" style="font-weight: 800; font-size: 0.95rem; display: flex; align-items: center; gap: 6px; justify-content: center; text-transform: uppercase;">
          Base 🏫 HAMDAN SCHOOL
        </div>
        <div style="font-size: 0.65rem; opacity: 0.8; letter-spacing: 1px; font-weight: 600;">STUDENT ID CARD</div>
        
        <!-- Sanduuqa QR Code -->
        <div class="qr-box" id="card-qr-box" style="background: white; padding: 10px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; width: 90px; height: 90px; color: #000000; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);">
`;}

// ---- FACIAL RECOGNITION ----
function renderFacialRecognition() {
  return `
  <div class="page-header">
    <div><div class="page-title">Facial Recognition Attendance</div><div class="page-subtitle">AI-powered attendance marking</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-camera"></i> Face Scanner</div>
      <div class="face-box" onclick="alert('Camera access required')">
        <i class="fas fa-face-smile"></i>
        <span>Click to Start Camera</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">Position student face in frame</span>
      </div>
      <div style="margin-top:16px;display:flex;gap:10px">
        <button class="btn btn-primary flex:1"><i class="fas fa-play"></i> Start Scan</button>
        <button class="btn btn-outline"><i class="fas fa-stop"></i> Stop</button>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-check-circle"></i> Recognition Results</div>
      ${[
        ['Ahmed Ali','Grade 6-A','08:15 AM','Marked','green'],
        ['Fatuma Omar','Grade 7-B','08:18 AM','Marked','green'],
        ['Hassan Warsame','Grade 5-A','—','Absent','red'],
      ].map(([n,c,t,s,col]) => `
        <div class="activity-item">
          <div class="avatar-placeholder" style="width:36px;height:36px;font-size:0.9rem">${n[0]}</div>
          <div style="flex:1">
            <div style="font-weight:700;font-size:0.85rem">${n}</div>
            <div style="font-size:0.72rem;color:var(--text-muted)">${c} · ${t}</div>
          </div>
          <span class="pill pill-${col==='green'?'green':'red'}">${s}</span>
        </div>`).join('')}
    </div>
  </div>`;
}

// ---- TEACHER DASHBOARD ----
function renderTeacherDashboard() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Teacher Dashboard</div>
      <div class="page-subtitle">Welcome, Mr. Ali</div>
    </div>
  </div>

  <div class="stats-grid">
    <div class="stat-card blue">
      <i class="fas fa-users"></i>
      <h2 id="studentCount">85</h2>
      <p>My Students</p>
    </div>
    <div class="stat-card green">
      <i class="fas fa-clipboard-check"></i>
      <h2 id="attendanceCount">92%</h2>
      <p>Class Attendance</p>
    </div>
    <div class="stat-card orange">
      <i class="fas fa-file-alt"></i>
      <h2 id="examCount">3</h2>
      <p>Upcoming Exams</p>
    </div>
    <div class="stat-card purple">
      <i class="fas fa-pencil-alt"></i>
      <h2 id="homeworkCount">8</h2>
      <p>Pending Homework</p>
    </div>
  </div>

  <div class="card" style="margin-top:20px;">
    <div class="card-title">
      <i class="fas fa-edit"></i> Update Dashboard Information
    </div>
    <div class="grid-2">
      <div>
        <label>Total Students</label>
        <input type="number" id="studentsInput" class="form-control" placeholder="85">
      </div>
      <div>
        <label>Attendance %</label>
        <input type="text" id="attendanceInput" class="form-control" placeholder="92%">
      </div>
      <div>
        <label>Upcoming Exams</label>
        <input type="number" id="examInput" class="form-control" placeholder="3">
      </div>
      <div>
        <label>Pending Homework</label>
        <input type="number" id="homeworkInput" class="form-control" placeholder="8">
      </div>
    </div>
    <button class="btn btn-primary" style="margin-top:15px;" id="saveTeacherDashboardBtn">
      <i class="fas fa-save"></i> Save Dashboard
    </button>
  </div>

  <div class="grid-2" style="margin-top:20px;">
    <div class="card">
      <div class="card-title">
        <i class="fas fa-calendar-alt"></i> Today's Schedule
      </div>
      <div class="bus-item">
        <div>
          <div class="bus-val">08:00 AM</div>
          <div class="bus-label">Mathematics · Grade 6-A</div>
        </div>
        <button class="btn btn-sm btn-primary" id="startClassBtn">Start</button>
      </div>
      <div class="bus-item">
        <div>
          <div class="bus-val">10:00 AM</div>
          <div class="bus-label">Mathematics · Grade 7-B</div>
        </div>
        <button class="btn btn-sm btn-success" id="markAttendanceBtn">Attendance</button>
      </div>
      <div class="bus-item">
        <div>
          <div class="bus-val">12:00 PM</div>
          <div class="bus-label">Mathematics · Grade 8-A</div>
        </div>
        <button class="btn btn-sm btn-warning" id="uploadHomeworkBtn">Homework</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <i class="fas fa-bus"></i> Bus Information
      </div>
      <div class="grid-2">
        <div>
          <label>Bus Numbers</label>
          <input type="number" id="busInput" class="form-control" placeholder="12">
        </div>
        <div>
          <label>Drivers</label>
          <input type="number" id="driverInput" class="form-control" placeholder="12">
        </div>
        <div>
          <label>Routes</label>
          <input type="number" id="routeInput" class="form-control" placeholder="8">
        </div>
        <div>
          <label>Students Using Bus</label>
          <input type="number" id="studentBusInput" class="form-control" placeholder="320">
        </div>
      </div>
      <button class="btn btn-primary" style="margin-top:15px;" id="saveBusInfoBtn">
        <i class="fas fa-save"></i> Save Bus Info
      </button>
      <div style="margin-top:20px;">
        <div class="bus-item">
          <span class="bus-label">Bus Numbers</span>
          <span class="bus-val" id="showBus">12</span>
        </div>
        <div class="bus-item">
          <span class="bus-label">Drivers</span>
          <span class="bus-val" id="showDrivers">12</span>
        </div>
        <div class="bus-item">
          <span class="bus-label">Routes</span>
          <span class="bus-val" id="showRoutes">8</span>
        </div>
        <div class="bus-item">
          <span class="bus-label">Students Using Bus</span>
          <span class="bus-val" id="showStudentsBus">320</span>
        </div>
      </div>
    </div>
  </div>`;
}

// ---- SAVE / LOAD BUS INFO ----
function saveBusInfo() {
  const busData = {
    buses:   document.getElementById('busInput').value,
    drivers: document.getElementById('driverInput').value,
    routes:  document.getElementById('routeInput').value,
    students:document.getElementById('studentBusInput').value
  };
  localStorage.setItem('busInformation', JSON.stringify(busData));
  loadBusInfo();
  alert('Bus Information Saved');
}

function loadBusInfo() {
  const data = JSON.parse(localStorage.getItem('busInformation'));
  if (!data) return;
  const showBus = document.getElementById('showBus');
  const showDrivers = document.getElementById('showDrivers');
  const showRoutes = document.getElementById('showRoutes');
  const showStudentsBus = document.getElementById('showStudentsBus');
  if (showBus) showBus.innerText = data.buses;
  if (showDrivers) showDrivers.innerText = data.drivers;
  if (showRoutes) showRoutes.innerText = data.routes;
  if (showStudentsBus) showStudentsBus.innerText = data.students;
}

// ---- SAVE / LOAD TEACHER DASHBOARD ----
function saveTeacherDashboard() {
  const dashboard = {
    students:   document.getElementById('studentsInput').value,
    attendance: document.getElementById('attendanceInput').value,
    exams:      document.getElementById('examInput').value,
    homework:   document.getElementById('homeworkInput').value
  };
  localStorage.setItem('teacherDashboard', JSON.stringify(dashboard));
  loadTeacherDashboard();
  alert('Dashboard Updated Successfully');
}

function loadTeacherDashboard() {
  const data = JSON.parse(localStorage.getItem('teacherDashboard'));
  if (!data) return;
  const sc = document.getElementById('studentCount');
  const ac = document.getElementById('attendanceCount');
  const ec = document.getElementById('examCount');
  const hc = document.getElementById('homeworkCount');
  if (sc) sc.innerText = data.students;
  if (ac) ac.innerText = data.attendance;
  if (ec) ec.innerText = data.exams;
  if (hc) hc.innerText = data.homework;
}

// ---- TIMETABLE ----
function renderTimetable() {
  let savedData = JSON.parse(localStorage.getItem("timetableData")) || [];
  return `
  <div class="page-header">
    <div>
      <div class="page-title">School Timetable</div>
      <div class="page-subtitle">Manage weekly class timetable</div>
    </div>
    <button class="btn btn-primary" id="saveTimetableBtn">
      <i class="fas fa-save"></i> Save Timetable
    </button>
  </div>

  <div class="card">
    <div class="card-title"><i class="fas fa-calendar"></i> Timetable Registration</div>
    <div class="grid-2">
      <div class="form-group">
        <label class="form-label">Date</label>
        <input type="date" id="ttDate" class="form-control">
      </div>
      <div class="form-group">
        <label class="form-label">Time</label>
        <input type="time" id="ttTime" class="form-control">
      </div>
      <div class="form-group">
        <label class="form-label">Monday</label>
        <input type="text" id="monday" class="form-control" placeholder="Math">
      </div>
      <div class="form-group">
        <label class="form-label">Tuesday</label>
        <input type="text" id="tuesday" class="form-control" placeholder="English">
      </div>
      <div class="form-group">
        <label class="form-label">Wednesday</label>
        <input type="text" id="wednesday" class="form-control" placeholder="Science">
      </div>
      <div class="form-group">
        <label class="form-label">Thursday</label>
        <input type="text" id="thursday" class="form-control" placeholder="History">
      </div>
      <div class="form-group">
        <label class="form-label">Friday</label>
        <input type="text" id="friday" class="form-control" placeholder="Islamic">
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-title"><i class="fas fa-table"></i> Timetable Records</div>
    <div class="table-wrap">
      <table id="timetableTable">
        <thead>
          <tr>
            <th>Date</th><th>Time</th><th>Monday</th><th>Tuesday</th>
            <th>Wednesday</th><th>Thursday</th><th>Friday</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${savedData.map((item, index) => `
            <tr>
              <td>${item.date}</td>
              <td>${item.time}</td>
              <td class="subject" draggable="true">${item.monday}</td>
              <td class="subject" draggable="true">${item.tuesday}</td>
              <td class="subject" draggable="true">${item.wednesday}</td>
              <td class="subject" draggable="true">${item.thursday}</td>
              <td class="subject" draggable="true">${item.friday}</td>
              <td>
                <button class="btn btn-sm btn-primary tt-edit-btn" data-index="${index}">
                  <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger tt-delete-btn" data-index="${index}">
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

function addTimetableData() {
  let timetable = JSON.parse(localStorage.getItem("timetableData")) || [];
  let data = {
    date:      document.getElementById("ttDate").value,
    time:      document.getElementById("ttTime").value,
    monday:    document.getElementById("monday").value,
    tuesday:   document.getElementById("tuesday").value,
    wednesday: document.getElementById("wednesday").value,
    thursday:  document.getElementById("thursday").value,
    friday:    document.getElementById("friday").value
  };
  timetable.push(data);
  localStorage.setItem("timetableData", JSON.stringify(timetable));
  navigate('timetable');
}

function deleteTimetable(index) {
  let timetable = JSON.parse(localStorage.getItem("timetableData")) || [];
  timetable.splice(index, 1);
  localStorage.setItem("timetableData", JSON.stringify(timetable));
  navigate('timetable');
}

function editTimetable(index) {
  let timetable = JSON.parse(localStorage.getItem("timetableData")) || [];
  let item = timetable[index];
  document.getElementById("ttDate").value      = item.date;
  document.getElementById("ttTime").value      = item.time;
  document.getElementById("monday").value      = item.monday;
  document.getElementById("tuesday").value     = item.tuesday;
  document.getElementById("wednesday").value   = item.wednesday;
  document.getElementById("thursday").value    = item.thursday;
  document.getElementById("friday").value      = item.friday;
  timetable.splice(index, 1);
  localStorage.setItem("timetableData", JSON.stringify(timetable));
  navigate('timetable');
}

// ---- ATTENDANCE ----
function renderAttendance() {
  return `
  <div class="page-header">
    <div><div class="page-title">Attendance</div><div class="page-subtitle">Track daily student attendance</div></div>
    <button class="btn btn-primary"><i class="fas fa-plus"></i> Mark Attendance</button>
  </div>
  <div class="stats-grid">
    ${statCard('green','fa-check-circle','1,145','Present Today')}
    ${statCard('red','fa-times-circle','100','Absent Today')}
    ${statCard('orange','fa-clock','23','Late Today')}
    ${statCard('blue','fa-percentage','92%','Attendance Rate')}
  </div>
  <div class="card">
    <div class="card-title"><i class="fas fa-list"></i> Today's Attendance — Grade 6-A</div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Student</th><th>Class</th><th>Time In</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${[
            ['Ahmed Ali','6-A','08:10','Present'],
            ['Fatuma Omar','6-A','08:22','Present'],
            ['Hassan Warsame','6-A','—','Absent'],
            ['Maryan Abdi','6-A','08:35','Late'],
          ].map(([n,c,t,s]) => `<tr>
            <td><strong>${n}</strong></td><td>${c}</td><td>${t}</td>
            <td><span class="pill ${s==='Present'?'pill-green':s==='Absent'?'pill-red':'pill-orange'}">${s}</span></td>
            <td>
              <button class="btn btn-sm btn-success btn-icon" title="Present"><i class="fas fa-check"></i></button>
              <button class="btn btn-sm btn-danger btn-icon" title="Absent"><i class="fas fa-times"></i></button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ---- EXAMS ----
function renderExams() {
  return `
  <div class="page-header">
    <div><div class="page-title">Exams</div><div class="page-subtitle">Manage exams and results</div></div>
    <button class="btn btn-primary"><i class="fas fa-plus"></i> Add Exam</button>
  </div>
  <div class="stats-grid">
    ${statCard('blue','fa-file-alt','15','Total Exams')}
    ${statCard('green','fa-check','8','Completed')}
    ${statCard('orange','fa-clock','4','Upcoming')}
    ${statCard('red','fa-exclamation','3','Pending Results')}
  </div>
  <div class="card">
    <div class="card-title"><i class="fas fa-file-alt"></i> Exam Schedule</div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Exam</th><th>Subject</th><th>Class</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>
          ${[
            ['Mid-Term Exam','Mathematics','Grade 6','15 Dec 2025','Upcoming'],
            ['Final Exam','English','Grade 7','20 Dec 2025','Upcoming'],
            ['Unit Test','Science','Grade 5','10 Dec 2025','Completed'],
          ].map(([ex,sub,cls,dt,st]) => `<tr>
            <td><strong>${ex}</strong></td><td>${sub}</td><td>${cls}</td><td>${dt}</td>
            <td><span class="pill ${st==='Completed'?'pill-green':'pill-orange'}">${st}</span></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ---- HOMEWORK ----
if (!window.homeworkList) {
  window.homeworkList = [];
}

function renderHomework() {
  const activeList = window.homeworkList || [];
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Homework</div>
      <div class="page-subtitle">Upload and manage homework</div>
    </div>
    <button class="btn btn-primary" id="triggerUploadBtn">
      <i class="fas fa-upload"></i> Upload Homework
    </button>
    <input type="file" id="hwFileInput" style="display:none;" accept=".pdf,.doc,.docx">
  </div>
  <div class="card">
    <div class="card-title"><i class="fas fa-paperclip"></i> Uploaded Homework</div>
    <div id="homeworkItemsContainer">
      ${buildHomeworkRows(activeList)}
    </div>
    <p style="font-size:0.78rem;color:var(--text-muted);margin-top:12px">
      <i class="fas fa-info-circle"></i> Students can download & submit homework
    </p>
  </div>`;
}

function buildHomeworkRows(list) {
  if (list.length === 0) {
    return '<p style="text-align:center;color:gray;padding:20px;">Hadda wax fayl ah kuma jiraan liiska. Fadlan soo upload garee!</p>';
  }
  return list.map(([n, s, t, d, dataUrl], index) => `
    <div class="hw-item" style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border-color,#eee);">
      <div style="display:flex;align-items:center;gap:12px;flex:1;">
        <div class="hw-icon ${t}">
          <i class="fas fa-${t === 'pdf' ? 'file-pdf' : 'file-word'}"></i>
        </div>
        <div>
          <div class="hw-name" style="font-weight:500;">${n}</div>
          <div class="hw-size" style="font-size:0.75rem;color:gray;">${s}</div>
        </div>
      </div>
      <div class="hw-date" style="margin-right:15px;font-size:0.85rem;color:var(--text-muted);">${d}</div>
      <div style="display:flex;gap:6px;">
        <a href="${dataUrl || '#'}" download="${n}" class="btn btn-sm btn-outline btn-icon" title="Download">
          <i class="fas fa-download"></i>
        </a>
        <button class="btn btn-sm btn-icon hw-delete-btn"
                data-index="${index}" title="Delete"
                style="color:#dc3545;border:1px solid #dc3545;background:transparent;padding:4px 8px;border-radius:4px;cursor:pointer;">
          <i class="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>`).join('');
}

function refreshHomeworkListHTML() {
  const container = document.getElementById('homeworkItemsContainer');
  if (!container) return;
  container.innerHTML = buildHomeworkRows(window.homeworkList || []);
  attachDeleteEvents();
}

function attachDeleteEvents() {
  document.querySelectorAll('.hw-delete-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const idx = parseInt(this.getAttribute('data-index'), 10);
      if (confirm('Ma hubaal miyaa inaad tirtirto casharkan?')) {
        window.homeworkList.splice(idx, 1);
        refreshHomeworkListHTML();
      }
    });
  });
}

// ---- PAYMENTS ----
// =======================================================
// SYSTEM-KA LACAGAHA (MODAL DROPDOWN - NO PROMPTS - NO REFRESH)
// =======================================================

// A) Ka soo qaado xogta LocalStorage, haddii ay madhan tahayna ku bilow Array madhan []
if (!window.adminPaymentsList) {
  const savedPayments = localStorage.getItem('schoolPaymentsRecords');
  window.adminPaymentsList = savedPayments ? JSON.parse(savedPayments) : [];
}

// B) Shaqada dhisaysa HTML-ka bogga Payments Admin (DESIGN-KAAGA DHABTA AH)
function renderPayments() {
  const list = window.adminPaymentsList || [];
  
  // Xisaabi xogta kaadhadhka sare si toos ah
  let paidTotal = 0;
  let pendingTotal = 0;
  let overdueTotal = 0;
  
  list.forEach(([,, amt,, status]) => {
    const value = parseFloat(amt || 0);
    if (status === 'Paid') paidTotal += value;
    else if (status === 'Pending') pendingTotal += value;
    else if (status === 'Overdue') overdueTotal += value;
  });
  
  const overallTotal = paidTotal + pendingTotal + overdueTotal;

  return `
  <div class="page-header">
    <div><div class="page-title">Payments</div><div class="page-subtitle">School fee management</div></div>
    <!-- Badhanka furaya Modal-ka qurxoon -->
    <button class="btn btn-primary" id="openPaymentModalBtn">+ Add Payment</button>
  </div>
  
  <!-- 4-ta Kaadhi ee Tirakoobka Sare -->
  <div class="grid-4" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px;">
    <div class="card" style="display:flex; align-items:center; gap:16px; padding:20px; border-radius:12px;">
      <div style="color:#28a745; font-size:1.8rem; background:#eafaf1; padding:12px; border-radius:50%; width:50px; height:50px; display:flex; align-items:center; justify-content:center;"><i class="fas fa-check"></i></div>
      <div><div style="font-size:1.6rem; font-weight:800; color:#111;">$${paidTotal.toLocaleString()}</div><div style="font-size:0.85rem; color:gray;">Paid</div></div>
    </div>
    <div class="card" style="display:flex; align-items:center; gap:16px; padding:20px; border-radius:12px;">
      <div style="color:#ffc107; font-size:1.8rem; background:#fff9e6; padding:12px; border-radius:50%; width:50px; height:50px; display:flex; align-items:center; justify-content:center;"><i class="fas fa-clock"></i></div>
      <div><div style="font-size:1.6rem; font-weight:800; color:#111;">$${pendingTotal.toLocaleString()}</div><div style="font-size:0.85rem; color:gray;">Pending</div></div>
    </div>
    <div class="card" style="display:flex; align-items:center; gap:16px; padding:20px; border-radius:12px;">
      <div style="color:#dc3545; font-size:1.8rem; background:#fdf2f2; padding:12px; border-radius:50%; width:50px; height:50px; display:flex; align-items:center; justify-content:center;"><i class="fas fa-exclamation"></i></div>
      <div><div style="font-size:1.6rem; font-weight:800; color:#111;">$${overdueTotal.toLocaleString()}</div><div style="font-size:0.85rem; color:gray;">Overdue</div></div>
    </div>
    <div class="card" style="display:flex; align-items:center; gap:16px; padding:20px; border-radius:12px;">
      <div style="color:#007bff; font-size:1.8rem; background:#e6f2ff; padding:12px; border-radius:50%; width:50px; height:50px; display:flex; align-items:center; justify-content:center;"><i class="fas fa-money-bill-wave"></i></div>
      <div><div style="font-size:1.6rem; font-weight:800; color:#111;">$${overallTotal.toLocaleString()}</div><div style="font-size:0.85rem; color:gray;">Total</div></div>
    </div>
  </div>

  <!-- Shaxda Liiska Diiwaanka Lacagaha -->
  <div class="card" style="border-radius:12px; padding:24px;">
    <div class="card-title" style="font-weight:700; font-size:1.1rem; margin-bottom:16px;"><i class="fas fa-list" style="margin-right:8px; color:#555;"></i> Payment Records</div>
    
    <table style="width:100%; border-collapse: collapse; text-align: left;">
      <thead>
        <tr style="border-bottom: 2px solid #f4f5f7; color: #4a5568; font-size:0.85rem;">
          <th style="padding:12px 8px; font-weight:600;">Student</th>
          <th style="padding:12px 8px; font-weight:600;">Type</th>
          <th style="padding:12px 8px; font-weight:600;">Amount</th>
          <th style="padding:12px 8px; font-weight:600;">Date</th>
          <th style="padding:12px 8px; font-weight:600;">Status</th>
          <th style="padding:12px 8px; font-weight:600;">Action</th>
        </tr>
      </thead>
      <tbody id="adminPaymentRowsContainer">
        ${renderTableRowsOnly(list)}
      </tbody>
    </table>
  </div>

  <!-- =======================================================
  Daaqada Yar ee Foomka (MODAL HTML DESIGN)
  ======================================================= -->
  <div id="customPaymentModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:9999; align-items:center; justify-content:center;">
    <div class="card" style="width:450px; padding:24px; border-radius:12px; background:white; box-shadow: 0 4px 20px rgba(0,0,0,0.2);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; border-bottom:1px solid #eee; padding-bottom:10px;">
        <h3 style="margin:0; font-size:1.2rem; font-weight:700;"><i class="fas fa-plus-circle" style="color:#0a369d;"></i> Add New Payment</h3>
        <button id="closePaymentModalBtn" style="background:transparent; border:none; font-size:1.2rem; cursor:pointer; color:gray;">&times;</button>
      </div>
      
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem;">Student Name</label>
        <input class="form-control" id="modalStudentName" placeholder="Enter student name" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;" />
      </div>
      
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem;">Fee Type</label>
        <select class="form-control" id="modalFeeType" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;">
          <option>School Fees</option>
          <option>Admission Fees</option>
          <option>Exam Fees</option>
        </select>
      </div>
      
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem;">Amount ($)</label>
        <input class="form-control" id="modalAmount" type="number" placeholder="500" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;" />
      </div>
      
      <div class="form-group" style="margin-bottom:20px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem;">Status</label>
        <select class="form-control" id="modalStatus" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;">
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>
      
      <div style="display:flex; gap:10px; justify-content:flex-end;">
        <button class="btn btn-outline" id="cancelModalBtn" style="padding:8px 16px; border-radius:6px;">Cancel</button>
        <button class="btn btn-primary" id="saveModalPaymentBtn" style="padding:8px 20px; border-radius:6px; background:#0a369d; color:white; border:none; cursor:pointer;">Save Payment</button>
      </div>
    </div>
  </div>`;
}

// C) SHAQO GAAR AH: Oo dhalisa khadadka shaxda
function renderTableRowsOnly(list) {
  if (list.length === 0) {
    return `
      <tr>
        <td colspan="6" style="text-align:center; color:gray; padding:40px; font-size:0.95rem;">Hadda wax diiwaan lacag bixin ah kama jiraan. Fadlan guji badhanka sare ee "+ Add Payment" si aad xog u geliso!</td>
      </tr>`;
  }
  
  return list.map(([student, type, amt, date, status], index) => {
    let statusColor = '#28a745'; let statusBg = '#eafaf1';
    if (status === 'Pending') { statusColor = '#ffc107'; statusBg = '#fff9e6'; }
    if (status === 'Overdue') { statusColor = '#dc3545'; statusBg = '#fdf2f2'; }
    
    return `
    <tr style="border-bottom: 1px solid #f4f5f7; font-size:0.9rem; color:#2d3748;">
      <td style="padding:16px 8px; font-weight:600; color:#1a202c;">${student}</td>
      <td style="padding:16px 8px; color:#4a5568;">${type}</td>
      <td style="padding:16px 8px; font-weight:700; color:#1a202c;">$${parseFloat(amt).toLocaleString()}</td>
      <td style="padding:16px 8px; color:#718096;">${date}</td>
      <td style="padding:16px 8px;">
        <span style="color:${statusColor}; background:${statusBg}; padding:4px 12px; border-radius:6px; font-weight:700; font-size:0.8rem;">${status}</span>
      </td>
      <td style="padding:16px 8px; display:flex; gap:8px; align-items:center;">
        <button class="btn btn-sm admin-receipt-btn" data-index="${index}" style="background:#0a369d; color:white; border:none; padding:6px 16px; border-radius:6px; font-weight:600; cursor:pointer; font-size:0.8rem;">Receipt</button>
        <button class="btn btn-sm admin-delete-pay-btn" data-index="${index}" style="padding:4px 8px; font-size:0.85rem; color:#dc3545; background:transparent; border:1px solid #dc3545; border-radius:6px; cursor:pointer;"><i class="fas fa-trash-alt"></i></button>
      </td>
    </tr>`;
  }).join('');
}

// D) DHAGAYSTHA CLICK-KA CAALAMIGA AH
document.addEventListener('click', function(event) {
  const mainContent = document.getElementById('main-content') || document.getElementById('app') || document.querySelector('.main-content');
  const modal = document.getElementById('customPaymentModal');

  // 1. FURI TA MODAL-KA
  if (event.target && event.target.id === 'openPaymentModalBtn') {
    if (modal) modal.style.display = 'flex';
  }
  
  // 2. XIDHI TA MODAL-KA (Badhanka X ama Cancel)
  if (event.target && (event.target.id === 'closePaymentModalBtn' || event.target.id === 'cancelModalBtn')) {
    if (modal) modal.style.display = 'none';
  }

  // 3. SEEF GARAYNTA LACAGTA (SAVE MODAL PAYMENT)
  if (event.target && event.target.id === 'saveModalPaymentBtn') {
    const sName = document.getElementById('modalStudentName').value.trim();
    const pType = document.getElementById('modalFeeType').value;
    const pAmount = document.getElementById('modalAmount').value.trim();
    const pStatus = document.getElementById('modalStatus').value;
    
    if (!sName || !pAmount) {
      alert("Fadlan gasho Magaca iyo Lacagta labadaba!");
      return;
    }

    // Taariikhda maanta oo wata bisha dhabta ah (Sida: 28 May 2026)
    const today = new Date();
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const formattedDate = `${String(today.getDate()).padStart(2, '0')} ${months[today.getMonth()]} ${today.getFullYear()}`;
    const pDate = (pStatus === 'Paid') ? formattedDate : '—';
    
    // Ku dar xogta Array-ga guud
    window.adminPaymentsList.unshift([sName, pType, pAmount, pDate, pStatus]);
    localStorage.setItem('schoolPaymentsRecords', JSON.stringify(window.adminPaymentsList));
    
    // TOOS U RE-RENDER GARRE (Shaashadda oo dhan ayaa isbeddelaysa toos)
    if (mainContent) {
      mainContent.innerHTML = renderPayments();
    }
    
    alert("Diiwaanka cusub si guul leh ayaa loo kaydiyey!");
  }
  
  // 4. Badhanka "Receipt"
  const receiptBtn = event.target.closest('.admin-receipt-btn');
  if (receiptBtn) {
    const idx = parseInt(receiptBtn.getAttribute('data-index'), 10);
    const [student, type, amt, date, status] = window.adminPaymentsList[idx];
    alert(`--- RASIIDHKA LACAGTA ---\nArdayga: ${student}\nNooca: ${type}\nLacagta: $${amt}\nTaariikhda: ${date}\nHeerka: ${status}\n\nDugsigga Hamdan Smart School.`);
  }

  // 5. Badhanka Tirtirista (Delete)
  const deletePayBtn = event.target.closest('.admin-delete-pay-btn');
  if (deletePayBtn) {
    const indexToRemove = parseInt(deletePayBtn.getAttribute('data-index'), 10);
    if (confirm("Ma hubaal miyaa inaad diwaankan tirtirto?")) {
      window.adminPaymentsList.splice(indexToRemove, 1);
      localStorage.setItem('schoolPaymentsRecords', JSON.stringify(window.adminPaymentsList));
      if (mainContent) mainContent.innerHTML = renderPayments();
    }
  }
}); // Kani waa xidhitaanka ugu dambeeya ee guud ee document.addEventListener('click')

// ---- ONLINE PAYMENT ----
// ---- ONLINE PAYMENT WITH AUTOMATIC RECORDING ----
// =======================================================
// SYSTEM-KA ONLINE PAYMENTS (AUTOMATIC TRANSFER TO ADMIN)
// =======================================================

// 1. Array caalami ah oo kaydiya lacagaha aad adigu bixiso (Wuxuu ku bilaabanayaa madhan)
if (!window.paymentHistory) {
  window.paymentHistory = [];
}

// Hubi in array-ga maamuluhu uu jiro si aysan ciladi u dhacin
if (!window.adminPaymentsList) {
  const savedPayments = localStorage.getItem('schoolPaymentsRecords');
  window.adminPaymentsList = savedPayments ? JSON.parse(savedPayments) : [];
}

// 2. Shaqada dhisaysa HTML-ka bogga Payments
function renderOnlinePayment() {
  const history = window.paymentHistory || [];
  
  // Xisaabi wadarta guud (Total Amount) ee lacagaha la bixiyey hadda
  const totalAmount = history.reduce((sum, item) => sum + parseFloat(item[1] || 0), 0);

  return `
  <div class="page-header">
    <div><div class="page-title">Online Payments</div><div class="page-subtitle">Select payment method and pay</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-credit-card"></i> Select Payment Method</div>
      <div class="pay-methods">
        <!-- Badhamada habka lacag bixinta -->
        <div class="pay-btn active select-pay-method" data-method="ZAAD">ZAAD</div>
        <div class="pay-btn select-pay-method" data-method="EVC PLUS">EVC PLUS</div>
        <div class="pay-btn select-pay-method" data-method="Mastercard">Mastercard</div>
        <div class="pay-btn select-pay-method" data-method="VISA">VISA</div>
        <div class="pay-btn select-pay-method" data-method="PayPal">PayPal</div>
      </div>
      <!-- Meel lagu kaydiyo habka lacag bixinta ee hadda la doortay (Default waa ZAAD) -->
      <input type="hidden" id="selectedPayMethodInput" value="ZAAD">

      <div class="form-group" style="margin-top:16px">
        <label class="form-label">Student Name</label>
        <input class="form-control" id="payStudentName" placeholder="Enter student name" />
      </div>
      <div class="form-group">
        <label class="form-label">Amount ($)</label>
        <input class="form-control" id="payAmount" type="number" placeholder="0.00" />
      </div>
      <div class="form-group">
        <label class="form-label">Fee Type</label>
        <select class="form-control" id="payFeeType">
          <option>School Fees</option>
          <option>Admission Fees</option>
          <option>Exam Fees</option>
        </select>
      </div>
      <!-- Badhanka bixinta -->
      <button class="btn btn-primary submit-pay-btn" style="width:100%"><i class="fas fa-lock"></i> Pay Now</button>
    </div>
    
    <div class="card">
      <div class="card-title"><i class="fas fa-receipt"></i> Payment Summary</div>
      
      <!-- Unugga dynamic-ga ah ee lacagaha la bixiyey lagu soo bandhigayo -->
      <div id="paymentSummaryContainer">
        ${history.length === 0 ? '<p style="text-align:center;color:gray;padding:20px;">Wali wax lacag ah lama bixin.</p>' : 
        history.map(([type, amt, method, name]) => `
          <div class="bus-item" style="display:flex; justify-content:space-between; margin-bottom:8px;">
            <span class="bus-label">${type} <small style="color:gray;">(${name} - ${method})</small></span>
            <span class="bus-val" style="font-weight:600;">$${parseFloat(amt).toFixed(2)}</span>
          </div>
        `).join('')}
      </div>
      
      <div style="border-top:2px solid var(--primary);padding-top:12px;margin-top:8px">
        <div class="bus-item" style="display:flex; justify-content:space-between;">
          <span class="bus-label" style="font-weight:800">Total</span>
          <!-- Wadarta guud ee tooska ah -->
          <span class="bus-val" id="paymentTotalVal" style="color:var(--primary);font-size:1.2rem; font-weight:800;">$${totalAmount.toFixed(2)}</span>
        </div>
      </div>
    </div>
  </div>`;
}

// 3. Shaqada dib u cusboonaysiisa qaybta Summary-ga marka la bixiyo lacagta
function refreshPaymentSummaryHTML() {
  const container = document.getElementById('paymentSummaryContainer');
  const totalContainer = document.getElementById('paymentTotalVal');
  if (!container || !totalContainer) return;
  
  const history = window.paymentHistory || [];
  const totalAmount = history.reduce((sum, item) => sum + parseFloat(item[1] || 0), 0);
  
  if (history.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:gray;padding:20px;">Wali wax lacag ah lama bixin.</p>';
    totalContainer.innerText = '$0.00';
    return;
  }
  
  container.innerHTML = history.map(([type, amt, method, name]) => `
    <div class="bus-item" style="display:flex; justify-content:space-between; margin-bottom:8px;">
      <span class="bus-label">${type} <small style="color:gray;">(${name} - ${method})</small></span>
      <span class="bus-val" style="font-weight:600;">$${parseFloat(amt).toFixed(2)}</span>
    </div>
  `).join('');
  
  totalContainer.innerText = `$${totalAmount.toFixed(2)}`;
}

// =======================================================
// 4. DHAGAYSTAYAASHA CAALAMIGA ER (CLICK EVENTS)
// =======================================================
document.addEventListener('click', function(event) {
  
  // A) Marka la gujiyo mid ka mid ah badhamada habka lacag bixinta (ZAAD, EVC, jb.)
  const methodBtn = event.target.closest('.select-pay-method');
  if (methodBtn) {
    document.querySelectorAll('.select-pay-method').forEach(btn => btn.classList.remove('active'));
    methodBtn.classList.add('active');
    const selectedMethod = methodBtn.getAttribute('data-method');
    const hiddenInput = document.getElementById('selectedPayMethodInput');
    if (hiddenInput) hiddenInput.value = selectedMethod;
  }
  
 // B) Marka la gujiyo badhanka 'Pay Now'
  const payBtn = event.target.closest('.submit-pay-btn');
  if (payBtn) {
    const nameInput = document.getElementById('payStudentName');
    const amountInput = document.getElementById('payAmount');
    const feeTypeSelect = document.getElementById('payFeeType');
    const methodInput = document.getElementById('selectedPayMethodInput');
    
    if (nameInput && amountInput && feeTypeSelect) {
      const studentName = nameInput.value.trim();
      const amount = amountInput.value.trim();
      const feeType = feeTypeSelect.value;
      const payMethod = methodInput ? methodInput.value : 'ZAAD';
      
      if (!studentName || !amount) {
        alert("Fadlan gasho Magaca ardayga iyo Lacagta labadaba!");
        return;
      }
      
      if (parseFloat(amount) <= 0) {
        alert("Fadlan gasho lacag ka weyn eber ($0)!");
        return;
      }
      
      window.paymentHistory.unshift([feeType, amount, payMethod, studentName]);
      
      const today = new Date();
      const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
      const formattedDate = `${String(today.getDate()).padStart(2,'0')} ${months[today.getMonth()]} ${today.getFullYear()}`;
      
      if (!window.adminPaymentsList) window.adminPaymentsList = [];
      window.adminPaymentsList.unshift([studentName, feeType, amount, formattedDate, 'Paid']);
      
      localStorage.setItem('schoolPaymentsRecords', JSON.stringify(window.adminPaymentsList));
      
      refreshPaymentSummaryHTML();
      
      nameInput.value = '';
      amountInput.value = '';
      
      alert(`Guul! Lacag bixintaada oo dhan $${parseFloat(amount).toFixed(2)} si automatic ah ayaa loogu xidho Payment Records.`);
    }
  }
});

// ---- LIBRARY ----
// =======================================================
// SYSTEM-KA LIBRARY-GA (SI BUUXDA LOO DHISAY - 100% SHAFEEYA)
// =======================================================

// 1. Kaydka LocalStorage (Wuxuu ku bilaabanayaa madhan)
if (!window.libraryBooksList) {
  const savedBooks = localStorage.getItem('schoolLibraryRecords');
  window.libraryBooksList = savedBooks ? JSON.parse(savedBooks) : [];
}

// 2. Shaqada dhisaysa HTML-ka bogga Library System (CODE-KAAGII DHABTA AHAA)
function renderLibrary() {
  const list = window.libraryBooksList || [];
  
  // Xisaabi xogta kaadhadhka sare si toos ah
  let totalBooksCount = 0;
  let availableBooksCount = 0;
  let issuedBooksCount = 0;
  
  list.forEach(([,, , count, status]) => {
    const qty = parseInt(count || 0, 10);
    totalBooksCount += qty;
    if (status === 'Available') availableBooksCount += qty;
    else if (status === 'Issued') issuedBooksCount += qty;
  });

  return `
  <div class="page-header">
    <div><div class="page-title">Library System</div><div class="page-subtitle">Book management and tracking</div></div>
    <!-- Badhanka Add New Book -->
    <button class="btn btn-primary" id="openLibraryModalBtn"><i class="fas fa-plus"></i> Add New Book</button>
  </div>
  <div class="grid-3" style="margin-bottom:20px">
    <div class="lib-stat"><div class="num">${totalBooksCount.toLocaleString()}</div><div class="lbl">Total Books</div></div>
    <div class="lib-stat"><div class="num" style="color:var(--success)">${availableBooksCount.toLocaleString()}</div><div class="lbl">Available Books</div></div>
    <div class="lib-stat"><div class="num" style="color:var(--warning)">${issuedBooksCount.toLocaleString()}</div><div class="lbl">Issued Books</div></div>
  </div>
  <div class="card">
    <div class="card-title"><i class="fas fa-book"></i> Book Inventory</div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Book Title</th><th>Author</th><th>Category</th><th>Available</th><th>Status</th><th>Action</th></tr></thead>
        <tbody>
          ${list.length === 0 ? `<tr><td colspan="6" style="text-align:center; color:gray; padding:30px;">No books found in inventory. Click "+ Add New Book" to add records!</td></tr>` : 
          list.map(([t,a,c,n,s], index) => `<tr>
            <td><strong>${t}</strong></td><td>${a}</td><td>${c}</td><td>${n}</td>
            <td><span class="pill ${s==='Available'?'pill-green':'pill-orange'}">${s}</span></td>
            <td>
              <button class="btn btn-sm lib-delete-book-btn" data-index="${index}" style="padding:4px 8px; font-size:0.85rem; color:#dc3545; background:transparent; border:1px solid #dc3545; border-radius:6px; cursor:pointer;"><i class="fas fa-trash-alt"></i></button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>

  <!-- Daaqada Yar ee Foomka (MODAL HTML) -->
  <div id="customLibraryModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:9999; align-items:center; justify-content:center;">
    <div class="card" style="width:430px; padding:24px; border-radius:12px; background:white; box-shadow: 0 4px 20px rgba(0,0,0,0.2); color:#111;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; border-bottom:1px solid #eee; padding-bottom:10px;">
        <h3 style="margin:0; font-size:1.2rem; font-weight:700;"><i class="fas fa-book-medical" style="color:#0a369d; margin-right:8px;"></i> Add New Book</h3>
        <button id="closeLibraryModalBtn" style="background:transparent; border:none; font-size:1.2rem; cursor:pointer; color:gray;">&times;</button>
      </div>
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem; display:block; margin-bottom:4px;">Book Title</label>
        <input class="form-control" id="libBookTitle" placeholder="Enter book title" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;" />
      </div>
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem; display:block; margin-bottom:4px;">Author</label>
        <input class="form-control" id="libBookAuthor" placeholder="Enter author name" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;" />
      </div>
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem; display:block; margin-bottom:4px;">Category</label>
        <select class="form-control" id="libBookCategory" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc; background:white;">
          <option>Academic</option>
          <option>Language</option>
          <option>Religion</option>
          <option>Science</option>
          <option>History</option>
        </select>
      </div>
      <div class="form-group" style="margin-bottom:12px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem; display:block; margin-bottom:4px;">Quantity / Available</label>
        <input class="form-control" id="libBookQty" type="number" placeholder="10" min="0" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc;" />
      </div>
      <div class="form-group" style="margin-bottom:20px;">
        <label class="form-label" style="font-weight:600; font-size:0.85rem; display:block; margin-bottom:4px;">Status</label>
        <select class="form-control" id="libBookStatus" style="width:100%; padding:8px; border-radius:6px; border:1px solid #ccc; background:white;">
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>
      </div>
      <div style="display:flex; gap:10px; justify-content:flex-end;">
        <button class="btn btn-outline" id="cancelLibModalBtn" style="padding:8px 16px; border-radius:6px; cursor:pointer;">Cancel</button>
        <button class="btn btn-primary" id="saveLibraryBookBtn" style="padding:8px 20px; border-radius:6px; background:#0a369d; color:white; border:none; cursor:pointer; font-weight:600;">Save Book</button>
      </div>
    </div>
  </div>`;
}

// 3. DHAGAYSTHA CLICK-KA CAALAMIGA AH (EVENT DELEGATION - NO DASHBOARD REDIRECTION)
document.addEventListener('click', function(event) {
  // Aynu helno unugga weyn ee boggaga lagu dhex rido ee mashiinkaaga
  const mainContent = document.getElementById('main-content') || document.getElementById('app') || document.querySelector('.main-content') || document.getElementById('pageContent');
  const modal = document.getElementById('customLibraryModal');

  // A) FURI MODAL-KA Marka la gujiyo "+ Add New Book"
  if (event.target && event.target.id === 'openLibraryModalBtn') {
    if (modal) modal.style.display = 'flex';
  }
  
  // B) XIDH MODAL-KA (Badhanka X ama Cancel)
  if (event.target && (event.target.id === 'closeLibraryModalBtn' || event.target.id === 'cancelLibModalBtn')) {
    if (modal) modal.style.display = 'none';
  }

  // C) KAYDINTA BUUGGA CUSUB (SAVE BOOK LOGIC)
  if (event.target && event.target.id === 'saveLibraryBookBtn') {
    // !!! KHADKAN AYAA XALLIYEY DHIBKII DASHBOARD-KA (Wuxuu diidayaa Page Reload) !!!
    event.preventDefault(); 
    
    const title = document.getElementById('libBookTitle').value.trim();
    const author = document.getElementById('libBookAuthor').value.trim();
    const category = document.getElementById('libBookCategory').value;
    const qty = document.getElementById('libBookQty').value.trim();
    const status = document.getElementById('libBookStatus').value;
    
    if (!title || !author || !qty) {
      alert("Please fill in Book Title, Author, and Quantity!");
      return;
    }
    
    // Ku dar xogta cusub safka u horreeya ee Array-ga
    window.libraryBooksList.unshift([title, author, category, qty, status]);
    
    // Ku seef garee LocalStorage
    localStorage.setItem('schoolLibraryRecords', JSON.stringify(window.libraryBooksList));
    
    // TOOS U RE-RENDER GARRE (Khadkani wuxuu ku haysanayaa boga Library-ga asagoo cusboonaysiinaya)
    if (mainContent) {
      mainContent.innerHTML = renderLibrary();
    }
    
    // Xidh Modal-ka si toos ah
    if (modal) modal.style.display = 'none';
    
    alert(`Book Added Successfully!\n"${title}" has been saved.`);
  }

  // D) TIRTIRISTA BUUGGA (DELETE BOOK LOGIC)
  const deleteBookBtn = event.target.closest('.lib-delete-book-btn');
  if (deleteBookBtn) {
    event.preventDefault(); // Jooji wixii reload ah
    const indexToRemove = parseInt(deleteBookBtn.getAttribute('data-index'), 10);
    
    if (confirm("Are you sure you want to delete this book?")) {
      window.libraryBooksList.splice(indexToRemove, 1);
      localStorage.setItem('schoolLibraryRecords', JSON.stringify(window.libraryBooksList));
      
      if (mainContent) {
        mainContent.innerHTML = renderLibrary();
      }
    }
  }
}); // Kani waa xidhitaanka ugu dambeeya ee guud ee document.addEventListener('click')


// ---- TRANSPORT ----
function renderTransport() {
  return `
  <div class="page-header">
    <div><div class="page-title">Bus Transportation</div><div class="page-subtitle">Track and manage school buses</div></div>
    <button class="btn btn-primary"><i class="fas fa-plus"></i> Add Bus</button>
  </div>
  <div class="stats-grid">
    ${statCard('blue','fa-bus','12','Total Buses')}
    ${statCard('green','fa-user','12','Drivers')}
    ${statCard('orange','fa-route','8','Routes')}
    ${statCard('purple','fa-users','320','Students on Bus')}
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-bus"></i> Bus List</div>
      ${[
        ['Bus 01','Ahmed Driver','Route A','32 Students','Active'],
        ['Bus 02','Omar Driver','Route B','28 Students','Active'],
        ['Bus 03','Hassan Driver','Route C','25 Students','Maintenance'],
      ].map(([b,d,r,s,st]) => `
        <div class="school-item">
          <div>
            <div class="school-name"><i class="fas fa-bus" style="color:var(--primary)"></i> ${b}</div>
            <div class="school-loc">${d} · ${r} · ${s}</div>
          </div>
          <span class="pill ${st==='Active'?'pill-green':'pill-orange'}">${st}</span>
        </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-map-marked-alt"></i> Live Tracking</div>
      <div class="map-box" style="height:180px"><i class="fas fa-map-marked-alt" style="font-size:3rem"></i><span>Live Map Tracking</span><span style="font-size:0.72rem;color:var(--text-muted)">GPS enabled — all buses online</span></div>
    </div>
  </div>`;
}

// ---- PARENT PORTAL ----
function renderParentPortal() {
  return `
  <div class="page-header">
    <div><div class="page-title">Parent Portal</div><div class="page-subtitle">Guardian section and communication</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-users"></i> My Children</div>
      <div class="bus-item"><span class="bus-label">Children</span><span class="bus-val">2</span></div>
      <div class="bus-item"><span class="bus-label">Attendance</span><span class="bus-val" style="color:var(--success)">88%</span></div>
      <div class="bus-item"><span class="bus-label">Payments</span><span class="bus-val">$1,250</span></div>
      <div class="bus-item"><span class="bus-label">Exams</span><span class="bus-val"><a href="#" style="color:var(--primary)">View</a></span></div>
      <div class="bus-item"><span class="bus-label">Homework</span><span class="bus-val"><a href="#" style="color:var(--primary)">View</a></span></div>
      <div class="bus-item"><span class="bus-label">Messages</span><span class="bus-val">5</span></div>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-bell"></i> Notifications for Parents</div>
      ${[
        ['blue','fa-money-bill','Fee payment due on 15 Dec','2 hours ago'],
        ['orange','fa-file-alt','Mid-term exam result available','1 day ago'],
        ['green','fa-clipboard-check','Your child attended all classes today','Today'],
      ].map(([c,i,t,time]) => `
        <div class="notif-item">
          <div class="notif-icon" style="background:var(--primary-light)"><i class="fas ${i}" style="color:var(--primary)"></i></div>
          <div class="notif-text">${t}</div>
          <div class="notif-time">${time}</div>
        </div>`).join('')}
    </div>
  </div>`;
}

// ---- SMS ----
function renderSMS() {
  return `
  <div class="page-header">
    <div><div class="page-title">SMS Notifications</div><div class="page-subtitle">Send SMS to parents and students</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-sms"></i> Send SMS</div>
      <div class="form-group"><label class="form-label">Recipient</label>
        <select class="form-control"><option>All Parents</option><option>All Students</option><option>Specific Class</option><option>Individual</option></select>
      </div>
      <div class="form-group"><label class="form-label">Message Type</label>
        <select class="form-control"><option>Fee Reminder</option><option>Exam Result</option><option>Attendance Alert</option><option>Homework Uploaded</option><option>Custom</option></select>
      </div>
      <div class="form-group"><label class="form-label">Message</label>
        <textarea class="form-control" rows="4" placeholder="Type your message here..."></textarea>
      </div>
      <button class="btn btn-primary"><i class="fas fa-paper-plane"></i> Send SMS</button>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-history"></i> SMS Templates</div>
      ${[
        ['fee','fa-money-bill','Fee reminder: Your payment of $500 is due.'],
        ['exam','fa-file-alt','Exam results are now available. Login to view.'],
        ['attendance','fa-clipboard','Attendance alert: Your child was absent today.'],
        ['homework','fa-pencil-alt','New homework uploaded for Grade 6.'],
      ].map(([_,i,t]) => `
        <div class="notif-item">
          <div class="notif-icon" style="background:var(--primary-light)"><i class="fas ${i}" style="color:var(--primary)"></i></div>
          <div class="notif-text" style="font-size:0.78rem">${t}</div>
          <button class="btn btn-sm btn-outline">Use</button>
        </div>`).join('')}
    </div>
  </div>`;
}

// ---- WHATSAPP ----
function renderWhatsApp() {
  return `
  <div class="page-header">
    <div><div class="page-title">WhatsApp Notifications</div><div class="page-subtitle">Send WhatsApp messages to parents</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fab fa-whatsapp" style="color:#25d366"></i> Send WhatsApp Message</div>
      <div class="form-group"><label class="form-label">Phone Number</label><input class="form-control" placeholder="+252 61 xxxxxxx" /></div>
      <div class="form-group"><label class="form-label">Message</label><textarea class="form-control" rows="5" placeholder="Type WhatsApp message..."></textarea></div>
      <button class="btn btn-success"><i class="fab fa-whatsapp"></i> Send via WhatsApp</button>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-list"></i> Notification Types</div>
      ${[
        ['Fee reminder','fa-money-bill','green'],
        ['Exam result','fa-file-alt','blue'],
        ['Attendance alert','fa-clipboard-check','orange'],
        ['Homework uploaded','fa-pencil-alt','purple'],
      ].map(([l,i,c]) => `
        <div class="bus-item">
          <div style="display:flex;align-items:center;gap:10px">
            <div class="notif-icon" style="background:var(--primary-light);width:32px;height:32px"><i class="fas ${i}" style="color:var(--primary)"></i></div>
            <span>${l}</span>
          </div>
          <label class="toggle-switch"><input type="checkbox" checked><span class="toggle-slider"></span></label>
        </div>`).join('')}
    </div>
  </div>`;
}

// ---- QR SCANNER ----
function renderQRScanner() {
  return `
  <div class="page-header">
    <div><div class="page-title">QR Scanner</div><div class="page-subtitle">Scan student QR codes for quick access</div></div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-title"><i class="fas fa-qrcode"></i> QR Code Scanner</div>
      <div class="face-box" onclick="alert('Camera required for QR scanning')">
        <i class="fas fa-qrcode" style="font-size:4rem"></i>
        <span>Click to Open Scanner</span>
        <span style="font-size:0.72rem;color:var(--text-muted)">Point camera at student QR card</span>
      </div>
      <div style="margin-top:14px;display:flex;gap:10px">
        <button class="btn btn-primary"><i class="fas fa-camera"></i> Open Camera</button>
        <button class="btn btn-outline"><i class="fas fa-keyboard"></i> Manual Entry</button>
      </div>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-history"></i> Recent Scans</div>
      ${[
        ['Ahmed Ali','STU-001','Grade 6-A','08:15 AM'],
        ['Fatuma Omar','STU-002','Grade 7-B','08:18 AM'],
        ['Maryan Abdi','STU-004','Grade 8-C','08:25 AM'],
      ].map(([n,id,cls,t]) => `
        <div class="activity-item">
          <div class="avatar-placeholder" style="width:36px;height:36px;font-size:0.9rem">${n[0]}</div>
          <div style="flex:1">
            <div style="font-weight:700;font-size:0.85rem">${n}</div>
            <div style="font-size:0.72rem;color:var(--text-muted)">${id} · ${cls}</div>
          </div>
          <span class="pill pill-green">${t}</span>
        </div>`).join('')}
    </div>
  </div>`;
}

// ---- REPORTS ----
function renderReports() {
  return `
  <div class="page-header">
    <div><div class="page-title">Reports & Analytics</div><div class="page-subtitle">Detailed school performance reports</div></div>
    <button class="btn btn-primary"><i class="fas fa-download"></i> Export Report</button>
  </div>
  <div class="grid-2" style="margin-bottom:20px">
    <div class="card">
      <div class="card-title"><i class="fas fa-chart-bar"></i> Student Reports</div>
      <div class="chart-box">
        ${['Jan','Feb','Mar','Apr','May','Jun'].map((m,i) => {
          const h = [55,68,72,65,80,88][i];
          return `<div class="bar-wrap"><div class="bar" data-h="${h}" style="height:0"></div><div class="bar-label">${m}</div></div>`;
        }).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-title"><i class="fas fa-chart-line"></i> Attendance Reports</div>
      <div class="chart-box">
        ${['Jan','Feb','Mar','Apr','May','Jun'].map((m,i) => {
          const h = [70,75,68,82,85,92][i];
          return `<div class="bar-wrap"><div class="bar" data-h="${h}" style="height:0;background:var(--success)"></div><div class="bar-label">${m}</div></div>`;
        }).join('')}
      </div>
    </div>
  </div>
  <div class="grid-3">
    ${[['fa-user-graduate','Student Reports'],['fa-clipboard-check','Attendance Reports'],['fa-money-bill','Finance Reports'],['fa-file-alt','Exam Analytics'],['fa-chart-pie','Class Analytics'],['fa-chart-bar','Teacher Reports']].map(([i,t]) => `
      <div class="card" style="text-align:center;cursor:pointer;transition:all 0.2s" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform=''">
        <i class="fas ${i}" style="font-size:2rem;color:var(--primary);margin-bottom:10px;display:block"></i>
        <div style="font-weight:700;font-size:0.88rem">${t}</div>
        <button class="btn btn-sm btn-outline" style="margin-top:10px">Generate</button>
      </div>`).join('')}
  </div>`;
}

// ---- MOBILE APP ----
function renderMobileApp() {
  // 1. HALKAN KU BEDEL LINKS-KA RUNTA AH EE APPS-KA DUGSIGA
  const googlePlayUrl = "https://google.com";
  const appStoreUrl = "https://apple.com";

  // 2. HALKAN KA BEDEL MIDABADA HADDII AAD REBTO
  const primaryColor = "#2563eb"; // Midabka buluugga ah ee ugu muhiimsan
  const textColor = "#1e293b";    // Midabka qoraalka madowga ah
  const mutedColor = "#64748b";   // Midabka qoraalka khafiifka ah
  const bgLight = "#f8fafc";      // Midabka asalka dambe (Background)

  return `
  <!-- Ciwaanka Bogga -->
  <div class="page-header" style="margin-bottom: 24px;">
    <div>
      <div class="page-title" style="font-size: 1.5rem; font-weight: 700; color: ${textColor};">Mobile App</div>
      <div class="page-subtitle" style="font-size: 0.875rem; color: ${mutedColor};">Hamdan School mobile application</div>
    </div>
  </div>

  <!-- Naqshadda Labada Tiir ah (Grid) -->
  <div class="grid-2" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;">
    
    <!-- Kaarka Koowaad: Soo deji App-ka -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
      <div class="card-title" style="font-size: 1.1rem; font-weight: 600; margin-bottom: 12px; color: ${textColor}; display: flex; align-items: center; gap: 8px;">
        <i class="fas fa-mobile-alt" style="color: ${primaryColor};"></i> Download Mobile App
      </div>
      <p style="font-size:0.85rem; color: ${mutedColor}; margin-bottom:20px; line-height: 1.5;">
        Access the full school management system from your phone. Available on Android and iOS.
      </p>
      
      <!-- Badhamada Platform-yada oo leh Links -->
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <a href="${googlePlayUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none;">
          <button class="btn btn-primary" style="background: ${primaryColor}; color: #ffffff; border: none; padding: 10px 16px; border-radius: 6px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px;">
            <i class="fab fa-google-play"></i> Google Play
          </button>
        </a>
        <a href="${appStoreUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none;">
          <button class="btn btn-outline" style="background: transparent; color: ${primaryColor}; border: 1px solid ${primaryColor}; padding: 10px 16px; border-radius: 6px; font-weight: 500; cursor: pointer; display: flex; align-items: center; gap: 8px;">
            <i class="fab fa-apple"></i> App Store
          </button>
        </a>
      </div>
      
      <!-- Faahfaahinta App-ka -->
      <div style="margin-top:24px; padding-top:20px; border-top:1px solid #e2e8f0;">
        <div class="bus-item" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.85rem;">
          <span class="bus-label" style="color: ${mutedColor};">App Version</span>
          <span class="bus-val" style="font-weight: 600; color: ${textColor};">v2.5.1</span>
        </div>
        <div class="bus-item" style="display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 0.85rem;">
          <span class="bus-label" style="color: ${mutedColor};">Last Updated</span>
          <span class="bus-val" style="font-weight: 600; color: ${textColor};">12/05/2025</span>
        </div>
        <div class="bus-item" style="display: flex; justify-content: space-between; font-size: 0.85rem;">
          <span class="bus-label" style="color: ${mutedColor};">Platform</span>
          <span class="bus-val" style="font-weight: 600; color: ${textColor};">Android & iOS</span>
        </div>
      </div>
    </div>

    <!-- Kaarka Labaad: Desktop Version -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="card-title" style="font-size: 1.1rem; font-weight: 600; margin-bottom: 12px; color: ${textColor}; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-desktop" style="color: ${primaryColor};"></i> Laptop / Desktop Version
        </div>
        <p style="font-size:0.85rem; color: ${mutedColor}; margin-bottom:16px;">
          Responsive design — works on all screen sizes.
        </p>
      </div>
      
      <!-- Sanduuqa Muqaalka Responsive-ka -->
      <div style="background: ${bgLight}; border-radius:8px; padding:30px; text-align:center; border: 1px dashed #e2e8f0;">
        <i class="fas fa-laptop" style="font-size:3rem; color: ${primaryColor}; margin-bottom:10px; display:block"></i>
        <div style="font-weight:700; color: ${textColor};">Responsive Design</div>
        <div style="font-size:0.75rem; color: ${mutedColor}; margin-top:4px">Desktop · Tablet · Mobile</div>
      </div>
    </div>

  </div>`;
}

// ---- BACKUP ----
function renderBackup() {
  const primaryColor = "#2563eb"; // Midabka buluugga ah
  const textColor = "#1e293b";    // Midabka qoraalka madowga ah
  const mutedColor = "#64748b";   // Midabka qoraalka khafiifka ah
  const successColor = "#22c55e"; // Midabka cagaaran ee guusha

  return `
  <!-- Ciwaanka Bogga -->
  <div class="page-header" style="margin-bottom: 24px; text-align: left;">
    <div>
      <div class="page-title" style="font-size: 1.5rem; font-weight: 700; color: ${textColor}; margin: 0;">Backup & Restore</div>
      <div class="page-subtitle" style="font-size: 0.875rem; color: ${mutedColor}; margin-top: 4px;">Manage data backup and recovery</div>
    </div>
  </div>

  <!-- Naqshadda Labada Tiir ah (Grid) -->
  <div class="grid-2" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; align-items: stretch;">
    
    <!-- Kaarka Koowaad: Backup Status -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="card-title" style="font-size: 1.1rem; font-weight: 600; margin-bottom: 24px; color: ${textColor}; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-database" style="color: ${primaryColor};"></i> Backup Status
        </div>
        
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <!-- Last Backup -->
          <div class="bus-item" style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; padding-bottom: 12px; border-bottom: 1px solid #f1f5f9;">
            <span class="bus-label" style="color: ${mutedColor};">Last Backup</span>
            <span class="bus-val" style="font-weight: 600; color: ${textColor};">12/05/2025 02:00 AM</span>
          </div>
          
          <!-- Status -->
          <div class="bus-item" style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; padding-bottom: 12px; border-bottom: 1px solid #f1f5f9;">
            <span class="bus-label" style="color: ${mutedColor};">Status</span>
            <span class="backup-status backup-success" style="color: ${successColor}; background: #f0fdf4; padding: 4px 10px; border-radius: 6px; font-weight: 600; font-size: 0.8rem; display: flex; align-items: center; gap: 6px; border: 1px solid #bbf7d0;">
              <i class="fas fa-check-circle"></i> Success
            </span>
          </div>
          
          <!-- Auto Backup (Toggle) -->
          <div class="bus-item" style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem;">
            <span class="bus-label" style="color: ${mutedColor};">Auto Backup</span>
            <label class="toggle-switch" style="position: relative; display: inline-block; width: 44px; height: 24px;">
              <input type="checkbox" checked style="opacity: 0; width: 0; height: 0;">
              <span class="toggle-slider" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: ${successColor}; border-radius: 24px; transition: .4s;"></span>
              <span style="position: absolute; content: ''; height: 18px; width: 18px; left: 22px; bottom: 3px; background-color: white; border-radius: 50%; transition: .4s;"></span>
            </label>
          </div>
        </div>
      </div>
      
      <!-- Badhamada Hoose -->
      <div style="margin-top: 32px; display: flex; gap: 12px;">
        <button class="btn btn-primary" style="background: ${primaryColor}; color: #ffffff; border: none; padding: 10px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-database"></i> Backup Now
        </button>
        <button class="btn btn-outline" style="background: transparent; color: ${primaryColor}; border: 1px solid ${primaryColor}; padding: 10px 16px; border-radius: 6px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-undo"></i> Restore Data
        </button>
      </div>
    </div>
    
    <!-- Kaarka Labaad: Multi School Support -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <div class="card-title" style="font-size: 1.1rem; font-weight: 600; margin-bottom: 20px; color: ${textColor}; display: flex; align-items: center; gap: 8px;">
          <i class="fas fa-school" style="color: ${primaryColor};"></i> Multi School Support
        </div>
        
        <!-- Liiska Dugsiyada -->
        <div style="display: flex; flex-direction: column; gap: 14px;">
          ${[
            ['Hamdan School','Mogadishu','Active'],
            ['Hamdan Branch','Hargeisa','Active'],
            ['Hamdan Academy','Kismayo','Active'],
          ].map(([n,l,s]) => `
            <div class="school-item" style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
              <div>
                <div class="school-name" style="font-weight: 600; color: ${textColor}; font-size: 0.9rem; display: flex; align-items: center; gap: 6px;">
                  <i class="fas fa-school" style="color: ${primaryColor}; font-size: 0.85rem;"></i> ${n}
                </div>
                <div class="school-loc" style="font-size: 0.75rem; color: ${mutedColor}; margin-top: 2px; padding-left: 20px;">${l}</div>
              </div>
              <span class="pill pill-green" style="color: ${successColor}; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600;">${s}</span>
            </div>`).join('')}
        </div>
      </div>
      
      <!-- Badhanka Add New School -->
      <button class="btn btn-outline" style="width: 100%; margin-top: 20px; background: transparent; color: ${textColor}; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 0.9rem;">
        <i class="fas fa-plus" style="color: ${primaryColor};"></i> Add New School
      </button>
    </div>

  </div>`;
}

// ---- SECURITY ----
function renderSecurity() {
  const primaryColor = "#2563eb"; 
  const textColor = "#1e293b";    
  const mutedColor = "#64748b";   
  const successColor = "#22c55e"; 

  // 1. Shaqada dhabta ah ee JavaScript (Ficilka Toggle-ka)
  setTimeout(() => {
    const checkboxes = document.querySelectorAll('.security-toggle-input');
    checkboxes.forEach(checkbox => {
      checkbox.addEventListener('change', function() {
        const slider = this.nextElementSibling;
        const knob = slider.nextElementSibling;
        const statusText = this.closest('.security-item').querySelector('.toggle-status-text');
        
        if (this.checked) {
          slider.style.backgroundColor = successColor;
          knob.style.left = '22px';
          if (statusText) statusText.textContent = "Enabled";
        } else {
          slider.style.backgroundColor = '#cbd5e1'; // Midabka cawlka marka uu damo
          knob.style.left = '3px';
          if (statusText) statusText.textContent = "Disabled";
        }
      });
    });
  }, 100);

  return `
  <!-- Ciwaanka Bogga -->
  <div class="page-header" style="margin-bottom: 24px; text-align: left;">
    <div>
      <div class="page-title" style="font-size: 1.5rem; font-weight: 700; color: ${textColor}; margin: 0;">Security Features</div>
      <div class="page-subtitle" style="font-size: 0.875rem; color: ${mutedColor}; margin-top: 4px;">System access and security settings</div>
    </div>
  </div>

  <!-- Naqshadda Labada Tiir ah (Grid) -->
  <div class="grid-2" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; align-items: stretch;">
    
    <!-- Kaarka Koowaad: Access Control (Ficil toos ah leh) -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 20px;">
      <div class="card-title" style="font-size: 1.1rem; font-weight: 600; color: ${textColor}; display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
        <i class="fas fa-shield-alt" style="color: ${primaryColor};"></i> Access Control
      </div>
      
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${[
          ['fa-user-shield','Admin Login','Full system access'],
          ['fa-chalkboard-teacher','Teacher Login','Academic modules only'],
          ['fa-users','Parent Login','View-only portal'],
          ['fa-user-graduate','Student Login','Student portal access'],
        ].map(([i,t,d]) => `
          <div class="security-item" style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 14px;">
              <div class="security-icon" style="width: 40px; height: 40px; background: #eff6ff; color: ${primaryColor}; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0;">
                <i class="fas ${i}"></i>
              </div>
              <div class="security-info">
                <div class="security-title" style="font-weight: 600; color: ${textColor}; font-size: 0.9rem;">${t}</div>
                <div class="security-desc" style="font-size: 0.75rem; color: ${mutedColor}; margin-top: 2px;">
                  ${d} · <span class="toggle-status-text" style="font-weight: 600; color: ${primaryColor};">Enabled</span>
                </div>
              </div>
            </div>
            
            <!-- Badhanka Shidmaaya oo wata koodhka ficilka dhabta ah -->
            <label class="toggle-switch" style="position: relative; display: inline-block; width: 44px; height: 24px; flex-shrink: 0; cursor: pointer;">
              <input type="checkbox" checked class="security-toggle-input" style="opacity: 0; width: 0; height: 0;">
              <span class="toggle-slider" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background-color: ${successColor}; border-radius: 24px; transition: .3s;"></span>
              <span class="toggle-knob" style="position: absolute; height: 18px; width: 18px; left: 22px; bottom: 3px; background-color: white; border-radius: 50%; transition: .3s; box-shadow: 0 1px 3px rgba(0,0,0,0.2);"></span>
            </label>
          </div>`).join('')}
      </div>
    </div>
    
    <!-- Kaarka Labaad: Security Settings -->
    <div class="card" style="background: #ffffff; padding: 24px; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; display: flex; flex-direction: column; gap: 20px;">
      <div class="card-title" style="font-size: 1.1rem; font-weight: 600; color: ${textColor}; display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
        <i class="fas fa-lock" style="color: ${primaryColor};"></i> Security Settings
      </div>
      
      <div style="display: flex; flex-direction: column; gap: 16px;">
        ${[
          ['fa-database','Secure Database','Encrypted data storage'],
          ['fa-lock','SSL Security','HTTPS secured connections'],
          ['fa-key','2FA Authentication','Two-factor login enabled'],
          ['fa-eye-slash','Audit Logs','Track all user actions'],
        ].map(([i,t,d]) => `
          <div class="security-item" style="display: flex; align-items: center; justify-content: space-between; gap: 12px;">
            <div style="display: flex; align-items: center; gap: 14px;">
              <div class="security-icon" style="width: 40px; height: 40px; background: #eff6ff; color: ${primaryColor}; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; flex-shrink: 0;">
                <i class="fas ${i}"></i>
              </div>
              <div class="security-info">
                <div class="security-title" style="font-weight: 600; color: ${textColor}; font-size: 0.9rem;">${t}</div>
                <div class="security-desc" style="font-size: 0.75rem; color: ${mutedColor}; margin-top: 2px;">${d}</div>
              </div>
            </div>
            <span class="pill pill-green" style="color: ${successColor}; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 10px; border-radius: 6px; font-size: 0.8rem; font-weight: 600; display: flex; align-items: center; gap: 4px; flex-shrink: 0;">
              <i class="fas fa-check" style="font-size: 0.75rem;"></i> On
            </span>
          </div>`).join('')}
      </div>
    </div>

  </div>`;
}

// ---- USERS ----
// ---- QAYBTA USERS SECTION (HTML & JAVASCRIPT OO SIXID AH) ----
// ======================================================
// USERS DATA
// ======================================================

let systemUsers = [
  {
    name: 'Admin User',
    email: 'admin@hamdan.so',
    role: 'Super Admin',
    status: 'Active'
  },
  {
    name: 'Mr. Ali Hassan',
    email: 'ali@hamdan.so',
    role: 'Teacher',
    status: 'Active'
  }
];


// ======================================================
// RENDER USERS PAGE
// ======================================================

function renderUsers() {

  setTimeout(() => {
    displayUsersTable();
  }, 100);

  return `
  
  <div class="page-header">
    <div>
      <div class="page-title">Users</div>
      <div class="page-subtitle">Manage system users and roles</div>
    </div>

    <button class="btn btn-primary" onclick="showAddUserModal()">
      <i class="fas fa-plus"></i> Add User
    </button>
  </div>

  <div class="card">
    
    <div class="card-title">
      <i class="fas fa-users-cog"></i> User List
    </div>

    <div class="table-wrap">

      <table class="custom-table" style="width:100%; border-collapse:collapse;">

        <thead>
          <tr style="background:#f8fafc;">
            <th style="padding:12px;">Name</th>
            <th style="padding:12px;">Email</th>
            <th style="padding:12px;">Role</th>
            <th style="padding:12px;">Status</th>
            <th style="padding:12px;">Actions</th>
          </tr>
        </thead>

        <tbody id="users-table-body"></tbody>

      </table>

    </div>

  </div>


  <!-- MODAL -->

  <div id="addUserModal"
  style="
  display:none;
  position:fixed;
  top:0;
  left:0;
  width:100%;
  height:100%;
  background:rgba(0,0,0,0.5);
  z-index:9999;
  justify-content:center;
  align-items:center;
  ">

    <div
    style="
    width:420px;
    background:white;
    border-radius:12px;
    padding:20px;
    ">

      <h3 style="margin-bottom:20px;">
        Add New User
      </h3>

      <div style="margin-bottom:15px;">
        <label>Full Name</label>

        <input
        type="text"
        id="new-user-name"
        placeholder="Enter full name"
        style="
        width:100%;
        padding:10px;
        border:1px solid #ccc;
        border-radius:8px;
        margin-top:5px;
        ">
      </div>


      <div style="margin-bottom:15px;">
        <label>Email</label>

        <input
        type="email"
        id="new-user-email"
        placeholder="Enter email"
        style="
        width:100%;
        padding:10px;
        border:1px solid #ccc;
        border-radius:8px;
        margin-top:5px;
        ">
      </div>


      <div style="margin-bottom:20px;">
        <label>Role</label>

        <select
        id="new-user-role"
        style="
        width:100%;
        padding:10px;
        border:1px solid #ccc;
        border-radius:8px;
        margin-top:5px;
        ">

          <option>Super Admin</option>
          <option>Admin</option>
          <option>Teacher</option>
          <option>Parent</option>

        </select>
      </div>


      <div style="display:flex; gap:10px; justify-content:flex-end;">

        <button
        onclick="closeUserModal()"
        style="
        padding:10px 20px;
        border:none;
        border-radius:8px;
        cursor:pointer;
        ">
          Cancel
        </button>

        <button
        onclick="saveNewUser()"
        style="
        padding:10px 20px;
        border:none;
        border-radius:8px;
        background:#1a56db;
        color:white;
        cursor:pointer;
        ">
          Save User
        </button>

      </div>

    </div>

  </div>

  `;
}


// ======================================================
// SHOW MODAL
// ======================================================

function showAddUserModal() {

  document.getElementById('addUserModal').style.display = 'flex';

}


// ======================================================
// CLOSE MODAL
// ======================================================

function closeUserModal() {

  document.getElementById('addUserModal').style.display = 'none';

}


// ======================================================
// SAVE USER
// ======================================================

function saveNewUser() {

  const name = document.getElementById('new-user-name').value.trim();

  const email = document.getElementById('new-user-email').value.trim();

  const role = document.getElementById('new-user-role').value;


  // VALIDATION

  if(name === '' || email === '') {

    alert('Please fill all fields');

    return;
  }


  // ADD USER

  systemUsers.push({

    name: name,
    email: email,
    role: role,
    status: 'Active'

  });


  // REFRESH TABLE

  displayUsersTable();


  // CLEAR INPUTS

  document.getElementById('new-user-name').value = '';

  document.getElementById('new-user-email').value = '';


  // CLOSE MODAL

  closeUserModal();

}


// ======================================================
// DISPLAY USERS TABLE
// ======================================================

function displayUsersTable() {

  const tbody = document.getElementById('users-table-body');

  if(!tbody) return;


  let html = '';


  systemUsers.forEach((user, index) => {

    html += `

    <tr style="border-bottom:1px solid #eee;">

      <td style="padding:12px;">
        ${user.name}
      </td>

      <td style="padding:12px;">
        ${user.email}
      </td>

      <td style="padding:12px;">
        ${user.role}
      </td>

      <td style="padding:12px;">
        ${user.status}
      </td>

      <td style="padding:12px;">

        <button
        onclick="deleteSystemUser(${index})"
        style="
        background:red;
        color:white;
        border:none;
        padding:6px 10px;
        border-radius:5px;
        cursor:pointer;
        ">
          Delete
        </button>

      </td>

    </tr>

    `;

  });


  tbody.innerHTML = html;

}


// ======================================================
// DELETE USER
// ======================================================

function deleteSystemUser(index) {

  const confirmDelete = confirm(
    'Are you sure you want to delete this user?'
  );

  if(confirmDelete) {

    systemUsers.splice(index, 1);

    displayUsersTable();

  }

}

// ---- SETTINGS SECTION ----
function renderSettings() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Settings</div>
      <div class="page-subtitle">System configuration</div>
    </div>
    <!-- Waxaan halkaan ku darnay dhacdada 'onclick' si uu JS u kaydiyo xogta -->
    <button class="btn btn-primary" onclick="saveSystemSettings()"><i class="fas fa-save"></i> Save Settings</button>
  </div>
  
  <div class="grid-2">
    <!-- School Information Card -->
    <div class="card">
      <div class="card-title"><i class="fas fa-school"></i> School Information</div>
      <div class="form-group"><label class="form-label">School Name</label><input id="sett-school-name" class="form-control" value="Hamdan School" /></div>
      <div class="form-group"><label class="form-label">Phone</label><input id="sett-phone" class="form-control" value="+252 61 0000000" /></div>
      <div class="form-group"><label class="form-label">Email</label><input id="sett-email" class="form-control" value="info@hamdan.so" /></div>
      <div class="form-group"><label class="form-label">Address</label><input id="sett-address" class="form-control" value="Mogadishu, Somalia" /></div>
      <div class="form-group"><label class="form-label">Academic Year</label><input id="sett-academic-year" class="form-control" value="2024 - 2025" /></div>
    </div>
    
    <!-- System Preferences Card (Badhamada Toggle-ka ah) -->
    <div class="card">
      <div class="card-title"><i class="fas fa-cog"></i> System Preferences</div>
      
      <div class="security-item">
        <div class="security-info"><div class="security-title">Dark Mode</div><div class="security-desc">Enable dark theme</div></div>
        <label class="toggle-switch"><input type="checkbox" id="toggle-dark-mode" checked><span class="toggle-slider"></span></label>
      </div>

      <div class="security-item">
        <div class="security-info"><div class="security-title">Email Notifications</div><div class="security-desc">Send email alerts</div></div>
        <label class="toggle-switch"><input type="checkbox" id="toggle-email" checked><span class="toggle-slider"></span></label>
      </div>

      <div class="security-item">
        <div class="security-info"><div class="security-title">SMS Alerts</div><div class="security-desc">Auto SMS notifications</div></div>
        <label class="toggle-switch"><input type="checkbox" id="toggle-sms" checked><span class="toggle-slider"></span></label>
      </div>

      <div class="security-item">
        <div class="security-info"><div class="security-title">Auto Backup</div><div class="security-desc">Daily automatic backup</div></div>
        <label class="toggle-switch"><input type="checkbox" id="toggle-backup"><span class="toggle-slider"></span></label>
      </div>

      <div class="security-item">
        <div class="security-info"><div class="security-title">WhatsApp Notifications</div><div class="security-desc">Parent WhatsApp alerts</div></div>
        <label class="toggle-switch"><input type="checkbox" id="toggle-whatsapp"><span class="toggle-slider"></span></label>
      </div>
    </div>
  </div>`;
}
// Function-ka kaydinaya dhammaan Settings-ka marka badanka la riixo
function saveSystemSettings() {
    const darkModeToggle = document.getElementById('toggle-dark-mode');
    const darkModeStatus = darkModeToggle.checked;
    const emailStatus = document.getElementById('toggle-email').checked;
    const smsStatus = document.getElementById('toggle-sms').checked;
    const backupStatus = document.getElementById('toggle-backup').checked;
    const whatsappStatus = document.getElementById('toggle-whatsapp').checked;
 
    if (darkModeStatus === true) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
    }
    alert("System Preferences waa la kaydiyey oo waa la dhaqangeliyey!");
}
 
// Function-ka kaydinaya Settings-ka una shaqaynaya Dark Mode
function saveSystemSettings() {
    // 1. Akhriso haddii badanka Dark Mode uu shidnaa iyo haddii kale
    const darkModeToggle = document.getElementById('toggle-dark-mode');
    const darkModeStatus = darkModeToggle.checked;
    
    const emailStatus = document.getElementById('toggle-email').checked;
    const smsStatus = document.getElementById('toggle-sms').checked;
    const backupStatus = document.getElementById('toggle-backup').checked;
    const whatsappStatus = document.getElementById('toggle-whatsapp').checked;

    // 2. Dhaqangelinta Dark Mode (Ficilka Midab beddelka)
    if (darkModeStatus === true) {
        // Haddii uu shidnaa, u yeel nidaamka sifaadka madowga ah
        document.documentElement.setAttribute('data-theme', 'dark');
        console.log("Dark Mode Active");
    } else {
        // Haddii la damiyey, ku celi qaabkii caadiga ahaa (Light Mode)
        document.documentElement.removeAttribute('data-theme');
        console.log("Light Mode Active");
    }

    // 3. Fariin yar oo xaqiijin ah oo shaashadda ku dhalanaysa
    alert("System Preferences waa la kaydiyey oo waa la dhaqangeliyey!");
}


// ---- CLASSES ----
let classesData = JSON.parse(localStorage.getItem('classesData')) || [];
let classNextId = JSON.parse(localStorage.getItem('classNextId')) || 1;

let classEditId = null;
let classViewingId = null;
let classDeleteId = null;

function saveClassesToStorage() {
  localStorage.setItem('classesData', JSON.stringify(classesData));
  localStorage.setItem('classNextId', JSON.stringify(classNextId));
}

function renderClasses() {
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Classes</div>
      <div class="page-subtitle">Manage school classes</div>
    </div>

    <button class="btn btn-primary" onclick="openClassAdd()">
      <i class="fas fa-plus"></i> Add Class
    </button>
  </div>

  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-icon blue"><i class="fas fa-school"></i></div>
      <div>
        <div class="stat-value" id="stat-classes">0</div>
        <div class="stat-label">Total Classes</div>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon green"><i class="fas fa-users"></i></div>
      <div>
        <div class="stat-value" id="stat-students">0</div>
        <div class="stat-label">Total Students</div>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon orange"><i class="fas fa-user-tie"></i></div>
      <div>
        <div class="stat-value" id="stat-teachers">0</div>
        <div class="stat-label">Teachers</div>
      </div>
    </div>

    <div class="stat-card">
      <div class="stat-icon purple"><i class="fas fa-graduation-cap"></i></div>
      <div>
        <div class="stat-value" id="stat-grades">0</div>
        <div class="stat-label">Grade Levels</div>
      </div>
    </div>
  </div>

  <div class="card">
    <div class="card-title">
      <i class="fas fa-list"></i> Class List
    </div>

    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Class</th>
            <th>Grade</th>
            <th>Teacher</th>
            <th>Students</th>
            <th>Room</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody id="class-tbody"></tbody>
      </table>
    </div>
  </div>

  <!-- ADD / EDIT MODAL -->
  <div id="classModal"
    style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:1000;align-items:center;justify-content:center">

    <div style="background:var(--card-bg);border-radius:var(--radius);padding:1.5rem;width:420px;max-width:95vw;border:1px solid var(--border)">

      <div style="font-size:1.1rem;font-weight:700;margin-bottom:1.25rem;color:var(--text)"
        id="classModalTitle">
        Add Class
      </div>

      <div class="form-group">
        <label class="form-label">Class Name</label>
        <input class="form-control" id="fc-class" placeholder="e.g. Class A">
      </div>

      <div class="form-group">
        <label class="form-label">Grade</label>
        <input class="form-control" id="fc-grade" placeholder="e.g. Grade 6">
      </div>

      <div class="form-group">
        <label class="form-label">Teacher</label>
        <input class="form-control" id="fc-teacher" placeholder="e.g. Mr. Ali">
      </div>

      <div class="form-group">
        <label class="form-label">Room Number</label>
        <input class="form-control" id="fc-room" placeholder="e.g. 101">
      </div>

      <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:1.25rem">
        <button class="btn btn-outline" onclick="closeClassModal()">Cancel</button>

        <button class="btn btn-primary" onclick="saveClassData()">
          <i class="fas fa-save"></i> Save
        </button>
      </div>

    </div>
  </div>

  <!-- STUDENTS MODAL -->
  <div id="classStudentsModal"
    style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:1000;align-items:center;justify-content:center">

    <div style="background:var(--card-bg);border-radius:var(--radius);padding:1.5rem;width:440px;max-width:95vw;max-height:85vh;overflow-y:auto;border:1px solid var(--border)">

      <div style="font-size:1.1rem;font-weight:700;margin-bottom:1rem;color:var(--text)"
        id="classStudentsTitle">
        Students
      </div>

      <div id="classStudentsList"></div>

      <div style="display:flex;gap:8px;margin-top:12px">
        <input class="form-control" id="newStudentInput"
          placeholder="Student name..." style="flex:1">

        <button class="btn btn-primary" onclick="addStudentToClass()">
          <i class="fas fa-plus"></i> Add
        </button>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:1rem">
        <button class="btn btn-outline" onclick="closeClassStudentsModal()">
          Close
        </button>
      </div>

    </div>
  </div>

  <!-- DELETE MODAL -->
  <div id="classConfirmModal"
    style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:1100;align-items:center;justify-content:center">

    <div style="background:var(--card-bg);border-radius:var(--radius);padding:1.5rem;width:300px;text-align:center;border:1px solid var(--border)">

      <div style="margin-bottom:1.25rem;color:var(--text)">
        Are you sure you want to delete this class?
      </div>

      <div style="display:flex;gap:8px;justify-content:center">
        <button class="btn btn-outline" onclick="closeClassConfirm()">
          Cancel
        </button>

        <button class="btn btn-danger" onclick="confirmClassDelete()">
          Delete
        </button>
      </div>

    </div>
  </div>
  `;
}

function refreshClasses() {

  const tbody = document.getElementById('class-tbody');

  if (!tbody) return;

  if (!classesData.length) {

    tbody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center;padding:20px;color:gray">
          No classes found
        </td>
      </tr>
    `;

  } else {

    tbody.innerHTML = classesData.map(c => `
      <tr>
        <td>${c.name}</td>
        <td>${c.grade}</td>
        <td>${c.teacher}</td>
        <td>${c.students.length}</td>
        <td>${c.room}</td>

        <td style="display:flex;gap:6px">

          <button class="btn btn-sm btn-primary"
            onclick="openClassStudentsModal(${c.id})">
            Students
          </button>

          <button class="btn btn-sm btn-warning"
            onclick="openClassEdit(${c.id})">
            Edit
          </button>

          <button class="btn btn-sm btn-danger"
            onclick="askClassDelete(${c.id})">
            Delete
          </button>

        </td>
      </tr>
    `).join('');
  }

  document.getElementById('stat-classes').textContent =
    classesData.length;

  document.getElementById('stat-students').textContent =
    classesData.reduce((a,b)=>a+b.students.length,0);

  document.getElementById('stat-teachers').textContent =
    new Set(classesData.map(c=>c.teacher)).size;

  document.getElementById('stat-grades').textContent =
    new Set(classesData.map(c=>c.grade)).size;

  saveClassesToStorage();
}

function openClassAdd() {

  classEditId = null;

  document.getElementById('classModalTitle').textContent =
    'Add Class';

  ['fc-class','fc-grade','fc-teacher','fc-room']
  .forEach(id => document.getElementById(id).value = '');

  document.getElementById('classModal').style.display = 'flex';
}

function openClassEdit(id) {

  const c = classesData.find(x => x.id === id);

  if (!c) return;

  classEditId = id;

  document.getElementById('classModalTitle').textContent =
    'Edit Class';

  document.getElementById('fc-class').value = c.name;
  document.getElementById('fc-grade').value = c.grade;
  document.getElementById('fc-teacher').value = c.teacher;
  document.getElementById('fc-room').value = c.room;

  document.getElementById('classModal').style.display = 'flex';
}

function closeClassModal() {
  document.getElementById('classModal').style.display = 'none';
}

function saveClassData() {

  const name =
    document.getElementById('fc-class').value.trim();

  const grade =
    document.getElementById('fc-grade').value.trim();

  const teacher =
    document.getElementById('fc-teacher').value.trim();

  const room =
    document.getElementById('fc-room').value.trim();

  if (!name || !grade || !teacher || !room) {
    alert('Please fill all fields');
    return;
  }

  if (classEditId) {

    const idx = classesData.findIndex(x => x.id === classEditId);

    classesData[idx].name = name;
    classesData[idx].grade = grade;
    classesData[idx].teacher = teacher;
    classesData[idx].room = room;

  } else {

    classesData.push({
      id: classNextId++,
      name,
      grade,
      teacher,
      room,
      students:[]
    });
  }

  closeClassModal();
  refreshClasses();
}

function openClassStudentsModal(id) {

  classViewingId = id;

  const c = classesData.find(x => x.id === id);

  if (!c) return;

  document.getElementById('classStudentsTitle').textContent =
    c.name + ' - ' + c.grade;

  renderClassStudentsList(c);

  document.getElementById('classStudentsModal').style.display =
    'flex';
}

function renderClassStudentsList(c) {

  const list = document.getElementById('classStudentsList');

  if (!c.students.length) {

    list.innerHTML = `
      <p style="text-align:center;color:gray;padding:15px">
        No students
      </p>
    `;

    return;
  }

  list.innerHTML = c.students.map((s,i)=>`
    <div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border)">

      <span style="flex:1">${s}</span>

      <button class="btn btn-sm btn-danger"
        onclick="removeClassStudent(${i})">
        Remove
      </button>

    </div>
  `).join('');
}

function addStudentToClass() {

  const name =
    document.getElementById('newStudentInput').value.trim();

  if (!name) return;

  const c = classesData.find(x => x.id === classViewingId);

  if (!c) return;

  c.students.push(name);

  document.getElementById('newStudentInput').value = '';

  renderClassStudentsList(c);

  refreshClasses();
}

function removeClassStudent(i) {

  const c = classesData.find(x => x.id === classViewingId);

  if (!c) return;

  c.students.splice(i,1);

  renderClassStudentsList(c);

  refreshClasses();
}

function closeClassStudentsModal() {
  document.getElementById('classStudentsModal').style.display =
    'none';
}

function askClassDelete(id) {

  classDeleteId = id;

  document.getElementById('classConfirmModal').style.display =
    'flex';
}

function closeClassConfirm() {

  document.getElementById('classConfirmModal').style.display =
    'none';
}

function confirmClassDelete() {

  classesData =
    classesData.filter(c => c.id !== classDeleteId);

  closeClassConfirm();

  refreshClasses();
}

document.addEventListener('keydown', function(e){

  if (
    e.key === 'Enter' &&
    document.getElementById('classStudentsModal').style.display === 'flex'
  ) {
    addStudentToClass();
  }

});

if (page === 'classes') {
  refreshClasses();
}        

// ---- SUBJECTS ----
function renderSubjects() {
  return `
  <div class="page-header">
    <div><div class="page-title">Subjects</div><div class="page-subtitle">Manage school subjects</div></div>
    <button class="btn btn-primary"><i class="fas fa-plus"></i> Add Subject</button>
  </div>
  <div class="card">
    <div class="card-title"><i class="fas fa-book-open"></i> Subject List</div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Subject</th><th>Code</th><th>Teacher</th><th>Classes</th><th>Actions</th></tr></thead>
        <tbody>
          ${[
            ['Mathematics','MATH-01','Mr. Ali','6'],
            ['English','ENG-01','Ms. Fatima','8'],
            ['Science','SCI-01','Mr. Hassan','6'],
            ['History','HIST-01','Mr. Omar','4'],
            ['Islamic Studies','ISL-01','Ustad Yusuf','10'],
          ].map(([s,c,t,cls]) => `<tr>
            <td><strong>${s}</strong></td>
            <td><span class="pill pill-blue">${c}</span></td>
            <td>${t}</td><td>${cls} classes</td>
            <td>
              <button class="btn btn-sm btn-primary btn-icon"><i class="fas fa-edit"></i></button>
              <button class="btn btn-sm btn-danger btn-icon"><i class="fas fa-trash"></i></button>
            </td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ====================================================
// ATTACH PAGE EVENTS — ALL BUTTONS WIRED HERE
// ====================================================
function attachPageEvents(page) {

  // ---- Payment method buttons ----
  document.querySelectorAll('.pay-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pay-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // ---- TEACHER DASHBOARD ----
  if (page === 'teacher-dashboard') {

    // Load saved data into display spans
    loadBusInfo();
    loadTeacherDashboard();

    // Save Dashboard button
    const saveDbBtn = document.getElementById('saveTeacherDashboardBtn');
    if (saveDbBtn) saveDbBtn.addEventListener('click', saveTeacherDashboard);

    // Save Bus Info button
    const saveBusBtn = document.getElementById('saveBusInfoBtn');
    if (saveBusBtn) saveBusBtn.addEventListener('click', saveBusInfo);

    // Schedule buttons
    const startBtn = document.getElementById('startClassBtn');
    if (startBtn) startBtn.addEventListener('click', () => alert('Class Started'));

    const attBtn = document.getElementById('markAttendanceBtn');
    if (attBtn) attBtn.addEventListener('click', () => alert('Attendance Marked'));

    const hwBtn = document.getElementById('uploadHomeworkBtn');
    if (hwBtn) hwBtn.addEventListener('click', () => alert('Homework Uploaded'));
  }

  // ---- TIMETABLE ----
  if (page === 'timetable') {

    // Save button
    const saveTTBtn = document.getElementById('saveTimetableBtn');
    if (saveTTBtn) saveTTBtn.addEventListener('click', addTimetableData);

    // Edit & Delete buttons (event delegation on tbody)
    document.querySelectorAll('.tt-edit-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        editTimetable(parseInt(this.dataset.index, 10));
      });
    });
    document.querySelectorAll('.tt-delete-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        deleteTimetable(parseInt(this.dataset.index, 10));
      });
    });

    // Drag-and-drop subjects
    document.querySelectorAll('.subject').forEach(cell => {
      cell.addEventListener('dragstart', function(e) {
        e.dataTransfer.setData('text/plain', this.innerText);
        this._src = this;
      });
      cell.addEventListener('dragover', e => e.preventDefault());
      cell.addEventListener('drop', function(e) {
        e.preventDefault();
        const dragged = e.dataTransfer.getData('text/plain');
        const temp = this.innerText;
        this.innerText = dragged;
        if (this._src) this._src.innerText = temp;
      });
    });
  }

  // ---- HOMEWORK ----
  if (page === 'homework') {

    const uploadBtn = document.getElementById('triggerUploadBtn');
    const fileInput = document.getElementById('hwFileInput');

    if (uploadBtn) {
      uploadBtn.addEventListener('click', function() {
        document.getElementById('hwFileInput').click();
      });
    }

    if (fileInput) {
      fileInput.addEventListener('change', function() {
        if (!this.files || !this.files[0]) return;
        const file = this.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
          const dataUrl = e.target.result;
          const sizeMB = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
          const ext = file.name.split('.').pop().toLowerCase();
          const type = ext === 'pdf' ? 'pdf' : 'doc';
          const today = new Date();
          const date = `${String(today.getDate()).padStart(2,'0')}/${String(today.getMonth()+1).padStart(2,'0')}/${today.getFullYear()}`;
          window.homeworkList.unshift([file.name, sizeMB, type, date, dataUrl]);
          refreshHomeworkListHTML();
          alert(`✅ Faylka '${file.name}' si guul leh ayaa loogu daray!`);
        };
        reader.readAsDataURL(file);
        this.value = '';
      });
    }

    // Wire delete buttons for initial render
    attachDeleteEvents();
  }
}

// ---- ANIMATE BARS ----
function animateBars() {
  setTimeout(() => {
    document.querySelectorAll('.bar[data-h]').forEach(bar => {
      bar.style.height = parseInt(bar.dataset.h) + '%';
    });
  }, 100);
}

// ---- INIT ----
navigate('dashboard');
document.getElementById('sub-students').classList.add('open');
document.querySelector('[data-group="students"]').classList.add('open');