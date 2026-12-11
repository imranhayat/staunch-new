/** Logo glass: vertex shader and the first half of the fragment shader (noise, warping, heightmap helpers). Static GLSL data. */

export const LOGO_GLASS_VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 a_position;
in vec2 a_texCoord;

out vec2 v_uv;

void main() {
    v_uv = a_texCoord;
    gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

/** Fragment shader, part 1: uniforms, PCG value noise, FBM, domain warping, heightmap helpers. */
export const LOGO_GLASS_FRAGMENT_PART_HELPERS = `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 fragColor;

uniform sampler2D u_image;
uniform sampler2D u_image_heightmap;

uniform vec4 u_colorBack;
uniform vec4 u_colorA;
uniform vec4 u_colorB;
uniform vec4 u_colorHighlight;
uniform vec4 u_colorShadow;

uniform float u_seed;
uniform float u_speed;
uniform float u_scale;
uniform float u_motionMode;
uniform float u_direction;
uniform float u_octaves;
uniform float u_persistence;
uniform float u_lacunarity;
uniform float u_warpDepth;
uniform float u_warp;
uniform float u_ior;
uniform float u_dispersion;
uniform float u_contour;
uniform float u_falloff;
uniform float u_shapeContour;
uniform float u_bend;
uniform float u_noise;
uniform float u_bumpStrength;
uniform float u_bumpDist;
uniform float u_lightAngle;
uniform float u_ambient;
uniform float u_brightness;
uniform float u_contrast;
uniform float u_saturation;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_deltaTime;
uniform float u_pixelRatio;
uniform vec4 u_mousePosition;
uniform float u_mousePointerDown;
uniform float u_mouseHover;


// === PCG-BASED VALUE NOISE ===

uint pcg(uint s) {
    s = s * 747796405u + 2891336453u;
    s = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
    return s ^ (s >> 22u);
}

float hashVal(vec2 p) {
    uvec2 q = uvec2(floatBitsToUint(p.x), floatBitsToUint(p.y));
    return float(pcg(q.x ^ pcg(q.y))) / float(0xFFFFFFFFu);
}

float valueNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hashVal(i);
    float b = hashVal(i + vec2(1, 0));
    float c = hashVal(i + vec2(0, 1));
    float d = hashVal(i + vec2(1, 1));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// === FBM ===

float fbm(vec2 p, float lac, int oct, float pers) {
    float v = 0.0, a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    // Constant bound — WebGL drivers reject uniform-driven loop limits.
    for (int i = 0; i < 8; i++) {
        if (i >= oct) break;
        v += a * valueNoise(p);
        p = rot * p * lac;
        a *= pers;
    }
    return v;
}

// === DOMAIN WARPING ===

float warpedField(vec2 p, float t, float lac, int oct, float pers, float warpDepth, float mode, float dir, float seed) {

    uint s = uint(seed);
    float sx = float(pcg(s)) / float(0xFFFFFFFFu);
    float sy = float(pcg(s + 73u)) / float(0xFFFFFFFFu);
    p += (vec2(sx, sy) - 0.5) * 200.0;

    if (mode < 0.5) {
        vec2 drift = vec2(t * 0.4, -t * 0.3);
        vec2 q = vec2(
            fbm(p + drift, lac, oct, pers),
            fbm(p + vec2(5.2, 1.3) + drift.yx, lac, oct, pers)
        );
        if (warpDepth < 1.5) return fbm(p + q * 4.0, lac, oct, pers);
        vec2 r = vec2(
            fbm(p + q * 4.0 + vec2(1.7, 9.2) + drift * 0.7, lac, oct, pers),
            fbm(p + q * 4.0 + vec2(8.3, 2.8) - drift * 0.5, lac, oct, pers)
        );
        return fbm(p + r * 4.0, lac, oct, pers);
    }

    if (mode < 1.5) {
        float a = dir * 3.14159 / 180.0;
        p += vec2(cos(a), sin(a)) * t * 0.6;
    } else {
        float ang = atan(p.y, p.x);
        float rad = length(p);
        p += vec2(cos(ang + t * 0.5), sin(ang + t * 0.5)) * rad * 0.4;
    }

    vec2 drift = vec2(t * 0.15, -t * 0.2);
    vec2 q = vec2(
        fbm(p + drift, lac, oct, pers),
        fbm(p + vec2(5.2, 1.3) + drift.yx, lac, oct, pers)
    );
    if (warpDepth < 1.5) return fbm(p + q * 4.0, lac, oct, pers);
    vec2 r = vec2(
        fbm(p + q * 4.0 + vec2(1.7, 9.2) + drift * 0.7, lac, oct, pers),
        fbm(p + q * 4.0 + vec2(8.3, 2.8) - drift * 0.5, lac, oct, pers)
    );
    return fbm(p + r * 4.0, lac, oct, pers);
}

// === HEIGHTMAP HELPERS ===

float blurDepth3x3(vec2 uv, vec2 dudx, vec2 dudy, vec2 texel, float radius) {
    vec2 r = radius * texel;

    float sum = 4.0 * textureGrad(u_image_heightmap, uv, dudx, dudy).r;

    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2(0.0, -r.y), dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2(0.0,  r.y), dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2(-r.x, 0.0), dudx, dudy).r;
    sum += 2.0 * textureGrad(u_image_heightmap, uv + vec2( r.x, 0.0), dudx, dudy).r;

    sum += textureGrad(u_image_heightmap, uv + vec2(-r.x, -r.y), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2( r.x, -r.y), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2(-r.x,  r.y), dudx, dudy).r;
    sum += textureGrad(u_image_heightmap, uv + vec2( r.x,  r.y), dudx, dudy).r;

    return sum / 16.0;
}

vec2 heightGrad(vec2 uv, vec2 dudx, vec2 dudy, vec2 texel) {
    float eps = 4.0;
    float dR = blurDepth3x3(uv + vec2(eps * texel.x, 0.0), dudx, dudy, texel, 4.0);
    float dL = blurDepth3x3(uv - vec2(eps * texel.x, 0.0), dudx, dudy, texel, 4.0);
    float dU = blurDepth3x3(uv + vec2(0.0, eps * texel.y), dudx, dudy, texel, 4.0);
    float dD = blurDepth3x3(uv - vec2(0.0, eps * texel.y), dudx, dudy, texel, 4.0);
    return vec2(dR - dL, dU - dD) / (2.0 * eps * texel);
}

`;
