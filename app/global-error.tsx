"use client";

export default function GlobalError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <html lang="cs"><body><main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "24px", background: "#fbfaf6", color: "#171715", fontFamily: "Arial, sans-serif" }}><section style={{ width: "min(620px, 100%)", padding: "40px", border: "2px solid #171715", borderRadius: "18px", background: "white", textAlign: "center" }}><p style={{ fontWeight: 800, textTransform: "uppercase", letterSpacing: ".08em" }}>Blejskárna Štatl</p><h1 style={{ margin: "10px 0", fontSize: "clamp(34px, 7vw, 62px)", lineHeight: 1 }}>Něco se zadrhlo.</h1><p>Interní technické informace zůstaly skryté. Zkuste web znovu načíst.</p><button type="button" onClick={retry} style={{ marginTop: "16px", minHeight: "48px", padding: "10px 20px", border: "1px solid #171715", borderRadius: "8px", background: "#ffd21f", color: "#171715", fontWeight: 800, cursor: "pointer" }}>Zkusit znovu</button></section></main></body></html>;
}

