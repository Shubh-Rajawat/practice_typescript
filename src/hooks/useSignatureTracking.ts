import { useRef, useState, useEffect } from "react";

const useSignatureTracking = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(
    null
  );
  const [endPoint, setEndPoint] = useState<{ x: number; y: number } | null>(
    null
  );

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      setStartPoint(null);
      setEndPoint(null); // Reset the rectangle coordinates
    }
  };

  // Clear the canvas on mount to initialize it
  useEffect(() => {
    clearCanvas();
  }, []); // Run only once when the component mounts

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isDrawingMode) return;
    setIsDrawing(true);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      setStartPoint({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawingMode || !isDrawing || !startPoint) return;
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      const end = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      drawRectangle(startPoint, end); // Draw in real-time as the mouse moves
    }
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDrawingMode) return;
    setIsDrawing(false);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect && startPoint) {
      const end = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      setEndPoint(end); // Finalize the rectangle
    }
  };

  const drawRectangle = (
    start: { x: number; y: number },
    end: { x: number; y: number }
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Clear canvas and draw only the current rectangle
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.beginPath();
    context.rect(start.x, start.y, end.x - start.x, end.y - start.y);
    context.lineWidth = 2;
    context.strokeStyle = "red"; // Set the rectangle color
    context.stroke();
  };

  const toggleDrawingMode = () => {
    setIsDrawingMode((prev) => !prev);
  };

  return {
    canvasRef,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    clearCanvas,
    isDrawingMode,
    toggleDrawingMode,
    startPoint,
    endPoint,
    setIsDrawingMode,
  };
};

export default useSignatureTracking;
