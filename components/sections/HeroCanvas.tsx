import {
  BarChart3,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import styles from "./HeroCanvas.module.css";

const technologyNodes = [
  { label: "AI & ML", Icon: BrainCircuit, className: styles.ai },
  { label: "Cloud", Icon: Cloud, className: styles.cloud },
  { label: "Mobile", Icon: Smartphone, className: styles.mobile },
  { label: "Security", Icon: ShieldCheck, className: styles.security },
  { label: "Analytics", Icon: BarChart3, className: styles.analytics },
];

export function HeroCanvas() {
  return (
    <div className={styles.universe} aria-hidden="true">
      <div className={styles.aura} />
      <svg className={styles.trails} viewBox="0 0 500 500" fill="none">
        <defs>
          <linearGradient id="hero-trail-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#eae3ff" stopOpacity=".08" />
            <stop offset="50%" stopColor="#8152f5" stopOpacity=".8" />
            <stop offset="100%" stopColor="#eae3ff" stopOpacity=".1" />
          </linearGradient>
          <linearGradient id="hero-trail-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8152f5" stopOpacity=".12" />
            <stop offset="50%" stopColor="#eae3ff" stopOpacity=".8" />
            <stop offset="100%" stopColor="#5125b8" stopOpacity=".12" />
          </linearGradient>
        </defs>
        <path d="M250 250 Q150 140 86 104" stroke="url(#hero-trail-a)" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M250 250 Q348 140 414 104" stroke="url(#hero-trail-b)" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M250 250 Q364 238 444 254" stroke="url(#hero-trail-a)" strokeWidth="1.5" strokeDasharray="4 7" />
        <path d="M250 250 Q348 352 410 398" stroke="url(#hero-trail-b)" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M250 250 Q150 352 88 398" stroke="url(#hero-trail-a)" strokeWidth="1.5" strokeDasharray="5 7" />
        <path d="M250 250 Q136 238 56 254" stroke="url(#hero-trail-b)" strokeWidth="1.5" strokeDasharray="4 7" />
      </svg>

      <div className={`${styles.ring} ${styles.ringOne}`}>
        <span className={`${styles.orbiter} ${styles.orbiterTop}`} />
        <span className={`${styles.orbiter} ${styles.orbiterBottom}`} />
      </div>
      <div className={`${styles.ring} ${styles.ringTwo}`}>
        <span className={`${styles.orbiter} ${styles.orbiterSide}`} />
      </div>
      <div className={`${styles.ring} ${styles.ringThree}`} />

      <span className={`${styles.particle} ${styles.particleOne}`} />
      <span className={`${styles.particle} ${styles.particleTwo}`} />
      <span className={`${styles.particle} ${styles.particleThree}`} />
      <span className={`${styles.particle} ${styles.particleFour}`} />
      <span className={styles.hexFacet} />
      <span className={styles.diamondFacet} />

      <div className={styles.sphere}>
        <div className={styles.sphereSheen} />
        <svg className={styles.wireframe} viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="88" />
          <ellipse cx="100" cy="100" rx="88" ry="34" />
          <ellipse cx="100" cy="100" rx="88" ry="62" />
          <ellipse cx="100" cy="100" rx="34" ry="88" />
          <ellipse cx="100" cy="100" rx="62" ry="88" />
          <line x1="12" y1="100" x2="188" y2="100" />
          <line x1="100" y1="12" x2="100" y2="188" />
        </svg>
        <svg className={styles.innerWireframe} viewBox="0 0 200 200" fill="none">
          <polygon points="100,24 166,62 166,138 100,176 34,138 34,62" />
          <polygon points="100,46 146,73 146,127 100,154 54,127 54,73" />
        </svg>
        <div className={styles.coreGlow} />
      </div>

      {technologyNodes.map(({ label, Icon, className }) => (
        <div key={label} className={`${styles.node} ${className}`}>
          <span className={styles.nodeIcon}>
            <Icon size={16} strokeWidth={2} />
          </span>
          <span className={styles.nodeLabel}>{label}</span>
        </div>
      ))}
    </div>
  );
}
