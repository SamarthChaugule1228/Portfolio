import { useEffect, useRef } from "react";

const MatrixRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setSize();

    const columns = [];
    const fontSize = 16;
    const letters = "01";

    const initialize = () => {
      const cols = Math.floor(canvas.width / fontSize);
      for (let i = 0; i < cols; i += 1) {
        columns[i] = 1;
      }
    };

    initialize();

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0ee";
      ctx.font = `${fontSize}px monospace`;

      columns.forEach((y, index) => {
        const text = letters[Math.floor(Math.random() * letters.length)];
        const x = index * fontSize;
        ctx.fillText(text, x, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          columns[index] = 0;
        }
        columns[index] += 1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", setSize);
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", setSize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 -z-10" />;
};

export default MatrixRain;
