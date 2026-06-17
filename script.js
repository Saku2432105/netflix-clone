// Netflix Clone - Main JavaScript

// ===== Movie Database =====
// Using placehold.co for reliable placeholder images
const IMG = 'https://placehold.co/320x180/1a1a2e/e50914?text=';
const BG = 'https://placehold.co/1280x720/16213e/4facfe?text=';

const MOVIE_DB = {
  trending: [
    { id: 1, title: 'Stranger Things', year: 2016, rating: 'TV-14', seasons: 4, match: 98, desc: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.', img: IMG + 'Stranger+Things', backdrop: BG + 'Stranger+Things', genre: 'Sci-Fi/Horror' },
    { id: 2, title: 'The Crown', year: 2016, rating: 'TV-MA', seasons: 6, match: 94, desc: 'This fictionalized drama follows the political rivalries and romance of Queen Elizabeth II reign and the events that shaped the second half of the 20th century.', img: IMG + 'The+Crown', backdrop: BG + 'The+Crown', genre: 'Drama/History' },
    { id: 3, title: 'Money Heist', year: 2017, rating: 'TV-MA', seasons: 5, match: 96, desc: 'Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.', img: IMG + 'Money+Heist', backdrop: BG + 'Money+Heist', genre: 'Crime/Thriller' },
    { id: 4, title: 'Wednesday', year: 2022, rating: 'TV-14', seasons: 1, match: 95, desc: 'Smart, sarcastic and a little dead inside, Wednesday Addams enrolls at Nevermore Academy. She must master her emerging psychic ability, solve a murder mystery.', img: IMG + 'Wednesday', backdrop: BG + 'Wednesday', genre: 'Comedy/Fantasy' },
    { id: 5, title: 'Squid Game', year: 2021, rating: 'TV-MA', seasons: 1, match: 97, desc: 'Hundreds of cash-strapped players accept a strange invitation to compete in childrens games. Inside, a tempting prize awaits with deadly high stakes.', img: IMG + 'Squid+Game', backdrop: BG + 'Squid+Game', genre: 'Thriller/Drama' },
    { id: 6, title: 'The Witcher', year: 2019, rating: 'TV-MA', seasons: 3, match: 92, desc: 'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.', img: IMG + 'The+Witcher', backdrop: BG + 'The+Witcher', genre: 'Fantasy/Action' },
    { id: 7, title: 'Dark', year: 2017, rating: 'TV-MA', seasons: 3, match: 91, desc: 'A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.', img: IMG + 'Dark', backdrop: BG + 'Dark', genre: 'Sci-Fi/Thriller' },
    { id: 8, title: 'Bridgerton', year: 2020, rating: 'TV-MA', seasons: 3, match: 93, desc: 'The eight close-knit siblings of the Bridgerton family look for love and happiness in London high society.', img: IMG + 'Bridgerton', backdrop: BG + 'Bridgerton', genre: 'Romance/Drama' },
    { id: 9, title: 'Breaking Bad', year: 2008, rating: 'TV-MA', seasons: 5, match: 99, desc: 'A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family future.', img: IMG + 'Breaking+Bad', backdrop: BG + 'Breaking+Bad', genre: 'Crime/Drama' },
    { id: 10, title: 'Ozark', year: 2017, rating: 'TV-MA', seasons: 4, match: 90, desc: 'A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.', img: IMG + 'Ozark', backdrop: BG + 'Ozark', genre: 'Crime/Drama' },
    { id: 11, title: 'The Office', year: 2005, rating: 'TV-14', seasons: 9, match: 96, desc: 'A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.', img: IMG + 'The+Office', backdrop: BG + 'The+Office', genre: 'Comedy' },
    { id: 12, title: 'Peaky Blinders', year: 2013, rating: 'TV-MA', seasons: 6, match: 93, desc: 'A gangster family epic set in 1919 Birmingham, England, following the Shelby crime gang.', img: IMG + 'Peaky+Blinders', backdrop: BG + 'Peaky+Blinders', genre: 'Crime/Drama' }
  ],
  popular: [
    { id: 13, title: 'The Night Agent', year: 2023, rating: 'TV-MA', seasons: 1, match: 88, desc: 'A low-level FBI agent becomes embroiled in a conspiracy involving a mole at the highest levels of the US government.', img: IMG + 'The+Night+Agent', backdrop: BG + 'The+Night+Agent', genre: 'Thriller' },
    { id: 14, title: 'Lupin', year: 2021, rating: 'TV-MA', seasons: 3, match: 91, desc: 'Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.', img: IMG + 'Lupin', backdrop: BG + 'Lupin', genre: 'Crime/Thriller' },
    { id: 15, title: 'The Queen Gambit', year: 2020, rating: 'TV-MA', seasons: 1, match: 97, desc: 'In a 1950s orphanage, a young girl reveals an astonishing talent for chess and begins an unlikely journey to stardom.', img: IMG + 'Queen+Gambit', backdrop: BG + 'Queen+Gambit', genre: 'Drama' },
    { id: 16, title: 'Narcos', year: 2015, rating: 'TV-MA', seasons: 3, match: 94, desc: 'A gritty chronicle of the war against drug cartels in Colombia during the late 1980s and 1990s.', img: IMG + 'Narcos', backdrop: BG + 'Narcos', genre: 'Crime/Drama' }
  ],
  releases: [
    { id: 17, title: '3 Body Problem', year: 2024, rating: 'TV-MA', seasons: 1, match: 89, desc: 'A fateful decision in 1960s China echoes across space and time to a group of scientists in the present day.', img: IMG + '3+Body+Problem', backdrop: BG + '3+Body+Problem', genre: 'Sci-Fi' },
    { id: 18, title: 'One Piece', year: 2023, rating: 'TV-14', seasons: 1, match: 95, desc: 'Monkey D. Luffy and his pirate crew embark on an epic journey to find the legendary treasure One Piece.', img: IMG + 'One+Piece', backdrop: BG + 'One+Piece', genre: 'Adventure/Action' },
    { id: 19, title: 'Avatar: The Last Airbender', year: 2024, rating: 'TV-14', seasons: 1, match: 87, desc: 'A young boy known as the Avatar must master the four elemental powers to save a world at war.', img: IMG + 'Avatar', backdrop: BG + 'Avatar', genre: 'Fantasy/Adventure' }
  ],
  action: [
    { id: 20, title: 'Extraction', year: 2020, rating: 'R', seasons: null, match: 90, desc: 'A hardened mercenary is assigned to rescue the son of an international crime lord from a prison in Bangladesh.', img: IMG + 'Extraction', backdrop: BG + 'Extraction', genre: 'Action/Thriller' },
    { id: 21, title: 'The Gray Man', year: 2022, rating: 'PG-13', seasons: null, match: 86, desc: 'When the CIA most skilled operative accidentally uncovers dark agency secrets, he becomes a target.', img: IMG + 'The+Gray+Man', backdrop: BG + 'The+Gray+Man', genre: 'Action/Thriller' },
    { id: 22, title: 'Red Notice', year: 2021, rating: 'PG-13', seasons: null, match: 84, desc: 'An FBI profiler pursuing the world most wanted art thief becomes his reluctant partner in crime.', img: IMG + 'Red+Notice', backdrop: BG + 'Red+Notice', genre: 'Action/Comedy' },
    { id: 23, title: 'The Old Guard', year: 2020, rating: 'R', seasons: null, match: 85, desc: 'A covert team of immortal mercenaries must fight to protect their secret in a world that wants to exploit them.', img: IMG + 'The+Old+Guard', backdrop: BG + 'The+Old+Guard', genre: 'Action/Fantasy' }
  ]
};

// ===== DOM References =====
const heroBackdrop = document.getElementById('heroBackdrop');
const heroTitle = document.getElementById('heroTitle');
const heroDesc = document.getElementById('heroDesc');
const searchToggle = document.getElementById('searchToggle');
const searchBar = document.getElementById('searchBar');
const searchInput = document.getElementById('searchInput');
const searchClose = document.getElementById('searchClose');
const navbar = document.querySelector('.navbar');

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
  const featured = MOVIE_DB.trending[0];
  setHeroContent(featured);
  populateRow('trending-row', MOVIE_DB.trending);
  populateRow('popular-row', MOVIE_DB.popular);
  populateRow('releases-row', MOVIE_DB.releases);
  populateRow('action-row', MOVIE_DB.action);
  setupScrollListeners();
  handleScroll();
});

