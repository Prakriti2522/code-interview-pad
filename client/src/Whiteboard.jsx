import React, { useRef, useEffect, useState } from "react";

export default function Whiteboard({ socket, roomId }) {
  const canvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#38bdf8");
  const prevPos = useRef({ x: 0, y: 0 });

  const drawSegment = (x0, y0, x1, y1, strokeColor) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
  };

  useEffect(() => {
    socket.on("receive-line", ({ x0, y0, x1, y1, color: c }) => {
      drawSegment(x0, y0, x1, y1, c);
    });
    socket.on("receive-clear", () => {
      const canvas = canvasRef.current;
      if (canvas) canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    });
    return () => {
      socket.off("receive-line");
      socket.off("receive-clear");
    };
  }, [socket]);

  const getCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseDown = (e) => {
    setDrawing(true);
    prevPos.current = getCoords(e);
  };

  const handleMouseMove = (e) => {
    if (!drawing) return;
    const curr = getCoords(e);
    const line = { x0: prevPos.current.x, y0: prevPos.current.y, x1: curr.x, y1: curr.y, color };
    drawSegment(line.x0, line.y0, line.x1, line.y1, color);
    socket.emit("draw-line", { roomId, line });
    prevPos.current = curr;
  };

  const clearBoard = () => {
    const canvas = canvasRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    socket.emit("clear-board", roomId);
  };

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "#141414" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 14px", background: "#1f1f23", borderBottom: "1px solid #333" }}>
        <span style={{ fontSize: "13px", color: "#a1a1aa" }}>Pen Color:</span>
        {["#38bdf8", "#4ade80", "#facc15", "#f87171", "#ffffff"].map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            style={{ width: "20px", height: "20px", borderRadius: "50%", background: c, border: color === c ? "2px solid white" : "none", cursor: "pointer" }}
          />
        ))}
        <button onClick={clearBoard} style={{ marginLeft: "auto", padding: "4px 10px", fontSize: "12px", background: "#ef4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Clear Board
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={900}
        height={600}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={() => setDrawing(false)}
        onMouseLeave={() => setDrawing(false)}
        style={{ flex: 1, cursor: "crosshair" }}
      />
    </div>
  );
}