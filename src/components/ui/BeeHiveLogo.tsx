'use client';

import { useEffect, useState } from 'react';

export default function BeeHiveLogo({ className = "" }: { className?: string }) {
    const [startFill, setStartFill] = useState(false);

    useEffect(() => {
        // Start fill animation after stroke animation completes (approx 2.5s)
        const timer = setTimeout(() => {
            setStartFill(true);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`relative ${className}`} aria-label="BeeHive Logo">
            <svg
                viewBox="0 0 400 120"
                className="w-full h-full overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Text Stroke Animation */}
                <text
                    x="50%"
                    y="50%"
                    dy=".35em"
                    textAnchor="middle"
                    className="font-chewy text-[8rem] stroke-yellow-400 fill-transparent"
                    style={{
                        strokeWidth: '2px',
                        strokeDasharray: '1000',
                        strokeDashoffset: '1000',
                        animation: 'drawStroke 2.5s ease-out forwards',
                        filter: 'url(#glow)',
                    }}
                >
                    BeeHive
                </text>

                {/* Text Fill Animation */}
                <text
                    x="50%"
                    y="50%"
                    dy=".35em"
                    textAnchor="middle"
                    className={`font-chewy text-[8rem] fill-yellow-400 transition-opacity duration-1000 ease-in-out ${startFill ? 'opacity-100' : 'opacity-0'
                        }`}
                    style={{
                        filter: 'drop-shadow(0 0 10px rgba(250, 204, 21, 0.5))',
                    }}
                >
                    BeeHive
                </text>
            </svg>
            <style jsx>{`
        @keyframes drawStroke {
          to {
            stroke-dashoffset: 0;
          }
        }
        .font-chewy {
          font-family: var(--font-chewy), cursive;
        }
      `}</style>
        </div>
    );
}