// ===== Hero Section =====
function setHeroContent(item) {
  heroBackdrop.style.backgroundImage = `url(${item.backdrop})`;
  heroTitle.textContent = item.title;
  heroDesc.textContent = item.desc;
}

// ===== Populate Rows =====
function populateRow(containerId, items) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = items.map((item, index) => `
    <div class="movie-card" data-id="${item.id}" onclick="showModal(${item.id})">
      <div class="movie-card-rank">${String(index + 1).padStart(2, '0')}</div>
      <div class="movie-card-badge">${item.genre.split('/')[0]}</div>
      <img class="movie-card-img" src="${item.img}" alt="${item.title}" loading="lazy">
      <div class="movie-card-overlay">
        <div class="movie-card-title">${item.title}</div>
        <div class="movie-card-meta">${item.year} · ${item.match}% Match</div>
      </div>
    </div>
  `).join('');
}

// ===== Scroll Buttons =====
function setupScrollListeners() {
  document.querySelectorAll('.scroll-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const rowId = btn.dataset.row;
      const container = document.getElementById(rowId);
      if (!container) return;

      const scrollAmount = container.querySelector('.movie-card')
        ? container.querySelector('.movie-card').offsetWidth * 3 + 18
        : 600;

      if (btn.classList.contains('scroll-left')) {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    });
  });
}

