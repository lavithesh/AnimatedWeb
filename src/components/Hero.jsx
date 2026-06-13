import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ShoppingBag, Sparkles } from 'lucide-react';

const frameCount = 240;

const getFrame = (index) => {
  const frame = String(index).padStart(3, '0');
  return `/ezgif-frame-${frame}.png`;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const Hero = () => {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const frameRef = useRef(1);
  const frameLabelRef = useRef(null);
  const loadedFramesRef = useRef([]);
  const animationFrameRef = useRef(null);
  const drawRequestedFrameRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const copyY = useTransform(scrollYProgress, [0, 0.42, 1], [0, -28, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.42, 0.72], [0.96, 0.58, 0.08]);
  const progressOpacity = useTransform(scrollYProgress, [0.04, 0.35, 0.82], [0.2, 1, 0.5]);
  const heroScale = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1.035, 1.08]);

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextFrame = clamp(Math.round(latest * (frameCount - 1)) + 1, 1, frameCount);
    drawRequestedFrameRef.current?.(nextFrame);
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;

    if (!canvas || !section) {
      return undefined;
    }

    const context = canvas.getContext('2d', { alpha: false });
    let isMounted = true;

    const resizeCanvas = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawFrame(frameRef.current);
    };

    const getNearestLoadedFrame = (targetFrame) => {
      if (loadedFramesRef.current[targetFrame]) {
        return loadedFramesRef.current[targetFrame];
      }

      for (let offset = 1; offset < frameCount; offset += 1) {
        const previous = loadedFramesRef.current[targetFrame - offset];
        const next = loadedFramesRef.current[targetFrame + offset];

        if (previous) {
          return previous;
        }

        if (next) {
          return next;
        }
      }

      return null;
    };

    const drawFrame = (targetFrame) => {
      const image = getNearestLoadedFrame(targetFrame);

      if (!image || !context) {
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;
      const imageRatio = image.width / image.height;
      const viewportRatio = width / height;
      let drawWidth = width;
      let drawHeight = height;
      let drawX = 0;
      let drawY = 0;

      if (imageRatio > viewportRatio) {
        drawHeight = height;
        drawWidth = height * imageRatio;
        drawX = (width - drawWidth) / 2;
      } else {
        drawWidth = width;
        drawHeight = width / imageRatio;
        drawY = (height - drawHeight) / 2;
      }

      context.clearRect(0, 0, width, height);
      context.drawImage(image, drawX, drawY, drawWidth, drawHeight);
    };

    const renderRequestedFrame = (nextFrame) => {
      if (nextFrame !== frameRef.current) {
        frameRef.current = nextFrame;
        drawFrame(nextFrame);

        if (frameLabelRef.current) {
          frameLabelRef.current.textContent = String(nextFrame).padStart(3, '0');
        }
      }
    };

    drawRequestedFrameRef.current = renderRequestedFrame;

    const updateFrameFromScroll = () => {
      animationFrameRef.current = null;

      const start = section.offsetTop;
      const distance = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = clamp((window.scrollY - start) / distance, 0, 1);
      const nextFrame = clamp(Math.round(progress * (frameCount - 1)) + 1, 1, frameCount);

      renderRequestedFrame(nextFrame);
    };

    const requestFrameUpdate = () => {
      if (animationFrameRef.current === null) {
        animationFrameRef.current = window.requestAnimationFrame(updateFrameFromScroll);
      }
    };

    const loadFrame = (frame) =>
      new Promise((resolve) => {
        const image = new Image();
        image.decoding = 'async';
        image.onload = () => {
          loadedFramesRef.current[frame] = image;

          if (isMounted && frame === frameRef.current) {
            drawFrame(frame);
          }

          resolve();
        };
        image.onerror = resolve;
        image.src = getFrame(frame);
      });

    const loadFrames = async () => {
      await loadFrame(1);
      drawFrame(1);

      const priorityFrames = [8, 16, 24, 36, 48, 60, 72, 96, 120, 144, 168, 192, 216, 240];
      await Promise.all(priorityFrames.map(loadFrame));

      const remainingFrames = Array.from({ length: frameCount }, (_, index) => index + 1).filter(
        (frame) => !loadedFramesRef.current[frame]
      );

      for (let index = 0; index < remainingFrames.length && isMounted; index += 6) {
        await Promise.all(remainingFrames.slice(index, index + 6).map(loadFrame));
      }
    };

    resizeCanvas();
    loadFrames();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('scroll', requestFrameUpdate, { passive: true });
    requestFrameUpdate();

    return () => {
      isMounted = false;
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('scroll', requestFrameUpdate);

      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }

      drawRequestedFrameRef.current = null;
    };
  }, []);

  const handleScrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} id="home" className="relative h-[420vh] bg-[#050505]">
      <div className="sticky top-0 min-h-screen overflow-hidden bg-[#050505] pt-20">
        <motion.div className="absolute inset-0 z-10 origin-center" style={{ scale: heroScale }}>
          <canvas
            ref={canvasRef}
            className="h-full w-full"
            role="img"
            aria-label="Coca-Cola can split open with cola and ice splash"
          />
        </motion.div>

        <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_52%_38%,rgba(255,255,255,0.16),transparent_24%),linear-gradient(90deg,rgba(5,5,5,0.68)_0%,rgba(5,5,5,0.2)_40%,rgba(5,5,5,0.08)_62%,rgba(5,5,5,0.46)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 z-20 h-56 bg-gradient-to-t from-[#050505] via-[#050505]/76 to-transparent" />
        <div className="absolute inset-x-0 top-0 z-20 h-40 bg-gradient-to-b from-[#050505]/76 to-transparent" />

        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
          <motion.p
            style={{ y: copyY, opacity: copyOpacity }}
            className="select-none font-display text-[22vw] font-black uppercase leading-none text-white/12"
          >
            Coca-Cola
          </motion.p>
        </div>

        <div className="pointer-events-none relative z-30 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-7xl flex-col justify-between px-6 py-12 lg:px-12">
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="max-w-xl pt-10 text-left sm:pt-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="mb-5 inline-flex items-center gap-2 border border-white/15 bg-black/18 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/78 backdrop-blur-xl"
            >
              <Sparkles size={14} className="text-[#f8d66d]" />
              Premium Pour
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
              className="font-display text-4xl font-black uppercase leading-[0.9] text-white/86 sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Ice Cold
              <span className="mt-2 block text-[#f0c85a]">Original</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28, ease: 'easeOut' }}
              className="mt-5 max-w-md text-sm leading-7 text-white/68 sm:text-base"
            >
              Scroll through every split-can frame with the can in front and the story sitting quietly behind it.
            </motion.p>
          </motion.div>

          <div className="pointer-events-auto flex flex-col gap-5 pb-10 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: 'easeOut' }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={() => handleScrollTo('#showcase')}
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 bg-white px-7 text-sm font-black uppercase tracking-[0.16em] text-[#141010] transition duration-300 hover:bg-[#f0c85a] sm:w-auto"
              >
                <ShoppingBag size={18} />
                Shop Now
              </button>
              <button
                type="button"
                onClick={() => handleScrollTo('#benefits')}
                className="inline-flex min-h-14 w-full items-center justify-center border border-white/20 bg-black/28 px-7 text-sm font-black uppercase tracking-[0.16em] text-white backdrop-blur-xl transition duration-300 hover:border-[#f0c85a] hover:text-[#f0c85a] sm:w-auto"
              >
                Explore Taste
              </button>
            </motion.div>

            <motion.div
              style={{ opacity: progressOpacity }}
              className="hidden w-full max-w-xs border-l border-white/15 pl-7 text-white/78 lg:block"
            >
              <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f0c85a]">
                Smooth Canvas Scroll
              </p>
              <div className="mt-5 h-1 overflow-hidden bg-white/12">
                <motion.div
                  className="h-full origin-left bg-[#f0c85a]"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span ref={frameLabelRef} className="block text-2xl font-black text-white">
                    001
                  </span>
                  <span className="text-white/52">Frame</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-white">240</span>
                  <span className="text-white/52">Loaded</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleScrollTo('#showcase')}
          className="absolute bottom-6 left-1/2 z-40 flex -translate-x-1/2 flex-col items-center gap-3 text-white/70 transition hover:text-white"
          aria-label="Scroll to showcase"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.26em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 9, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-lg"
          >
            <ArrowDown size={18} />
          </motion.span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
