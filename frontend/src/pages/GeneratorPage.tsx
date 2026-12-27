import { useState } from 'react';
import { FacebookPage, Post } from '../types';
import { generateDraftPosts } from '../services/api';

interface Props {
  pages: FacebookPage[];
  posts: Post[];
  onAddPost: (post: Omit<Post, 'id' | 'created_at'>) => Promise<void>;
  onDeletePost: (id: number) => Promise<void>;
  onUpdateStatus: (id: number, status: Post['status']) => Promise<void>;
}

export function GeneratorPage({ pages, posts, onAddPost, onDeletePost, onUpdateStatus }: Props) {
  const [idea, setIdea] = useState('');
  const [count, setCount] = useState(3);
  const [pageId, setPageId] = useState(pages[0]?.id || 1);
  const [scheduledAt, setScheduledAt] = useState(new Date().toISOString().slice(0, 16));
  const [drafts, setDrafts] = useState<string[]>([]);

  const handleGenerate = () => {
    if (!idea.trim()) return;
    setDrafts(generateDraftPosts(idea.trim(), count));
  };

  const handleSave = async (content: string, status: Post['status']) => {
    await onAddPost({ page_id: pageId, idea, content, scheduled_at: scheduledAt, status });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">توليد وجدولة المنشورات بالذكاء الاصطناعي</h2>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="text-xs text-slate-400 block mb-1">فكرة المنشور</label>
          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            rows={2}
            placeholder="مثال: عرض خاص على شقق التجمع بمقدم 10% وتقسيط 7 سنوات"
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">عدد المنشورات</label>
          <input
            type="number"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">الصفحة المستهدفة</label>
          <select
            value={pageId}
            onChange={(e) => setPageId(Number(e.target.value))}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm"
          >
            {pages.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">موعد النشر المقترح</label>
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={handleGenerate}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-2.5 rounded-xl transition"
          >
            توليد المنشورات الآن
          </button>
        </div>
      </div>

      {drafts.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-bold">المنشورات المولدة (قابلة للتعديل والحفظ)</h3>
          {drafts.map((d, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
              <textarea
                value={d}
                onChange={(e) => {
                  const copy = [...drafts];
                  copy[idx] = e.target.value;
                  setDrafts(copy);
                }}
                rows={3}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-sm"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleSave(d, 'scheduled')}
                  className="px-4 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold"
                >
                  حفظ وجدولة
                </button>
                <button
                  onClick={() => handleSave(d, 'draft')}
                  className="px-4 py-1.5 rounded-lg bg-slate-700 text-white text-xs font-bold"
                >
                  حفظ كمسودة
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <h3 className="font-bold">كل المنشورات المحفوظة ({posts.length})</h3>
        {posts.map((p) => (
          <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="text-emerald-400 font-semibold">{p.page_name || `صفحة #${p.page_id}`}</span>
              <span>{p.scheduled_at.replace('T', ' ')}</span>
            </div>
            <p className="text-sm whitespace-pre-line">{p.content}</p>
            <div className="flex gap-2 items-center mt-1">
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800">{p.status}</span>
              {p.status !== 'scheduled' && (
                <button
                  onClick={() => onUpdateStatus(p.id, 'scheduled')}
                  className="text-xs text-amber-400 hover:underline"
                >
                  تحويل لمجدول
                </button>
              )}
              <button
                onClick={() => onDeletePost(p.id)}
                className="text-xs text-rose-400 hover:underline mr-auto"
              >
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
