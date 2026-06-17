import { INFO, APROPOS, INTERETS, HARD_SKILLS, SOFT_SKILLS, EXPERIENCES, FORMATIONS } from "../data/cvData.js";

export const CV_PRINT_ID = "cv-print-area";

const C = {
  primary:     "#19b4ff",
  secondary:   "#85d2ff",
  sidebar:     "#545454",
  sidebarLine: "#666666",
  text:        "#545454",
  muted:       "#737373",
  border:      "#a6a6a6",
  white:       "#ffffff",
  bg:          "#FAFAF8",
};

const F = {
  orbitron: '"Orbitron", sans-serif',
  chakra:   '"Chakra Petch", sans-serif',
};

const PAGE_W    = 794;
const PAGE_H    = 1123;
const LEFT_GAP  = 20;
const SIDEBAR_W = 210;

/* Largeur de la colonne marqueur dans la timeline */
const MARKER_W  = 17;

function aproposSummary(text, max = 480) {
  if (text.length <= max) return text;
  const cut = text.lastIndexOf(". ", max);
  return cut > 0 ? text.slice(0, cut + 1) : text.slice(0, max) + "…";
}

function SHead({ title }) {
  return (
    <div style={{ backgroundColor: C.primary, padding: "9px 14px", flexShrink: 0 }}>
      <span style={{
        fontFamily: F.orbitron, fontSize: 10, fontWeight: 700,
        color: C.white, textTransform: "uppercase", letterSpacing: 1.5,
      }}>► {title}</span>
    </div>
  );
}

function SRow({ children, last }) {
  return (
    <div style={{
      fontSize: 12, color: "rgba(255,255,255,0.88)", fontFamily: F.chakra,
      padding: "10px 14px",
      borderBottom: last ? "none" : `1px solid ${C.sidebarLine}`,
      lineHeight: 1.45,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    }}>
      {children}
    </div>
  );
}

function Badge({ children, mt = 16 }) {
  return (
    <div style={{
      display: "inline-block", backgroundColor: C.primary,
      borderRadius: 5, padding: "5px 14px",
      marginTop: mt, marginBottom: 12, flexShrink: 0,
    }}>
      <span style={{
        fontFamily: F.orbitron, fontSize: 11, fontWeight: 700,
        color: C.white, textTransform: "uppercase", letterSpacing: 1,
      }}>{children}</span>
    </div>
  );
}

function SkillItem({ label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 7 }}>
      <div style={{ width: 7, height: 7, borderRadius: 2, backgroundColor: C.primary, flexShrink: 0 }} />
      <span style={{ fontSize: 12.5, fontFamily: F.chakra, color: C.text }}>{label}</span>
    </div>
  );
}

