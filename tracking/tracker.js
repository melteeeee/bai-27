/* YooBook – bộ thu sự kiện ẩn danh (Supabase).
 * Cách dùng: đặt trước </body> trong trang bài học:
 *   <script src="tracking/tracker.js"></script>
 *   <script>
 *     YBTrack.init({ lesson:'Bài 27', enabled:true });
 *     YBTrack.track('step_view', { step:2 }, 2);
 *   </script>
 * Chỉ bật (enabled:true) khi nhà trường/phụ huynh đã đồng ý.
 * Không thu họ tên, email, lớp, trường: chỉ dùng sid ngẫu nhiên.
 */
(function () {
  'use strict';

  // ---- Cấu hình: điền sau khi tạo project Supabase ----
  // URL dạng https://xxxx.supabase.co ; anon key là khoá công khai (không phải service_role).
  const CONFIG = {
    url: 'https://jikyscyyptotmqsgaafj.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imppa3lzY3l5cHRvdG1xc2dhYWZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MDEwNjcsImV4cCI6MjExMjM3NzA2N30.8_CrmrnPxrG-7T47Tl1r-iE-9suBOgSblFgawqo40dE',
    table: 'events',
    flushEvery: 10000,   // ms
    maxBatch: 50,
    maxQueue: 500        // tránh tràn bộ nhớ khi mất mạng lâu
  };

  const SID_KEY = 'yb_sid';
  let lesson = '';
  let enabled = false;
  let queue = [];
  let timer = null;

  function makeSid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  }

  function getSid() {
    try {
      let sid = localStorage.getItem(SID_KEY);
      if (!sid) {
        sid = makeSid();
        localStorage.setItem(SID_KEY, sid);
      }
      return sid;
    } catch (e) {
      // Trình duyệt chặn localStorage: dùng ID tạm theo phiên.
      return makeSid();
    }
  }

  function deviceType() {
    return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
  }

  function clip(s, n) {
    return String(s == null ? '' : s).slice(0, n);
  }

  // Gửi một lô bản ghi. keepalive giúp gửi kịp khi người dùng rời trang.
  function send(rows) {
    if (!rows.length || CONFIG.url.indexOf('YOUR-') !== -1) return Promise.resolve();
    return fetch(CONFIG.url + '/rest/v1/' + CONFIG.table, {
      method: 'POST',
      keepalive: true,
      headers: {
        'apikey': CONFIG.anonKey,
        'Authorization': 'Bearer ' + CONFIG.anonKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(rows)
    }).catch(function () {
      // Lỗi mạng: trả lại hàng đợi để thử lại lần sau.
      queue = rows.concat(queue).slice(0, CONFIG.maxQueue);
    });
  }

  function flush() {
    if (!queue.length) return;
    const batch = queue.splice(0, CONFIG.maxBatch);
    send(batch).then(function () {
      if (queue.length) flush();
    });
  }

  function track(event, data, step) {
    if (!enabled) return;
    if (queue.length >= CONFIG.maxQueue) queue.shift();
    queue.push({
      sid: getSid(),
      lesson: clip(lesson, 80),
      step: typeof step === 'number' ? step : null,
      event: clip(event, 40),
      device: deviceType(),
      client_ts: new Date().toISOString(),
      data: data || {}
    });
  }

  // ---- Nhật ký thao tác (mức 1) ----
  // Ghi: bấm nút/đáp án, đổi giá trị chọn (select, range, radio, checkbox),
  // kéo thả có data-track-drag, thời gian ở trang.
  // Không ghi: nội dung gõ phím, ô văn bản tự do, vị trí chuột.
  const t0 = Date.now();
  const lastAt = {};

  // Mỗi loại sự kiện có giới hạn riêng: tối đa 2 lần mỗi giây.
  function throttled(kind) {
    const now = Date.now();
    if (now - (lastAt[kind] || 0) < 500) return true;
    lastAt[kind] = now;
    return false;
  }

  function label(el) {
    const text = el.getAttribute('aria-label') || el.textContent || el.tagName;
    return clip(String(text).replace(/\s+/g, ' ').trim(), 40);
  }

  function autoTrack() {
    document.addEventListener('click', function (e) {
      const el = e.target && e.target.closest && e.target.closest('[data-track], button, a, select, [role="button"]');
      if (!el || throttled('click')) return;
      const id = el.getAttribute('data-track') || el.id || el.tagName.toLowerCase();
      track('click', { id: clip(id, 40), label: label(el) });
    }, true);

    document.addEventListener('change', function (e) {
      const el = e.target;
      const isChoice = el.tagName === 'SELECT' ||
        (el.tagName === 'INPUT' && ['range', 'radio', 'checkbox'].indexOf(el.type) !== -1);
      if (!isChoice || throttled('change')) return;
      const id = el.getAttribute('data-track') || el.id || el.name || el.tagName.toLowerCase();
      track('change', { id: clip(id, 40), value: clip(el.value, 40) });
    }, true);

    document.addEventListener('pointerup', function (e) {
      const el = e.target && e.target.closest && e.target.closest('[data-track-drag]');
      if (!el || throttled('drag')) return;
      track('drag_end', { id: clip(el.getAttribute('data-track-drag'), 40) });
    }, true);
  }

  function init(opts) {
    opts = opts || {};
    lesson = opts.lesson || document.title || '';
    enabled = opts.enabled === true;
    if (!enabled) return;

    track('lesson_open', { path: clip(location.pathname, 200) });
    autoTrack();
    timer = setInterval(flush, CONFIG.flushEvery);

    // Khi người dùng rời trang hoặc ẩn tab, gửi nốt phần còn lại.
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flush();
    });
    window.addEventListener('pagehide', function () {
      track('page_time', { sec: Math.round((Date.now() - t0) / 1000) });
      flush();
    });
  }

  window.YBTrack = { init: init, track: track, flush: flush };
})();
