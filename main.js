// ============================================
// 湘南サーフダッシュボード - メインJS
// ============================================

// 現在時刻を表示
function updateTime() {
  const now = new Date();
  const opts = {
    timeZone: 'Asia/Tokyo',
    month: 'numeric',
    day: 'numeric',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
  };
  const timeStr = now.toLocaleString('ja-JP', opts);
  const el = document.getElementById('updateTime');
  if (el) el.textContent = `📅 ${timeStr} 現在`;
}

updateTime();
setInterval(updateTime, 60000);

// ============ ポイントフィルター ============
const filterBtns = document.querySelectorAll('.filter-btn');
const pointCards = document.querySelectorAll('.point-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // アクティブ状態切り替え
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    pointCards.forEach(card => {
      if (filter === 'all' || card.dataset.area === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'none';
        // reflow
        void card.offsetWidth;
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ============ Windyマップ切り替え ============
const windyMapOverlays = {
  waves: {
    overlay: 'waves',
    label: '波',
  },
  wind: {
    overlay: 'wind',
    label: '風',
  },
  rain: {
    overlay: 'rain',
    label: '雨',
  },
};

function switchMap(type) {
  const map = document.getElementById('windyMap');
  if (!map) return;

  const overlay = windyMapOverlays[type]?.overlay || 'waves';
  const src = `https://embed.windy.com/embed2.html?lat=35.338&lon=139.418&detailLat=35.338&detailLon=139.418&width=100%&height=100%&zoom=10&level=surface&overlay=${overlay}&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=&type=map&location=coordinates&detail=true&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1`;
  map.src = src;

  // ボタン状態更新
  document.querySelectorAll('.map-ctrl-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`btn${type.charAt(0).toUpperCase() + type.slice(1)}`);
  if (activeBtn) activeBtn.classList.add('active');
}

// ============ スクロールアニメーション ============
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// セクションをフェードインで表示
document.querySelectorAll('.section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(24px)';
  section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(section);
});
