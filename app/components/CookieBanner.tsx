"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisible(!stored);
  }, []);

  const handleChoice = (value: "all" | "essential") => {
    window.localStorage.setItem(STORAGE_KEY, value);
    document.documentElement.dataset.cookieConsent = value;
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-inner">
        <p>
          このサイトでは解析と快適な表示のためCookieを使用します。詳細は
          <Link href="/privacy">プライバシーポリシー</Link>をご覧ください。
        </p>
        <div className="cookie-actions">
          <button onClick={() => handleChoice("essential")}>必要のみ</button>
          <button className="primary" onClick={() => handleChoice("all")}>
            すべて許可
          </button>
        </div>
      </div>
    </div>
  );
}
