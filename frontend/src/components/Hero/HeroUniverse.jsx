import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Globe,
  Smartphone,
  ShieldCheck,
  BarChart3,
} from 'lucide-react';
import './HeroUniverse.css';

const TECH_NODES = [
  { id: 'ai', label: 'AI & ML', Icon: BrainCircuit, posClass: 'cx-u-node-1', delay: 0 },
  { id: 'cloud', label: 'Cloud', Icon: Cloud, posClass: 'cx-u-node-2', delay: 0.6 },
  { id: 'web', label: 'Web', Icon: Globe, posClass: 'cx-u-node-3', delay: 1.2 },
  { id: 'mobile', label: 'Mobile', Icon: Smartphone, posClass: 'cx-u-node-4', delay: 0.9 },
  { id: 'security', label: 'Security', Icon: ShieldCheck, posClass: 'cx-u-node-5', delay: 1.5 },
  { id: 'data', label: 'Analytics', Icon: BarChart3, posClass: 'cx-u-node-6', delay: 0.3 },
];

const PARTICLES = [
  { x: '16%', y: '24%', size: 5, dur: 4.4, delay: 0.2 },
  { x: '82%', y: '18%', size: 4, dur: 5.1, delay: 0.8 },
  { x: '74%', y: '78%', size: 6, dur: 4.8, delay: 0.4 },
  { x: '22%', y: '76%', size: 4, dur: 5.5, delay: 1.1 },
  { x: '48%', y: '10%', size: 5, dur: 4.9, delay: 0.6 },
  { x: '90%', y: '52%', size: 4, dur: 5.2, delay: 1.4 },
  { x: '10%', y: '50%', size: 5, dur: 4.6, delay: 0.9 },
  { x: '56%', y: '88%', size: 4, dur: 5.7, delay: 0.3 },
];

