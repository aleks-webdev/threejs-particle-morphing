import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Points,
  Vector3,
  ShaderMaterial,
  SphereGeometry,
  Mesh,
  Group,
  CylinderGeometry,
} from 'three';
import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import gsap from 'gsap'

import vertexShader from './shaders/vertex1_variant2.glsl'
import fragmentShader from './shaders/fragment1_variant2.glsl'
import vertexShader2 from './shaders/vertex2.glsl'
import fragmentShader2 from './shaders/fragment2.glsl'
import {config} from './Config.js'
import {threeBlendingMode} from './utils.js'
import {CustomMeshSurfaceSampler} from './CustomMeshSurfaceSampler.js'

export class Particles {
  constructor(app) {
    this.app = app

    this.app.assets.addEventListener('onAssetsLoad', () => this.onAssetsLoad())
  }

  onAssetsLoad() {
    this.textureDisk = this.app.assets.textures.textureDisk
    this.earth = this.app.assets.models.earth
    this.airplane = this.app.assets.models.airplane
    this.brain = this.app.assets.models.brain
    this.horse = this.app.assets.models.horse.clone()

    this.prepareHorseAnimation()
    this.initPointsBackground()
    this.initPointsMesh()

    this.app.scene.updatables['particles'] = (timeStamp, elapsedTime) => this.onUpdate(timeStamp, elapsedTime)

    this.app.animations.runFirstScreen()
  }

  prepareHorseAnimation() {
    this.horseSlides = []

    // Start Positions
    const startPos = this.horse.geometry.getAttribute('position')
    const posCount = startPos.count

    // Slides
    for (let s = 0; s < this.horse.geometry.morphAttributes.position.length; s++) {
      const nextPos = startPos.clone()
      const morphPos = this.horse.geometry.morphAttributes.position[s]

      for (let p = 0; p < posCount; p++) {
        const nextX = nextPos.getX(p)
        const nextY = nextPos.getY(p)
        const nextZ = nextPos.getZ(p)

        const morphX = morphPos.getX(p)
        const morphY = morphPos.getY(p)
        const morphZ = morphPos.getZ(p)

        nextPos.setXYZ(
          p,
          nextX + morphX,
          nextY + morphY,
          nextZ + morphZ,
        )
      }

      const nextGeom = this.horse.geometry.clone()
      nextGeom.setAttribute('position', nextPos)
      nextGeom.scale(.015, .015, .015)
      nextGeom.translate(0, -1.3, 0)

      this.horseSlides.push(new Mesh(nextGeom))
    }
  }

  initPointsBackground() {
    // Material ==============================================================================
    const material = new ShaderMaterial({
      uniforms: {
        uColor1: {value: new Color(config.pointsBackground.color1)},
        uColor2: {value: new Color(config.pointsBackground.color2)},
        uColor3: {value: new Color(config.pointsBackground.color3)},
        uOpacity: {value: .5},
        uTime: {value: 0},
        uScale: {value: .6},
        uSize: {value: 20},
        uTexture: {value: this.textureDisk},
      },
      vertexShader: vertexShader2,
      fragmentShader: fragmentShader2,
      depthTest: config.pointsBackground.depthTest,
      depthWrite: config.pointsBackground.depthWrite,
      transparent: true,
      blending: threeBlendingMode('Additive'),
    })

    // Geometry ========================================================================
    const geometry = new BufferGeometry()
    const position = []
    const random = []

    for (let i = 0; i < 700; i++) {
      const x = 40 * Math.random() - 20
      const y = 40 * Math.random() - 20
      const z = 40 * Math.random() - 20
      random.push(
        2 * Math.random() - 1,
        2 * Math.random() - 1,
        2 * Math.random() - 1,
      )
      position.push(x, y, z)
    }

    geometry.setAttribute('position', new Float32BufferAttribute(position, 3))
    geometry.setAttribute('aRandom', new Float32BufferAttribute(random, 3))

    // Points ========================================================================
    this.backgroundPoints = new Points(geometry, material)
    this.backgroundPoints.position.z = -10

    this.backgroundPointsGroup = new Group()
    this.backgroundPointsGroup.add(this.backgroundPoints)

    this.app.scene.scene.add(this.backgroundPointsGroup)
  }

