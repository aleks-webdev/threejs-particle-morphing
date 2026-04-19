import {
  TextureLoader,
  EventDispatcher,
} from 'three';
import {GLTFLoader} from "three/examples/jsm/loaders/GLTFLoader.js"


export const loaderType = {
  gltfLoader: 'gltfLoader',
  textureLoader: 'textureLoader',
}

export const objType = {
  model: 'model',
  texture: 'texture',
}

const loaders = {
  textureLoader: new TextureLoader(),
  gltfLoader: new GLTFLoader(),
}

export class AssetsLoader extends EventDispatcher {
  loadedCount = 0
  assetsToLoadLength = 0
  models = {}
  textures = {}

  constructor(assetsToLoad, resolveObj = obj => obj) {
    super()
    this.assetsToLoadLength = assetsToLoad.length

    for (const asset of assetsToLoad) {
      const {obj, name, type, loader} = asset

      loaders[loader].load(obj, (_obj) => {
        this[type] = {name, obj: resolveObj(name, _obj)}
        this.increaseLoadedCount()
      })
    }
  }

  set model({name, obj}) {
    this.models[name] = obj
  }

  set texture({name, obj}) {
    this.textures[name] = obj
  }

  increaseLoadedCount() {
    this.loadedCount++

    if (this.assetsToLoadLength === this.loadedCount) {
      this.dispatchEvent({type: 'onAssetsLoad'})
    }
  }
}