
async function loadCourses() {
    const result = await api("/api/courses");
    const container = document.getElementById("courseList");

    if (!result.ok) {
        container.textContent = result.data.message || "Kurslar yuklanmadi";
        return;
    }

    container.innerHTML = "";

    result.data.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";

        const title = document.createElement("h3");
        title.textContent = course.title;

        const description = document.createElement("p");
        description.textContent = course.description || "Tavsif mavjud emas";

        const price = document.createElement("p");
        price.textContent = "Narxi: " + course.price + " so‘m";

        const button = document.createElement("button");
        button.textContent = "Kursga yozilish";

        button.onclick = async () => {
            if (!getToken()) {
                alert("Avval tizimga kiring!");
                location.href = "login.html";
                return;
            }

            const enrolled = await api("/api/enrollments", {
                method: "POST",
                body: JSON.stringify({ course_id: course.id })
            });

            alert(enrolled.data.message);
        };

        card.append(title, description, price, button);
        container.appendChild(card);
    });
}

loadCourses();
