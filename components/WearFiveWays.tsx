'use client';

import React, { useEffect, useRef, useState } from 'react';

interface WearFiveWaysProps {
    items?: { label: string; hue: number }[];
    compact?: boolean;
}

const DEFAULT_ITEMS = [
    { label: 'As a Wrap', hue: 30 },
    { label: 'As a Belt', hue: 20 },
    { label: 'On Your Head', hue: 35 },
    { label: 'On Your Bag', hue: 15 },
    { label: 'At Home', hue: 40 },
];

export default function WearFiveWays({ items = DEFAULT_ITEMS, compact = false }: WearFiveWaysProps) {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={sectionRef} className={`wear-five ${compact ? 'wear-five--compact' : ''}`}>
            {!compact && (
                <h3 className="wear-five__heading">Wear It Five Ways</h3>
            )}
            <div className="wear-five__grid">
                {items.map((item, i) => (
                    <div
                        key={item.label}
                        className={`wear-five__item ${visible ? 'wear-five__item--visible' : ''}`}
                        style={{ animationDelay: `${i * 0.1}s` } as React.CSSProperties}
                    >
                        <div className="wear-five__image">
                            <svg width="100%" height="100%" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                                <rect width="200" height="200" fill={`hsl(${item.hue}, 18%, 82%)`} />
                                <text x="100" y="100" textAnchor="middle" dy=".3em" fontFamily="Georgia" fontSize="12" fill={`hsl(${item.hue}, 18%, 58%)`} opacity="0.5">
                                    {item.label}
                                </text>
                            </svg>
                        </div>
                        <p className="wear-five__caption">{item.label}</p>
                    </div>
                ))}
            </div>

            <style jsx>{`
        .wear-five {
          padding: 2rem 0;
        }

        .wear-five__heading {
          font-family: var(--font-heading);
          font-size: clamp(1.25rem, 2vw, 1.5rem);
          font-weight: 400;
          letter-spacing: 0.03em;
          text-align: center;
          margin-bottom: 2.5rem;
          color: var(--charcoal);
        }

        .wear-five__grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.25rem;
        }

        .wear-five__item {
          opacity: 0;
          transform: translateY(20px);
        }

        .wear-five__item--visible {
          animation: fadeInUp 0.6s var(--ease-out-expo) forwards;
        }

        .wear-five__image {
          aspect-ratio: 1;
          overflow: hidden;
          background-color: var(--linen-light);
          margin-bottom: 0.75rem;
        }

        .wear-five__image svg {
          display: block;
          width: 100%;
          height: 100%;
        }

        .wear-five__caption {
          font-family: var(--font-body);
          font-size: 12px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          text-align: center;
          color: var(--charcoal-light);
        }

        .wear-five--compact .wear-five__grid {
          gap: 0.75rem;
        }

        .wear-five--compact .wear-five__caption {
          font-size: 11px;
        }

        @media (max-width: 768px) {
          .wear-five__grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 480px) {
          .wear-five__grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}
