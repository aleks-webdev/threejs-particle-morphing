import gsap from 'gsap'
import {config} from './Config.js'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Vector3} from 'three'


gsap.registerPlugin(ScrollTrigger)

const _position1 = new Vector3()
const _position2 = new Vector3()
const _rotate1 = new Vector3()
const _rotate2 = new Vector3()
const _lerpRotate = new Vector3()


export class Animations {
  currentSectionMorphs = ['', '']
  currentHorseSlide = 0
  direction = 1

  constructor(app) {
    this.app = app

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }

  runFirstScreen() {
    const preloader = document.querySelector('.preloader')
    const spinner = preloader.querySelector('.rotate')
    const text = preloader.querySelector('small')

    spinner.addEventListener('animationiteration', () => {
      spinner.classList.add('stop-animation')

      const tl = gsap.timeline()
      tl
        .to(text, {
          opacity: 0,
          duration: .3,
        })
      tl
        .addLabel('spinnerOff')
      tl
        .to(spinner.querySelector('span'), {
          translateX: '-100vw',
          translateY: '100vh',
          duration: .6,
        }, 'spinnerOff')
      tl
        .to(spinner.querySelector('span:nth-child(2)'), {
          translateY: '-100vh',
          duration: .6,
        }, 'spinnerOff')
      tl
        .to(spinner.querySelector('span:nth-child(3)'), {
          translateX: '100vw',
          translateY: '100vh',
          duration: .6,
        }, 'spinnerOff')
      tl
        .call(() => {
          preloader.remove()
          document.body.classList.remove('preloaderMode')
          this.initScrollTriggers()
        })

      tl
        .addLabel('sceneOn')
      tl
        .from(document.querySelector('.canvas-wrapper'), {
          opacity: 0,
          duration: .6,
        }, 'sceneOn')
      tl
        .from(this.app.scene.camera.position, {
          z: 10,
          duration: 3,
          ease: 'power4.out',
        }, 'sceneOn')
      tl.addLabel('earth', 'sceneOn-=1')
      tl
        .from(this.app.particles.pointsGroup.position, {
          z: -40,
          ease: 'power4.out',
          duration: 3,
        }, 'earth')
      tl
        .from(this.app.particles.points.material, {
          opacity: 0,
          ease: 'power4.out',
          duration: 1.5,
        }, 'earth')
      tl
        .from(config.pointsMesh, {
          rotationSpeed: .02,
          ease: 'power4.out',
          duration: 1.5,
        }, 'earth+=2')

      tl.addLabel('elements', 'sceneOn')
      tl
        .from(document.querySelector('.logo-link'), {
          scale: 0,
          duration: .6,
          ease: 'power4.out',
        }, 'elements')
    })
  }

