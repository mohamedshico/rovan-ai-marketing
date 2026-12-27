import { useState } from 'react';
import { FacebookPage } from '../types';

interface Props {
  pages: FacebookPage[];
  onAddPage: (page: Omit<FacebookPage, 'id'>) => Promise<void>;
}

export function PagesManagerPage({ pages, onAddPage }: Props) {
  const [name, setName] = useState('');
  const [fbPageId, setFbPageId] = useState('');
  const [accessToken, setAccessToken] = useState('');

  const submit = async () => {
    if (!name.trim() || !fbPageId.trim()) return;
    await onAddPage({ name: name.trim(), fb_page_id: fbPageId.trim(), access_token: accessToken.trim(), active: true });
    setName('');
    setFbPageId('');
    setAccessToken('');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">صفحات فيسبوك للعملاء</h2>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسم الصفحة" className="bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        <input value={fbPageId} onChange={(e) => setFbPageId(e.target.value)} placeholder="Facebook Page ID" className="bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        <input value={accessToken} onChange={(e) => setAccessToken(e.target.value)} placeholder="Access Token" className="bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        <button onClick={submit} className="md:col-span-3 bg-emerald-500 text-slate-950 font-bold py-2.5 rounded-xl">إضافة صفحة</button>
      </div>
      <div className="space-y-3">
        {pages.map((p) => (
          <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex justify-between items-center">
            <div>
              <div className="font-bold">{p.name}</div>
              <div className="text-xs text-slate-400">ID: {p.fb_page_id}</div>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300">نشطة</span>
          </div>
        ))}
      </div>
    </div>
  );
}
