// Generated with Shader Minifier 1.3.4 (https://github.com/laurentlb/Shader_Minifier/)
export const aCoords = 'i';
export const aCoords1 = 'L';
export const aDepth = 'm';
export const aLife = 'c';
export const aNormal = 'H';
export const aSize = 'a';
export const aTexCoord = 'I';
export const alpha = 'N';
export const fragColor = 'D';
export const fragDepth = 'v';
export const frameA = 'O';
export const frameB = 'P';
export const lightPovMvp = 't';
export const modelviewProjection = 'J';
export const normalMatrix = 'E';
export const outColor = 'g';
export const playerPosition = 'K';
export const positionFromLightPov = 'u';
export const shadowMap = 'h';
export const uSampler = 's';
export const uViewProj = 'B';
export const u_viewDirectionProjectionInverse = 'F';
export const vDepth = 'f';
export const vLife = 'G';
export const vNormal = 'n';
export const vNormalMatrix = 'o';
export const vPlayerPosition = 'e';
export const vTexCoord = 'l';
export const vWorldPosition = 'd';
export const v_position = 'C';
export const worldMatrix = 'M';
export const worldReveal = 'z';

export const depth_fragment_glsl = `#version 300 es
precision highp float;
out float v;in float f;void main(){if(f>11.f)discard;v=gl_FragCoord.z;}`;

export const depth_vertex_glsl = `#version 300 es
precision highp float;
layout(location=2) in float m;layout(location=3) in vec4 i;uniform mat4 t;out float f;void main(){gl_Position=t*i;f=m;}`;

export const fragment_glsl = `#version 300 es
precision highp float;
in vec2 l;in float f;in vec3 n;in mat4 o;in vec4 u;in vec3 e,d;uniform mediump sampler2DArray s;uniform mediump sampler2DShadow h;uniform mediump sampler2D z;vec3 x=normalize(vec3(.3,.3,.2));vec4 y=vec4(.2,.2,.2,1);vec2 w=vec2(-260,-267),A=vec2(536,524);out vec4 g;float p(mediump sampler2DShadow m,vec4 f){float v=0.,n=1./4096.;for(int i=-1;i<=1;i++)for(int o=-1;o<=1;o++){vec2 e=vec2(i,o)*n;v+=texture(m,vec3(f.xy+e,f.z-.002));}return v/9.;}float p(float m,float v,float f){return 2.*v/(f+v-m*(f-v));}float p(vec2 f){return fract(sin(dot(f,vec2(12.9898,78.233)))*43758.5453);}float r(vec2 f){vec2 v=floor(f),n=fract(f);n=n*n*(3.-2.*n);return mix(mix(p(v),p(v+vec2(1,0)),n.x),mix(p(v+vec2(0,1)),p(v+1.),n.x),n.y);}void main(){float v=p(h,u);vec3 m=normalize(mat3(o)*n);float i=max(dot(x,m),0.),t=f>14.?1.:mix(.2*i,i,v);vec3 e=t*vec3(1),c=e+y.xyz,C=clamp(c,vec3(.3),vec3(1));vec4 B=texture(s,vec3(l,f));float D=p(gl_FragCoord.z,1.,7e2),E=clamp(smoothstep(.4,1.,D),0.,.5);vec3 F=vec3(.3,.3,.5),G=mix(B.xyz*C,F,E);vec2 H=(d.xz-w)/A;float I=texture(z,H).x,J=r(d.xz*4.)-.5,a=smoothstep(.3,.7,I+J*.3);G+=a*(1.-a)*.2*2.;float K=dot(G,vec3(.299,.587,.114));vec3 L=mix(vec3(K),G,a);g=vec4(L,B.w);if(g.w<.2)discard;}`;

export const particle_fragment_glsl = `#version 300 es
precision highp float;
in float G,f;out vec4 D;uniform mediump sampler2DArray s;void main(){vec4 v=texture(s,vec3(gl_PointCoord,f));float m=v.w*G;if(m<.01)discard;D=vec4(v.xyz,m);}`;

export const particle_vertex_glsl = `#version 300 es
layout(location=0) in vec3 i;layout(location=1) in float a;layout(location=2) in float c;layout(location=3) in float m;uniform mat4 B;out float G,f;void main(){gl_Position=B*vec4(i,1);gl_PointSize=a;G=c;f=m;}`;

export const skybox_fragment_glsl = `#version 300 es
precision highp float;
uniform mediump sampler2D s;uniform mat4 F;in vec4 C;out vec4 g;void main(){vec4 v=F*C;vec3 f=normalize(v.xyz/v.w);float m=atan(f.x,f.z),n=asin(clamp(f.y,-1.,1.));vec2 i;i.x=m/6.28+.5;i.y=n/3.14+.5;g=texture(s,i);}`;

export const skybox_vertex_glsl = `#version 300 es
layout(location=0) in vec4 i;out vec4 C;void main(){C=i;gl_Position=i;gl_Position.z=1.;}`;

export const vertex_glsl = `#version 300 es
layout(location=0) in vec3 H;layout(location=1) in vec2 I;layout(location=2) in float m;layout(location=3) in vec3 i;layout(location=4) in vec3 L;uniform vec3 K;uniform mat4 J,E,t,M;uniform float N;uniform int O,P;vec4 Q[2];out vec2 l;out float f;out vec3 n;out mat4 o;out vec4 u;out vec3 e,d;void main(){Q[0]=vec4(i,1);Q[1]=vec4(L,1);vec4 v=mix(Q[O],Q[P],N);gl_Position=J*v;l=I;f=m;n=H;o=E;u=t*v;e=K;d=(M*v).xyz;}`;