/* ── Entrée individuelle (sans ligne — la ligne est dans TimelineGroup) ── */
function TimelineEntry({ item, isLast }) {
  const isExp    = "company" in item;
  const label    = isExp ? item.company : item.degree;
  const sublabel = isExp ? `${item.title} · ${item.location}` : item.school;
  const year     = isExp ? item.year : item.years;
  const desc     = isExp ? item.description : item.detail;

  return (
    <div style={{ display: "flex", gap: 14, marginBottom: isLast ? 0 : 26 }}>
      {/* Marqueur : juste le point, z-index > ligne absolue */}
      <div style={{
        width: MARKER_W, flexShrink: 0, paddingTop: 4,
        display: "flex", justifyContent: "center",
        position: "relative", zIndex: 1,
      }}>
        <div style={{ width: 13, height: 13, borderRadius: 4, backgroundColor: C.primary }} />
      </div>

      {/* Contenu */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
            {item.logo && (
              <img src={item.logo} alt={label} crossOrigin="anonymous"
                style={{ width: 32, height: 32, borderRadius: 5, objectFit: "contain", border: `1.5px solid ${C.border}`, flexShrink: 0 }} />
            )}
            <div>
              <div style={{ fontFamily: F.chakra, fontSize: 16, fontWeight: 600, color: C.primary, lineHeight: 1.2 }}>{label}</div>
              <div style={{ fontSize: 13, color: C.text, marginTop: 3 }}>{sublabel}</div>
              {!isExp && desc && <div style={{ fontSize: 11.5, color: C.muted, fontStyle: "italic", marginTop: 3 }}>{desc}</div>}
            </div>
          </div>
          <div style={{
            fontSize: 11, flexShrink: 0, marginLeft: 10, alignSelf: "flex-start",
            color:   item.current ? C.primary : C.muted,
            border:  `1.5px solid ${item.current ? C.primary : C.border}`,
            borderRadius: 20, padding: "4px 11px",
          }}>{year}</div>
        </div>
        {isExp && desc && (
          <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.65, marginTop: 3 }}>
            {desc.length > 340 ? desc.slice(0, 340).trimEnd() + "…" : desc}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Groupe timeline : ligne absolue unique derrière tous les points ── */
function TimelineGroup({ items }) {
  /* La ligne part du haut (alignée avec les points) et s'arrête 15px avant le bas */
  const lineLeft = Math.round(MARKER_W / 2) - 1; /* centre de la colonne marqueur */

  return (
    <div style={{ position: "relative" }}>
      {/* Trait vertical continu, z-index 0 (derrière les points) */}
      <div style={{
        position: "absolute",
        left: lineLeft,
        top: 4,      /* aligne avec le haut du premier point (paddingTop du marqueur) */
        bottom: 15,  /* s'arrête 15px avant le bas du groupe */
        width: 2,
        backgroundColor: C.secondary,
        opacity: 0.6,
        zIndex: 0,
      }} />

      {items.map((item, i) => (
        <TimelineEntry
          key={"company" in item ? item.company : item.degree}
          item={item}
          isLast={i === items.length - 1}
        />
      ))}
    </div>
  );
}

/* ══════ TEMPLATE PRINCIPAL ══════ */
export default function CvPrintArea() {
  const exps  = EXPERIENCES.slice(0, 2);
  const forms = FORMATIONS.slice(0, 2);

  return (
    <div
      id={CV_PRINT_ID}
      style={{
        position: "fixed", left: -(PAGE_W + 100), top: 0,
        width: PAGE_W, height: PAGE_H,
        backgroundColor: C.bg,
        display: "flex", flexDirection: "row",
        overflow: "hidden", boxSizing: "border-box",
        fontFamily: F.chakra, color: C.text,
        pointerEvents: "none",
      }}
    >
      {/* Espace blanc gauche */}
      <div style={{ width: LEFT_GAP, flexShrink: 0, backgroundColor: C.bg }} />

      {/* ════ COLONNE GAUCHE ════ */}
      <div style={{
        width: SIDEBAR_W, flexShrink: 0,
        backgroundColor: C.sidebar,
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}>
        <img
          src="/photoCV.jpg" alt="Nathan Vilquin" crossOrigin="anonymous"
          style={{ width: SIDEBAR_W, height: "auto", display: "block", flexShrink: 0 }}
        />

        <SHead title="Information diverse" />
        <SRow>Né le {INFO.naissance}</SRow>
        <SRow>{INFO.localisation}</SRow>
        <SRow>{INFO.permis}</SRow>

        <SHead title="Mes coordonnées" />
        <SRow>{INFO.tel}</SRow>
        <SRow>{INFO.email}</SRow>
        <SRow>LinkedIn · Nathan Vilquin</SRow>
        <SRow>GitHub · Nat-404ARX</SRow>

        <SHead title="À Propos" />
        <div style={{
          fontSize: 11.5, color: "rgba(255,255,255,0.82)", fontFamily: F.chakra,
          padding: "10px 14px", lineHeight: 1.65,
          borderBottom: `1px solid ${C.sidebarLine}`,
        }}>
          {aproposSummary(APROPOS)}
        </div>

        <SHead title="Centres d'intérêt" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, padding: "12px 14px" }}>
          {INTERETS.map(({ label }) => (
            <span key={label} style={{
              fontSize: 11, color: "rgba(255,255,255,0.78)",
              border: `1px solid ${C.sidebarLine}`, borderRadius: 20, padding: "4px 11px",
            }}>{label}</span>
          ))}
        </div>
      </div>

      {/* ════ COLONNE DROITE ════ */}
      <div style={{
        flex: 1, padding: "26px 26px 0 26px",
        backgroundColor: C.bg,
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}>

        {/* 1. En-tête */}
        <div style={{ paddingBottom: 16, borderBottom: `2px solid ${C.secondary}`, marginBottom: 6 }}>
          <div style={{
            fontFamily: F.orbitron, fontSize: 26, fontWeight: 700,
            color: C.primary, textTransform: "uppercase", letterSpacing: 2,
            marginBottom: 8, lineHeight: 1.2,
          }}>
            {INFO.nom}
          </div>
          <div style={{ fontSize: 13, color: C.text, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
            {INFO.titre}
          </div>
          <div style={{ fontSize: 12, color: C.muted }}>
            {INFO.recherche}
          </div>
        </div>

        {/* 2. Compétences */}
        <Badge mt={16}>Compétences</Badge>
        <div style={{ display: "flex", gap: 28, marginBottom: 6 }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.orbitron, fontSize: 10.5, color: C.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 9 }}>
              Hard Skills
            </div>
            {HARD_SKILLS.map(s => <SkillItem key={s} label={s} />)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: F.orbitron, fontSize: 10.5, color: C.primary, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 9 }}>
              Soft Skills
            </div>
            {SOFT_SKILLS.map(s => <SkillItem key={s} label={s} />)}
          </div>
        </div>

        {/* 3. Expériences */}
        <Badge>Mes Expériences</Badge>
        <TimelineGroup items={exps} />

        {/* 4. Formations */}
        <Badge>Mes Formations</Badge>
        <TimelineGroup items={forms} />

      </div>
    </div>
  );
}
