// Barcha kurslarni chiqarish (courses.html)
const coursesList = document.getElementById('courses-list');
if (coursesList) {
  fetch(`${API_URL}/courses`)
    .then(res => res.json())
    .then(courses => {
      coursesList.innerHTML = courses.map(course => `
        <div class="course-card">
          <img src="${course.image}" alt="${course.title}">
          <h3>${course.title}</h3>
          <p>${course.description}</p>
          <button class="btn" onclick="enrollCourse(${course.id})">Kursga yozilish</button>
        </div>
      `).join('');
    });
}

// Kursga yozilish funksiyasi
async function enrollCourse(courseId) {
  const token = getToken();
  if (!token) {
    alert('Kursga yozilish uchun avval tizimga kiring!');
    window.location.href = 'login.html';
    return;
  }

  const res = await fetch(`${API_URL}/enrollments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ course_id: courseId })
  });
  const data = await res.json();
  alert(data.message);
}

// Talabaning shaxsiy kabineti (dashboard.html)
const myCourses = document.getElementById('my-courses');
if (myCourses) {
  const token = getToken();
  if (!token) window.location.href = 'login.html';

  fetch(`${API_URL}/enrollments/my`, {
    headers: { 'Authorization': `Bearer ${token}` }
  })
    .then(res => res.json())
    .then(courses => {
      myCourses.innerHTML = courses.length
        ? courses.map(c => `
            <div class="course-card">
              <img src="${c.image}" alt="${c.title}">
              <h3>${c.title}</h3>
              <p>${c.description}</p>
            </div>
          `).join('')
        : '<p>Siz hali birorta kursga yozilmagansiz.</p>';
    });
}

// Admin: Yangi kurs qo'shish (admin.html)
const addCourseForm = document.getElementById('add-course-form');
if (addCourseForm) {
  addCourseForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const image = document.getElementById('image').value;

    const res = await fetch(`${API_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ title, description, image })
    });

    if (res.ok) {
      alert('Yangi kurs qo‘shildi!');
      addCourseForm.reset();
      loadAdminEnrollments();
    } else {
      const data = await res.json();
      alert(data.message);
    }
  });
}

// Admin: Yozilgan talabalar ro'yxati (admin.html)
const adminList = document.getElementById('admin-courses-list');
async function loadAdminEnrollments() {
  if (!adminList) return;
  const res = await fetch(`${API_URL}/enrollments/all`, {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  });
  const list = await res.json();
  adminList.innerHTML = list.map(item => `
    <div class="course-card" style="padding: 16px; margin-bottom: 12px;">
      <strong>${item.student_name}</strong> (${item.email}) — <em>${item.course_title}</em> kursiga yozilgan
    </div>
  `).join('');
}
loadAdminEnrollments();
