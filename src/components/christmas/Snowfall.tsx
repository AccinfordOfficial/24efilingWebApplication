import { useEffect, useRef, useState } from 'react';

interface SnowfallProps {
    density?: number; // Number of snowflakes
    speed?: number; // Base speed factor
}

interface Snowflake {
    x: number;
    y: number;
    radius: number;
    density: number;
    fallSpeed: number;
    wind: number;
    opacity: number;
}

const Snowfall = ({ density = 150, speed = 1 }: SnowfallProps) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size to full window
        canvas.width = windowSize.width;
        canvas.height = windowSize.height;

        // Adjust density based on screen width (fewer flakes on mobile)
        const adjustedDensity = windowSize.width < 768 ? Math.floor(density / 2) : density;

        const particles: Snowflake[] = [];

        // Initialize particles
        for (let i = 0; i < adjustedDensity; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 4 + 1,
                density: Math.random() * adjustedDensity,
                fallSpeed: (Math.random() * 1 + 0.5) * speed,
                wind: Math.random() * 0.5 - 0.25,
                opacity: Math.random() * 0.5 + 0.3
            });
        }

        let animationFrameId: number;

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = 'white';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                ctx.beginPath();
                ctx.globalAlpha = p.opacity;
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, true);
                ctx.fill();

                // Update position
                p.y += p.fallSpeed;
                p.x += p.wind;

                // Wave motion
                p.x += Math.cos(p.y * 0.01) * 0.5;

                // Reset if out of view
                if (p.y > canvas.height) {
                    p.x = Math.random() * canvas.width;
                    p.y = -10; // Start slightly above
                }
                if (p.x > canvas.width + 5 || p.x < -5) {
                    if (p.x > canvas.width + 5) p.x = -5;
                    else p.x = canvas.width + 5;
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [windowSize, density, speed]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[9999]"
            style={{ pointerEvents: 'none' }} // Double insurance
        />
    );
};

export default Snowfall;
