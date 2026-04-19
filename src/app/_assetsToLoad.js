import {loaderType, objType} from './AssetsLoader.js'

// Models ===================================================================
import airplane from '../assets/models/Airplane.glb?url'
import earth from '../assets/models/3_earth.glb?url'
import horse from '../assets/models/Horse.glb?url'
import brain from '../assets/models/brain.glb?url'

// Textures =================================================================
import textureDisk from '../assets/textures/texture.png'


const {gltfLoader, textureLoader} = loaderType
const {model, texture} = objType

// ===================================================================================
// ASSETS LIST =======================================================================
// ===================================================================================
export const assetsToLoad = [
  // Models
  {obj: airplane, name: 'airplane', type: model, loader: gltfLoader},
  {obj: earth, name: 'earth', type: model, loader: gltfLoader},
  {obj: horse, name: 'horse', type: model, loader: gltfLoader},
  {obj: brain, name: 'brain', type: model, loader: gltfLoader},

  // Textures
  {obj: textureDisk, name: 'textureDisk', type: texture, loader: textureLoader},
]


export const resolveObj = (name, obj) => {
  switch (name) {
    case 'airplane': {
      const nextObj = obj.scene.getObjectByName('AnyConvcom__AnyConvcom__Airplane_2')
      nextObj.geometry.scale(.05, .05, .05)
      nextObj.geometry.rotateX(Math.PI * .5)
      nextObj.geometry.center()
      return nextObj
    }

    case 'earth':
      return obj.scene.getObjectByName('uploads_files_220341_Earth_Longi_Alti002_1')

    case 'brain': {
      return obj.scene.getObjectByName('Brain_Model')
    }

    case 'horse': {
      const nextObj = obj.scene.getObjectByName('mesh_0')
      nextObj.userData.animations = [...obj.animations]
      return nextObj
    }
  }

  return obj
}