// Kurslar ro'yxati (courses.html / index.html)
const coursesList = document.getElementById('courses-list');
if (coursesList) {
  (async () => {
    try {
      const res = await fetch(`${API_URL}/courses`);
      const data = await res.json();
      const courses = Array.isArray(data) ? data : (data.courses || []);

      if (!res.ok) {
        coursesList.innerHTML = `<p>${data.message || 'Kurslarni yuklab bo‘lmadi.'}</p>`;
        return;
      }

      coursesList.innerHTML = courses.length
        ? courses.map(course => `
            <div class="course-card">
              <img src="${getImageUrl(course.image)}" alt="${course.title}">
              <h3>${course.title}</h3>
              <p>${course.description || ''}</p>
              <button class="btn" onclick="enrollCourse(${course.id})">Kursga yozilish</button>
            </div>
          `).join('')
        : '<p>Hozircha kurslar mavjud emas.</p>';
    } catch (err) {
      coursesList.innerHTML = '<p>Server bilan bog‘lanib bo‘lmadi.</p>';
    }
  })();
}

// Kursga yozilish funksiyasi
async function enrollCourse(courseId) {
  const token = getToken();
  if (!token) {
    alert('Kursga yozilish uchun avval tizimga kiring!');
    window.location.href = 'login.html';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/enrollments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ course_id: courseId, courseId })
    });
    const data = await res.json();
    alert(data.message || (res.ok ? 'Kursga muvaffaqiyatli yozildingiz!' : 'Xatolik yuz berdi.'));
  } catch (err) {
    alert('Server bilan bog‘lanib bo‘lmadi.');
  }
}

// Talabaning shaxsiy kabineti (dashboard.html)
const myCourses = document.getElementById('my-courses');
if (myCourses) {
  const token = getToken();
  if (!token) {
    window.location.href = 'login.html';
  } else {
    (async () => {
      try {
        const res = await fetch(`${API_URL}/enrollments/my`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        const courses = Array.isArray(data) ? data : (data.courses || data.enrollments || []);

        if (!res.ok) {
          myCourses.innerHTML = `<p>${data.message || 'Ma’lumotlarni olib bo‘lmadi.'}</p>`;
          return;
        }

        myCourses.innerHTML = courses.length
          ? courses.map(c => `
              <div class="course-card">
                <img src="${getImageUrl(c.image)}" alt="${c.title}">
                <h3>${c.title}</h3>
                <p>${c.description || ''}</p>
              </div>
            `).join('')
          : '<p>Siz hali birorta kursga yozilmagansiz.</p>';
      } catch (err) {
        myCourses.innerHTML = '<p>Server bilan bog‘lanib bo‘lmadi.</p>';
      }
    })();
  }
}

// Admin: Yangi kurs qo'shish (admin.html)
const addCourseForm = document.getElementById('add-course-form');
if (addCourseForm) {
  addCourseForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const image = document.getElementById('image').value.trim();

    try {
      const res = await fetch(`${API_URL}/courses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify({ title, description, image })
      });
      const data = await res.json();

      if (res.ok) {
        alert(data.message || 'Yangi kurs qo‘shildi!');
        addCourseForm.reset();
        loadAdminEnrollments();
      } else {
        alert(data.message || 'Kurs qo‘shishda xatolik.');
      }
    } catch (err) {
      alert('Server bilan bog‘lanib bo‘lmadi.');
    }
  });
}

// Admin: Yozilgan talabalar ro'yxati (admin.html)
const adminList = document.getElementById('admin-courses-list');
async function loadAdminEnrollments() {
  if (!adminList) return;
  try {
    const res = await fetch(`${API_URL}/enrollments/all`, {
      headers: { 'Authorization': `Bearer ${getToken()}` }
    });
    const data = await res.json();
    const list = Array.isArray(data) ? data : (data.enrollments || []);

    if (!res.ok) {
      adminList.innerHTML = `<p>${data.message || 'Ro‘yxatni yuklab bo‘lmadi.'}</p>`;
      return;
    }

    adminList.innerHTML = list.length
      ? list.map(item => `
          <div class="course-card" style="padding: 16px; margin-bottom: 12px;">
            <strong>${item.student_name}</strong> (${item.email}) — <em>${item.course_title}</em> kursiga yozilgan
          </div>
        `).join('')
      : '<p>Hozircha yozilgan talabalar yo‘q.</p>';
  } catch (err) {
    adminList.innerHTML = '<p>Server bilan bog‘lanib bo‘lmadi.</p>';
  }
}

loadAdminEnrollments();
