import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const DrawingCanvas = () => {

  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const colorRef = useRef('#000000')
  const lineWidthRef = useRef(4);

  const [color, setColor] = useState('#000000');
  const [lineWidth, setLineWidth] = useState(4);

  useEffect(() => {

    let isDrawing = false
    let prevX = null;
    let prevY = null;

    const canvas = canvasRef.current;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ctx = canvas.getContext("2d");
    ctx.lineCap = "round";
    ctxRef.current = ctx;

    const getMousePos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return{
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const startDrawing = (e) => {
      isDrawing = true;
      const {x, y} = getMousePos(e);
      prevX = x;
      prevY = y;
    };

    const draw = (e) => {
      if (isDrawing){
        const {x, y} = getMousePos(e);
        drawLine(prevX, prevY, x, y, colorRef.current, lineWidthRef.current, true);
        prevX = x;
        prevY = y;
        }
    };

    const stopDrawing = () => {
      isDrawing = false;
      prevX = null;
      prevY = null;
    };

    canvas.addEventListener("mousedown", startDrawing);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);

    socket.on("draw", ({prevX, prevY, x, y, color, lineWidth}) => {
      drawLine(prevX, prevY, x, y, color, lineWidth, false);
    });

    const drawLine = (x1, y1, x2, y2, color, width, emit) => {
    const ctx = ctxRef.current;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.closePath();

    if(emit){
      socket.emit('draw', {prevX: x1, prevY: y1, x: x2, y: y2, color, lineWidth: width});
    }
  }

    return () => {
      canvas.removeEventListener("mousedown", startDrawing);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", stopDrawing);
      canvas.removeEventListener('mouseleave', stopDrawing)
      socket.off("draw");
    };
  }, []);

  useEffect(() => {
    colorRef.current = color;
  }, [color]);

  useEffect(() => {
    lineWidthRef.current = lineWidth;
  }, [lineWidth]);

  socket.on('clear', () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    })
    
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    socket.emit('clear')
  };

  const saveImage = () => {
    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = "drawing.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="relative">
      <div className="absolute top-4 left-4 z-10 bg-white/70 backdrop-blur-md shadow-lg rounded-xl px-4 py-3 flex gap-4 items-center">
        <label className="font-semibold text-sm">🎨</label>
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <label className="font-semibold text-sm">🖊️</label>
        <input
          type="range"
          min="1"
          max="20"
          value={lineWidth}
          onChange={(e) => setLineWidth(Number(e.target.value))}
        />

        <button
          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
          onClick={clearCanvas}
        >
          Clear
        </button>
        <button
          className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
          onClick={saveImage}
        >
          Save
        </button>
      </div>

      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-screen h-screen cursor-crosshair"
      />
    </div>
  );
};

export default DrawingCanvas;
