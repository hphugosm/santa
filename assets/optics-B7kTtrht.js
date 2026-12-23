import{At as e,H as t,Ln as n,Pt as r,Qn as i,_t as a,nt as o,or as s,ur as c,ut as l}from"./index-Ct3dpGv4.js";function u(u,d){let f=d===`prague`,p=d===`london`,m={prague:`.47,.33,.23`,paris:`.34,.29,.26`,newYork:`.52,.42,.33`,london:`.30,.24,.21`,tokyo:`.52,.45,.52`,sydney:`.42,.34,.25`,dubai:`.49,.36,.25`,hongKong:`.47,.35,.48`,rome:`.42,.29,.21`,rio:`.43,.36,.28`,vienna:`.43,.31,.23`,krumlov:`.45,.32,.22`,plzen:`.40,.32,.25`,brno:`.41,.32,.26`}[d],h=u.getContext(),g=u.extensions.has(`EXT_color_buffer_float`),_=h.getInternalformatParameter(h.RENDERBUFFER,g?h.RGBA16F:h.RGBA8,h.SAMPLES),v=new t(1,1),y=new c(1,1,{type:g?o:i,samples:Math.min(2,_?.[0]??0),depthTexture:v}),b=new s,x=new s,S=new c(1,1,{depthBuffer:!1,generateMipmaps:!0,minFilter:l}),C=new e(-1,1,1,-1,0,1),w=new r(2,2),T=`varying vec2 v;void main(){v=uv; gl_Position=vec4(position.xy,0.,1.);}`,E=new a(w,new n({vertexShader:T,uniforms:{base:{value:y.texture}},fragmentShader:`varying vec2 v; uniform sampler2D base;
 void main(){
   vec3 c=texture2D(base,v).rgb;
   float peak=max(max(c.r,c.g),c.b);
   gl_FragColor=vec4(c*smoothstep(.26,.9,peak)/(1.+peak*.29),1.);
 }`})),D=new a(w,new n({vertexShader:T,uniforms:{base:{value:y.texture},flare:{value:S.texture},tick:{value:0},depthImage:{value:v},planes:{value:x},pixel:{value:b},focus:{value:1}},fragmentShader:`
 varying vec2 v;uniform sampler2D base,flare; uniform float tick,focus;
 uniform highp sampler2D depthImage; uniform vec2 pixel,planes;
 float distanceAt(vec2 uv){
   float d=texture2D(depthImage,uv).r;
   return (planes.x*planes.y)/mix(planes.y,planes.x,d);
 }
 // Measure opposite slopes in view-space. Coplanar pixels cancel, and
 // objects well in front of a surface cannot leave a halo behind them.
 float crease(vec2 uv,vec2 offset,float z){
   vec2 slopes=(z-vec2(distanceAt(uv+offset),distanceAt(uv-offset)))/max(.001,z*length(offset));
   vec2 occ=clamp(slopes*.60,-1.,1.)*(1.-smoothstep(2.,7.,abs(slopes)));
   return max(0.,occ.x+occ.y-.065);
 }
 vec3 film(vec3 x){
   vec3 lo=max(vec3(.0),x-vec3(.0019,.0015,.0006));
   vec3 linear=(lo*(1.55*lo+.28))/(lo*(1.50*lo+.64)+.22);
   return pow(linear+vec3(.00075,.0015,.0035),vec3(.4545));
 }
 float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 vec2 rainLens(vec2 uv){
   vec2 grid=uv*vec2(12.,7.);vec2 cell=floor(grid),q=fract(grid)-.5;
   float seed=hash21(cell);q.y+=.21*sin(tick*.14+seed*9.);
   float r=length(q*vec2(1.,.72));float drop=(1.-smoothstep(.018,.075,r))*step(.77,seed);
   return uv+q*drop*.035;
 }
 void main(){
  vec2 sampleUv=${p?`rainLens(v)`:`v`};
  vec3 c=texture2D(base,sampleUv).rgb;
  float z=distanceAt(sampleUv);
  vec2 stepPx=pixel*clamp(.0011/pixel.y,.78,1.9);
  if(z<planes.y*.9){
    float corners=crease(sampleUv,stepPx*vec2(2.,1.),z)+crease(sampleUv,stepPx*vec2(-1.,2.),z)
                 +crease(sampleUv,stepPx*vec2(6.,-2.),z)+crease(sampleUv,stepPx*vec2(2.,6.),z);
    c*=1.-min(.46,corners*.105)*(1.-smoothstep(110.,420.,z));
  }
  float blur=smoothstep(.55,1.,1.-max(focus,4.)/z);
  if(blur>.01){
    vec2 k=stepPx*vec2(.93,.65);
    vec3 outOfFocus=texture2D(base,sampleUv+k).rgb+texture2D(base,sampleUv-k).rgb;
    k.y=-k.y;
    outOfFocus+=texture2D(base,sampleUv+k).rgb+texture2D(base,sampleUv-k).rgb;
    c=mix(c,outOfFocus*.25,blur*.52);
  }
  vec3 a=textureLod(flare,v,1.15).rgb*.66+textureLod(flare,v,3.55).rgb*.72+textureLod(flare,v,5.).rgb*.40;
  vec2 streak=vec2(11.*stepPx.x,0.);
  a+=(textureLod(flare,v+streak,1.1).rgb+textureLod(flare,v-streak,1.1).rgb)*.15;
  vec2 p=v-.5;
  float intensity=clamp(1.055-dot(p,p)*1.04,.55,1.);
  c=pow(max(c,vec3(0.)),vec3(1.045,1.026,1.018))*vec3(1.06,1.,1.05)+a*vec3(${m});
  c=film(c*intensity*${f?`1.055`:`.98`});
  ${p?`float cctv=smoothstep(8.8,9.1,tick)*(1.-smoothstep(11.15,11.4,tick));
  c=mix(c,vec3(dot(c,vec3(.2126,.7152,.0722)))*vec3(.86,1.,.97),.33*cctv);
  c*=1.-.025*cctv*sin(v.y*1400.);`:``}
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))+floor(tick*22.)*.06));
  gl_FragColor=vec4(c+(grain-.5)${f?`*.021`:`*.022`},1.);
 }`}));return{prepare(e,t){let n=u.getRenderTarget();u.setRenderTarget(y);try{return u.compileAsync(e,t)}finally{u.setRenderTarget(n)}},paint(e,t,n,r=12){let{width:i,height:a}=u.domElement;y.setSize(i,a),b.set(1/i,1/a),x.set(t.near,t.far),D.material.uniforms.focus.value=r,S.setSize(Math.max(1,i>>1),Math.max(1,a>>1)),u.setRenderTarget(y),u.render(e,t),u.setRenderTarget(S),u.render(E,C),u.setRenderTarget(null),D.material.uniforms.tick.value=n,u.render(D,C)},dispose(){y.dispose(),S.dispose(),E.material.dispose(),D.material.dispose(),w.dispose()}}}export{u as t};