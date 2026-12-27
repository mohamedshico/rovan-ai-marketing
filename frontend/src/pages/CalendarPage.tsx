import { Post } from '../types';

interface Props {
  posts: Post[];
}

export function CalendarPage({ posts }: Props) {
  const grouped: Record<string, Post[]> = {};
  posts.forEach((p) => {
    const day = p.scheduled_at.slice(0, 10);
    if (!grouped[day]) grouped[day] = [];
    grouped[day].push(p);
  });

  const days = Object.keys(grouped).sort();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">التقويم اليومي للمنشورات</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {days.map((day) => (
          <div key={day} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="font-bold text-emerald-400">{day}</span>
              <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full">
                {grouped[day].length} منشور
              </span>
            </div>
            {grouped[day].map((p) => (
              <div key={p.id} className="bg-slate-950 rounded-xl p-3 text-xs space-y-1">
                <div className="text-slate-400">{p.scheduled_at.slice(11, 16)} — {p.page_name}</div>
                <div className="text-slate-200 line-clamp-2">{p.content}</div>
              </div>
            ))}
          </div>
        ))}
        {days.length === 0 && <div className="text-slate-400 text-sm">لا توجد منشورات مجدولة في التقويم.</div>}
      </div>
    </div>
  );
}
