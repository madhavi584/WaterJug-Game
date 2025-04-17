"use client"

import { useEffect, useRef } from "react"

interface WaterJugProps {
  capacity: number
  current: number
}

export function WaterJug({ capacity, current }: WaterJugProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Calculate dimensions
    const jugWidth = canvas.width * 0.6
    const jugHeight = canvas.height * 0.8
    const jugX = (canvas.width - jugWidth) / 2
    const jugY = canvas.height * 0.1
    const wallThickness = 10

    // Draw jug outline
    ctx.fillStyle = "#e5e7eb" // Light gray
    ctx.fillRect(jugX, jugY, jugWidth, jugHeight)

    // Draw jug inner area
    ctx.fillStyle = "#f9fafb" // Lighter gray
    ctx.fillRect(
      jugX + wallThickness,
      jugY + wallThickness,
      jugWidth - wallThickness * 2,
      jugHeight - wallThickness * 2,
    )

    // Calculate water height based on current/capacity ratio
    const waterHeight = ((jugHeight - wallThickness * 2) * current) / capacity
    const waterY = jugY + jugHeight - wallThickness - waterHeight

    // Draw water
    if (current > 0) {
      // Create gradient for water
      const waterGradient = ctx.createLinearGradient(
        jugX + wallThickness,
        waterY,
        jugX + jugWidth - wallThickness,
        waterY + waterHeight,
      )
      waterGradient.addColorStop(0, "#3b82f6") // Blue
      waterGradient.addColorStop(1, "#60a5fa") // Lighter blue

      ctx.fillStyle = waterGradient
      ctx.fillRect(jugX + wallThickness, waterY, jugWidth - wallThickness * 2, waterHeight)

      // Add wave effect on top of water
      ctx.beginPath()
      ctx.moveTo(jugX + wallThickness, waterY)

      const waveAmplitude = 3
      const waveFrequency = 6

      for (let x = 0; x <= jugWidth - wallThickness * 2; x++) {
        const y = waterY + Math.sin(x / waveFrequency) * waveAmplitude
        ctx.lineTo(jugX + wallThickness + x, y)
      }

      ctx.lineTo(jugX + jugWidth - wallThickness, waterY)
      ctx.closePath()
      ctx.fillStyle = "#93c5fd" // Very light blue
      ctx.fill()
    }

    // Draw measurement lines
    ctx.strokeStyle = "#9ca3af" // Gray
    ctx.lineWidth = 1

    const numLines = capacity
    const lineSpacing = (jugHeight - wallThickness * 2) / numLines

    for (let i = 1; i <= numLines; i++) {
      const lineY = jugY + jugHeight - wallThickness - i * lineSpacing

      ctx.beginPath()
      ctx.moveTo(jugX + wallThickness, lineY)
      ctx.lineTo(jugX + wallThickness + 10, lineY)
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(jugX + jugWidth - wallThickness, lineY)
      ctx.lineTo(jugX + jugWidth - wallThickness - 10, lineY)
      ctx.stroke()

      // Add measurement text
      ctx.fillStyle = "#4b5563" // Dark gray
      ctx.font = "12px sans-serif"
      ctx.textAlign = "right"
      ctx.fillText(i.toString(), jugX - 5, lineY + 4)
    }

    // Display current amount
    ctx.fillStyle = "#1e40af" // Dark blue
    ctx.font = "bold 16px sans-serif"
    ctx.textAlign = "center"
    ctx.fillText(`${current}/${capacity} units`, canvas.width / 2, jugY + jugHeight + 25)
  }, [capacity, current])

  return (
    <canvas
      ref={canvasRef}
      width={200}
      height={250}
      className="border border-gray-200 rounded-lg shadow-inner bg-white"
    />
  )
}
