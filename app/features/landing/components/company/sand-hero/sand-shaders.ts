/**
 * Shaders for the About hero: a sky and a planet of sand (one full-screen pass), and a quarter of a
 * million grains drawn as points (rings of sand travelling outwards from the flagpole, plus loose
 * grains that drop into the next section). The colours are the artwork's own and live here as
 * constants, not palette tokens.
 */

const GEOMETRY = `float K(){ return max(W/1440.0, 0.6); }
const float APEX = 630.0;
#define FOOT_OFF vec2(W < 768.0 ? -40.0 : -80.0, 40.0)
float RP(){ return 1396.0*K(); }
vec3 flagN(){ float Rp=RP(); vec2 n=vec2(FOOT_OFF.x/Rp, (Rp-FOOT_OFF.y)/Rp); return vec3(n, sqrt(1.0-dot(n,n))); }
`;

export const GRAIN_VERTEX_SHADER = `precision highp float;
attribute vec4 a; attribute vec4 b;
uniform float t, dpr, W, H, FALL;
varying vec4 col;
${GEOMETRY}void main(){
float k = K(), Rp = RP();
float x, y, al, sz = b.z;
if (a.w < 0.0) {
  // loose grains that drop away into the next section
  float ph = fract(t*(0.10+0.09*b.w) + a.x);
  float ox = W*0.5+FOOT_OFF.x;
  x = W*a.y + (W*a.y-ox)*0.07*ph + sin(ph*5.0+a.x*40.0)*7.0;
  y = FALL - 90.0 + 150.0*a.z + 60.0*ph + 430.0*ph*ph;
  al = smoothstep(0.0,0.14,ph)*(1.0-smoothstep(0.55,1.0,ph))*0.8;
} else {
  // rings that travel outwards over the curve of the planet, centred on the flagpole
  float s = mod(a.x + t*0.13, 12.0);
  float R = (34.0*s + 9.5*s*s)*k;
  float th = a.y + t*0.014;
  R *= 1.0 + 0.016*sin(3.0*th+s*1.7) + 0.009*sin(7.0*th-s);
  R += a.z*(2.5+R*0.019);
  float ang = min(R/Rp, 3.1);
  vec3 F = flagN();
  vec3 e1 = normalize(vec3(1.0,0.0,0.0) - F*F.x);
  vec3 e2 = cross(e1, F);
  vec3 n = F*cos(ang) + (e1*cos(th) + e2*sin(th))*sin(ang);
  float lift = abs(b.x)*(1.2+R*0.0045);
  x = W*0.5 + n.x*(Rp+lift);
  y = APEX + Rp - n.y*(Rp+lift);
  al = smoothstep(0.15,0.9,s)*(1.0-smoothstep(10.8,12.0,s));
  al *= step(a.w, 0.2 + R/(850.0*k));
  al *= smoothstep(-0.025, 0.004, n.z) * mix(0.62, 1.0, smoothstep(0.0, 0.3, n.z));
  float f = max(0.0, y - (FALL - 40.0 + 70.0*b.w));
  y += f*f*0.0022*(0.25+b.w*1.5);
  sz *= 0.85 + 0.35*smoothstep(APEX,1000.0,y);
}
al *= 1.0 - smoothstep(FALL+60.0, FALL+420.0, y);
// keep the grains quiet beside the intro heading that follows the hero
if (x < W*0.5+300.0*k) al *= 1.0 - 0.78*smoothstep(1225.0,1300.0,y);
vec3 c = b.y < 0.52 ? vec3(0.447,0.216,0.988) : (b.y < 0.85 ? vec3(0.243,0.071,0.659) : vec3(0.655,0.482,1.0));
col = vec4(c, al);
gl_Position = vec4(x/W*2.0-1.0, 1.0-y/H*2.0, 0.0, 1.0);
gl_PointSize = al > 0.01 ? max(1.0, sz*dpr) : 0.0;
}`;

export const GRAIN_FRAGMENT_SHADER = `precision mediump float; varying vec4 col;
void main(){ float d = length(gl_PointCoord-0.5); float m = col.a*(1.0-smoothstep(0.36,0.5,d)); if(m<0.01) discard; gl_FragColor = vec4(col.rgb*m, m); }`;

