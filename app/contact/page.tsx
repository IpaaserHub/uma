"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Script from "next/script";

type FormState = {
  name: string;
  email: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle"
  );

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  const handleChange = (field: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");

    let token: string | null = null;
    if (siteKey && typeof window !== "undefined" && "grecaptcha" in window) {
      const grecaptcha = (
        window as Window & {
          grecaptcha: {
            execute: (key: string, options: { action: string }) => Promise<string>;
          };
        }
      ).grecaptcha;
      token = await grecaptcha.execute(siteKey, { action: "contact" });
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, token }),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="section">
      {siteKey ? (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`}
          strategy="afterInteractive"
        />
      ) : null}

      <div className="container">
        <div className="section-title">
          <span>Contact</span>
          <h2>お問い合わせ</h2>
        </div>
        <form className="form-card" onSubmit={handleSubmit}>
          <label>
            お名前
            <input
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              required
            />
          </label>
          <label>
            メールアドレス
            <input
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              required
            />
          </label>
          <label>
            メッセージ
            <textarea
              rows={6}
              value={form.message}
              onChange={handleChange("message")}
              required
            />
          </label>
          <button type="submit" className="button" disabled={status === "sending"}>
            {status === "sending" ? "送信中..." : "送信する"}
          </button>
          {status === "success" ? (
            <p>送信しました。折り返しご連絡します。</p>
          ) : null}
          {status === "error" ? (
            <p>送信に失敗しました。時間をおいて再度お試しください。</p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
