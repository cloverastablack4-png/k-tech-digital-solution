'use client';

import { createContext, useCallback, useContext, useState } from 'react';
import AIcon from './AIcon';

type Ctx = { notify: (msg: string, err?: boolean) => void; ask: (title: string, text: string, ok?: string) => Promise<boolean> };
const C = createContext<Ctx>({ notify: () => {}, ask: async () => false });
export const useAdmin = () => useContext(C);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ msg: string; err?: boolean } | null>(null);
  const [dlg, setDlg] = useState<{ title: string; text: string; ok: string; res: (v: boolean) => void } | null>(null);

  const notify = useCallback((msg: string, err?: boolean) => {
    setToast({ msg, err });
    setTimeout(() => setToast(null), err ? 5000 : 2600);
  }, []);
  const ask = useCallback((title: string, text: string, ok = 'Delete') => new Promise<boolean>((res) => setDlg({ title, text, ok, res })), []);
  const close = (v: boolean) => { dlg?.res(v); setDlg(null); };

  return (
    <C.Provider value={{ notify, ask }}>
      {children}
      {toast && <div className={`ad-toast${toast.err ? ' er' : ''}`}><AIcon n={toast.err ? 'x' : 'check'} s={16} />{toast.msg}</div>}
      {dlg && (
        <>
          <div className="ad-ov" style={{ zIndex: 105 }} onClick={() => close(false)} />
          <div className="ad-cf">
            <div className="ad-cfb" role="alertdialog">
              <h3>{dlg.title}</h3>
              <p>{dlg.text}</p>
              <div>
                <button className="ad-btn gho" onClick={() => close(false)}>Cancel</button>
                <button className="ad-btn dan" onClick={() => close(true)}>{dlg.ok}</button>
              </div>
            </div>
          </div>
        </>
      )}
    </C.Provider>
  );
}
