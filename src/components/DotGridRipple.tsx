import React, { useEffect, useRef } from 'react'

interface Ripple {
  x: number
  y: number
  startTime: number
}

interface DotGridRippleProps {
  isBlueprint: boolean
  containerRef: React.RefObject<HTMLElement | null>
}

export default function DotGridRipple({ isBlueprint, containerRef }: DotGridRippleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isBlueprintRef = useRef(isBlueprint)

  useEffect(() => {
    isBlueprintRef.current = isBlueprint
  }, [isBlueprint])

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const ripples: Ripple[] = []
    const mouse = { x: -9999, y: -9999, active: false }
    let width = container.clientWidth
    let height = container.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const spacing = 28

    // Build point coordinates in CSS pixel space
    let points = new Float32Array(0)
    const rebuildPoints = () => {
      width = container.clientWidth
      height = container.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))

      const cols = Math.ceil(width / spacing) + 1
      const rows = Math.ceil(height / spacing) + 1
      const arr = new Float32Array(cols * rows * 2)
      let idx = 0
      const offsetX = ((width % spacing) || spacing) / 2
      const offsetY = ((height % spacing) || spacing) / 2

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          arr[idx++] = offsetX + c * spacing
          arr[idx++] = offsetY + r * spacing
        }
      }
      points = arr
    }

    rebuildPoints()

    // Try WebGL first, fallback gracefully to 2D canvas
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true })

    let rafId = 0
    const startClock = performance.now()

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }

    const handlePointerLeave = () => {
      mouse.active = false
    }

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return
      const rect = container.getBoundingClientRect()
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        startTime: (performance.now() - startClock) / 1000,
      })
      if (ripples.length > 5) {
        ripples.shift()
      }
    }

    container.addEventListener('mousemove', handlePointerMove, { passive: true })
    container.addEventListener('mouseleave', handlePointerLeave)
    container.addEventListener('pointerdown', handlePointerDown, { passive: true })

    const resizeObserver = new ResizeObserver(() => {
      rebuildPoints()
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height)
        uploadBuffer()
      }
    })
    resizeObserver.observe(container)

    let program: WebGLProgram | null = null
    let positionBuffer: WebGLBuffer | null = null

    const uploadBuffer = () => {
      if (!gl || !positionBuffer) return
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW)
    }

    if (gl) {
      const vertSrc = `
        attribute vec2 a_pos;
        uniform vec2 u_res;
        uniform float u_dpr;
        uniform vec2 u_mouse;
        uniform float u_mouseActive;
        uniform float u_time;
        uniform vec3 u_ripples[5];
        uniform vec3 u_baseColor;
        uniform vec3 u_accentColor;
        uniform float u_baseAlpha;
        varying vec4 v_color;

        void main() {
          vec2 pos = a_pos;
          float influence = 0.0;
          float rippleWave = 0.0;

          // Mouse proximity glow
          if (u_mouseActive > 0.5) {
            float d = distance(pos, u_mouse);
            if (d < 130.0) {
              float m = 1.0 - (d / 130.0);
              influence += m * m * 0.65;
            }
          }

          // Expanding circular ripples from clicks
          for (int i = 0; i < 5; i++) {
            float rTime = u_ripples[i].z;
            if (rTime >= 0.0) {
              float age = u_time - rTime;
              if (age >= 0.0 && age < 1.6) {
                float radius = age * 360.0;
                float dist = distance(pos, u_ripples[i].xy);
                float band = abs(dist - radius);
                float width = 56.0;
                if (band < width) {
                  float fade = 1.0 - (age / 1.6);
                  float ring = cos((band / width) * 1.5707963);
                  float energy = ring * ring * fade;
                  rippleWave = max(rippleWave, energy);
                  if (dist > 0.001) {
                    vec2 dir = (pos - u_ripples[i].xy) / dist;
                    pos += dir * energy * 5.0;
                  }
                }
              }
            }
          }

          float total = clamp(influence + rippleWave * 1.25, 0.0, 1.0);
          vec3 col = mix(u_baseColor, u_accentColor, total);
          float alpha = clamp(u_baseAlpha + total * 0.72, 0.0, 0.95);
          v_color = vec4(col, alpha);

          vec2 zeroToOne = pos / u_res;
          vec2 clip = zeroToOne * 2.0 - 1.0;
          gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
          gl_PointSize = (2.1 + total * 3.6) * u_dpr;
        }
      `

      const fragSrc = `
        precision mediump float;
        varying vec4 v_color;

        void main() {
          vec2 c = gl_PointCoord - vec2(0.5);
          float r = dot(c, c);
          if (r > 0.25) discard;
          float soft = smoothstep(0.25, 0.08, r);
          gl_FragColor = vec4(v_color.rgb, v_color.a * soft);
        }
      `

      const compileShader = (type: number, source: string) => {
        const shader = gl.createShader(type)
        if (!shader) return null
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader)
          return null
        }
        return shader
      }

      const vs = compileShader(gl.VERTEX_SHADER, vertSrc)
      const fs = compileShader(gl.FRAGMENT_SHADER, fragSrc)
      if (vs && fs) {
        program = gl.createProgram()
        if (program) {
          gl.attachShader(program, vs)
          gl.attachShader(program, fs)
          gl.linkProgram(program)
          if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            program = null
          }
        }
      }

      if (program) {
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

        positionBuffer = gl.createBuffer()
        uploadBuffer()

        const aPos = gl.getAttribLocation(program, 'a_pos')
        const uRes = gl.getUniformLocation(program, 'u_res')
        const uDpr = gl.getUniformLocation(program, 'u_dpr')
        const uMouse = gl.getUniformLocation(program, 'u_mouse')
        const uMouseActive = gl.getUniformLocation(program, 'u_mouseActive')
        const uTime = gl.getUniformLocation(program, 'u_time')
        const uRipples = gl.getUniformLocation(program, 'u_ripples')
        const uBaseColor = gl.getUniformLocation(program, 'u_baseColor')
        const uAccentColor = gl.getUniformLocation(program, 'u_accentColor')
        const uBaseAlpha = gl.getUniformLocation(program, 'u_baseAlpha')

        const rippleData = new Float32Array(15)

        const renderGL = () => {
          const now = (performance.now() - startClock) / 1000
          const bp = isBlueprintRef.current

          // Prune expired ripples
          while (ripples.length > 0 && now - ripples[0].startTime > 1.65) {
            ripples.shift()
          }

          for (let i = 0; i < 5; i++) {
            const rp = ripples[i]
            if (rp) {
              rippleData[i * 3] = rp.x
              rippleData[i * 3 + 1] = rp.y
              rippleData[i * 3 + 2] = rp.startTime
            } else {
              rippleData[i * 3] = 0
              rippleData[i * 3 + 1] = 0
              rippleData[i * 3 + 2] = -10
            }
          }

          gl.clearColor(0, 0, 0, 0)
          gl.clear(gl.COLOR_BUFFER_BIT)
          gl.useProgram(program)

          gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
          gl.enableVertexAttribArray(aPos)
          gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

          gl.uniform2f(uRes, width, height)
          gl.uniform1f(uDpr, dpr)
          gl.uniform2f(uMouse, mouse.x, mouse.y)
          gl.uniform1f(uMouseActive, mouse.active && !prefersReducedMotion ? 1.0 : 0.0)
          gl.uniform1f(uTime, now)
          gl.uniform3fv(uRipples, rippleData)

          if (bp) {
            // Subtle drafting chalk blue dots with cyan wave highlight
            gl.uniform3f(uBaseColor, 147 / 255, 197 / 255, 253 / 255)
            gl.uniform3f(uAccentColor, 56 / 255, 189 / 255, 248 / 255)
            gl.uniform1f(uBaseAlpha, 0.22)
          } else {
            // Light editorial slate dots with emerald wave highlight
            gl.uniform3f(uBaseColor, 161 / 255, 161 / 255, 170 / 255)
            gl.uniform3f(uAccentColor, 16 / 255, 185 / 255, 129 / 255)
            gl.uniform1f(uBaseAlpha, 0.34)
          }

          gl.drawArrays(gl.POINTS, 0, points.length / 2)

          if (!prefersReducedMotion) {
            rafId = requestAnimationFrame(renderGL)
          }
        }

        renderGL()
      }
    }

    // 2D Canvas fallback if WebGL failed or was unavailable
    if (!gl || !program) {
      const ctx = canvas.getContext('2d')
      if (ctx) {
        const render2D = () => {
          const now = (performance.now() - startClock) / 1000
          const bp = isBlueprintRef.current
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.clearRect(0, 0, width, height)

          for (let i = 0; i < points.length; i += 2) {
            let x = points[i]
            let y = points[i + 1]
            let energy = 0

            if (mouse.active && !prefersReducedMotion) {
              const d = Math.hypot(x - mouse.x, y - mouse.y)
              if (d < 120) energy += Math.pow(1 - d / 120, 2) * 0.65
            }

            for (const rp of ripples) {
              const age = now - rp.startTime
              if (age >= 0 && age < 1.6) {
                const rad = age * 360
                const dist = Math.hypot(x - rp.x, y - rp.y)
                const band = Math.abs(dist - rad)
                if (band < 56) {
                  const e = Math.pow(Math.cos((band / 56) * (Math.PI / 2)), 2) * (1 - age / 1.6)
                  energy = Math.max(energy, e)
                }
              }
            }

            const clamped = Math.min(1, energy)
            const radius = 1.05 + clamped * 1.8
            ctx.beginPath()
            ctx.arc(x, y, radius, 0, Math.PI * 2)
            if (clamped > 0.1) {
              ctx.fillStyle = bp
                ? `rgba(56, 189, 248, ${0.25 + clamped * 0.65})`
                : `rgba(16, 185, 129, ${0.35 + clamped * 0.6})`
            } else {
              ctx.fillStyle = bp ? 'rgba(147, 197, 253, 0.2)' : 'rgba(161, 161, 170, 0.34)'
            }
            ctx.fill()
          }

          if (!prefersReducedMotion) {
            rafId = requestAnimationFrame(render2D)
          }
        }
        render2D()
      }
    }

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      container.removeEventListener('mousemove', handlePointerMove)
      container.removeEventListener('mouseleave', handlePointerLeave)
      container.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [containerRef])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  )
}
