attribute vec3 aRandom;

varying vec3 vPosition;
varying vec3 vRandom;

uniform float uTime;
uniform float uScale;
uniform float uSize;

void main() {
    vPosition = position;
    vRandom = aRandom;

    float size = uSize;

    float speed = 2.8;
    float time = uTime * (speed * aRandom.x);

    vec3 pos = position;

    size += sin(time * (aRandom.x * aRandom.z)) * 0.01;
    size *= uScale + (sin(size * speed + time) * (1.0 - uScale));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (8.0 / -mvPosition.z) * uSize;
}