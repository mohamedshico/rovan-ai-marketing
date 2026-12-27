import { Calendar, LayoutDashboard, Settings, Sparkles, Share2 } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onSelect: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'لوحة البيانات', icon: LayoutDashboard },
  { id: 'generator', label: 'توليد وجدولة المنشورات', icon: Sparkles },
  { id: 'calendar', label: 'التقويم اليومي', icon: Calendar },
  { id: 'pages', label: 'صفحات فيسبوك', icon: Share2 },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
];

export function Sidebar({ activeTab, onSelect }: SidebarProps) {
  return (
    <aside className="w-64 shrink-0 bg-slate-900 border-l border-slate-800 p-4 flex flex-col gap-2 min-h-screen">
      <div className="mb-6 px-2">
        <h1 className="text-xl font-extrabold text-emerald-400">ROVAN AI</h1>
        <p className="text-xs text-slate-400">إدارة وتسويق السوشيال ميديا</p>
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
              active
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
