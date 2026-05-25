// ===== SEARCH BAR =====
const searchInput = document.getElementById('searchInput');
const searchDropdown = document.getElementById('searchDropdown');

searchInput.addEventListener('focus', () => {
  searchDropdown.classList.add('show');
});

searchInput.addEventListener('blur', () => {
  setTimeout(() => searchDropdown.classList.remove('show'), 150);
});

searchInput.addEventListener('input', (e) => {
  if (e.target.value.trim() === '') {
    searchDropdown.classList.add('show');
  }
});

function fillSearch(text) {
  searchInput.value = text;
  searchDropdown.classList.remove('show');
}

// ===== PROFILE DROPDOWN =====
const profileNavBtn = document.getElementById('profileNavBtn');
const profileDropdown = document.getElementById('profileDropdown');

profileNavBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  profileDropdown.classList.toggle('show');
  notifDropdown.classList.remove('show');
});

// ===== NOTIFICATION DROPDOWN =====
const notifBtn = document.getElementById('notifBtn');
const notifDropdown = document.getElementById('notifDropdown');

notifBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  notifDropdown.classList.toggle('show');
  profileDropdown.classList.remove('show');
});

// Close dropdowns on outside click
document.addEventListener('click', (e) => {
  if (!profileNavBtn.contains(e.target)) {
    profileDropdown.classList.remove('show');
  }
  if (!notifBtn.contains(e.target) && !notifDropdown.contains(e.target)) {
    notifDropdown.classList.remove('show');
  }
  // Close post menus
  document.querySelectorAll('.post-menu.show').forEach(menu => {
    if (!menu.previousElementSibling.contains(e.target)) {
      menu.classList.remove('show');
    }
  });
});

// ===== JOB SEARCH MODAL =====
const closeModalBtn = document.getElementById('closeModal');
const jobSearchModal = document.getElementById('jobSearchModal');
const yesJobBtn = document.getElementById('yesJobBtn');
const noJobBtn = document.getElementById('noJobBtn');

closeModalBtn.addEventListener('click', () => {
  jobSearchModal.classList.add('hide');
});

yesJobBtn.addEventListener('click', () => {
  alert('Kami akan membantu Anda menemukan pekerjaan yang tepat! 🚀');
  jobSearchModal.classList.add('hide');
});

noJobBtn.addEventListener('click', () => {
  jobSearchModal.classList.add('hide');
});

// ===== POST MODAL =====
const overlay = document.getElementById('overlay');
const postModal = document.getElementById('postModal');
const postText = document.getElementById('postText');

function openPostModal(type) {
  overlay.classList.add('show');
  postModal.classList.add('show');
  postText.focus();
  if (type === 'video') postText.placeholder = 'Tambahkan deskripsi video...';
  else if (type === 'foto') postText.placeholder = 'Tulis sesuatu tentang foto ini...';
  else if (type === 'artikel') postText.placeholder = 'Mulai tulis artikel Anda...';
  else postText.placeholder = 'Apa yang ingin Anda bagikan?';
}

function closePostModal() {
  overlay.classList.remove('show');
  postModal.classList.remove('show');
  postText.value = '';
}

