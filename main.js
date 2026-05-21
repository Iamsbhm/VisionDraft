// =============================================
//  THINKBLOG - Main JavaScript
// =============================================

// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    header.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    header.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
    if (hamburger.classList.contains('active')) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    }
  });
}

// ===== CATEGORY FILTER =====
function filterPosts(category, btn) {
  // Update active button
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('.featured__grid .card:not(.card--ad)');

  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.classList.remove('hidden');
      card.classList.add('fade-in');
      setTimeout(() => card.classList.remove('fade-in'), 500);
    } else {
      card.classList.add('hidden');
    }
  });
}

// ===== LIKE BUTTON TOGGLE =====
function toggleLike(btn) {
  btn.classList.toggle('liked');
  const countEl = btn.querySelector('span');
  let count = parseInt(countEl.textContent);
  if (btn.classList.contains('liked')) {
    countEl.textContent = count + 1;
    // Mini pop animation
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => btn.style.transform = '', 200);
  } else {
    countEl.textContent = count - 1;
  }
}

// ===== NEWSLETTER SUBSCRIBE =====
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  const btn = document.getElementById('subscribeBtn');
  const form = document.getElementById('newsletterForm');
  const success = document.getElementById('newsletterSuccess');

  // Simple validation
  if (!email || !email.includes('@')) return;

  // Simulate subscription (replace with your email service: Mailchimp, ConvertKit, etc.)
  btn.textContent = 'Subscribing...';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'flex';

    // Store in localStorage so we don't show the form again
    localStorage.setItem('subscribed', 'true');
  }, 1000);
}

// Check if already subscribed
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('subscribed') === 'true') {
    const form = document.getElementById('newsletterForm');
    const success = document.getElementById('newsletterSuccess');
    if (form && success) {
      form.style.display = 'none';
      success.style.display = 'flex';
    }
  }
});

// ===== COOKIE CONSENT =====
const cookieBanner = document.getElementById('cookieBanner');

function showCookieBanner() {
  if (!localStorage.getItem('cookieConsent')) {
    setTimeout(() => {
      if (cookieBanner) cookieBanner.classList.add('visible');
    }, 2000);
  }
}

function acceptCookies() {
  localStorage.setItem('cookieConsent', 'accepted');
  hideCookieBanner();
  // Initialize analytics / ads after consent
  initAds();
}

function declineCookies() {
  localStorage.setItem('cookieConsent', 'declined');
  hideCookieBanner();
}

function hideCookieBanner() {
  if (cookieBanner) {
    cookieBanner.style.transform = 'translateY(100%)';
    setTimeout(() => cookieBanner.remove(), 400);
  }
}

function initAds() {
  // This function runs AFTER cookie consent is given
  // Uncomment when you have your AdSense ID ready:
  /*
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX';
  script.crossOrigin = 'anonymous';
  document.head.appendChild(script);
  */
  console.log('Ads initialized after consent');
}

showCookieBanner();

// ===== LOAD MORE POSTS =====
const morePosts = [
  {
    id: 12, category: 'technology', emoji: '🚀', gradient: 'gradient-blue',
    cat: 'Technology', catClass: 'cat--technology',
    date: 'May 15, 2026', dateVal: '2026-05-15', read: '9 min',
    title: 'Top 10 Free Tools Every Developer Must Use in 2026',
    excerpt: 'From AI code assistants to powerful DevOps platforms, these tools will 10x your productivity without costing a dime.',
    author: 'Dev Desk', avatarClass: 'author__avatar--blue', avatarInitial: 'DD',
    likes: 178
  },
  {
    id: 13, category: 'food', emoji: '🍕', gradient: 'gradient-orange',
    cat: 'Food', catClass: 'cat--food',
    date: 'May 14, 2026', dateVal: '2026-05-14', read: '5 min',
    title: '15-Minute Healthy Recipes That Taste Amazing',
    excerpt: 'Eating healthy doesn\'t have to be boring or time-consuming. These quick recipes are packed with nutrition and flavor.',
    author: 'Priya C.', avatarClass: 'author__avatar--pink', avatarInitial: 'PC',
    likes: 94
  },
  {
    id: 14, category: 'news', emoji: '📡', gradient: 'gradient-purple',
    cat: 'News', catClass: 'cat--news',
    date: 'May 13, 2026', dateVal: '2026-05-13', read: '4 min',
    title: 'India\'s Digital Economy Reaches $1 Trillion Milestone',
    excerpt: 'A historic achievement signals India\'s position as a global digital powerhouse, driving growth across sectors.',
    author: 'News Desk', avatarClass: 'author__avatar--purple', avatarInitial: 'ND',
    likes: 312
  }
];

