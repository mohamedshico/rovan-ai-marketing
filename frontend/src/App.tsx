import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardPage } from './pages/DashboardPage';
import { GeneratorPage } from './pages/GeneratorPage';
import { CalendarPage } from './pages/CalendarPage';
import { PagesManagerPage } from './pages/PagesManagerPage';
import { SettingsPage } from './pages/SettingsPage';
import { FacebookPage, Post } from './types';
import {
  DEMO_MODE,
  deletePost,
  getPages,
  getPosts,
  savePage,
  savePost,
  updatePost,
} from './services/api';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [posts, setPosts] = useState<Post[]>([]);
  const [pages, setPages] = useState<FacebookPage[]>([]);

  useEffect(() => {
    getPages().then(setPages);
    getPosts().then(setPosts);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar activeTab={activeTab} onSelect={setActiveTab} />
      <main className="flex-1 p-6 overflow-auto">
        {DEMO_MODE && (
          <div className="mb-4 text-xs bg-amber-500/10 border border-amber-500/30 text-amber-300 px-4 py-2 rounded-xl">
            وضع المعاينة التجريبي (Demo Mode) مفعّل — البيانات تُحفظ مؤقتاً في المتصفح حتى تربط Hostinger API.
          </div>
        )}
        {activeTab === 'dashboard' && <DashboardPage posts={posts} pages={pages} />}
        {activeTab === 'generator' && (
          <GeneratorPage
            pages={pages}
            posts={posts}
            onAddPost={async (post) => setPosts(await savePost(post))}
            onDeletePost={async (id) => setPosts(await deletePost(id))}
            onUpdateStatus={async (id, status) => setPosts(await updatePost(id, { status }))}
          />
        )}
        {activeTab === 'calendar' && <CalendarPage posts={posts} />}
        {activeTab === 'pages' && (
          <PagesManagerPage
            pages={pages}
            onAddPage={async (page) => setPages(await savePage(page))}
          />
        )}
        {activeTab === 'settings' && <SettingsPage />}
      </main>
    </div>
  );
}

export default App;
