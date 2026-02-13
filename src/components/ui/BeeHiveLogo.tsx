'use client';




export default function BeeHiveLogo({ className = "" }: { className?: string }) {
    return (
        <div className={`relative ${className}`} aria-label="BeeHive Logo">
            <svg
                viewBox="0 0 400 120"
                className="w-full h-full overflow-visible"
                xmlns="http://www.w3.org/2000/svg"
                shapeRendering="geometricPrecision"
            >
                {/* Text Stroke Animation */}
                <text
                    x="50%"
                    y="50%"
                    dy=".35em"
                    textAnchor="middle"
                    className="font-pacifico text-[8rem] stroke-yellow-400 fill-transparent"
                    style={{
                        strokeWidth: '2px',
                    }}
                >
                    {"BeeHive".split('').map((char, index) => (
                        <tspan
                            key={index}
                            style={{
                                strokeDasharray: '1000',
                                strokeDashoffset: '1000',
                                animation: `drawStroke 0.8s ease-out forwards ${index * 0.25}s, fadeOut 0.5s ease-out forwards ${index * 0.25 + 0.8}s`,
                            }}
                        >
                            {char}
                        </tspan>
                    ))}
                </text>

                {/* Text Fill Animation */}
                <text
                    x="50%"
                    y="50%"
                    dy=".35em"
                    textAnchor="middle"
                    className="font-pacifico text-[8rem] fill-yellow-400"
                >
                    {"BeeHive".split('').map((char, index) => (
                        <tspan
                            key={index}
                            className="opacity-0"
                            style={{
                                animation: `fadeIn 0.5s ease-out forwards ${index * 0.25 + 0.8}s`,
                            }}
                        >
                            {char}
                        </tspan>
                    ))}
                </text>
            </svg>
            <style jsx>{`
        @keyframes drawStroke {
          from {
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }
        .font-pacifico {
          font-family: var(--font-pacifico), cursive;
          font-weight: 400;
          letter-spacing: -0.05em;
        }
      `}</style>
        </div>
    );
}