  initPointsMesh() {
    const {
      sunX, sunY, sunZ,
      gradX, gradY, gradZ,
      gradDirX, gradDirY,
      dotMinSize, dotSize,
      useMouse, useShadowRandom,
      dotColor, colors, useRandColor, dotColorShadow, useGradColor,
      morph, depthTest, depthWrite, blending, dotsNum,
    } = config.pointsMesh
    // Material ==================================================================
    const material = new ShaderMaterial({
      uniforms: {
        u_amplitude: {value: morph},
        u_slide: {value: 0},
        u_time: {value: 0},
        u_dotsNum: {value: dotsNum},
        u_resolution: {value: {x: 2048, y: 1024}},
        u_color: {value: new Color(dotColor)},
        u_colorGrad1: {value: new Color(colors[0])},
        u_colorGrad2: {value: new Color(colors[1])},
        u_colorGrad3: {value: new Color(colors[2])},
        u_colorShadow: {value: new Color(dotColorShadow)},
        u_useRandColor: {value: useRandColor},
        u_useGradColor: {value: useGradColor},
        u_morphNormal4: {},
        u_morphTarget4: {},
        u_gradDirX: {value: gradDirX},
        u_gradDirY: {value: gradDirY},
        u_opacity: {value: 1},
        u_horseSlides: {value: this.horseSlides.length},
        sunPosition: {value: {x: sunX, y: sunY, z: sunZ}},
        u_gradPosition: {value: {x: gradX, y: gradY, z: gradZ}},
        u_texture: {value: this.textureDisk},
        u_size: {value: dotSize},
        u_scale: {value: .2},
        u_minSize: {value: dotMinSize},
        u_mousePos: {value: new Vector3},
        u_useMouse: {value: useMouse},
        u_useShadowRandom: {value: useShadowRandom},
      },
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
      depthTest: depthTest,
      depthWrite: depthWrite,
      transparent: true,
      blending: threeBlendingMode(blending),
    })

    // Sphere for hide backgroundPoints of Earth mesh
    const sphere = new SphereGeometry(1, 32, 16)
    const sphereMesh = new Mesh(sphere)

    const circle1 = new CylinderGeometry(1, 1, .5, 16)
    circle1.rotateZ(Math.PI * .5)
    circle1.translate(0, 0, .6)

    const circle2 = new CylinderGeometry(1, 1, .5, 16)
    circle2.rotateZ(Math.PI * .5)
    circle2.translate(0, 0, -.6)

    const circle3 = new CylinderGeometry(1, 1, .5, 16)
    circle3.rotateZ(Math.PI * .5)
    circle3.translate(0, 1, 0)

    const logoGeom = mergeGeometries([circle1, circle2, circle3])
    const logo = new Mesh(logoGeom)

    // Surface Samplers
    const samplers = {
      earth: new MeshSurfaceSampler(this.earth).setWeightAttribute(null).build(),
      airplane: new MeshSurfaceSampler(this.airplane).setWeightAttribute(null).build(),
      brain: new MeshSurfaceSampler(this.brain).setWeightAttribute(null).build(),
      horse: this.horseSlides.map(horse => new CustomMeshSurfaceSampler(horse).setWeightAttribute(null).build()),
      sphere: new MeshSurfaceSampler(sphereMesh).setWeightAttribute(null).build(),
      logo: new MeshSurfaceSampler(logo).setWeightAttribute(null).build(),
    }

    let _targetNormal = new Vector3()
    const _targetPosition = new Vector3()
    const randomness = []

    for (let i = 0; i < dotsNum; i++) {
      randomness.push(
        2 * Math.random() - 1,
        2 * Math.random() - 1,
        2 * Math.random() - 1,
      )
    }

    this.morphs = {
      earth: {target: [], normal: []},
      airplane: {target: [], normal: []},
      brain: {target: [], normal: []},
      horse: [],
      sphere: {target: [], normal: []},
      logo: {target: [], normal: []},
    }

    /** @type {Array<[number, number, number]>}  */
    const _horseRandomParamsForMeshSurfaceSampler = []

    for (const key of Object.keys(samplers)) {
      if (key === 'horse') {
        const _sampler = samplers[key][0]
        for (let i = 0; i < dotsNum; i++) {
          const faceIndex = _sampler.sampleFaceIndex()
          const [u, v] = _sampler.getRandomUV()
          _horseRandomParamsForMeshSurfaceSampler.push([faceIndex, u, v])
        }

        for (let s = 0; s < samplers.horse.length; s++) {
          this.morphs[key][s] = {target: [], normal: []}

          for (let i = 0; i < dotsNum; i++) {
            const [faceIndex, u, v] = _horseRandomParamsForMeshSurfaceSampler[i]
            samplers[key][s].sampleFaceWithUV(faceIndex, _targetPosition, _targetNormal, u, v)
            this.morphs[key][s].target.push(_targetPosition.x, _targetPosition.y, _targetPosition.z)
            this.morphs[key][s].normal.push(_targetNormal.x, _targetNormal.y, _targetNormal.z)
          }

          this.morphs[key][s].target = new Float32BufferAttribute(this.morphs[key][s].target, 3)
          this.morphs[key][s].normal = new Float32BufferAttribute(this.morphs[key][s].normal, 3)
        }

        continue
      }

      for (let i = 0; i < dotsNum; i++) {
        samplers[key].sample(_targetPosition, _targetNormal)
        this.morphs[key].target.push(_targetPosition.x, _targetPosition.y, _targetPosition.z)
        this.morphs[key].normal.push(_targetNormal.x, _targetNormal.y, _targetNormal.z)
      }
      this.morphs[key].target = new Float32BufferAttribute(this.morphs[key].target, 3)
      this.morphs[key].normal = new Float32BufferAttribute(this.morphs[key].normal, 3)
    }

    const geometry = new BufferGeometry()
    geometry.setAttribute('position', this.morphs.earth.target)
    geometry.setAttribute('normal', this.morphs.earth.normal)
    geometry.setAttribute('randomness', new Float32BufferAttribute(randomness, 3))

    geometry.setAttribute('morphTarget', this.morphs.horse[1].target)
    geometry.setAttribute('morphNormal', this.morphs.horse[1].normal)

    this.points = new Points(geometry, material)

    this.pointsGroup = new Group()
    this.pointsGroup.add(this.points)
    this.pointsGroup.rotation.y -= 1.3;
    this.pointsGroup.position.z = 0;

    this.app.scene.scene.add(this.pointsGroup)

    config.pointsMesh.dotsNum = 10000

    this.points.geometry.setDrawRange(0, config.pointsMesh.dotsNum);
  }

