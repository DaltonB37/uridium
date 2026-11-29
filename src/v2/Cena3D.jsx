// Cena 3D da versão 2.0: o cristal da Uridium em 3D, girando devagar e seguindo o mouse (ou o celular inclinado),
// com as três etapas da venda (Google, Site, WhatsApp) orbitando em volta.
// Feito com three.js + React Three Fiber + drei (bibliotecas livres do GitHub).
import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Edges, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

// Cristal facetado: pirâmide dupla de 6 lados, ponta de baixo mais longa (como o símbolo da marca)
function useGeometriaCristal() {
  return useMemo(() => {
    const perfil = [
      new THREE.Vector2(0, -1.75),
      new THREE.Vector2(0.82, 0.12),
      new THREE.Vector2(0.62, 0.62),
      new THREE.Vector2(0, 1.02),
    ]
    const g = new THREE.LatheGeometry(perfil, 6)
    g.computeVertexNormals()
    return g
  }, [])
}

function Cristal({ ponteiro }) {
  const grupo = useRef()
  const geo = useGeometriaCristal()
  useFrame((estado, dt) => {
    const g = grupo.current
    if (!g) return
    g.rotation.y += dt * 0.35
    // inclina na direção do mouse, com suavidade
    const alvoX = ponteiro.current.y * 0.35
    const alvoZ = -ponteiro.current.x * 0.25
    g.rotation.x += (alvoX - g.rotation.x) * 0.06
    g.rotation.z += (alvoZ - g.rotation.z) * 0.06
  })
  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
      <group scale={1.15}>
      <group ref={grupo}>
        <mesh geometry={geo}>
          <meshPhysicalMaterial
            color="#B794FF"
            emissive="#5B21B6"
            emissiveIntensity={0.45}
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.1}
            iridescence={1}
            iridescenceIOR={1.6}
            flatShading
          />
          <Edges threshold={15} color="#F0ABFC" />
        </mesh>
        {/* brilho interno */}
        <mesh scale={0.55} geometry={geo}>
          <meshBasicMaterial color="#F5D0FE" transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
      </group>
    </Float>
  )
}

const ETAPAS = [
  { nome: 'Google', cor: '#C4B5FD', fase: 0 },
  { nome: 'Site', cor: '#D946EF', fase: (Math.PI * 2) / 3 },
  { nome: 'WhatsApp', cor: '#25D366', fase: (Math.PI * 4) / 3 },
]

// Etiqueta desenhada dentro da cena (sempre virada para a câmera)
function Etiqueta({ texto, cor }) {
  // redesenha quando a fonte da marca terminar de carregar
  const [fonte, setFonte] = useState(0)
  useEffect(() => { document.fonts?.ready.then(() => setFonte(1)) }, [])
  const tex = useMemo(() => {
    const esc = 4
    const c = document.createElement('canvas')
    const ctx = c.getContext('2d')
    const fonte = `600 ${30 * esc}px Sora, Inter, system-ui, sans-serif`
    ctx.font = fonte
    const larg = Math.ceil(ctx.measureText(texto).width) + 48 * esc
    const alt = 56 * esc
    c.width = larg
    c.height = alt
    ctx.font = fonte
    const r = alt / 2 - 2 * esc
    ctx.beginPath()
    ctx.roundRect(2 * esc, 2 * esc, larg - 4 * esc, alt - 4 * esc, r)
    ctx.fillStyle = 'rgba(12,8,22,0.82)'
    ctx.fill()
    ctx.lineWidth = 2 * esc
    ctx.strokeStyle = cor
    ctx.globalAlpha = 0.7
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.fillStyle = cor
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(texto, larg / 2, alt / 2 + 2 * esc)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    t.userData.prop = larg / alt
    return t
  }, [texto, cor, fonte])
  const altura = 0.34
  return (
    <sprite position={[0, 0.36, 0]} scale={[altura * tex.userData.prop, altura, 1]} renderOrder={10}>
      <spriteMaterial map={tex} transparent depthTest={false} />
    </sprite>
  )
}

function Orbita() {
  const grupo = useRef()
  const raio = 2.05
  useFrame((_, dt) => {
    if (grupo.current) grupo.current.rotation.y += dt * 0.22
  })
  const anel = useMemo(() => {
    const pts = new THREE.EllipseCurve(0, 0, raio, raio).getPoints(120).map((p) => new THREE.Vector3(p.x, 0, p.y))
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [])
  return (
    <group rotation={[0.38, 0, -0.18]}>
      <lineLoop geometry={anel}>
        <lineDashedMaterial color="#8B5CF6" transparent opacity={0.45} dashSize={0.12} gapSize={0.1} />
      </lineLoop>
      <group ref={grupo}>
        {ETAPAS.map((e) => (
          <group key={e.nome} position={[Math.cos(e.fase) * raio, 0, Math.sin(e.fase) * raio]}>
            <mesh>
              <sphereGeometry args={[0.09, 24, 24]} />
              <meshBasicMaterial color={e.cor} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.2, 24, 24]} />
              <meshBasicMaterial color={e.cor} transparent opacity={0.18} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
            <Etiqueta texto={e.nome} cor={e.cor} />
          </group>
        ))}
      </group>
    </group>
  )
}

function AjustaLinhas() {
  // linhas tracejadas precisam calcular as distâncias uma vez
  useFrame(({ scene }) => {
    scene.traverse((o) => {
      if (o.isLine && !o.userData.medido) {
        o.computeLineDistances()
        o.userData.medido = true
      }
    })
  })
  return null
}

export default function Cena3D({ ativo, ponteiro, parado }) {
  // alguns navegadores só medem o tamanho do palco depois do primeiro movimento: força a medida ao abrir
  useEffect(() => {
    const t = [60, 400, 1200].map((ms) => setTimeout(() => window.dispatchEvent(new Event('resize')), ms))
    return () => t.forEach(clearTimeout)
  }, [])
  return (
    <Canvas
      frameloop={ativo && !parado ? 'always' : 'demand'}
      resize={{ debounce: 0 }}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.15, 7.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 4]} intensity={40} color="#C084FC" />
      <pointLight position={[-4, -1, 3]} intensity={30} color="#22D3EE" />
      <pointLight position={[0, -3, -2]} intensity={25} color="#D946EF" />
      <Cristal ponteiro={ponteiro} />
      <Orbita />
      <Sparkles count={60} scale={[7, 5, 4]} size={2.2} speed={0.25} color="#C4B5FD" opacity={0.7} />
      <AjustaLinhas />
    </Canvas>
  )
}