// ===== Navbar Scroll Effect =====
function handleScroll() {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ===== Search - Live Filtering =====

// Flatten all movies into a single searchable array with row reference
const ALL_MOVIES = [
  ...MOVIE_DB.trending.map(m => ({ ...m, _row: 'trending' })),
  ...MOVIE_DB.popular.map(m => ({ ...m, _row: 'popular' })),
  ...MOVIE_DB.releases.map(m => ({ ...m, _row: 'releases' })),
  ...MOVIE_DB.action.map(m => ({ ...m, _row: 'action' }))
];

const searchResults = document.getElementById('searchResults');
const searchGrid = document.getElementById('searchGrid');
const searchCount = document.getElementById('searchCount');
const searchNoResults = document.getElementById('searchNoResults');
const mainContent = document.querySelector('.main-content');

let searchTimeout = null;

searchToggle.addEventListener('click', () => {
  searchBar.classList.toggle('active');
  if (searchBar.classList.contains('active')) {
    searchInput.focus();
  } else {
    clearSearch();
  }
});

searchClose.addEventListener('click', clearSearch);

searchInput.addEventListener('input', () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(performSearch, 100);
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    clearSearch();
    searchBar.classList.remove('active');
  }
  if (e.key === 'Enter' && searchInput.value.trim()) {
    clearTimeout(searchTimeout);
    performSearch();
  }
});

function performSearch() {
  const query = searchInput.value.trim().toLowerCase();
  
  if (!query) {
    clearSearch();
    return;
  }

  const results = ALL_MOVIES.filter(movie => {
    const title = movie.title.toLowerCase();
    const genre = movie.genre.toLowerCase();
    const year = String(movie.year);
    const desc = movie.desc.toLowerCase();
    
    return title.includes(query) || 
           genre.includes(query) || 
           year.includes(query) || 
           desc.includes(query);
  });

  renderSearchResults(results, query);
}

function renderSearchResults(results, query) {
  searchResults.classList.add('active');
  searchNoResults.classList.remove('active');
  mainContent.classList.add('searching');
  
  searchCount.textContent = `${results.length} result${results.length !== 1 ? 's' : ''}`;

  if (results.length === 0) {
    searchNoResults.classList.add('active');
    searchGrid.innerHTML = '';
    return;
  }

  searchGrid.innerHTML = results.map(movie => {
    const highlightedTitle = highlightText(movie.title, query);
    return `
      <div class="search-result-card" onclick="showModal(${movie.id})">
        <div class="search-result-badge">${movie.genre.split('/')[0]}</div>
        <img src="${movie.img}" alt="${movie.title}" loading="lazy">
        <div class="search-result-info">
          <div class="search-result-title">${highlightedTitle}</div>
          <div class="search-result-meta">${movie.year} · ${movie.match}% Match</div>
        </div>
      </div>
    `;
  }).join('');
}

function clearSearch() {
  searchInput.value = '';
  searchResults.classList.remove('active');
  mainContent.classList.remove('searching');
  searchGrid.innerHTML = '';
  searchCount.textContent = '0 results';
  searchNoResults.classList.remove('active');
}

function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const regex = new RegExp(`(${escapeRegex(escapeHtml(query))})`, 'gi');
  return escaped.replace(regex, '<span class="highlight-match">$1</span>');
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ===== Modal =====
function showModal(id) {
  const allItems = [...MOVIE_DB.trending, ...MOVIE_DB.popular, ...MOVIE_DB.releases, ...MOVIE_DB.action];
  const item = allItems.find(m => m.id === id);
  if (!item) return;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.innerHTML = `
    <div class="modal-content" onclick="event.stopPropagation()">
      <button class="modal-close" onclick="closeModal()">✕</button>
      <div class="modal-hero">
        <img src="${item.backdrop}" alt="${item.title}">
        <div class="modal-hero-gradient"></div>
      </div>
      <div class="modal-body">
        <h2 class="modal-title">${item.title}</h2>
        <div class="modal-actions">
          <button class="modal-play-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Play
          </button>
          <button class="modal-add-btn" title="Add to My List">+</button>
          <button class="modal-add-btn" title="Like">👍</button>
        </div>
        <div class="modal-stats">
          <span class="modal-match">${item.match}% Match</span>
          <span>${item.year}</span>
          <span>${item.rating}</span>
          ${item.seasons ? `<span>${item.seasons} Seasons</span>` : '<span>Movie</span>'}
        </div>
        <p class="modal-overview">${item.desc}</p>
        <p class="modal-cast"><strong>Genre:</strong> ${item.genre}</p>
        <p class="modal-cast"><strong>Cast:</strong> Original Netflix production</p>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  overlay.addEventListener('click', closeModal);
}

function closeModal() {
  const overlay = document.querySelector('.modal-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    setTimeout(() => {
      overlay.remove();
      document.body.style.overflow = '';
    }, 300);
  }
}

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    if (searchInput.value) {
      clearSearch();
    }
    searchBar.classList.remove('active');
  }
});

// ===== Console Easter Egg =====
console.log('%c Netflix Clone ', 'font-size: 24px; font-weight: bold; color: #e50914;');
console.log('%c Built with ❤️ using HTML, CSS & JavaScript', 'font-size: 14px; color: #999;');
