import * as THREE from 'three'
import { WebGLStage, type WebGLSetupContext } from './WebGLStage'

const VERTEX_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    vec3 pos = position;
    float pDist = length(uPointer);
    float waveA = sin(pos.x * 2.6 + uTime * 1.15) * cos(pos.y * 2.2 - uTime * 0.95);
    float waveB = sin(pos.z * 3.0 + uTime * 1.4 + uPointer.x * 1.8) * 0.45;
    float disp = (waveA + waveB) * (0.075 + pDist * 0.045);

    pos += normal * disp;
    vWave = disp;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uScroll;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);

    // Grazing Fresnel rim so the core stays deep obsidian and edges catch iridescent light
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

    vec3 L1 = normalize(vec3(0.75 + uPointer.x * 0.7, 0.85 + uPointer.y * 0.55, 0.75));
    vec3 L2 = normalize(vec3(-0.85 - uPointer.x * 0.4, -0.5 + uScroll * 0.4, 0.5));

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float spec1 = pow(max(dot(N, H1), 0.0), 68.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 34.0);

    // Deep abyssal obsidian body with subtle metallic dark-slate shading
    vec3 voidCol = vec3(0.014, 0.018, 0.042);
    vec3 darkMetal = vec3(0.09, 0.11, 0.19);
    vec3 pearlCol = vec3(0.56, 0.66, 0.96);
    vec3 roseCol = vec3(0.88, 0.55, 0.70);
    vec3 silverSpec = vec3(0.86, 0.90, 0.96);

    float irid = 0.5 + 0.5 * sin(fresnel * 6.5 + N.y * 3.2 + uTime * 0.55 + vWave * 7.0 + uScroll * 2.0);
    vec3 film = mix(pearlCol, roseCol, irid);

    float chromeBand = smoothstep(0.05, 0.92, dot(N, L1));
    vec3 base = mix(voidCol, darkMetal, chromeBand * 0.75);

    vec3 color = base + film * fresnel * 0.85 + silverSpec * spec1 * 0.65 + roseCol * spec2 * 0.35;

    gl_FragColor = vec4(color, uOpacity);
  }
`

function setupLiquidChrome({ scene, camera }: WebGLSetupContext) {
  camera.position.set(0, 0, 6.2)

  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
    uOpacity: { value: 1.0 },
  }

  const shaderMat = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
    transparent: true,
  })

  const group = new THREE.Group()
  scene.add(group)

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.38, 0.4, 220, 48), shaderMat)
  group.add(knot)

  const droplet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 6), shaderMat)
  droplet.position.set(-1.95, 1.15, 0.5)
  group.add(droplet)

  const dropletB = new THREE.Mesh(new THREE.IcosahedronGeometry(0.22, 5), shaderMat)
  dropletB.position.set(1.85, -1.05, 0.7)
  group.add(dropletB)

  return {
    update(
      elapsed: number,
      _delta: number,
      pointer: { smoothX: number; smoothY: number },
      scrollProgress: number,
    ) {
      uniforms.uTime.value = elapsed
      uniforms.uPointer.value.set(pointer.smoothX, pointer.smoothY)
      uniforms.uScroll.value = scrollProgress

      const isDesktop = window.innerWidth >= 1024

      // Keep sculpture positioned on upper-right in hero, then drift gently outward & dim while reading text
      const heroWeight = Math.max(0, 1 - scrollProgress * 3.4)
      uniforms.uOpacity.value = isDesktop
        ? 0.34 + heroWeight * 0.66
        : 0.22 + heroWeight * 0.58

      const baseX = isDesktop ? 1.75 : 0.45
      const baseY = isDesktop ? 0.35 : 0.95
      group.position.x = baseX + scrollProgress * (isDesktop ? 1.35 : 0.65)
      group.position.y = baseY - scrollProgress * 0.25

      const scale = (isDesktop ? 0.92 : 0.68) * (1 - scrollProgress * 0.14)
      group.scale.setScalar(scale)

      knot.rotation.y = elapsed * 0.22 + pointer.smoothX * 0.55 + scrollProgress * Math.PI * 1.4
      knot.rotation.x = Math.sin(elapsed * 0.32) * 0.22 + pointer.smoothY * 0.38
      knot.rotation.z = scrollProgress * 0.85

      droplet.position.x = -1.95 + Math.cos(elapsed * 0.7) * 0.22
      droplet.position.y = 1.15 + Math.sin(elapsed * 0.9) * 0.22
      dropletB.position.x = 1.85 + Math.sin(elapsed * 0.8) * 0.18
      dropletB.position.y = -1.05 + Math.cos(elapsed * 1.1) * 0.2
    },
  }
}

export function LiquidChromeCanvas() {
  return (
    <WebGLStage
      className="h-full w-full"
      fov={42}
      cameraZ={6.2}
      setup={setupLiquidChrome}
      ariaLabel="Interactive GLSL liquid chrome iridescent sculpture"
    />
  )
}