function submitPost() {
  const content = postText.value.trim();
  if (!content) {
    postText.style.borderBottom = '2px solid #cc1016';
    postText.placeholder = 'Tuliskan sesuatu terlebih dahulu...';
    setTimeout(() => { postText.style.borderBottom = ''; }, 2000);
    return;
  }

  // Create new post
  const feed = document.getElementById('postsFeed');
  const now = 'Baru saja';

  const postHTML = `
    <div class="card post-card" style="animation: fadeIn 0.3s ease">
      <div class="post-header">
        <img src="https://i.pravatar.cc/48?img=12" alt="avatar" />
        <div>
          <strong>Abyan Rahman Al...</strong>
          <p>Informatics Engineering Student at Telkom University Purwokerto</p>
          <span class="post-time">${now} · <i class="fa fa-globe"></i></span>
        </div>
        <button class="more-btn" onclick="togglePostMenu(this)"><i class="fa fa-ellipsis-h"></i></button>
        <div class="post-menu">
          <a href="#"><i class="fa fa-trash"></i> Hapus postingan</a>
          <a href="#"><i class="fa fa-edit"></i> Edit postingan</a>
        </div>
      </div>
      <div class="post-content">
        <p>${escapeHtml(content).replace(/\n/g, '<br/>')}</p>
      </div>
      <div class="post-stats">
        <span><i class="fa fa-thumbs-up" style="color:#0a66c2"></i> 0</span>
      </div>
      <hr />
      <div class="post-actions-bar">
        <button class="react-btn" onclick="toggleLike(this)"><i class="fa fa-thumbs-up"></i> Suka</button>
        <button class="react-btn" onclick="openComment(this)"><i class="fa fa-comment"></i> Komentar</button>
        <button class="react-btn"><i class="fa fa-share"></i> Bagikan</button>
        <button class="react-btn"><i class="fa fa-paper-plane"></i> Kirim</button>
      </div>
      <div class="comment-box" style="display:none">
        <img src="https://i.pravatar.cc/32?img=12" alt="me" />
        <input type="text" placeholder="Tambahkan komentar..." onkeydown="submitComment(event, this)" />
      </div>
    </div>
  `;

  feed.insertAdjacentHTML('afterbegin', postHTML);
  closePostModal();
  showToast('Postingan berhasil dibagikan! 🎉');
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ===== LIKE BUTTON =====
function toggleLike(btn) {
  const isLiked = btn.classList.contains('liked');
  btn.classList.toggle('liked');
  btn.innerHTML = isLiked
    ? '<i class="fa fa-thumbs-up"></i> Suka'
    : '<i class="fa fa-thumbs-up"></i> Suka';

  // Update stats
  const postCard = btn.closest('.post-card');
  const statsEl = postCard.querySelector('.post-stats span');
  const match = statsEl.textContent.match(/(\d+)/);
  if (match) {
    const count = parseInt(match[1]);
    const newCount = isLiked ? count - 1 : count + 1;
    statsEl.innerHTML = `<i class="fa fa-thumbs-up" style="color:#0a66c2"></i> ${newCount}`;
  }
}

// ===== COMMENT =====
function openComment(btn) {
  const postCard = btn.closest('.post-card');
  const commentBox = postCard.querySelector('.comment-box');
  const isVisible = commentBox.style.display !== 'none';
  commentBox.style.display = isVisible ? 'none' : 'flex';
  if (!isVisible) commentBox.querySelector('input').focus();
}

function submitComment(event, input) {
  if (event.key === 'Enter' && input.value.trim()) {
    const text = input.value.trim();
    const postCard = input.closest('.post-card');
    const commentBox = postCard.querySelector('.comment-box');

    // Add comment bubble above input
    const commentEl = document.createElement('div');
    commentEl.style.cssText = 'display:flex;gap:8px;align-items:flex-start;margin-top:10px;animation:fadeIn 0.2s ease';
    commentEl.innerHTML = `
      <img src="https://i.pravatar.cc/32?img=12" alt="me" style="width:32px;height:32px;border-radius:50%;object-fit:cover;flex-shrink:0;" />
      <div style="background:#f3f2ef;border-radius:8px;padding:8px 12px;font-size:13px;line-height:1.4;max-width:85%">
        <strong style="display:block;font-size:13px">Abyan Rahman Al...</strong>
        ${escapeHtml(text)}
      </div>
    `;
    commentBox.parentNode.insertBefore(commentEl, commentBox);
    input.value = '';

    // Update comment count
    const statsEl = postCard.querySelector('.post-stats span');
    const countMatch = statsEl.textContent.match(/(\d+)\s*komentar/);
    if (countMatch) {
      const newCount = parseInt(countMatch[1]) + 1;
      statsEl.innerHTML = statsEl.innerHTML.replace(/\d+\s*komentar/, `${newCount} komentar`);
    }
  }
}

// ===== POST MENU =====
function togglePostMenu(btn) {
  const menu = btn.nextElementSibling;
  const isOpen = menu.classList.contains('show');

  // Close all open menus
  document.querySelectorAll('.post-menu.show').forEach(m => m.classList.remove('show'));

  if (!isOpen) {
    menu.classList.add('show');
    event.stopPropagation();
  }
}

// ===== MESSAGE POPUP =====
const msgPopup = document.getElementById('msgPopup');
const msgBtn = document.getElementById('msgBtn');

msgBtn.addEventListener('click', (e) => {
  e.preventDefault();
  msgPopup.classList.toggle('hide');
});

function closeMsgPopup() {
  msgPopup.classList.add('hide');
}

function sendMsg(event) {
  if (event.key === 'Enter') {
    sendMsgBtn();
  }
}

function sendMsgBtn() {
  const input = document.getElementById('msgInput');
  const text = input.value.trim();
  if (!text) return;

  const msgBody = document.getElementById('msgBody');
  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble outgoing';
  bubble.style.animation = 'fadeIn 0.2s ease';
  bubble.textContent = text;
  msgBody.appendChild(bubble);
  msgBody.scrollTop = msgBody.scrollHeight;
  input.value = '';

  // Simulate reply after delay
  setTimeout(() => {
    const replies = [
      'Oke, sip! 👍',
      'Wah, keren banget!',
      'Makasih infonya ya!',
      'Sama-sama! 😊',
      'Mantap, sukses terus!'
    ];
    const reply = document.createElement('div');
    reply.className = 'msg-bubble incoming';
    reply.style.animation = 'fadeIn 0.2s ease';
    reply.textContent = replies[Math.floor(Math.random() * replies.length)];
    msgBody.appendChild(reply);
    msgBody.scrollTop = msgBody.scrollHeight;
  }, 1200);
}

// ===== VISITOR STATS =====
const visitorBtn = document.getElementById('visitorBtn');
visitorBtn.addEventListener('click', () => {
  showToast('7 orang mengunjungi profil Anda minggu ini 👀');
});

// ===== NEWS SHOW MORE =====
const showMoreNews = document.getElementById('showMoreNews');
const newsList = document.getElementById('newsList');
let newsExpanded = false;

const extraNews = [
  { title: 'Tech layoffs slow as AI hiring surges...', time: '4 jam yang lalu · 421 pembaca' },
  { title: 'Indonesia startup funding hits record high...', time: '5 jam yang lalu · 318 pembaca' },
  { title: 'Remote work policies shift globally...', time: '6 jam yang lalu · 289 pembaca' },
];

showMoreNews.addEventListener('click', () => {
  if (!newsExpanded) {
    extraNews.forEach(news => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${news.title}</strong><span>${news.time}</span>`;
      newsList.appendChild(li);
    });
    showMoreNews.innerHTML = 'Tampilkan lebih sedikit <i class="fa fa-chevron-up"></i>';
    newsExpanded = true;
  } else {
    // Remove extra items
    const items = newsList.querySelectorAll('li');
    items.forEach((item, idx) => {
      if (idx >= 5) item.remove();
    });
    showMoreNews.innerHTML = 'Tampilkan berita lainnya <i class="fa fa-chevron-down"></i>';
    newsExpanded = false;
  }
});

// ===== TOAST NOTIFICATION =====
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    background: #333;
    color: #fff;
    padding: 12px 24px;
    border-radius: 4px;
    font-size: 14px;
    z-index: 9999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    animation: fadeIn 0.3s ease;
    white-space: nowrap;
  `;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ===== NAV ACTIVE HIGHLIGHT =====
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', function(e) {
    if (this.id === 'msgBtn' || this.id === 'notifBtn' || this.id === 'profileNavBtn') return;
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    this.classList.add('active');
  });
});

// ===== PUZZLE CARDS =====
document.querySelectorAll('.puzzle-item').forEach(item => {
  item.addEventListener('click', () => {
    const name = item.querySelector('strong').textContent;
    showToast(`Membuka puzzle: ${name} 🧩`);
  });
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePostModal();
    profileDropdown.classList.remove('show');
    notifDropdown.classList.remove('show');
  }
});