// Generated with Shader Minifier 1.3.4 (https://github.com/laurentlb/Shader_Minifier/)
export const aCoords = 'i';
export const aCoords1 = 'D';
export const aDepth = 'm';
export const aLife = 'I';
export const aNormal = 'B';
export const aSize = 'c';
export const aTexCoord = 'C';
export const alpha = 'K';
export const fragColor = 'a';
export const fragDepth = 'v';
export const frameA = 'L';
export const frameB = 'M';
export const lightPovMvp = 't';
export const modelviewProjection = 'G';
export const normalMatrix = 'H';
export const outColor = 'z';
export const playerPosition = 'F';
export const positionFromLightPov = 'u';
export const shadowMap = 'd';
export const uSampler = 's';
export const uViewProj = 'w';
export const u_viewDirectionProjectionInverse = 'E';
export const vDepth = 'f';
export const vLife = 'y';
export const vNormal = 'n';
export const vNormalMatrix = 'o';
export const vPlayerPosition = 'e';
export const vTexCoord = 'l';
export const vWorldPosition = 'g';
export const v_position = 'A';
export const worldMatrix = 'J';

export const depth_fragment_glsl = `#version 300 es
precision highp float;
out float v;in float f;void main(){if(f>11.f)discard;v=gl_FragCoord.z;}`;

export const depth_vertex_glsl = `#version 300 es
precision highp float;
layout(location=2) in float m;layout(location=3) in vec4 i;uniform mat4 t;out float f;void main(){gl_Position=t*i;f=m;}`;

export const fragment_glsl = `#version 300 es
precision highp float;
in vec2 l;in float f;in vec3 n;in mat4 o;in vec4 u;in vec3 e,g;uniform mediump sampler2DArray s;uniform mediump sampler2DShadow d;vec3 h=normalize(vec3(.3,.3,.2));vec4 x=vec4(.2,.2,.2,1);out vec4 z;float p(mediump sampler2DShadow f,vec4 v){float i=0.,n=1./4096.;for(int l=-1;l<=1;l++)for(int m=-1;m<=1;m++){vec2 e=vec2(l,m)*n;i+=texture(f,vec3(v.xy+e,v.z-.002));}return i/9.;}float p(float f,float v,float m){return 2.*v/(m+v-f*(m-v));}void main(){float v=p(d,u);vec3 m=normalize(mat3(o)*n);float i=max(dot(h,m),0.),t=f>14.?1.:mix(.2*i,i,v);vec3 a=t*vec3(1),y=a+x.xyz,A=clamp(y,vec3(.3),vec3(1));vec4 c=texture(s,vec3(l,f));float w=p(gl_FragCoord.z,1.,7e2),C=clamp(smoothstep(.4,1.,w),0.,.5);vec3 B=vec3(.3,.3,.5),D=mix(c.xyz*A,B,C);float E=20.,F=distance(g,e),G=smoothstep(E,E-5.,F),H=dot(D,vec3(.299,.587,.114));vec3 I=mix(vec3(H),D,G);z=vec4(I,c.w);if(z.w<.2)discard;}`;

export const particle_fragment_glsl = `#version 300 es
precision highp float;
in float y,f;out vec4 a;uniform mediump sampler2DArray s;void main(){vec4 v=texture(s,vec3(gl_PointCoord,f));float m=v.w*y;if(m<.01)discard;a=vec4(v.xyz,m);}`;

export const particle_vertex_glsl = `#version 300 es
layout(location=0) in vec3 i;layout(location=1) in float c;layout(location=2) in float I;layout(location=3) in float m;uniform mat4 w;out float y,f;void main(){gl_Position=w*vec4(i,1);gl_PointSize=c;y=I;f=m;}`;

export const skybox_fragment_glsl = `#version 300 es
precision highp float;
uniform mediump sampler2D s;uniform mat4 E;in vec4 A;out vec4 z;void main(){vec4 v=E*A;vec3 f=normalize(v.xyz/v.w);float m=atan(f.x,f.z),n=asin(clamp(f.y,-1.,1.));vec2 i;i.x=m/6.28+.5;i.y=n/3.14+.5;z=texture(s,i);}`;

export const skybox_vertex_glsl = `#version 300 es
layout(location=0) in vec4 i;out vec4 A;void main(){A=i;gl_Position=i;gl_Position.z=1.;}`;

export const vertex_glsl = `#version 300 es
layout(location=0) in vec3 B;layout(location=1) in vec2 C;layout(location=2) in float m;layout(location=3) in vec3 i;layout(location=4) in vec3 D;uniform vec3 F;uniform mat4 G,H,t,J;uniform float K;uniform int L,M;vec4 r[2];out vec2 l;out float f;out vec3 n;out mat4 o;out vec4 u;out vec3 e,g;void main(){r[0]=vec4(i,1);r[1]=vec4(D,1);vec4 v=mix(r[L],r[M],K);gl_Position=G*v;l=C;f=m;n=B;o=H;u=t*v;e=F;g=(J*v).xyz;}`;

