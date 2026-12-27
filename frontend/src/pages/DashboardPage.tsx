import { Post, FacebookPage } from '../types';

interface Props {
  posts: Post[];
  pages: FacebookPage[];
}

export function DashboardPage({ posts, pages }: Props) {
  const scheduled = posts.filter((p) => p.status === 'scheduled').length;
  const drafts = posts.filter((p) => p.status === 'draft').length;
  const published = posts.filter((p) => p.status === 'published').length;

  const cards = [
    { label: 'إجمالي المنشورات', value: posts.length, color: 'text-sky-400' },
    { label: 'مجدولة للنشر', value: scheduled, color: 'text-amber-400' },
    { label: 'مسودات', value: drafts, color: 'text-slate-300' },
    { label: 'تم نشرها', value: published, color: 'text-emerald-400' },
    { label: 'الصفحات المرتبطة', value: pages.length, color: 'text-violet-400' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">لوحة البيانات</h2>
        <p className="text-sm text-slate-400">ملخص سريع لحالة المنشورات والصفحات المرتبطة</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="text-xs text-slate-400 mb-2">{c.label}</div>
            <div className={`text-3xl font-extrabold ${c.color}`}>{c.value}</div>
          </div>
        ))}
      </div>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
        <h3 className="font-bold mb-3">أحدث المنشورات</h3>
        <div className="space-y-3">
          {posts.slice(0, 5).map((p) => (
            <div key={p.id} className="border border-slate-800 rounded-xl p-3 flex justify-between gap-4">
              <div>
                <div className="text-xs text-emerald-400 font-semibold">{p.page_name || `صفحة #${p.page_id}`}</div>
                <div className="text-sm mt-1 whitespace-pre-line">{p.content}</div>
              </div>
              <div className="text-left shrink-0">
                <span className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-300">{p.status}</span>
                <div className="text-xs text-slate-400 mt-2">{p.scheduled_at.replace('T', ' ')}</div>
              </div>
            </div>
          ))}
          {posts.length === 0 && <div className="text-sm text-slate-400">لا توجد منشورات بعد.</div>}
        </div>
      </div>
    </div>
  );
}
