import {
  Scene as ThreeScene,
  Color,
  PerspectiveCamera,
  WebGLRenderer,
  Clock,
  Mesh,
  SphereGeometry,
  MeshBasicMaterial,
  Vector2,
} from 'three'
import {gsap} from "gsap"

import {EffectComposer} from "three/examples/jsm/postprocessing/EffectComposer.js"
import {RenderPass} from "three/examples/jsm/postprocessing/RenderPass.js"
import {UnrealBloomPass} from "three/examples/jsm/postprocessing/UnrealBloomPass.js"
import {OldFilmPass} from './OldFilmPass.js'
import {config} from './Config.js'

const clock = new Clock()

export class Scene {
  constructor(app) {
    this.app = app
    this.canvas = document.getElementById('canvas')
    this.updatables = {}

    this.scene = new ThreeScene()
    this.scene.background = new Color(config.scene.backgroundColor)

    // Camera
    this.camera = new PerspectiveCamera()
    this.camera.fov = 50
    this.camera.near = .1
    this.camera.far = 100
    this.camera.position.set(0, 0, 5)
    this.camera.lookAt(0, 0, 0)
    this.scene.add(this.camera)

    // Renderer
    this.renderer = new WebGLRenderer({
      canvas: this.canvas,
      alpha: true,
      antialias: true,
    })
    this.renderer.shadowMap.enabled = true
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.setAnimationLoop((timeStamp) => {
      const elapsedTime = clock.getElapsedTime()
      for (const update of Object.values(this.updatables)) {
        update(timeStamp, elapsedTime)
      }

      this.effectComposer?.render()
    })

    // Sizes
    this.resize()
    window.addEventListener('resize', () => {
      this.resize()
    })

    this.initPostprocessing()

    this.app.assets.addEventListener('onAssetsLoad', () => this.setEvents())
  }

  resize() {
    const canvasWrapper = this.canvas.parentElement
    const width = canvasWrapper.offsetWidth
    const height = canvasWrapper.offsetHeight
    this.camera.aspect = width / height
    this.effectComposer?.setSize(width, height)
    this.renderer.setSize(width, height)
    this.camera.updateProjectionMatrix()
  }

  initPostprocessing() {
    const geom = new SphereGeometry(3.2, 16, 16)
    const mat = new MeshBasicMaterial({
      color: config.scene.backgroundColor,
      wireframe: false,
    })
    this.J = new Mesh(geom, mat)
    this.J.position.z = -5

    this.effectComposer = new EffectComposer(this.renderer)
    this.effectComposer.addPass(new RenderPass(this.scene, this.camera))

    this.unrealBloomPass = new UnrealBloomPass(
      new Vector2(window.innerWidth, window.innerHeight),
      .5,
      .5,
      0,
    )

    this.filmPass = new OldFilmPass(
      .35,
      .6,
      2048,
      false,
    )

    this.effectComposer.addPass(this.unrealBloomPass)
    this.effectComposer.addPass(this.filmPass)
  }

  setEvents() {
    window.addEventListener("mousemove", (e) => {
      const x = e.clientX
      const y = e.clientY

      gsap.to(this.app.particles.backgroundPoints.rotation, {
        y: gsap.utils.mapRange(0, window.innerWidth, .15, -.15, x),
        x: gsap.utils.mapRange(0, window.innerHeight, .15, -.15, y),
        duration: 3,
        ease: "power3.out",
      })
    })
  }
}
