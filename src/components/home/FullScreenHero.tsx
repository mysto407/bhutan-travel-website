// src/components/home/FullScreenHero.tsx
'use client';

import React, { useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import FloatingNav from '../layout/FloatingNav'; // Assuming you have this component
import styles from './FullScreenHero.module.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NUM_COLUMNS = 3;
const NUM_ROWS_PER_COLUMN = 4;
const TOTAL_IMAGES = NUM_COLUMNS * NUM_ROWS_PER_COLUMN;

// Fixed dimensions for grid cells
const CELL_WIDTH_PX = 411;
const CELL_HEIGHT_PX = 547; // This will be set in CSS for .imageCell

const FullScreenHero = () => {
  const placeholderImage = {
    src: '/images/herobanner.jpg', // Your image path
    alt: 'Bhutan Vertical Landscape',
    // Original image dimensions (1132x1508) are for reference,
    // but object-fit: contain will handle scaling within the 411x547 cell.
  };

  const imagesData = Array.from({ length: TOTAL_IMAGES }, (_, i) => ({
    id: `img-${i + 1}`,
    src: placeholderImage.src,
    alt: `${placeholderImage.alt} ${i + 1}`,
    isTextOverlay: i === 0,
    parallaxSpeed: 0.08 + Math.random() * 0.07,
  }));

  const componentRef = useRef<HTMLDivElement>(null);
  const heroStickyContainerRef = useRef<HTMLDivElement>(null);
  const columnsTrackRef = useRef<HTMLDivElement>(null);
  const textOverlayRef = useRef<HTMLDivElement>(null);

  // Total width of the horizontal track in pixels
  const trackWidthPx = NUM_COLUMNS * CELL_WIDTH_PX;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const stickyContainer = heroStickyContainerRef.current;
      const track = columnsTrackRef.current;
      const allImages = gsap.utils.toArray<HTMLElement>(`.${styles.heroImage}`);

      if (!stickyContainer || !track || allImages.length === 0) return;

      // Calculate total border width between columns if any
      let totalColumnBorderWidth = 0;
      const firstColumn = track.querySelector<HTMLElement>(`.${styles.column}`);
      if (firstColumn) {
        const columnStyle = getComputedStyle(firstColumn);
        const borderRightWidth = parseFloat(columnStyle.borderRightWidth) || 0;
        totalColumnBorderWidth = borderRightWidth * (NUM_COLUMNS - 1);
      }
      
      const actualTrackScrollWidth = track.scrollWidth; // GSAP will use this value which includes content + borders

      // --- Horizontal Scroll for the Columns Track ---
      // scrollWidth already includes content and borders.
      // We want to scroll until the last part of the track is visible.
      const horizontalScrollDistance = actualTrackScrollWidth - stickyContainer.offsetWidth;


      if (horizontalScrollDistance > 0) { // Only animate if track is wider than container
        gsap.to(track, {
          x: -horizontalScrollDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: stickyContainer,
            pin: true,
            scrub: 1.2,
            start: 'top top',
            end: () => `+=${actualTrackScrollWidth * 0.6}`, // Adjust scroll duration
            invalidateOnRefresh: true,
          },
        });
      } else {
        // If track is not wider, still pin the container for potential vertical parallax or other effects
        // Or simply don't apply horizontal scrolling. For now, let's ensure pinning happens.
        ScrollTrigger.create({
            trigger: stickyContainer,
            pin: true,
            start: 'top top',
            end: 'bottom top', // Pin for the height of the container
            scrub: true // Allows other scrubbed animations to work
        });
      }


      // --- Vertical Parallax for each Image ---
      allImages.forEach((imageEl, index) => {
        const speed = imagesData[index]?.parallaxSpeed || 0.1;
        gsap.to(imageEl, {
          yPercent: -20 * speed * 10, // Adjust strength: -20 is a moderate parallax
          ease: 'none',
          scrollTrigger: {
            trigger: stickyContainer,
            scrub: 1.5 + speed,
            start: 'top top',
            end: () => `+=${actualTrackScrollWidth * 0.6}`, // Match horizontal scroll duration
          },
        });
      });

      // --- Parallax for Text Overlay ---
      if (textOverlayRef.current) {
        gsap.to(textOverlayRef.current, {
          yPercent: -35, // Text parallax strength
          ease: 'none',
          scrollTrigger: {
            trigger: stickyContainer,
            scrub: 2,
            start: 'top top',
            end: () => `+=${actualTrackScrollWidth * 0.6}`,
          },
        });
      }
    }, componentRef);

    return () => ctx.revert();
  }, [imagesData]); // imagesData is static, effect runs once

  return (
    <div ref={componentRef}>
      <div ref={heroStickyContainerRef} className={styles.heroStickyContainer}>
        <div
          ref={columnsTrackRef}
          className={styles.columnsTrack}
          // Width is now primarily controlled by CSS content, but this can be a fallback
          // style={{ minWidth: `${trackWidthPx}px` }}
        >
          {Array.from({ length: NUM_COLUMNS }).map((_, colIndex) => (
            <div
              key={`col-${colIndex}`}
              className={styles.column}
              // style={{ width: `${CELL_WIDTH_PX}px` }} // Width set in CSS
            >
              {imagesData
                .slice(
                  colIndex * NUM_ROWS_PER_COLUMN,
                  (colIndex + 1) * NUM_ROWS_PER_COLUMN
                )
                .map((imgData, rowIndex) => (
                  <div key={imgData.id} className={styles.imageCell}>
                    <div className={styles.imageWrapper}>
                      <Image
                        src={imgData.src}
                        alt={imgData.alt}
                        fill // Fill the imageWrapper
                        priority={colIndex === 0 && rowIndex < 2}
                        className={styles.heroImage} // object-fit: contain will be applied here
                        sizes={`${CELL_WIDTH_PX}px`} // Hint for Next/Image optimization
                      />
                    </div>
                    {imgData.isTextOverlay && (
                      <div ref={textOverlayRef} className={styles.textOverlayCell}>
                        <h1>
                          Yodsel
                          <br />
                          Tours
                          <br />
                          and
                          <br />
                          Treks
                        </h1>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          ))}
        </div>
        <div className={styles.navWrapper}>
          <FloatingNav />
        </div>
      </div>
      {/* <div style={{ height: '200vh' }}></div> */}
    </div>
  );
};

export default FullScreenHero;
