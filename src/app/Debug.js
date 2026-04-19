import * as dat from 'dat.gui'
import {config} from './Config.js'
import {Color, AxesHelper, GridHelper, BoxHelper} from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'

export class Debug {
  constructor(app) {
    this.app = app
    this.particles = this.app.particles

    this.dat = new dat.GUI();
    this.dat.domElement.parentElement.style.zIndex = '999'
    this.dat.width = 400
    this.dat.domElement.style.opacity = .6

    this.app.assets.addEventListener('onAssetsLoad', () => {
      this.initParticles()
      this.initColors()
      this.initPostProcessing()
      this.initMesh()
      this.initHelpers()
    })
  }

  initParticles() {
    const folder = this.dat.addFolder('Particles')
    const shaderFolder = folder.addFolder('Shader')

    shaderFolder.add(config.pointsMesh, 'rotationSpeed')
      .name('Rotation Speed')
      .min(0)
      .max(.01)
      .step(.0001)
  }

  initColors() {
    const colors = this.dat.addFolder('Colors')

    colors
      .addColor(config.scene, 'backgroundColor')
      .name('BG Scene Color')
      .onChange(() => {
        this.app.scene.scene.background = new Color(config.scene.backgroundColor)
      })

    // BG ====================================================================
    colors
      .addColor(config.pointsBackground, 'color1')
      .name('BG Particles Color 1')
      .onChange(() => {
        this.app.particles.backgroundPoints.material.uniforms.uColor1.value = new Color(config.pointsBackground.color1)
      })
    colors
      .addColor(config.pointsBackground, 'color2')
      .name('BG Particles Color 2')
      .onChange(() => {
        this.app.particles.backgroundPoints.material.uniforms.uColor2.value = new Color(config.pointsBackground.color2)
      })
    colors
      .addColor(config.pointsBackground, 'color3')
      .name('BG Particles Color 3')
      .onChange(() => {
        this.app.particles.backgroundPoints.material.uniforms.uColor3.value = new Color(config.pointsBackground.color3)
      })

    // Mesh ====================================================================
    const params = {
      meshColor1: config.pointsMesh.colors[0],
      meshColor2: config.pointsMesh.colors[1],
      meshColor3: config.pointsMesh.colors[2],
    }
    colors
      .addColor(params, 'meshColor1')
      .name('Mesh Particles Color 1')
      .onChange(() => {
        this.app.particles.points.material.uniforms.u_colorGrad1.value = new Color(params.meshColor1)
      })
    colors
      .addColor(params, 'meshColor2')
      .name('Mesh Particles Color 2')
      .onChange(() => {
        this.app.particles.points.material.uniforms.u_colorGrad2.value = new Color(params.meshColor2)
      })
    colors
      .addColor(params, 'meshColor3')
      .name('Mesh Particles Color 3')
      .onChange(() => {
        this.app.particles.points.material.uniforms.u_colorGrad3.value = new Color(params.meshColor3)
      })
  }

  initPostProcessing() {
    const folder = this.dat.addFolder('Post-processing')

    // Bloom ====================================================
    folder
      .add(this.app.scene.unrealBloomPass, 'strength')
      .name('Bloom strength')
      .min(0)
      .max(10)
      .step(.001)
    folder
      .add(this.app.scene.unrealBloomPass, 'radius')
      .name('Bloom radius')
      .min(0)
      .max(10)
      .step(.001)
    folder
      .add(this.app.scene.unrealBloomPass, 'threshold')
      .name('Bloom threshold')
      .min(0)
      .max(3)
      .step(.001)

    // Film ====================================================
    folder
      .add(this.app.scene.filmPass.uniforms.nIntensity, 'value')
      .name('Film noiseIntensity')
      .min(0)
      .max(10)
      .step(.001)
    folder
      .add(this.app.scene.filmPass.uniforms.grayscale, 'value')
      .name('Film grayscale')
      // .min(0)
      // .max(10)
      // .step(.001)
    folder
      .add(this.app.scene.filmPass.uniforms.sIntensity, 'value')
      .name('Film scanlinesIntensity')
      .min(0)
      .max(10)
      .step(.001)
    folder
      .add(this.app.scene.filmPass.uniforms.sCount, 'value')
      .name('Film scanlinesCount')
      .min(0)
      .max(10000)
      .step(1)
  }

  initMesh() {
    const folder = this.dat.addFolder('Mesh')

    for (const [key, mesh] of Object.entries(config.meshAnimationParams)) {
      const _folder = folder.addFolder(key)

      _folder.add(config.meshAnimationParams[key].position, 'x', -10, 10, .001)
        .name('Position X')
        .onChange(() => this.app.particles.pointsGroup.position.x = config.meshAnimationParams[key].position.x)
      _folder.add(config.meshAnimationParams[key].position, 'y', -10, 10, .001)
        .name('Position Y')
        .onChange(() => this.app.particles.pointsGroup.position.y = config.meshAnimationParams[key].position.y)
      _folder.add(config.meshAnimationParams[key].position, 'z', -10, 10, .001)
        .name('Position Z')
        .onChange(() => this.app.particles.pointsGroup.position.z = config.meshAnimationParams[key].position.z)

      _folder.add(config.meshAnimationParams[key].rotation, 'x', -Math.PI, Math.PI, .001)
        .name('Rotation X')
        .onChange(() => this.app.particles.pointsGroup.rotation.x = config.meshAnimationParams[key].rotation.x)
      _folder.add(config.meshAnimationParams[key].rotation, 'y', -Math.PI, Math.PI, .001)
        .name('Rotation Y')
        .onChange(() => this.app.particles.pointsGroup.rotation.y = config.meshAnimationParams[key].rotation.y)
      _folder.add(config.meshAnimationParams[key].rotation, 'z', -Math.PI, Math.PI, .001)
        .name('Rotation Z')
        .onChange(() => this.app.particles.pointsGroup.rotation.z = config.meshAnimationParams[key].rotation.z)
    }
  }

  initHelpers() {
    // const axes = new AxesHelper()
    // this.app.scene.scene.add(axes)

    // const grid = new GridHelper()
    // this.app.scene.scene.add(grid)

  }
}