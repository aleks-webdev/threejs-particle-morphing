precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec3 u_color;
uniform vec3 u_colorShadow;
uniform vec3 u_colorGrad1;
uniform vec3 u_colorGrad2;
uniform vec3 u_colorGrad3;
uniform vec3 u_opacity;
uniform sampler2D u_texture;
uniform bool u_useRandColor;
uniform bool u_useGradColor;
uniform bool u_gradDirX;
uniform bool u_gradDirY;
uniform float u_amplitude;
uniform float u_slide;
uniform float u_horseSlides;
uniform float u_horseSlide;
uniform float u_dotsNum;

varying vec2 v_Uv;
varying vec3 v_Normal;
varying vec3 v_vertToLight;
varying vec3 v_vertToGradient;
varying vec3 vPosition;
varying vec3 vColor;
varying vec3 vMorphTarget;

void main() {
    float kd = max(0.0, dot(v_vertToLight, v_Normal));
    vec4 tx = texture2D(u_texture, gl_PointCoord);

    vec3 color = vec3(0, 0, 0);

    float colorDirection = vPosition.z * 0.5 + 0.5;

    // morph
    vec3 transformed = vec3(vPosition);

    transformed += (vMorphTarget - transformed) * u_amplitude;

    if (u_useRandColor) {
        color = vColor;
    } else if (u_useGradColor) {
        float gradientDirection = dot(v_vertToGradient, transformed);

        vec3 mixA = mix(u_colorGrad1, u_colorGrad2, gradientDirection + 0.75);
        vec3 mixB = mix(u_colorGrad2, u_colorGrad3, gradientDirection - 0.25);
        color = mix(mixA, mixB, step(0.5, gradientDirection));
    } else {
        color = mix(u_colorShadow, u_color, kd);
    }

    gl_FragColor = tx * vec4(color, 1.0);
}