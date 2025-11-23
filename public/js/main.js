
async function fetchJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (e) {
    console.error('JSON yükleme hatası:', e);
    throw e;
  }
}

function getURLParameter(name) {
  return new URLSearchParams(window.location.search).get(name);
}


function navigateToMovie(movieId) {
  window.location.href = `/movie/?id=${movieId}`;
}


function renderFilms(films, containerId) {
  const filmsContainer = document.getElementById(containerId);
  if (!filmsContainer) return;
  filmsContainer.innerHTML = '';
  if (!films || films.length === 0) {
    filmsContainer.innerHTML = '<div class="empty-state"><p>Film bulunamadı.</p></div>';
    return;
  }
  films.forEach(film => filmsContainer.appendChild(createFilmCard(film)));
}


function createFilmCard(film) {
  const card = document.createElement('div');
  card.className = 'film-card';
  card.addEventListener('click', () => navigateToMovie(film.id));

  const posterContainer = document.createElement('div');
  posterContainer.className = 'film-poster-container';

  const poster = document.createElement('img');
  poster.className = 'film-poster';
  poster.src = film.image || 'https://via.placeholder.com/200x300/1A1A1A/F8F6F1?text=No+Poster';
  poster.alt = film.title;
  poster.loading = 'lazy';
  poster.onerror = function () { this.src = 'https://via.placeholder.com/200x300/1A1A1A/F8F6F1?text=No+Poster'; };

  const ratingBadge = document.createElement('div');
  ratingBadge.className = 'film-rating-badge';
  ratingBadge.textContent = (film.rating ?? 0).toFixed(1);

  posterContainer.appendChild(poster);
  posterContainer.appendChild(ratingBadge);

  const info = document.createElement('div');
  info.className = 'film-info';

  const title = document.createElement('h3');
  title.className = 'film-title';
  title.textContent = film.title;

  const genres = document.createElement('div');
  genres.className = 'film-genres';
  if (typeof film.genre === 'string' && film.genre) {
    film.genre.split(',').slice(0, 3).forEach(g => { 
        const t = document.createElement('span'); 
        t.className = 'film-genre-tag'; 
        t.textContent = g.trim(); 
        genres.appendChild(t); 
    });
  }

  info.appendChild(title);
  info.appendChild(genres);

  card.appendChild(posterContainer);
  card.appendChild(info);
  return card;
}


let allFilms = [];
function searchFilms(query) {
  const q = (query || '').toLowerCase().trim();
  if (q === '') { renderFilms(allFilms, 'films-container'); return; }
  const filtered = allFilms.filter(f =>
    (f.title || '').toLowerCase().includes(q) ||
    (f.genre || '').toLowerCase().includes(q)
  );
  renderFilms(filtered, 'films-container');
}


function displayError(message, containerId) {
  const container = document.getElementById(containerId);
  if (container) container.innerHTML = `<div class="error-message">${message}</div>`;
}


function initHeaderSearch() {
  const input = document.getElementById('header-search-input');
  if (!input) return;
  const currentPage = window.location.pathname;
  let t;
  input.addEventListener('input', e => {
    const v = e.target.value.trim();
    clearTimeout(t);
    if (currentPage === '/' || currentPage.endsWith('/index.html')) {
      t = setTimeout(() => searchFilms(v), 100);
    }
  });
  input.addEventListener('keypress', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const v = e.target.value.trim();
      if (!v) return;
      if (currentPage === '/' || currentPage.endsWith('/index.html')) {
        searchFilms(v);
      } else {
        window.location.href = `/?search=${encodeURIComponent(v)}`;
      }
    }
  });
}


function setActiveNavLink() {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPath = link.getAttribute('href');
        if (currentPath === linkPath) {
            link.classList.add('active');
        }
    });
}


async function loadFilm(movieId) {
  try {
    const films = await fetchJSON('/api/films/');
    return films.find(f => f.id === movieId) || null;
  } catch (e) {
    console.error('Film yükleme hatası:', e);
    return null;
  }
}


function renderFilmDetails(film) {
  if (!film) { displayFilmError('Film bulunamadı.', 'movie-detail'); return; }
  document.title = `${film.title} - 505letter`;
  const posterContainer = document.getElementById('movie-poster');
  if (posterContainer) {
    const img = document.createElement('img');
    img.className = 'movie-poster-large';
    img.src = film.image || 'https://via.placeholder.com/300x450?text=No+Poster';
    img.alt = film.title;
    posterContainer.innerHTML = '';
    posterContainer.appendChild(img);
  }
  document.getElementById('movie-title').textContent = film.title;
  document.getElementById('movie-year').textContent = ''; 
  document.getElementById('movie-rating').textContent = `★ ${film.rating}`;
  const genresEl = document.getElementById('movie-genres');
  if (genresEl) {
    genresEl.innerHTML = '';
    if (typeof film.genre === 'string') {
        film.genre.split(',').forEach(g => { 
            const s = document.createElement('span'); 
            s.className = 'genre-tag'; 
            s.textContent = g.trim(); 
            genresEl.appendChild(s); 
        });
    }
  }
  document.getElementById('movie-description').textContent = film.description;
  const castEl = document.getElementById('movie-cast');
  if(castEl) castEl.innerHTML = ''; 
}


async function initIndexPage() {
  try {
    allFilms = await fetchJSON('/api/films/');
    renderFilms(allFilms, 'films-container');
    const searchQuery = getURLParameter('search');
    if (searchQuery) {
      document.getElementById('header-search-input').value = searchQuery;
      searchFilms(searchQuery);
    }
  } catch (e) {
    displayError('Filmler yüklenirken bir hata oluştu.', 'films-container');
  }
}


async function initPopularPage() {
  try {
    const films = await fetchJSON('/api/films/');
    const sorted = [...films].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    renderFilms(sorted, 'popular-films-container');
  } catch (e) {
    displayError('Filmler yüklenirken bir hata oluştu.', 'popular-films-container');
  }
}


async function initLatestPage() {
  try {
    const films = await fetchJSON('/api/films/');
    const sorted = [...films].sort((a, b) => b.id - a.id);
    renderFilms(sorted, 'latest-films-container');
  } catch (e) {
    displayError('Filmler yüklenirken bir hata oluştu.', 'latest-films-container');
  }
}


async function initMovieDetailPage() {
  const idParam = getURLParameter('id');
  if (!idParam) { displayFilmError('Film ID belirtilmedi.', 'movie-detail'); return; }
  const movieId = parseInt(idParam, 10);
  if (isNaN(movieId)) { displayFilmError('Geçersiz film ID.', 'movie-detail'); return; }
  const film = await loadFilm(movieId);
  renderFilmDetails(film);
  const commentsSection = document.querySelector('.comments-section');
  if (commentsSection) commentsSection.style.display = 'none';
}


function initContactPage() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', e => { e.preventDefault(); alert('Mesajınız alındı! Teşekkür ederiz.'); form.reset(); });
}


function boot() {
  initHeaderSearch();
  setActiveNavLink();
  const path = window.location.pathname;
  if (path === '/' || path.endsWith('/index.html')) {
    initIndexPage();
  } else if (path.includes('/popular')) {
    initPopularPage();
  } else if (path.includes('/latest')) {
    initLatestPage();
  } else if (path.includes('/movie')) {
    initMovieDetailPage();
  } else if (path.includes('/contact')) {
    initContactPage();
  }
}

document.addEventListener('DOMContentLoaded', boot);
