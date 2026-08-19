"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";

export function AccessForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <form className="field" onSubmit={async (event) => {
      event.preventDefault(); setLoading(true); setError("");
      const data = new FormData(event.currentTarget);
      const response = await fetch("/api/access", { method: "POST", body: JSON.stringify({ code: data.get("code") }), headers: { "content-type": "application/json" } });
      if (response.ok) window.location.reload(); else { setError("รหัสยังไม่ถูกต้อง ลองตรวจสอบอีกครั้งนะ"); setLoading(false); }
    }}>
      <label htmlFor="access-code">รหัสสำหรับเข้าชมเดโม</label>
      <input id="access-code" name="code" type="password" required autoComplete="current-password" placeholder="กรอกรหัสเดโม" />
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn-primary mt-4 w-full" type="submit" disabled={loading}><KeyRound size={18} /> {loading ? "กำลังตรวจสอบ..." : "เข้าสู่เดโม"}</button>
    </form>
  );
}
