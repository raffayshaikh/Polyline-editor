import { useRef, useState, useEffect } from "react";

export default function Polyline() {
  const canvasRef = useRef(null);
  const [points, setPoints] = useState([]);

  // click to add point
  const handleClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();

    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);

    setPoints([...points, { x, y }]);
  };

  // draw whenever points change
  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    ctx.clearRect(0, 0, 600, 400);

    // draw line
    if (points.length > 0) {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }

      ctx.stroke();
    }

    // draw points
    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fill();
    });

  }, [points]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Polyline Editor</h2>

      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        onClick={handleClick}
        style={{ border: "1px solid black" }}
      />

      <br /><br />

      <button onClick={() => setPoints([])}>
        Clear
      </button>
    </div>
  );
}