export const BACKDROP_VERTEX_SHADER = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

/** Sky, atmosphere and planet surface, all moving with the flag's rhythm. */
export const BACKDROP_FRAGMENT_SHADER = `precision highp float;
uniform float t, dpr, W, H;
${GEOMETRY}float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
vec3 hex(float r,float g,float b){ return vec3(r,g,b)/255.0; }
void main(){
  vec2 p = vec2(gl_FragCoord.x/dpr, H - gl_FragCoord.y/dpr);
  float k = K(), Rp = RP();
  vec2 C = vec2(W*0.5, APEX+Rp);
  float alt = length(p-C) - Rp;
  // slow drift of the sky colours
  float n1 = noise(p/vec2(420.0,240.0) + vec2(t*0.11, -t*0.04));
  float n2 = noise(p/vec2(300.0,200.0) + vec2(-t*0.09, t*0.06) + 17.0);
  float a = alt + (n1-0.5)*190.0*smoothstep(0.0,200.0,alt);
  vec3 sky = hex(252.,224.,244.);
  sky = mix(sky, hex(242.,168.,207.), smoothstep(8.0,60.0,a));
  sky = mix(sky, hex(226.,143.,208.), smoothstep(60.0,120.0,a));
  sky = mix(sky, hex(197.,149.,226.), smoothstep(110.0,190.0,a));
  sky = mix(sky, hex(163.,155.,235.), smoothstep(175.0,265.0,a));
  sky = mix(sky, hex(126.,149.,243.), smoothstep(255.0,370.0,a));
  sky = mix(sky, hex(98.,138.,251.), smoothstep(350.0,480.0,a));
  sky = mix(sky, hex(80.,128.,254.), smoothstep(470.0,620.0,a));
  float high = smoothstep(40.0,220.0,alt);
  sky = mix(sky, hex(150.,110.,250.), smoothstep(0.45,0.95,n2)*0.34*high);
  sky = mix(sky, hex(244.,160.,214.), smoothstep(0.55,0.95,n1)*0.24*high);
  // surface coordinates, measured from the flag
  vec2 q = vec2(p.x-C.x, C.y-p.y)/Rp;
  vec3 n = vec3(q, sqrt(max(0.0, 1.0-dot(q,q))));
  float d = acos(clamp(dot(n, flagN()), -1.0, 1.0))*1396.0;
  float s = (sqrt(1156.0 + 38.0*d) - 34.0)/19.0;
  float crest = pow(0.5+0.5*cos(6.283185*(s - t*0.13)), 6.0);
  float depth = max(0.0, -alt);
  vec3 ground = mix(hex(214.,196.,255.), hex(238.,232.,255.), smoothstep(0.0,130.0,depth));
  ground = mix(ground, vec3(1.0), smoothstep(880.0,1100.0,p.y));
  float reach = (1.0-smoothstep(700.0,1500.0,d))*(1.0-smoothstep(900.0,1060.0,p.y));
  ground = mix(ground, hex(172.,140.,255.), crest*0.26*reach);
  // the same pulse carries on into the sky
  float ds = length((p - vec2(W*0.5+FOOT_OFF.x, APEX+FOOT_OFF.y))/vec2(1.0,0.82))/k;
  float ss = (sqrt(1156.0 + 38.0*ds) - 34.0)/19.0;
  float ring = pow(0.5+0.5*cos(6.283185*(ss - t*0.13)), 14.0);
  sky = mix(sky, vec3(1.0), ring*0.085*(1.0-smoothstep(300.0,900.0,ds))*smoothstep(10.0,90.0,alt));
  // bright rim of atmosphere, flaring where a wave reaches the horizon
  float pulse = 0.75 + 0.55*crest;
  sky += vec3(0.20,0.14,0.20)*exp(-max(alt,0.0)/22.0)*pulse;
  ground = mix(ground, vec3(1.0), exp(-depth/5.0)*0.9);
  vec3 c = mix(ground, sky, smoothstep(-0.8,0.8,alt));
  c += (hash(p)-0.5)/255.0;
  c = mix(c, vec3(1.0), smoothstep(960.0,1100.0,p.y));
  gl_FragColor = vec4(c, 1.0);
}`;
