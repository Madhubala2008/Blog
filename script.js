
/* =========================================
   INKORA - JavaScript
   ========================================= */

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// Storage Helpers
function getUsers() {
    return JSON.parse(localStorage.getItem("inkoraUsers") || "[]");
}

function saveUsers(users) {
    localStorage.setItem("inkoraUsers", JSON.stringify(users));
}

function getBlogs() {
    return JSON.parse(localStorage.getItem("inkoraBlogs") || "[]");
}

function saveBlogs(blogs) {
    localStorage.setItem("inkoraBlogs", JSON.stringify(blogs));
}

// Register
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("regConfirm").value;
        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "#D9534F";
            return;
        }

        const users = getUsers();

        if (users.some(user => user.email === email)) {
            message.textContent = "This email is already registered.";
            message.style.color = "#D9534F";
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        saveUsers(users);

        message.textContent = "Account created successfully! Redirecting...";
        message.style.color = "#0D9488";

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1000);
    });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const users = getUsers();

        const user = users.find(
            item => item.email === email && item.password === password
        );

        if (!user) {
            message.textContent = "Invalid email or password.";
            message.style.color = "#D9534F";
            return;
        }

        localStorage.setItem("inkoraCurrentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        message.textContent = "Login successful! Welcome to INKORA.";
        message.style.color = "#0D9488";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 700);
    });
}

// Create Blog
const blogForm = document.getElementById("blogForm");

if (blogForm) {
    blogForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const title = document.getElementById("blogTitle").value.trim();
        const category = document.getElementById("blogCategory").value;
        const content = document.getElementById("blogContent").value.trim();
        const message = document.getElementById("blogMessage");

        if (!title || !category || !content) {
            message.textContent = "Please fill in all fields.";
            message.style.color = "#D9534F";
            return;
        }

        const currentUser = JSON.parse(
            localStorage.getItem("inkoraCurrentUser") || "null"
        );

        const author = currentUser ? currentUser.name : "Guest Writer";

        const blogs = getBlogs();

        blogs.unshift({
            title: title,
            category: category,
            content: content,
            author: author,
            date: new Date().toLocaleDateString()
        });

        saveBlogs(blogs);

        message.textContent = "Your story has been published!";
        message.style.color = "#0D9488";

        blogForm.reset();

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 700);
    });
}

// Dashboard Display
const blogGrid = document.getElementById("blogGrid");

let selectedCategory = "All";

function renderBlogs() {
    if (!blogGrid) return;

    const blogs = getBlogs();
    const searchInput = document.getElementById("searchInput");

    const searchTerm = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filteredBlogs = blogs.filter(blog => {
        const matchesCategory =
            selectedCategory === "All" ||
            blog.category === selectedCategory;

        const matchesSearch =
            blog.title.toLowerCase().includes(searchTerm) ||
            blog.author.toLowerCase().includes(searchTerm) ||
            blog.content.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    blogGrid.replaceChildren();

    if (filteredBlogs.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const heading = document.createElement("h3");
        heading.textContent = "No stories found";

        const paragraph = document.createElement("p");
        paragraph.textContent = "Try another search or write your first story.";

        const link = document.createElement("a");
        link.href = "create-blog.html";
        link.className = "primary-btn";
        link.textContent = "Create a Blog";

        emptyState.append(heading, paragraph, link);
        blogGrid.appendChild(emptyState);
        return;
    }

    filteredBlogs.forEach(blog => {
        const card = document.createElement("article");
        card.className = "blog-card";

        const category = document.createElement("span");
        category.className = "blog-category";
        category.textContent = blog.category;

        const heading = document.createElement("h3");
        heading.textContent = blog.title;

        const content = document.createElement("p");
        content.textContent = blog.content.length > 180
            ? blog.content.substring(0, 180) + "..."
            : blog.content;

        const meta = document.createElement("div");
        meta.className = "blog-meta";
        meta.textContent = "By " + blog.author + " · " + blog.date;

        card.append(category, heading, content, meta);
        blogGrid.appendChild(card);
    });
}

if (blogGrid) {
    renderBlogs();

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", renderBlogs);
    }

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            renderBlogs();
        });
    });
}

// Logout
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("inkoraCurrentUser");
        window.location.href = "index.html";
    });
}
