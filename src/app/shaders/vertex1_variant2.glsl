attribute vec3 color;
attribute vec3 randomness;
attribute vec3 morphTarget;
attribute vec3 morphNormal;

varying vec2 v_Uv;
varying vec3 v_Normal;
varying vec3 v_vertToLight;
varying vec3 v_vertToGradient;
varying vec3 vPosition;
varying vec3 vColor;
varying vec3 vMorphTarget;
varying vec3 vMorphTargetSphere;

uniform float u_slide;
uniform vec3 sunPosition;
uniform vec3 u_gradPosition;
uniform float u_size;
uniform float u_scale;
uniform float u_minSize;
uniform vec3 u_mousePos;
uniform bool u_useMouse;
uniform float u_time;
uniform float u_amplitude;


highp float random(vec2 co)
{
    highp float a = 12.9898;
    highp float b = 78.233;
    highp float c = 43758.5453;
    highp float dt = dot(co.xy, vec2(a, b));
    highp float sn = mod(dt, 3.14);
    return fract(sin(sn) * c);
}

float range(float value, float vmin, float vmax) {
    return (value - vmin) / (vmax - vmin);
}

void main() {

    float time = u_time * 4.0;
    vColor = color;

    vPosition = position;

    vec3 transformed = vec3(position);

    // morph
    vec3 norm = normal;

    vMorphTarget = morphTarget;

    transformed += (morphTarget - transformed) * u_amplitude;
            norm += (morphNormal - norm) * u_amplitude;

    // mouse
    if (u_useMouse) {
        vec3 seg = position - u_mousePos;
        vec3 dir = normalize(seg);
        float dist = length(seg);
        if (dist < 2.) {
            float force = clamp(0.1 / (dist * dist), 0., 1.);
            transformed += dir * (force / 4.0);
        }
    }

    // animte particle
    transformed.x += sin(time * randomness.x) * 0.02;
    transformed.y += cos(time * randomness.y) * 0.02;
    transformed.z += cos(time * randomness.z) * 0.02;

    vec4 mvPosition = vec4(transformed, 1.0);

    vec4 viewPosition = modelViewMatrix * vec4(transformed, 1.0);
    vec4 viewSunPos = viewMatrix * vec4(sunPosition, 1.0);
    vec4 viewGradPos = viewMatrix * vec4(u_gradPosition, 1.0);

    v_Uv = uv;

    v_Normal = normalMatrix * norm;
    v_vertToLight = normalize(viewSunPos.xyz - viewPosition.xyz);

    v_vertToGradient = normalize(viewGradPos.xyz - viewPosition.xyz);

    float minSize = u_minSize;

    float kd = max(minSize, dot(v_vertToLight, v_Normal));

    // Apply size
    gl_PointSize = (u_size / -viewPosition.z) * kd;

    gl_Position = projectionMatrix * viewPosition;
}