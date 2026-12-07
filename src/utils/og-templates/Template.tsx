interface Props {
  title: string;
  description?: string;
  category?: string;
}

// Mirrors the site tokens in src/styles/root.css (dark theme)
const C = {
  bg: "#050506",
  bg2: "#0b0b0d",
  border: "rgba(255,255,255,0.10)",
  text: "#ededf0",
  text2: "#9898a3",
  text3: "#55555f",
  accent: "#c6f24e",
  blue: "#7aa7ff",
};

/** Every fixed string the template draws, so the font subset includes its glyphs. */
export const OG_STATIC_TEXT =
  "~/hira$ cat .md●onlineAotearoa NZHarman Singh Hira_me.hsinghhira.me·abcdefghijklmnopqrstuvwxyz0123456789";

const OGTemplate = ({ title, description, category }: Props) => {
  const cat = (category || "home").toLowerCase();
  const titleSize = title.length > 80 ? 52 : title.length > 50 ? 62 : 76;

  return (
    <div
      style={{
        width: "1200px",
        height: "630px",
        display: "flex",
        flexDirection: "column",
        background: C.bg,
        backgroundImage: `radial-gradient(circle at 100% 0%, rgba(198,242,78,0.18), transparent 55%), linear-gradient(${C.border} 1px, transparent 1px), linear-gradient(90deg, ${C.border} 1px, transparent 1px)`,
        backgroundSize: "100% 100%, 60px 60px, 60px 60px",
        fontFamily: "Geist",
        padding: "48px",
      }}
    >
      {/* Window */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          border: `1px solid ${C.border}`,
          borderRadius: "28px",
          background: "rgba(11,11,13,0.82)",
          overflow: "hidden",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "22px 32px",
            borderBottom: `1px solid ${C.border}`,
            fontFamily: "Geist Mono",
            fontSize: "22px",
            color: C.text2,
          }}
        >
          <div style={{ display: "flex", marginRight: "24px" }}>
            <div style={{ width: "14px", height: "14px", borderRadius: "7px", background: C.accent, marginRight: "9px" }} />
            <div style={{ width: "14px", height: "14px", borderRadius: "7px", background: "#1b1b20", border: `1px solid ${C.border}`, marginRight: "9px" }} />
            <div style={{ width: "14px", height: "14px", borderRadius: "7px", background: "#1b1b20", border: `1px solid ${C.border}` }} />
          </div>
          <div style={{ display: "flex" }}>
            <span style={{ color: C.text3 }}>~/</span>
            <span style={{ color: C.text }}>hira</span>
            <span style={{ color: C.text3 }}>/</span>
            <span style={{ color: C.accent }}>{cat}</span>
          </div>
        </div>

        {/* Body */}
        <div style={{ display: "flex", flexDirection: "column", flex: 1, padding: "44px 56px 0" }}>
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: "24px", color: C.text2, marginBottom: "22px" }}>
            <span style={{ color: C.accent, marginRight: "14px" }}>$</span>
            <span>cat</span>
            <span style={{ color: C.blue, marginLeft: "14px" }}>{cat}.md</span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: `${titleSize}px`,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              lineHeight: 1.04,
              color: C.text,
              maxHeight: "250px",
              overflow: "hidden",
            }}
          >
            {title}
          </div>

          {description && (
            <div
              style={{
                display: "flex",
                marginTop: "22px",
                fontSize: "27px",
                lineHeight: 1.4,
                color: C.text2,
                maxWidth: "960px",
                maxHeight: "76px",
                overflow: "hidden",
              }}
            >
              {description}
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "24px 56px 30px",
            fontFamily: "Geist Mono",
            fontSize: "22px",
          }}
        >
          <div style={{ display: "flex", color: C.text, fontWeight: 400 }}>
            Harman Singh Hira<span style={{ color: C.accent }}>_</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              color: C.text2,
              border: `1px solid ${C.border}`,
              borderRadius: "40px",
              padding: "8px 20px",
              background: C.bg2,
            }}
          >
            <div style={{ width: "10px", height: "10px", borderRadius: "5px", background: C.accent, marginRight: "12px" }} />
            me.hsinghhira.me
          </div>
        </div>
      </div>
    </div>
  );
};

export default OGTemplate;
