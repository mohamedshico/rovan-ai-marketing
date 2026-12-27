import { AppSettings, FacebookPage, Post } from '../types';

// عند العرض على GitHub Pages اتركها true
// وعند الربط مع Hostinger غيّرها إلى false وضع رابط الـ API
export const DEMO_MODE = true;
export const API_BASE_URL = 'https://yourdomain.com/api/api';

const STORAGE_KEYS = {
  posts: 'rovan_posts_v1',
  pages: 'rovan_pages_v1',
  settings: 'rovan_settings_v1',
};

const defaultPages: FacebookPage[] = [
  { id: 1, name: 'شركة دريم هوم للتطوير العقاري', fb_page_id: '100200300401', access_token: 'EAAG...demo', active: true },
  { id: 2, name: 'الماسة للاستثمار العقاري', fb_page_id: '100200300402', access_token: 'EAAG...demo', active: true },
  { id: 3, name: 'نيو هاوس للتسويق العقاري', fb_page_id: '100200300403', access_token: 'EAAG...demo', active: true },
];

const today = new Date().toISOString().slice(0, 10);
const defaultPosts: Post[] = [
  {
    id: 1,
    page_id: 1,
    page_name: defaultPages[0].name,
    idea: 'عرض شقة دوبلكس بالتقسيط',
    content: 'امتلك شقتك الدوبلكس الآن في أرقى موقع بمقدم 10% وتقسيط حتى 7 سنوات. تواصل معنا الآن لمعاينة الوحدة!',
    scheduled_at: `${today}T14:00`,
    status: 'scheduled',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    page_id: 2,
    page_name: defaultPages[1].name,
    idea: 'فرصة استثمارية في الأراضي الزراعية',
    content: 'استثمر في المستقبل مع أراضي زراعية كاملة المرافق والآبار. عائد مضمون وأوراق رسمية 100%.',
    scheduled_at: `${today}T18:30`,
    status: 'draft',
    created_at: new Date().toISOString(),
  },
];

const defaultSettings: AppSettings = {
  site_name: 'ROVAN AI Marketing',
  site_password: '',
  ai_api_key: '',
  default_publish_time: '14:00',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export async function getPages(): Promise<FacebookPage[]> {
  if (DEMO_MODE) return readLocal(STORAGE_KEYS.pages, defaultPages);
  const res = await fetch(`${API_BASE_URL}/pages.php`);
  return res.json();
}

export async function savePage(page: Omit<FacebookPage, 'id'>): Promise<FacebookPage[]> {
  if (DEMO_MODE) {
    const pages = readLocal(STORAGE_KEYS.pages, defaultPages);
    const next = [...pages, { ...page, id: Date.now() }];
    writeLocal(STORAGE_KEYS.pages, next);
    return next;
  }
  await fetch(`${API_BASE_URL}/pages.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(page),
  });
  return getPages();
}

export async function getPosts(): Promise<Post[]> {
  if (DEMO_MODE) return readLocal(STORAGE_KEYS.posts, defaultPosts);
  const res = await fetch(`${API_BASE_URL}/posts.php`);
  return res.json();
}

export async function savePost(post: Omit<Post, 'id' | 'created_at'>): Promise<Post[]> {
  if (DEMO_MODE) {
    const posts = readLocal(STORAGE_KEYS.posts, defaultPosts);
    const pages = readLocal(STORAGE_KEYS.pages, defaultPages);
    const pageName = pages.find((p) => p.id === post.page_id)?.name || '';
    const next: Post[] = [
      { ...post, id: Date.now(), page_name: pageName, created_at: new Date().toISOString() },
      ...posts,
    ];
    writeLocal(STORAGE_KEYS.posts, next);
    return next;
  }
  await fetch(`${API_BASE_URL}/posts.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  });
  return getPosts();
}

export async function updatePost(id: number, patch: Partial<Post>): Promise<Post[]> {
  if (DEMO_MODE) {
    const posts = readLocal(STORAGE_KEYS.posts, defaultPosts);
    const next = posts.map((p) => (p.id === id ? { ...p, ...patch } : p));
    writeLocal(STORAGE_KEYS.posts, next);
    return next;
  }
  await fetch(`${API_BASE_URL}/posts.php?id=${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
  return getPosts();
}

export async function deletePost(id: number): Promise<Post[]> {
  if (DEMO_MODE) {
    const posts = readLocal(STORAGE_KEYS.posts, defaultPosts);
    const next = posts.filter((p) => p.id !== id);
    writeLocal(STORAGE_KEYS.posts, next);
    return next;
  }
  await fetch(`${API_BASE_URL}/posts.php?id=${id}`, { method: 'DELETE' });
  return getPosts();
}

export async function getSettings(): Promise<AppSettings> {
  if (DEMO_MODE) return readLocal(STORAGE_KEYS.settings, defaultSettings);
  const res = await fetch(`${API_BASE_URL}/settings.php`);
  return res.json();
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  if (DEMO_MODE) {
    writeLocal(STORAGE_KEYS.settings, settings);
    return;
  }
  await fetch(`${API_BASE_URL}/settings.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
}

export function generateDraftPosts(idea: string, count: number): string[] {
  const templates = [
    `✨ ${idea}\n\nفرصة حقيقية لا تُفوَّت! تواصل معنا الآن لمعرفة كافة التفاصيل والأسعار المتاحة.\n#تسويق #عروض #فرصة`,
    `هل تبحث عن الأفضل؟ ${idea} أصبح الآن متاحاً بأفضل التسهيلات.\nارسل رسالة الآن وسيتواصل معك فريقنا فوراً.`,
    `🚀 الجديد وصل: ${idea}\nجودة عالية وأسعار تنافسية تناسب احتياجاتك. احجز مكانك اليوم!`,
    `لا تؤجل قرارك! ${idea} بخطط مرنة ودعم كامل من البداية حتى الاستلام.\nللتفاصيل تواصل معنا عبر رسائل الصفحة.`,
    `عرض خاص لفترة محدودة على: ${idea}\nاستفد بالخصم الحصري الآن قبل انتهاء المدة.`,
  ];
  return Array.from({ length: count }, (_, i) => templates[i % templates.length]);
}
