import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { WebGLStage, type WebGLSetupContext } from './WebGLStage'

function createObsidianGrainTexture(): THREE.CanvasTexture {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#555555'
  ctx.fillRect(0, 0, size, size)

  // Stone/mineral mottled grain
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * size
    const y = Math.random() * size
    const r = 1 + Math.random() * 5
    const v = Math.floor(45 + Math.random() * 145)
    ctx.fillStyle = `rgba(${v},${v},${v},0.16)`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // Fine brushed micro-scratches for realistic metallic/stone specular breakup
  for (let i = 0; i < 180; i++) {
    const x = Math.random() * size
    const y = Math.random() * size
    const len = 18 + Math.random() * 75
    const angle = Math.random() * Math.PI
    const v = Math.floor(140 + Math.random() * 105)
    ctx.strokeStyle = `rgba(${v},${v},${v},0.12)`
    ctx.lineWidth = 0.8 + Math.random() * 1.2
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  return tex
}

interface BlockSpec {
  size: [number, number, number]
  pos: [number, number, number]
  kind: 'obsidian' | 'glass'
  glow: 'orange' | 'lime'
}

const CLUSTER_BLOCKS: BlockSpec[] = [
  // Centerpiece frosted crystal cube + flanking obsidian monoliths
  { size: [1.35, 1.35, 1.35], pos: [0.05, 0.05, 0.35], kind: 'glass', glow: 'lime' },
  { size: [1.18, 1.18, 1.18], pos: [-0.95, 0.82, -0.25], kind: 'obsidian', glow: 'orange' },
  { size: [1.1, 1.35, 1.05], pos: [0.72, 1.02, -0.35], kind: 'obsidian', glow: 'orange' },
  { size: [1.05, 1.45, 0.92], pos: [-1.05, -0.78, 0.15], kind: 'obsidian', glow: 'orange' },
  { size: [1.28, 0.92, 1.22], pos: [0.95, -0.45, -0.15], kind: 'obsidian', glow: 'lime' },
  { size: [0.72, 1.68, 0.86], pos: [1.45, 0.18, 0.25], kind: 'glass', glow: 'lime' },
  { size: [1.12, 0.72, 1.12], pos: [-0.32, 0.62, 0.68], kind: 'glass', glow: 'orange' },
  { size: [0.95, 0.85, 1.08], pos: [0.35, -1.18, 0.38], kind: 'obsidian', glow: 'lime' },
  { size: [0.82, 0.95, 0.82], pos: [-0.42, -0.42, -0.78], kind: 'glass', glow: 'orange' },
  { size: [0.88, 0.76, 0.96], pos: [0.18, 0.55, -0.82], kind: 'obsidian', glow: 'lime' },
]

function setupPrismCluster({ scene, camera, renderer, width, height }: WebGLSetupContext) {
  camera.position.set(0, 0, 7.0)
  scene.background = new THREE.Color(0x03040a)

  // Studio environment reflections make frosted glass & chamfered obsidian look truly 3D
  const pmrem = new THREE.PMREMGenerator(renderer)
  const roomEnv = new RoomEnvironment()
  const envTarget = pmrem.fromScene(roomEnv, 0.04)
  scene.environment = envTarget.texture
  scene.environmentIntensity = 0.75
  roomEnv.dispose()

  const grainTex = createObsidianGrainTexture()

  // Post-processing UnrealBloomPass for radiant orange & acid-lime seam glow
  const composer = new EffectComposer(renderer)
  const renderPass = new RenderPass(scene, camera)
  composer.addPass(renderPass)

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.78, 0.55, 0.82)
  composer.addPass(bloomPass)
  composer.addPass(new OutputPass())

  const rig = new THREE.Group()
  scene.add(rig)

  // Cluster tilted diagonally like the sculptural Rubik/tesseract composition
  const cluster = new THREE.Group()
  cluster.rotation.set(0.52, -0.62, 0.42)
  rig.add(cluster)

  // Internal molten-orange & acid-lime lights casting bounce glow across glass and stone
  const orangeLight = new THREE.PointLight(0xff5a1f, 24, 9)
  orangeLight.position.set(-1.3, 0.3, 1.1)
  cluster.add(orangeLight)

  const limeLight = new THREE.PointLight(0xbef264, 22, 9)
  limeLight.position.set(1.3, -0.2, 1.1)
  cluster.add(limeLight)

  const rimLight = new THREE.DirectionalLight(0xe4e9f2, 1.35)
  rimLight.position.set(3, 5, 4)
  scene.add(rimLight)

  const obsidianMat = new THREE.MeshPhysicalMaterial({
    color: 0x11131a,
    metalness: 0.76,
    roughness: 0.44,
    bumpMap: grainTex,
    bumpScale: 0.025,
    roughnessMap: grainTex,
    clearcoat: 0.48,
    clearcoatRoughness: 0.24,
  })

  const frostedGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x262b36,
    metalness: 0.08,
    roughness: 0.16,
    transmission: 0.84,
    thickness: 1.15,
    ior: 1.52,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    attenuationColor: new THREE.Color(0x1b202b),
    attenuationDistance: 2.2,
  })

  // HDR emissive materials (>1.0) trigger selective UnrealBloomPass on edges only
  const orangeEdgeMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(3.4, 0.95, 0.12),
    toneMapped: false,
  })

  const limeEdgeMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(2.1, 3.3, 0.25),
    toneMapped: false,
  })

  const blockEntries = CLUSTER_BLOCKS.map((spec) => {
    const sub = new THREE.Group()
    const geo = new RoundedBoxGeometry(spec.size[0], spec.size[1], spec.size[2], 3, 0.035)
    const mesh = new THREE.Mesh(geo, spec.kind === 'obsidian' ? obsidianMat : frostedGlassMat)
    sub.add(mesh)

    const edgeGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(spec.size[0] * 0.996, spec.size[1] * 0.996, spec.size[2] * 0.996),
    )
    const edges = new THREE.LineSegments(
      edgeGeo,
      spec.glow === 'orange' ? orangeEdgeMat : limeEdgeMat,
    )
    sub.add(edges)

    sub.position.set(spec.pos[0], spec.pos[1], spec.pos[2])
    cluster.add(sub)

    const dir = new THREE.Vector3(spec.pos[0], spec.pos[1], spec.pos[2]).normalize()
    return { sub, basePos: new THREE.Vector3(...spec.pos), dir }
  })

  // Thin architectural wireframe bounding cube around the cluster
  const cageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.45, 3.45, 3.45))
  const cage = new THREE.LineSegments(
    cageGeo,
    new THREE.LineBasicMaterial({ color: 0xa3e635, transparent: true, opacity: 0.24 }),
  )
  cage.rotation.set(0.18, -0.24, 0.12)
  cluster.add(cage)

  // Floating HDR orange & lime spark particles around the sculpture
  const sparkCount = 130
  const sparkPos = new Float32Array(sparkCount * 3)
  const sparkCol = new Float32Array(sparkCount * 3)
  for (let i = 0; i < sparkCount; i++) {
    sparkPos[i * 3] = (Math.random() - 0.5) * 6.4
    sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 5.4
    sparkPos[i * 3 + 2] = (Math.random() - 0.5) * 4.5
    if (i % 2 === 0) {
      sparkCol[i * 3] = 2.6
      sparkCol[i * 3 + 1] = 0.85
      sparkCol[i * 3 + 2] = 0.15
    } else {
      sparkCol[i * 3] = 1.8
      sparkCol[i * 3 + 1] = 2.8
      sparkCol[i * 3 + 2] = 0.25
    }
  }
  const sparkGeo = new THREE.BufferGeometry()
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3))
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3))
  const sparks = new THREE.Points(
    sparkGeo,
    new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      toneMapped: false,
    }),
  )
  rig.add(sparks)

  return {
    update(
      elapsed: number,
      _delta: number,
      pointer: { smoothX: number; smoothY: number },
      scrollProgress: number,
    ) {
      const isDesktop = window.innerWidth >= 1024

      // Keep centerpiece in upper-right on desktop hero, drifting cleanly rightward while reading
      const baseX = isDesktop ? 1.85 : 0.3
      const baseY = isDesktop ? 0.25 : 1.05
      rig.position.x = baseX + scrollProgress * (isDesktop ? 1.15 : 0.4)
      rig.position.y = baseY + Math.sin(elapsed * 0.9) * 0.08 - scrollProgress * 0.2

      const baseScale = isDesktop ? 0.94 : 0.64
      rig.scale.setScalar(baseScale * (1 - scrollProgress * 0.15))

      cluster.rotation.y = -0.62 + elapsed * 0.16 + pointer.smoothX * 0.52 + scrollProgress * 1.65
      cluster.rotation.x = 0.52 + Math.sin(elapsed * 0.4) * 0.08 + pointer.smoothY * 0.38
      cluster.rotation.z = 0.42 + scrollProgress * 0.55

      // Subtle breathing + scroll-driven micro-explosion of interlocking blocks
      const explode = 0.04 + Math.sin(elapsed * 1.15) * 0.02 + scrollProgress * 0.34
      blockEntries.forEach((b, idx) => {
        const micro = Math.sin(elapsed * 1.2 + idx * 0.7) * 0.025
        b.sub.position.copy(b.basePos).addScaledVector(b.dir, explode + micro)
      })

      cage.rotation.y = -0.24 - elapsed * 0.08
      sparks.rotation.y = elapsed * 0.07 + pointer.smoothX * 0.2
      sparks.rotation.x = pointer.smoothY * 0.15
    },
    renderFrame() {
      composer.render()
    },
    onResize(w: number, h: number) {
      composer.setSize(w, h)
      bloomPass.setSize(w, h)
    },
    dispose() {
      composer.dispose()
      envTarget.dispose()
      pmrem.dispose()
      grainTex.dispose()
    },
  }
}

export function PrismClusterCanvas() {
  return (
    <WebGLStage
      className="h-full w-full"
      fov={42}
      cameraZ={7.0}
      setup={setupPrismCluster}
      ariaLabel="Interactive 3D interlocking obsidian and frosted glass prism cluster"
    />
  )
}
