/** Logo glass: second half of the fragment shader (main). Static GLSL data. */

/** Fragment shader, part 2: the main() that shades the glass. Concatenated after the helpers. */
export const LOGO_GLASS_FRAGMENT_PART_MAIN = `// === MAIN ===

void main() {

    vec2 uv = vec2(v_uv.x, 1.0 - v_uv.y);
    vec2 texSize = vec2(textureSize(u_image_heightmap, 0));
    float imgAspect = texSize.x / texSize.y;
    float canvasAspect = u_resolution.x / u_resolution.y;

    if (canvasAspect > imgAspect) {
        uv.x = (uv.x - 0.5) * (canvasAspect / imgAspect) + 0.5;
    } else {
        uv.y = (uv.y - 0.5) * (imgAspect / canvasAspect) + 0.5;
    }

    // Wider AA → softer silhouette (liquid edges instead of a hard cut).
    float aaScale = max(0.45, 1.15 / u_pixelRatio);

    vec2 dudx = dFdx(uv);
    vec2 dudy = dFdy(uv);

    vec4 hm = textureGrad(u_image_heightmap, uv, dudx, dudy);
    float fw_b = max(fwidth(hm.b) / aaScale, 0.014);
    float hardMask = smoothstep(0.5 - fw_b * 2.0, 0.5 + fw_b * 2.0, hm.b);
    float opacity = hardMask * (1.0 - hm.g);
    // Extra feather so the silhouette melts into the page (not a razor cut).
    opacity = smoothstep(0.0, 0.22, opacity) * opacity;

    float edgeDist;
    if (canvasAspect > imgAspect) {
        edgeDist = min(uv.x, 1.0 - uv.x);
    } else if (canvasAspect < imgAspect) {
        edgeDist = min(uv.y, 1.0 - uv.y);
    } else {
        edgeDist = 1.0;
    }
    opacity *= smoothstep(0.0, 1.0 * fwidth(edgeDist), edgeDist);

    if (opacity < 0.001) {
        fragColor = vec4(u_colorBack.rgb * u_colorBack.a, u_colorBack.a);
        return;
    }

    vec2 texel = 1.0 / texSize;
    float t = mod(u_time * u_speed, 3600.0);

    float lac = u_lacunarity;
    int   oct = int(u_octaves);
    float pers = u_persistence;
    float warpD = u_warpDepth;
    float mode = u_motionMode;
    float dir = u_direction;
    float seed = u_seed;

    float depth = max(blurDepth3x3(uv, dudx, dudy, texel, 6.0), 0.001);

    vec2  grad = heightGrad(uv, dudx, dudy, texel);
    float gradMag = min(length(grad), 5.0);
    vec2  gradDir = gradMag > 0.001 ? normalize(grad) : vec2(0.0);
    vec2  contourDir = vec2(-gradDir.y, gradDir.x);

    float boundaryFade = smoothstep(0.0, 0.05, depth);

    float falloffNorm = clamp(u_falloff / 20.0, 0.0, 1.0);
    float lensExp = mix(0.3, 3.0, falloffNorm);
    float lens = pow(clamp(depth, 0.0, 1.0), lensExp);
    float glass = smoothstep(0.0, 0.05, depth) * lens;

    float edgeShape = (1.0 - lens) * boundaryFade;

    float edgeFactor = smoothstep(0.0, 0.5, gradMag * u_contour * 2.0) * glass * boundaryFade;
    float contourMod = u_contour * boundaryFade;

    float lightAng = u_lightAngle * 3.14159 / 180.0;
    vec2 lightDir = vec2(cos(lightAng), sin(lightAng));

    vec2 p = (uv - 0.5) * 2.0;
    p.x *= imgAspect;
    p.y = -p.y;

    // === SHAPE-AWARE COORDINATE WARPING (independent from glass contour) ===
    float edgeProximity = 1.0 - smoothstep(0.0, 0.8, depth);
    float innerIntensity = smoothstep(0.0, 0.4, depth);

    p += contourDir * edgeProximity * u_bend * 2.0;
    p -= gradDir * edgeProximity * u_bend * 0.5;
    p *= max(0.5, mix(1.0, 0.4 + 0.6 * smoothstep(0.0, 0.5, depth), u_shapeContour));

    float warpMix = glass * u_warp;
    float baseLens = sqrt(max(glass, 0.001) / 0.3);

    float iorBase = mix(1.2, 2.5, u_ior);
    float dispCoeff = u_dispersion * 0.2;
    float dispIntensity = u_dispersion * 3.0;
    vec3 wavelengths = vec3(0.65, 0.55, 0.45);

    float ns = u_scale * 3.0;

    // === PER-PIXEL GRAIN ===
    vec2 noiseCoord = v_uv * u_resolution;
    uint grainHash = pcg(uint(noiseCoord.x) * 1933u ^ uint(noiseCoord.y) * 7919u);
    float grain = 1.0 + (float(grainHash) / float(0xFFFFFFFFu) - 0.5) * u_noise;

    vec3 vDispersed = vec3(0.0);

    for (int c = 0; c < 3; c++) {
        vec2 pp = p;

        float wl = wavelengths[c];
        float ior = iorBase + dispCoeff / (wl * wl);
        float iorMid = iorBase + dispCoeff / 0.3025;

        float lensScale = mix(1.0, ior / iorMid, edgeFactor);

        pp = mix(pp, pp * baseLens * lensScale, warpMix);

        pp *= max(0.35, 0.1 + (1.1 - edgeShape) * (1.0 - 0.5 * edgeShape));
        pp -= gradDir * edgeShape * contourMod * 2.0;
        pp *= max(0.5, mix(1.0, 1.0 - edgeShape, smoothstep(0.5, 1.0, contourMod)));

        vDispersed[c] = warpedField(pp * ns, t, lac, oct, pers, warpD, mode, dir, seed) * grain;
    }

    // === SHAPE CONTOUR VALUE MODULATION ===
    float contourHeat = (1.0 - innerIntensity) * u_shapeContour;
    for (int c = 0; c < 3; c++) {
        vDispersed[c] = mix(vDispersed[c], vDispersed[c] * innerIntensity + contourHeat, 0.5 + 0.5 * u_shapeContour);
    }

    vec2 ppRef = p;
    ppRef = mix(ppRef, ppRef * baseLens, warpMix);
    ppRef *= max(0.35, 0.1 + (1.1 - edgeShape) * (1.0 - 0.5 * edgeShape));
    ppRef -= gradDir * edgeShape * contourMod * 2.0;
    ppRef *= max(0.5, mix(1.0, 1.0 - edgeShape, smoothstep(0.5, 1.0, contourMod)));

    float n = vDispersed.g;

    float eps = 0.8 / u_bumpDist;
    float nR = warpedField((ppRef + vec2(eps, 0.0)) * ns, t, lac, oct, pers, warpD, mode, dir, seed);
    float nU = warpedField((ppRef + vec2(0.0, eps)) * ns, t, lac, oct, pers, warpD, mode, dir, seed);
    vec2 fieldGrad = vec2(nR - n, nU - n) / eps;

    float diffuse = dot(fieldGrad, lightDir);
    float highlight = max(diffuse, 0.0);
    float shadow = max(-diffuse, 0.0);
    highlight = highlight * highlight * 0.15 + pow(highlight, 4.0) * 0.05;
    shadow = shadow * shadow * 0.1 + pow(shadow, 4.0) * 0.03;

    float nLift = mix(0.3, 1.0, n);
    float nSq = nLift * nLift;
    vec3 chromaDiff = vDispersed - n;

    vec3 hiCol = u_colorHighlight.rgb;
    vec3 shCol = u_colorShadow.rgb;

    float bumpFade = smoothstep(0.0, 1.0, depth);
    vec3 col = nSq * (hiCol * highlight * u_bumpStrength * bumpFade
         + shCol * shadow * u_bumpStrength * bumpFade
         + 0.5);

    col += chromaDiff * dispIntensity * edgeFactor * 0.5;

    vec3 tintLo = u_colorA.rgb;
    vec3 tintHi = u_colorB.rgb;
    col = mix(tintLo, tintHi, col);

    col += u_ambient;

    // Exposure in linear space
    col *= 2.0 * u_brightness;

    // Gamma
    col = sqrt(max(col, 0.0));

    // Contrast + saturation in sRGB (cheap, good enough)
    col = (col - 0.5) * u_contrast + 0.5;
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(vec3(lum), col, u_saturation);
    col = clamp(col, 0.0, 1.0);

    col *= opacity;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    col = col + bgColor * (1.0 - opacity);
    float finalAlpha = opacity + u_colorBack.a * (1.0 - opacity);

    fragColor = vec4(col, finalAlpha);
}
`;
