import {Triangle} from 'three'
import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js'

const _face = new Triangle();

export class CustomMeshSurfaceSampler extends MeshSurfaceSampler {
  constructor(mesh) {
    super(mesh)
  }

  getRandomUV() {
    return [this.randomFunction(), this.randomFunction()]
  }

  sampleFaceWithUV(faceIndex, targetPosition, targetNormal, u, v) {
    if (u + v > 1) {
      u = 1 - u;
      v = 1 - v;
    }

    const indexAttribute = this.indexAttribute;
    let i0 = faceIndex * 3;
    let i1 = faceIndex * 3 + 1;
    let i2 = faceIndex * 3 + 2;
    if (indexAttribute) {
      i0 = indexAttribute.getX(i0);
      i1 = indexAttribute.getX(i1);
      i2 = indexAttribute.getX(i2);
    }

    _face.a.fromBufferAttribute(this.positionAttribute, i0);
    _face.b.fromBufferAttribute(this.positionAttribute, i1);
    _face.c.fromBufferAttribute(this.positionAttribute, i2);

    targetPosition
      .set(0, 0, 0)
      .addScaledVector(_face.a, u)
      .addScaledVector(_face.b, v)
      .addScaledVector(_face.c, 1 - (u + v));

    if (targetNormal !== undefined) {
      if (this.normalAttribute !== undefined) {
        _face.a.fromBufferAttribute(this.normalAttribute, i0);
        _face.b.fromBufferAttribute(this.normalAttribute, i1);
        _face.c.fromBufferAttribute(this.normalAttribute, i2);
        targetNormal.set(0, 0, 0).addScaledVector(_face.a, u).addScaledVector(_face.b, v).addScaledVector(_face.c, 1 - (u + v)).normalize();
      } else {
        _face.getNormal(targetNormal);
      }
    }

    return this
  }
}