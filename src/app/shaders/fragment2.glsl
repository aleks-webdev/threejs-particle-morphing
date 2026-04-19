varying vec3 vPosition;
varying vec3 vRandom;

uniform sampler2D uTexture;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform float uOpacity;
uniform float uScale;
uniform float uTime;

void main() {

    float speed = 2.8;
    float time = uTime * (speed * vRandom.x);

    float depth = vPosition.z * 0.1 + 0.8;

    vec3 transformed = vec3(vPosition);
    float gradientDirection = (transformed.x) * 0.05 + 0.3;

    vec3 mixA = mix(uColor1, uColor2, gradientDirection);
    vec3 mixB = mix(uColor2, uColor3, gradientDirection);
    vec3 color = mix(mixA, mixB, step(0.2, gradientDirection));

    float opacity = uOpacity;
    float randomX = vRandom.x;
    float randomZ = vRandom.z;
    opacity += sin(time * (randomX * randomZ)) * 0.1;
    opacity *= uScale + (sin(opacity * speed + time) * (1.0 - uScale));

    vec4 txt = texture2D(uTexture, gl_PointCoord);
    gl_FragColor = txt * vec4(color, opacity);
}