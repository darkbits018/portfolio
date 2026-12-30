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
    float waveA = sin(pos.x * 2.8 + uTime * 1.35) * cos(pos.y * 2.4 - uTime * 1.1);
    float waveB = sin(pos.z * 3.2 + uTime * 1.6 + uPointer.x * 2.2) * 0.5;
    float disp = (waveA + waveB) * (0.09 + pDist * 0.055 + uScroll * 0.03);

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
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    vec3 L1 = normalize(vec3(0.6 + uPointer.x * 0.85, 0.8 + uPointer.y * 0.65, 0.9));
    vec3 L2 = normalize(vec3(-0.9 - uPointer.x * 0.5, -0.4 + uScroll * 0.5, 0.6));

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float spec1 = pow(max(dot(N, H1), 0.0), 36.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 20.0);

    vec3 voidCol = vec3(0.03, 0.04, 0.08);
    vec3 silverCol = vec3(0.89, 0.91, 0.95);
    vec3 pearlCol = vec3(0.62, 0.71, 1.0);
    vec3 roseCol = vec3(0.96, 0.65, 0.78);

    float irid = 0.5 + 0.5 * sin(fresnel * 7.0 + N.y * 3.0 + uTime * 0.6 + vWave * 8.0 + uScroll * 2.4);
    vec3 film = mix(pearlCol, roseCol, irid);

    float chromeBand = smoothstep(-0.3, 0.85, dot(N, L1));
    vec3 base = mix(voidCol, silverCol * 0.78, chromeBand);

    vec3 color = base + film * fresnel * 0.95 + silverCol * spec1 * 1.15 + roseCol * spec2 * 0.55;

    gl_FragColor = vec4(color, 1.0);
  }
`

function setupLiquidChrome({ scene, camera }: WebGLSetupContext) {
  camera.position.set(0, 0, 5.8)

  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uScroll: { value: 0 },
  }

  const shaderMat = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    uniforms,
  })

  const group = new THREE.Group()
  scene.add(group)

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.45, 0.44, 220, 48), shaderMat)
  group.add(knot)

  const droplet = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 6), shaderMat)
  droplet.position.set(-2.35, 1.15, 0.65)
  group.add(droplet)

  const dropletB = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 5), shaderMat)
  dropletB.position.set(2.4, -1.05, 0.85)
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

      knot.rotation.y = elapsed * 0.24 + pointer.smoothX * 0.65 + scrollProgress * Math.PI * 1.5
      knot.rotation.x = Math.sin(elapsed * 0.35) * 0.25 + pointer.smoothY * 0.45
      knot.rotation.z = scrollProgress * 0.95

      droplet.position.x = -2.35 + Math.cos(elapsed * 0.7) * 0.25
      droplet.position.y = 1.15 + Math.sin(elapsed * 0.9) * 0.25
      dropletB.position.x = 2.4 + Math.sin(elapsed * 0.8) * 0.2
      dropletB.position.y = -1.05 + Math.cos(elapsed * 1.1) * 0.22

      group.position.x = scrollProgress * 1.5
      camera.position.z = 5.8 - Math.sin(scrollProgress * Math.PI) * 1.15
    },
  }
}

export function LiquidChromeCanvas() {
  return (
    <WebGLStage
      className="h-full w-full"
      fov={44}
      cameraZ={5.8}
      setup={setupLiquidChrome}
      ariaLabel="Interactive GLSL liquid chrome iridescent sculpture"
    />
  )
}
