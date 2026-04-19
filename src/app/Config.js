import {Vector3} from 'three'


export const config = {
  scene: {
    backgroundColor: '#000000',
  },

  pointsBackground: {
    color2: '#FF5178',
    color1: '#09A1E5',
    color3: '#FFD23B',

    depthWrite: false,
    depthTest: true,
  },

  pointsMesh: {
    colors: [
      "#FF5178",
      "#09A1E5",
      "#FFD23B"
    ],
    dotColor: "#ffc200",
    dotColorShadow: "#7c4a00",

    dotSize: 20,
    dotMinSize: .1,
    dotsNum: 18000,
    useRandColor: false,
    useGradColor: true,
    gradDirX: false,
    gradDirY: false,
    sunX: 3.6,
    sunY: 6.4,
    sunZ: 10,
    gradX: 1,
    gradY: 0,
    gradZ: 80,
    morph: 0,
    slide: 0,
    horseSlide: 0,
    useMouse: false,
    useShadowRandom: false,
    blending: "Additive",
    animate: true,
    depthWrite: false,
    depthTest: true,
    rotationSpeed: .002,
  },

  meshAnimationParams: {
    earth: {
      position: new Vector3(0, 0, 0),
      rotation: new Vector3(0, 0, 0),
      animate: true,
    },
    airplane: {
      position: new Vector3(0, -.086, 1.5),
      rotation: new Vector3(0, -.236, .2246),
      animate: true,
    },
    sphere: {
      position: new Vector3(0, 0, 3.8),
      rotation: new Vector3(0, 0, 0),
      animate: false,
    },
    brain: {
      position: new Vector3(0, .048, 2.846),
      rotation: new Vector3(0, 0, 0),
      animate: false,
    },
    horse: {
      position: new Vector3(0, 0.048, 0),
      rotation: new Vector3(0, 0, 0),
      animate: true,
    },
    logo: {
      position: new Vector3(0, -0.219, -.752),
      rotation: new Vector3(0, 0, 0),
      animate: false,
    },
  },

  animation: {
    progress: 0,
    currentSection: 0,
    sectionProgress: {
      section1: 0,
      section2: 0,
      section3: 0,
      section4: 0,
      section5: 0,
    },
  }
}