export default function HeroUniverse() {
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const shiftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const shiftY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const handlePointerMove = (e) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="cx-universe"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      {/* Ambient Deep Purple & Electric Violet Aura */}
      <motion.div
        className="cx-u-aura"
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.09, 1], opacity: [0.65, 0.9, 0.65] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Interactive 3D Parallax Container */}
      <motion.div
        className="cx-u-scene"
        style={
          prefersReduced
            ? undefined
            : { rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }
        }
      >
        {/* Connecting Light Trails SVG Layer */}
        <svg className="cx-u-trails" viewBox="0 0 460 460" fill="none">
          <defs>
            <linearGradient id="cxTrailGradA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EAE3FF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#8152F5" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#EAE3FF" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="cxTrailGradB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8152F5" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#EAE3FF" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#5125B8" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Subtle connecting paths from core to holographic satellites */}
          <path
            d="M230 230 Q145 140 82 96"
            stroke="url(#cxTrailGradA)"
            strokeWidth="1.2"
            strokeDasharray="5 6"
            className="cx-u-trail-flow"
          />
          <path
            d="M230 230 Q318 138 380 96"
            stroke="url(#cxTrailGradB)"
            strokeWidth="1.2"
            strokeDasharray="5 6"
            className="cx-u-trail-flow-rev"
          />
          <path
            d="M230 230 Q340 220 404 236"
            stroke="url(#cxTrailGradA)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            className="cx-u-trail-flow"
          />
          <path
            d="M230 230 Q314 326 372 366"
            stroke="url(#cxTrailGradB)"
            strokeWidth="1.2"
            strokeDasharray="5 6"
            className="cx-u-trail-flow-rev"
          />
          <path
            d="M230 230 Q140 326 86 364"
            stroke="url(#cxTrailGradA)"
            strokeWidth="1.2"
            strokeDasharray="5 6"
            className="cx-u-trail-flow"
          />
          <path
            d="M230 230 Q112 222 56 236"
            stroke="url(#cxTrailGradB)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            className="cx-u-trail-flow-rev"
          />
        </svg>

        {/* Tilted 3D Orbital Ring 1 */}
        <div className="cx-u-tilt cx-u-tilt-1">
          <motion.div
            className="cx-u-ring cx-u-ring-1"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            <span className="cx-u-orbiter cx-u-orbiter-a" />
            <span className="cx-u-orbiter cx-u-orbiter-b" />
          </motion.div>
        </div>

        {/* Tilted 3D Orbital Ring 2 */}
        <div className="cx-u-tilt cx-u-tilt-2">
          <motion.div
            className="cx-u-ring cx-u-ring-2"
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            <span className="cx-u-orbiter cx-u-orbiter-c" />
          </motion.div>
        </div>

        {/* Tilted 3D Orbital Ring 3 */}
        <div className="cx-u-tilt cx-u-tilt-3">
          <motion.div
            className="cx-u-ring cx-u-ring-3"
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          >
            <span className="cx-u-orbiter cx-u-orbiter-d" />
          </motion.div>
        </div>

        {/* Subtle Floating Geometric Glass Facets */}
        <motion.div
          className="cx-u-geo cx-u-geo-hex"
          animate={
            prefersReduced
              ? undefined
              : { y: [-6, 6, -6], rotate: [0, 12, 0] }
          }
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="cx-u-geo cx-u-geo-diamond"
          animate={
            prefersReduced
              ? undefined
              : { y: [6, -6, 6], rotate: [45, 58, 45] }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Central Glowing 3D Digital Sphere */}
        <motion.div
          className="cx-u-sphere-wrap"
          style={prefersReduced ? undefined : { x: shiftX, y: shiftY }}
        >
          <div className="cx-u-sphere-halo" />
          <div className="cx-u-sphere">
            <div className="cx-u-sphere-sheen" />
            {/* Rotating Geodesic Wireframe Mesh */}
            <motion.svg
              className="cx-u-wireframe"
              viewBox="0 0 200 200"
              fill="none"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="100" cy="100" r="88" stroke="rgba(234,227,255,0.28)" strokeWidth="1" />
              <ellipse cx="100" cy="100" rx="88" ry="34" stroke="rgba(234,227,255,0.24)" strokeWidth="1" />
              <ellipse cx="100" cy="100" rx="88" ry="62" stroke="rgba(234,227,255,0.18)" strokeWidth="1" />
              <ellipse cx="100" cy="100" rx="34" ry="88" stroke="rgba(234,227,255,0.24)" strokeWidth="1" />
              <ellipse cx="100" cy="100" rx="62" ry="88" stroke="rgba(234,227,255,0.18)" strokeWidth="1" />
              <line x1="12" y1="100" x2="188" y2="100" stroke="rgba(234,227,255,0.2)" strokeWidth="1" />
              <line x1="100" y1="12" x2="100" y2="188" stroke="rgba(234,227,255,0.2)" strokeWidth="1" />
            </motion.svg>

            <motion.svg
              className="cx-u-wireframe-inner"
              viewBox="0 0 200 200"
              fill="none"
              animate={prefersReduced ? undefined : { rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            >
              <polygon
                points="100,24 166,62 166,138 100,176 34,138 34,62"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="1.1"
              />
              <polygon
                points="100,46 146,73 146,127 100,154 54,127 54,73"
                stroke="rgba(234,227,255,0.34)"
                strokeWidth="1"
              />
            </motion.svg>

            <div className="cx-u-sphere-core-glow" />
          </div>
        </motion.div>

        {/* Glowing Floating Technology Particles */}
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            className="cx-u-particle"
            style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
            animate={
              prefersReduced
                ? undefined
                : { y: [-7, 7, -7], opacity: [0.35, 0.95, 0.35] }
            }
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Floating Holographic Glassmorphism Capability Nodes */}
        {TECH_NODES.map(({ id, label, Icon, posClass, delay }) => (
          <motion.div
            key={id}
            className={`cx-u-node ${posClass}`}
            animate={
              prefersReduced
                ? undefined
                : { y: [-5, 5, -5] }
            }
            transition={{
              duration: 4.8 + delay,
              delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <span className="cx-u-node-icon">
              <Icon size={16} strokeWidth={2} />
            </span>
            <span className="cx-u-node-label">{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