  initScrollTriggers() {
    let _prevSection = 0
    let scrubbing = false
    const params = {
      section1Progress: 0,
      section11Progress: 0,
      section2Progress: 0,
      section21Progress: 0,
      section22Progress: 0,
      section3Progress: 0,
      section31Progress: 0,
      section4Progress: 0,
      section41Progress: 0,
      section5Progress: 0,
      section51Progress: 0,
    }

    this.initHorseTimeLine()

    this.changeMorphs('earth', 'airplane')

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.section-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2,
        // markers: this.app.debugMode,
        onUpdate: (self) => {this.direction = self.direction}
      },
    })

    tl.addLabel('start')
    tl
      .to(config.animation, {
        progress: 5,
        ease: 'power4.inOut',
        onUpdate: () => {
          const _nextSection = Math.ceil(config.animation.progress)
          if (_prevSection !== _nextSection) {
            _prevSection = _nextSection
            config.animation.currentSection = _nextSection
          }
        },
      }, 'start')

    // 11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
    tl.addLabel('section1', 'start')
    tl
      .to(params, {
        section1Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {this.setActiveSectionPointer(1)}
      })
      .to(params, {
        section11Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.changeMorphs('earth', 'airplane')
          this.updateSectionProgress(params.section11Progress)
        },
      }, 'section1+=.5')

    // 22222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222
    tl.addLabel('section2', 'section1>')
    tl
      .to(params, {
        section2Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.setActiveSectionPointer(2)
        },
      }, 'section2')
      .to(params, {
        section21Progress: 1,
        duration: .6,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.changeMorphs('airplane', 'sphere')
          this.updateSectionProgress(params.section21Progress)
        },
      }, 'section2+=.5')
      .to(params, {
        section22Progress: 1,
        duration: .4,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.changeMorphs('sphere', 'brain')
          this.updateSectionProgress(params.section22Progress)
        },
      }, 'section2+=1.1')

    // 3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    tl.addLabel('section3', 'section2>')
    tl
      .to(params, {
        section3Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.setActiveSectionPointer(3)
        },
      }, 'section3')
      .to(params, {
        section31Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.changeMorphs('brain', 'horse')
          this.updateSectionProgress(params.section31Progress)
        },
      }, 'section3+=.5')

    // 44444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
    tl.addLabel('section4', 'section3>')
    tl
      .to(params, {
        section4Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.setActiveSectionPointer(4)
        },
      }, 'section4')
      .to(params, {
        section41Progress: 1,
        duration: .6,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.changeMorphs('horse', 'horse')
          this.updateSectionProgress(params.section41Progress)
          this.setActiveSectionPointer(4)
        },
      }, 'section4+=.5')

    // 555555555555555555555555555555555555555555555555555555555555555555555555555555555555555555
    tl.addLabel('section5', 'section4>')
    tl
      .to(params, {
        section5Progress: 1,
        duration: 1,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.setActiveSectionPointer(5)
        },
      }, 'section5')
      .to(params, {
        section51Progress: 1,
        duration: .5,
        ease: 'power4.inOut',
        onUpdate: () => {
          this.changeMorphs('horse', 'logo')
          this.updateSectionProgress(params.section51Progress)
        },
      }, 'section5+=.1')
  }

  setActiveSectionPointer(idx) {
    document.querySelectorAll('.section-pointer div').forEach((el, i) => {
      if (i + 1 === idx) {
        el.classList.add('active')
      } else {
        el.classList.remove('active')
      }
    })
  }

  updateSectionProgress(progress) {
    const {points, pointsGroup} = this.app.particles

    pointsGroup.position.lerpVectors(_position1, _position2, progress)

    _lerpRotate.lerpVectors(_rotate1, _rotate2, progress)
    points.rotation.x = _lerpRotate.x
    points.rotation.z = _lerpRotate.z
    points.rotation.y += 0.001

    if (this.currentSectionMorphs[0] !== 'horse' || this.currentSectionMorphs[1] !== 'horse') {
      points.material.uniforms.u_amplitude.value = progress
    }
  }

  changeMorphs(morph1, morph2) {
    if (this.currentSectionMorphs[0] === morph1 && this.currentSectionMorphs[1] === morph2) return false
    this.currentSectionMorphs = [morph1, morph2]

    const {points, morphs} = this.app.particles
    let morphFrom = morphs[morph1]
    let morphTo = morphs[morph2]

    if (morph1 === 'horse') {
      if (this.direction === -1) {
        morphFrom = morphs[morph1][0]
      } else {
        morphFrom = morphFrom[this.currentHorseSlide]
      }
    }

    if (morph2 === 'horse') {
      if (this.direction === -1) {
        morphTo = morphTo[this.currentHorseSlide]
      } else {
        morphTo = morphTo[0]
      }
    }

    if (morph1 === 'horse' && morph2 === 'horse') {
      this.horseTL.play(0)
    } else {
      this.horseTL.pause()
    }

    points.geometry.setAttribute('position', morphFrom.target)
    points.geometry.setAttribute('normal', morphFrom.normal)
    points.geometry.setAttribute('morphTarget', morphTo.target)
    points.geometry.setAttribute('morphNormal', morphTo.normal)

    const from = config.meshAnimationParams[morph1]
    const to = config.meshAnimationParams[morph2]

    _position1.copy(from.position)
    _position2.copy(to.position)

    _rotate1.set(from.rotation.x, from.rotation.y, from.rotation.z)
    _rotate2.set(to.rotation.x, to.rotation.y, to.rotation.z)
  }

  initHorseTimeLine() {
    const {points, morphs} = this.app.particles

    const params = {
      slides: morphs.horse.length - .001,
      currentSlide: 0,
    }

    this.horseTL = gsap.from(params, {
      slides: 0,
      duration: 1.5,
      ease: 'none',
      repeat: -1,
      paused: true,
      onUpdate: () => {
        const _slide = Math.floor(params.slides)

        if (_slide !== params.currentSlide) {
          this.currentHorseSlide = _slide
          params.currentSlide = _slide
          points.geometry.setAttribute('position', morphs.horse[_slide].target)
          points.geometry.setAttribute('normal', morphs.horse[_slide].normal)
          points.geometry.setAttribute('morphTarget', morphs.horse[_slide + 1 === morphs.horse.length ? 0 : _slide + 1].target)
          points.geometry.setAttribute('morphNormal', morphs.horse[_slide + 1 === morphs.horse.length ? 0 : _slide + 1].normal)
        }

        points.material.uniforms.u_amplitude.value = params.slides % 1
      },
    })
  }
}