import { useEffect, useState } from 'react';
import { AppSettings } from '../types';
import { getSettings, saveSettings } from '../services/api';

export function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>({
    site_name: 'ROVAN AI Marketing',
    site_password: '',
    ai_api_key: '',
    default_publish_time: '14:00',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  const handleSave = async () => {
    await saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-2xl font-bold">إعدادات الموقع</h2>
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div>
          <label className="text-xs text-slate-400 block mb-1">اسم المنصة</label>
          <input value={settings.site_name} onChange={(e) => setSettings({ ...settings, site_name: e.target.value })} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">كلمة المرور (اختياري)</label>
          <input type="password" value={settings.site_password} onChange={(e) => setSettings({ ...settings, site_password: e.target.value })} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">مفتاح الذكاء الاصطناعي (API Key)</label>
          <input value={settings.ai_api_key} onChange={(e) => setSettings({ ...settings, ai_api_key: e.target.value })} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        </div>
        <div>
          <label className="text-xs text-slate-400 block mb-1">الوقت الافتراضي للنشر</label>
          <input type="time" value={settings.default_publish_time} onChange={(e) => setSettings({ ...settings, default_publish_time: e.target.value })} className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-sm" />
        </div>
        <button onClick={handleSave} className="bg-emerald-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl">
          حفظ الإعدادات
        </button>
        {saved && <span className="text-xs text-emerald-400 mr-3">تم الحفظ بنجاح!</span>}
      </div>
    </div>
  );
}
