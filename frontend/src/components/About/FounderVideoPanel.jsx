import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function FounderVideoPanel({ video }) {
  const [videoMissing, setVideoMissing] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const inViewRef = useRef(false);
  const manuallyPausedRef = useRef(false);
  const programmaticPauseRef = useRef(false);
  const hasUserUnmutedRef = useRef(false);
  const muteInitializedRef = useRef(false);

  useEffect(() => {
    if (!video?.src) {
      setVideoMissing(true);
      return undefined;
    }

    const controller = new AbortController();
    setVideoMissing(false);
    manuallyPausedRef.current = false;
    programmaticPauseRef.current = false;
    muteInitializedRef.current = false;

    async function verifyVideoAsset() {
      try {
        const res = await fetch(video.src, {
          method: 'HEAD',
          signal: controller.signal,
        });
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || contentType.includes('text/html')) {
          setVideoMissing(true);
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setVideoMissing(true);
        }
      }
    }

    verifyVideoAsset();
    return () => controller.abort();
  }, [video?.src]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (videoMissing || !videoEl) return undefined;

    if (!muteInitializedRef.current && !hasUserUnmutedRef.current) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      muteInitializedRef.current = true;
      setIsMuted(true);
    }

    if (typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const attemptAutoplay = async () => {
      if (!inViewRef.current || manuallyPausedRef.current || videoEl.ended || !videoEl.paused) {
        return;
      }

      if (!hasUserUnmutedRef.current && !videoEl.muted) {
        videoEl.muted = true;
        setIsMuted(true);
      }

      try {
        await videoEl.play();
        if (!inViewRef.current && !videoEl.paused) {
          programmaticPauseRef.current = true;
          videoEl.pause();
        }
      } catch {
        // Browser autoplay blocked or interrupted by fast scroll; manual controls remain active.
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        const isVisibleEnough = entry.isIntersecting && entry.intersectionRatio >= 0.5;
        inViewRef.current = isVisibleEnough;

        if (isVisibleEnough) {
          attemptAutoplay();
        } else if (!videoEl.paused && !videoEl.ended) {
          programmaticPauseRef.current = true;
          videoEl.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(videoEl);
    return () => {
      observer.disconnect();
    };
  }, [videoMissing, video?.src]);

  const handlePlay = () => {
    manuallyPausedRef.current = false;
    programmaticPauseRef.current = false;
  };

  const handlePause = () => {
    if (programmaticPauseRef.current) {
      programmaticPauseRef.current = false;
      return;
    }
    if (videoRef.current?.ended) {
      return;
    }
    manuallyPausedRef.current = true;
  };

  const handleVolumeChange = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (!videoEl.muted) {
      hasUserUnmutedRef.current = true;
    }
    setIsMuted(videoEl.muted);
  };

  if (!video) return null;

  return (
    <motion.div
      className="cx-leader-video-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: 0.08 }}
    >
      <div className="cx-leader-video-head">
        <span className="cx-leader-video-eyebrow">FOUNDER&apos;S MESSAGE</span>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </div>

      <div className="cx-leader-video-frame">
        {!videoMissing ? (
          <video
            ref={videoRef}
            className="cx-leader-video-el"
            controls
            muted={isMuted}
            playsInline
            preload="metadata"
            poster={video.poster}
            onPlay={handlePlay}
            onPause={handlePause}
            onVolumeChange={handleVolumeChange}
            onError={() => setVideoMissing(true)}
          >
            <source src={video.src} type="video/mp4" onError={() => setVideoMissing(true)} />
            Your browser does not support HTML5 video playback.
          </video>
        ) : (
          <div className="cx-leader-video-placeholder" aria-label="Founder Video Coming Soon">
            {video.poster && (
              <img
                src={video.poster}
                alt=""
                aria-hidden="true"
                className="cx-leader-video-bg"
                loading="lazy"
              />
            )}
            <div className="cx-leader-video-scrim" aria-hidden="true" />
            <div className="cx-leader-video-ph-body">
              <span className="cx-leader-play-badge" aria-hidden="true">
                <Play size={24} fill="currentColor" />
              </span>
              <strong>Founder Video Coming Soon</strong>
              <span>Watch Manish Chaudhary share CoxFuture&apos;s vision and journey here soon.</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
