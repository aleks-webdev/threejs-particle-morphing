import {Scene} from "./app/Scene.js"
import {Particles} from "./app/Particles.js"
import {AssetsLoader} from './app/AssetsLoader.js'
import {Debug} from './app/Debug.js'
import {assetsToLoad, resolveObj} from './app/_assetsToLoad.js'
import {Animations} from './app/Animations.js'


export class App {
    constructor() {
        this.debugMode = Boolean(new URLSearchParams(window.location.search).get('debug'))

        this.assets = new AssetsLoader(assetsToLoad, resolveObj)
        this.scene = new Scene(this)
        this.particles = new Particles(this)
        this.animations = new Animations(this)

        if (this.debugMode) this.debug = new Debug(this)
    }
}

new App()
