import React, { useState, useRef, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { 
  Pencil, 
  Square, 
  Circle, 
  ArrowRight, 
  Type, 
  Trash2, 
  Undo, 
  Redo,
  Save,
  X,
  Maximize,
  Minimize
} from 'lucide-react'

const AnnotationTool = ({ 
  imageUrl, 
  initialAnnotations = [], 
  onSave, 
  onCancel,
  readOnly = false
}) => {
  const [annotations, setAnnotations] = useState(initialAnnotations)
  const [currentTool, setCurrentTool] = useState('pencil')
  const [currentColor, setCurrentColor] = useState('#FF3B30')
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentAnnotation, setCurrentAnnotation] = useState(null)
  const [history, setHistory] = useState([])
  const [redoStack, setRedoStack] = useState([])
  const [fullscreen, setFullscreen] = useState(false)
  
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  
  const colors = [
    '#FF3B30', // Red
    '#FF9500', // Orange
    '#FFCC00', // Yellow
    '#34C759', // Green
    '#007AFF', // Blue
    '#5856D6', // Purple
    '#FF2D55', // Pink
    '#FFFFFF', // White
    '#000000', // Black
  ]
  
  // Load image and set canvas dimensions
  useEffect(() => {
    const image = new Image()
    image.src = imageUrl
    image.onload = () => {
      imageRef.current = image
      
      if (canvasRef.current) {
        const canvas = canvasRef.current
        const container = containerRef.current
        
        // Set canvas dimensions to match container while maintaining aspect ratio
        const containerWidth = container.clientWidth
        const containerHeight = container.clientHeight
        
        const imageAspectRatio = image.width / image.height
        const containerAspectRatio = containerWidth / containerHeight
        
        let canvasWidth, canvasHeight
        
        if (imageAspectRatio > containerAspectRatio) {
          // Image is wider than container
          canvasWidth = containerWidth
          canvasHeight = containerWidth / imageAspectRatio
        } else {
          // Image is taller than container
          canvasHeight = containerHeight
          canvasWidth = containerHeight * imageAspectRatio
        }
        
        canvas.width = canvasWidth
        canvas.height = canvasHeight
        
        // Draw image and annotations
        drawCanvas()
      }
    }
  }, [imageUrl, fullscreen])
  
  // Draw canvas with image and annotations
  const drawCanvas = () => {
    if (!canvasRef.current || !imageRef.current) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Draw image
    ctx.drawImage(imageRef.current, 0, 0, canvas.width, canvas.height)
    
    // Draw annotations
    annotations.forEach(annotation => {
      drawAnnotation(ctx, annotation)
    })
  }
  
  // Draw a single annotation
  const drawAnnotation = (ctx, annotation) => {
    ctx.strokeStyle = annotation.color
    ctx.fillStyle = annotation.color
    ctx.lineWidth = annotation.lineWidth || 3
    
    switch (annotation.type) {
      case 'pencil':
        if (annotation.points.length < 2) return
        
        ctx.beginPath()
        ctx.moveTo(
          annotation.points[0].x * canvasRef.current.width, 
          annotation.points[0].y * canvasRef.current.height
        )
        
        for (let i = 1; i < annotation.points.length; i++) {
          ctx.lineTo(
            annotation.points[i].x * canvasRef.current.width, 
            annotation.points[i].y * canvasRef.current.height
          )
        }
        
        ctx.stroke()
        break
        
      case 'rectangle':
        const rectWidth = (annotation.endX - annotation.startX) * canvasRef.current.width
        const rectHeight = (annotation.endY - annotation.startY) * canvasRef.current.height
        
        ctx.beginPath()
        ctx.rect(
          annotation.startX * canvasRef.current.width,
          annotation.startY * canvasRef.current.height,
          rectWidth,
          rectHeight
        )
        ctx.stroke()
        break
        
      case 'circle':
        const centerX = ((annotation.startX + annotation.endX) / 2) * canvasRef.current.width
        const centerY = ((annotation.startY + annotation.endY) / 2) * canvasRef.current.height
        
        const radiusX = Math.abs(annotation.endX - annotation.startX) * canvasRef.current.width / 2
        const radiusY = Math.abs(annotation.endY - annotation.startY) * canvasRef.current.height / 2
        
        ctx.beginPath()
        ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI)
        ctx.stroke()
        break
        
      case 'arrow':
        const startX = annotation.startX * canvasRef.current.width
        const startY = annotation.startY * canvasRef.current.height
        const endX = annotation.endX * canvasRef.current.width
        const endY = annotation.endY * canvasRef.current.height
        
        // Draw line
        ctx.beginPath()
        ctx.moveTo(startX, startY)
        ctx.lineTo(endX, endY)
        ctx.stroke()
        
        // Draw arrowhead
        const angle = Math.atan2(endY - startY, endX - startX)
        const arrowLength = 15
        
        ctx.beginPath()
        ctx.moveTo(endX, endY)
        ctx.lineTo(
          endX - arrowLength * Math.cos(angle - Math.PI / 6),
          endY - arrowLength * Math.sin(angle - Math.PI / 6)
        )
        ctx.moveTo(endX, endY)
        ctx.lineTo(
          endX - arrowLength * Math.cos(angle + Math.PI / 6),
          endY - arrowLength * Math.sin(angle + Math.PI / 6)
        )
        ctx.stroke()
        break
        
      case 'text':
        ctx.font = '16px Arial'
        ctx.fillText(
          annotation.text,
          annotation.x * canvasRef.current.width,
          annotation.y * canvasRef.current.height
        )
        break
        
      default:
        break
    }
  }
  
  // Handle mouse down
  const handleMouseDown = (e) => {
    if (readOnly) return
    
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    
    // Calculate normalized coordinates (0-1)
    const x = (e.clientX - rect.left) / canvas.width
    const y = (e.clientY - rect.top) / canvas.height
    
    setIsDrawing(true)
    
    // Save current state to history
    setHistory([...history, [...annotations]])
    setRedoStack([])
    
    // Create new annotation based on current tool
    switch (currentTool) {
      case 'pencil':
        const newPencilAnnotation = {
          id: uuidv4(),
          type: 'pencil',
          color: currentColor,
          lineWidth: 3,
          points: [{ x, y }]
        }
        setCurrentAnnotation(newPencilAnnotation)
        setAnnotations([...annotations, newPencilAnnotation])
        break
        
      case 'rectangle':
        const newRectAnnotation = {
          id: uuidv4(),
          type: 'rectangle',
          color: currentColor,
          lineWidth: 3,
          startX: x,
          startY: y,
          endX: x,
          endY: y
        }
        setCurrentAnnotation(newRectAnnotation)
        setAnnotations([...annotations, newRectAnnotation])
        break
        
      case 'circle':
        const newCircleAnnotation = {
          id: uuidv4(),
          type: 'circle',
          color: currentColor,
          lineWidth: 3,
          startX: x,
          startY: y,
          endX: x,
          endY: y
        }
        setCurrentAnnotation(newCircleAnnotation)
        setAnnotations([...annotations, newCircleAnnotation])
        break
        
      case 'arrow':
        const newArrowAnnotation = {
          id: uuidv4(),
          type: 'arrow',
          color: currentColor,
          lineWidth: 3,
          startX: x,
          startY: y,
          endX: x,
          endY: y
        }
        setCurrentAnnotation(newArrowAnnotation)
        setAnnotations([...annotations, newArrowAnnotation])
        break
        
      case 'text':
        const text = prompt('Enter text:')
        if (text) {
          const newTextAnnotation = {
            id: uuidv4(),
            type: 'text',
            color: currentColor,
            text,
            x,
            y
          }
          setAnnotations([...annotations, newTextAnnotation])
          drawCanvas()
        }
        setIsDrawing(false)
        break
        
      default:
        break
    }
  }
  
  // Handle mouse move
  const handleMouseMove = (e) => {
    if (!isDrawing || readOnly) return
    
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    
    // Calculate normalized coordinates (0-1)
    const x = (e.clientX - rect.left) / canvas.width
    const y = (e.clientY - rect.top) / canvas.height
    
    // Update annotation based on current tool
    switch (currentTool) {
      case 'pencil':
        const updatedAnnotations = annotations.map(a => 
          a.id === currentAnnotation.id
            ? { ...a, points: [...a.points, { x, y }] }
            : a
        )
        setAnnotations(updatedAnnotations)
        setCurrentAnnotation({ ...currentAnnotation, points: [...currentAnnotation.points, { x, y }] })
        break
        
      case 'rectangle':
      case 'circle':
      case 'arrow':
        const updatedShapeAnnotations = annotations.map(a => 
          a.id === currentAnnotation.id
            ? { ...a, endX: x, endY: y }
            : a
        )
        setAnnotations(updatedShapeAnnotations)
        setCurrentAnnotation({ ...currentAnnotation, endX: x, endY: y })
        break
        
      default:
        break
    }
    
    drawCanvas()
  }
  
  // Handle mouse up
  const handleMouseUp = () => {
    setIsDrawing(false)
    setCurrentAnnotation(null)
  }
  
  // Handle undo
  const handleUndo = () => {
    if (history.length === 0) return
    
    const previousState = history[history.length - 1]
    const newHistory = history.slice(0, -1)
    
    setRedoStack([...redoStack, [...annotations]])
    setAnnotations(previousState)
    setHistory(newHistory)
  }
  
  // Handle redo
  const handleRedo = () => {
    if (redoStack.length === 0) return
    
    const nextState = redoStack[redoStack.length - 1]
    const newRedoStack = redoStack.slice(0, -1)
    
    setHistory([...history, [...annotations]])
    setAnnotations(nextState)
    setRedoStack(newRedoStack)
  }
  
  // Handle clear all
  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all annotations?')) {
      setHistory([...history, [...annotations]])
      setRedoStack([])
      setAnnotations([])
    }
  }
  
  // Handle save
  const handleSave = () => {
    if (onSave) {
      onSave(annotations)
    }
  }
  
  // Handle toggle fullscreen
  const handleToggleFullscreen = () => {
    setFullscreen(!fullscreen)
  }
  
  // Update canvas when annotations change
  useEffect(() => {
    drawCanvas()
  }, [annotations])
  
  return (
    <div className={`annotation-tool ${fullscreen ? 'fixed inset-0 z-50 bg-black' : ''}`}>
      <div className="flex flex-col h-full">
        {/* Toolbar */}
        <div className="bg-gray-800 text-white p-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {!readOnly && (
              <>
                <button 
                  className={`p-2 rounded ${currentTool === 'pencil' ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
                  onClick={() => setCurrentTool('pencil')}
                  title="Pencil"
                >
                  <Pencil size={16} />
                </button>
                <button 
                  className={`p-2 rounded ${currentTool === 'rectangle' ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
                  onClick={() => setCurrentTool('rectangle')}
                  title="Rectangle"
                >
                  <Square size={16} />
                </button>
                <button 
                  className={`p-2 rounded ${currentTool === 'circle' ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
                  onClick={() => setCurrentTool('circle')}
                  title="Circle"
                >
                  <Circle size={16} />
                </button>
                <button 
                  className={`p-2 rounded ${currentTool === 'arrow' ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
                  onClick={() => setCurrentTool('arrow')}
                  title="Arrow"
                >
                  <ArrowRight size={16} />
                </button>
                <button 
                  className={`p-2 rounded ${currentTool === 'text' ? 'bg-gray-600' : 'hover:bg-gray-700'}`}
                  onClick={() => setCurrentTool('text')}
                  title="Text"
                >
                  <Type size={16} />
                </button>
                
                <div className="h-6 border-l border-gray-600 mx-1"></div>
                
                <div className="flex items-center space-x-1">
                  {colors.map(color => (
                    <button
                      key={color}
                      className={`w-5 h-5 rounded-full ${currentColor === color ? 'ring-2 ring-white' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setCurrentColor(color)}
                      title={color}
                    />
                  ))}
                </div>
                
                <div className="h-6 border-l border-gray-600 mx-1"></div>
                
                <button 
                  className="p-2 rounded hover:bg-gray-700"
                  onClick={handleUndo}
                  disabled={history.length === 0}
                  title="Undo"
                >
                  <Undo size={16} className={history.length === 0 ? 'opacity-50' : ''} />
                </button>
                <button 
                  className="p-2 rounded hover:bg-gray-700"
                  onClick={handleRedo}
                  disabled={redoStack.length === 0}
                  title="Redo"
                >
                  <Redo size={16} className={redoStack.length === 0 ? 'opacity-50' : ''} />
                </button>
                <button 
                  className="p-2 rounded hover:bg-gray-700"
                  onClick={handleClearAll}
                  title="Clear All"
                >
                  <Trash2 size={16} />
                </button>
              </>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              className="p-2 rounded hover:bg-gray-700"
              onClick={handleToggleFullscreen}
              title={fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {fullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            </button>
            
            {!readOnly && (
              <button
                className="p-2 rounded hover:bg-gray-700"
                onClick={handleSave}
                title="Save"
              >
                <Save size={16} />
              </button>
            )}
            
            <button
              className="p-2 rounded hover:bg-gray-700"
              onClick={onCancel}
              title="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>
        
        {/* Canvas */}
        <div 
          ref={containerRef}
          className={`relative flex-grow overflow-hidden ${fullscreen ? 'flex items-center justify-center' : ''}`}
          style={{ height: fullscreen ? 'calc(100vh - 48px)' : '400px' }}
        >
          <canvas
            ref={canvasRef}
            className="mx-auto"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          />
        </div>
      </div>
    </div>
  )
}

export default AnnotationTool

