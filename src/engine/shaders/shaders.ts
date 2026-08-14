// Generated with Shader Minifier 1.3.4 (https://github.com/laurentlb/Shader_Minifier/)
export const aCoords = 'i';
export const aCoords1 = 'G';
export const aDepth = 'm';
export const aLife = 'B';
export const aNormal = 'J';
export const aSize = 'a';
export const aTexCoord = 'A';
export const alpha = 'N';
export const fragColor = 'D';
export const fragDepth = 'v';
export const frameA = 'O';
export const frameB = 'P';
export const lightPovMvp = 't';
export const modelviewProjection = 'K';
export const normalMatrix = 'L';
export const outColor = 'c';
export const playerPosition = 'E';
export const positionFromLightPov = 'u';
export const shadowMap = 'h';
export const uSampler = 's';
export const uViewProj = 'F';
export const u_viewDirectionProjectionInverse = 'H';
export const vDepth = 'f';
export const vLife = 'C';
export const vNormal = 'n';
export const vNormalMatrix = 'o';
export const vPlayerPosition = 'e';
export const vTexCoord = 'l';
export const vWorldPosition = 'd';
export const v_position = 'I';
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
in vec2 l;in float f;in vec3 n;in mat4 o;in vec4 u;in vec3 e,d;uniform mediump sampler2DArray s;uniform mediump sampler2DShadow h;uniform mediump sampler2D z;vec3 g=normalize(vec3(.3,.3,.2));vec4 x=vec4(.2,.2,.2,1);vec2 w=vec2(-260,-267),y=vec2(536,524);out vec4 c;float p(mediump sampler2DShadow f,vec4 v){float i=0.,n=1./4096.;for(int l=-1;l<=1;l++)for(int m=-1;m<=1;m++){vec2 e=vec2(l,m)*n;i+=texture(f,vec3(v.xy+e,v.z-.002));}return i/9.;}float p(float f,float v,float m){return 2.*v/(m+v-f*(m-v));}void main(){float v=p(h,u);vec3 m=normalize(mat3(o)*n);float i=max(dot(g,m),0.),t=f>14.?1.:mix(.2*i,i,v);vec3 e=t*vec3(1),A=e+x.xyz,C=clamp(A,vec3(.3),vec3(1));vec4 D=texture(s,vec3(l,f));float B=p(gl_FragCoord.z,1.,7e2),E=clamp(smoothstep(.4,1.,B),0.,.5);vec3 F=vec3(.3,.3,.5),G=mix(D.xyz*C,F,E);vec2 H=(d.xz-w)/y;float a=texture(z,H).x;G+=a*(1.-a)*.2*2.;float I=dot(G,vec3(.299,.587,.114));vec3 J=mix(vec3(I),G,a);c=vec4(J,D.w);if(c.w<.2)discard;}`;

export const particle_fragment_glsl = `#version 300 es
precision highp float;
in float C,f;out vec4 D;uniform mediump sampler2DArray s;void main(){vec4 v=texture(s,vec3(gl_PointCoord,f));float m=v.w*C;if(m<.01)discard;D=vec4(v.xyz,m);}`;

export const particle_vertex_glsl = `#version 300 es
layout(location=0) in vec3 i;layout(location=1) in float a;layout(location=2) in float B;layout(location=3) in float m;uniform mat4 F;out float C,f;void main(){gl_Position=F*vec4(i,1);gl_PointSize=a;C=B;f=m;}`;

export const skybox_fragment_glsl = `#version 300 es
precision highp float;
uniform mediump sampler2D s;uniform mat4 H;in vec4 I;out vec4 c;void main(){vec4 v=H*I;vec3 m=normalize(v.xyz/v.w);float f=atan(m.x,m.z),n=asin(clamp(m.y,-1.,1.));vec2 i;i.x=f/6.28+.5;i.y=n/3.14+.5;c=texture(s,i);}`;

export const skybox_vertex_glsl = `#version 300 es
layout(location=0) in vec4 i;out vec4 I;void main(){I=i;gl_Position=i;gl_Position.z=1.;}`;

export const vertex_glsl = `#version 300 es
layout(location=0) in vec3 J;layout(location=1) in vec2 A;layout(location=2) in float m;layout(location=3) in vec3 i;layout(location=4) in vec3 G;uniform vec3 E;uniform mat4 K,L,t,M;uniform float N;uniform int O,P;vec4 r[2];out vec2 l;out float f;out vec3 n;out mat4 o;out vec4 u;out vec3 e,d;void main(){r[0]=vec4(i,1);r[1]=vec4(G,1);vec4 v=mix(r[O],r[P],N);gl_Position=K*v;l=A;f=m;n=J;o=L;u=t*v;e=E;d=(M*v).xyz;}`;