function loadMore() {
  const grid = document.getElementById('postsGrid');
  const btn = document.getElementById('loadMoreBtn');

  morePosts.forEach((post, i) => {
    const card = document.createElement('article');
    card.className = 'card fade-in';
    card.setAttribute('data-category', post.category);
    card.style.animationDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <a href="post.html?id=${post.id}" class="card__image-wrap">
        <div class="card__image card__image--${post.gradient}">
          <span class="card__emoji">${post.emoji}</span>
        </div>
      </a>
      <div class="card__body">
        <div class="card__meta">
          <span class="card__cat ${post.catClass}">${post.cat}</span>
          <span class="card__dot">·</span>
          <time class="card__date" datetime="${post.dateVal}">${post.date}</time>
          <span class="card__dot">·</span>
          <span class="card__read">${post.read} read</span>
        </div>
        <h3 class="card__title"><a href="post.html?id=${post.id}">${post.title}</a></h3>
        <p class="card__excerpt">${post.excerpt}</p>
        <div class="card__footer">
          <div class="card__author">
            <div class="author__avatar ${post.avatarClass}">${post.avatarInitial}</div>
            <span class="author__name">${post.author}</span>
          </div>
          <button class="like-btn" onclick="toggleLike(this)" aria-label="Like">♥ <span>${post.likes}</span></button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Hide load more after loading
  btn.style.display = 'none';
}

// ===== READING PROGRESS BAR =====
function createReadingProgress() {
  const progressBar = document.createElement('div');
  progressBar.id = 'readingProgress';
  progressBar.style.cssText = `
    position: fixed; top: 70px; left: 0; height: 3px;
    background: linear-gradient(90deg, #6c63ff, #a78bfa);
    width: 0%; z-index: 9999; transition: width 0.1s ease;
    box-shadow: 0 0 8px rgba(108,99,255,0.5);
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const winHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (window.scrollY / winHeight) * 100;
    progressBar.style.width = Math.min(progress, 100) + '%';
  });
}

createReadingProgress();

// ===== SMOOTH ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== ACTIVE NAV LINK =====
function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current || (current === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
setActiveNav();

// ===== LAZY IMAGE LOADING =====
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .trending-item').forEach(el => {
    observer.observe(el);
  });
}

// ===== SEARCH (for future use) =====
function searchPosts(query) {
  if (!query) return;
  const q = query.toLowerCase();
  document.querySelectorAll('.card:not(.card--ad)').forEach(card => {
    const title = card.querySelector('.card__title')?.textContent.toLowerCase() || '';
    const excerpt = card.querySelector('.card__excerpt')?.textContent.toLowerCase() || '';
    if (title.includes(q) || excerpt.includes(q)) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// ===== SHARE BUTTONS =====
function sharePost(platform, url, title) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shareUrls = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    copy: null
  };

  if (platform === 'copy') {
    navigator.clipboard.writeText(url).then(() => {
      alert('Link copied to clipboard!');
    });
    return;
  }

  window.open(shareUrls[platform], '_blank', 'width=600,height=400');
}

console.log('✦ ThinkBlog loaded successfully!');
