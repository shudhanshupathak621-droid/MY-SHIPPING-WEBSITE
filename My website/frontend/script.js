const API_BASE = "http://localhost:5000/api"; // your backend URL

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  if (res.ok) {
    localStorage.setItem("token", data.token);
    window.location.href = "home.html";
  } else {
    alert(data.message || "Login failed");
  }
}

async function signup() {
  const email = prompt("Enter email");
  const password = prompt("Enter password");

  const res = await fetch(`${API_BASE}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();
  alert(data.message || "Signup complete!");
}

async function loadMovies() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "index.html";
    return;
  }

  const res = await fetch(`${API_BASE}/movies`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const movies = await res.json();
  const moviesDiv = document.getElementById("movies");

  movies.forEach(m => {
    const img = document.createElement("img");
    img.src = m.image_url;
    img.alt = m.title;
    moviesDiv.appendChild(img);
  });
}

const movieSection = document.getElementById("movies");
if (movieSection) loadMovies();

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  });
}

async function loadMovies() {
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "index.html";
    return;
  }

  const res = await fetch(`${API_BASE}/movies`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const movies = await res.json();
  const moviesDiv = document.getElementById("movies");

  movies.forEach(m => {
    const img = document.createElement("img");
    img.src = m.image_url;
    img.alt = m.title;
    img.title = m.title;
    img.classList.add("movie-poster");

    // 🎬 Click to open YouTube trailer
    img.addEventListener("click", () => openVideo(m.video_url));

    moviesDiv.appendChild(img);
  });
}

// 🎥 Modal control
const modal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");
const closeModal = document.getElementById("closeModal");

function openVideo(url) {
  modal.style.display = "flex";

  // Convert YouTube link to embeddable format
  const embedUrl = url.replace("watch?v=", "embed/");
  videoFrame.src = embedUrl + "?autoplay=1";
}

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  videoFrame.src = "";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    videoFrame.src = "";
  }
});

// Fetch movies from backend and display
fetch('http://localhost:5000/api/movies')
  .then(res => res.json())
  .then(data => {
    const movieList = document.getElementById('movie-list');
    movieList.innerHTML = '';

    data.forEach(movie => {
      const card = document.createElement('div');
      card.classList.add('movie-card');

      card.innerHTML = `
        <img src="${movie.image_url}" alt="${movie.title}">
        <h3>${movie.title}</h3>
      `;

      // When clicked, play trailer
      card.addEventListener('click', () => {
        playTrailer(movie.video_url);
      });

      movieList.appendChild(card);
    });
  })
  .catch(err => console.error('Error fetching movies:', err));

// 🎥 Play trailer in modal
function playTrailer(url) {
  const modal = document.getElementById('videoModal');
  const frame = document.getElementById('videoFrame');

  // Extract YouTube video ID (works for full links)
  const videoId = url.split('v=')[1];
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;

  frame.src = embedUrl;
  modal.style.display = 'block';
}

// Close modal
document.querySelector('.close').onclick = () => {
  const modal = document.getElementById('videoModal');
  const frame = document.getElementById('videoFrame');
  frame.src = ''; // stop video
  modal.style.display = 'none';
};

