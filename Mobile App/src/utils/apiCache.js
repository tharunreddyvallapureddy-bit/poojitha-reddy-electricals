const CACHE_PREFIX = 'pre_cache_v1_';

export const getCached = (key) => {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.data ?? null;
  } catch {
    return null;
  }
};

export const setCached = (key, data) => {
  try {
    localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ ts: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors
  }
};

export const removeCached = (key) => {
  try {
    localStorage.removeItem(CACHE_PREFIX + key);
  } catch {
    // Ignore
  }
};

const isTokenValid = (token) => {
  if (!token || typeof token !== 'string') return false;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const payload = JSON.parse(atob(parts[1]));
    if (payload.exp && payload.exp * 1000 <= Date.now()) return false;
    return true;
  } catch {
    return false;
  }
};

/**
 * Fires immediately on app launch:
 * 1. Wakes up the Render backend if cold-sleeping.
 * 2. Prefetches approved reviews + active user/admin datasets in parallel into localStorage
 *    so navigating to any tab renders cached data in 0ms.
 */
export const warmupAndPrefetch = (API_URL) => {
  const tasks = [];

  // 1. Wake up backend & prefetch public approved reviews
  tasks.push(
    fetch(`${API_URL}/api/reviews`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data)) setCached('approved_reviews', data);
      })
      .catch(() => {})
  );

  // 2. Prefetch customer bookings & profile if logged in
  const userToken = localStorage.getItem('userToken');
  const savedUserRaw = localStorage.getItem('user');
  if (isTokenValid(userToken) && savedUserRaw) {
    try {
      const userObj = JSON.parse(savedUserRaw);
      const userKey = userObj?._id || userObj?.id || userObj?.email || 'default';
      const headers = { Authorization: `Bearer ${userToken}` };

      tasks.push(
        fetch(`${API_URL}/api/bookings/mybookings`, { headers })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (Array.isArray(data)) setCached(`mybookings_${userKey}`, data);
          })
          .catch(() => {})
      );

      tasks.push(
        fetch(`${API_URL}/api/auth/user/profile`, { headers })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => {
            if (data && !data.message) setCached(`user_profile_${userKey}`, data);
          })
          .catch(() => {})
      );
    } catch {
      // Ignore parse errors
    }
  }

  // 3. Prefetch admin datasets in parallel if logged in as admin
  const adminToken = localStorage.getItem('adminToken');
  if (isTokenValid(adminToken)) {
    const headers = { Authorization: `Bearer ${adminToken}` };
    tasks.push(
      fetch(`${API_URL}/api/bookings`, { headers })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (Array.isArray(data)) setCached('admin_bookings', data);
        })
        .catch(() => {}),
      fetch(`${API_URL}/api/reviews/pending`, { headers })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (Array.isArray(data)) setCached('admin_reviews', data);
        })
        .catch(() => {}),
      fetch(`${API_URL}/api/messages`, { headers })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (Array.isArray(data)) setCached('admin_messages', data);
        })
        .catch(() => {})
    );
  }

  return Promise.allSettled(tasks);
};