  onUpdate(timeStamp, elapsedTime) {
    const {
      sunX, sunY, sunZ,
      gradX, gradY, gradZ,
      gradDirX, gradDirY,
      dotMinSize, dotSize,
      useMouse, useShadowRandom, morph, animate,
      slide, horseSlide, rotationSpeed,
    } = config.pointsMesh

    this.backgroundPoints.material.uniforms.uTime.value = elapsedTime

    this.points.material.uniforms.u_time.value = elapsedTime
    this.points.material.uniforms.u_slide.value = slide
    this.points.material.uniforms.u_gradDirY.value = gradDirY
    this.points.material.uniforms.u_gradDirX.value = gradDirX
    this.points.material.uniforms.u_size.value = dotSize
    this.points.material.uniforms.u_minSize.value = dotMinSize
    this.points.material.uniforms.sunPosition.value = {x: sunX, y: sunY, z: sunZ}
    this.points.material.uniforms.u_gradPosition.value = {x: gradX, y: gradY, z: gradZ}
    this.points.material.uniforms.u_useMouse.value = useMouse
    this.points.material.uniforms.u_useShadowRandom.value = useShadowRandom

    if (animate) {
      this.points.rotation.y += rotationSpeed
      this.backgroundPoints.rotation.y += 0.00025
    }

    if (!this.horseGsap && false) {
      const params = {slides: this.morphs.horse.length - .001, currentSlide: 0}
      this.horseGsap = gsap.from(params, {
        slides: 0,
        duration: 15,
        ease: 'none',
        repeat: -1,
        onUpdate: () => {
          const _slide = Math.floor(params.slides)

          if (_slide !== params.currentSlide) {
            params.currentSlide = _slide
            this.points.geometry.setAttribute('position', this.morphs.horse[_slide].target)
            this.points.geometry.setAttribute('morphTarget', this.morphs.horse[_slide + 1 === this.morphs.horse.length ? 0 : _slide + 1].target)
          }

          this.points.material.uniforms.u_amplitude.value = params.slides % 1
        },
      })
    }
  }
}
