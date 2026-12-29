(()=>{var c1=Object.defineProperty;var h1=(s,e)=>{for(var t in e)c1(s,t,{get:e[t],enumerable:!0})};function rf(s){let e=new s.Group,t=new s.Group;e.name="Sedan \u2022 pearl";let{sin:n,cos:i,PI:r,abs:a,sqrt:o,max:l,min:c,exp:h}=Math,u=r*2,f=(G,k,j)=>G+(k-G)*j,d=(G,k)=>{let j=1;for(;j<G.length-1&&k>G[j][0];)j++;let xe=G[j-1],he=G[j],me=G[l(0,j-2)],de=G[c(j+1,G.length-1)],N=he[0]-xe[0],F=l(0,c(1,(k-xe[0])/N));return f(xe[1],he[1],F*F*(3-2*F))+N*F*(1-F)*((1-F)*(he[1]-me[1])/(he[0]-me[0])-F*(de[1]-xe[1])/(de[0]-xe[0]))},p=(G,k,j,xe=0,he={})=>new s.MeshPhysicalMaterial({name:G,color:k,roughness:j,metalness:xe,side:s.DoubleSide,...he}),v=p("Pearl ceramic",14211804,.29,.19,{clearcoat:.92,clearcoatRoughness:.115}),m=p("Panel gaps",3225146,.58),g=p("Recess",724498,.78),y=p("Black gloss",1054237,.21,.3),b=p("Cut aluminium",13489113,.205,.78),M=p("Graphite",3225148,.34,.53),I=p("Tyre",1579291,.83),T=p("Solar glass",1056036,.108,.23,{clearcoat:.35,clearcoatRoughness:.07}),x=p("Daylight",15595519,.17,.15,{emissive:12377855,emissiveIntensity:1.55}),S=p("Tail lamps",10031130,.2,.19,{emissive:6881802}),R=p("Reflector",14383896,.3,.25),w=new Map;function C(G,k){w.has(G)||w.set(G,{p:[],n:[],i:[]});let{p:j,n:xe,i:he}=w.get(G),me=j.length/3;for(let de of k.attributes.position.array)j.push(de);for(let de of k.attributes.normal.array)xe.push(de);if(k.index)for(let de of k.index.array)he.push(me+de);else for(let de=0;de<k.attributes.position.count;de++)he.push(me+de);k.dispose()}function V(G){for(let[k,{p:j,n:xe,i:he}]of w){if(k===v||k===I){let N=new Map;for(let F=0;F<j.length;F+=3){let $=Math.round(j[F]*10)+","+Math.round(j[F+1]*10)+","+Math.round(j[F+2]*10),se=N.get($);if(se===void 0){N.set($,F);continue}let ue=xe[F]*xe[se]+xe[F+1]*xe[se+1]+xe[F+2]*xe[se+2];if(a(ue)<.92)continue;let ze=Math.sign(ue),Ne=1/o(2+2*a(ue));for(let tt=0;tt<3;tt++)xe[F+tt]=(xe[F+tt]+xe[se+tt]*ze)*Ne,xe[se+tt]=ze*xe[F+tt]}}let me=new s.BufferGeometry;me.setAttribute("position",new s.Float32BufferAttribute(j,3)),me.setAttribute("normal",new s.Float32BufferAttribute(xe,3)),me.setIndex(he);let de=new s.Mesh(me,k);de.name=k.name,de.castShadow=de.receiveShadow=!0,G.add(de)}w.clear()}function D(G,k,j,xe){let he=[],me=[];for(let F=0;F<=k;F++)for(let $=0;$<=j;$++)if(he.push(...xe(F/k,$/j)),F<k&&$<j){let se=F*(j+1)+$;me.push(se,se+j+1,se+1,se+1,se+j+1,se+j+2)}let de=new s.BufferGeometry;de.setAttribute("position",new s.Float32BufferAttribute(he,3)),de.setIndex(me),de.computeVertexNormals();let N=de.attributes.normal.array;for(let F=0;F<N.length;F+=3){if(N[F]||N[F+1]||N[F+2])continue;let $=F+(F/3%(j+1)===j?-3:3);N[F]=N[$],N[F+1]=N[$+1],N[F+2]=N[$+2]}C(G,de)}function O(G,k,j,xe,he=!1,me=5){j=l(5,Math.round(j*.71));let de=Array.from({length:j+(he?0:1)},(N,F)=>new s.Vector3(...xe(F/j)));C(G,new s.TubeGeometry(new s.CatmullRomCurve3(de,he),j,k,me,he))}function X(G,k,j,xe,he,me,de,N=0){C(G,new s.SphereGeometry(1,18,10).scale(he,me,de).rotateZ(N).translate(k,j,xe))}let ae=[912,3740],Q=333,pe=G=>d([[436,804],[920,870],[1370,900],[2100,917],[3200,962],[4050,1001],[4304,979]],G),oe=(G,k)=>{let j=c(a(G-912),a(G-3740)),xe=pe(G),he=Math.hypot(j,l(k-Q,0))-369;return d([[150,848],[202,876],[232,881],[248,886],[263,884],[317,872],[470,885],[648,895],[800,888],[1e3,875]],k)-d([[-50,43],[0,36],[24,21],[78,4],[170,0],[850,0]],xe-k)+17*h(-((he-20)**2)/3700)+7*h(-((xe-k-122)**2)/500)},ge=(G,k)=>{let j=a(k),xe=pe(G),he=d([[1370,900],[1620,1064],[1910,1245],[2160,1346],[2410,1381],[2800,1391],[3080,1376],[3360,1322],[3700,1173],[4050,1001]],G),me=oe(G,xe)-.322*(he-xe),de=d([[1370,220],[1960,112],[2700,0],[3310,-86],[4050,-141]],G);return[-G+de*(1-j*j),he+(he-xe)*.116*(1-j*j),k*me]};for(let G of[-1,1]){let xe=function(N,F,$){D(v,N,40,(se,ue)=>{let ze=f(F,$,se),Ne=pe(ze),tt=ue<.25?f(170,Q,4*ue):f(Q,Ne,(ue-.25)/.75),lt=ue<.5?f(170,455,2*ue):f(455,Ne,2*ue-1),ht=F===436?1-se:$===4304?se:0;return k(ze,f(tt,lt,ht))})},k=(N,F,$=0)=>[-N,F,G*(oe(N,F)+$)],j=(N,F,$=0)=>k(4304-N*265,f(838+54*N,940-43*N,F),$);D(S,16,6,(N,F)=>j(N,F,6));for(let N of[0,1])O(y,3.5,16,F=>j(F,N,7));xe(6,436,543),xe(50,1281,3371),xe(9,4109,4304);for(let N of ae){let F=se=>[N-369*i(r*se),Q+369*n(r*se)];D(v,42,30,(se,ue)=>{let[ze,Ne]=F(se);return k(ze,f(Ne,pe(ze),ue))});let $=(se,ue=0)=>se<.1?k(N-369,f(170,Q,se*10),ue):se>.9?k(N+369,f(Q,170,(se-.9)*10),ue):k(...F((se-.1)/.8),ue);D(v,60,1,(se,ue)=>$(se,1-ue*20)),D(g,60,1,(se,ue)=>$(se,-19-ue*285)),O(v,5,95,se=>$(se,-1)),D(g,48,1,(se,ue)=>[-N+383*i(r*se),f(163,Q+383*n(r*se),ue),G*592])}D(y,27,3,(N,F)=>k(f(1280,3372,N),155+49*F,7));for(let[N,F]of[[435,543],[4109,4305]])D(y,12,4,($,se)=>k(f(N,F,$),150+37*se,6));O(M,5,64,N=>k(f(1311,3346,N),210+22*N,8));for(let[N,F]of[[1387,1352],[2450,2489],[3250,3560]])O(m,2.4,66,$=>{let se=f(N,F,$**2.7)+18*n($*r),ue=f(222,pe(se),$);return k(se,l(ue,se>3370?Q+o(l(0,369**2-(3740-se)**2)):ue),1.6)});for(let N of[2285,3310]){let F=pe(N)-125,$=oe(N,F);X(m,-N,F,G*($-1),102,19,6,-.04),X(v,-N,F+4,G*($+4),100,15,18,-.04),X(b,-N,F+3,G*($+18),83,4,4,-.04)}let he=(N,F,$=0)=>{let se=ge(N,G),ue=pe(N),ze=f(ue,se[1],F);return[-N,ze,G*(f(oe(N,ue),a(se[2]),F)+9*n(r*F)+$)]};D(v,64,6,(N,F)=>he(1370+2680*N,F));let me=(N,F,$=0)=>{let se=f(1500,3810,N)-68*F**2*N**8,ue=ge(se,G)[1]-pe(se);return he(se,f(12/ue,1-53/ue,F),$)};D(T,74,9,(N,F)=>me(N,F,5));for(let N of[0,1])O(y,13,92,F=>me(F,N,4)),O(b,6,92,F=>me(F,N,14));for(let N of[0,1])O(y,11,14,F=>me(N,F,6));for(let[N,F]of[[2489,104],[3506,34]])D(y,6,16,($,se)=>me((N+se*39+($-.5)*F-1500)/2310,se,10));O(y,28,8,N=>[-1580-34*N,943+N*40,G*(820+129*N)]);let de=(N,F,$=0)=>{let se=u*N,ue=(1-a(F)**2.36)**.45,ze=(ue+$)*n(se);return[-1613+84*((ue+$)*i(se))-25*ze,1e3+61*F+5*ze,G*(961+ze*122)]};D(y,28,7,(N,F)=>de(N,F-1)),D(v,28,9,(N,F)=>de(N,F)),X(T,-1672,1003,G*971,32,47,107),O(y,4,32,N=>de(N,0),!0),O(x,4,19,N=>de(.025+.224*N,.055,.02))}let Pe=(G,k,j=0)=>{let xe=ge(G,k);return xe[1]+=j,xe};D(y,38,3,(G,k)=>Pe(1370+35*k,1.86*G-.93,3));for(let[G,k,j]of[[1411,-.84,.015],[1410,-.04,.79]])O(g,7,24,xe=>Pe(G+13*n(r*xe),f(k,j,xe),7)),O(y,5.6,14,xe=>Pe(1382+41*xe,k+(j-k)*.55*xe,15));for(let[G,k,j]of[[1370,2115,T],[2115,3330,v],[3330,4050,T]]){if(D(j,26,32,(xe,he)=>ge(f(G,k,xe),2*he-1)),j===T)for(let xe of[G,k])O(y,5,58,he=>ge(xe,2*he-1));if(j===T)for(let xe of[-1,1])D(v,26,3,(he,me)=>{let de=ge(f(G,k,he),xe*(1-.071*me));return de[1]+=4,de}),O(y,6,38,he=>ge(f(G,k,he),xe*.929))}let Ce=(G,k,j=0,xe=!1)=>{let he=a(G),me=xe?4304:436,de=d([[0,0],[.25,10],[.5,45],[.67,88],[.79,155],[.9,267],[1,436]],he),N=d([[0,0],[.25,261],[.5,525],[.67,701],[.79,801],[.9,866],[1,892]],he),F=d(xe?[[150,140],[193,82],[245,76],[316,38],[405,14],[455,0],[540,14],[620,23],[698,56],[736,65],[862,42],[943,52],[980,61]]:[[150,109],[189,73],[218,62],[273,63],[340,44],[398,15],[455,0],[512,15],[560,17],[587,19],[655,39],[704,73],[735,110],[820,207]],k);return[-(xe?4740:0)+(xe?-1:1)*(-de-F*(1-he**4)+j*i(he**3*r/2)),k,Math.sign(G)*(N+(oe(me,k)-892)*he**5+j*n(he**3*r/2))]};for(let G of[!1,!0]){let k=G?4050:1370,j=G?4304:436,xe=me=>G?979:735+69*me*me,he=(me,de)=>{let N=Ce(me,xe(me),0,G),F=ge(k,me),$=N.map((ze,Ne)=>f(ze,F[Ne],de)),se=a(me);$[1]+=n(r*de)*((G?19:41)*(1-se**4)+14*h(-((se-.76)**2)/.003)-8*h(-((se-.66)**2)/.003));let ue=f(j,k,de);return $[1]+=se**5*(pe(ue)-f(pe(j),pe(k),de)),$[2]+=me**5*(oe(ue,pe(ue))-f(oe(j,pe(j)),oe(k,pe(k)),de)),$};D(v,G?44:66,G?10:22,(me,de)=>he(2*me-1,de)),D(v,G?62:88,40,(me,de)=>Ce(2*me-1,de<.5?f(170,455,2*de):f(455,xe(2*me-1),2*de-1),0,G)),O(m,2.3,108,me=>{let de=(2*me-1)*(G?.97:.988);return Ce(de,xe(de),.4,G)}),D(y,66,3,(me,de)=>Ce(2*me-1,150+de*37,6,G));for(let me of[-1,1]){O(m,2.4,56,N=>he(me*f(.79,.96,N),N));let de=(N,F,$=0)=>{let se=G?.25+.75*N:.369+.62*N,ue=xe(se)-6-9*n(r*N),ze=G?940:ue,Ne=G?102:d([[0,80],[.18,105],[.45,136],[.69,124],[.9,69],[1,6]],N);return Ce(se*me,ze-F*Ne,$,G)};D(G?S:y,38,9,(N,F)=>de(N,F,6));for(let N of[0,1])O(y,4,48,F=>de(F,N,7));if(G){for(let N=1;N<=3;N++)O(S,4,32,F=>de(F,.22*N,12));O(m,2.6,28,N=>Ce(me*.54,654+N*185,3,!0)),O(m,2.5,32,N=>Ce(me*.54*N,643+11*N**8,3,!0)),O(b,4,36,N=>Ce(me*.35*N,905,7,!0))}else{for(let F=0;F<3;F++){let $=.109+.197*F;D(M,6,3,(se,ue)=>de($+.18*se,.26+ue*.52,10)),D(b,6,3,(se,ue)=>de($+.014+.151*se,.315+ue*.374,13)),D(T,6,3,(se,ue)=>de($+.019+.14*se,.32+ue*.31,16)),O(x,4,10,se=>de($+.036+.109*se,.4+.03*se,18))}O(x,6.5,52,F=>de(.011+.925*F,.128+.16*(1-F)**9,15)),O(b,3.5,44,F=>de(.14+.79*F,.87,12)),O(R,4.5,14,F=>de(.776+F*.098,.59-.16*F,11));for(let F=0;F<6;F++)O(M,2.4,7,$=>de(.728+F*.023,.32+.37*$,9));let N=(F,$,se)=>Ce(me*(.584+.21*F-.048*$+.04*(1-F)**5*$**4),226+F*22+$*(166+53*F),se);D(y,15,10,(F,$)=>N(F,$,8));for(let F=0;F<=1;F++)O(M,4,12,$=>N(F,$,12));for(let F=1;F<5;F++)O(M,6,18,$=>N(.025+$*.953,F/5,14));O(b,6,20,F=>N(.03+.89*F,.07,15)),O(m,2.2,25,F=>Ce(me*(1-.21*F),547+F*95,2)),O(m,2.2,14,F=>[-436-162*F,547-F*23,me*(1.8+oe(436+162*F,547-F*23))])}}}let fe=(G,k,j)=>Ce((G*2-1)*(.537-.098*k),212+k*149+15*(2*G-1)**4,j);D(g,42,10,(G,k)=>fe(G,k,5)),D(y,36,2,(G,k)=>fe(G,1,f(-2,10,k)));for(let G=1;G<7;G++)O(M,4.4,42,k=>fe(k,G/7,9));for(let G=1;G<21;G++)O(y,3.5,8,k=>fe(G/21,k,7));O(b,6,48,G=>fe(G,.01,13));let Z=(G,k,j)=>Ce((2*G-1)*(.397-.02*k),581+114*k+26*a(2*G-1)**2+39*(1-k)*a(2*G-1)**6,j);D(y,36,8,(G,k)=>Z(G,k,5));for(let G of[0,1])D(y,38,1,(k,j)=>Z(k,G,f(-2,5,j)));for(let G=1;G<4;G++)O(M,4,38,k=>Z(k,.205*G,7));O(b,5,52,G=>Z(G,.845,9)),C(g,new s.BoxGeometry(4440,50,1210).translate(-2370,181,0)),V(e);let ce=(G,k,j=64)=>{D(G,j,k.length-1,(xe,he)=>{let[me,de]=k[Math.round(he*(k.length-1))];return[me*i(u*xe),me*n(u*xe),de]})};ce(I,[[226,-86],[237,-107],[269,-116],[296,-114],[315,-104],[328,-93],[333,-78],[333,-57],[326,-55],[326,-49],[333,-46],[333,-21],[326,-19],[326,-12],[333,-10],[333,13],[326,15],[326,21],[333,23],[333,49],[325,50],[325,57],[333,59],[333,76],[330,87],[321,99],[308,109],[288,115],[262,116],[246,112],[232,108],[226,96]],80),ce(g,[[18,-79],[212,-79],[222,-79],[222,99]]),ce(M,[[218,-62],[218,106],[234,108],[234,97]]),ce(b,[[219,105],[219,111],[221,115],[233,115],[237,111],[237,103]]),ce(I,[[248,111],[250,116],[252,114],[254,113]]),ce(I,[[291,114],[294,116],[296,113]]);for(let G=0;G<64;G++)D(g,4,1,(k,j)=>{let xe=(G+k*.42+j*.14)*u/64,he=[332.7,331,322,309,299][Math.round(k*4)],me=[65,87,99,109,113][Math.round(k*4)];return[he*i(xe),he*n(xe),me]});let _e=(G,k,j,xe,he=32)=>C(G,new s.CylinderGeometry(k,k,xe,he).rotateX(r/2).translate(0,0,j));_e(M,178,26,18),ce(M,[[124,35],[127,38],[165,38],[171,35]]),_e(g,105,47,28),_e(M,63,83,46),_e(b,32,107,8),_e(y,26,112,6);for(let G=0;G<5;G++){let k=G*u/5;for(let he of[-1,1]){let me=new s.Shape;[[44,-6],[110,6],[221,49],[221,86],[105,31],[48,28]].forEach(([N,F],$)=>me[$?"lineTo":"moveTo"](N,F*he)),C(M,new s.ExtrudeGeometry(me,{depth:28,bevelThickness:3,bevelSize:4,bevelSegments:1}).translate(0,0,77).rotateZ(k)),D(b,9,1,(N,F)=>{let $=f(49,226,N),se=k+he*(.12+.22*N+(F-.5)*f(.345,.118,N));return[$*i(se),$*n(se),111+4*n(r*N)]})}let j=46*i(k+r/5),xe=46*n(k+r/5);C(g,new s.CylinderGeometry(13,13,5,12).rotateX(r/2).translate(j,xe,107)),C(b,new s.CylinderGeometry(8,9,6,6).rotateX(r/2).translate(j,xe,110))}V(t),e.userData.wheels=[];for(let G of ae)for(let k of[1,-1]){let j=t.clone();j.name=(G===912?"Front":"Rear")+(k>0?" right":" left"),j.position.set(-G,Q,786*k),j.scale.z=k,e.userData.wheels.push(j),e.add(j)}return e}function yp(s,e,t){let n=new s.Scene,i=(J,E)=>{let z=document.createElement("canvas");return z.width=J,z.height=E,z.getContext("2d")},r=J=>{let E=new s.CanvasTexture(J.canvas);return E.colorSpace=s.SRGBColorSpace,E},a=34500,o=1715,l=i(2098,1350),c=l.createLinearGradient(0,0,0,1350);c.addColorStop(0,"#98bfdc"),c.addColorStop(.6,"#d8e4e8"),c.addColorStop(1,"#bacad1"),l.fillStyle=c,l.fillRect(0,0,2098,1350),l.filter="blur(3px) saturate(70%) brightness(76%)",l.drawImage(t,-8,598,2114,755),l.filter="none";let h=l.createLinearGradient(0,595,0,1300);h.addColorStop(0,"#ccdde4"),h.addColorStop(.19,"rgba(172,195,209,.20)"),h.addColorStop(1,"rgba(90,116,129,.22)"),l.fillStyle=h,l.fillRect(0,590,2098,760);let u=l.createLinearGradient(0,0,0,595);u.addColorStop(0,"#98bfdc"),u.addColorStop(1,"#ccdde4"),l.fillStyle=u,l.fillRect(0,0,2098,596),n.background=new s.Color(10010588),n.fog=new s.Fog(12110807,29e3,80500);let f=r(l);f.wrapS=s.MirroredRepeatWrapping,f.repeat.x=3;let d=new s.MeshBasicMaterial({map:f,toneMapped:!1,fog:!1}),p=a*2/3/2098,v=new s.PlaneGeometry(a*2,1350*p);for(let J=0;J<4;J++){let E=new s.Mesh(v,d),z=J*Math.PI/2;E.position.set(-a*Math.sin(z),575*p,o-a*Math.cos(z)),E.scale.x=J%2?-1:1,E.rotation.y=z,n.add(E)}let m=i(2048,1024),g=m.createLinearGradient(0,0,0,1024);for(let[J,E]of[[0,"#80acdb"],[.36,"#e0f0fa"],[.5,"#ffffff"],[.51,"#666467"],[.74,"#4a5157"],[1,"#272e35"]])g.addColorStop(J,E);m.fillStyle=g,m.fillRect(0,0,2048,1024);for(let J=-1;J<4;J++)m.drawImage(t,256+J*512,374,512,182);let y=m.createLinearGradient(0,374,0,432);y.addColorStop(0,"#e0f0fa"),y.addColorStop(1,"rgba(224,240,250,0)"),m.fillStyle=y,m.fillRect(0,374,2048,58),n.environment=r(m),n.environment.mapping=s.EquirectangularReflectionMapping,n.environmentIntensity=1.28;let b=new s.DirectionalLight(16772565,2.22);b.position.set(-.53,1,.58);let M=new s.DirectionalLight(16774371,1.02);M.position.set(.46,.45,-1),n.add(b,M,new s.HemisphereLight(14019071,11839120,1.23));let I=new Uint8Array(512*512*4),T=192717;for(let J=0;J<I.length;J++)T=Math.imul(T,1664525)+1013904223>>>0,I[J]=T>>>24;let x=new s.DataTexture(I,512,512,s.RGBAFormat);x.wrapS=x.wrapT=s.RepeatWrapping,x.generateMipmaps=!0,x.magFilter=s.LinearFilter,x.minFilter=s.LinearMipmapLinearFilter,x.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),x.needsUpdate=!0;let S={grain:{value:x},street:{value:f},roadID:{value:1},shadeMap:{value:null},fleet:{value:Array.from({length:3},()=>new s.Vector4)},axes:{value:Array.from({length:3},()=>new s.Vector4)},base:{value:new s.Vector3},back:{value:new s.Vector3},kneeOther:{value:new s.Vector3},shoulder:{value:new s.Vector3},head:{value:new s.Vector3},knee:{value:new s.Vector3},foot:{value:new s.Vector3},other:{value:new s.Vector3}},R=J=>J===2?[-1,-7e3,3600]:J===4?[1,2800,4300]:[0,0,0];function w(J){let[E,z,ee]=R(J),le=[],be=[],we=(ye,nt,Oe,Ue)=>be.push(ye,nt,Oe,Oe,Ue,ye);le.push(-a,0,o-a,-a,0,o+a,a,0,o+a,a,0,o-a),we(0,1,2,3);for(let ye of[-1,1]){let nt=o+3435*ye;for(let Oe of ye===E?[-1,1]:[1]){let Ue=ye===E?z+Oe*ee:-a,et=ye===E?750:0,ft=Ue+et*Oe,Pt=[ft,Oe*a];J!==4&&J!==5&&Pt.push(...[-3500,-2350,2350,3500].filter(bt=>Oe*(bt-ft)>0)),Pt.sort((bt,Kt)=>Oe*(Kt-bt));let Rt=J===4&&ye===E?[750,1150,3350,4450,a-3435]:[et,a-3435],kt=J===4?1100:1550,fi=(bt,Kt)=>131*Math.min(1,Math.max(0,bt,Kt/kt)),Xt=(bt,Kt,gn)=>(le.push(bt,Kt,nt+gn*ye),le.length/3-1),cn;for(let[bt,Kt]of[[0,0],[3,113],[20,131],[215,131],[kt,131]]){let gn=Pt.slice().reverse().map(Ot=>Xt(Ot,J===4||J===5?Kt:Kt*fi((Math.abs(Ot)-2350)/(ye===E&&Oe>0&&Ot<0?300:1150),bt)/131,bt));if(et){let Ot=et-Math.min(bt,et);for(let Tn=1;Tn<9;Tn++){let $i=Math.PI*Tn/16;gn.push(Xt(ft-Oe*Ot*Math.sin($i),Kt,et-Ot*Math.cos($i)))}for(let Tn of Rt)gn.push(Xt(Ue+bt*Oe,J===4?Kt*fi(Math.max((1150-Tn)/400,(Tn-3350)/1100),bt)/131:Kt,Tn))}if(cn)for(let Ot=1;Ot<gn.length;Ot++)we(cn[Ot-1],cn[Ot],gn[Ot],gn[Ot-1]);cn=gn}let An=Xt(Oe*a,131,a-3435);for(let bt=1;bt<cn.length;bt++)be.push(An,cn[bt-1],cn[bt]);et||be.push(An,cn.at(-1),Xt(-a,131,a-3435))}}let Xe=new s.BufferGeometry;return Xe.setAttribute("position",new s.Float32BufferAttribute(le,3)),Xe.setIndex(be),Xe}let C=[0,1,2,1,4,5,1].map((J,E)=>E===J&&E?w(J):null),V=new s.Mesh(C[1],new s.ShaderMaterial({side:s.DoubleSide,uniforms:S,toneMapped:!1,vertexShader:`
      varying vec2 roadXZ;
      varying float roadY;
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        roadXZ=w.xz;
        roadY=w.y;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      varying vec2 roadXZ;
      varying float roadY;
      uniform sampler2D grain,street;
      uniform float roadID;
      uniform sampler2D shadeMap;
      uniform vec4 fleet[3];
      uniform vec4 axes[3];
      uniform vec3 base,shoulder,head,knee,foot,other,back,kneeOther;
      float carShadow(vec2 p,vec4 car,vec4 axles){
        if(car.z<1.) return 0.;
        vec2 a=axles.xy;
        vec2 v=p-car.xy;
        vec2 d=vec2(dot(v,a),dot(v,vec2(-a.y,a.x)))+vec2(.5*car.z,0.);
        vec2 r=car.zw*.5-vec2(440.,409.);
        float occl=.58*(1.-smoothstep(96.,621.,length(max(abs(d)-r,0.))));
        vec2 of=vec2(dot(vec2(220.,-203.),a),dot(vec2(203.,220.),a));
        occl+=.215*(1.-smoothstep(166.,975.,length(max(abs(d-of)-r,0.))));
        vec2 offsets=abs(vec2(dot(v,a))+axles.zw);
        vec2 wheel=vec2(min(offsets.x,offsets.y),abs(d.y)-(car.w>2100.?1010.:786.));
        return max(occl,.91*(1.-smoothstep(89.,266.,length(wheel*vec2(.88,1.)))));
      }
      // An extended source casts a wider, lighter penumbra with height.
      float shade(vec3 a,vec3 b,float radius){
        vec2 v=b.xz-a.xz;
        float t=clamp(dot(roadXZ-a.xz,v)/max(1.,dot(v,v)),0.,1.);
        vec3 c=mix(a,b,t);
        float gap=max(0.,c.y-roadY-radius);
        vec2 d=roadXZ-c.xz-vec2(.21,-.19)*gap;
        float r=radius*1.23+gap*.44;
        return exp(-dot(d,d)/(r*r))/(1.+gap*.0039);
      }
      void main(){
        vec2 p=roadXZ;
        vec3 stone=texture2D(grain,p/2211.).rgb-.5;
        vec3 chip=texture2D(grain,p/7139.).rgb-.5;
        vec3 wear=texture2D(grain,p/33741.).rgb-.5;
        vec3 fleck=texture2D(grain,p/142305.).rgb-.5;
        vec3 crown=texture2D(grain,p/452137.).rgb-.5;
        float mottling=dot(stone,vec3(.161,.074,.052))+chip.r*.077+wear.r*.032+fleck.r*.037;
        vec3 asphalt=vec3(.287,.31,.335)+mottling+chip.b*vec3(.034,.015,-.003);
        // Paint bars follow the direction of travel. Break the edges and
        // expose the same aggregate that runs through the surrounding road.
        float along=abs(p.x),across=abs(p.y-1715.);
        bool farTurn=roadID==2., nearTurn=roadID==4.;
        bool crossMain=!nearTurn&&roadID!=5.;
        float side=farTurn?-1.:1.;
        float outlet=(p.y-1715.)*side-3435.;
        float bx=abs(p.x-(farTurn?-7000.:2800.));
        float bw=farTurn?3600.:4300.;
        float radius=750.;
        vec2 corner=vec2(bx-bw,outlet);
        vec2 j=radius-corner;
        float sidewalk=across-3435.;
        bool atJunction=(farTurn||nearTurn)&&outlet>-3435.;
        if(atJunction) sidewalk=radius-length(max(j,0.))-min(max(j.x,j.y),0.);
        float divider=max(abs(mod(along-2770.,4900.)-1125.)-1125.,across-70.);
        float edge=abs(sidewalk+224.)-62.;
        float noLines=crossMain?2770.-along:-50000.;
        if(farTurn||nearTurn)divider=max(divider,bw+420.-bx);
        if(atJunction&&outlet>0.){
           divider=max(abs(mod(outlet-(nearTurn?4600.:1550.),4900.)-1125.)-1125.,bx-70.);
           divider=max(divider,nearTurn?4090.-outlet:1370.-outlet);
           noLines=nearTurn?1350.-abs(outlet-2250.):-50000.;
        }
        float lines=max(noLines,min(divider,edge));
        float zebra=crossMain?max(along-2260.,abs(mod(across,845.)-422.5)-207.):50000.;
        if(nearTurn)zebra=max(max(abs(outlet-2250.)-1060.,bx-4200.),abs(mod(bx,850.)-425.)-210.);
        float sdf=min(zebra,lines)+stone.b*5.+chip.g*12.+wear.b*7.;
        float aa=clamp(length(fwidth(p))*.62,1.,60.);
        float bar=1.-smoothstep(-aa,aa,sdf);
        float bare=smoothstep(.25,.43,stone.r*.54+chip.g*.43+wear.g*.31+fleck.b*.23);
        vec3 paint=vec3(.706,.702,.669)+mottling*.9+wear.g*.055;
        vec3 rgb=mix(asphalt,paint,bar*(.84-.77*bare));
        // Offset concrete paving blocks, 600 x 300 mm, and a granite curb.
        float raised=crossMain?smoothstep(2350.,3500.,along):1.;
        if(atJunction&&outlet>750.)raised=nearTurn?smoothstep(1100.,2200.,abs(outlet-2250.)):1.;
        float curb=1.-smoothstep(220.-aa,220.+aa,sidewalk);
        vec2 size=vec2(mix(600.,970.,curb),mix(300.,220.,curb));
        float row=floor((sidewalk-220.)/300.);
        float longitudinal=atJunction&&outlet>radius&&bx-bw<outlet?p.y:p.x;
        vec2 cell=vec2(longitudinal+300.*mod(row,2.)*(1.-curb),sidewalk-220.)/size;
        vec2 dist=(.5-abs(fract(cell)-.5))*size;
        float seam=min(dist.x,dist.y);
        float grainTile=fract(sin(dot(floor(cell),vec2(73.42,14.37)))*1743.3)-.5;
        vec3 stoneTile=mix(vec3(.646,.638,.61),vec3(.72,.711,.683),curb);
        stoneTile+=grainTile*.077+mottling*.57+wear.b*.045;
        stoneTile*=1.-.365*(1.-smoothstep(-aa,aa+6.,seam))*min(1.,10./aa);
        stoneTile*=1.-.37*raised*(1.-smoothstep(2.,16.,sidewalk));
        rgb*=1.-(.08+.35*raised)*smoothstep(-186.,0.,sidewalk);
        rgb=mix(rgb,stoneTile,smoothstep(-aa,aa,sidewalk));
        float gap=crown.g*.64+fleck.g*.4+wear.b*.23+chip.b*.047;
        float glints=smoothstep(.174,.334,gap);
        rgb*=.94+crown.r*.18+glints*vec3(.49,.422,.308)*(1.-.56*smoothstep(0.,1350.,sidewalk));
        rgb+=vec3(.023,.026,.033)*smoothstep(2200.,9600.,abs(p.y));
        vec2 offset=p-vec2(0.,1715.);
        float border=max(abs(offset.x),abs(offset.y));
        float u=abs(offset.x)>abs(offset.y)?-sign(offset.x)*offset.y:-sign(offset.y)*offset.x;
        vec2 uvPlate=vec2(1.5+u/23000.,.074+.00885*smoothstep(0.,16.,sidewalk));
        vec3 farColor=pow(texture2D(street,uvPlate).rgb,vec3(1./2.2));
        rgb*=1.-.27*smoothstep(650.,8100.,sidewalk);
        rgb*=1.-texture2D(shadeMap,vec2(.5)+offset/69000.).a*.78;
        rgb=mix(rgb,farColor,smoothstep(30100.,34500.,border));
        float occl=0.;
        for(int i=0;i<3;i++) occl=max(occl,carShadow(p,fleet[i],axes[i]));
        // Contact footprints stay attached to the animated rig, including
        // the shoulder-to-road interval in the close-up.
        float skin=max(shade(base,shoulder,194.),shade(head,head,151.));
        skin=max(skin,max(shade(base,back,184.),shade(back,shoulder,158.)));
        skin=max(skin,max(shade(base,knee,126.),shade(knee,foot,97.)));
        skin=max(skin,max(shade(base,kneeOther,126.),shade(kneeOther,other,97.)));
        skin=max(skin,max(shade(foot,foot,120.),shade(other,other,120.)));
        rgb*=(1.-occl)*(1.-.71*skin);
        gl_FragColor=vec4(pow(max(rgb,vec3(.001)),vec3(2.2)),1.);
        #include <colorspace_fragment>
      }`}));V.name="Two-lane crossing",n.add(V);let D=(...J)=>new s.Vector3(...J),O=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296,X=new s.MeshStandardMaterial({vertexColors:!0,roughness:.7,metalness:.12}),ae=new s.MeshBasicMaterial({vertexColors:!0,toneMapped:!1}),Q=new s.MeshStandardMaterial({color:9031390,metalness:.34,roughness:.19,depthWrite:!1,transparent:!0,opacity:.27,side:s.DoubleSide}),pe=i(256,256);for(let J=0;J<420;J++){let E=O()*Math.PI*2,z=Math.sqrt(O())*110;pe.fillStyle=["#b4be79","#dfea93","#7c9053","#94ab59","#526139"][J%5],pe.beginPath(),pe.ellipse(128+Math.cos(E)*z,128+Math.sin(E)*z,6+O()*10,4+O()*4,E+O(),0,Math.PI*2),pe.fill()}let oe=r(pe),ge=new s.MeshLambertMaterial({map:oe,vertexColors:!0,alphaTest:.45,side:s.DoubleSide});for(let J of[X,ge])J.onBeforeCompile=E=>{E.vertexShader=`attribute vec2 treeOrigin;
`+E.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      if(dot(treeOrigin,treeOrigin)>1.){
        vec2 towardsEye=vec2(viewMatrix[0][2],viewMatrix[2][2]);
        vec2 delta=treeOrigin-vec2(0.,1715.);
        if(dot(delta,towardsEye)>1750. && dot(cameraPosition.xz-treeOrigin,towardsEye)>-3900.)
          gl_Position=vec4(2.,2.,2.,1.);
      }`)};let Pe=0,Ce=0,fe=new s.BoxGeometry,Z=new s.PlaneGeometry,ce=new Map,_e=D(0,1,0),G=new s.Color,k=new s.Matrix4,j=new s.Quaternion,xe=D(),he=D(),me=D(),de,N;function F(J,E,z,ee,le,be,we,Xe,ye,nt){let Oe=de.get(E)??{p:[],n:[],c:[],uv:[],i:[],trees:[]};de.set(E,Oe);let{position:Ue,normal:et,uv:ft}=J.attributes,Pt=Oe.p.length/3;k.compose(xe.set(ee,le,be),nt||j.identity(),me.set(we,Xe,ye)),G.set(z);for(let Rt=0;Rt<Ue.count;Rt++)xe.fromBufferAttribute(Ue,Rt).applyMatrix4(k),he.fromBufferAttribute(et,Rt).divide(me),nt&&he.applyQuaternion(nt),he.normalize(),Oe.p.push(xe.x,xe.y,xe.z),Oe.n.push(he.x,he.y,he.z),Oe.c.push(G.r,G.g,G.b),Oe.uv.push(ft.getX(Rt),ft.getY(Rt)),Oe.trees.push(Pe,Ce);for(let Rt of J.index.array)Oe.i.push(Rt+Pt)}function $(J,E,z,ee,le,be,we,Xe=X){F(fe,Xe,J,E,z,ee,le,be,we)}function se(J,E,z,ee,le=ee,be=X){let we=z.clone().sub(E),Xe=z.clone().lerp(E,.5),ye=ee/le;ce.has(ye)||ce.set(ye,new s.CylinderGeometry(ye,1,1,ee<65?10:20)),F(ce.get(ye),be,J,Xe.x,Xe.y,Xe.z,le,we.length(),le,j.setFromUnitVectors(_e,we.normalize()))}function ue(J,E,z,ee,le,be,we=be,Xe=X){se(J,D(E,ee,z),D(E,le,z),be,we,Xe)}function ze(J,E,z,ee,le=.55,be=0){N.save(),N.translate(J,E),N.rotate(be),N.scale(z,ee);let we=N.createRadialGradient(0,0,.12,0,0,1);we.addColorStop(0,"rgba(0,0,0,"+le+")"),we.addColorStop(1,"rgba(0,0,0,0)"),N.fillStyle=we,N.fillRect(-1,-1,2,2),N.restore()}let Ne=3359306,tt=7833738,lt=1582118,ht=5726571;function Y(J,E){let z=E>0?-1:1;ue(Ne,J,E,131,365,192,228),ue(ht,J,E,365,1200,105,152),ue(tt,J,E,1190,1230,119),ue(Ne,J,E,1230,6530,51,104),se(Ne,D(J,6410,E),D(J,6930,E+570*z),55),se(Ne,D(J,6930,E+570*z),D(J,7020,E+1660*z),54),$(Ne,J,7010,E+1810*z,416,127,810),$(14937060,J,6942,E+1810*z,365,21,720,ae),ze(J,E,550,550,.8),ze(J+1130,E-960,2090,207,.38,-.71)}function Et(J,E,z){Pe=J,Ce=E;let ee=[6639934,6181187,4800308,7693134],le=(we,Xe,ye)=>D(J+z*we,131+Xe*z,E+z*ye);$(Ne,J,137,E,1420,16,1420);for(let we=-6;we<=6;we++)$(5327941,J+we*104,154,E,76,20,1380);let be=le(87,2550,108);se(ee[1],le(0,0,0),le(-80,640,58),225*z,330*z),se(ee[2],le(-80,585,58),be,164*z,225*z);for(let we=0;we<9;we++){let Xe=2*Math.PI*we/9+.6*O(),ye=740+O()*1720,nt=Math.cos(Xe),Oe=Math.sin(Xe),Ue=le(nt*ye*.42,2890+O()*650,Oe*ye*.42),et=le(nt*ye,4020+O()*1470,Oe*ye);se(ee[we%4],be,Ue,84*z,113*z),se(ee[we%4],Ue,et,25*z,91*z);for(let ft=0;ft<16;ft++){let Pt=O()*6.283,Rt=1320*O(),kt=et.x+Math.cos(Pt)*Rt*z,fi=et.z+Math.sin(Pt)*Rt*z,Xt=(O()-.35)*1250,cn=et.y+z*Xt;ft<3&&se(ee[0],Ue,D(kt,cn,fi),13,55);let An=Xt<0?7108431:Xt<460?9807460:12506506,bt=(1e3+O()*890)*z,Kt=j.setFromEuler(new s.Euler((O()-.5)*Math.PI,Pt,O()*4,"YXZ"));F(Z,ge,An,kt,cn,fi,bt,bt,1,Kt),ft%3===0&&ze(kt+1610*z,fi-1450*z,bt*.81,bt*.71,.115)}}ze(J,E,1360,1360,.6),ze(J+540*z,E-460*z,1420*z,420*z,.46,-.71),Pe=Ce=0}function ut(J,E){ue(6448486,J,E,131,174,233,243),ue(9343634,J,E,174,238,212,230),ue(9343634,J,E,238,656,184,197),ue(3751489,J,E,656,721,178),ue(15906375,J,E,665,710,181),ue(9343634,J,E,721,808,185),ue(11777716,J,E,808,827,163,185),ze(J,E,426,434,.88),ze(J+170,E-130,526,309,.51,-.72)}function qe(J,E){let z=E<0?1:-1;for(let ee of[-1,1]){let le=J+740*ee;for(let be of[-180,180])$(Ne,le,346,E+be,67,430,61);$(Ne,le,531,E,82,60,494),$(Ne,le,750,E-241*z,57,517,52),ze(le,E,287,590,.65)}for(let ee=0;ee<6;ee++)$(ee%2?10186312:9525820,J,580,E-205+ee*82,1930,57,73);for(let ee=0;ee<3;ee++)$(10118726,J,791+ee*114,E-189*z,1930,99,48);ze(J+110,E-93,1430,570,.65)}function Ie(J,E,z=2e3){$(ht,J,209,E,z-158,151,631),$(8486771,J,477,E,z,479,784),$(9538940,J,698,E,z+18,63,796),$(4472624,J,734,E,z-105,11,718);for(let ee=0;ee<z/34;ee++){let le=O()*Math.PI,be=J+(O()-.5)*(z-190),we=770+O()*247,Xe=O()*497-248,ye=j.setFromEuler(new s.Euler((O()-.5)*2.8,le,O()*3,"YXZ")),nt=we>925?10727789:6913346;F(Z,ge,nt,be,we,E+Xe,680,524,1,ye)}ze(J,E,z*.8,840,.69),ze(J+240,E-240,z*.89,885,.39)}function _t(J,E,z,ee,le,be,we=!0){let Xe=new s.MeshBasicMaterial({map:r(be),toneMapped:!1});F(Z,Xe,16777215,J,E,z,ee,le,1,we?null:j.setFromAxisAngle(_e,Math.PI))}function je(){ue(Ne,1700,5530,0,362,138,188),ue(tt,1700,5530,350,3130,66,88),$(Ne,1700,2630,5403,445,873,248);let z=i(256,512);z.fillStyle="#111c21",z.fillRect(0,0,256,512);for(let ee=0;ee<2;ee++)z.fillStyle=ee?"#0a3028":"#321f23",z.beginPath(),z.arc(128,128+256*ee,114,0,2*Math.PI),z.fill(),$(lt,1700,2828-ee*414+205,5190,428,22,210);z.fillStyle=z.strokeStyle="#40ff9b",z.shadowBlur=12,z.shadowColor="#43fdb5",z.lineCap="round",z.lineJoin="round",z.lineWidth=19,z.beginPath(),z.arc(139,315,18,0,2*Math.PI),z.fill();for(let ee of[[[86,391],[111,357],[135,349],[161,379],[181,389]],[[133,350],[120,405],[82,455]],[[120,404],[149,422],[158,460]]]){z.beginPath();for(let[le,be]of ee)z.lineTo(le,be);z.stroke()}_t(1700,2630,5276,410,820,z,!1),ze(1700,5530,490,480,.8),ze(2110,5163,815,177,.46,-.71)}function Ke(){for(let le of[-1,1]){let be=-7750+le*1830;$(Ne,be,1400,7260,120,2538,137),$(tt,be,230,7260,202,198,190),$(Ne,be,2590,6670,97,97,1890),$(9884878,be,1410,6710,17,2050,1020,Q),$(Ne,be,390,6710,50,70,1020),ze(be,7260,404,390,.75)}$(Ne,-7750,2700,6670,4540,136,2030),$(1477255,-7750,2783,6670,4580,46,2080),$(10144702,-7750,1430,7265,3560,2100,20,Q),$(Ne,-7750,380,7265,3560,63,62);for(let le of[-1540,260])$(Ne,-7750+le,363,6880,83,465,424);for(let le=0;le<5;le++)$(10053447,-8380,618,6686+le*95,2340,66,83),le<3&&$(9855296,-8380,799+le*99,7161,2340,79,57);$(Ne,-6590,1510,7216,1040,1770,60);let z=i(384,640);z.fillStyle="#e5e3d8",z.fillRect(0,0,384,640),z.fillStyle="#107371",z.fillRect(0,0,384,141),z.fillStyle="white",z.font="bold 95px Arial",z.fillText("26",24,105),z.font="bold 40px Microsoft YaHei",z.fillText("\u516C\u4EA4\u7AD9",199,93);for(let le=0;le<3;le++){z.fillStyle=["#118580","#3866a7","#de9836"][le],z.fillRect(30,197+le*138,324,6);for(let be=0;be<7;be++)z.beginPath(),z.arc(42+be*49,200+le*138,10,0,7),z.fill(),z.fillRect(36+be*49,219+le*138,13,36+be%3*12)}_t(-6590,1510,7183,991,1680,z,!1);let ee=i(640,124);ee.fillStyle="#126c71",ee.fillRect(0,0,640,124),ee.fillStyle="#fff",ee.font="bold 85px Arial",ee.fillText("26",44,91),ee.font="bold 57px Microsoft YaHei",ee.fillText("\u516C\u4EA4\u8F66\u7AD9",185,83),ee.font="bold 42px Arial",ee.fillText("BUS",487,80),$(Ne,-7750,2420,5757,2090,426,70);for(let le of[-1,1])_t(-7750,2420,5757+le*37,2020,389,ee,le>0);ze(-7750,7150,3130,1180,.61),ze(-7130,6160,3420,1590,.47)}function P(J){de=new Map,J();let E=new s.Group;for(let[z,ee]of de){let le=new s.BufferGeometry;(z===X||z===ge)&&le.setAttribute("treeOrigin",new s.Float32BufferAttribute(ee.trees,2));for(let[be,we]of[["position",ee.p],["normal",ee.n],["color",ee.c],["uv",ee.uv]])le.setAttribute(be,new s.Float32BufferAttribute(we,be==="uv"?2:3));le.setIndex(ee.i),E.add(new s.Mesh(le,z))}return de=null,n.add(E),E}let A=i(2048,2048),te=i(2048,2048),Te=new s.CanvasTexture(A.canvas);Te.flipY=!1,S.shadeMap.value=Te;function Se(J){N=J;let E=2048/(2*a);N.setTransform(E,0,0,E,1024,1024-E*o)}Se(te),P(()=>{for(let[J,E,z]of[[-21500,-6400,1.25],[-13700,-5050,1.04],[5400,-6440,.92],[13900,-4790,.86],[23e3,-5170,1.13],[-19400,8890,1.15],[16500,8190,.95],[24400,8650,1.21]])Et(J,E,z);Et(-1450,-13e3,1.14),Et(8200,-15800,1.25),Et(10150,16900,1.12),Et(-12730,17700,1.25),qe(1640,-9100),Ie(-1520,-9180,2720),Ie(5350,-9020,3220),qe(-15200,-8700),qe(-3900,12950),Ie(-7500,12840,3460),qe(10500,12050),Ie(13900,12250),Y(-15150,-2450),Y(9450,-2520),Y(19140,6050),Y(-22200,5980);for(let J of[-16200,-13400,-11800,7060,8300,10700,11900])ut(J,-2260);for(let J of[-15650,-14350,-13050,11600,12900,14200])ut(J,5730)});let Le={},Fe={};function ve(J,E){let z=i(768,768);N=z;let ee=768/18400;z.setTransform(ee,0,0,ee,11500*ee,9200*ee),Le[J]=P(E),Le[J].visible=!1,Fe[J]=z.canvas}ve(2,je),ve(3,Ke),ve(5,()=>{for(let J of[7400,8450,9500,10550])ut(J,-2300)}),Se(A);let Me;function De(J,E,z=[]){J=+J,J!==Me&&(Le[Me]&&(Le[Me].visible=!1),Le[J]&&(Le[J].visible=!0),Me=J,S.roadID.value=J,V.geometry=C[J]||C[1],A.save(),A.resetTransform(),A.clearRect(0,0,2048,2048),A.drawImage(te.canvas,0,0),A.restore(),Fe[J]&&A.drawImage(Fe[J],-11500,-9200,18400,18400),Te.needsUpdate=!0);for(let ee=0;ee<3;ee++){let le=z[ee];if(!le){S.fleet.value[ee].set(0,0,0,0);continue}let be=le.yaw||0;S.fleet.value[ee].set(le.x,le.z??0,le.length||4740,le.width||1830),S.axes.value[ee].set(Math.cos(be),-Math.sin(be),le.frontAxle??912,le.rearAxle??3740)}if(!E){for(let ee of["base","back","kneeOther","shoulder","head","knee","foot","other"])S[ee].value.set(99999,0,99999);return}if(S.base.value.set(E.hx,E.hy,E.baseZ),E.world?S.back.value.copy(E.world([10,1360,-86])):S.back.value.copy(E.shoulder),S.shoulder.value.copy(E.shoulder),S.head.value.copy(E.head),S.knee.value.copy(E.knee),S.foot.value.copy(E.ankle),E.ankleOther)S.other.value.copy(E.ankleOther);else{let ee=E.hx+Math.sin((E.low||0)*Math.PI/180)*895;S.other.value.set(ee+(ee-E.ankle.x)*.65,E.ankle.y,E.baseZ*2-E.ankle.z)}E.kneeOther?S.kneeOther.value.copy(E.kneeOther):S.kneeOther.value.copy(E.knee).addScaledVector(S.other.value,.53).addScaledVector(E.ankle,-.53)}return De(1,null),{scene:n,update:De}}var{PI:Yt,cos:mc,sin:gc,min:pc,max:Mp,abs:u1}=Math;function Sp(s,e){let t=new s.Group;t.name=e?"City bus \u2022 26":"Rigid delivery truck";let n=new s.MeshPhysicalMaterial({name:"Enamel",vertexColors:!0,roughness:.32,metalness:.16,clearcoat:.6,clearcoatRoughness:.19}),i=new s.MeshStandardMaterial({name:"Trim",vertexColors:!0,roughness:.74}),r=new s.MeshStandardMaterial({name:"Alloy",vertexColors:!0,roughness:.32,metalness:.63}),a=new s.MeshPhysicalMaterial({name:"Solar glass",vertexColors:!0,roughness:.135,metalness:.28,clearcoat:.75,clearcoatRoughness:.11}),o=new s.MeshStandardMaterial({name:"Running light",vertexColors:!0,roughness:.2,emissive:12773119,emissiveIntensity:1.05}),l=new s.MeshStandardMaterial({name:"Right turn",vertexColors:!0,roughness:.26,emissive:16739328,emissiveIntensity:0}),c=new Map,h=(fe,Z)=>[fe,new s.Color(Z)],u=h(n,15199210),f=h(n,e?34698:15964716),d=h(n,7132595),p=h(r,9608613),v=h(r,14870765),m=h(i,1053721),g=h(i,3620421),y=h(i,2105636),b=h(a,2241857),M=h(n,988959),I=h(n,12195108),T=h(n,15895323),x=h(l,15430925),S=h(o,16777215);function R([fe,Z],ce){c.has(fe)||c.set(fe,{p:[],n:[],rgb:[],index:[]});let{p:_e,n:G,rgb:k,index:j}=c.get(fe),xe=_e.length/3,{position:he,normal:me}=ce.attributes;for(let de=0;de<he.count;de++){let N=he.getX(de),F=he.getY(de),$=he.getZ(de);_e.push(N,F,$),G.push(me.getX(de),me.getY(de),me.getZ(de));let se=fe===a?Mp(.54,pc(1.78,.6+(F-1250)/1030)):1;k.push(Z.r*se,Z.g*se,Z.b*se)}if(ce.index)for(let de of ce.index.array)j.push(xe+de);else for(let de=0;de<he.count;de++)j.push(xe+de);ce.dispose()}function w(fe){for(let[Z,ce]of c){let _e=new s.BufferGeometry;for(let[k,j]of[["position",ce.p],["normal",ce.n],["color",ce.rgb]])_e.setAttribute(k,new s.Float32BufferAttribute(j,3));_e.setIndex(ce.index);let G=new s.Mesh(_e,Z);G.name=Z.name,fe.add(G)}c.clear()}function C(fe,Z,ce,_e,G,k,j,xe=0,he=0,me=0){let de=xe>55?7:xe>0?3:1,N=new s.BoxGeometry(G,k,j,de,de,de);if(xe>0){xe=pc(xe,.49*pc(G,k,j));let{position:F,normal:$}=N.attributes,se=new s.Vector3(G/2-xe,k/2-xe,j/2-xe),ue=new s.Vector3,ze=new s.Vector3;for(let Ne=0;Ne<F.count;Ne++){ue.fromBufferAttribute(F,Ne),ze.set(Math.sign(ue.x)*se.x,Math.sign(ue.y)*se.y,Math.sign(ue.z)*se.z),ue.multiply(new s.Vector3(2/G,2/k,2/j));let tt=1/de+1e-5;for(let lt of["x","y","z"])ue[lt]=Math.sign(ue[lt])*Mp(0,u1(ue[lt])-tt);ue.normalize(),$.setXYZ(Ne,ue.x,ue.y,ue.z),ze.addScaledVector(ue,xe),F.setXYZ(Ne,ze.x,ze.y,ze.z)}}he&&N.rotateZ(he),me&&N.rotateY(me),R(fe,N.translate(-Z,ce,_e))}function V(fe,Z,ce,_e,G=8){let k=new s.Vector3(-ce[0],ce[1],ce[2]),j=new s.Vector3(-_e[0],_e[1],_e[2]),xe=new s.CylinderGeometry(Z,Z,k.distanceTo(j),G);xe.applyQuaternion(new s.Quaternion().setFromUnitVectors(new s.Vector3(0,1,0),j.clone().sub(k).normalize())),R(fe,xe.translate(...k.lerp(j,.5).toArray()))}function D(fe,Z,ce,_e,G,k,j,xe=1,he=!1,me=8){let de=new s.Shape,N=G/2,F=k/2;j=pc(j,N,F),de.moveTo(-N+j,-F),de.lineTo(N-j,-F),de.quadraticCurveTo(N,-F,N,-F+j),de.lineTo(N,F-j),de.quadraticCurveTo(N,F,N-j,F),de.lineTo(-N+j,F),de.quadraticCurveTo(-N,F,-N,F-j),de.lineTo(-N,-F+j),de.quadraticCurveTo(-N,-F,-N+j,-F);let $=new s.ExtrudeGeometry(de,{depth:me,curveSegments:4,bevelEnabled:!1});he?$.rotateY(xe*Yt/2):xe<0&&$.rotateY(Yt),R(fe,$.translate(-Z,ce,_e))}function O(fe,Z,ce,_e,G,k,j=0,xe=!1){if(typeof document>"u")return;let he=document.createElement("canvas");he.width=1024,he.height=Math.round(1024*G/_e);let me=he.getContext("2d");if(me.fillStyle=xe?"#0b1112":"#f6c750",me.fillRect(0,0,he.width,he.height),me.font="bold "+Math.round(he.height*.8)+'px "Microsoft YaHei",sans-serif',me.fillStyle=xe?"#ffb442":"#17232c",me.textAlign="center",me.textBaseline="middle",me.fillText(k,he.width/2,he.height*.53,he.width*.95),xe){me.fillStyle="rgba(0,0,0,.28)";for(let F=0;F<he.width;F+=6)me.fillRect(F,0,1,he.height);for(let F=0;F<he.height;F+=6)me.fillRect(0,F,he.width,1)}let de=new s.CanvasTexture(he);de.colorSpace=s.SRGBColorSpace,de.anisotropy=4;let N=new s.Mesh(new s.PlaneGeometry(_e,G),new s.MeshBasicMaterial({map:de,toneMapped:!1}));N.name=k,N.rotation.y=j,N.position.set(-fe,Z,ce),t.add(N)}let X=e?485:505,ae=e?[2420,8050]:[1300,6250];t.userData={wheels:[],wheelRadius:X,axles:ae.map(fe=>-fe),rightIndicator:l};function Q(){let fe=new s.Group,Z=(_e,G,k=48)=>R(_e,new s.LatheGeometry(G.map(j=>new s.Vector2(...j)),k).rotateX(Yt/2)),ce=(_e,G,k,j,xe=0,he=0,me=32)=>R(_e,new s.CylinderGeometry(G,G,j,me).rotateX(Yt/2).translate(xe,he,k));Z(y,[[283,-121],[349,-148],[X-72,-152],[X-31,-138],[X-6,-113],[X,-92],[X,-62],[X-9,-58],[X-9,-50],[X,-46],[X,-8],[X-9,-5],[X-9,5],[X,8],[X,46],[X-9,50],[X-9,58],[X,62],[X,92],[X-6,113],[X-30,137],[X-74,152],[358,151],[348,154],[337,151],[292,135],[283,121]]),ce(g,286,-22,175),Z(v,[[283,-118],[290,119],[298,139],[293,148],[280,148],[270,133],[248,87],[228,92],[180,125],[142,138],[82,140],[80,95]]),ce(p,90,136,39),ce(v,72,156,14);for(let _e=0;_e<10;_e++){let G=_e*Yt/5,k=mc(G),j=gc(G);ce(m,31,105,8,k*221,j*221,12),ce(g,22,141,10,k*121,j*121,12),ce(v,15,155,24,k*121,j*121,6)}w(fe);for(let _e of ae)for(let G of[1,-1]){let k=fe.clone();k.name=(_e===ae[0]?"Front":"Rear")+(G>0?" right":" left"),k.position.set(-_e,X,1010*G),k.scale.z=G,_e===ae[1]&&(ce(y,X-4,-320,274,0,0,48),ce(g,282,-456,24),w(k)),t.add(k),t.userData.wheels.push(k)}}Q();for(let fe of ae){V(m,99,[fe,X,-990],[fe,X,990]);for(let Z of[1,-1])C(m,fe+X+86,409,Z*939,35,480,470)}function pe(fe,Z,ce,_e,G,k,j,xe,he){let me=new s.Shape;me.moveTo(-Z,k),me.lineTo(-Z,G);for(let N of j){me.lineTo(-N+he,G),me.lineTo(-N+he,X),me.absarc(-N,X,he,0,Yt,!1),me.lineTo(-N-he,G);let F=Array.from({length:25},($,se)=>new s.Vector3(-N+(he+7)*mc(se*Yt/24),X+(he+7)*gc(se*Yt/24),fe*_e));F.unshift(new s.Vector3(-N+he+7,G,fe*_e)),F.push(new s.Vector3(-N-he-7,G,fe*_e)),R(M,new s.TubeGeometry(new s.CatmullRomCurve3(F),36,13,6))}me.lineTo(-ce,G),me.lineTo(-ce,k),me.closePath();let de=new s.ExtrudeGeometry(me,{depth:460,bevelEnabled:!1,curveSegments:18});R(xe,de.translate(0,0,fe*_e-(fe===1?460:0)))}function oe(fe,Z,ce,_e){let G=_e*fe;V(m,30,[Z+132,ce+324,fe*(_e-284)],[Z,ce+374,G]),V(m,26,[Z,ce+374,G],[Z-30,ce-120,G]),C(M,Z-19,ce,G,155,599,240,72,0,.16*fe);for(let k of[ce+73,ce-189])D(p,Z+57,k,G,190,k>ce?349:133,37,-1,!0)}function ge(fe,Z){for(let ce of[-930,36])V(m,14,[fe,Z,ce],[fe-5,Z+58,ce+837]),V(g,11,[fe-13,Z-83,ce+19],[fe-13,Z+27,ce+427])}function Pe(fe,Z,ce,_e){let G=fe>0?x:T;D(M,Z,ce,fe*_e,481,200,55,1,!0,22),D(v,Z-21,ce,fe*_e,429,151,39,1,!0),D(b,Z-28,ce,fe*_e,411,127,30,1,!0);for(let k of[-96,33])V(v,48,[Z-34,ce-3,fe*(_e+k)],[Z-41,ce-3,fe*(_e+k)],20),V(S,33,[Z-41,ce-3,fe*(_e+k)],[Z-44,ce-3,fe*(_e+k)],20);C(S,Z-40,ce+56,fe*(_e-35),10,13,310),D(G,Z-37,ce,fe*(_e+147),74,106,14,1,!0)}function Ce(){w(t);let fe=e?1235/1245.5:1230/1234.5;for(let Z of t.children)Z.isMesh&&(Z.position.z*=fe,Z.scale.z*=fe);return t}return{root:t,box:C,link:V,panel:D,finish:Ce,sign:O,skirt:pe,mirrors:oe,wipers:ge,lights:Pe,batch:R,white:u,main:f,green:d,steel:p,chrome:v,black:m,grey:g,tyre:y,glass:b,dark:M,red:I,amber:T,signal:x,led:S}}function bp(s){let{box:e,link:t,panel:n,finish:i,sign:r,skirt:a,mirrors:o,wipers:l,lights:c,white:h,main:u,green:f,steel:d,chrome:p,black:v,grey:m,glass:g,dark:y,red:b,amber:M,signal:I,led:T}=Sp(s,!0);e(v,5290,724,0,10210,720,1030,90);for(let[x,S]of[[502,1820],[3020,7445],[8655,10190]])e(v,(x+S)/2,700,0,S-x,746,1922,14);e(h,5300,1977,0,10450,1822,2440,143),e(y,5300,1920,0,10484,1520,2450,140),e(u,460,733,0,850,904,2444,125),e(u,10172,733,0,800,904,2444,125),e(u,5300,1150,0,10460,182,2448,58),e(h,5300,2753,0,10381,194,2450,91),e(y,5300,277,0,10415,60,1590,20);for(let x of[-1,1]){let S=x*1222;a(x,253,10380,1222,281,1150,[2420,8050],u,553);let R=x===1?[1025,5820]:[],w=x===1?[[1750,3050],[3080,4750],[4790,5105],[6535,7980],[8010,9350],[9380,10275]]:[[260,1610],[1640,3060],[3090,4670],[4700,6250],[6280,7950],[7980,9400],[9430,10275]];for(let[C,V]of w){let D=(C+V)/2,O=V-C;n(g,D,1938,S+x*3,O-21,1305,48,x,!1,7),O>700&&(e(y,D,2258,x*1233,O-15,30,4),e(y,D+93,2408,x*1233,26,337,4),e(d,D-98,2245,x*1234,O-340,5,2))}e(h,5300,1183,x*1224,10099,114,9),e(f,5300,1082,x*1224,10099,39,9);for(let[C,V]of[[259,1805],[3009,7452],[8646,10322]])e(y,(C+V)/2,310,x*1223,V-C,59,8),e(d,(C+V)/2,356,x*1223,V-C,9,8);for(let C of[1648,3116,4144,5050,6590,7305,8785,9342])e(m,C,700,x*1223,7,677,6),e(d,C+112,965,x*1224,94,13,9);n(y,9830,718,x*1223,823,474,38,x);for(let C=0;C<10;C++)e(m,9830,518+C*44,x*1233,765,17,4);for(let C of R){n(v,C,1462,x*1229,1345,2324,44,x,!1,6);for(let V of[-1,1]){let D=C+V*325;n(g,D,1551,x*1235,527,2015,52,x,!1,5),e(m,D,1514,x*1241,538,66,4),e(M,D+217*V,1593,x*1242,19,578,5),e(d,D,456,x*1241,567,8,4)}e(m,C,1437,x*1238,16,2212,7),e(d,C,302,x*1234,1340,46,18),e(M,C,330,x*1241,1300,15,9)}for(let C of[1765,3100,4715,7175,8830,10262])e(M,C,502,x*1226,96,43,12,5);for(let C of[302,5100,10284])e(M,C,2728,x*1224,99,32,11,5);e(d,5300,2677,x*1222,10077,15,15),o(x,140,2128,1428),c(x,45,780,820),n(v,10569,869,x*1001,211,603,55,-1,!0,19);for(let C of[657,797,937,1077])n(C===937?x>0?I:M:b,10588,C,x*1001,155,112,32,-1,!0);e(b,10536,2491,x*1029,33,249,83,14)}n(g,59,1811,0,2207,1327,98,1,!0,19),n(v,59,2592,0,1941,296,56,1,!0,25),r(30,2598,0,1765,222,"26   \u6C5F\u6EE8\u516C\u56ED",Yt/2,!0),r(3930,2440,1240,1286,250,"26   \u6C5F\u6EE8\u516C\u56ED",0,!0),l(32,1284),e(u,97,454,0,156,298,2276,73),n(v,22,482,0,1213,184,42,1,!0,13);for(let x=0;x<4;x++)e(m,5,429+34*x,0,10,14,1133);n(h,43,1027,0,2154,160,61,1,!0,18),n(p,31,909,0,1212,25,11,1,!0,12),n(v,37,697,0,477,155,15,1,!0,20),r(13,697,0,438,132,"A\xB702619",Yt/2),n(g,10540,1948,0,1950,1148,98,-1,!0,16),r(10564,2322,0,494,235,"26",-Yt/2,!0),n(v,10572,852,0,1537,477,57,-1,!0);for(let x=0;x<10;x++)e(m,10582,660+x*43,0,10,14,1434);e(u,10527,428,0,140,276,2276,67),r(10600,457,0,430,135,"A\xB702619",-Yt/2),e(y,10571,321,0,58,45,1153,13),e(b,10502,2741,0,41,63,714,19),e(m,5400,2893,0,3930,52,1664,24),e(h,5400,2984,0,4032,184,1750,90);for(let x of[1940,8860])e(d,x,2889,0,894,58,941,26),e(h,x,2921,0,806,57,854,27);for(let x of[4300,5410]){t(d,452,[x,3074,0],[x,3080,0],40),t(v,420,[x,3080,0],[x,3085,0],40);for(let S=0;S<9;S++){let R=S*Yt*2/9;e(m,x-235*mc(R),3088,-235*gc(R),320,9,112,0,0,R-.25)}t(d,98,[x,3082,0],[x,3095,0],20);for(let S=-7;S<=7;S++)e(d,x,3096,S*55,2*Math.sqrt(425**2-(S*55)**2),8,9)}e(v,6600,3076,0,966,5,1230);for(let x=0;x<15;x++)e(d,6150+x*64,3082,0,34,10,1215);return i()}function wp(s){let{box:e,link:t,panel:n,finish:i,sign:r,skirt:a,mirrors:o,wipers:l,lights:c,batch:h,white:u,main:f,steel:d,chrome:p,black:v,grey:m,glass:g,dark:y,red:b,amber:M,signal:I,led:T}=Sp(s,!1);for(let R of[-1,1]){e(m,4210,839,R*416,7990,294,126),e(v,4210,960,R*416,7990,56,165);for(let V of[2420,4030,5430,7060,7935])e(m,V,776,R*792,65,467,72);for(let V of[447,714])e(d,3920,V,R*1104,3330,99,62,17),e(d,7540,V,R*1104,1144,99,62,17),e(p,3920,V+28,R*1135,3304,7,4);for(let V of[2320,3990,5510,7020,7960])e(m,V,695,R*1070,70,586,53),e(m,V,899,R*924,64,55,318);e(d,3549,734,R*781,1577,596,492,92);for(let V of[3e3,4070])e(y,V,734,R*782,69,613,500,23);e(m,5030,728,R*792,867,480,521,32);for(let V of[4701,5359])e(p,V,794,R*1060,60,81,27);let w=Array.from({length:25},(V,D)=>{let O=D*Yt/24;return new s.Vector3(-6250+555*mc(O),505+555*gc(O),R*1035)}),C=new s.CylinderGeometry(555,555,375,34,1,!0,0,Yt);C.rotateY(-Yt/2),C.rotateX(-Yt/2),h(m,C.translate(-6250,505,R*1008)),h(m,new s.TubeGeometry(new s.CatmullRomCurve3(w),24,17,6).translate(0,0,R*159))}for(let R of[2420,4030,5430,7060,7935])e(m,R,915,0,125,139,1663);e(u,5220,2259,0,6058,2362,2390,26),e(d,5220,1099,0,6090,126,2456,27),e(p,5220,3418,0,6087,64,2454,26);for(let R of[-1,1]){for(let w of[2223,8198])e(p,w,2243,R*1200,100,2300,60,17);for(let w=0;w<42;w++){let C=2340+w*139;e(u,C,2275,R*1195,52,2214,22,10)}for(let w=0;w<10;w++)e(d,5220,3426,R*(88+106*w),5916,44,17,7);for(let w=0;w<19;w++){let C=2364+304*w;e(w%2?u:b,C,1107,R*1228,290,52,4)}for(let w of[2240,4256,5560,7100,8100])e(v,w,1038,R*1208,156,68,40,9),e(M,w,1040,R*1229,113,39,11,5);for(let w of[2240,8160])e(M,w,3408,R*1226,99,42,8);e(m,8259,2255,R*581,31,2241,1140),e(u,8272,2255,R*582,20,2214,1110);for(let w of[218,806]){t(d,22,[8307,1191,R*w],[8307,3330,R*w],12);for(let C of[1225,1787,2501,3298])e(p,8307,C,R*w,61,78,123,9);e(d,8335,1633,R*(w+95),30,46,241,10),e(v,8317,1633,R*(w+170),46,75,65)}for(let w of[1415,2080,2713,3160])e(d,8298,w,R*1085,51,87,266,9);e(b,8291,3221,R*33,14,234,42);for(let w=0;w<8;w++)e(w%2?b:u,8310,1100,R*(w*145+71),10,61,142);e(v,8176,808,R*873,147,226,587,33);for(let[w,C]of[[684,b],[862,b],[1040,R>0?I:M]])n(C,8249,812,R*w,159,142,23,-1,!0);e(m,8063,535,R*749,115,601,84)}e(d,8173,386,0,157,193,2328,26);for(let R=-5;R<=5;R++)e(R%2===0?b:u,8253,391,R*196,9,113,191);r(8241,792,0,445,140,"B\xB771835",-Yt/2),e(v,8194,786,0,88,177,516),e(f,1031,1773,0,1880,1350,2268,142),e(f,392,828,0,666,787,2260,97),e(y,1235,1004,0,1534,215,1232,53),e(f,1116,2411,0,1766,202,2227,99);let x=new s.Shape;x.moveTo(-384,2503),x.bezierCurveTo(-870,2717,-1142,3238,-1940,3298),x.lineTo(-1940,2503),x.closePath();let S=new s.ExtrudeGeometry(x,{depth:2e3,bevelEnabled:!0,bevelThickness:61,bevelSize:44,bevelSegments:4,curveSegments:14});h(f,S.translate(0,0,-1e3)),e(v,1176,2490,0,1380,27,2052,9),n(y,95,1935,0,2123,843,102,1,!0,31),n(g,65,1936,0,2040,756,86,1,!0,12),l(41,1624),e(y,121,2363,0,164,95,2122,41,.09),e(y,147,521,0,224,371,2296,82),e(f,137,735,0,204,176,2250,59),n(v,72,1110,0,1420,674,79,1,!0,32);for(let R=0;R<6;R++){let w=847+R*101,C=1136+R*42;n(m,41,w,0,C,52,20,1,!0,15),e(d,19,w+23,0,18,13,C-47)}n(v,38,520,0,1132,224,51,1,!0,29);for(let R=0;R<4;R++)e(m,4,457+R*42,0,8,11,1068);n(v,38,727,0,461,154,12,1,!0,29),r(5,727,0,445,140,"B\xB771835",Yt/2);for(let R of[-1,1]){a(R,324,1950,1131,473,1153,[1300],f,588),c(R,45,591,838),o(R,328,1858,1334),n(y,926,1935,R*1134,1317,820,106,R,!1,19),n(g,915,1934,R*1152,1208,741,89,R,!1,10),e(y,508,1935,R*1163,28,732,5);for(let w of[247,1671])e(m,w,1744,R*1134,8,1116,8);e(m,962,1195,R*1134,1426,8,6),n(v,1520,1430,R*1136,206,78,26,R),e(d,1520,1439,R*1148,156,19,21,9);for(let w=0;w<3;w++)e(y,1801,1853+w*97,R*1133,153,46,14,5);n(R>0?I:M,359,1289,R*1135,159,52,12,R),n(v,451,702,R*1131,425,477,39,R);for(let w of[534,748])e(d,466,w,R*1147,379,40,71,10);e(M,347,2427,R*921,113,55,162,24),e(v,1891,506,R*980,46,554,341)}return i()}var Ap=`
uniform float roundTip, blockHeel;
float lastSlope(float a,float b,float value){
 float u=clamp((value-a)/(b-a),0.,1.);
 return 6.*u*(1.-u)/(b-a);
}
void styleShoe(inout vec3 p,inout vec3 n,float id){
 // 507/514 upper, 508/515 binding, 510/517 outsole.
 // Never widen the foot itself, or drive the bones via the shoe shape.
 if(id<506.5||id>520.5)return;
 float part=id>513.5?id-7.:id;
 float mirrorLast=sign(position.z);
 float x=position.x;
 if(part<510.5){
  if(roundTip<=0.||x<=105.)return;
  // Shorten only the ornamental extension beyond the toes. Both skins
  // of the vamp and the outsole run through the very same smooth map.
  float u=x-105.;
  float width=1.+roundTip*.454*smoothstep(105.,178.,x);
  float centre=mirrorLast*(49.15-.036*u);
  float dx=1.-.00655*u*roundTip;
  float dz=(p.z-centre)*roundTip*.454*lastSlope(105.,178.,x)
          +mirrorLast*.036*(width-1.);
  float dome=roundTip*1.65*smoothstep(106.,151.,x);
  float arc=smoothstep(9.,34.,p.y);
  float dy=1.+dome*lastSlope(9.,34.,p.y);
  float slope=roundTip*1.65*lastSlope(106.,151.,x)*arc;
  p.x-=.003275*u*u*roundTip;
  p.y+=dome*arc;
  p.z=centre+(p.z-centre)*width;
  // Inverse transpose of the last warp preserves the soft specular line.
  n.y/=dy;
  n.z/=width;
  n.x=(n.x-dz*n.z-slope*n.y)/dx;
  n=normalize(n);
  return;
 }
 // The seat trim is left on the shoe. At zero lift the column folds
 // into the outsole; keep the bottom flat instead of turning it inside out.
 if(abs(part-512.)<.5)return;
 float y=position.y;
 float t=clamp(y/67.,0.,1.);
 float sole=(1.-smoothstep(2.,43.,lift))*(1.-smoothstep(52.,78.,y));
 p.y=mix(p.y,y*(.027+.01355*lift),sole);
 float blend=blockHeel*smoothstep(0.,10.,lift)*(1.-smoothstep(56.,69.,y));
 if(blend<=0.)return;
 bool tap=part>512.5;
 // Reconstruct the elliptical sections of the original shaft. Cast the
 // same rays onto radiused square sections, tapering back into the seat.
 float cx=tap?-30.:-30.-4.15*smoothstep(0.,.90,t)+1.31*smoothstep(.65,1.,t);
 vec2 section=vec2(x-cx,abs(position.z)-42.1);
 vec2 uv=section/vec2(4.48,4.-.32*smoothstep(.23,.88,t));
 float radius=length(uv);
 vec2 dir=uv/max(radius,.00001);
 vec2 d2=dir*dir;
 vec2 contour=dir*inversesqrt(sqrt(max(.00001,dot(d2,d2))));
 vec2 rad=vec2(13.66,15.7)-vec2(1.0,1.56)*sin(t*3.141593);
 float cap=tap?radius:1.;
 vec2 centre=vec2(-31.-2.65*t,42.10+.28*t*t);
 vec2 widened=centre+rad*contour*cap;
 p.xz=mix(p.xz,widened*vec2(1.,mirrorLast),blend);
 vec2 grad=d2*dir/rad;
 vec2 outward=grad/max(length(grad),.000001);
 float rise=67./max(lift+1.,38.);
 float ny=rise*dot(outward,(vec2(2.65,-.56*t)+
     vec2(1.,1.56)*3.141593*cos(t*3.141593)*contour)/67.);
 vec3 faceN=normalize(vec3(outward.x,ny,mirrorLast*outward.y)+vec3(0.,.00001,0.));
 if(dot(faceN,n)<0.)n=-n;
 n=normalize(mix(n,faceN,blend*(tap?1.-smoothstep(.55,.94,abs(n.y)):1.)));
}`;var Ts=Math.PI,Ep=2*Ts,Pi=Math.sin,As=Math.cos,xc=Math.hypot,Na=(s,e=0,t=1)=>Math.min(t,Math.max(e,s));function Qt(s,e,t){let n=Na((t-s)/(e-s));return n*n*(3-2*n)}function f1(s,e){for(let t=1;t<e.length;t++){let[n,i]=e[t],[r,a]=e[t-1];if(s<=n)return a+(i-a)*Na((s-r)/(n-r))}return e.at(-1)[1]}function d1(s,e){return(e>72?-16*(e-72)/28:19*(72-e)/72)+f1(-s*180/Ts,[[0,100],[2,105.55],[5,107.6],[9,121],[12,132],[15,139.25],[18,144.53],[22,149.67],[25,152.5],[29,155.4]])}function Ci(s,e,t,n,i,r){let a=n>=0?r?-42:-36:r?114:d1(n,i);return[s+a*(1-As(n)),e-a*Pi(n),t,n]}function of(s,e,t,n){let[i,r,a,o]=s,l=As(o),c=Pi(o);if(n&&o<0&&e>96){let h=Na((e-96)/36),u=e<132?18*h*h:e-114,f=1-h*h*(3-2*h);return[i+e+(l-1)*(e-u)-c*t*f,r+t+c*(e-u)+(l-1)*t*f,a]}return[i+l*e-c*t,r+c*e+l*t,a]}function Tp(s,e,t,n){let i=e==="small",r=e==="stiff",a=i?278:r?496:420,o=r?.551:.6,l=Na((s-o)/(1-o)),c=a*((r?.532:.56)-2*s+2*l*l*(3-2*l)),h=i?.124:r?.023:.087,u=i?.385:r?.147:.29,f=h*(1-Qt(0,.091,s)+Qt(.815,.98,s))-u*Qt(r?.394:.436,r?.593:.645,s)*(1-Qt(.662,.88,s)),d=(i?35:r?12:50)*Pi(Ts*l)**2*(1+.28*Pi(Ep*l)),p=n*((i?12:r?15:3)+(r?39:5)*Pi(Ts*l)**2);return Ci(c,d,p,f,t,i)}var ar=[8,925],es=[4,497],Ii=[-22,74],Da=xc(ar[0]-es[0],ar[1]-es[1]),af=xc(es[0]-Ii[0],es[1]-Ii[1]),p1=Math.atan2(es[0]-ar[0],ar[1]-es[1]),m1=Math.atan2(Ii[0]-es[0],es[1]-Ii[1]);function lf(){let s={};for(let e of["rigRoot","rigAxis","rigUpper","rigRight","rigLeft","rigKneeR","rigKneeL","rigHipR","rigHipL"])s[e]={value:new Float32Array(4)};return s}function cf(s,e,t,n=0,i=1,r=-1){let a=t-Math.floor(t),o=a*Ep,l=i<0?-1:1,c=e==="walk"||e==="small"||e==="stiff",h=e==="stiff",u=e==="small",f=e==="still",d=u||e==="raise"||e==="shift"||e==="balance",p=0,v=0,m=0,g=0,y=0,b=0,M=0,I=0,T=0,x=0,S=[[0,0,0,0],[0,0,0,0]],R=Qt(0,.43,a)*(1-Qt(.57,1,a));if(c){S=[Tp(a,e,n,1),Tp((a+.5)%1,e,n,-1)];let C=u?.68:h?.23:1;m=(u?32:h?61:28)*Pi(o-.17),g=.105*C*As(o+.19),y=(h?-.04:.033)*Pi(o-.5),b=-.21*C*As(o-.18),T=-.075*C*As(o-.13),x=h?.018:C*.073,M=h?.109:.033,I=h?-.043:.028;let V=As(2*(o-(h?.16:.36)));v=-(h?20:u?7:13.7)-(h?18:u?4:10.5)*V}else if(e==="raise"){let C=-.486*R;S=[Ci(0,0,13,C,0,!0),Ci(0,0,-13,C,0,!0)];let V=of(S[0],Ii[0],Ii[1],!0);p=74*R,v=V[1]-Ii[1]-1.2*R,I=.011*R}else if(e==="balance"){let C=Qt(0,.15,a)*(1-Qt(.85,1,a)),V=Qt(0,.103,a)*(1-Qt(.897,1,a));m=-l*58*V,p=17*V,v=-6*V,S=[1,-1].map(D=>D===l?Ci(-88*C,85*C,D*(7+17*C),-.2*C,0,!0):Ci(0,0,D*7,0,0,!0)),M=.205*V,x=.097*V}else if(e==="shift"&&(p=-61+168*R,m=l*(-38+76*R),v=-23+3*As(o*2),S=[1,-1].map(C=>C===l?Ci(140,0,C*17,0,0,!0):Ci(-140,0,C*17,-.192*R,0,!0)),b=-l*.079,x=.078,M=.04,I=.025,r>=0)){let C=Na(r),V=Qt(.04,.27,C),D=Qt(.38,.62,C),O=Qt(.73,.96,C);p=-61+72*Qt(.18,.42,C)-72*Qt(.58,.82,C),v=-20+10*Math.sin(C*Ts)**2,m=-38+90*Qt(.23,.39,C)-96*Qt(.61,.77,C)+82*Qt(.91,1,C),S=[Ci(140*(1-V-O),33*Pi((V+O)*Ts)**2,17,0,0,!0),Ci(-140+280*D,40*Pi(D*Ts)**2,-17,0,0,!0)],b=.079*(2*D-1)}let w=[1,-1].map((C,V)=>{let D=S[V],O=of(D,Ii[0],Ii[1]+n,d),X=ar[0]+p+82*g*C,ae=ar[1]+n+82*y*C,Q=m-D[2],pe=Math.sqrt(Math.max(0,(Da+af-.52)**2-(X-O[0])**2-Q**2));return{s:C,f:D,A:O,hx:X,hy:ae,limit:O[1]+pe-ae,dz:Q}});if(!f)for(let{limit:C}of w)v=(v+C-Math.sqrt((v-C)**2+(c?12:.23)))*.5;for(let{s:C,f:V,A:D,hx:O,hy:X,dz:ae}of w){let Q=X+v,pe=D[0]-O,oe=Q-D[1],ge=xc(pe,oe),Pe=xc(ge,ae),Ce=(Pe*Pe+Da*Da-af*af)/(2*Pe),fe=Math.sqrt(Math.max(0,Da*Da-Ce*Ce)),Z=O+pe*Ce/Pe+oe*fe/ge,ce=Q-oe*Ce/Pe+pe*fe/ge,_e=Math.atan2(Z-O,Q-ce)-p1,G=Math.atan2(D[0]-Z,ce-D[1])-m1;s[C>0?"rigRight":"rigLeft"].value.set(V),s[C>0?"rigKneeR":"rigKneeL"].value.set([Z,ce,_e,G]),s[C>0?"rigHipR":"rigHipL"].value.set([O,Q,C*81+m,C*63+m-ae*Ce/Pe])}s.rigRoot.value.set([p,v,m,f?0:1]),s.rigAxis.value.set([g,y,T,I]),s.rigUpper.value.set([b,x,M,d?1:0])}function or(s,e){let t=e<0?-1:1,n=s[t>0?"rigRight":"rigLeft"].value,i=s.rigUpper.value[3];return[-30,100].map((r,a)=>{let o=of(n,r,0,i);return o[2]+=t*(i&&a?57:43),o})}function Ua(s,e,t){let n=s[e<0?"rigKneeL":"rigKneeR"].value,i=s[e<0?"rigHipL":"rigHipR"].value;return t==="knee"?[n[0],n[1],i[3]]:[i[0],i[1],i[2]]}var vc=`
uniform vec4 rigRoot,rigAxis,rigUpper,rigRight,rigLeft,rigKneeR,rigKneeL,rigHipR,rigHipL;
mat2 gaitRotation(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void moveBody(inout vec3 p,inout vec3 n,float matTag){
 if(rigRoot.w<.5)return;
 float s=p.z<0.?-1.:1.;
 vec4 f=s>0.?rigRight:rigLeft,k=s>0.?rigKneeR:rigKneeL,h=s>0.?rigHipR:rigHipL;
 float yy=p.y-lift,az=abs(p.z);
 bool bodySkin=abs(matTag-2.)<.25;
 bool arm=(bodySkin&&az>171.&&yy<1040.)||abs(matTag-3.)<.25||abs(matTag-5.)<.25;
 if(matTag<0.||(bodySkin&&!arm&&yy<947.)){
   vec3 leg=p;
   // Independent hinge rotations blend around the moving kneecap.
   float bend=smoothstep(436.,562.,yy);
   float phi=mix(k.w,k.z,bend);
   mat2 rot=gaitRotation(phi);
   leg.xy=k.xy+rot*vec2(p.x-4.,yy-497.);
   leg.z+=mix(f.z,rigRoot.z,clamp((yy-74.)/851.,0.,1.));
   vec3 ln=n;ln.xy=rot*ln.xy;
   if(yy<158.){
     mat2 R=gaitRotation(f.w);
     vec3 shoe=vec3(f.xy+R*p.xy,p.z+f.z);
     vec3 sn=n;sn.xy=R*sn.xy;
     if(rigUpper.w>.5&&f.w<0.&&p.x>96.){
       float v=clamp((p.x-96.)/36.,0.,1.);
       float d=p.x<132.?18.*v*v:p.x-114.;
       float a=smoothstep(96.,132.,p.x);
       shoe.xy+=vec2(d,a*p.y)-R*vec2(d,a*p.y);
       sn=normalize(mix(sn,n,a));
     }
     float a=smoothstep(59.,153.,yy);
     leg=mix(shoe,leg,a);ln=normalize(mix(sn,ln,a));
   }
   if(yy<784.){p=leg;n=ln;return;}
   float a=1.-smoothstep(759.,904.,yy);
   // Keep the crotch and the concealed upper thighs continuous at their shared seam.
   a*=mix(1.,smoothstep(.5,32.,az),smoothstep(790.,834.,yy));
   p+=rigRoot.xyz;
   p.xy+=p.z*rigAxis.xy;
   p=mix(p,leg,a);
   // Keep the covered upper thigh inside the lining at the point of maximum fabric tension.
   float fit=smoothstep(767.,832.,yy)*(1.-smoothstep(873.,927.,yy));
   p.x-=.074*fit*(p.x-rigRoot.x-8.);
   n=normalize(mix(n,ln,a));
   return;
 }
 float trunkY=yy,axial=mix(rigAxis.x,rigAxis.z,smoothstep(966.,1370.,yy));
 float pelvis=rigAxis.y*(1.-smoothstep(950.,1260.,yy));
 if(matTag>6.5&&matTag<8.5){
   // Pleats are a continuous shell. Feed the leading thigh into the front panels,
   // releasing the trailing panel instead of stretching the whole skirt along with it.
   float fwd=smoothstep(-85.,103.,p.x);
   float r=rigKneeR.z,l=rigKneeL.z;
   float nearLeg=mix(l,r,smoothstep(-105.,105.,p.z));
   float advance=mix(min(l,r),max(l,r),fwd);
   float phi=.675*mix(nearLeg,advance,.43)*(1.-smoothstep(715.,973.,yy));
   p.x+=sin(phi)*(955.-yy);
   p.y+=.32*(p.x-15.)*sin(phi);
   n.xy=gaitRotation(phi*.80)*n.xy;
 }
 if(arm){
   axial=rigAxis.z;pelvis=0.;
   float w=1.-smoothstep(1284.,1418.,yy);
   float elbow=rigUpper.y*(1.-smoothstep(1000.,1146.,yy))*(1.+s*rigUpper.x*2.4);
   float shoulder=s*rigUpper.x*w;
   p.xy=vec2(-25.,lift+1086.)+gaitRotation(elbow)*vec2(p.x+25.,yy-1086.);
   p.xy=vec2(-22.,lift+1376.)+gaitRotation(shoulder)*vec2(p.x+22.,p.y-(lift+1376.));
   p.z+=s*max(0.,1376.-yy)*rigUpper.z*w;
   n.xy=gaitRotation(shoulder+elbow)*n.xy;
   trunkY=1376.;
 }
 float top=smoothstep(1300.,1520.,trunkY);
 float pitch=rigAxis.w;
 mat2 yaw=gaitRotation(-axial*(1.-top*.9));
 n.xz=yaw*n.xz;
 p.xz=yaw*p.xz;
 p.y+=pelvis*p.z;
 p.x+=pitch*(min(trunkY,1380.)-975.)*smoothstep(930.,1080.,trunkY);
 p+=rigRoot.xyz;
 p.z-=rigRoot.z*top*.13;
}
`;var sr={};h1(sr,{ACESFilmicToneMapping:()=>Cu,AddEquation:()=>_s,AddOperation:()=>Cd,AdditiveAnimationBlendMode:()=>ku,AdditiveBlending:()=>Mu,AgXToneMapping:()=>Pu,AlphaFormat:()=>Bu,AlwaysCompare:()=>Hu,AlwaysDepth:()=>to,AlwaysStencilFunc:()=>Fd,AmbientLight:()=>rl,AnimationAction:()=>gl,AnimationClip:()=>gs,AnimationLoader:()=>Nh,AnimationMixer:()=>qh,AnimationObjectGroup:()=>Xh,AnimationUtils:()=>Dh,ArcCurve:()=>Ao,ArrayCamera:()=>fl,ArrowHelper:()=>pu,AttachedBindMode:()=>dh,Audio:()=>pl,AudioAnalyser:()=>Wh,AudioContext:()=>ma,AudioListener:()=>Gh,AudioLoader:()=>kh,AxesHelper:()=>mu,BackSide:()=>pn,BasicDepthPacking:()=>Nd,BasicShadowMap:()=>$m,BatchedMesh:()=>xo,BezierInterpolant:()=>Qo,Bone:()=>Hr,BooleanKeyframeTrack:()=>Mi,Box2:()=>xl,Box3:()=>Zt,Box3Helper:()=>fu,BoxGeometry:()=>ds,BoxHelper:()=>uu,BufferAttribute:()=>mt,BufferGeometry:()=>rt,BufferGeometryLoader:()=>ul,ByteType:()=>Nu,Cache:()=>ti,Camera:()=>$s,CameraHelper:()=>hu,CanvasTexture:()=>Ih,CapsuleGeometry:()=>Mo,CatmullRomCurve3:()=>To,CineonToneMapping:()=>Ru,CircleGeometry:()=>So,ClampToEdgeWrapping:()=>_n,Clock:()=>jh,Color:()=>Je,ColorKeyframeTrack:()=>ca,ColorManagement:()=>pt,Compatibility:()=>B0,CompressedArrayTexture:()=>Rh,CompressedCubeTexture:()=>Ch,CompressedTexture:()=>Ws,CompressedTextureLoader:()=>Uh,ConeGeometry:()=>Jr,ConstantAlphaFactor:()=>Td,ConstantColorFactor:()=>wd,Controls:()=>xu,CubeCamera:()=>Ks,CubeDepthTexture:()=>qr,CubeReflectionMapping:()=>Xn,CubeRefractionMapping:()=>bi,CubeTexture:()=>fs,CubeTextureLoader:()=>Fh,CubicBezierCurve:()=>$r,CubicBezierCurve3:()=>Eo,CubicInterpolant:()=>Ko,CullFaceBack:()=>yu,CullFaceFront:()=>ld,CullFaceFrontBack:()=>Jm,CullFaceNone:()=>od,Curve:()=>In,CurvePath:()=>Co,CustomBlending:()=>hd,CustomToneMapping:()=>Iu,CylinderGeometry:()=>Zr,Cylindrical:()=>eu,Data3DTexture:()=>Vs,DataArrayTexture:()=>ks,DataTexture:()=>yn,DataTextureLoader:()=>Oh,DataUtils:()=>vu,DecrementStencilOp:()=>m0,DecrementWrapStencilOp:()=>x0,DefaultLoadingManager:()=>Jd,DepthFormat:()=>ni,DepthStencilFormat:()=>li,DepthTexture:()=>yi,DetachedBindMode:()=>Id,DirectionalLight:()=>sl,DirectionalLightHelper:()=>cu,DiscreteInterpolant:()=>jo,DodecahedronGeometry:()=>bo,DoubleSide:()=>on,DstAlphaFactor:()=>_d,DstColorFactor:()=>Md,DynamicCopyUsage:()=>L0,DynamicDrawUsage:()=>T0,DynamicReadUsage:()=>C0,EdgesGeometry:()=>wo,EllipseCurve:()=>Xs,EqualCompare:()=>zd,EqualDepth:()=>io,EqualStencilFunc:()=>M0,EquirectangularReflectionMapping:()=>er,EquirectangularRefractionMapping:()=>tr,Euler:()=>Gn,EventDispatcher:()=>Cn,ExternalTexture:()=>Yr,ExtrudeGeometry:()=>Do,FileLoader:()=>Wn,Float16BufferAttribute:()=>bh,Float32BufferAttribute:()=>$e,FloatType:()=>rn,Fog:()=>ho,FogExp2:()=>co,FramebufferTexture:()=>Eh,FrontSide:()=>ai,Frustum:()=>_i,FrustumArray:()=>Wr,GLBufferAttribute:()=>$h,GLSL1:()=>N0,GLSL3:()=>Wu,GreaterCompare:()=>kd,GreaterDepth:()=>ro,GreaterEqualCompare:()=>Gu,GreaterEqualDepth:()=>so,GreaterEqualStencilFunc:()=>A0,GreaterStencilFunc:()=>b0,GridHelper:()=>ou,Group:()=>kn,HTMLTexture:()=>Ph,HalfFloatType:()=>qn,HemisphereLight:()=>tl,HemisphereLightHelper:()=>au,IcosahedronGeometry:()=>No,ImageBitmapLoader:()=>zh,ImageLoader:()=>xs,ImageUtils:()=>lo,IncrementStencilOp:()=>p0,IncrementWrapStencilOp:()=>g0,InstancedBufferAttribute:()=>Hi,InstancedBufferGeometry:()=>cl,InstancedInterleavedBuffer:()=>hl,InstancedMesh:()=>go,Int16BufferAttribute:()=>Mh,Int32BufferAttribute:()=>Sh,Int8BufferAttribute:()=>vh,IntType:()=>yl,InterleavedBuffer:()=>Vi,InterleavedBufferAttribute:()=>ii,Interpolant:()=>qi,InterpolateBezier:()=>ph,InterpolateDiscrete:()=>Dr,InterpolateLinear:()=>oo,InterpolateSmooth:()=>Ja,InterpolationSamplingMode:()=>O0,InterpolationSamplingType:()=>F0,InvertStencilOp:()=>v0,KeepStencilOp:()=>$a,KeyframeTrack:()=>Sn,LOD:()=>fo,LatheGeometry:()=>Uo,Layers:()=>Gs,LessCompare:()=>Bd,LessDepth:()=>no,LessEqualCompare:()=>Vu,LessEqualDepth:()=>ki,LessEqualStencilFunc:()=>S0,LessStencilFunc:()=>y0,Light:()=>ri,LightProbe:()=>ol,LightShadow:()=>Js,Line:()=>si,Line3:()=>nu,LineBasicMaterial:()=>tn,LineCurve:()=>Kr,LineCurve3:()=>Ro,LineDashedMaterial:()=>$o,LineLoop:()=>vo,LineSegments:()=>Un,LinearFilter:()=>Dt,LinearInterpolant:()=>la,LinearMipMapLinearFilter:()=>t0,LinearMipMapNearestFilter:()=>e0,LinearMipmapLinearFilter:()=>wi,LinearMipmapNearestFilter:()=>Du,LinearSRGBColorSpace:()=>Ur,LinearToneMapping:()=>Tu,LinearTransfer:()=>Fr,Loader:()=>an,LoaderUtils:()=>pa,LoadingManager:()=>ua,LoopOnce:()=>Pd,LoopPingPong:()=>Dd,LoopRepeat:()=>Ld,MOUSE:()=>Ym,Material:()=>Wt,MaterialBlending:()=>Km,MaterialLoader:()=>ll,MathUtils:()=>qu,Matrix2:()=>tu,Matrix3:()=>ot,Matrix4:()=>at,MaxEquation:()=>pd,Mesh:()=>Tt,MeshBasicMaterial:()=>Hn,MeshDepthMaterial:()=>aa,MeshDistanceMaterial:()=>oa,MeshLambertMaterial:()=>Zo,MeshMatcapMaterial:()=>Jo,MeshNormalMaterial:()=>Yo,MeshPhongMaterial:()=>Xo,MeshPhysicalMaterial:()=>Wo,MeshStandardMaterial:()=>ra,MeshToonMaterial:()=>qo,MinEquation:()=>dd,MirroredRepeatWrapping:()=>Lr,MixOperation:()=>Rd,MultiplyBlending:()=>bu,MultiplyOperation:()=>xa,NearestFilter:()=>Ct,NearestMipMapLinearFilter:()=>Qm,NearestMipMapNearestFilter:()=>jm,NearestMipmapLinearFilter:()=>_l,NearestMipmapNearestFilter:()=>va,NeutralToneMapping:()=>Lu,NeverCompare:()=>Od,NeverDepth:()=>eo,NeverStencilFunc:()=>_0,NoBlending:()=>vs,NoColorSpace:()=>Ti,NoNormalPacking:()=>c0,NoToneMapping:()=>oi,NormalAnimationBlendMode:()=>nc,NormalBlending:()=>Qs,NormalGAPacking:()=>u0,NormalRGPacking:()=>h0,NotEqualCompare:()=>Vd,NotEqualDepth:()=>ao,NotEqualStencilFunc:()=>w0,NumberKeyframeTrack:()=>Ys,Object3D:()=>At,ObjectLoader:()=>Bh,ObjectSpaceNormalMap:()=>Ud,OctahedronGeometry:()=>na,OneFactor:()=>gd,OneMinusConstantAlphaFactor:()=>Ed,OneMinusConstantColorFactor:()=>Ad,OneMinusDstAlphaFactor:()=>yd,OneMinusDstColorFactor:()=>Sd,OneMinusSrcAlphaFactor:()=>Au,OneMinusSrcColorFactor:()=>vd,OrthographicCamera:()=>Yi,PCFShadowMap:()=>ga,PCFSoftShadowMap:()=>cd,PMREMGenerator:()=>oc,Path:()=>ps,PerspectiveCamera:()=>zt,Plane:()=>zn,PlaneGeometry:()=>Xi,PlaneHelper:()=>du,PointLight:()=>il,PointLightHelper:()=>ru,Points:()=>_o,PointsMaterial:()=>Xr,PolarGridHelper:()=>lu,PolyhedronGeometry:()=>Wi,PositionalAudio:()=>Hh,PropertyBinding:()=>wt,PropertyMixer:()=>ml,QuadraticBezierCurve:()=>jr,QuadraticBezierCurve3:()=>Qr,Quaternion:()=>en,QuaternionKeyframeTrack:()=>Zs,QuaternionLinearInterpolant:()=>el,R11_EAC_Format:()=>Dl,RED_GREEN_RGTC2_Format:()=>Aa,RED_RGTC1_Format:()=>Ql,REVISION:()=>ad,RG11_EAC_Format:()=>wa,RGBADepthPacking:()=>a0,RGBAFormat:()=>Mn,RGBAIntegerFormat:()=>Al,RGBA_ASTC_10x10_Format:()=>Yl,RGBA_ASTC_10x5_Format:()=>Wl,RGBA_ASTC_10x6_Format:()=>Xl,RGBA_ASTC_10x8_Format:()=>ql,RGBA_ASTC_12x10_Format:()=>Zl,RGBA_ASTC_12x12_Format:()=>Jl,RGBA_ASTC_4x4_Format:()=>Fl,RGBA_ASTC_5x4_Format:()=>Ol,RGBA_ASTC_5x5_Format:()=>Bl,RGBA_ASTC_6x5_Format:()=>zl,RGBA_ASTC_6x6_Format:()=>kl,RGBA_ASTC_8x5_Format:()=>Vl,RGBA_ASTC_8x6_Format:()=>Gl,RGBA_ASTC_8x8_Format:()=>Hl,RGBA_BPTC_Format:()=>$l,RGBA_ETC2_EAC_Format:()=>Ll,RGBA_PVRTC_2BPPV1_Format:()=>Cl,RGBA_PVRTC_4BPPV1_Format:()=>Rl,RGBA_S3TC_DXT1_Format:()=>Ma,RGBA_S3TC_DXT3_Format:()=>Sa,RGBA_S3TC_DXT5_Format:()=>ba,RGBDepthPacking:()=>o0,RGBFormat:()=>zu,RGBIntegerFormat:()=>n0,RGB_BPTC_SIGNED_Format:()=>Kl,RGB_BPTC_UNSIGNED_Format:()=>jl,RGB_ETC1_Format:()=>Il,RGB_ETC2_Format:()=>Pl,RGB_PVRTC_2BPPV1_Format:()=>El,RGB_PVRTC_4BPPV1_Format:()=>Tl,RGB_S3TC_DXT1_Format:()=>ya,RGDepthPacking:()=>l0,RGFormat:()=>Zi,RGIntegerFormat:()=>wl,RawShaderMaterial:()=>sa,Ray:()=>Gi,Raycaster:()=>Kh,RectAreaLight:()=>al,RedFormat:()=>bl,RedIntegerFormat:()=>_a,ReinhardToneMapping:()=>Eu,RenderObjectRefreshType:()=>z0,RenderTarget:()=>zr,RenderTarget3D:()=>Yh,RepeatWrapping:()=>Pr,ReplaceStencilOp:()=>d0,ReverseSubtractEquation:()=>fd,RingGeometry:()=>Fo,SIGNED_R11_EAC_Format:()=>Nl,SIGNED_RED_GREEN_RGTC2_Format:()=>tc,SIGNED_RED_RGTC1_Format:()=>ec,SIGNED_RG11_EAC_Format:()=>Ul,SRGBColorSpace:()=>vn,SRGBTransfer:()=>Mt,Scene:()=>hs,ShaderChunk:()=>dt,ShaderLib:()=>ci,ShaderMaterial:()=>nn,ShadowMaterial:()=>Ho,Shape:()=>ms,ShapeGeometry:()=>Oo,ShapePath:()=>gu,ShapeUtils:()=>Vn,ShortType:()=>Uu,Skeleton:()=>mo,SkeletonHelper:()=>su,SkinnedMesh:()=>po,Source:()=>mh,Sphere:()=>Ht,SphereGeometry:()=>ia,Spherical:()=>Qh,SphericalHarmonics3:()=>da,SplineCurve:()=>ea,SpotLight:()=>nl,SpotLightHelper:()=>iu,Sprite:()=>uo,SpriteMaterial:()=>Gr,SrcAlphaFactor:()=>wu,SrcAlphaSaturateFactor:()=>bd,SrcColorFactor:()=>xd,StaticCopyUsage:()=>P0,StaticDrawUsage:()=>ic,StaticReadUsage:()=>R0,StereoCamera:()=>Vh,StreamCopyUsage:()=>D0,StreamDrawUsage:()=>E0,StreamReadUsage:()=>I0,StringKeyframeTrack:()=>Si,SubtractEquation:()=>ud,SubtractiveBlending:()=>Su,TOUCH:()=>Zm,TangentSpaceNormalMap:()=>Ai,TetrahedronGeometry:()=>Bo,Texture:()=>Ft,TextureLoader:()=>fa,TextureSource:()=>Nn,TextureUtils:()=>_u,Timer:()=>dl,TimestampQuery:()=>U0,TorusGeometry:()=>zo,TorusKnotGeometry:()=>ko,Triangle:()=>us,TriangleFanDrawMode:()=>r0,TriangleStripDrawMode:()=>s0,TrianglesDrawMode:()=>i0,TubeGeometry:()=>Vo,UVMapping:()=>vl,Uint16BufferAttribute:()=>kr,Uint32BufferAttribute:()=>Vr,Uint8BufferAttribute:()=>_h,Uint8ClampedBufferAttribute:()=>yh,Uniform:()=>Zh,UniformsGroup:()=>Jh,UniformsLib:()=>Ye,UniformsUtils:()=>Zd,UnsignedByteType:()=>bn,UnsignedInt101111Type:()=>Ou,UnsignedInt248Type:()=>ys,UnsignedInt5999Type:()=>Fu,UnsignedIntType:()=>Fn,UnsignedShort4444Type:()=>Ml,UnsignedShort5551Type:()=>Sl,UnsignedShortType:()=>nr,VSMShadowMap:()=>js,Vector2:()=>Ee,Vector3:()=>U,Vector4:()=>gt,VectorKeyframeTrack:()=>ha,VideoFrameTexture:()=>Th,VideoTexture:()=>yo,WebGL3DRenderTarget:()=>xh,WebGLArrayRenderTarget:()=>gh,WebGLCoordinateSystem:()=>Rn,WebGLCubeRenderTarget:()=>Ea,WebGLRenderTarget:()=>dn,WebGLRenderer:()=>lc,WebGLUtils:()=>Ng,WebGPUCoordinateSystem:()=>ls,WebXRController:()=>Hs,WireframeGeometry:()=>Go,WrapAroundEnding:()=>Nr,ZeroCurvatureEnding:()=>as,ZeroFactor:()=>md,ZeroSlopeEnding:()=>os,ZeroStencilOp:()=>f0,createCanvasElement:()=>Gd,error:()=>Qe,getConsoleFunction:()=>H0,log:()=>Br,setConsoleFunction:()=>G0,warn:()=>We,warnOnce:()=>sn});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ad="188",Ym={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},od=0,yu=1,ld=2,Jm=3,$m=0,ga=1,cd=2,js=3,ai=0,pn=1,on=2,vs=0,Qs=1,Mu=2,Su=3,bu=4,hd=5,Km=6,_s=100,ud=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,vd=203,wu=204,Au=205,_d=206,yd=207,Md=208,Sd=209,bd=210,wd=211,Ad=212,Td=213,Ed=214,eo=0,to=1,no=2,ki=3,io=4,so=5,ro=6,ao=7,xa=0,Rd=1,Cd=2,oi=0,Tu=1,Eu=2,Ru=3,Cu=4,Iu=5,Pu=6,Lu=7,dh="attached",Id="detached",vl=300,Xn=301,bi=302,er=303,tr=304,Pr=1e3,_n=1001,Lr=1002,Ct=1003,va=1004,jm=1004,_l=1005,Qm=1005,Dt=1006,Du=1007,e0=1007,wi=1008,t0=1008,bn=1009,Nu=1010,Uu=1011,nr=1012,yl=1013,Fn=1014,rn=1015,qn=1016,Ml=1017,Sl=1018,ys=1020,Fu=35902,Ou=35899,Bu=1021,zu=1022,Mn=1023,ni=1026,li=1027,bl=1028,_a=1029,Zi=1030,wl=1031,n0=1032,Al=1033,ya=33776,Ma=33777,Sa=33778,ba=33779,Tl=35840,El=35841,Rl=35842,Cl=35843,Il=36196,Pl=37492,Ll=37496,Dl=37488,Nl=37489,wa=37490,Ul=37491,Fl=37808,Ol=37809,Bl=37810,zl=37811,kl=37812,Vl=37813,Gl=37814,Hl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,Jl=37821,$l=36492,Kl=36494,jl=36495,Ql=36283,ec=36284,Aa=36285,tc=36286,Pd=2200,Ld=2201,Dd=2202,Dr=2300,oo=2301,Ja=2302,ph=2303,as=2400,os=2401,Nr=2402,nc=2500,ku=2501,i0=0,s0=1,r0=2,Nd=3200,a0=3201,o0=3202,l0=3203,Ai=0,Ud=1,Ti="",vn="srgb",Ur="srgb-linear",Fr="linear",Mt="srgb",c0="",h0="rg",u0="ga",f0=0,$a=7680,d0=7681,p0=7682,m0=7683,g0=34055,x0=34056,v0=5386,_0=512,y0=513,M0=514,S0=515,b0=516,w0=517,A0=518,Fd=519,Od=512,Bd=513,zd=514,Vu=515,kd=516,Vd=517,Gu=518,Hu=519,ic=35044,T0=35048,E0=35040,R0=35045,C0=35049,I0=35041,P0=35046,L0=35050,D0=35042,N0="100",Wu="300 es",Rn=2e3,ls=2001,U0={COMPUTE:"compute",RENDER:"render"},F0={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},O0={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},B0={TEXTURE_COMPARE:"depthTextureCompare"},z0={NONE:0,SHARED:1,FULL:2};function g1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rp(s,e){let t=s.length;for(s.push(e);t>0;){let n=t-1>>1;if(s[n]<=e)break;s[t]=s[n],t=n}s[t]=e}function Cp(s){let e=s[0],t=s.pop(),n=s.length;if(n===0)return e;let i=0,r;for(;(r=2*i+1)<n&&(r+1<n&&s[r+1]<s[r]&&r++,!(s[r]>=t));)s[i]=s[r],i=r;return s[i]=t,e}var k0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(k0.Float16Array=Float16Array);function Rr(s,e){return new k0[s](e)}function V0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gd(){let s=Or("canvas");return s.style.display="block",s}var Ip={},cs=null;function G0(s){cs=s}function H0(){return cs}function Br(...s){let e="THREE."+s.shift();cs?cs("log",e,...s):console.log(e,...s)}function W0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function We(...s){s=W0(s);let e="THREE."+s.shift();if(cs)cs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Qe(...s){s=W0(s);let e="THREE."+s.shift();if(cs)cs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function sn(...s){let e=s.join(" ");e in Ip||(Ip[e]=!0,We(...s))}function X0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var q0={[eo]:eo,[no]:ro,[io]:io,[ki]:so,[to]:to,[ro]:no,[ao]:ao,[so]:ki},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pp=1234567,Bs=Math.PI/180,zs=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Hd(s,e){return(s%e+e)%e}function x1(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function v1(s,e,t){return s!==e?(t-s)/(e-s):0}function Ka(s,e,t){return(1-t)*s+t*e}function _1(s,e,t,n){return Ka(s,e,1-Math.exp(-t*n))}function y1(s,e=1){return e-Math.abs(Hd(s,e*2)-e)}function M1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function S1(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function b1(s,e){return s+Math.floor(Math.random()*(e-s+1))}function w1(s,e){return s+Math.random()*(e-s)}function A1(s){return s*(.5-Math.random())}function T1(s){s!==void 0&&(Pp=s);let e=Pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E1(s){return s*Bs}function R1(s){return s*zs}function C1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function I1(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function sc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function P1(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Xu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Xd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;let t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var qu={DEG2RAD:Bs,RAD2DEG:zs,generateUUID:Yn,clamp:st,euclideanModulo:Hd,mapLinear:x1,inverseLerp:v1,lerp:Ka,damp:_1,pingpong:y1,smoothstep:M1,smootherstep:S1,randInt:b1,randFloat:w1,randFloatSpread:A1,seededRandom:T1,degToRad:E1,radToDeg:R1,isPowerOfTwo:C1,ceilPowerOfTwo:I1,floorPowerOfTwo:sc,setQuaternionFromProperEuler:P1,normalize:Xd,denormalize:Wd},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);g=Math.sin(g*y)/b,o=Math.sin(o*y)/b,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hf.copy(this).projectOnVector(e),this.sub(hf)}reflect(e){return this.sub(hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new U,Lp=new en,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],y=i[1],b=i[4],M=i[7],I=i[2],T=i[5],x=i[8];return r[0]=a*v+o*y+l*I,r[3]=a*m+o*b+l*T,r[6]=a*g+o*M+l*x,r[1]=c*v+h*y+u*I,r[4]=c*m+h*b+u*T,r[7]=c*g+h*M+u*x,r[2]=f*v+d*y+p*I,r[5]=f*m+d*b+p*T,r[8]=f*g+d*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uf.makeScale(e,t)),this}rotate(e){return sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uf.makeRotation(-e)),this}translate(e,t){return sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uf=new ot,Dp=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L1(){let s={enabled:!0,workingColorSpace:Ur,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?Fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ur]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Dp,fromXYZ:Np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}var pt=L1();function zi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var lr,lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Or("canvas")),lr.width=e.width,lr.height=e.height;let i=lr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D1=0,Nn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Yn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ff(i[a].image)):r.push(ff(i[a]))}else r=ff(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ff(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?lo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}var mh=class extends Nn{constructor(e=null){sn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},N1=0,df=new U,Ft=class s extends Cn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Dt,a=wi,o=Mn,l=bn,c=s.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=Yn(),this.name="",this.source=new Nn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pr:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Lr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pr:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Lr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=vl;Ft.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(d+1)/2,I=(g+1)/2,T=(h+f)/4,x=(u+v)/4,S=(p+m)/4;return b>M&&b>I?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=T/n,r=x/n):M>I?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=S/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=x/r,i=S/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zr=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ft({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nn(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends zr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ks=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gh=class extends dn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ks(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Vs=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xh=class extends dn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Vs(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},at=class s{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,d,p,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,f,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U1,e,F1)}lookAt(e,t,n){let i=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),ts.crossVectors(n,Ln),ts.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),ts.crossVectors(n,Ln)),ts.normalize(),_c.crossVectors(Ln,ts),i[0]=ts.x,i[4]=_c.x,i[8]=Ln.x,i[1]=ts.y,i[5]=_c.y,i[9]=Ln.y,i[2]=ts.z,i[6]=_c.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],b=n[7],M=n[11],I=n[15],T=i[0],x=i[4],S=i[8],R=i[12],w=i[1],C=i[5],V=i[9],D=i[13],O=i[2],X=i[6],ae=i[10],Q=i[14],pe=i[3],oe=i[7],ge=i[11],Pe=i[15];return r[0]=a*T+o*w+l*O+c*pe,r[4]=a*x+o*C+l*X+c*oe,r[8]=a*S+o*V+l*ae+c*ge,r[12]=a*R+o*D+l*Q+c*Pe,r[1]=h*T+u*w+f*O+d*pe,r[5]=h*x+u*C+f*X+d*oe,r[9]=h*S+u*V+f*ae+d*ge,r[13]=h*R+u*D+f*Q+d*Pe,r[2]=p*T+v*w+m*O+g*pe,r[6]=p*x+v*C+m*X+g*oe,r[10]=p*S+v*V+m*ae+g*ge,r[14]=p*R+v*D+m*Q+g*Pe,r[3]=y*T+b*w+M*O+I*pe,r[7]=y*x+b*C+M*X+I*oe,r[11]=y*S+b*V+M*ae+I*ge,r[15]=y*R+b*D+M*Q+I*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=l*d-c*f,b=o*d-c*u,M=o*f-l*u,I=a*d-c*h,T=a*f-l*h,x=a*u-o*h;return t*(v*y-m*b+g*M)-n*(p*y-m*I+g*T)+i*(p*b-v*I+g*x)-r*(p*M-v*T+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*o-n*a,b=t*l-i*a,M=t*c-r*a,I=n*l-i*o,T=n*c-r*o,x=i*c-r*l,S=h*v-u*p,R=h*m-f*p,w=h*g-d*p,C=u*m-f*v,V=u*g-d*v,D=f*g-d*m,O=y*D-b*V+M*C+I*w-T*R+x*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/O;return e[0]=(o*D-l*V+c*C)*X,e[1]=(i*V-n*D-r*C)*X,e[2]=(v*x-m*T+g*I)*X,e[3]=(f*T-u*x-d*I)*X,e[4]=(l*w-a*D-c*R)*X,e[5]=(t*D-i*w+r*R)*X,e[6]=(m*M-p*x-g*b)*X,e[7]=(h*x-f*M+d*b)*X,e[8]=(a*V-o*w+c*S)*X,e[9]=(n*w-t*V-r*S)*X,e[10]=(p*T-v*M+g*y)*X,e[11]=(u*M-h*T-d*y)*X,e[12]=(o*R-a*C-l*S)*X,e[13]=(t*C-n*R+i*S)*X,e[14]=(v*b-p*I-m*y)*X,e[15]=(h*I-u*b+f*y)*X,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,y=l*c,b=l*h,M=l*u,I=n.x,T=n.y,x=n.z;return i[0]=(1-(v+g))*I,i[1]=(d+M)*I,i[2]=(p-b)*I,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(f+g))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(p+b)*x,i[9]=(m-y)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(i[0],i[1],i[2]).length(),o=cr.set(i[4],i[5],i[6]).length(),l=cr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Rn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Rn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ls)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Rn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Rn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ls)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new U,$n=new at,U1=new U(0,0,0),F1=new U(1,1,1),ts=new U,_c=new U,Ln=new U,Up=new at,Fp=new en,Gn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Up.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Up,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O1=0,Op=new U,hr=new en,Li=new at,yc=new U,Fa=new U,B1=new U,z1=new en,Bp=new U(1,0,0),zp=new U(0,1,0),kp=new U(0,0,1),Vp={type:"added"},k1={type:"removed"},ur={type:"childadded",child:null},pf={type:"childremoved",child:null},mf=!0,gf=!0,At=class s extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Gn,n=new en,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new at},normalMatrix:{value:new ot}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=mf,this.matrixWorldAutoUpdate=gf,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Bp,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(kp,e)}translateOnAxis(e,t){return Op.copy(e).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bp,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yc.copy(e):yc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Fa,yc,this.up):Li.lookAt(yc,Fa,this.up),this.quaternion.setFromRotationMatrix(Li),i&&(Li.extractRotation(i.matrixWorld),hr.setFromRotationMatrix(Li),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),ur.child=e,this.dispatchEvent(ur),ur.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(k1),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,B1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,z1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gf=e}};At.DEFAULT_UP=new U(0,1,0);var kn=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function xf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Hd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xf(a,r,e+1/3),this.g=xf(a,r,e),this.b=xf(a,r,e-1/3)}return pt.colorSpaceToWorking(this,i),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=Y0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return pt.workingToColorSpace(un.copy(this),e),Math.round(st(un.r*255,0,255))*65536+Math.round(st(un.g*255,0,255))*256+Math.round(st(un.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(un.copy(this),t);let n=un.r,i=un.g,r=un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=vn){pt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,i=un.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Es),Kn.s===0&&(Kn.h=Es.h),Es.s===0&&(Es.h=Kn.h);let n=Ka(Kn.h,Es.h,t),i=Ka(Kn.s,Es.s,t),r=Ka(Kn.l,Es.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Je;Je.NAMES=Y0;var co=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ho=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new U,Di=new U,vf=new U,Ni=new U,fr=new U,dr=new U,Gp=new U,_f=new U,yf=new U,Mf=new U,Sf=new gt,bf=new gt,wf=new gt,us=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jn.subVectors(e,t),i.cross(jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){jn.subVectors(i,t),Di.subVectors(n,t),vf.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Di),l=jn.dot(vf),c=Di.dot(Di),h=Di.dot(vf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Sf.setScalar(0),bf.setScalar(0),wf.setScalar(0),Sf.fromBufferAttribute(e,t),bf.fromBufferAttribute(e,n),wf.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Sf,r.x),a.addScaledVector(bf,r.y),a.addScaledVector(wf,r.z),a}static isFrontFacing(e,t,n,i){return jn.subVectors(n,t),Di.subVectors(e,t),jn.cross(Di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),jn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;fr.subVectors(i,n),dr.subVectors(r,n),_f.subVectors(e,n);let l=fr.dot(_f),c=dr.dot(_f);if(l<=0&&c<=0)return t.copy(n);yf.subVectors(e,i);let h=fr.dot(yf),u=dr.dot(yf);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(fr,a);Mf.subVectors(e,r);let d=fr.dot(Mf),p=dr.dot(Mf);if(p>=0&&d<=p)return t.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dr,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Gp.subVectors(r,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Gp,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(fr,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mc.copy(n.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oa),Sc.subVectors(this.max,Oa),pr.subVectors(e.a,Oa),mr.subVectors(e.b,Oa),gr.subVectors(e.c,Oa),!Af(G1,pr,mr,gr,Sc)))return!1;ns.subVectors(mr,pr),is.subVectors(gr,mr),Rs.subVectors(pr,gr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Rs.z,Rs.y,ns.z,0,-ns.x,is.z,0,-is.x,Rs.z,0,-Rs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Rs.y,Rs.x,0];return Af(t,pr,mr,gr,Sc)?(bc.crossVectors(ns,is),t=[bc.x,bc.y,bc.z],Af(t,pr,mr,gr,Sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Mc=new Zt,pr=new U,mr=new U,gr=new U,ns=new U,is=new U,Rs=new U,Oa=new U,Sc=new U,bc=new U,Cs=new U,G1=[1,0,0,0,1,0,0,0,1];function Af(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Cs.fromArray(s,r);let o=i.x*Math.abs(Cs.x)+i.y*Math.abs(Cs.y)+i.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gt=new U,wc=new Ee,H1=0,mt=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ic,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xd(e,this.array)}},vh=class extends mt{constructor(e,t,n){super(new Int8Array(e),t,n)}},_h=class extends mt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},yh=class extends mt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Mh=class extends mt{constructor(e,t,n){super(new Int16Array(e),t,n)}},kr=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sh=class extends mt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Vr=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},bh=class extends mt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(sn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},$e=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},W1=new Zt,Ba=new U,Tf=new U,Ht=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W1.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ba,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(Tf)),this.expandByPoint(Ba.copy(e.center).sub(Tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},X1=0,Bn=new at,Ef=new At,xr=new U,Dn=new Zt,za=new Zt,mi=new U,Ac=new U,Tc=new U,rt=class s extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g1(e)?Vr:kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Ef.lookAt(e),Ef.updateMatrix(),this.applyMatrix4(Ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,Dn.min),Tc.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];za.setFromBufferAttribute(o),this.morphTargetsRelative?(Ac.addVectors(Dn.min,za.min),Tc.addVectors(Dn.max,za.max),Dn.expandByPoint(Ac),Dn.expandByPoint(Tc)):(Dn.expandByPoint(za.min),Dn.expandByPoint(za.max))}Dn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)mi.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mi.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(e,c),mi.add(xr)),i=Math.max(i,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new U,l[R]=new U;let h=new U,u=new U,f=new U,d=new Ee,p=new Ee,v=new Ee,m=new U,g=new U;function y(R,w,C){c[R]=c[w]=c[C]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,C),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let V=1/(p.x*v.y-v.x*p.y);isFinite(V)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(V),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(V),o[R].add(m),o[w].add(m),o[C].add(m),l[R].add(g),l[w].add(g),l[C].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){let C=b[R],V=C.start,D=C.count;for(let O=V,X=Math.min(e.count,V+D);O<X;O+=3)y(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new U,I=new U,T=new U,x=new U;function S(R){T.fromBufferAttribute(i,R),x.copy(T);let w=o[R];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),I.crossVectors(x,w);let V=I.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,V)}for(let R=0,w=n.count;R<w;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new mt(f,h,u)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hp(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Yn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var xn=new U,ii=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Xu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Br("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Br("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xd(e,this.data.array)}},Rf=new U,q1=new U,Y1=new ot,zn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Rf.subVectors(n,t).cross(q1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Y1.getNormalMatrix(e),i=this.coplanarPoint(Rf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z1=0,Wt=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Qs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Au,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends Wt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vr,ka=new U,_r=new U,yr=new U,Mr=new Ee,Va=new Ee,Z0=new at,Ec=new U,Ga=new U,Rc=new U,Wp=new Ee,Cf=new Ee,Xp=new Ee,uo=class extends At{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vi(t,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new ii(n,3,0,!1)),vr.setAttribute("uv",new ii(n,2,3,!1))}this.geometry=vr,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),Z0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-yr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Cc(Ec.set(-.5,-.5,0),yr,a,_r,i,r),Cc(Ga.set(.5,-.5,0),yr,a,_r,i,r),Cc(Rc.set(.5,.5,0),yr,a,_r,i,r),Wp.set(0,0),Cf.set(1,0),Xp.set(1,1);let o=e.ray.intersectTriangle(Ec,Ga,Rc,!1,ka);if(o===null&&(Cc(Ga.set(-.5,.5,0),yr,a,_r,i,r),Cf.set(0,1),o=e.ray.intersectTriangle(Ec,Rc,Ga,!1,ka),o===null))return;let l=e.ray.origin.distanceTo(ka);l<e.near||l>e.far||t.push({distance:l,point:ka.clone(),uv:us.getInterpolation(ka,Ec,Ga,Rc,Wp,Cf,Xp,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Cc(s,e,t,n,i,r){Mr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Va.x=r*Mr.x-i*Mr.y,Va.y=i*Mr.x+r*Mr.y):Va.copy(Mr),s.copy(e),s.x+=Va.x,s.y+=Va.y,s.applyMatrix4(Z0)}var Ic=new U,qp=new U,fo=class extends At{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ic.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Ic);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Ic.setFromMatrixPosition(e.matrixWorld),qp.setFromMatrixPosition(this.matrixWorld);let n=Ic.distanceTo(qp)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let a=t[i].distance;if(t[i].object.visible&&this.transition===!1&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}if(this._currentLevel=i-1,this._transitionProgress=0,this.transition===!0&&i<r&&t[i].hysteresis>0){let a=t[i].distance,o=a*(1-Math.min(t[i].hysteresis,1));n>o&&(t[i].object.visible=!0,this._transitionProgress=(n-o)/(a-o),i++)}for(;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Fi=new U,If=new U,Pc=new U,Lc=new U,Gi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){If.copy(e).add(t).multiplyScalar(.5),Pc.copy(t).sub(e).normalize(),Lc.copy(this.origin).sub(If);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Pc),o=Lc.dot(this.direction),l=-Lc.dot(Pc),c=Lc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(If).addScaledVector(Pc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,b=n.z-a.z,M=Math.abs(l),I=Math.abs(c),T=Math.abs(h),x,S,R,w,C,V,D,O,X,ae,Q,pe;if(M>=I&&M>=T?(R=l,V=u,X=p,pe=g,l>=0?(x=c,S=h,w=f,C=d,D=v,O=m,ae=y,Q=b):(x=h,S=c,w=d,C=f,D=m,O=v,ae=b,Q=y)):I>=T?(R=c,V=f,X=v,pe=y,c>=0?(x=h,S=l,w=d,C=u,D=m,O=p,ae=b,Q=g):(x=l,S=h,w=u,C=d,D=p,O=m,ae=g,Q=b)):(R=h,V=d,X=m,pe=b,h>=0?(x=l,S=c,w=u,C=f,D=p,O=v,ae=g,Q=y):(x=c,S=l,w=f,C=u,D=v,O=p,ae=y,Q=g)),R===0)return null;let oe=x/R,ge=S/R,Pe=1/R,Ce=w-oe*V,fe=C-ge*V,Z=D-oe*X,ce=O-ge*X,_e=ae-oe*pe,G=Q-ge*pe,k=_e*ce-G*Z,j=Ce*G-fe*_e,xe=Z*fe-ce*Ce;if(i){if(k<0||j<0||xe<0)return null}else if((k<0||j<0||xe<0)&&(k>0||j>0||xe>0))return null;let he=k+j+xe;if(he===0)return null;let me=Pe*(k*V+j*X+xe*pe);return(he>0?me<0:me>0)?null:this.at(me/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Wt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yp=new at,Is=new Gi,Dc=new Ht,Zp=new U,Nc=new U,Uc=new U,Fc=new U,Jp=new U,$p=new U,Kp=new U,Oc=new Ee,Bc=new Ee,zc=new Ee,Pf=new gt,kc=new gt,jp=new U,Vc=new U,Tt=class extends At{constructor(e=new rt,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,r=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){kc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Pf.fromBufferAttribute(a[c],t),o?kc.addScaledVector(Pf,u):kc.addScaledVector(Pf.sub(n),u))}n.add(kc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Dc.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Dc,Zp)===null||Is.origin.distanceToSquared(Zp)>(e.far-e.near)**2))&&(Yp.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Yp),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){let T=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);i=Gc(this,g,e,n,c,h,u,T,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);i=Gc(this,a,e,n,c,h,u,y,b,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,I=b;M<I;M+=3){let T=M,x=M+1,S=M+2;i=Gc(this,g,e,n,c,h,u,T,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,b=m+1,M=m+2;i=Gc(this,a,e,n,c,h,u,y,b,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function J1(s,e,t,n,i,r,a,o){let l;if(e.side===pn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ai,o),l===null)return null;Vc.copy(o),Vc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Vc);return c<t.near||c>t.far?null:{distance:c,point:Vc.clone(),object:s}}function Gc(s,e,t,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,Nc),s.getVertexAttribute("position",l,Uc),s.getVertexAttribute("position",c,Fc);let h=J1(s,e,t,n,Nc,Uc,Fc,jp);if(h){let u=new U;us.getBarycoord(jp,Nc,Uc,Fc,u),i&&(s.getVertexAttribute("uv",o,Oc),s.getVertexAttribute("uv",l,Bc),s.getVertexAttribute("uv",c,zc),h.uv=new Ee().addScaledVector(Oc,u.x).addScaledVector(Bc,u.y).addScaledVector(zc,u.z)),r&&(s.getVertexAttribute("uv1",o,Oc),s.getVertexAttribute("uv1",l,Bc),s.getVertexAttribute("uv1",c,zc),h.uv1=new Ee().addScaledVector(Oc,u.x).addScaledVector(Bc,u.y).addScaledVector(zc,u.z)),a&&(s.getVertexAttribute("normal",o,Jp),s.getVertexAttribute("normal",l,$p),s.getVertexAttribute("normal",c,Kp),h.normal=new U().addScaledVector(Jp,u.x).addScaledVector($p,u.y).addScaledVector(Kp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};us.getNormal(Nc,Uc,Fc,f.normal),h.face=f,h.barycoord=u}return h}var Ha=new gt,Qp=new gt,em=new gt,tm=new gt,Wa=new gt,Hc=new U,Lf=new Ht,nm=new at,Df=new Gi,po=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hc),this.boundingBox.expandByPoint(Hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hc),this.boundingSphere.expandByPoint(Hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lf.copy(this.boundingSphere),Lf.applyMatrix4(i),e.ray.intersectsSphere(Lf)!==!1&&(nm.copy(i).invert(),Df.copy(e.ray).applyMatrix4(nm),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Df)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Wa.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Wa),n.x=Wa.x,n.y=Wa.y,n.z=Wa.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Id?this.bindMatrixInverse.copy(this.bindMatrix).invert():We("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Qp.fromBufferAttribute(i.attributes.skinIndex,e),em.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ha.copy(t),t.set(0,0,0,0)):(Ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=em.getComponent(r);if(a!==0){let o=Qp.getComponent(r);tm.copy(Ha).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(tm,a)}}return t.isVector4&&(t.w=Ha.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},yn=class extends Ft{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ct,h=Ct,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},im=new at,$1=new at,mo=class s{constructor(e=[],t=[]){this.uuid=Yn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){We("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:$1;im.multiplyMatrices(o,t[r]),im.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yn(t,e,e,Mn,rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(We("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Hi=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new at,sm=new at,Wc=[],rm=new Zt,K1=new at,Xa=new Tt,qa=new Ht,go=class extends Tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,K1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),rm.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(rm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),qa.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(n),e.ray.intersectsSphere(qa)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Sr),sm.multiplyMatrices(n,Sr),Xa.matrixWorld=sm,Xa.raycast(e,Wc);for(let a=0,o=Wc.length;a<o;a++){let l=Wc[a];l.instanceId=r,l.object=this,t.push(l)}Wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(i*this.count),i,this.count,bl,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Ht,j1=new Ee(.5,.5),Xc=new U,_i=class{constructor(e=new zn,t=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],b=r[13],M=r[14],I=r[15];if(i[0].setComponents(c-a,d-h,g-p,I-y).normalize(),i[1].setComponents(c+a,d+h,g+p,I+y).normalize(),i[2].setComponents(c+o,d+u,g+v,I+b).normalize(),i[3].setComponents(c-o,d-u,g-v,I-b).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,d-f,g-m,I-M).normalize();else if(i[4].setComponents(c-l,d-f,g-m,I-M).normalize(),t===Rn)i[5].setComponents(c+l,d+f,g+m,I+M).normalize();else if(t===ls)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=j1.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xc.x=i.normal.x>0?e.max.x:e.min.x,Xc.y=i.normal.y>0?e.max.y:e.min.y,Xc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},am=new at,Wr=class s{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];am.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new _i),n[i].setFromProjectionMatrix(am,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new _i),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};function Q1(s,e){return s-e}function ex(s,e){return s.z-e.z}function tx(s,e){return e.z-s.z}var Zf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},En=new at,nx=new Je(1,1,1),ix=new _i,sx=new Wr,qc=new Zt,gi=new Ht,Nf=new U,om=new U,lm=new U,rx=new U,Uf=new Zf,fn=new Tt,Yc=[];function ax(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,s.getComponent(r,a))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function xi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var xo=class extends Tt{constructor(e,t,n=t*2,i){super(new rt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new yn(t,e,e,_a,Fn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new yn(t,e,e,Mn,rn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new yn(t,e,e,Mn,rn);n.colorSpace=pt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new mt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new mt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,En),this.getBoundingBoxAt(r,qc).applyMatrix4(En),e.union(qc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ht);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,En),this.getBoundingSphereAt(r,gi).applyMatrix4(En),e.union(gi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(i=Cp(this._availableInstanceIds),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;En.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(nx.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=Cp(this._availableGeometryIds),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);ax(u,f,l);let d=u.itemSize;for(let p=u.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)f.setComponent(m,g,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)r.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)r.setX(h+f,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,Rp(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Rp(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=r.index,p=d.array,v=e-u;for(let m=h;m<h+f;m++)p[m]=p[m]+v;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=r.attributes;for(let d in f){let p=f[d],{array:v,itemSize:m}=p;v.copyWithin(e*m,h*m,(h+u)*m),p.addUpdateRange(e*m,u*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Zt,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Nf.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Ht;this.getBoundingBoxAt(e,qc),qc.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Nf.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Nf))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Q1);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);xi(this._multiDrawCounts,i),xi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);xi(this._mergedDrawCounts,a),xi(this._mergedDrawStarts,o),xi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),xi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),xi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),xi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new rt,this._initializeGeometry(r));let a=this.geometry;r.index&&xi(r.index.array,a.index.array);for(let o in r.attributes)xi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(r),e.ray.intersectsSphere(gi)!==!1){fn.material=this.material,fn.geometry.index=a.index,fn.geometry.attributes=a.attributes,fn.geometry.boundingBox===null&&(fn.geometry.boundingBox=new Zt),fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new Ht);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];fn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,fn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,fn.geometry.boundingBox),this.getBoundingSphereAt(c,fn.geometry.boundingSphere),fn.raycast(e,Yc);for(let u=0,f=Yc.length;u<f;u++){let d=Yc[u];d.object=this,d.batchId=o,t.push(d)}Yc.length=0}fn.material=null,fn.geometry.index=null,fn.geometry.attributes={},fn.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,i="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,f=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=e.isArrayCamera?sx:ix;m&&(e.isArrayCamera?y.setFromArrayCamera(e):(En.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(En,e.coordinateSystem,e.reversedDepth)));let b=0,M=0;if(this.sortObjects){En.copy(this.matrixWorld).invert(),om.setFromMatrixPosition(e.matrixWorld).applyMatrix4(En),lm.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(En);for(let x=0,S=c.length;x<S;x++)if(c[x].visible&&c[x].active){let R=c[x].geometryIndex;this.getMatrixAt(x,En),this.getBoundingSphereAt(R,gi).applyMatrix4(En);let w=!1;if(m&&(w=!y.intersectsSphere(gi)),!w){let C=v[R],V=rx.subVectors(gi.center,om).dot(lm);Uf.push(C.start,C.count,V,x)}}let I=Uf.list,T=this.customSort;T===null?I.sort(n.transparent?tx:ex):T.call(this,I,e);for(let x=0,S=I.length;x<S;x++){let R=I[x],w=R.start*o*l,C=R.count*l;i==="merged"?M>0&&f[M-1]===w&&d[M-1]===C?p[M-1]++:(f[M]=w,d[M]=C,p[M]=1,M++):(h[b]=w,u[b]=C),g[b]=R.index,b++}Uf.reset()}else for(let I=0,T=c.length;I<T;I++)if(c[I].visible&&c[I].active){let x=c[I].geometryIndex,S=!1;if(m&&(this.getMatrixAt(I,En),this.getBoundingSphereAt(x,gi).applyMatrix4(En),S=!y.intersectsSphere(gi)),!S){let R=v[x],w=R.start*o*l,C=R.count*l;i==="merged"?M>0&&f[M-1]===w&&d[M-1]===C?p[M-1]++:(f[M]=w,d[M]=C,p[M]=1,M++):(h[b]=w,u[b]=C),g[b]=I,b++}}r.needsUpdate=!0,this._multiDrawCount=b,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,r)}onBeforeShadow(e,t,n,i,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,r,a)}},tn=class extends Wt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wh=new U,Ah=new U,cm=new at,Ya=new Gi,Zc=new Ht,Ff=new U,hm=new U,si=class extends At{constructor(e=new rt,t=new tn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)wh.fromBufferAttribute(t,i-1),Ah.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=wh.distanceTo(Ah);e.setAttribute("lineDistance",new $e(n,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(i),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;cm.copy(i).invert(),Ya.copy(e.ray).applyMatrix4(cm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),y=h.getX(v+1),b=Jc(this,e,Ya,l,g,y,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=Jc(this,e,Ya,l,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,m=p-1;v<m;v+=c){let g=Jc(this,e,Ya,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Jc(this,e,Ya,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jc(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(wh.fromBufferAttribute(o,i),Ah.fromBufferAttribute(o,r),t.distanceSqToSegment(wh,Ah,Ff,hm)>n)return;Ff.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ff);if(!(c<e.near||c>e.far))return{distance:c,point:hm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var um=new U,fm=new U,Un=class extends si{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)um.fromBufferAttribute(t,i),fm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+um.distanceTo(fm);e.setAttribute("lineDistance",new $e(n,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vo=class extends si{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xr=class extends Wt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dm=new at,Jf=new Gi,$c=new Ht,Kc=new U,_o=class extends At{constructor(e=new rt,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(i),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;dm.copy(i).invert(),Jf.copy(e.ray).applyMatrix4(dm);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Kc.fromBufferAttribute(u,m),pm(Kc,m,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)Kc.fromBufferAttribute(u,p),pm(Kc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pm(s,e,t,n,i,r,a){let o=Jf.distanceSqToPoint(s);if(o<t){let l=new U;Jf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var yo=class extends Ft{constructor(e,t,n,i,r=Dt,a=Dt,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Th=class extends yo{constructor(e,t,n,i,r,a,o,l){super({},e,t,n,i,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Eh=class extends Ft{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ct,this.minFilter=Ct,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Nn(Object.assign({},e.image)),this}},Ws=class extends Ft{constructor(e=[],t,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Rh=class extends Ws{constructor(e,t,n,i,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=_n,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ch=class extends Ws{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Xn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},fs=class extends Ft{constructor(e=[],t=Xn,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ih=class extends Ft{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ph=class extends Ft{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},yi=class extends Ft{constructor(e,t,n=Fn,i,r,a,o=Ct,l=Ct,c,h=ni,u=1){if(h!==ni&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qr=class extends yi{constructor(e,t=Fn,n=Xn,i,r,a=Ct,o=Ct,l,c=ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ds=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function p(v,m,g,y,b,M,I,T,x,S,R){let w=M/x,C=I/S,V=M/2,D=I/2,O=T/2,X=x+1,ae=S+1,Q=0,pe=0,oe=new U;for(let ge=0;ge<ae;ge++){let Pe=ge*C-D;for(let Ce=0;Ce<X;Ce++){let fe=Ce*w-V;oe[v]=fe*y,oe[m]=Pe*b,oe[g]=O,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[m]=0,oe[g]=T>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(Ce/x),u.push(1-ge/S),Q+=1}}for(let ge=0;ge<S;ge++)for(let Pe=0;Pe<x;Pe++){let Ce=f+Pe+X*ge,fe=f+Pe+X*(ge+1),Z=f+(Pe+1)+X*(ge+1),ce=f+(Pe+1)+X*ge;l.push(Ce,fe,ce),l.push(fe,Z,ce),pe+=6}o.addGroup(d,pe,R),d+=pe,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Mo=class s extends rt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,v=i+1,m=new U,g=new U;for(let y=0;y<=p;y++){let b=0,M=0,I=0,T=0;if(y<=n){let R=y/n,w=R*Math.PI/2;M=-h-e*Math.cos(w),I=e*Math.sin(w),T=-e*Math.cos(w),b=R*u}else if(y<=n+r){let R=(y-n)/r;M=-h+R*t,I=e,T=0,b=u+R*f}else{let R=(y-n-r)/n,w=R*Math.PI/2;M=h+e*Math.sin(w),I=e*Math.cos(w),T=e*Math.sin(w),b=u+f+R*u}let x=Math.max(0,Math.min(1,b/d)),S=0;y===0?S=-.5/i:y===p&&(S=.5/i);for(let R=0;R<=i;R++){let w=R/i,C=w*Math.PI*2,V=Math.sin(C),D=Math.cos(C);g.x=-I*D,g.y=M,g.z=I*V,o.push(g.x,g.y,g.z),m.set(-I*D,T,I*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(w+S,x)}if(y>0){let R=(y-1)*v;for(let w=0;w<i;w++){let C=R+w,V=R+w+1,D=y*v+w,O=y*v+w+1;a.push(C,V,D),a.push(V,O,D)}}}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},So=class s extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zr=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=n/2,g=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function y(){let M=new U,I=new U,T=0,x=(t-e)/n;for(let S=0;S<=r;S++){let R=[],w=S/r,C=w*(t-e)+e;for(let V=0;V<=i;V++){let D=V/i,O=D*l+o,X=Math.sin(O),ae=Math.cos(O);I.x=C*X,I.y=-w*n+m,I.z=C*ae,u.push(I.x,I.y,I.z),M.set(X,x,ae).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-w),R.push(p++)}v.push(R)}for(let S=0;S<i;S++)for(let R=0;R<r;R++){let w=v[R][S],C=v[R+1][S],V=v[R+1][S+1],D=v[R][S+1];(e>0||R!==0)&&(h.push(w,C,D),T+=3),(t>0||R!==r-1)&&(h.push(C,V,D),T+=3)}c.addGroup(g,T,0),g+=T}function b(M){let I=p,T=new Ee,x=new U,S=0,R=M===!0?e:t,w=M===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*w,0),f.push(0,w,0),d.push(.5,.5),p++;let C=p;for(let V=0;V<=i;V++){let O=V/i*l+o,X=Math.cos(O),ae=Math.sin(O);x.x=R*ae,x.y=m*w,x.z=R*X,u.push(x.x,x.y,x.z),f.push(0,w,0),T.x=X*.5+.5,T.y=ae*.5*w+.5,d.push(T.x,T.y),p++}for(let V=0;V<i;V++){let D=I+V,O=C+V;M===!0?h.push(O,O+1,D):h.push(O+1,O,D),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class s extends Zr{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let b=new U,M=new U,I=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],b),d(t[T+1],M),d(t[T+2],I),l(b,M,I,y)}function l(y,b,M,I){let T=I+1,x=[];for(let S=0;S<=T;S++){x[S]=[];let R=y.clone().lerp(M,S/T),w=b.clone().lerp(M,S/T),C=T-S;for(let V=0;V<=C;V++)V===0&&S===T?x[S][V]=R:x[S][V]=R.clone().lerp(w,V/C)}for(let S=0;S<T;S++)for(let R=0;R<2*(T-S)-1;R++){let w=Math.floor(R/2);R%2===0?(f(x[S][w+1]),f(x[S+1][w]),f(x[S][w])):(f(x[S][w+1]),f(x[S+1][w+1]),f(x[S+1][w]))}}function c(y){let b=new U;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=m(y)/2/Math.PI+.5,I=g(y)/Math.PI+.5;a.push(M,1-I)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let b=a[y+0],M=a[y+2],I=a[y+4],T=Math.max(b,M,I),x=Math.min(b,M,I);T>.9&&x<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,b){let M=y*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){let y=new U,b=new U,M=new U,I=new U,T=new Ee,x=new Ee,S=new Ee;for(let R=0,w=0;R<r.length;R+=9,w+=6){y.set(r[R+0],r[R+1],r[R+2]),b.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),T.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),S.set(a[w+4],a[w+5]),I.copy(y).add(b).add(M).divideScalar(3);let C=m(I);v(T,w+0,y,C),v(x,w+2,b,C),v(S,w+4,M,C)}}function v(y,b,M,I){I<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},bo=class s extends Wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},jc=new U,Qc=new U,Of=new U,eh=new us,wo=class extends rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Bs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=eh;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),eh.getNormal(Of),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let b=(y+1)%3,M=u[y],I=u[b],T=eh[h[y]],x=eh[h[b]],S=`${M}_${I}`,R=`${I}_${M}`,w=f.get(R);w?(Of.dot(w.normal)<=r&&(d.push(T.x,T.y,T.z),d.push(x.x,x.y,x.z)),f.set(R,null)):f.has(S)||f.set(S,{index0:c[y],index1:c[b],normal:Of.clone()})}}for(let p of f.values())if(p){let{index0:v,index1:m}=p;jc.fromBufferAttribute(o,v),Qc.fromBufferAttribute(o,m),d.push(jc.x,jc.y,jc.z),d.push(Qc.x,Qc.y,Qc.z)}this.setAttribute("position",new $e(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new at;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(st(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends In{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ao=class extends Xs{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var mm=new U,gm=new U,Bf=new qd,zf=new qd,kf=new qd,To=class extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(gm.subVectors(i[0],i[1]).add(i[0]),c=gm);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(mm.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=mm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Bf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),zf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),kf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),zf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),kf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Bf.calc(l),zf.calc(l),kf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xm(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function ox(s,e){let t=1-s;return t*t*e}function lx(s,e){return 2*(1-s)*s*e}function cx(s,e){return s*s*e}function ja(s,e,t,n){return ox(s,e)+lx(s,t)+cx(s,n)}function hx(s,e){let t=1-s;return t*t*t*e}function ux(s,e){let t=1-s;return 3*t*t*s*e}function fx(s,e){return 3*(1-s)*s*s*e}function dx(s,e){return s*s*s*e}function Qa(s,e,t,n,i){return hx(s,e)+ux(s,t)+fx(s,n)+dx(s,i)}var $r=class extends In{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qa(e,i.x,r.x,a.x,o.x),Qa(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends In{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qa(e,i.x,r.x,a.x,o.x),Qa(e,i.y,r.y,a.y,o.y),Qa(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kr=class extends In{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends In{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends In{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ja(e,i.x,r.x,a.x),ja(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends In{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ja(e,i.x,r.x,a.x),ja(e,i.y,r.y,a.y),ja(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ea=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(xm(o,l.x,c.x,h.x,u.x),xm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}},Lh=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:To,CubicBezierCurve:$r,CubicBezierCurve3:Eo,EllipseCurve:Xs,LineCurve:Kr,LineCurve3:Ro,QuadraticBezierCurve:jr,QuadraticBezierCurve3:Qr,SplineCurve:ea}),Co=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Lh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ps=class extends Co{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kr(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new jr(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new $r(this.currentPoint.clone(),new Ee(e,t),new Ee(n,i),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ea(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Xs(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ms=class extends ps{constructor(e){super(e),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ps().fromJSON(i))}return this}};function px(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=J0(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=_x(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let f=t;f<i;f+=t){let d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Io(r,a,t,o,l,c,0),a}function J0(s,e,t,n,i){let r;if(i===Ix(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=vm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=vm(a/n|0,s[a],s[a+1],r);return r&&ta(r,r.next)&&(Lo(r),r=r.next),r}function qs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(ta(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Lo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Io(s,e,t,n,i,r,a){if(!s)return;!a&&r&&wx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?gx(s,n,i,r):mx(s)){e.push(l.i,s.i,c.i),Lo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=xx(qs(s),e),Io(s,e,t,n,i,r,2)):a===2&&vx(s,e,t,n,i,r):Io(qs(s),e,t,n,i,r,1);break}}}function mx(s){let e=s.prev,t=s,n=s.next;if(Nt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Za(i,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Nt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=$f(d,p,e,t,n),y=$f(v,m,e,t,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=g&&M&&M.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Za(o,h,l,u,c,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Za(o,h,l,u,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==i&&b!==a&&Za(o,h,l,u,c,f,b.x,b.y)&&Nt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Za(o,h,l,u,c,f,M.x,M.y)&&Nt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function xx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ta(n,i)&&K0(n,t,t.next,i)&&Po(n,i)&&Po(i,n)&&(e.push(n.i,t.i,i.i),Lo(t),Lo(t.next),t=s=i),t=t.next}while(t!==s);return qs(t)}function vx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ex(a,o)){let l=j0(a,o);a=qs(a,a.next),l=qs(l,l.next),Io(a,e,t,n,i,r,0),Io(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function _x(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=J0(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Tx(c))}i.sort(yx);for(let r=0;r<i.length;r++)t=Mx(i[r],t);return t}function yx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Mx(s,e){let t=Sx(s,e);if(!t)return e;let n=j0(t,s);return qs(n,n.next),qs(t,t.next)}function Sx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(ta(s,t))return t;do{if(ta(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&$0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Po(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&bx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function bx(s,e){return Nt(s.prev,s,e.prev)<0&&Nt(e.next,s,s.next)<0}function wx(s,e,t,n){let i=s;do i.z===0&&(i.z=$f(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ax(i)}function Ax(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function $f(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Tx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function $0(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Za(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&$0(s,e,t,n,i,r,a,o)}function Ex(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Rx(s,e)&&(Po(s,e)&&Po(e,s)&&Cx(s,e)&&(Nt(s.prev,s,e.prev)||Nt(s,e.prev,e))||ta(s,e)&&Nt(s.prev,s,s.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ta(s,e){return s.x===e.x&&s.y===e.y}function K0(s,e,t,n){let i=nh(Nt(s,e,t)),r=nh(Nt(s,e,n)),a=nh(Nt(t,n,s)),o=nh(Nt(t,n,e));return!!(i!==r&&a!==o||i===0&&th(s,t,e)||r===0&&th(s,n,e)||a===0&&th(t,s,n)||o===0&&th(t,e,n))}function th(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function nh(s){return s>0?1:s<0?-1:0}function Rx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&K0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Po(s,e){return Nt(s.prev,s,s.next)<0?Nt(s,e,s.next)>=0&&Nt(s,s.prev,e)>=0:Nt(s,e,s.prev)<0||Nt(s,s.next,e)<0}function Cx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function j0(s,e){let t=Kf(s.i,s.x,s.y),n=Kf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function vm(s,e,t,n){let i=Kf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ix(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var jf=class{static triangulate(e,t,n=2){return px(e,t,n)}},Vn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];_m(e),ym(n,e);let a=e.length;t.forEach(_m);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,ym(n,t[l]);let o=jf.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _m(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ym(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Do=class s extends rt{constructor(e=new ms([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $e(i,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Px,b,M=!1,I,T,x,S;if(g){b=g.getSpacedPoints(h),M=!0,f=!1;let N=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(h,N),T=new U,x=new U,S=new U}f||(m=0,d=0,p=0,v=0);let R=o.extractPoints(c),w=R.shape,C=R.holes;!Vn.isClockWise(w)&&(w=w.reverse());for(let N=0,F=C.length;N<F;N++){let $=C[N];Vn.isClockWise($)&&(C[N]=$.reverse())}function D(N){let $=10000000000000001e-36,se=N[0];for(let ue=1;ue<=N.length;ue++){let ze=ue%N.length,Ne=N[ze],tt=Ne.x-se.x,lt=Ne.y-se.y,ht=tt*tt+lt*lt,Y=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(se.x),Math.abs(se.y)),Et=$*Y*Y;if(ht<=Et){N.splice(ze,1),ue--;continue}se=Ne}}D(w),C.forEach(D);let O=C.length,X=w;for(let N=0;N<O;N++){let F=C[N];w=w.concat(F)}function ae(N,F,$){return F||Qe("ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(F,$)}let Q=w.length;function pe(N,F,$){let se,ue,ze,Ne=N.x-F.x,tt=N.y-F.y,lt=$.x-N.x,ht=$.y-N.y,Y=Ne*Ne+tt*tt,Et=Ne*ht-tt*lt;if(Math.abs(Et)>Number.EPSILON){let ut=Math.sqrt(Y),qe=Math.sqrt(lt*lt+ht*ht),Ie=F.x-tt/ut,_t=F.y+Ne/ut,je=$.x-ht/qe,Ke=$.y+lt/qe,P=((je-Ie)*ht-(Ke-_t)*lt)/(Ne*ht-tt*lt);se=Ie+Ne*P-N.x,ue=_t+tt*P-N.y;let A=se*se+ue*ue;if(A<=2)return new Ee(se,ue);ze=Math.sqrt(A/2)}else{let ut=!1;Ne>Number.EPSILON?lt>Number.EPSILON&&(ut=!0):Ne<-Number.EPSILON?lt<-Number.EPSILON&&(ut=!0):Math.sign(tt)===Math.sign(ht)&&(ut=!0),ut?(se=-tt,ue=Ne,ze=Math.sqrt(Y)):(se=Ne,ue=tt,ze=Math.sqrt(Y/2))}return new Ee(se/ze,ue/ze)}let oe=[];for(let N=0,F=X.length,$=F-1,se=N+1;N<F;N++,$++,se++)$===F&&($=0),se===F&&(se=0),oe[N]=pe(X[N],X[$],X[se]);let ge=[],Pe,Ce=oe.concat();for(let N=0,F=O;N<F;N++){let $=C[N];Pe=[];for(let se=0,ue=$.length,ze=ue-1,Ne=se+1;se<ue;se++,ze++,Ne++)ze===ue&&(ze=0),Ne===ue&&(Ne=0),Pe[se]=pe($[se],$[ze],$[Ne]);ge.push(Pe),Ce=Ce.concat(Pe)}let fe;if(m===0)fe=Vn.triangulateShape(X,C);else{let N=[],F=[];for(let $=0;$<m;$++){let se=$/m,ue=d*Math.cos(se*Math.PI/2),ze=p*Math.sin(se*Math.PI/2)+v;for(let Ne=0,tt=X.length;Ne<tt;Ne++){let lt=ae(X[Ne],oe[Ne],ze);j(lt.x,lt.y,-ue),se===0&&N.push(lt)}for(let Ne=0,tt=O;Ne<tt;Ne++){let lt=C[Ne];Pe=ge[Ne];let ht=[];for(let Y=0,Et=lt.length;Y<Et;Y++){let ut=ae(lt[Y],Pe[Y],ze);j(ut.x,ut.y,-ue),se===0&&ht.push(ut)}se===0&&F.push(ht)}}fe=Vn.triangulateShape(N,F)}let Z=fe.length,ce=p+v;for(let N=0;N<Q;N++){let F=f?ae(w[N],Ce[N],ce):w[N];M?(x.copy(I.normals[0]).multiplyScalar(F.x),T.copy(I.binormals[0]).multiplyScalar(F.y),S.copy(b[0]).add(x).add(T),j(S.x,S.y,S.z)):j(F.x,F.y,0)}for(let N=1;N<=h;N++)for(let F=0;F<Q;F++){let $=f?ae(w[F],Ce[F],ce):w[F];M?(x.copy(I.normals[N]).multiplyScalar($.x),T.copy(I.binormals[N]).multiplyScalar($.y),S.copy(b[N]).add(x).add(T),j(S.x,S.y,S.z)):j($.x,$.y,u/h*N)}for(let N=m-1;N>=0;N--){let F=N/m,$=d*Math.cos(F*Math.PI/2),se=p*Math.sin(F*Math.PI/2)+v;for(let ue=0,ze=X.length;ue<ze;ue++){let Ne=ae(X[ue],oe[ue],se);j(Ne.x,Ne.y,u+$)}for(let ue=0,ze=C.length;ue<ze;ue++){let Ne=C[ue];Pe=ge[ue];for(let tt=0,lt=Ne.length;tt<lt;tt++){let ht=ae(Ne[tt],Pe[tt],se);M?j(ht.x,ht.y+b[h-1].y,b[h-1].x+$):j(ht.x,ht.y,u+$)}}}_e(),G();function _e(){let N=i.length/3;if(f){let F=0,$=Q*F;for(let se=0;se<Z;se++){let ue=fe[se];xe(ue[2]+$,ue[1]+$,ue[0]+$)}F=h+m*2,$=Q*F;for(let se=0;se<Z;se++){let ue=fe[se];xe(ue[0]+$,ue[1]+$,ue[2]+$)}}else{for(let F=0;F<Z;F++){let $=fe[F];xe($[2],$[1],$[0])}for(let F=0;F<Z;F++){let $=fe[F];xe($[0]+Q*h,$[1]+Q*h,$[2]+Q*h)}}n.addGroup(N,i.length/3-N,0)}function G(){let N=i.length/3,F=0;k(X,F),F+=X.length;for(let $=0,se=C.length;$<se;$++){let ue=C[$];k(ue,F),F+=ue.length}n.addGroup(N,i.length/3-N,1)}function k(N,F){let $=N.length;for(;--$>=0;){let se=$,ue=$-1;ue<0&&(ue=N.length-1);for(let ze=0,Ne=h+m*2;ze<Ne;ze++){let tt=Q*ze,lt=Q*(ze+1),ht=F+se+tt,Y=F+ue+tt,Et=F+ue+lt,ut=F+se+lt;he(ht,Y,Et,ut)}}}function j(N,F,$){l.push(N),l.push(F),l.push($)}function xe(N,F,$){me(N),me(F),me($);let se=i.length/3,ue=y.generateTopUV(n,i,se-3,se-2,se-1);de(ue[0]),de(ue[1]),de(ue[2])}function he(N,F,$,se){me(N),me(F),me(se),me(F),me($),me(se);let ue=i.length/3,ze=y.generateSideWallUV(n,i,ue-6,ue-3,ue-2,ue-1);de(ze[0]),de(ze[1]),de(ze[3]),de(ze[1]),de(ze[2]),de(ze[3])}function me(N){i.push(l[N*3+0]),i.push(l[N*3+1]),i.push(l[N*3+2])}function de(N){r.push(N.x),r.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Lx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Lh[i.type]().fromJSON(i)),new s(n,e.options)}},Px={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-u),new Ee(f,1-p),new Ee(v,1-g)]:[new Ee(o,1-l),new Ee(h,1-u),new Ee(d,1-p),new Ee(m,1-g)]}};function Lx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var No=class s extends Wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Uo=class s extends rt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,f=new Ee,d=new U,p=new U,v=new U,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=t;y++){let b=n+y*h*i,M=Math.sin(b),I=Math.cos(b);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*M,u.y=e[T].y,u.z=e[T].x*I,a.push(u.x,u.y,u.z),f.x=y/t,f.y=T/(e.length-1),o.push(f.x,f.y);let x=l[3*T+0]*M,S=l[3*T+1],R=l[3*T+0]*I;c.push(x,S,R)}}for(let y=0;y<t;y++)for(let b=0;b<e.length-1;b++){let M=b+y*e.length,I=M,T=M+e.length,x=M+e.length+1,S=M+1;r.push(I,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},na=class s extends Wi{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Xi=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let b=0;b<c;b++){let M=b*u-r;p.push(M,-y,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let b=y+c*g,M=y+c*(g+1),I=y+1+c*(g+1),T=y+1+c*g;d.push(b,M,T),d.push(M,I,T)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fo=class s extends rt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new U,p=new Ee;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=u*Math.cos(g),d.y=u*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let y=g+m,b=y,M=y+n+1,I=y+n+2,T=y+1;o.push(b,M,T),o.push(M,I,T)}}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oo=class s extends rt{constructor(e=new ms([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $e(i,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(a,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;Vn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Vn.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=Vn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],b=y[0]+u,M=y[1]+u,I=y[2]+u;n.push(b,M,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Dx(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function Dx(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ia=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,f=new U,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],b=g/n,M=a+b*o,I=e*Math.cos(M),T=Math.sqrt(e*e-I*I),x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let R=S/t,w=i+R*r;u.x=-T*Math.cos(w),u.y=I,u.z=T*Math.sin(w),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+x,1-b),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let b=h[g][y+1],M=h[g][y],I=h[g+1][y],T=h[g+1][y+1];(g!==0||a>0)&&d.push(b,M,T),(g!==n-1||l<Math.PI)&&d.push(M,I,T)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bo=class s extends Wi{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zo=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new U,d=new U,p=new U;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=i;g++){let y=g/i*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,y=(i+1)*(v-1)+m-1,b=(i+1)*(v-1)+m,M=(i+1)*v+m;l.push(g,y,M),l.push(y,b,M)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ko=class s extends rt{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new U,f=new U,d=new U,p=new U,v=new U,m=new U,g=new U;for(let b=0;b<=n;++b){let M=b/n*r*Math.PI*2;y(M,r,a,e,d),y(M+.01,r,a,e,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let I=0;I<=i;++I){let T=I/i*Math.PI*2,x=-t*Math.cos(T),S=t*Math.sin(T);u.x=d.x+(x*g.x+S*v.x),u.y=d.y+(x*g.y+S*v.y),u.z=d.z+(x*g.z+S*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(b/n),h.push(I/i)}}for(let b=1;b<=n;b++)for(let M=1;M<=i;M++){let I=(i+1)*(b-1)+(M-1),T=(i+1)*b+(M-1),x=(i+1)*b+M,S=(i+1)*(b-1)+M;o.push(I,T,S),o.push(T,x,S)}this.setIndex(o),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2));function y(b,M,I,T,x){let S=Math.cos(b),R=Math.sin(b),w=I/M*b,C=Math.cos(w);x.x=T*(2+C)*.5*S,x.y=T*(2+C)*R*.5,x.z=T*Math.sin(w)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Vo=class s extends rt{constructor(e=new Qr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,l=new U,c=new Ee,h=new U,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function v(){for(let b=0;b<t;b++)m(b);m(r===!1?t:0),y(),g()}function m(b){h=e.getPointAt(b/t,h);let M=a.normals[b],I=a.binormals[b];for(let T=0;T<=i;T++){let x=T/i*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+S*I.x,l.y=R*M.y+S*I.y,l.z=R*M.z+S*I.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let M=1;M<=i;M++){let I=(i+1)*(b-1)+(M-1),T=(i+1)*b+(M-1),x=(i+1)*b+M,S=(i+1)*(b-1)+M;p.push(I,T,S),p.push(T,x,S)}}function y(){for(let b=0;b<=t;b++)for(let M=0;M<=i;M++)c.x=b/t,c.y=M/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Lh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Go=class extends rt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new U,r=new U;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,v=Math.min(o.count,f+d);p<v;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),y=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,y),Mm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Mm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new $e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Mm(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Sm=Object.freeze({__proto__:null,BoxGeometry:ds,CapsuleGeometry:Mo,CircleGeometry:So,ConeGeometry:Jr,CylinderGeometry:Zr,DodecahedronGeometry:bo,EdgesGeometry:wo,ExtrudeGeometry:Do,IcosahedronGeometry:No,LatheGeometry:Uo,OctahedronGeometry:na,PlaneGeometry:Xi,PolyhedronGeometry:Wi,RingGeometry:Fo,ShapeGeometry:Oo,SphereGeometry:ia,TetrahedronGeometry:Bo,TorusGeometry:zo,TorusKnotGeometry:ko,TubeGeometry:Vo,WireframeGeometry:Go}),Ho=class extends Wt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ir(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(bm(i))i.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(bm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function mn(s){let e={};for(let t=0;t<s.length;t++){let n=ir(s[t]);for(let i in n)e[i]=n[i]}return e}function bm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Nx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Yd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Zd={clone:ir,merge:mn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Wt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(i.value);break;case"m4":this.uniforms[n].value=new at().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ra=class extends Wt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends ra{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xo=class extends Wt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qo=class extends Wt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yo=class extends Wt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Zo=class extends Wt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},aa=class extends Wt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oa=class extends Wt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Jo=class extends Wt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Je(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ai,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends tn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ei(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Cr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Q0(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Qf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function eg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}function Ox(s,e,t,n,i=30){let r=s.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<t||p>=n)){u.push(c.times[d]);for(let v=0;v<h;++v)f.push(c.values[d*h+v])}}u.length!==0&&(c.times=ei(u,c.times.constructor),c.values=ei(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function Bx(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,v;if(r<=o.times[0]){let g=h,y=u-h;v=o.values.slice(g,y)}else if(r>=o.times[p]){let g=p*u+h,y=g+u-h;v=o.values.slice(g,y)}else{let g=o.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new en().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let y=0;y<d;y+=4){let b=g*d+y;en.multiplyQuaternionsFlat(c.values,b,v,0,c.values,b)}else{let y=g*d+f,b=d-f*2;for(let M=0;M<b;++M)c.values[y+M]-=v[M]}}return s.blendMode=ku,s}var Dh=class{static convertArray(e,t){return ei(e,t)}static isTypedArray(e){return V0(e)}static hasTangents(e){return Cr(e)}static getKeyframeOrder(e){return Q0(e)}static sortedArray(e,t,n){return Qf(e,t,n)}static flattenJSON(e,t,n,i){eg(e,t,n,i)}static subclip(e,t,n,i,r=30){return Ox(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return Bx(e,t,n,i)}},qi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends qi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:as,endingEnd:as}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case os:r=e,o=2*t-n;break;case Nr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case os:a=e,l=2*n-t;break;case Nr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,m=v*p,g=-f*m+2*f*v-f*p,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,M=d*m-d*v;for(let I=0;I!==o;++I)r[I]=g*a[h+I]+y*a[c+I]+b*a[l+I]+M*a[u+I];return r}},la=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},jo=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends qi{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*f+p*2,y=u[g],b=u[g+1],M=e*f+p*2,I=h[M],T=h[M+1],x=kx(n,t,y,I,i);r[p]=tg(x,v,b,T,m)}return r}};function tg(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function zx(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function kx(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=tg(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=zx(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ei(t,this.TimeBufferType),this.values=ei(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ei(e.times,Array),values:ei(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Cr(e.settings)&&(n.settings={inTangents:ei(e.settings.inTangents,Array),outTangents:ei(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new la(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break;case ph:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return We("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Cr(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Cr(this.settings)&&(Am(this.settings.inTangents,e),Am(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&V0(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Cr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Am(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=oo;var Mi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Dr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}};ca.prototype.ValueTypeName="color";var Ys=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}};Ys.prototype.ValueTypeName="number";var el=class extends qi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zs=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Sn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Dr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Sn{constructor(e,t,n,i){super(e,t,n,i)}};ha.prototype.ValueTypeName="vector";var gs=class{constructor(e="",t=-1,n=[],i=nc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Q0(l);l=Qf(l,1,h),c=Qf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ys(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Vx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ys;case"vector":case"vector2":case"vector3":case"vector4":return ha;case"color":return ca;case"quaternion":return Zs;case"bool":case"boolean":return Mi;case"string":return Si}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Vx(s.type);if(s.times===void 0){let n=[],i=[];eg(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Cr(s.settings)&&(t.settings={inTangents:ei(s.settings.inTangents,Float32Array),outTangents:ei(s.settings.outTangents,Float32Array)}),t}var ti={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Tm(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Tm(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Tm(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ua=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new ua,an=class{constructor(e){this.manager=e!==void 0?e:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};an.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},ed=class extends Error{constructor(e,t){super(e),this.response=t}},Wn=class extends an{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:i});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&We("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:b,value:M})=>{if(b)g.close();else{v+=M.byteLength;let I=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let T=0,x=h.length;T<x;T++){let S=h[T];S.onProgress&&S.onProgress(I)}g.enqueue(M),y()}},b=>{g.error(b)})}}});return new Response(m)}else throw new ed(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{ti.add(`file:${e}`,c);let h=Oi[e];delete Oi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Nh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Wn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Qe(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=gs.parse(e[n]);t.push(i)}return t}},Uh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,a=[],o=new Ws,l=new Wn(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Dt),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=r.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+v]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=Dt),o.format=f.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},br=new WeakMap,xs=class extends an{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ti.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=br.get(a);u===void 0&&(u=[],br.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Or("img");function l(){h(),t&&t(this);let u=br.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}br.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),ti.remove(`image:${e}`);let f=br.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ti.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Fh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=new fs;r.colorSpace=vn;let a=new xs(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Oh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new yn,o=new Wn(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){i!==void 0?i(h):Qe(h);return}r._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new yn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:_n,e.wrapT=t.wrapT!==void 0?t.wrapT:_n,e.magFilter=t.magFilter!==void 0?t.magFilter:Dt,e.minFilter=t.minFilter!==void 0?t.minFilter:Dt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=wi),t.mipmapCount===1&&(e.minFilter=Dt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},fa=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=new Ft,a=new xs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ri=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tl=class extends ri{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vf=new at,Em=new U,Rm=new U,Js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Em.setFromMatrixPosition(e.matrixWorld),t.position.copy(Em),Rm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===ls||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ih=new U,sh=new en,vi=new U,$s=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ih,sh,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,sh,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ih,sh,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ih,sh,vi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ss=new U,Cm=new Ee,Im=new Ee,zt=class extends $s{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Cm,Im),t.subVectors(Im,Cm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends Js{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nl=class extends ri{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},nd=class extends Js{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends ri{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Yi=class extends $s{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends Js{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sl=class extends ri{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},rl=class extends ri{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},al=class extends ri{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},da=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new U)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},ol=class extends ri{constructor(e=new da,t=1){super(void 0,t),sn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Pm={},ll=class s extends an{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,a=new Wn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Qe(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:Ho,SpriteMaterial:Gr,RawShaderMaterial:sa,ShaderMaterial:nn,PointsMaterial:Xr,MeshPhysicalMaterial:Wo,MeshStandardMaterial:ra,MeshPhongMaterial:Xo,MeshToonMaterial:qo,MeshNormalMaterial:Yo,MeshLambertMaterial:Zo,MeshDepthMaterial:aa,MeshDistanceMaterial:oa,MeshBasicMaterial:Hn,MeshMatcapMaterial:Jo,LineDashedMaterial:$o,LineBasicMaterial:tn,Material:Wt,...Pm}[e],i;return n===void 0?(sn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new Wt):i=new n,i}static registerMaterial(e,t){Pm[e]=t}},pa=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},cl=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hl=class extends Vi{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},ul=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Wn(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Qe(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),y=Rr(m.type,g),b;return m.isInstancedInterleavedBuffer?b=new hl(y,m.stride,m.meshPerAttribute):b=new Vi(y,m.stride),b.uuid=m.uuid,m.usage!==void 0&&b.setUsage(m.usage),t[p]=b,b}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new cl:new rt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let d=Rr(o.type,o.array);a.setIndex(new mt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);v=new ii(m,p.itemSize,p.offset,p.normalized)}else{let m=Rr(p.type,p.array);p.isInstancedBufferAttribute?v=new Hi(m,p.itemSize,p.normalized,p.meshPerAttribute):v=new mt(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let m=0,g=p.length;m<g;m++){let y=p[m],b;if(y.isInterleavedBufferAttribute){let M=i(e.data,y.data);b=new ii(M,y.itemSize,y.offset,y.normalized)}else{let M=Rr(y.type,y.array);b=new mt(M,y.itemSize,y.normalized)}y.name!==void 0&&(b.name=y.name),y.usage!==void 0&&b.setUsage(y.usage),y.gpuType!==void 0&&(b.gpuType=y.gpuType),v.push(b)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let v=u[d],m=v.count===null?1/0:v.count;a.addGroup(v.start,m,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new Ht().fromJSON(f)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Gf={},Bh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,a=this.path===""?pa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new Wn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),Qe("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),Qe("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?pa.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new Wn(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Gf[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new ms().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new mo().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new ul;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in Sm?o=Sm[l.type].fromJSON(l,t):l.type in Gf?o=Gf[l.type].fromJSON(l,t):We(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new ll;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=gs.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Rr(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ua(t);r=new xs(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,v=f.length;p<v;p++){let m=f[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new yn(g.data,g.width,g.height)))}i[u.uuid]=new Nn(d)}else{let d=o(u.url);i[u.uuid]=new Nn(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Rr(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new xs(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new yn(p.data,p.width,p.height)))}n[l.uuid]=new Nn(h)}else{let h=await r(l.url);n[l.uuid]=new Nn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(We("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let i={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&We('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&We("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new fs,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new yn:h=new Ft,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Hx)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Lm),h.wrapT=n(o.wrap[1],Lm)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Dm)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Dm)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let a;function o(f){return t[f]===void 0&&We("ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,v=f.length;p<v;p++){let m=f[p];n[m]===void 0&&We("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[f]===void 0&&We("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&We("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":a=new hs,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Je(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new ho(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new co(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new zt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Yi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new rl(e.color,e.intensity);break;case"DirectionalLight":a=new sl(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new il(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new al(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new nl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new tl(e.color,e.groundColor,e.intensity);break;case"LightProbe":let f=new da().fromArray(e.sh);a=new ol(f,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new po(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Tt(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let d=e.count,p=e.instanceMatrix,v=e.instanceColor;a=new go(h,u,d),a.instanceMatrix=new Hi(new Float32Array(p.array),16),v!==void 0&&(a.instanceColor=new Hi(new Float32Array(v.array),v.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new xo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,y=null;return m.boundingBox!==void 0&&(g=new Zt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new Ht().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:y}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((m,g)=>m-g),a._availableGeometryIds=e.availableGeometryIds.slice().sort((m,g)=>m-g),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Ht().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Zt().fromJSON(e.boundingBox));break;case"LOD":a=new fo;break;case"Line":a=new si(o(e.geometry),l(e.material));break;case"LineLoop":a=new vo(o(e.geometry),l(e.material));break;case"LineSegments":a=new Un(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new _o(o(e.geometry),l(e.material));break;case"Sprite":a=new uo(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new kn;break;case"Bone":a=new Hr;break;default:a=new At}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new U().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],t,n,i,r))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let f=e.levels;for(let d=0;d<f.length;d++){let p=f[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?We("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new At}})}},Hx={UVMapping:vl,CubeReflectionMapping:Xn,CubeRefractionMapping:bi,EquirectangularReflectionMapping:er,EquirectangularRefractionMapping:tr},Lm={RepeatWrapping:Pr,ClampToEdgeWrapping:_n,MirroredRepeatWrapping:Lr},Dm={NearestFilter:Ct,NearestMipmapNearestFilter:va,NearestMipmapLinearFilter:_l,LinearFilter:Dt,LinearMipmapNearestFilter:Du,LinearMipmapLinearFilter:wi},Hf=new WeakMap,zh=class extends an{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&We("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&We("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ti.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Hf.has(a)===!0?(i&&i(Hf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Hf.set(l,c),ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rh,ma=class{static getContext(){return rh===void 0&&(rh=new(window.AudioContext||window.webkitAudioContext)),rh}static setContext(e){rh=e}},kh=class extends an{constructor(e){super(e)}load(e,t,n,i){let r=this,a=new Wn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=ma.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(f){t(f),r.manager.itemEnd(u)}).catch(function(f){o(f),r.manager.itemEnd(u)})}catch(c){o(c)}},n,i);function o(l){i?i(l):Qe(l),r.manager.itemError(e)}}},Nm=new at,Um=new at,Ls=new at,Vh=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new zt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new zt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Ls.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,a=t.near*Math.tan(Bs*t.fov*.5)/t.zoom,o,l;Um.elements[12]=-i,Nm.elements[12]=i,o=-a*t.aspect+r,l=a*t.aspect+r,Ls.elements[0]=2*t.near/(l-o),Ls.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Ls),o=-a*t.aspect-r,l=a*t.aspect-r,Ls.elements[0]=2*t.near/(l-o),Ls.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Ls)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Um),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Nm),this.cameraR.matrixWorldNeedsUpdate=!0}},wr=-90,Ar=1,Ks=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(wr,Ar,e,t);i.layers=this.layers,this.add(i);let r=new zt(wr,Ar,e,t);r.layers=this.layers,this.add(r);let a=new zt(wr,Ar,e,t);a.layers=this.layers,this.add(a);let o=new zt(wr,Ar,e,t);o.layers=this.layers,this.add(o);let l=new zt(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new zt(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ls)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wx(){this._document.hidden===!1&&this.reset()}var Ds=new U,Wf=new en,Xx=new U,Ns=new U,Us=new U,Gh=class extends At{constructor(){super(),this.type="AudioListener",this.context=ma.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Ds,Wf,Xx),Ns.set(0,0,-1).applyQuaternion(Wf),Us.set(0,1,0).applyQuaternion(Wf),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(Ds.x,n),t.positionY.linearRampToValueAtTime(Ds.y,n),t.positionZ.linearRampToValueAtTime(Ds.z,n),t.forwardX.linearRampToValueAtTime(Ns.x,n),t.forwardY.linearRampToValueAtTime(Ns.y,n),t.forwardZ.linearRampToValueAtTime(Ns.z,n),t.upX.linearRampToValueAtTime(Us.x,n),t.upY.linearRampToValueAtTime(Us.y,n),t.upZ.linearRampToValueAtTime(Us.z,n)}else t.setPosition(Ds.x,Ds.y,Ds.z),t.setOrientation(Ns.x,Ns.y,Ns.z,Us.x,Us.y,Us.z)}},pl=class extends At{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){We("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(We("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){We("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(We("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Fs=new U,Fm=new en,qx=new U,Os=new U,Hh=class extends pl{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Fs,Fm,qx),Os.set(0,0,1).applyQuaternion(Fm);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Fs.x,n),t.positionY.linearRampToValueAtTime(Fs.y,n),t.positionZ.linearRampToValueAtTime(Fs.z,n),t.orientationX.linearRampToValueAtTime(Os.x,n),t.orientationY.linearRampToValueAtTime(Os.y,n),t.orientationZ.linearRampToValueAtTime(Os.z,n)}else t.setPosition(Fs.x,Fs.y,Fs.z),t.setOrientation(Os.x,Os.y,Os.z)}},Wh=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},ml=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){en.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;en.multiplyQuaternionsFlat(e,a,e,t,e,n),en.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},$d="\\[\\]\\.:\\/",Yx=new RegExp("["+$d+"]","g"),Kd="[^"+$d+"]",Zx="[^"+$d.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",Kd),$x=/(WCOD+)?/.source.replace("WCOD",Zx),Kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kd),jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kd),Qx=new RegExp("^"+Jx+$x+Kx+jx+"$"),ev=["material","materials","bones","map"],ah=["__proto__","constructor","prototype"],sd=class{constructor(e,t,n){let i=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yx,"")}static parseTrackName(e){let t=Qx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ev.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(ah.includes(n)||ah.includes(t.objectIndex)||ah.includes(i)||ah.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=sd;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xh=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Yn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(f);for(let v=0,m=a;v!==m;++v)r[v].push(new wt(f,n[v],i[v]))}else if(p<c){o=e[p];let v=--c,m=e[v];t[m.uuid]=p,e[p]=m,t[d]=v,e[v]=f;for(let g=0,y=a;g!==y;++g){let b=r[g],M=b[v],I=b[p];b[p]=M,I===void 0&&(I=new wt(f,n[g],i[g])),b[v]=I}}else e[p]!==o&&Qe("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,p=i;d!==p;++d){let v=n[d],m=v[u],g=v[h];v[h]=m,v[u]=g}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let f=--r,d=e[f],p=--a,v=e[p];u!==f&&(t[d.uuid]=u),e[u]=d,f!==p&&(t[v.uuid]=f),e[f]=v,e.pop();for(let m=0,g=i;m!==g;++m){let y=n[m],b=y[f],M=y[p];y[u]=b,y[f]=M,y.pop()}}else{let f=--a,d=e[f];u!==f&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,v=i;p!==v;++p){let m=n[p];m[u]=m[f],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,a.push(e),o.push(t),r.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new wt(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},gl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:as,endingEnd:as};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case ku:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case nc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Dd;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===Pd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings,r=i.endingStart,a=i.endingEnd;if(n?(i.endingStart=os,i.endingEnd=os):(e?i.endingStart=this.zeroSlopeAtStart?os:as:i.endingStart=Nr,t?i.endingEnd=this.zeroSlopeAtEnd?os:as:i.endingEnd=Nr),i.endingStart!==r||i.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},tv=new Float32Array(1),qh=class extends Cn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let f=i[u],d=f.name,p=h.get(d);if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;p=new ml(wt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip.get(i);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;u.delete(f),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i.get(t);a===void 0&&(a=new Map,i.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(i),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(i)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new la(new Float32Array(2),new Float32Array(2),1,tv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?gs.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=nc),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new gl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?gs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(i)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}i.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Yh=class extends zr{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Vs(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(i)}},Zh=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},nv=0,Jh=class extends Cn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:nv++}),this.name="",this.usage=ic,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},$h=class{constructor(e,t,n,i,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Om=new at,Kh=class{constructor(e,t,n=0,i=1/0){this.ray=new Gi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Om),this}intersectObject(e,t=!0,n=[]){return rd(e,this,n,t),n.sort(Bm),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)rd(e[i],this,n,t);return n.sort(Bm),n}};function Bm(s,e){return s.distance-e.distance}function rd(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)rd(r[a],e,t,!0)}}var jh=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,We("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Qh=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},eu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},zm=new Ee,xl=class{constructor(e=new Ee(1/0,1/0),t=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},km=new U,oh=new U,Tr=new U,Er=new U,Xf=new U,iv=new U,sv=new U,nu=class{constructor(e=new U,t=new U){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){km.subVectors(e,this.start),oh.subVectors(this.end,this.start);let n=oh.dot(oh);if(n===0)return 0;let r=oh.dot(km)/n;return t&&(r=st(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=iv,n=sv){let i=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Tr.subVectors(c,o),Er.subVectors(h,l),Xf.subVectors(o,l);let u=Tr.dot(Tr),f=Er.dot(Er),d=Er.dot(Xf);if(u<=i&&f<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=i)r=0,a=d/f,a=st(a,0,1);else{let p=Tr.dot(Xf);if(f<=i)a=0,r=st(-p/u,0,1);else{let v=Tr.dot(Er),m=u*f-v*v;m!==0?r=st((v*d-p*f)/m,0,1):r=0,a=(v*r+d)/f,a<0?(a=0,r=st(-p/u,0,1)):a>1&&(a=1,r=st((v-p)/u,0,1))}}return t.copy(o).addScaledVector(Tr,r),n.copy(l).addScaledVector(Er,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Vm=new U,iu=class extends At{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new rt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new $e(i,3));let r=new tn({fog:!1,toneMapped:!1});this.cone=new Un(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Vm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Vm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},rs=new U,lh=new at,qf=new at,su=class extends Un{constructor(e){let t=ng(e),n=new rt,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new $e(i,3)),n.setAttribute("color",new $e(r,3));let a=new tn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Je(255),l=new Je(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");qf.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(lh.multiplyMatrices(qf,o.matrixWorld),rs.setFromMatrixPosition(lh),i.setXYZ(a,rs.x,rs.y,rs.z),lh.multiplyMatrices(qf,o.parent.matrixWorld),rs.setFromMatrixPosition(lh),i.setXYZ(a+1,rs.x,rs.y,rs.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ng(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...ng(s.children[t]));return e}var ru=class extends Tt{constructor(e,t,n){let i=new ia(t,4,2),r=new Hn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},rv=new U,Gm=new Je,Hm=new Je,au=class extends At{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new na(t);i.rotateY(Math.PI*.5),this.material=new Hn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new mt(a,3)),this.add(new Tt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Gm.copy(this.light.color),Hm.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Gm:Hm;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(rv.setFromMatrixPosition(this.light.matrixWorld).negate())}},ou=class extends Un{constructor(e=10,t=10,n=4473924,i=8947848){n=new Je(n),i=new Je(i);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=t;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=f===r?n:i;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new rt;h.setAttribute("position",new $e(l,3)),h.setAttribute("color",new $e(c,3));let u=new tn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},lu=class extends Un{constructor(e=10,t=16,n=8,i=64,r=4473924,a=8947848){r=new Je(r),a=new Je(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,p=Math.cos(f)*e;o.push(0,0,0),o.push(d,0,p);let v=u&1?r:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let f=u&1?r:a,d=e-e/n*u;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d;o.push(m,0,g),l.push(f.r,f.g,f.b),v=(p+1)/i*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d,o.push(m,0,g),l.push(f.r,f.g,f.b)}}let c=new rt;c.setAttribute("position",new $e(o,3)),c.setAttribute("color",new $e(l,3));let h=new tn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Wm=new U,ch=new U,Xm=new U,cu=class extends At{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new rt;i.setAttribute("position",new $e([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new tn({fog:!1,toneMapped:!1});this.lightPlane=new si(i,r),this.add(this.lightPlane),i=new rt,i.setAttribute("position",new $e([0,0,0,0,0,1],3)),this.targetLine=new si(i,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Wm.setFromMatrixPosition(this.light.matrixWorld),ch.setFromMatrixPosition(this.light.target.matrixWorld),Xm.subVectors(ch,Wm),this.lightPlane.lookAt(ch),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(ch),this.targetLine.scale.z=Xm.length()}},hh=new U,Ut=new $s,hu=class extends Un{constructor(e){let t=new rt,n=new tn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){i.push(0,0,0),r.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new $e(i,3)),t.setAttribute("color",new $e(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Je(16755200),h=new Je(16711680),u=new Je(43775),f=new Je(16777215),d=new Je(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,a;if(Ut.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Rn)r=-1,a=1;else if(this.camera.coordinateSystem===ls)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Bt("c",t,e,Ut,0,0,r),Bt("t",t,e,Ut,0,0,a),Bt("n1",t,e,Ut,-n,-i,r),Bt("n2",t,e,Ut,n,-i,r),Bt("n3",t,e,Ut,-n,i,r),Bt("n4",t,e,Ut,n,i,r),Bt("f1",t,e,Ut,-n,-i,a),Bt("f2",t,e,Ut,n,-i,a),Bt("f3",t,e,Ut,-n,i,a),Bt("f4",t,e,Ut,n,i,a),Bt("u1",t,e,Ut,n*.7,i*1.1,r),Bt("u2",t,e,Ut,-n*.7,i*1.1,r),Bt("u3",t,e,Ut,0,i*2,r),Bt("cf1",t,e,Ut,-n,0,a),Bt("cf2",t,e,Ut,n,0,a),Bt("cf3",t,e,Ut,0,-i,a),Bt("cf4",t,e,Ut,0,i,a),Bt("cn1",t,e,Ut,-n,0,r),Bt("cn2",t,e,Ut,n,0,r),Bt("cn3",t,e,Ut,0,-i,r),Bt("cn4",t,e,Ut,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Bt(s,e,t,n,i,r,a){hh.set(i,r,a).unproject(n);let o=e[s];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],hh.x,hh.y,hh.z)}}var uh=new Zt,uu=class extends Un{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new rt;r.setIndex(new mt(n,1)),r.setAttribute("position",new mt(i,3)),super(r,new tn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&uh.setFromObject(this.object),uh.isEmpty())return;let e=uh.min,t=uh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},fu=class extends Un{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new rt;r.setIndex(new mt(n,1)),r.setAttribute("position",new $e(i,3)),super(r,new tn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},du=class extends si{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new rt;a.setAttribute("position",new $e(r,3)),a.computeBoundingSphere(),super(a,new tn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new rt;l.setAttribute("position",new $e(o,3)),l.computeBoundingSphere(),this.add(new Tt(l,new Hn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},qm=new U,fh,Yf,pu=class extends At{constructor(e=new U(0,0,1),t=new U(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",fh===void 0&&(fh=new rt,fh.setAttribute("position",new $e([0,0,0,0,1,0],3)),Yf=new Jr(.5,1,5,1),Yf.translate(0,-.5,0)),this.position.copy(t),this.line=new si(fh,new tn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Tt(Yf,new Hn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{qm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(qm,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},mu=class extends Un{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new rt;i.setAttribute("position",new $e(t,3)),i.setAttribute("color",new $e(n,3));let r=new tn({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Je,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},gu=class{constructor(){this.type="ShapePath",this.color=new Je,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new ps,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,a){return this.currentPath.bezierCurveTo(e,t,n,i,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let f=0,d=u-1;f<u;d=f++){let p=c[f],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Ee);if(e(h,l))return h;let u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>u!=m.y>u){let g=v.x+(u-v.y)*(m.x-v.x)/(m.y-v.y);f.push(g)}}return f.length>1&&(f.sort((p,v)=>p-v),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(We('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Vn.area(c);if(h===0)continue;let u=new xl;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new ms;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new ps;h.curves=l.subPath.curves,c.holes.push(h)}return a}},xu=class extends Cn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},Bi=av();function av(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function ov(s){Math.abs(s)>65504&&We("DataUtils.toHalfFloat(): Value out of range."),s=st(s,-65504,65504),Bi.floatView[0]=s;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function lv(s){let e=s>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(s&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var vu=class{static toHalfFloat(e){return ov(e)}static fromHalfFloat(e){return lv(e)}};function cv(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function hv(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function uv(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Yu(s,e,t,n){let i=fv(n);switch(t){case Bu:return s*e;case bl:return s*e/i.components*i.byteLength;case _a:return s*e/i.components*i.byteLength;case Zi:return s*e*2/i.components*i.byteLength;case wl:return s*e*2/i.components*i.byteLength;case zu:return s*e*3/i.components*i.byteLength;case Mn:return s*e*4/i.components*i.byteLength;case Al:return s*e*4/i.components*i.byteLength;case ya:case Ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sa:case ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case El:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case Tl:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Il:case Pl:case Dl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ll:case wa:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $l:case Kl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Aa:case tc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fv(s){switch(s){case bn:case Nu:return{byteLength:1,components:1};case nr:case Uu:case qn:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Fn:case yl:case rn:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var _u=class{static contain(e,t){return cv(e,t)}static cover(e,t){return hv(e,t)}static fill(e){return uv(e)}static getByteLength(e,t,n,i){return Yu(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wg(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function dv(s){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(s.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ev=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ov=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,r_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,u_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,f_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,b_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,H_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,j_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ny=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ly=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,py=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,My=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ey=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ry=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ly=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ny=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Uy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,By=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ky=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:pv,alphahash_pars_fragment:mv,alphamap_fragment:gv,alphamap_pars_fragment:xv,alphatest_fragment:vv,alphatest_pars_fragment:_v,aomap_fragment:yv,aomap_pars_fragment:Mv,batching_pars_vertex:Sv,batching_vertex:bv,begin_vertex:wv,beginnormal_vertex:Av,bsdfs:Tv,iridescence_fragment:Ev,bumpmap_pars_fragment:Rv,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Iv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Lv,color_fragment:Dv,color_pars_fragment:Nv,color_pars_vertex:Uv,color_vertex:Fv,common:Ov,defaultnormal_vertex:Bv,displacementmap_pars_vertex:zv,displacementmap_vertex:kv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Gv,colorspace_fragment:Hv,colorspace_pars_fragment:Wv,envmap_fragment:Xv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Yv,envmap_pars_vertex:Zv,envmap_physical_pars_fragment:r_,envmap_vertex:Jv,fog_vertex:$v,fog_pars_vertex:Kv,fog_fragment:jv,fog_pars_fragment:Qv,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:a_,lights_toon_pars_fragment:o_,lights_phong_fragment:l_,lights_phong_pars_fragment:c_,lights_physical_fragment:h_,lights_physical_pars_fragment:u_,lights_fragment_begin:f_,lights_fragment_maps:d_,lights_fragment_end:p_,lightprobes_pars_fragment:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:v_,logdepthbuf_vertex:__,map_fragment:y_,map_pars_fragment:M_,map_particle_fragment:S_,map_particle_pars_fragment:b_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:A_,morphinstance_vertex:T_,morphcolor_vertex:E_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:I_,normal_fragment_begin:P_,normal_fragment_maps:L_,normal_pars_fragment:D_,normal_pars_vertex:N_,normal_vertex:U_,normalmap_pars_fragment:F_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:B_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:k_,opaque_fragment:V_,packing:G_,premultiplied_alpha_fragment:H_,project_vertex:W_,dithering_fragment:X_,dithering_pars_fragment:q_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:Z_,shadowmap_pars_fragment:J_,shadowmap_pars_vertex:$_,shadowmap_vertex:K_,shadowmask_pars_fragment:j_,skinbase_vertex:Q_,skinning_pars_vertex:ey,skinning_vertex:ty,skinnormal_vertex:ny,specularmap_fragment:iy,specularmap_pars_fragment:sy,tonemapping_fragment:ry,tonemapping_pars_fragment:ay,transmission_fragment:oy,transmission_pars_fragment:ly,uv_pars_fragment:cy,uv_pars_vertex:hy,uv_vertex:uy,worldpos_vertex:fy,background_vert:dy,background_frag:py,backgroundCube_vert:my,backgroundCube_frag:gy,cube_vert:xy,cube_frag:vy,depth_vert:_y,depth_frag:yy,distance_vert:My,distance_frag:Sy,equirect_vert:by,equirect_frag:wy,linedashed_vert:Ay,linedashed_frag:Ty,meshbasic_vert:Ey,meshbasic_frag:Ry,meshlambert_vert:Cy,meshlambert_frag:Iy,meshmatcap_vert:Py,meshmatcap_frag:Ly,meshnormal_vert:Dy,meshnormal_frag:Ny,meshphong_vert:Uy,meshphong_frag:Fy,meshphysical_vert:Oy,meshphysical_frag:By,meshtoon_vert:zy,meshtoon_frag:ky,points_vert:Vy,points_frag:Gy,shadow_vert:Hy,shadow_frag:Wy,sprite_vert:Xy,sprite_frag:qy},Ea=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new ds(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:vs});r.uniforms.tEquirect.value=t;let a=new Tt(i,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=Dt),new Ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},$u=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new Tt(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Xn||e.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ku(s,e,t){return new Ea(s,{minFilter:wi,generateMipmaps:e,type:qn,colorSpace:Ur,depthBuffer:t})}function Ra(s,e,t){return new nn({name:s,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:pn,blending:vs,depthTest:!1,depthWrite:!1})}function ig(s){return Ra(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sg(s){return Ra(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yy=256,rg=256,Zy=512,ep=class{constructor(e){this._cubeMapGenerator=new $u(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(sc(6/r),16),Yy),o=Math.min(2*a,rg),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ku(a,!1,!1),n.texture.minFilter=Dt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Xn||e.mapping===bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sc(i),rg),Zy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ku(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jy(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ye={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ci={basic:{uniforms:mn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:mn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:mn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:mn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:mn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Je(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:mn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:mn([Ye.points,Ye.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:mn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:mn([Ye.common,Ye.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:mn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:mn([Ye.sprite,Ye.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:mn([Ye.common,Ye.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:mn([Ye.lights,Ye.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ci.physical={uniforms:mn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Zu={r:0,b:0,g:0},$y=new at,Ag=new ot;Ag.set(-1,0,0,0,1,0,0,0,1);function Ky(s,e,t,n,i,r){let a=new Je(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Xn||x===bi||x===er||x===tr)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(I):T=e.get(T)}return T}function m(I){let T=I.background,x=d.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(I,x));let S=I.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==S){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new ep(s)),x.renderTarget=p.fromTexture(T,S,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(I){let T=!1,x=v(I);x===null?b(a,o):x&&x.isColor&&(b(x,1),T=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(I,T){let x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new Tt(new ds(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ir(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($y.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ag),c.material.toneMapped=pt.getTransfer(x.colorSpace)!==Mt,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new Xi(2,2),new nn({name:"BackgroundMaterial",uniforms:ir(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=pt.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function b(I,T){I.getRGB(Zu,Yd(s)),t.buffers.color.setClear(Zu.r,Zu.g,Zu.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(I,T=1){a.set(I),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,b(a,o)},render:g,addToRenderList:y,dispose:M}}function jy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(C,V,D,O,X){let ae=!1,Q=u(C,O,D,V);r!==Q&&(r=Q,c(r.object)),ae=d(C,O,D,X),ae&&p(C,O,D,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,M(C,V,D,O),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,V,D,O){let X=O.wireframe===!0,ae=n[V.id];ae===void 0&&(ae={},n[V.id]=ae);let Q=C.isInstancedMesh===!0?C.id:0,pe=ae[Q];pe===void 0&&(pe={},ae[Q]=pe);let oe=pe[D.id];oe===void 0&&(oe={},pe[D.id]=oe);let ge=oe[X];return ge===void 0&&(ge=f(l()),oe[X]=ge),ge}function f(C){let V=[],D=[],O=[];for(let X=0;X<t;X++)V[X]=0,D[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function d(C,V,D,O){let X=r.attributes,ae=V.attributes,Q=0,pe=D.getAttributes();for(let oe in pe)if(pe[oe].location>=0){let Pe=X[oe],Ce=ae[oe];if(Ce===void 0&&(oe==="instanceMatrix"&&C.instanceMatrix&&(Ce=C.instanceMatrix),oe==="instanceColor"&&C.instanceColor&&(Ce=C.instanceColor)),Pe===void 0||Pe.attribute!==Ce||Ce&&Pe.data!==Ce.data)return!0;Q++}return r.attributesNum!==Q||r.index!==O}function p(C,V,D,O){let X={},ae=V.attributes,Q=0,pe=D.getAttributes();for(let oe in pe)if(pe[oe].location>=0){let Pe=ae[oe];Pe===void 0&&(oe==="instanceMatrix"&&C.instanceMatrix&&(Pe=C.instanceMatrix),oe==="instanceColor"&&C.instanceColor&&(Pe=C.instanceColor));let Ce={};Ce.attribute=Pe,Pe&&Pe.data&&(Ce.data=Pe.data),X[oe]=Ce,Q++}r.attributes=X,r.attributesNum=Q,r.index=O}function v(){let C=r.newAttributes;for(let V=0,D=C.length;V<D;V++)C[V]=0}function m(C){g(C,0)}function g(C,V){let D=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;D[C]=1,O[C]===0&&(s.enableVertexAttribArray(C),O[C]=1),X[C]!==V&&(s.vertexAttribDivisor(C,V),X[C]=V)}function y(){let C=r.newAttributes,V=r.enabledAttributes;for(let D=0,O=V.length;D<O;D++)V[D]!==C[D]&&(s.disableVertexAttribArray(D),V[D]=0)}function b(C,V,D,O,X,ae,Q){Q===!0?s.vertexAttribIPointer(C,V,D,X,ae):s.vertexAttribPointer(C,V,D,O,X,ae)}function M(C,V,D,O){v();let X=O.attributes,ae=D.getAttributes(),Q=V.defaultAttributeValues;for(let pe in ae){let oe=ae[pe];if(oe.location>=0){let ge=X[pe];if(ge===void 0&&(pe==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),pe==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor)),ge!==void 0){let Pe=ge.normalized,Ce=ge.itemSize,fe=e.get(ge);if(fe===void 0)continue;let Z=fe.buffer,ce=fe.type,_e=fe.bytesPerElement,G=ce===s.INT||ce===s.UNSIGNED_INT||ge.gpuType===yl;if(ge.isInterleavedBufferAttribute){let k=ge.data,j=k.isInterleavedBuffer===!0?k.stride:k.itemSize,xe=ge.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let he=0;he<oe.locationSize;he++)g(oe.location+he,k.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let he=0;he<oe.locationSize;he++)m(oe.location+he);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let he=0;he<oe.locationSize;he++)b(oe.location+he,Ce/oe.locationSize,ce,Pe,j*_e,(xe+Ce/oe.locationSize*he)*_e,G)}else{if(ge.isInstancedBufferAttribute){for(let k=0;k<oe.locationSize;k++)g(oe.location+k,ge.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let k=0;k<oe.locationSize;k++)m(oe.location+k);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let k=0;k<oe.locationSize;k++)b(oe.location+k,Ce/oe.locationSize,ce,Pe,Ce*_e,Ce/oe.locationSize*k*_e,G)}}else if(Q!==void 0){let Pe=Q[pe];if(Pe!==void 0)switch(Pe.length){case 2:s.vertexAttrib2fv(oe.location,Pe);break;case 3:s.vertexAttrib3fv(oe.location,Pe);break;case 4:s.vertexAttrib4fv(oe.location,Pe);break;default:s.vertexAttrib1fv(oe.location,Pe)}}}}y()}function I(){R();for(let C in n){let V=n[C];for(let D in V){let O=V[D];for(let X in O){let ae=O[X];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete O[X]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let V=n[C.id];for(let D in V){let O=V[D];for(let X in O){let ae=O[X];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete O[X]}}delete n[C.id]}function x(C){for(let V in n){let D=n[V];for(let O in D){let X=D[O];if(X[C.id]===void 0)continue;let ae=X[C.id];for(let Q in ae)h(ae[Q].object),delete ae[Q];delete X[C.id]}}}function S(C){for(let V in n){let D=n[V],O=C.isInstancedMesh===!0?C.id:0,X=D[O];if(X!==void 0){for(let ae in X){let Q=X[ae];for(let pe in Q)h(Q[pe].object),delete Q[pe];delete X[ae]}delete D[O],Object.keys(D).length===0&&delete n[V]}}}function R(){w(),a=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Qy(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==Mn&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bn&&x!==rn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:I,samples:T}}function tM(s){let e=this,t=null,n=0,i=!1,r=!1,a=new zn,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,M=g.clippingState||null;l.value=M,M=h(p,f,b,d);for(let I=0;I!==b;++I)M[I]=t[I];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==v;++b,M+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var ag=256,nM=3,iM=20,Tg=256,Eg=16,sM=3,rM=new U,aM=new Je,oc=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $u(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=rM}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(aM));let m=new Ks(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,sc(e))}_fromTexture(e,t){e.mapping===Xn||e.mapping===bi?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ku(e,!1,!1),n=Math.log2(e)-nM;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ku(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oM(),this._integrationMaterial=lM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Eg);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-sM)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Tg*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cM());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function oM(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lM(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cM(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iM}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hM(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===er||d===tr)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Ea(p.height);return v.fromEquirectangularTexture(s,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===er||d===tr,v=d===Xn||d===bi;if(p||v){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new oc(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new oc(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===er?f.mapping=Xn:d===tr&&(f.mapping=bi),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function uM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&sn("WebGLRenderer: "+n+" extension not supported."),i}}}function fM(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)e.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,b=m.count>=65535?Vr:kr,M=new b(Math.ceil(y/3)*6,1),I=M.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,R=0;S<y;S+=3){let w=x[S+0],C=x[S+1],V=x[S+2];I[R++]=w,I[R++]=C,I[R++]=C,I[R++]=V,I[R++]=V,I[R++]=w}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let R=x+0,w=x+1,C=x+2;I[S++]=R,I[S++]=w,I[S++]=w,I[S++]=C,I[S++]=C,I[S++]=R}}M.version=g;let T=r.get(p);T&&e.remove(T),r.set(p,M)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in i){let v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function dM(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];t.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function pM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function mM(s,e,t){let n=new WeakMap,i=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let M=o.attributes.position.count*b,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let T=new Float32Array(M*I*4*u),x=new ks(T,M,I,u);x.type=rn,x.needsUpdate=!0;let S=b*4;for(let w=0;w<u;w++){let C=m[w],V=g[w],D=y[w],O=M*I*4*w;for(let X=0;X<C.count;X++){let ae=X*S;d===!0&&(i.fromBufferAttribute(C,X),T[O+ae+0]=i.x,T[O+ae+1]=i.y,T[O+ae+2]=i.z,T[O+ae+3]=0),p===!0&&(i.fromBufferAttribute(V,X),T[O+ae+4]=i.x,T[O+ae+5]=i.y,T[O+ae+6]=i.z,T[O+ae+7]=0),v===!0&&(i.fromBufferAttribute(D,X),T[O+ae+8]=i.x,T[O+ae+9]=i.y,T[O+ae+10]=i.z,T[O+ae+11]=D.itemSize===4?i.w:1)}}f={count:u,texture:x,size:new Ee(M,I)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function gM(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var xM={[Tu]:"LINEAR_TONE_MAPPING",[Eu]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Lu]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function vM(s,e,t,n,i,r){let a=new dn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let u=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Tt(h,u),d=new Yi(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,b=[],M=!1,I=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(T,x)}},this.setEffects=function(T){b=T,M=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&o===null&&(o=new dn(x,S,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(x,S,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&b.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new yi(x,S),r===!0&&(c.format=li,c.type=ys)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(x,S),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===oi&&b.length===0)return!1;if(y=x,x!==null){let S=x.width,R=x.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),S=(x-I)/1e3;I=x;let R=a,w=o;for(let C=0;C<b.length;C++){let V=b[C];V.enabled!==!1&&(V.render(T,w,R,S),V.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,u.defines={},pt.getTransfer(p)===Mt&&(u.defines.SRGB_TRANSFER="");let C=xM[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(y),T.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rg=new Ft,Cg=new yi(1,1),Ig=new qr(1),Pg=new ks,Lg=new Vs,Dg=new fs,og=[],lg=[],cg=new Float32Array(16),hg=new Float32Array(9),ug=new Float32Array(4);function Ca(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=og[i];if(r===void 0&&(r=new Float32Array(i),og[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function $t(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ju(s,e){let t=lg[e];t===void 0&&(t=new Int32Array(e),lg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function _M(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function yM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2fv(this.addr,e),$t(t,e)}}function MM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;s.uniform3fv(this.addr,e),$t(t,e)}}function SM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4fv(this.addr,e),$t(t,e)}}function bM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;ug.set(n),s.uniformMatrix2fv(this.addr,!1,ug),$t(t,n)}}function wM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;hg.set(n),s.uniformMatrix3fv(this.addr,!1,hg),$t(t,n)}}function AM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;cg.set(n),s.uniformMatrix4fv(this.addr,!1,cg),$t(t,n)}}function TM(s,e){let t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function EM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2iv(this.addr,e),$t(t,e)}}function RM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3iv(this.addr,e),$t(t,e)}}function CM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4iv(this.addr,e),$t(t,e)}}function IM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function PM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;s.uniform2uiv(this.addr,e),$t(t,e)}}function LM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;s.uniform3uiv(this.addr,e),$t(t,e)}}function DM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;s.uniform4uiv(this.addr,e),$t(t,e)}}function Qu(s){return s.version===0&&(s.compareFunction=Hu,s.needsUpdate=!0),s}function NM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Qu(Cg):r=Rg,t.setTexture2D(e||r,i)}function UM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Lg,i)}function FM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Qu(Ig):r=Dg,t.setTextureCube(e||r,i)}function OM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Pg,i)}function BM(s){switch(s){case 5126:return _M;case 35664:return yM;case 35665:return MM;case 35666:return SM;case 35674:return bM;case 35675:return wM;case 35676:return AM;case 5124:case 35670:return TM;case 35667:case 35671:return EM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return IM;case 36294:return PM;case 36295:return LM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return FM;case 36289:case 36303:case 36311:case 36292:return OM}}function zM(s,e){s.uniform1fv(this.addr,e)}function kM(s,e){let t=Ca(e,this.size,2);s.uniform2fv(this.addr,t)}function VM(s,e){let t=Ca(e,this.size,3);s.uniform3fv(this.addr,t)}function GM(s,e){let t=Ca(e,this.size,4);s.uniform4fv(this.addr,t)}function HM(s,e){let t=Ca(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function WM(s,e){let t=Ca(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function XM(s,e){let t=Ca(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function qM(s,e){s.uniform1iv(this.addr,e)}function YM(s,e){s.uniform2iv(this.addr,e)}function ZM(s,e){s.uniform3iv(this.addr,e)}function JM(s,e){s.uniform4iv(this.addr,e)}function $M(s,e){s.uniform1uiv(this.addr,e)}function KM(s,e){s.uniform2uiv(this.addr,e)}function jM(s,e){s.uniform3uiv(this.addr,e)}function QM(s,e){s.uniform4uiv(this.addr,e)}function e2(s,e,t){let n=this.cache,i=e.length,r=ju(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Qu(Cg):a=Rg;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function t2(s,e,t){let n=this.cache,i=e.length,r=ju(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Lg,r[a])}function n2(s,e,t){let n=this.cache,i=e.length,r=ju(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Qu(Ig):a=Dg;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function i2(s,e,t){let n=this.cache,i=e.length,r=ju(t,i);Jt(n,r)||(s.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Pg,r[a])}function s2(s){switch(s){case 5126:return zM;case 35664:return kM;case 35665:return VM;case 35666:return GM;case 35674:return HM;case 35675:return WM;case 35676:return XM;case 5124:case 35670:return qM;case 35667:case 35671:return YM;case 35668:case 35672:return ZM;case 35669:case 35673:return JM;case 5125:return $M;case 36294:return KM;case 36295:return jM;case 36296:return QM;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}var tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=BM(t.type)}},np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s2(t.type)}},ip=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},jd=/(\w+)(\])?(\[|\.)?/g;function fg(s,e){s.seq.push(e),s.map[e.id]=e}function r2(s,e,t){let n=s.name,i=n.length;for(jd.lastIndex=0;;){let r=jd.exec(n),a=jd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){fg(t,c===void 0?new tp(o,s,e):new np(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new ip(o),fg(t,u)),t=u}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);r2(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function dg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var a2=37297,o2=0;function l2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var pg=new ot;function c2(s){pt._getMatrix(pg,pt.workingColorSpace,s);let e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(s)){case Fr:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+l2(s.getShaderSource(e),o)}else return r}function h2(s,e){let t=c2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u2={[Tu]:"Linear",[Eu]:"Reinhard",[Ru]:"Cineon",[Cu]:"ACESFilmic",[Pu]:"AgX",[Lu]:"Neutral",[Iu]:"Custom"};function f2(s,e){let t=u2[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ju=new U;function d2(){pt.getLuminanceCoefficients(Ju);let s=Ju.x.toFixed(4),e=Ju.y.toFixed(4),t=Ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function m2(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g2(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ac(s){return s!==""}function gg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x2=/^[ \t]*#include +<([\w\d./]+)>/gm;function sp(s){return s.replace(x2,v2)}function v2(s,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sp(t)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(s){return s.replace(_2,y2)}function y2(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _g(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var M2={[ga]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function S2(s){return M2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b2={[bi]:"ENVMAP_MODE_REFRACTION"};function w2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":b2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A2={[xa]:"ENVMAP_BLENDING_MULTIPLY",[Rd]:"ENVMAP_BLENDING_MIX",[Cd]:"ENVMAP_BLENDING_ADD"};function T2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":A2[s.combine]||"ENVMAP_BLENDING_NONE"}function E2(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=S2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=w2(t),u=T2(t),f=p2(t),d=m2(r),p=i.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ac).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ac).join(`
`),m.length>0&&(m+=`
`)):(v=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),m=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?dt.tonemapping_pars_fragment:"",t.toneMapping!==oi?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,h2("linearToOutputTexel",t.outputColorSpace),d2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ac).join(`
`)),a=sp(a),a=gg(a,t),a=xg(a,t),o=sp(o),o=gg(o,t),o=xg(o,t),a=vg(a),o=vg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,b=g+m+o,M=dg(i,i.VERTEX_SHADER,y),I=dg(i,i.FRAGMENT_SHADER,b);i.attachShader(p,M),i.attachShader(p,I),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(w){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(p)||"",V=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(I)||"",O=C.trim(),X=V.trim(),ae=D.trim(),Q=!0,pe=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,I);else{let oe=mg(i,M,"vertex"),ge=mg(i,I,"fragment");Qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+oe+`
`+ge)}else O!==""?We("WebGLProgram: Program Info Log:",O):(X===""||ae==="")&&(pe=!1);pe&&(w.diagnostics={runnable:Q,programLog:O,vertexShader:{log:X,prefix:v},fragmentShader:{log:ae,prefix:m}})}i.deleteShader(M),i.deleteShader(I),x=new Ta(i,p),S=g2(i,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(p,a2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=I,this}var R2=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ap(e),t.set(e,n)),n}},ap=class{constructor(e){this.id=R2++,this.code=e,this.usedTimes=0}};function C2(s){return s===Zi||s===wa||s===Aa}function I2(s,e,t,n,i,r){let a=new Gs,o=new rp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,R,w,C,V){let D=w.fog,O=C.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=e.get(x.envMap||X,ae),pe=f[x.type],oe=n.precision;x.precision!==null&&(oe=n.getMaxPrecision(x.precision),oe!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",oe,"instead."));let ge=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Pe=ge!==void 0?ge.length:0,Ce=0;O.morphAttributes.position!==void 0&&(Ce=1),O.morphAttributes.normal!==void 0&&(Ce=2),O.morphAttributes.color!==void 0&&(Ce=3);let fe,Z,ce,_e;if(pe){let Ue=ci[pe];fe=Ue.vertexShader,Z=Ue.fragmentShader}else{fe=x.vertexShader,Z=x.fragmentShader;let Ue=o.getVertexShaderStage(x),et=o.getFragmentShaderStage(x);o.update(x,Ue,et),ce=Ue.id,_e=et.id}let G=s.getRenderTarget(),k=s.state.buffers.depth.getReversed(),j=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,he=!!x.map,me=!!x.matcap,de=!!Q,N=de&&Q.isPMREMTexture===!0,F=!!x.aoMap,$=!!x.lightMap,se=!!x.bumpMap&&x.wireframe===!1,ue=!!x.normalMap,ze=!!x.displacementMap,Ne=!!x.emissiveMap,tt=!!x.metalnessMap,lt=!!x.roughnessMap,ht=x.anisotropy>0,Y=x.clearcoat>0,Et=x.diffuseRoughness>0,ut=x.dispersion>0,qe=x.retroreflectivity>0,Ie=x.iridescence>0,_t=x.sheen>0,je=x.transmission>0,Ke=ht&&!!x.anisotropyMap,P=Y&&!!x.clearcoatMap,A=Y&&!!x.clearcoatNormalMap,te=Y&&!!x.clearcoatRoughnessMap,Te=Et&&!!x.diffuseRoughnessMap,Se=Ie&&!!x.iridescenceMap,Le=Ie&&!!x.iridescenceThicknessMap,Fe=_t&&!!x.sheenColorMap,ve=_t&&!!x.sheenRoughnessMap,Me=!!x.specularMap,De=!!x.specularColorMap,J=!!x.specularIntensityMap,E=je&&!!x.transmissionMap,z=je&&!!x.thicknessMap,ee=!!x.gradientMap,le=!!x.alphaMap,be=x.alphaTest>0,we=!!x.alphaHash,Xe=!!x.extensions,ye=oi;x.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ye=s.toneMapping);let nt=N?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Oe={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:Z,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:oe,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:j,instancingColor:j&&C.instanceColor!==null,instancingMorph:j&&C.morphTexture!==null,outputColorSpace:G===null?s.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:me,envMap:de,envMapMode:de&&Q.mapping,envMapPMREM:N,envMapMaxLod:N?nt.length-1:null,envMapSize:N?nt[0].width:null,aoMap:F,lightMap:$,bumpMap:se,normalMap:ue,displacementMap:ze,emissiveMap:Ne,normalMapObjectSpace:ue&&x.normalMapType===Ud,normalMapTangentSpace:ue&&x.normalMapType===Ai,packedNormalMap:ue&&x.normalMapType===Ai&&C2(x.normalMap.format),metalnessMap:tt,roughnessMap:lt,anisotropy:ht,anisotropyMap:Ke,clearcoat:Y,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:te,diffuseRoughness:Et,diffuseRoughnessMap:Te,dispersion:ut,retroreflection:qe,iridescence:Ie,iridescenceMap:Se,iridescenceThicknessMap:Le,sheen:_t,sheenColorMap:Fe,sheenRoughnessMap:ve,specularMap:Me,specularColorMap:De,specularIntensityMap:J,transmission:je,transmissionMap:E,thicknessMap:z,gradientMap:ee,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:be,alphaHash:we,combine:x.combine,mapUv:he&&d(x.map.channel),aoMapUv:F&&d(x.aoMap.channel),lightMapUv:$&&d(x.lightMap.channel),bumpMapUv:se&&d(x.bumpMap.channel),normalMapUv:ue&&d(x.normalMap.channel),displacementMapUv:ze&&d(x.displacementMap.channel),emissiveMapUv:Ne&&d(x.emissiveMap.channel),metalnessMapUv:tt&&d(x.metalnessMap.channel),roughnessMapUv:lt&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ve&&d(x.sheenRoughnessMap.channel),specularMapUv:Me&&d(x.specularMap.channel),specularColorMapUv:De&&d(x.specularColorMap.channel),specularIntensityMapUv:J&&d(x.specularIntensityMap.channel),transmissionMapUv:E&&d(x.transmissionMap.channel),thicknessMapUv:z&&d(x.thicknessMap.channel),alphaMapUv:le&&d(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ue||ht),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!O.attributes.uv&&(he||le),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:k,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&pt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&pt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=f[x.type],R;if(S){let w=ci[S];R=Zd.clone(w.uniforms)}else R=x.uniforms;return R}function b(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new E2(s,S,x,i),c.push(R),h.set(S,R)),R}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:T}}function P2(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function L2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function yg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Mg(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let y=s[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let b=o(f,d,p,v,m,g);p.transmission>0?n.push(b):p.transparent===!0?i.push(b):t.push(b)}function c(f,d,p,v,m,g){let y=o(f,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?i.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||L2),n.length>1&&n.sort(d||yg),i.length>1&&i.sort(d||yg)}function u(){for(let f=e,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function D2(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Mg,s.set(n,[a])):i>=r.length?(a=new Mg,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function N2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Je};break;case"SpotLight":t={position:new U,direction:new U,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function U2(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var F2=0;function O2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function B2(s){let e=new N2,t=U2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,r=new at,a=new at;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,y=0,b=0,M=0,I=0,T=0,x=0,S=0,R=0;c.sort(O2);for(let C=0,V=c.length;C<V;C++){let D=c[C],O=D.color,X=D.intensity,ae=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zi?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*X,u+=O.g*X,f+=O.b*X;else if(D.isSunLight){let pe=e.get(D);if(pe.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,ge=t.get(D);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[p]=ge,n.sunShadowMap[p]=Q;let Pe=oe.getViewportCount();for(let Ce=0;Ce<Pe;Ce++)n.sunShadowMatrix[v+Ce]=oe.getMatrix(Ce),n.sunShadowCascade[v+Ce]=oe._cascadeData[Ce];v+=Pe,p++}n.sun[d]=pe,d++}else if(D.isDirectionalLight){let pe=e.get(D);if(pe.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let oe=D.shadow,ge=t.get(D);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,n.directionalShadow[m]=ge,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=D.shadow.matrix,I++}n.directional[m]=pe,m++}else if(D.isSpotLight){let pe=e.get(D);pe.position.setFromMatrixPosition(D.matrixWorld),pe.color.copy(O).multiplyScalar(X),pe.distance=ae,pe.coneCos=Math.cos(D.angle),pe.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),pe.decay=D.decay,n.spot[y]=pe;let oe=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,oe.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=oe.matrix,D.castShadow){let ge=t.get(D);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,n.spotShadow[y]=ge,n.spotShadowMap[y]=Q,x++}y++}else if(D.isRectAreaLight){let pe=e.get(D);pe.color.copy(O).multiplyScalar(X),pe.halfWidth.set(D.width*.5,0,0),pe.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=pe,b++}else if(D.isPointLight){let pe=e.get(D);if(pe.color.copy(D.color).multiplyScalar(D.intensity),pe.distance=D.distance,pe.decay=D.decay,D.castShadow){let oe=D.shadow,ge=t.get(D);ge.shadowIntensity=oe.intensity,ge.shadowBias=oe.bias,ge.shadowNormalBias=oe.normalBias,ge.shadowRadius=oe.radius,ge.shadowMapSize=oe.mapSize,ge.shadowCameraNear=oe.camera.near,ge.shadowCameraFar=oe.camera.far,n.pointShadow[g]=ge,n.pointShadowMap[g]=Q,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=pe,g++}else if(D.isHemisphereLight){let pe=e.get(D);pe.skyColor.copy(D.color).multiplyScalar(X),pe.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[M]=pe,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.sunLength!==d||w.directionalLength!==m||w.pointLength!==g||w.spotLength!==y||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==I||w.numPointShadows!==T||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,w.sunLength=d,w.directionalLength=m,w.pointLength=g,w.spotLength=y,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=I,w.numPointShadows=T,w.numSpotShadows=x,w.numSpotMaps=S,n.version=F2++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let M=c[y];if(M.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(g),f++}else if(M.isSpotLight){let I=n.spot[p];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let I=n.rectArea[v];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Sg(s){let e=new B2(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function z2(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Sg(s),e.set(i,[o])):r>=a.length?(o=new Sg(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,G2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],H2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bg=new at,rc=new U,Qd=new U;function W2(s,e,t){let n=new _i,i=new Ee,r=new Ee,a=new gt,o=new aa,l=new oa,c={},h=t.maxTextureSize,u={[ai]:pn,[pn]:ai,[on]:on},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:k2,fragmentShader:V2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new rt;p.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let g=this.type;this.render=function(T,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===cd&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let R=s.getRenderTarget(),w=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),V=s.state;V.setBlending(vs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(X=>X.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,X=T.length;O<X;O++){let ae=T[O],Q=ae.shadow;if(Q===void 0){We("WebGLShadowMap:",ae,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let pe=Q.getFrameExtents();i.multiply(pe),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/pe.x),i.x=r.x*pe.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/pe.y),i.y=r.y*pe.y,Q.mapSize.y=r.y));let oe=s.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=oe,Q.map===null||D===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===js){if(ae.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new dn(i.x,i.y,{format:Zi,type:qn,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),Q.map.texture.name=ae.name+".shadowMap",Q.map.depthTexture=new yi(i.x,i.y,rn),Q.map.depthTexture.name=ae.name+".shadowMapDepth",Q.map.depthTexture.format=ni,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ct,Q.map.depthTexture.magFilter=Ct}else ae.isPointLight?(Q.map=new Ea(i.x),Q.map.depthTexture=new qr(i.x,Fn)):(Q.map=new dn(i.x,i.y),Q.map.depthTexture=new yi(i.x,i.y,Fn)),Q.map.depthTexture.name=ae.name+".shadowMap",Q.map.depthTexture.format=ni,this.type===ga?(Q.map.depthTexture.compareFunction=oe?Gu:Vu,Q.map.depthTexture.minFilter=Dt,Q.map.depthTexture.magFilter=Dt):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ct,Q.map.depthTexture.magFilter=Ct);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==i.x||Q.map.height!==i.y)&&Q.map.setSize(i.x,i.y);let ge=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ae.isPointLight!==!0&&Q.updateMatrices(ae,S);let Pe=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:S.layers;for(let Ce=0;Ce<ge;Ce++){let fe=Q.getCamera(Ce);if(ae.isPointLight){let Z=Q.camera,ce=Q.matrix,_e=ae.distance||Z.far;_e!==Z.far&&(Z.far=_e,Z.updateProjectionMatrix()),rc.setFromMatrixPosition(ae.matrixWorld),Z.position.copy(rc),Qd.copy(Z.position),Qd.add(G2[Ce]),Z.up.copy(H2[Ce]),Z.lookAt(Qd),Z.updateMatrixWorld(),ce.makeTranslation(-rc.x,-rc.y,-rc.z),bg.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(bg,Z.coordinateSystem,Z.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)s.setRenderTarget(Q.map,Ce),s.clear();else{Ce===0&&(s.setRenderTarget(Q.map),s.clear());let Z=Q.getViewport(Ce);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),V.viewport(a)}n=Q.getFrustum(Ce),M(x,S,fe,ae,Pe,this.type)}Q.isPointLightShadow!==!0&&this.type===js&&y(Q,S),Q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,w,C)};function y(T,x){let S=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new dn(i.x,i.y,{format:Zi,type:qn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,S,d,v,null)}function b(T,x,S,R){let w=null,C=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)w=C;else if(w=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=w.uuid,D=x.uuid,O=c[V];O===void 0&&(O={},c[V]=O);let X=O[D];X===void 0&&(X=w.clone(),O[D]=X,x.addEventListener("dispose",I)),w=X}if(w.visible=x.visible,w.wireframe=x.wireframe,R===js?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let V=s.properties.get(w);V.light=S}return w}function M(T,x,S,R,w,C){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===js)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let O=e.update(T),X=T.material;if(Array.isArray(X)){let ae=O.groups;for(let Q=0,pe=ae.length;Q<pe;Q++){let oe=ae[Q],ge=X[oe.materialIndex];if(ge&&ge.visible){let Pe=b(T,ge,R,C);T.onBeforeShadow(s,T,x,S,O,Pe,oe),s.renderBufferDirect(S,null,O,Pe,T,oe),T.onAfterShadow(s,T,x,S,O,Pe,oe)}}}else if(X.visible){let ae=b(T,X,R,C);T.onBeforeShadow(s,T,x,S,O,ae,null),s.renderBufferDirect(S,null,O,ae,T,null),T.onAfterShadow(s,T,x,S,O,ae,null)}}let D=T.children;for(let O=0,X=D.length;O<X;O++)M(D[O],x,S,R,w,C)}function I(T){T.target.removeEventListener("dispose",I);for(let S in c){let R=c[S],w=T.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function X2(s,e){function t(){let E=!1,z=new gt,ee=null,le=new gt(0,0,0,0);return{setMask:function(be){ee!==be&&!E&&(s.colorMask(be,be,be,be),ee=be)},setLocked:function(be){E=be},setClear:function(be,we,Xe,ye,nt){nt===!0&&(be*=ye,we*=ye,Xe*=ye),z.set(be,we,Xe,ye),le.equals(z)===!1&&(s.clearColor(be,we,Xe,ye),le.copy(z))},reset:function(){E=!1,ee=null,le.set(-1,0,0,0)}}}function n(){let E=!1,z=!1,ee=null,le=null,be=null;return{setReversed:function(we){if(z!==we){let Xe=e.get("EXT_clip_control");we?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),z=we;let ye=be;be=null,this.setClear(ye)}},getReversed:function(){return z},setTest:function(we){we?k(s.DEPTH_TEST):j(s.DEPTH_TEST)},setMask:function(we){ee!==we&&!E&&(s.depthMask(we),ee=we)},setFunc:function(we){if(z&&(we=q0[we]),le!==we){switch(we){case eo:s.depthFunc(s.NEVER);break;case to:s.depthFunc(s.ALWAYS);break;case no:s.depthFunc(s.LESS);break;case ki:s.depthFunc(s.LEQUAL);break;case io:s.depthFunc(s.EQUAL);break;case so:s.depthFunc(s.GEQUAL);break;case ro:s.depthFunc(s.GREATER);break;case ao:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}le=we}},setLocked:function(we){E=we},setClear:function(we){be!==we&&(be=we,z&&(we=1-we),s.clearDepth(we))},reset:function(){E=!1,ee=null,le=null,be=null,z=!1}}}function i(){let E=!1,z=null,ee=null,le=null,be=null,we=null,Xe=null,ye=null,nt=null;return{setTest:function(Oe){E||(Oe?k(s.STENCIL_TEST):j(s.STENCIL_TEST))},setMask:function(Oe){z!==Oe&&!E&&(s.stencilMask(Oe),z=Oe)},setFunc:function(Oe,Ue,et){(ee!==Oe||le!==Ue||be!==et)&&(s.stencilFunc(Oe,Ue,et),ee=Oe,le=Ue,be=et)},setOp:function(Oe,Ue,et){(we!==Oe||Xe!==Ue||ye!==et)&&(s.stencilOp(Oe,Ue,et),we=Oe,Xe=Ue,ye=et)},setLocked:function(Oe){E=Oe},setClear:function(Oe){nt!==Oe&&(s.clearStencil(Oe),nt=Oe)},reset:function(){E=!1,z=null,ee=null,le=null,be=null,we=null,Xe=null,ye=null,nt=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,b=null,M=null,I=null,T=null,x=null,S=new Je(0,0,0),R=0,w=!1,C=null,V=null,D=null,O=null,X=null,ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pe=0,oe=s.getParameter(s.VERSION);oe.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(oe)[1]),Q=pe>=1):oe.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),Q=pe>=2);let ge=null,Pe={},Ce=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),Z=new gt().fromArray(Ce),ce=new gt().fromArray(fe);function _e(E,z,ee,le){let be=new Uint8Array(4),we=s.createTexture();s.bindTexture(E,we),s.texParameteri(E,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(E,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<ee;Xe++)E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY?s.texImage3D(z,0,s.RGBA,1,1,le,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(z+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return we}let G={};G[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),G[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),G[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(s.DEPTH_TEST),a.setFunc(ki),ue(!1),ze(yu),k(s.CULL_FACE),$(vs);function k(E){h[E]!==!0&&(s.enable(E),h[E]=!0)}function j(E){h[E]!==!1&&(s.disable(E),h[E]=!1)}function xe(E,z){return E===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===z&&f[s.READ_FRAMEBUFFER]===z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,z),f[s.DRAW_FRAMEBUFFER]=z,f[s.READ_FRAMEBUFFER]=z,!0):f[E]===z?!1:(s.bindFramebuffer(E,z),f[E]=z,!0)}function he(E){return E===s.FRAMEBUFFER&&(E=s.DRAW_FRAMEBUFFER),f[E]||null}function me(E,z){let ee=p,le=!1;if(E){ee=d.get(z),ee===void 0&&(ee=[],d.set(z,ee));let be=E.textures;if(ee.length!==be.length||ee[0]!==s.COLOR_ATTACHMENT0){for(let we=0,Xe=be.length;we<Xe;we++)ee[we]=s.COLOR_ATTACHMENT0+we;ee.length=be.length,le=!0}}else ee[0]!==s.BACK&&(ee[0]=s.BACK,le=!0);le&&s.drawBuffers(ee)}function de(E){return v!==E?(s.useProgram(E),v=E,!0):!1}let N={[_s]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[fd]:s.FUNC_REVERSE_SUBTRACT};N[dd]=s.MIN,N[pd]=s.MAX;let F={[md]:s.ZERO,[gd]:s.ONE,[xd]:s.SRC_COLOR,[wu]:s.SRC_ALPHA,[bd]:s.SRC_ALPHA_SATURATE,[Md]:s.DST_COLOR,[_d]:s.DST_ALPHA,[vd]:s.ONE_MINUS_SRC_COLOR,[Au]:s.ONE_MINUS_SRC_ALPHA,[Sd]:s.ONE_MINUS_DST_COLOR,[yd]:s.ONE_MINUS_DST_ALPHA,[wd]:s.CONSTANT_COLOR,[Ad]:s.ONE_MINUS_CONSTANT_COLOR,[Td]:s.CONSTANT_ALPHA,[Ed]:s.ONE_MINUS_CONSTANT_ALPHA};function $(E,z,ee,le,be,we,Xe,ye,nt,Oe){if(E===vs){m===!0&&(j(s.BLEND),m=!1);return}if(m===!1&&(k(s.BLEND),m=!0),E!==hd){if(E!==g||Oe!==w){if((y!==_s||I!==_s)&&(s.blendEquation(s.FUNC_ADD),y=_s,I=_s),Oe)switch(E){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mu:s.blendFunc(s.ONE,s.ONE);break;case Su:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qe("WebGLState: Invalid blending: ",E);break}else switch(E){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Su:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",E);break}b=null,M=null,T=null,x=null,S.set(0,0,0),R=0,g=E,w=Oe}return}be=be||z,we=we||ee,Xe=Xe||le,(z!==y||be!==I)&&(s.blendEquationSeparate(N[z],N[be]),y=z,I=be),(ee!==b||le!==M||we!==T||Xe!==x)&&(s.blendFuncSeparate(F[ee],F[le],F[we],F[Xe]),b=ee,M=le,T=we,x=Xe),(ye.equals(S)===!1||nt!==R)&&(s.blendColor(ye.r,ye.g,ye.b,nt),S.copy(ye),R=nt),g=E,w=!1}function se(E,z){E.side===on?j(s.CULL_FACE):k(s.CULL_FACE);let ee=E.side===pn;z&&(ee=!ee),ue(ee),E.blending===Qs&&E.transparent===!1?$(vs):$(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let le=E.stencilWrite;o.setTest(le),le&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),tt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?k(s.SAMPLE_ALPHA_TO_COVERAGE):j(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(E){C!==E&&(E?s.frontFace(s.CW):s.frontFace(s.CCW),C=E)}function ze(E){E!==od?(k(s.CULL_FACE),E!==V&&(E===yu?s.cullFace(s.BACK):E===ld?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):j(s.CULL_FACE),V=E}function Ne(E){E!==D&&(Q&&s.lineWidth(E),D=E)}function tt(E,z,ee){E?(k(s.POLYGON_OFFSET_FILL),(O!==z||X!==ee)&&(O=z,X=ee,a.getReversed()&&(z=-z,ee=-ee),s.polygonOffset(z,ee))):j(s.POLYGON_OFFSET_FILL)}function lt(E){E?k(s.SCISSOR_TEST):j(s.SCISSOR_TEST)}function ht(E){E===void 0&&(E=s.TEXTURE0+ae-1),ge!==E&&(s.activeTexture(E),ge=E)}function Y(E,z,ee){ee===void 0&&(ge===null?ee=s.TEXTURE0+ae-1:ee=ge);let le=Pe[ee];le===void 0&&(le={type:void 0,texture:void 0},Pe[ee]=le),(le.type!==E||le.texture!==z)&&(ge!==ee&&(s.activeTexture(ee),ge=ee),s.bindTexture(E,z||G[E]),le.type=E,le.texture=z)}function Et(){let E=Pe[ge];E!==void 0&&E.type!==void 0&&(s.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function ut(){try{s.compressedTexImage2D(...arguments)}catch(E){Qe("WebGLState:",E)}}function qe(){try{s.compressedTexImage3D(...arguments)}catch(E){Qe("WebGLState:",E)}}function Ie(){try{s.texSubImage2D(...arguments)}catch(E){Qe("WebGLState:",E)}}function _t(){try{s.texSubImage3D(...arguments)}catch(E){Qe("WebGLState:",E)}}function je(){try{s.compressedTexSubImage2D(...arguments)}catch(E){Qe("WebGLState:",E)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(E){Qe("WebGLState:",E)}}function P(){try{s.texStorage2D(...arguments)}catch(E){Qe("WebGLState:",E)}}function A(){try{s.texStorage3D(...arguments)}catch(E){Qe("WebGLState:",E)}}function te(){try{s.texImage2D(...arguments)}catch(E){Qe("WebGLState:",E)}}function Te(){try{s.texImage3D(...arguments)}catch(E){Qe("WebGLState:",E)}}function Se(E){return u[E]!==void 0?u[E]:s.getParameter(E)}function Le(E,z){u[E]!==z&&(s.pixelStorei(E,z),u[E]=z)}function Fe(E){Z.equals(E)===!1&&(s.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function ve(E){ce.equals(E)===!1&&(s.viewport(E.x,E.y,E.z,E.w),ce.copy(E))}function Me(E,z){let ee=c.get(z);ee===void 0&&(ee=new WeakMap,c.set(z,ee));let le=ee.get(E);le===void 0&&(le=s.getUniformBlockIndex(z,E.name),s.uniformBlockBinding(z,le,le),ee.set(E,le))}function De(E,z,ee){let be=c.get(z).get(E);l[be]!==ee&&(s.bindBufferBase(s.UNIFORM_BUFFER,be,ee),l[be]=ee)}function J(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},ge=null,Pe={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,b=null,M=null,I=null,T=null,x=null,S=new Je(0,0,0),R=0,w=!1,C=null,V=null,D=null,O=null,X=null,Z.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:k,disable:j,bindFramebuffer:xe,getBoundFramebuffer:he,drawBuffers:me,useProgram:de,setBlending:$,setMaterial:se,setFlipSided:ue,setCullFace:ze,setLineWidth:Ne,setPolygonOffset:tt,setScissorTest:lt,activeTexture:ht,bindTexture:Y,unbindTexture:Et,compressedTexImage2D:ut,compressedTexImage3D:qe,texImage2D:te,texImage3D:Te,pixelStorei:Le,getParameter:Se,updateUBOMapping:Me,uniformBlockBinding:De,texStorage2D:P,texStorage3D:A,texSubImage2D:Ie,texSubImage3D:_t,compressedTexSubImage2D:je,compressedTexSubImage3D:Ke,scissor:Fe,viewport:ve,reset:J}}function q2(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return m?new OffscreenCanvas(P,A):Or("canvas")}function y(P,A,te){let Te=1,Se=Ke(P);if((Se.width>te||Se.height>te)&&(Te=te/Math.max(Se.width,Se.height)),Te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Le=Math.floor(Te*Se.width),Fe=Math.floor(Te*Se.height);f===void 0&&(f=g(Le,Fe));let ve=A?g(Le,Fe):f;return ve.width=Le,ve.height=Fe,ve.getContext("2d").drawImage(P,0,0,Le,Fe),We("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+Le+"x"+Fe+")."),ve}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),P;return P}function b(P){return P.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(P,A,te,Te,Se,Le=!1){if(P!==null){if(s[P]!==void 0)return s[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Fe;Te&&(Fe=e.get("EXT_texture_norm16"),Fe||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=A;if(A===s.RED&&(te===s.FLOAT&&(ve=s.R32F),te===s.HALF_FLOAT&&(ve=s.R16F),te===s.UNSIGNED_BYTE&&(ve=s.R8),te===s.UNSIGNED_SHORT&&Fe&&(ve=Fe.R16_EXT),te===s.SHORT&&Fe&&(ve=Fe.R16_SNORM_EXT)),A===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.R8UI),te===s.UNSIGNED_SHORT&&(ve=s.R16UI),te===s.UNSIGNED_INT&&(ve=s.R32UI),te===s.BYTE&&(ve=s.R8I),te===s.SHORT&&(ve=s.R16I),te===s.INT&&(ve=s.R32I)),A===s.RG&&(te===s.FLOAT&&(ve=s.RG32F),te===s.HALF_FLOAT&&(ve=s.RG16F),te===s.UNSIGNED_BYTE&&(ve=s.RG8),te===s.UNSIGNED_SHORT&&Fe&&(ve=Fe.RG16_EXT),te===s.SHORT&&Fe&&(ve=Fe.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.RG8UI),te===s.UNSIGNED_SHORT&&(ve=s.RG16UI),te===s.UNSIGNED_INT&&(ve=s.RG32UI),te===s.BYTE&&(ve=s.RG8I),te===s.SHORT&&(ve=s.RG16I),te===s.INT&&(ve=s.RG32I)),A===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),te===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),te===s.UNSIGNED_INT&&(ve=s.RGB32UI),te===s.BYTE&&(ve=s.RGB8I),te===s.SHORT&&(ve=s.RGB16I),te===s.INT&&(ve=s.RGB32I)),A===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),te===s.UNSIGNED_INT&&(ve=s.RGBA32UI),te===s.BYTE&&(ve=s.RGBA8I),te===s.SHORT&&(ve=s.RGBA16I),te===s.INT&&(ve=s.RGBA32I)),A===s.RGB&&(te===s.UNSIGNED_SHORT&&Fe&&(ve=Fe.RGB16_EXT),te===s.SHORT&&Fe&&(ve=Fe.RGB16_SNORM_EXT),te===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),te===s.UNSIGNED_INT_10F_11F_11F_REV&&(ve=s.R11F_G11F_B10F)),A===s.RGBA){let Me=Le?Fr:pt.getTransfer(Se);te===s.FLOAT&&(ve=s.RGBA32F),te===s.HALF_FLOAT&&(ve=s.RGBA16F),te===s.UNSIGNED_BYTE&&(ve=Me===Mt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT&&Fe&&(ve=Fe.RGBA16_EXT),te===s.SHORT&&Fe&&(ve=Fe.RGBA16_SNORM_EXT),te===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function x(P,A){let te;return P?A===null||A===Fn||A===ys?te=s.DEPTH24_STENCIL8:A===rn?te=s.DEPTH32F_STENCIL8:A===nr&&(te=s.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Fn||A===ys?te=s.DEPTH_COMPONENT24:A===rn?te=s.DEPTH_COMPONENT32F:A===nr&&(te=s.DEPTH_COMPONENT16),te}function S(P,A){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ct&&P.minFilter!==Dt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function R(P){let A=new WeakRef(P);n.get(P).__ref=A,p.add(A),v.register(P,A,A)}function w(P){let A=n.get(P).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function C(P){D(P.target)}function V(P){O(P.target)}function D(P){P.removeEventListener("dispose",C),w(P),ae(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function O(P){P.removeEventListener("dispose",V),w(P),pe(P)}function X(){for(let P of p){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?O(A):D(A))}p.clear(),u.clear()}function ae(P){let A=n.get(P);if(A.__webglInit===void 0)return;let te=P.source,Te=d.get(te);if(Te){let Se=Te[A.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&Q(P),Object.keys(Te).length===0&&d.delete(te)}n.remove(P)}function Q(P){let A=n.get(P);s.deleteTexture(A.__webglTexture);let te=P.source,Te=d.get(te);delete Te[A.__cacheKey],a.memory.textures--}function pe(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let te=P.depthTexture;if(te&&te.renderTarget===P&&D(te),P.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(A.__webglFramebuffer[Se]))for(let Le=0;Le<A.__webglFramebuffer[Se].length;Le++)s.deleteFramebuffer(A.__webglFramebuffer[Se][Le]);else s.deleteFramebuffer(A.__webglFramebuffer[Se]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Se])}else{if(Array.isArray(A.__webglFramebuffer))for(let Se=0;Se<A.__webglFramebuffer.length;Se++)s.deleteFramebuffer(A.__webglFramebuffer[Se]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Se=0;Se<A.__webglColorRenderbuffer.length;Se++)A.__webglColorRenderbuffer[Se]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Se]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Te=P.textures;for(let Se=0,Le=Te.length;Se<Le;Se++){let Fe=n.get(Te[Se]);Fe.__webglTexture&&(s.deleteTexture(Fe.__webglTexture),a.memory.textures--),n.remove(Te[Se])}n.remove(P)}let oe=0;function ge(){oe=0}function Pe(){return oe}function Ce(P){oe=P}function fe(){let P=oe;return P>=i.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),oe+=1,P}function Z(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ce(P,A){let te=n.get(P);if(P.isVideoTexture&&_t(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&te.__version!==P.version){let Te=P.image;if(Te===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{$(te,P,A);return}}else P.isExternalTexture&&(te.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+A)}function _e(P,A){let te=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){$(te,P,A);return}else P.isExternalTexture&&(te.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+A)}function G(P,A){let te=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&te.__version!==P.version){$(te,P,A);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+A)}function k(P,A){let te=n.get(P);if(P.version>0&&te.__version!==P.version){se(te,P,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+A)}let j={[Pr]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[Lr]:s.MIRRORED_REPEAT},xe={[Ct]:s.NEAREST,[va]:s.NEAREST_MIPMAP_NEAREST,[_l]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[Du]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},he={[Od]:s.NEVER,[Hu]:s.ALWAYS,[Bd]:s.LESS,[Vu]:s.LEQUAL,[zd]:s.EQUAL,[Gu]:s.GEQUAL,[kd]:s.GREATER,[Vd]:s.NOTEQUAL};function me(P,A){let te=A.magFilter,Te=A.minFilter;if(A.type===rn&&A.format!==ni&&A.format!==li&&e.has("OES_texture_float_linear")===!1&&((te!==Ct||Te!==Ct&&Te!==va)&&sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),te=Ct,Te=Te!==Ct&&Te!==Dt&&A.mipmaps.length>0?va:Ct),s.texParameteri(P,s.TEXTURE_WRAP_S,j[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,j[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,j[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,xe[te]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,xe[Te]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,he[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ct||A.minFilter!==_l&&A.minFilter!==wi||A.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(P,A){let te=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",C),R(A));let Te=A.source,Se=d.get(Te);Se===void 0&&(Se={},d.set(Te,Se));let Le=Z(A);if(Le!==P.__cacheKey){Se[Le]===void 0&&(Se[Le]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,te=!0),Se[Le].usedTimes++;let Fe=Se[P.__cacheKey];Fe!==void 0&&(Se[P.__cacheKey].usedTimes--,Fe.usedTimes===0&&Q(A)),P.__cacheKey=Le,P.__webglTexture=Se[Le].texture}return te}function N(P,A,te){return Math.floor(Math.floor(P/te)/A)}function F(P,A,te,Te){let Le=P.updateRanges;if(Le.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,te,Te,A.data);else{Le.sort((J,E)=>J.start-E.start);let Fe=0;for(let J=1;J<Le.length;J++){let E=Le[Fe],z=Le[J],ee=E.start+E.count,le=N(z.start,A.width,4),be=N(E.start,A.width,4);z.start<=ee+1&&le===be&&N(z.start+z.count-1,A.width,4)===le?E.count=Math.max(E.count,z.start+z.count-E.start):(++Fe,Le[Fe]=z)}Le.length=Fe+1;let ve=t.getParameter(s.UNPACK_ROW_LENGTH),Me=t.getParameter(s.UNPACK_SKIP_PIXELS),De=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let J=0,E=Le.length;J<E;J++){let z=Le[J],ee=Math.floor(z.start/4),le=Math.ceil(z.count/4),be=ee%A.width,we=Math.floor(ee/A.width),Xe=le,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,be),t.pixelStorei(s.UNPACK_SKIP_ROWS,we),t.texSubImage2D(s.TEXTURE_2D,0,be,we,Xe,ye,te,Te,A.data)}P.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ve),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,De)}}function $(P,A,te){let Te=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Te=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Te=s.TEXTURE_3D);let Se=de(P,A),Le=A.source;t.bindTexture(Te,P.__webglTexture,s.TEXTURE0+te);let Fe=n.get(Le);if(Le.version!==Fe.__version||Se===!0){if(t.activeTexture(s.TEXTURE0+te),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ye=pt.getPrimaries(pt.workingColorSpace),nt=A.colorSpace===Ti?null:pt.getPrimaries(A.colorSpace),Oe=A.colorSpace===Ti||ye===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let Me=y(A.image,!1,i.maxTextureSize);Me=je(A,Me);let De=r.convert(A.format,A.colorSpace),J=r.convert(A.type),E=T(A.internalFormat,De,J,A.normalized,A.colorSpace,A.isVideoTexture);me(Te,A);let z,ee=A.mipmaps,le=A.isVideoTexture!==!0,be=Fe.__version===void 0||Se===!0,we=Le.dataReady,Xe=S(A,Me);if(A.isDepthTexture)E=x(A.format===li,A.type),be&&(le?t.texStorage2D(s.TEXTURE_2D,1,E,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,E,Me.width,Me.height,0,De,J,null));else if(A.isDataTexture)if(ee.length>0){le&&be&&t.texStorage2D(s.TEXTURE_2D,Xe,E,ee[0].width,ee[0].height);for(let ye=0,nt=ee.length;ye<nt;ye++)z=ee[ye],le?we&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,z.width,z.height,De,J,z.data):t.texImage2D(s.TEXTURE_2D,ye,E,z.width,z.height,0,De,J,z.data);A.generateMipmaps=!1}else le?(be&&t.texStorage2D(s.TEXTURE_2D,Xe,E,Me.width,Me.height),we&&F(A,Me,De,J)):t.texImage2D(s.TEXTURE_2D,0,E,Me.width,Me.height,0,De,J,Me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,E,ee[0].width,ee[0].height,Me.depth);for(let ye=0,nt=ee.length;ye<nt;ye++)if(z=ee[ye],A.format!==Mn)if(De!==null)if(le){if(we)if(A.layerUpdates.size>0){let Oe=Yu(z.width,z.height,A.format,A.type);for(let Ue of A.layerUpdates){let et=z.data.subarray(Ue*Oe/z.data.BYTES_PER_ELEMENT,(Ue+1)*Oe/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Ue,z.width,z.height,1,De,et)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,z.width,z.height,Me.depth,De,z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,E,z.width,z.height,Me.depth,0,z.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,z.width,z.height,Me.depth,De,J,z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,E,z.width,z.height,Me.depth,0,De,J,z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{le&&be&&t.texStorage2D(s.TEXTURE_2D,Xe,E,ee[0].width,ee[0].height);for(let ye=0,nt=ee.length;ye<nt;ye++)z=ee[ye],A.format!==Mn?De!==null?le?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,z.width,z.height,De,z.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,E,z.width,z.height,0,z.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?we&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,z.width,z.height,De,J,z.data):t.texImage2D(s.TEXTURE_2D,ye,E,z.width,z.height,0,De,J,z.data)}else if(A.isDataArrayTexture)if(le){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Xe,E,Me.width,Me.height,Me.depth),we)if(A.layerUpdates.size>0){let ye=Yu(Me.width,Me.height,A.format,A.type);for(let nt of A.layerUpdates){let Oe=Me.data.subarray(nt*ye/Me.data.BYTES_PER_ELEMENT,(nt+1)*ye/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,Me.width,Me.height,1,De,J,Oe)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,De,J,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,E,Me.width,Me.height,Me.depth,0,De,J,Me.data);else if(A.isData3DTexture)le?(be&&t.texStorage3D(s.TEXTURE_3D,Xe,E,Me.width,Me.height,Me.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,De,J,Me.data)):t.texImage3D(s.TEXTURE_3D,0,E,Me.width,Me.height,Me.depth,0,De,J,Me.data);else if(A.isFramebufferTexture){if(be)if(le)t.texStorage2D(s.TEXTURE_2D,Xe,E,Me.width,Me.height);else{let ye=Me.width,nt=Me.height;for(let Oe=0;Oe<Xe;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,E,ye,nt,0,De,J,null),ye>>=1,nt>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ye=s.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),Me.hasAttribute("drawable")||Me.setAttribute("drawable",""),Me.parentNode!==ye){ye.appendChild(Me),u.add(A),ye.onpaint=et=>{let ft=et.changedElements;for(let Pt of u)ft.includes(Pt.image)&&(Pt.needsUpdate=!0)},ye.requestPaint();return}let nt;try{nt=ye.getElementImageDefaultSize(Me)}catch(et){if(et.name!=="InvalidStateError")throw et;ye.requestPaint();return}let Oe=Math.ceil(nt.width),Ue=Math.ceil(nt.height);if(Oe===0||Ue===0)return;(be||P.__width!==Oe||P.__height!==Ue)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Oe,Ue,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Oe,P.__height=Ue),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Me,{width:Oe,height:Ue}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ee.length>0){if(le&&be){let ye=Ke(ee[0]);t.texStorage2D(s.TEXTURE_2D,Xe,E,ye.width,ye.height)}for(let ye=0,nt=ee.length;ye<nt;ye++)z=ee[ye],le?we&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,De,J,z):t.texImage2D(s.TEXTURE_2D,ye,E,De,J,z);A.generateMipmaps=!1}else if(le){if(be){let ye=Ke(Me);t.texStorage2D(s.TEXTURE_2D,Xe,E,ye.width,ye.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,J,Me)}else t.texImage2D(s.TEXTURE_2D,0,E,De,J,Me);b(A)&&A.mipmapsAutoUpdate===!0&&M(Te),Fe.__version=Le.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function se(P,A,te){if(A.image.length!==6)return;let Te=de(P,A),Se=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+te);let Le=n.get(Se);if(Se.version!==Le.__version||Te===!0){t.activeTexture(s.TEXTURE0+te);let Fe=pt.getPrimaries(pt.workingColorSpace),ve=A.colorSpace===Ti?null:pt.getPrimaries(A.colorSpace),Me=A.colorSpace===Ti||Fe===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let De=A.isCompressedTexture||A.image[0].isCompressedTexture,J=A.image[0]&&A.image[0].isDataTexture,E=[];for(let Ue=0;Ue<6;Ue++)!De&&!J?E[Ue]=y(A.image[Ue],!0,i.maxCubemapSize):E[Ue]=J?A.image[Ue].image:A.image[Ue],E[Ue]=je(A,E[Ue]);let z=E[0],ee=r.convert(A.format,A.colorSpace),le=r.convert(A.type),be=T(A.internalFormat,ee,le,A.normalized,A.colorSpace),we=A.isVideoTexture!==!0,Xe=Le.__version===void 0||Te===!0,ye=Se.dataReady,nt=S(A,z);me(s.TEXTURE_CUBE_MAP,A);let Oe;if(A.isDepthTexture){if(be=x(A.format===li,A.type),Xe)if(we)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,be,z.width,z.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,be,z.width,z.height,0,ee,le,null)}else if(De){we&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,be,z.width,z.height);for(let Ue=0;Ue<6;Ue++){Oe=E[Ue].mipmaps;for(let et=0;et<Oe.length;et++){let ft=Oe[et];A.format!==Mn?ee!==null?we?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et,0,0,ft.width,ft.height,ee,ft.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et,be,ft.width,ft.height,0,ft.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et,0,0,ft.width,ft.height,ee,le,ft.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et,be,ft.width,ft.height,0,ee,le,ft.data)}}}else{if(Oe=A.mipmaps,we&&Xe){Oe.length>0&&nt++;let Ue=Ke(E[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,be,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(J){we?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,E[Ue].width,E[Ue].height,ee,le,E[Ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,be,E[Ue].width,E[Ue].height,0,ee,le,E[Ue].data);for(let et=0;et<Oe.length;et++){let Pt=Oe[et].image[Ue].image;we?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et+1,0,0,Pt.width,Pt.height,ee,le,Pt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et+1,be,Pt.width,Pt.height,0,ee,le,Pt.data)}}else{we?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ee,le,E[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,be,ee,le,E[Ue]);for(let et=0;et<Oe.length;et++){let ft=Oe[et];we?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et+1,0,0,ee,le,ft.image[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,et+1,be,ee,le,ft.image[Ue])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),Le.__version=Se.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ue(P,A,te,Te,Se,Le){let Fe=r.convert(te.format,te.colorSpace),ve=r.convert(te.type),Me=T(te.internalFormat,Fe,ve,te.normalized,te.colorSpace),De=n.get(A),J=n.get(te);if(J.__renderTarget=A,!De.__hasExternalTextures){let E=Math.max(1,A.width>>Le),z=Math.max(1,A.height>>Le);Se===s.TEXTURE_3D||Se===s.TEXTURE_2D_ARRAY?t.texImage3D(Se,Le,Me,E,z,A.depth,0,Fe,ve,null):t.texImage2D(Se,Le,Me,E,z,0,Fe,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Ie(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,Se,J.__webglTexture,0,qe(A)):(Se===s.TEXTURE_2D||Se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Te,Se,J.__webglTexture,Le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(P,A,te){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){let Te=A.depthTexture,Se=Te&&Te.isDepthTexture?Te.type:null,Le=x(A.stencilBuffer,Se),Fe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ie(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(A),Le,A.width,A.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(A),Le,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Le,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,P)}else{let Te=A.textures;for(let Se=0;Se<Te.length;Se++){let Le=Te[Se],Fe=r.convert(Le.format,Le.colorSpace),ve=r.convert(Le.type),Me=T(Le.internalFormat,Fe,ve,Le.normalized,Le.colorSpace);Ie(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe(A),Me,A.width,A.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe(A),Me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Me,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(P,A,te){let Te=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(A.depthTexture);Se.__renderTarget=A;let Le=Te?A.depthTexture.image[0]:A.depthTexture.image;(!Se.__webglTexture||Le.width!==A.width||Le.height!==A.height)&&(Le.width=A.width,Le.height=A.height,A.depthTexture.needsUpdate=!0),Te?k(A.depthTexture,0):ce(A.depthTexture,0);let Fe=Se.__webglTexture,ve=qe(A),Me=Te?s.TEXTURE_CUBE_MAP_POSITIVE_X+te:s.TEXTURE_2D,De=A.depthTexture.format===li?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===ni)Ie(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,De,Me,Fe,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,De,Me,Fe,0);else if(A.depthTexture.format===li)Ie(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,De,Me,Fe,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,De,Me,Fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(P){let A=n.get(P),te=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let Te=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Te){let Se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Te.removeEventListener("dispose",Se)};Te.addEventListener("dispose",Se),A.__depthDisposeCallback=Se}A.__boundDepthTexture=Te}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(te)for(let Te=0;Te<6;Te++)Ne(A.__webglFramebuffer[Te],P,Te);else P.texture.mipmaps.length>0?Ne(A.__webglFramebuffer[0],P,0):Ne(A.__webglFramebuffer,P,0);else if(te){A.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Te]),A.__webglDepthbuffer[Te]===void 0)A.__webglDepthbuffer[Te]=s.createRenderbuffer(),ze(A.__webglDepthbuffer[Te],P,!1);else{let Se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer[Te];s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,Le)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ze(A.__webglDepthbuffer,P,!1);else{let Se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Le),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,Le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(P,A,te){let Te=n.get(P);A!==void 0&&ue(Te.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&tt(P)}function ht(P){let A=P.texture,te=n.get(P),Te=n.get(A);P.addEventListener("dispose",V),R(P);let Se=P.textures,Le=P.isWebGLCubeRenderTarget===!0,Fe=Se.length>1;if(Fe||(Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture()),Te.__version=A.version,a.memory.textures++),Le){te.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(A.mipmaps.length>0){te.__webglFramebuffer[ve]=[];for(let Me=0;Me<A.mipmaps.length;Me++)te.__webglFramebuffer[ve][Me]=s.createFramebuffer()}else te.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(A.mipmaps.length>0){te.__webglFramebuffer=[];for(let ve=0;ve<A.mipmaps.length;ve++)te.__webglFramebuffer[ve]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let ve=0,Me=Se.length;ve<Me;ve++){let De=n.get(Se[ve]);De.__webglTexture===void 0&&(De.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&Ie(P)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ve=0;ve<Se.length;ve++){let Me=Se[ve];te.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[ve]);let De=r.convert(Me.format,Me.colorSpace),J=r.convert(Me.type),E=T(Me.internalFormat,De,J,Me.normalized,Me.colorSpace,P.isXRRenderTarget===!0),z=qe(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,z,E,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,te.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(te.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Le){t.bindTexture(s.TEXTURE_CUBE_MAP,Te.__webglTexture),me(s.TEXTURE_CUBE_MAP,A);for(let ve=0;ve<6;ve++)if(A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)ue(te.__webglFramebuffer[ve][Me],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Me);else ue(te.__webglFramebuffer[ve],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);b(A)?M(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Fe){for(let ve=0,Me=Se.length;ve<Me;ve++){let De=Se[ve],J=n.get(De),E=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(E=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(E,J.__webglTexture),me(E,De),ue(te.__webglFramebuffer,P,De,s.COLOR_ATTACHMENT0+ve,E,0),b(De)&&M(E)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,Te.__webglTexture),me(ve,A),A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)ue(te.__webglFramebuffer[Me],P,A,s.COLOR_ATTACHMENT0,ve,Me);else ue(te.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,ve,0);b(A)?M(ve):A.mipmaps.length>0&&s.texParameteri(ve,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&tt(P)}function Y(P){let A=P.textures;for(let te=0,Te=A.length;te<Te;te++){let Se=A[te];if(b(Se)&&Se.mipmapsAutoUpdate===!0){let Le=I(P),Fe=n.get(Se).__webglTexture;t.bindTexture(Le,Fe),M(Le),t.unbindTexture()}}}let Et=[];function ut(P){if(P.samples>0){if(Ie(P)===!1){let A=P.textures,te=P.width,Te=P.height,Se=s.COLOR_BUFFER_BIT,Le=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=n.get(P),ve=A.length>1;if(ve)for(let De=0;De<A.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let De=0;De<A.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Se|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let J=n.get(A[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,J,0)}s.blitFramebuffer(0,0,te,Te,0,0,te,Te,Se,s.NEAREST),l===!0&&(Et.length=0,Et.push(s.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Et.push(Le),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let De=0;De<A.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[De]);let J=n.get(A[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,J,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function qe(P){return Math.min(i.maxSamples,P.samples)}function Ie(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function je(P,A){let te=P.colorSpace,Te=P.format,Se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||te!==Ur&&te!==Ti&&(pt.getTransfer(te)===Mt?(Te!==Mn||Se!==bn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",te)),A}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=ge,this.getTextureUnits=Pe,this.setTextureUnits=Ce,this.setTexture2D=ce,this.setTexture2DArray=_e,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=lt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ie,this.dispose=X}function Ng(s,e){function t(n,i=Ti){let r,a=pt.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nu)return s.BYTE;if(n===Uu)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===yl)return s.INT;if(n===Fn)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===qn)return s.HALF_FLOAT;if(n===Bu)return s.ALPHA;if(n===zu)return s.RGB;if(n===Mn)return s.RGBA;if(n===ni)return s.DEPTH_COMPONENT;if(n===li)return s.DEPTH_STENCIL;if(n===bl)return s.RED;if(n===_a)return s.RED_INTEGER;if(n===Zi)return s.RG;if(n===wl)return s.RG_INTEGER;if(n===Al)return s.RGBA_INTEGER;if(n===ya||n===Ma||n===Sa||n===ba)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===El||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===wa||n===Ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Pl)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Dl)return r.COMPRESSED_R11_EAC;if(n===Nl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ql)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Kl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ql||n===ec||n===Aa||n===tc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,op=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:Y2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lp=class extends Cn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new op,g={},y=t.getContextAttributes(),b=null,M=null,I=[],T=[],x=new Ee,S=null,R=null,w=new zt;w.viewport=new gt;let C=new zt;C.viewport=new gt;let V=[w,C],D=new fl,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=I[Z];return ce===void 0&&(ce=new Hs,I[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=I[Z];return ce===void 0&&(ce=new Hs,I[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=I[Z];return ce===void 0&&(ce=new Hs,I[Z]=ce),ce.getHandSpace()};function ae(Z){let ce=T.indexOf(Z.inputSource);if(ce===-1)return;let _e=I[ce];_e!==void 0&&(_e.update(Z.inputSource,Z.frame,c||a),_e.dispatchEvent({type:Z.type,data:Z.inputSource}))}function Q(){i.removeEventListener("select",ae),i.removeEventListener("selectstart",ae),i.removeEventListener("selectend",ae),i.removeEventListener("squeeze",ae),i.removeEventListener("squeezestart",ae),i.removeEventListener("squeezeend",ae),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",pe);for(let Z=0;Z<I.length;Z++){let ce=T[Z];ce!==null&&(T[Z]=null,I[Z].disconnect(ce))}O=null,X=null,m.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),d=null,f=null,u=null,i=null,M=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",ae),i.addEventListener("selectstart",ae),i.addEventListener("selectend",ae),i.addEventListener("squeeze",ae),i.addEventListener("squeezestart",ae),i.addEventListener("squeezeend",ae),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",pe),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,G=null,k=null;y.depth&&(k=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?li:ni,G=y.stencil?ys:Fn);let j={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(j),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new dn(f.textureWidth,f.textureHeight,{format:Mn,type:bn,depthTexture:new yi(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new dn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pe(Z){for(let ce=0;ce<Z.removed.length;ce++){let _e=Z.removed[ce],G=T.indexOf(_e);G>=0&&(T[G]=null,I[G].disconnect(_e))}for(let ce=0;ce<Z.added.length;ce++){let _e=Z.added[ce],G=T.indexOf(_e);if(G===-1){for(let j=0;j<I.length;j++)if(j>=T.length){T.push(_e),G=j;break}else if(T[j]===null){T[j]=_e,G=j;break}if(G===-1)break}let k=I[G];k&&k.connect(_e)}}function oe(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let ce=Z.near,_e=Z.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),D.near=C.near=w.near=ce,D.far=C.far=w.far=_e,(O!==D.near||X!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,X=D.far),D.layers.mask=Z.layers.mask|6,w.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let G=Z.parent,k=D.cameras;oe(D,G);for(let j=0;j<k.length;j++)oe(k[j],G);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),ge(Z,D,G)};function ge(Z,ce,_e){_e===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(_e.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return g[Z]};let Pe=null;function Ce(Z,ce){if(h=ce.getViewerPose(c||a),p=ce,h!==null){let _e=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let G=!1;_e.length!==D.cameras.length&&(D.cameras.length=0,G=!0);for(let he=0;he<_e.length;he++){let me=_e[he],de=null;if(d!==null)de=d.getViewport(me);else{let F=u.getViewSubImage(f,me);de=F.viewport,he===0&&(e.setRenderTargetTextures(M,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(M))}let N=V[he];N===void 0&&(N=new zt,N.layers.enable(he),N.viewport=new gt,V[he]=N),N.matrix.fromArray(me.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(me.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(de.x,de.y,de.width,de.height),he===0&&(D.matrix.copy(N.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),G===!0&&D.cameras.push(N)}let k=i.enabledFeatures;if(k&&k.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let he=u.getDepthInformation(_e[0]);he&&he.isValid&&he.texture&&m.init(he,i.renderState)}if(k&&k.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let he=0;he<_e.length;he++){let me=_e[he].camera;if(me){let de=g[me];de||(de=new Yr,g[me]=de);let N=u.getCameraImage(me);de.sourceTexture=N}}}}for(let _e=0;_e<I.length;_e++){let G=T[_e],k=I[_e];G!==null&&k!==void 0&&k.update(G,ce,c||a)}Pe&&Pe(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let fe=new wg;fe.setAnimationLoop(Ce),this.setAnimationLoop=function(Z){Pe=Z},this.dispose=function(){}}},J2=new at,Ug=new ot;Ug.set(-1,0,0,0,1,0,0,0,1);function $2(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ug),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function K2(s,e,t,n){let i={},r={};function a(y,b){let M=b.program;n.uniformBlockBinding(y,M,i[y.id])}function o(y,b){let M=i[y.id];M===void 0&&(p(y),M=l(y),i[y.id]=M,y.addEventListener("dispose",m));let I=b.program;n.updateUBOMapping(y,I);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=s.createBuffer(),M=y.__size,I=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,I),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(y){let b=i[y.id],M=y.uniforms,I=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,x=M.length;T<x;T++){let S=M[T];if(Array.isArray(S))for(let R=0,w=S.length;R<w;R++)h(S[R],T,R,I);else h(S,T,0,I)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,M,I){if(f(y,b,M,I)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let w=x[R],C=v(w,!0);u(w,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function u(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function f(y,b,M,I){let T=y.value,x=b+"_"+M;if(Array.isArray(T)){I[x]===void 0&&(I[x]=[]);let S=I[x],R=!1;for(let w=0;w<T.length;w++)d(T[w],S,w)===!0&&(R=!0);return R}return d(T,I,x)}function d(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let I=b[M];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function p(y){let b=y.uniforms,M=0,I=16;for(let x=0,S=b.length;x<S;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,C=R.length;w<C;w++){let V=R[w],D=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(b[x])||Array.isArray(V.value),X=M;for(let Q=0,pe=D.length;Q<pe;Q++){let oe=D[Q],ge=v(oe,O),Pe=M%I,Ce=Pe%ge.boundary,fe=Pe+Ce;M+=Ce,fe!==0&&I-fe<ge.storage&&(M+=I-fe),Q===0&&(X=M),M+=ge.storage}let ae=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ae((M-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let T=M%I;return T>0&&(M+=I-T),y.__size=M,y.__cache={},this}function v(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);i={},r={}}return{bind:a,update:o,dispose:g}}var j2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Q2(){return Ei===null&&(Ei=new yn(j2,16,16,Zi,qn),Ei.name="DFG_LUT",Ei.minFilter=Dt,Ei.magFilter=Dt,Ei.wrapS=_n,Ei.wrapT=_n,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var lc=class{constructor(e={}){let{canvas:t=Gd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Al,wl,_a]),g=new Set([bn,Fn,nr,ys,Ml,Sl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,x=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,V=null,D=null,O=null,X=null;this._outputColorSpace=vn;let ae=0,Q=0,pe=null,oe=-1,ge=null,Pe=new gt,Ce=new gt,fe=null,Z=new Je(0),ce=0,_e=t.width,G=t.height,k=1,j=null,xe=null,he=new gt(0,0,_e,G),me=new gt(0,0,_e,G),de=!1,N=new _i,F=new Wr,$=!1,se=!1,ue=new at,ze=new U,Ne=new gt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ht(){return pe===null?k:1}let Y=n;function Et(_,L){return t.getContext(_,L)}let ut,qe,Ie,_t,je,Ke,P,A,te,Te,Se,Le,Fe,ve,Me,De,J,E,z,ee,le,be,we;try{let _={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),Y===null){let L="webgl2";if(Y=Et(L,_),Y===null)throw Et(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(_){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Qe("WebGLRenderer: "+_.message),_}function Xe(){ut=new uM(Y),ut.init(),le=new Ng(Y,ut),qe=new eM(Y,ut,e,le),Ie=new X2(Y,ut),qe.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),D=Y.createFramebuffer(),O=Y.createFramebuffer(),X=Y.createFramebuffer(),_t=new pM(Y),je=new P2,Ke=new q2(Y,ut,Ie,je,qe,le,_t),P=new hM(w),A=new dv(Y),be=new jy(Y,A),te=new fM(Y,A,_t,be),Te=new gM(Y,te,A,be,_t),E=new mM(Y,qe,Ke),Me=new tM(je),Se=new I2(w,P,ut,qe,be,Me),Le=new $2(w,je),Fe=new D2,ve=new z2(ut),J=new Ky(w,P,Ie,Te,p,l),De=new W2(w,Te,qe),we=new K2(Y,_t,qe,Ie),z=new Qy(Y,ut,_t),ee=new dM(Y,ut,_t),_t.programs=Se.programs,w.capabilities=qe,w.extensions=ut,w.properties=je,w.renderLists=Fe,w.shadowMap=De,w.state=Ie,w.info=_t}v!==bn&&(R=new vM(v,t.width,t.height,o,i,r));let ye=new lp(w,Y);this.xr=ye,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let _=ut.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ut.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(_){_===void 0||_===k||(k=_,this.setSize(_e,G,!1))},this.getSize=function(_){return _.set(_e,G)},this.setSize=function(_,L,W=!0){if(ye.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=_,G=L,t.width=Math.floor(_*k),t.height=Math.floor(L*k),W===!0&&(t.style.width=_+"px",t.style.height=L+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(_e*k,G*k).floor()},this.setDrawingBufferSize=function(_,L,W){_e=_,G=L,k=W,t.width=Math.floor(_*W),t.height=Math.floor(L*W),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(v===bn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Pe)},this.getViewport=function(_){return _.copy(he)},this.setViewport=function(_,L,W,B){_.isVector4?he.set(_.x,_.y,_.z,_.w):he.set(_,L,W,B),Ie.viewport(Pe.copy(he).multiplyScalar(ht()).round())},this.getScissor=function(_){return _.copy(me)},this.setScissor=function(_,L,W,B){_.isVector4?me.set(_.x,_.y,_.z,_.w):me.set(_,L,W,B),Ie.scissor(Ce.copy(me).multiplyScalar(ht()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(_){Ie.setScissorTest(de=_)},this.setOpaqueSort=function(_){j=_},this.setTransparentSort=function(_){xe=_},this.getClearColor=function(_){return _.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,W=!0){let B=0;if(_){let H=!1;if(pe!==null){let ne=pe.texture.format;H=m.has(ne)}if(H){let ne=pe.texture.type,K=g.has(ne),ie=J.getClearColor(),re=J.getClearAlpha(),Ae=ie.r,Be=ie.g,ke=ie.b;K?(y[0]=Ae,y[1]=Be,y[2]=ke,y[3]=re,Y.clearBufferuiv(Y.COLOR,0,y)):(b[0]=Ae,b[1]=Be,b[2]=ke,b[3]=re,Y.clearBufferiv(Y.COLOR,0,b))}else B|=Y.COLOR_BUFFER_BIT}L&&(B|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&Y.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),V=_},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),R!==null&&R.dispose(),J.dispose(),Fe.dispose(),ve.dispose(),Ke.dispose(),je.dispose(),P.dispose(),Te.dispose(),te.dispose(),be.dispose(),we.dispose(),Se.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Xt),ye.removeEventListener("sessionend",cn),An.stop()};function nt(_){_.preventDefault(),Br("WebGLRenderer: Context Lost."),C=!0}function Oe(){Br("WebGLRenderer: Context Restored."),C=!1;let _=_t.autoReset,L=De.enabled,W=De.autoUpdate,B=De.needsUpdate,H=De.type;Xe(),_t.autoReset=_,De.enabled=L,De.autoUpdate=W,De.needsUpdate=B,De.type=H}function Ue(_){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function et(_){let L=_.target;L.removeEventListener("dispose",et),ft(L)}function ft(_){Pt(_),je.remove(_)}function Pt(_){let L=je.get(_).programs;L!==void 0&&(L.forEach(function(W){Se.releaseProgram(W)}),(_.isShaderMaterial||_.isNodeMaterial)&&Se.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,W,B,H,ne){L===null&&(L=tt);let K=H.isMesh&&H.matrixWorld.determinantAffine()<0,ie=dc(_,L,W,B,H);Ie.setMaterial(B,K);let re=W.index,Ae=1;if(B.wireframe===!0){if(re=te.getWireframeAttribute(W),re===void 0)return;Ae=2}let Be=W.drawRange,ke=W.attributes.position,Re=Be.start*Ae,Ge=(Be.start+Be.count)*Ae;ne!==null&&(Re=Math.max(Re,ne.start*Ae),Ge=Math.min(Ge,(ne.start+ne.count)*Ae)),re!==null?(Re=Math.max(Re,0),Ge=Math.min(Ge,re.count)):ke!=null&&(Re=Math.max(Re,0),Ge=Math.min(Ge,ke.count));let it=Ge-Re;if(it<0||it===1/0)return;be.setup(H,B,ie,W,re);let Ve,Ze=z;if(re!==null&&(Ve=A.get(re),Ze=ee,Ze.setIndex(Ve)),H.isMesh)B.wireframe===!0?(Ie.setLineWidth(B.wireframeLinewidth*ht()),Ze.setMode(Y.LINES)):Ze.setMode(Y.TRIANGLES);else if(H.isLine){let yt=B.linewidth;yt===void 0&&(yt=1),Ie.setLineWidth(yt*ht()),H.isLineSegments?Ze.setMode(Y.LINES):H.isLineLoop?Ze.setMode(Y.LINE_LOOP):Ze.setMode(Y.LINE_STRIP)}else H.isPoints?Ze.setMode(Y.POINTS):H.isSprite&&Ze.setMode(Y.TRIANGLES);if(H.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Ze.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let yt=H._multiDrawStarts,He=H._multiDrawCounts,xt=H._multiDrawCount,ct=re?A.get(re).bytesPerElement:1,Lt=je.get(B).currentProgram.getUniforms();for(let Vt=0;Vt<xt;Vt++)Lt.setValue(Y,"_gl_DrawID",Vt),Ze.render(yt[Vt]/ct,He[Vt])}else if(H.isInstancedMesh)Ze.renderInstances(Re,it,H.count);else if(W.isInstancedBufferGeometry){let yt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,He=Math.min(W.instanceCount,yt);Ze.renderInstances(Re,it,He)}else Ze.render(Re,it)};function Rt(_,L,W,B){V!==null&&_.isNodeMaterial&&V.setObject(B,_),$===!0&&Me.setState(_,W,!1),_.transparent===!0&&_.side===on&&_.forceSinglePass===!1?(_.side=pn,_.needsUpdate=!0,di(_,L,B),_.side=ai,_.needsUpdate=!0,di(_,L,B),_.side=on):di(_,L,B)}this.compile=function(_,L,W=null){W===null&&(W=_),V!==null&&V.renderStart(_,L,W),T=ve.get(W),T.init(L),S.push(T),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),_!==W&&_.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),se=this.localClippingEnabled,$=Me.init(this.clippingPlanes,se),$===!0&&Me.setGlobalState(this.clippingPlanes,L),V!==null&&De.render(T.state.shadowsArray,W,L);let B=new Set;return _.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ne=H.material;if(ne)if(Array.isArray(ne))for(let K=0;K<ne.length;K++){let ie=ne[K];Rt(ie,W,L,H),B.add(ie)}else Rt(ne,W,L,H),B.add(ne)}),T=S.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(_,L,W=null){let B=this.compile(_,L,W);return new Promise(H=>{function ne(){if(B.forEach(function(K){let re=je.get(K).currentProgram;(re===void 0||re.isReady())&&B.delete(K)}),B.size===0){H(_);return}setTimeout(ne,10)}ut.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let kt=null;function fi(_){kt&&kt(_)}function Xt(){An.stop()}function cn(){An.start()}let An=new wg;An.setAnimationLoop(fi),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(_){kt=_,ye.setAnimationLoop(_),_===null?An.stop():An.start()},ye.addEventListener("sessionstart",Xt),ye.addEventListener("sessionend",cn),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;V!==null&&V.renderStart(_,L);let W=ye.enabled===!0&&ye.isPresenting===!0,B=R!==null&&(pe===null||W)&&R.begin(w,pe);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(L),L=ye.getCamera()),_.isScene===!0&&_.onBeforeRender(w,_,L,pe),T=ve.get(_,S.length),T.init(L),T.state.textureUnits=Ke.getTextureUnits(),S.push(T),ue.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?F.setFromArrayCamera(L):N.setFromProjectionMatrix(ue,Rn,L.reversedDepth),se=this.localClippingEnabled,$=Me.init(this.clippingPlanes,se),I=Fe.get(_,x.length),I.init(),x.push(I),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let K=w.xr.getDepthSensingMesh();K!==null&&bt(K,L,-1/0,w.sortObjects)}bt(_,L,0,w.sortObjects),I.finish(),V!==null&&V.updateLights(T.state.lightsArray),w.sortObjects===!0&&I.sort(j,xe),lt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,lt&&J.addToRenderList(I,_),this.info.autoReset===!0&&this.info.reset(),$===!0&&Me.beginShadows();let H=T.state.shadowsArray;if(De.render(H,_,L),$===!0&&Me.endShadows(),(B&&R.hasRenderPass())===!1){let K=I.opaque,ie=I.transmissive;if(T.setupLights(),L.isArrayCamera){let re=L.cameras;if(ie.length>0)for(let Ae=0,Be=re.length;Ae<Be;Ae++){let ke=re[Ae];gn(K,ie,_,ke)}lt&&J.render(_);for(let Ae=0,Be=re.length;Ae<Be;Ae++){let ke=re[Ae];Kt(I,_,ke,ke.viewport)}}else ie.length>0&&gn(K,ie,_,L),lt&&J.render(_),Kt(I,_,L)}pe!==null&&Q===0&&(Ke.updateMultisampleRenderTarget(pe),Ke.updateRenderTargetMipmap(pe)),B&&R.end(w),_.isScene===!0&&_.onAfterRender(w,_,L),be.resetDefaultState(),oe=-1,ge=null,S.pop(),S.length>0?(T=S[S.length-1],Ke.setTextureUnits(T.state.textureUnits),$===!0&&Me.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,V!==null&&V.renderEnd()};function bt(_,L,W,B){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)W=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let K=L.isArrayCamera?F:N;if(!_.frustumCulled||_.intersectsFrustum(K)){B&&Ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ue);let ie=Te.update(_),re=_.material;re.visible&&I.push(_,ie,re,W,Ne.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let K=L.isArrayCamera?F:N;if(!_.frustumCulled||_.intersectsFrustum(K)){let ie=Te.update(_),re=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ne.copy(_.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),Ne.copy(ie.boundingSphere.center)),Ne.applyMatrix4(_.matrixWorld).applyMatrix4(ue)),Array.isArray(re)){let Ae=ie.groups;for(let Be=0,ke=Ae.length;Be<ke;Be++){let Re=Ae[Be],Ge=re[Re.materialIndex];Ge&&Ge.visible&&I.push(_,ie,Ge,W,Ne.z,Re,L)}}else re.visible&&I.push(_,ie,re,W,Ne.z,null,L)}}}let ne=_.children;for(let K=0,ie=ne.length;K<ie;K++)bt(ne[K],L,W,B)}function Kt(_,L,W,B){let{opaque:H,transmissive:ne,transparent:K}=_;T.setupLightsView(W),$===!0&&Me.setGlobalState(w.clippingPlanes,W),B&&Ie.viewport(Pe.copy(B)),H.length>0&&Ot(H,L,W),ne.length>0&&Ot(ne,L,W),K.length>0&&Ot(K,L,W),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function gn(_,L,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let Re=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new dn(1,1,{generateMipmaps:!0,type:Re?qn:bn,minFilter:wi,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let ne=T.state.transmissionRenderTarget[B.id],K=B.viewport||Pe;ne.setSize(K.z*w.transmissionResolutionScale,K.w*w.transmissionResolutionScale);let ie=w.getRenderTarget(),re=w.getActiveCubeFace(),Ae=w.getActiveMipmapLevel();w.setRenderTarget(ne),w.getClearColor(Z),ce=w.getClearAlpha(),ce<1&&w.setClearColor(16777215,.5),w.clear(),lt&&J.render(W);let Be=w.toneMapping;w.toneMapping=oi;let ke=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),$===!0&&Me.setGlobalState(w.clippingPlanes,B),Ot(_,W,B),Ke.updateMultisampleRenderTarget(ne),Ke.updateRenderTargetMipmap(ne),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ge=0,it=L.length;Ge<it;Ge++){let Ve=L[Ge],{object:Ze,geometry:yt,material:He,group:xt}=Ve;if(He.side===on&&Ze.layers.test(B.layers)){let ct=He.side;He.side=pn,He.needsUpdate=!0,Tn(Ze,W,B,yt,He,xt),He.side=ct,He.needsUpdate=!0,Re=!0}}Re===!0&&(Ke.updateMultisampleRenderTarget(ne),Ke.updateRenderTargetMipmap(ne))}w.setRenderTarget(ie,re,Ae),w.setClearColor(Z,ce),ke!==void 0&&(B.viewport=ke),w.toneMapping=Be}function Ot(_,L,W){let B=L.isScene===!0?L.overrideMaterial:null;for(let H=0,ne=_.length;H<ne;H++){let K=_[H],{object:ie,geometry:re,group:Ae}=K,Be=K.material;Be.allowOverride===!0&&B!==null&&(Be=B),ie.layers.test(W.layers)&&Tn(ie,L,W,re,Be,Ae)}}function Tn(_,L,W,B,H,ne){V!==null&&H.isNodeMaterial&&V.setObject(_,H),_.onBeforeRender(w,L,W,B,H,ne),_.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),H.onBeforeRender(w,L,W,B,_,ne),H.transparent===!0&&H.side===on&&H.forceSinglePass===!1?(H.side=pn,H.needsUpdate=!0,w.renderBufferDirect(W,L,B,H,_,ne),H.side=ai,H.needsUpdate=!0,w.renderBufferDirect(W,L,B,H,_,ne),H.side=on):w.renderBufferDirect(W,L,B,H,_,ne),_.onAfterRender(w,L,W,B,H,ne)}function $i(_){let L=0;for(let W of _)W.texture!==null&&L++;return L}function di(_,L,W){L.isScene!==!0&&(L=tt);let B=je.get(_),H=T.state.lights,ne=T.state.shadowsArray,K=H.state.version,ie=Se.getParameters(_,H.state,ne,L,W,T.state.lightProbeGridArray),re=Se.getProgramCacheKey(ie),Ae=B.programs;B.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Be=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;B.envMap=P.get(_.envMap||B.environment,Be),B.envMapRotation=B.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,Ae===void 0&&(_.addEventListener("dispose",et),Ae=new Map,B.programs=Ae,B.programVariants=new Map);let ke=Ae.get(re);if(ke!==void 0){if(B.currentProgram===ke&&B.lightsStateVersion===K)return fc(_,ie),ke}else ie.uniforms=Se.getUniforms(_),V!==null&&_.isNodeMaterial&&V.build(_,W,ie),_.onBeforeCompile(ie,w),ke=Se.acquireProgram(ie,re),Ae.set(re,ke),B.uniforms=ie.uniforms;let Re=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Re.clippingPlanes=Me.uniform),fc(_,ie),B.needsLights=sf(_),B.lightsStateVersion=K,B.needsLights&&(Re.ambientLightColor.value=H.state.ambient,Re.sunLights.value=H.state.sun,Re.sunLightShadows.value=H.state.sunShadow,Re.directionalLights.value=H.state.directional,Re.directionalLightShadows.value=H.state.directionalShadow,Re.spotLights.value=H.state.spot,Re.spotLightShadows.value=H.state.spotShadow,Re.rectAreaLights.value=H.state.rectArea,Re.ltc_1.value=H.state.rectAreaLTC1,Re.ltc_2.value=H.state.rectAreaLTC2,Re.pointLights.value=H.state.point,Re.pointLightShadows.value=H.state.pointShadow,Re.hemisphereLights.value=H.state.hemi,Re.sunShadowMatrix.value=H.state.sunShadowMatrix,Re.sunShadowCascade.value=H.state.sunShadowCascade,Re.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Re.spotLightMatrix.value=H.state.spotLightMatrix,Re.spotLightMap.value=H.state.spotLightMap,Re.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=$i(T.state.lightProbeGridArray),B.currentProgram=ke,B.uniformsList=null,ke}function Ki(_,L,W,B,H){let ne=je.get(_),K=ne.currentProgram.id+","+B+","+H,ie=ne.programVariants.get(K);return ie===void 0?(ie=di(_,L,W),ne.programVariants.set(K,ie)):(ne.currentProgram=ie,ne.uniformsList=null,ne.outputColorSpace=B,ne.toneMapping=H),ie}function La(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=Ta.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function fc(_,L){let W=je.get(_);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function dc(_,L,W,B,H){L.isScene!==!0&&(L=tt),Ke.resetTextureUnits();let ne=L.fog,K=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,ie=pe===null?w.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:pt.workingColorSpace,re=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ae=P.get(B.envMap||K,re),Be=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Re=!!W.morphAttributes.position,Ge=!!W.morphAttributes.normal,it=!!W.morphAttributes.color,Ve=oi;B.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Ve=w.toneMapping);let Ze=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yt=Ze!==void 0?Ze.length:0,He=je.get(B),xt=T.state.lights;if($===!0&&(se===!0||_!==ge)){let It=_===ge&&B.id===oe;Me.setState(B,_,It)}let ct=!1,Lt=!1;B.version===He.__version?He.needsLights&&He.lightsStateVersion!==xt.state.version||H.isBatchedMesh&&He.batching===!1||!H.isBatchedMesh&&He.batching===!0||H.isBatchedMesh&&He.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&He.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&He.instancing===!1||!H.isInstancedMesh&&He.instancing===!0||H.isSkinnedMesh&&He.skinning===!1||!H.isSkinnedMesh&&He.skinning===!0||H.isInstancedMesh&&He.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&He.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&He.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&He.instancingMorph===!1&&H.morphTexture!==null||He.envMap!==Ae||B.fog===!0&&He.fog!==ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Me.numPlanes||He.numIntersection!==Me.numIntersection)||He.vertexAlphas!==Be||He.vertexTangents!==ke||He.morphTargets!==Re||He.morphNormals!==Ge||He.morphColors!==it||He.morphTargetsCount!==yt||He.numLightProbeGrids!==$i(T.state.lightProbeGridArray)?ct=!0:(He.outputColorSpace!==ie||He.toneMapping!==Ve)&&(Lt=!0):(ct=!0,He.__version=B.version);let Vt=He.currentProgram;(ct===!0||Lt===!0)&&(Vt=Lt===!0?Ki(B,L,H,ie,Ve):di(B,L,H),V&&B.isNodeMaterial&&V.onUpdateProgram(B,Vt,He));let ji=!1,Qi=!1,ws=!1,vt=Vt.getUniforms(),jt=He.uniforms;if(Ie.useProgram(Vt.program)&&(ji=!0,Qi=!0,ws=!0),B.id!==oe&&(oe=B.id,Qi=!0),ji||ge!==_){Ie.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),vt.setValue(Y,"projectionMatrix",_.projectionMatrix),vt.setValue(Y,"viewMatrix",_.matrixWorldInverse);let qt=vt.map.cameraPosition;qt!==void 0&&qt.setValue(Y,ze.setFromMatrixPosition(_.matrixWorld)),qe.logarithmicDepthBuffer&&vt.setValue(Y,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&vt.setValue(Y,"isOrthographic",_.isOrthographicCamera===!0),ge!==_&&(ge=_,Qi=!0,ws=!0)}if(He.needsLights&&(xt.state.sunShadowMap.length>0&&vt.setValue(Y,"sunShadowMap",xt.state.sunShadowMap,Ke),xt.state.directionalShadowMap.length>0&&vt.setValue(Y,"directionalShadowMap",xt.state.directionalShadowMap,Ke),xt.state.spotShadowMap.length>0&&vt.setValue(Y,"spotShadowMap",xt.state.spotShadowMap,Ke),xt.state.pointShadowMap.length>0&&vt.setValue(Y,"pointShadowMap",xt.state.pointShadowMap,Ke)),H.isSkinnedMesh){vt.setOptional(Y,H,"bindMatrix"),vt.setOptional(Y,H,"bindMatrixInverse");let It=H.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),vt.setValue(Y,"boneTexture",It.boneTexture,Ke))}H.isBatchedMesh&&(vt.setOptional(Y,H,"batchingTexture"),vt.setValue(Y,"batchingTexture",H._matricesTexture,Ke),vt.setOptional(Y,H,"batchingIdTexture"),vt.setValue(Y,"batchingIdTexture",H._indirectTexture,Ke),vt.setOptional(Y,H,"batchingColorTexture"),H._colorsTexture!==null&&vt.setValue(Y,"batchingColorTexture",H._colorsTexture,Ke));let Jn=W.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&E.update(H,W,Vt),(Qi||He.receiveShadow!==H.receiveShadow)&&(He.receiveShadow=H.receiveShadow,vt.setValue(Y,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(jt.envMapIntensity.value=L.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Q2()),Qi){if(vt.setValue(Y,"toneMappingExposure",w.toneMappingExposure),He.needsLights&&rr(jt,ws),ne&&B.fog===!0&&Le.refreshFogUniforms(jt,ne),Le.refreshMaterialUniforms(jt,B,k,G,T.state.transmissionRenderTarget[_.id]),He.needsLights&&He.numLightProbeGrids>0){let It=M,qt=0;for(let pi of T.state.lightProbeGridArray)pi.texture!==null&&(It.textures[qt]=pi.texture,It.min[qt]=pi.boundingBox.min,It.max[qt]=pi.boundingBox.max,It.resolution[qt]=pi.resolution,It.intensity[qt]=pi.intensity,qt++);for(let pi in It)It[pi].length=qt;jt.probesSH.value=It.textures,jt.probesMin.value=It.min,jt.probesMax.value=It.max,jt.probesResolution.value=It.resolution,jt.probesIntensity.value=It.intensity}Ta.upload(Y,La(He),jt,Ke)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ta.upload(Y,La(He),jt,Ke),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&vt.setValue(Y,"center",H.center),vt.setValue(Y,"modelViewMatrix",H.modelViewMatrix),vt.setValue(Y,"normalMatrix",H.normalMatrix),vt.setValue(Y,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let It=B.uniformsGroups;for(let qt=0,pi=It.length;qt<pi;qt++){let _p=It[qt];we.update(_p,Vt),we.bind(_p,Vt)}}return Vt}function rr(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function sf(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(_,L,W){let B=je.get(_);B.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),je.get(_.texture).__webglTexture=L,je.get(_.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let W=je.get(_);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,W=0){pe=_,ae=L,Q=W;let B=null,H=!1,ne=!1;if(_){let ie=je.get(_);if(ie.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(Y.FRAMEBUFFER,ie.__webglFramebuffer),Pe.copy(_.viewport),Ce.copy(_.scissor),fe=_.scissorTest,Ie.viewport(Pe),Ie.scissor(Ce),Ie.setScissorTest(fe),oe=-1;return}else if(ie.__webglFramebuffer===void 0)Ke.setupRenderTarget(_);else if(ie.__hasExternalTextures)Ke.rebindTextures(_,je.get(_.texture).__webglTexture,je.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Be=_.depthTexture;if(ie.__boundDepthTexture!==Be){if(Be!==null&&je.has(Be)&&(_.width!==Be.image.width||_.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(_)}}let re=_.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(ne=!0);let Ae=je.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ae[L])?B=Ae[L][W]:B=Ae[L],H=!0):_.samples>0&&Ke.useMultisampledRTT(_)===!1?B=je.get(_).__webglMultisampledFramebuffer:Array.isArray(Ae)?B=Ae[W]:B=Ae,Pe.copy(_.viewport),Ce.copy(_.scissor),fe=_.scissorTest}else Pe.copy(he).multiplyScalar(k).round(),Ce.copy(me).multiplyScalar(k).round(),fe=de;if(W!==0&&(B=D),Ie.bindFramebuffer(Y.FRAMEBUFFER,B)&&Ie.drawBuffers(_,B),Ie.viewport(Pe),Ie.scissor(Ce),Ie.setScissorTest(fe),H){let ie=je.get(_.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+L,ie.__webglTexture,W)}else if(ne){let ie=L;for(let re=0;re<_.textures.length;re++){let Ae=je.get(_.textures[re]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+re,Ae.__webglTexture,W,ie)}}else if(_!==null&&W!==0){let ie=je.get(_.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ie.__webglTexture,W)}oe=-1};function q(_){let L=je.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=qe.textureFormatReadable(_.format),L.__typeReadable=qe.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,W,B,H,ne,K,ie=0){if(!(_&&_.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&K!==void 0&&(re=re[K]),Array.isArray(re)&&(re=re[0]),re){let Ae=Ie.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,re);try{let Be=_.textures[ie],ke=Be.format,Re=Be.type;_.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ie);let Ge=q(Be);if(Ge.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-B&&W>=0&&W<=_.height-H&&Y.readPixels(L,W,B,H,le.convert(ke),le.convert(Re),ne)}finally{Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(_,L,W,B,H,ne,K,ie=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&K!==void 0&&(re=re[K]),Array.isArray(re)&&(re=re[0]),re)if(L>=0&&L<=_.width-B&&W>=0&&W<=_.height-H){let Ae=Ie.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,re);let Be=_.textures[ie],ke=Be.format,Re=Be.type;_.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ie);let Ge=q(Be);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,it),Y.bufferData(Y.PIXEL_PACK_BUFFER,ne.byteLength,Y.STREAM_READ),Y.readPixels(L,W,B,H,le.convert(ke),le.convert(Re),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Ae);let Ve=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await X0(Y,Ve,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,it),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,ne),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(it),Y.deleteSync(Ve),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,W=0){let B=Math.pow(2,-W),H=Math.floor(_.image.width*B),ne=Math.floor(_.image.height*B),K=L!==null?L.x:0,ie=L!==null?L.y:0;Ke.setTexture2D(_,0),Ie.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,W,0,0,K,ie,H,ne),Ie.unbindTexture()},this.copyTextureToTexture=function(_,L,W=null,B=null,H=0,ne=0){let K,ie,re,Ae,Be,ke,Re,Ge,it,Ve=_.isCompressedTexture?_.mipmaps[ne]:_.image;if(W!==null)K=W.max.x-W.min.x,ie=W.max.y-W.min.y,re=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,Be=W.min.y,ke=W.isBox3?W.min.z:0;else{let vt=Math.pow(2,-H);K=Math.floor(_.width*vt),ie=Math.floor(_.height*vt),_.isDataArrayTexture?re=Ve.depth:_.isData3DTexture?re=Math.floor(Ve.depth*vt):re=1,Ae=0,Be=0,ke=0}B!==null?(Re=B.x,Ge=B.y,it=B.z):(Re=0,Ge=0,it=0);let Ze=le.convert(L.format),yt=le.convert(L.type),He;L.isData3DTexture?(Ke.setTexture3D(L,0),He=Y.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ke.setTexture2DArray(L,0),He=Y.TEXTURE_2D_ARRAY):(Ke.setTexture2D(L,0),He=Y.TEXTURE_2D),Ie.activeTexture(Y.TEXTURE0),Ie.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,L.flipY),Ie.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),Ie.pixelStorei(Y.UNPACK_ALIGNMENT,L.unpackAlignment);let xt=Ie.getParameter(Y.UNPACK_ROW_LENGTH),ct=Ie.getParameter(Y.UNPACK_IMAGE_HEIGHT),Lt=Ie.getParameter(Y.UNPACK_SKIP_PIXELS),Vt=Ie.getParameter(Y.UNPACK_SKIP_ROWS),ji=Ie.getParameter(Y.UNPACK_SKIP_IMAGES);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,Ve.width),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ve.height),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ae),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,Be),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,ke);let Qi=_.isDataArrayTexture||_.isData3DTexture,ws=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let vt=je.get(_),jt=je.get(L),Jn=je.get(vt.__renderTarget),It=je.get(jt.__renderTarget);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Jn.__webglFramebuffer),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<re;qt++)Qi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,je.get(_).__webglTexture,H,ke+qt),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,je.get(L).__webglTexture,ne,it+qt)),Y.blitFramebuffer(Ae,Be,Ae+K,Be+ie,Re,Ge,Re+K,Ge+ie,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(H!==0||_.isRenderTargetTexture||je.has(_)){let vt=je.get(_),jt=je.get(L);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,O),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,X);for(let Jn=0;Jn<re;Jn++)Qi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,vt.__webglTexture,H,ke+Jn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,vt.__webglTexture,H),ws?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,jt.__webglTexture,ne,it+Jn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,jt.__webglTexture,ne),H!==0?Y.blitFramebuffer(Ae,Be,Ae+K,Be+ie,Re,Ge,Re+K,Ge+ie,Y.COLOR_BUFFER_BIT,Y.NEAREST):ws?Y.copyTexSubImage3D(He,ne,Re,Ge,it+Jn,Ae,Be,K,ie):Y.copyTexSubImage2D(He,ne,Re,Ge,Ae,Be,K,ie);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ws?_.isDataTexture||_.isData3DTexture?Y.texSubImage3D(He,ne,Re,Ge,it,K,ie,re,Ze,yt,Ve.data):L.isCompressedArrayTexture?Y.compressedTexSubImage3D(He,ne,Re,Ge,it,Ve.width,Ve.height,re,Ze,Ve.data):Y.texSubImage3D(He,ne,Re,Ge,it,K,ie,re,Ze,yt,Ve):_.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,ne,Re,Ge,K,ie,Ze,yt,Ve.data):_.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,ne,Re,Ge,Ve.width,Ve.height,Ze,Ve.data):Y.texSubImage2D(Y.TEXTURE_2D,ne,Re,Ge,K,ie,Ze,yt,Ve);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,xt),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,ct),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,Lt),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,Vt),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,ji),ne===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&Y.generateMipmap(He),Ie.unbindTexture()},this.initRenderTarget=function(_){je.get(_).__webglFramebuffer===void 0&&Ke.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ke.setTextureCube(_,0):_.isData3DTexture?Ke.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ke.setTexture2DArray(_,0):Ke.setTexture2D(_,0),Ie.unbindTexture()},this.resetState=function(){ae=0,Q=0,pe=null,Ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Fg=[[19.320159999999998,24.36,153.72,7.53,7.35,.195,.105,-.018],[41.07044,18.389999999999997,152.89,4.51,4.69,.224,.046,.03],[56.404300000000006,17.410000000000004,146.04999999999998,4.02,4.23,.25,.081,.066],[68.80861,15.680000000000001,136.29,3.53,3.85,.245,.051,.115],[80.23626,14.01,122.96,2.88,3.35,.272,-.103,.258]];var Og=[[19.320159999999998,24.08,152.98,7.53,7.35,.195,.105,-.018],[41.07044,18.109999999999996,152.47,4.51,4.69,.224,.046,.03],[56.404300000000006,17.130000000000003,145.88,4.02,4.23,.25,.081,.066],[68.80861,15.4,136.5,3.53,3.85,.245,.051,.115],[80.23626,13.73,123.32,2.88,3.35,.272,-.103,.258]];var nS=s=>"vec"+s.length+"("+s.map(e=>e.toFixed(7)).join(",")+")",Bg=s=>s.map(e=>"pedicure(id,p,"+[e.slice(0,3),e.slice(3,5),e.slice(5)].map(nS).join(",")+");").join(`
`),iS=Bg(Fg),sS=Bg(Og),zg=`void pedicure(inout vec4 best,vec3 p,vec3 c,vec2 radii,vec3 angles) {
 vec3 d=p-c;
 float a=angles.y;
 vec2 dir=vec2(sin(a),cos(a));
 float u=dot(dir.yx*vec2(1.,-1.),d.xz);
 float v=dot(dir,d.xz);
 float h=d.y+angles.x*v+angles.z*u;
 if(h< -6.2 || h>3.0 || abs(u)>radii.x*1.64 || abs(v)>radii.y*1.60)return;
 vec2 st=vec2(u-angles.z*h, v-angles.x*h*.84)/radii;
 st.y+=.059*st.x*st.x;
 st.x*=1.037;st.y*=.972;
 st.x*=1.+.018*st.y+.019*st.y*st.y;
 float exponent=mix(2.16,3.45,smoothstep(-.81,.85,st.y));
 float r=pow(pow(abs(st.x),exponent)+pow(abs(st.y),exponent),1./exponent);
 float dist=(r-1.)*radii.x;
 if(dist<best.w)best=vec4(st,r,dist);
}
vec4 newPedis(vec3 pos){
 vec4 id=vec4(0.,0.,3.,12.);
 if(pos.y<6. || pos.y>34. || pos.z<100.)return id;
 vec3 p=vec3(abs(pos.x)-(pos.x<0.?11.7:0.),pos.yz);
 // Map the sculpted centre lines back to their nail frames. The lift on
 // the outer toes follows the curved distal phalanx.
 float nudge=.74*(1.-smoothstep(23.,35.,p.x))-.44*smoothstep(31.,39.,p.x)
             -.53*smoothstep(46.,54.,p.x);
 nudge*=smoothstep(109.,143.,p.z);
 nudge-=.54*smoothstep(59.,65.,p.x)+.22*smoothstep(72.,78.,p.x);
 nudge-=.19*smoothstep(48.,54.,p.x);
 p.z+=1.16;
 p.x-=nudge;
 if(pos.x>0.){
  ${sS}
 }else{
  ${iS}
 }
 return id;
}
// Manicure coordinates are orthogonal to the posed hand, not the curved
// fingers of the standing source mesh. Each nail lies on its own rounded pad.
vec2 handPlane(vec3 p) {
  vec2 q=vec2(p.x-456.5,abs(p.z)-267.);
  return vec2(dot(q,vec2(.98236,.187)),dot(q,vec2(.187,-.98236)));
}
void nailOnPad(inout vec4 id, vec2 q, float h, vec2 center, vec2 size, float shear){
 vec2 d=q-center;
 float u=d.y-shear*d.x;
 vec2 uv=vec2(u,d.x+u*shear)/size;
 if(max(abs(uv.x),abs(uv.y))>1.48)return;
 uv.y+=.052*uv.x*uv.x;
 uv.x*=1.-.024*uv.y;
 float e=mix(2.12,3.45,smoothstep(-.8,.73,uv.y));
 float r=pow(pow(abs(uv.x),e)+pow(abs(uv.y),e),1./e);
 r+=1.25*(1.-smoothstep(5.3,7.66,h));
 if(r<id.z)id=vec4(uv,r,(r-1.)*size.x);
}
vec4 manus(vec3 p){
 vec4 id=vec4(0.,0.,3.,12.);
 vec2 q=handPlane(p);
 if(q.x<80.||p.y<3.)return id;
 nailOnPad(id,q,p.y,vec2(152.25,28.93),vec2(4.38,5.72),.046);
 nailOnPad(id,q,p.y,vec2(160.72,9.19),vec2(4.66,5.91),.022);
 nailOnPad(id,q,p.y,vec2(154.43,-8.95),vec2(4.28,5.67),-.022);
 nailOnPad(id,q,p.y,vec2(131.0,-26.48),vec2(3.67,4.85),-.064);
 nailOnPad(id,q,p.y,vec2(92.22,64.75),vec2(5.24,6.12),.23);
 return id;
}
`;var kg=`
attribute vec4 design,texInfo,facial,touch;
attribute vec4 p0,p1,p2,p3,p4,p5,p6;
attribute vec4 bindPose;
uniform float correction,legArc;
uniform float progress,poseScale,mirror;
varying vec3 refPoint,wp,nrm,rp,anchor,info;
varying vec2 tc;
varying float tag,ao,aw,closure;
vec3 normalCode(float q){
 q+=32768.;
 vec2 xy=(vec2(mod(q,256.),floor(q/256.))-128.)/127.;
 vec3 n=vec3(xy,1.-abs(xy.x)-abs(xy.y));
 if(n.z<0.)n.xy=(1.-abs(n.yx))*sign(n.xy);
 return normalize(n);
}
vec4 readPose(float k){
 if(k<.5)return p0;
 if(k<1.5)return p1;
 if(k<2.5)return p2;
 if(k<3.5)return p3;
 if(k<4.5)return p4;
 if(k<5.5)return p5;
 return p6;
}
void main(){
 float phase=6.*progress;
 float i=min(floor(phase),5.);
 float f=phase-i;
 vec4 a=readPose(i),b=readPose(i+1.);
 vec3 c=i<1.?2.*a.xyz-b.xyz:readPose(i-1.).xyz;
 vec3 d=i>4.?2.*b.xyz-a.xyz:readPose(i+2.).xyz;
 wp=(a.xyz+.5*f*(b.xyz-c+f*(2.*c-5.*a.xyz+4.*b.xyz-d+f*(3.*(a.xyz-b.xyz)+d-c))))/poseScale;
 refPoint=bindPose.xyz/32.;
 nrm=normalize(mix(normalCode(a.w),normalCode(b.w),f));
 if(correction>0.){
  vec3 delta=p0.xyz/poseScale-wp;
  wp+=correction*delta;
  wp.xy+=legArc*vec2(-delta.y,delta.x)*correction*(1.-correction);
  nrm=normalize(mix(nrm,normalCode(p0.w),correction));
 }
 wp.z*=mirror;nrm.z*=mirror;
 rp=design.xyz/16.;tag=design.w;tc=texInfo.xy/(tag<2.5?30000.:1024.);
 ao=texInfo.z/30000.;aw=texInfo.w/30000.;
 anchor=facial.xyz/16.;info=vec3(facial.w,touch.xy)/30000.;
 closure=mix(touch.z,touch.w,progress)/30000.;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}
`,Vg=`
varying vec3 refPoint,wp,nrm,rp,anchor,info;
varying vec2 tc;
varying float tag,ao,aw,closure;
uniform float progress,plum,upright;
uniform sampler2D face,body;
float gauss(float v,float w){return exp(-v*v/(w*w));}
float sat(float v){return clamp(v,0.,1.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float G(float d,float falloff){return pow(max(0.,d),falloff);}
${zg}
float thread(float t,float c,float wide){
 float w=clamp(fwidth(t)*.54,.0001,.035);
 return 1.-S(wide-w,wide+w,abs(t-c));
}
void main(){
 vec3 n=normalize(nrm),v=normalize(cameraPosition-wp);
 // Skin is closed and has outward normals. Keep them continuous at grazing angles.
 if(abs(tag-2.5)>.75 && dot(n,v)<0.)n=-n;
 vec3 key=normalize(mix(vec3(-.37,.84,.61),vec3(.65,.72,.51),upright)),fill=normalize(vec3(.82,.43,.18)),rim=normalize(vec3(-.29,.5,-.97));
 float d=dot(n,key),f=dot(n,fill),r=dot(n,rim),fres=G(1.-sat(dot(n,v)),3.);
 float k=S(-.34,1.12,d),m=S(-.32,1.15,f),ed=G(r,2.);
 float h=max(0.,dot(n,normalize(v+key))),h2=max(0.,dot(n,normalize(v+rim)));
 float noise=fract(sin(dot(floor(rp*2.4),vec3(2.09,4.23,7.17)))*23772.05)-.5;
 float skin=1.,hair=0.,gloss=.032,shine=0.,occ=ao,metal=0.,eye=0.;
 float x=abs(rp.x),y=rp.y,z=rp.z;
 int mat=int(floor(tag+.5));
 vec3 ivory=vec3(.786,.550,.481);
 vec3 al=ivory;
 float ink=0.;
 if(mat==1){
    vec3 c=texture2D(face,tc).rgb;
    float yy=anchor.y,zz=anchor.z,xx=abs(anchor.x-4.);
    vec3 base=pow(max(c,vec3(.001)),vec3(2.24));
    eye=S(1518.,1535.,yy)*(1.-S(1552.,1562.,yy))*(1.-S(49.,65.,xx))*S(66.,78.,zz);
    hair=(1.-S(.31,.621,c.r))*(1.-eye);
    float lip=(1.-S(15.,26.,xx))*(1.-S(7.,14.,abs(yy-1475.)))*S(78.,94.,zz);
    float cheek=S(47.,60.,xx)*(1.-S(75.,83.,xx))*S(1460.,1485.,yy)*(1.-S(1523.,1533.,yy))*S(33.,50.,zz)*S(.43,.67,c.r);
    base=mix(base,vec3(.818,.539,.476),cheek*.82);
    if(plum<.5) {
     float dark=max(S(1510.,1600.,yy)*(1.-S(5.,62.,zz)),info.x);
     dark=max(dark,info.z*(1.-S(1523.,1548.,yy)));
     hair=max(hair,dark);
     base=mix(base,max(vec3(.011,.008,.009),base*vec3(.155,.158,.157)),hair);
     float jaw=info.y*(1.-S(1414.,1439.,yy));
     base=mix(base,vec3(.719,.493,.443),jaw);
     hair*=1.-jaw;
    }else{
     hair=max(hair,info.x*.97);
     base=mix(base,base*vec3(.85,.73,.64),hair);
     base=mix(base,vec3(.055,.032,.026),info.x*.82);
    }
    skin=(1.-hair)*(1.-eye);
    al=mix(base,ivory,.49*skin*(1.-.94*lip)*S(.52,.75,c.r));
    float chin=(1.-S(1441.,1464.,yy))*S(50.,85.,zz)*skin;
    al=mix(al,ivory,chin*.74);
    al*=1.-vec3(.015,.11,.093)*lip;
    al*=1.-vec3(.008,.09,.074)*gauss(xx-36.,23.)*gauss(yy-1512.,17.)*skin;
    al*=1.+vec3(.11,.09,.09)*eye;
    al=mix(al,al*vec3(.76,.86,.96),hair);
    al*=1.-vec3(.055,.065,.052)*skin;
    occ*=1.-.59*S(1425.,1470.,yy)*S(18.,51.,zz)*(1.-hair);
    shine+=.35*eye*G(h,120.);
 }else if(mat==2||mat==3){
   float limb=mat==3?1.:max(aw,info.x);
   
   float pads=S(81.,122.,z)*(1.-S(31.,47.,y));
   al*=1.-pads*vec3(.009,.035,.017);
   al*=1.-limb*vec3(.006,.043,.032)*gauss(y-803.,22.);
   // Tint the turning form once. Let the actual surface carry the light.
   al*=1.-vec3(.013,.059,.055)*gauss(y-72.,22.)*.69;
   if(y>297.&&y<659.){
     float u=481.-y;
     float local=1.-S(115.,163.,abs(u));
     float depth=sat((z+49.+.28*u)/(104.-.18*u));
     float lateral=x-(62.+.08*u)-(rp.x<0.?3.25:0.);
     float blush=gauss(u+3.,36.)*S(.40,.99,depth);
     float patellar=gauss(u,24.)*S(.61,.98,depth)*gauss(lateral,34.);
     float fold=gauss(u+1.5-.11*lateral,10.)*(1.-S(.022,.22,depth));
     // Broad, warm colour on the kneecap and a single soft contact line.
     al*=1.+vec3(.008,-.053,-.063)*blush-vec3(.009,.027,.021)*gauss(u,56.);
     al*=1.-vec3(.02,.054,.049)*fold;
     occ+=local*(.126-.054*progress)*fold;
     float shelf=S(.34,.72,depth)*(1.-S(.77,.98,depth));
     float centre=gauss(lateral+1.5,22.);
     float tendon=gauss(u-41.,37.)*gauss(lateral,14.)*S(.72,.98,depth);
     float sideBone=gauss(u-1.,16.3)*shelf;
     float roll=gauss(u-18.,11.)*shelf;
     float groove=u+2.-depth*27.+.048*lateral;
     float nick=gauss(groove,7.)*(1.-S(.105,.323,depth));
     float line=gauss(groove,2.3)*(1.-S(.105,.24,depth));
     // One short tapered crease, with soft reflected light from the calf.
     al*=1.+vec3(.047,.025,.017)*sideBone-vec3(.017,.047,.043)*roll;
     al*=1.+.046*tendon-.065*gauss(u-16.,9.)*centre*S(.6,.97,depth);
     al*=1.-vec3(.029,.091,.074)*patellar;
     al*=1.+vec3(.038,.021,.014)*gauss(u-31.,28.)*(1.-S(.17,.49,depth));
     occ+=.135*nick+.155*line;
     float smoothReflex=gauss(u+21.-depth*6.,19.)*gauss(depth-.2,.16);
     float head=gauss(u-34.,20.)*gauss(depth-.23,.19);
     float stretch=gauss(u+2.,34.)*gauss(depth-.48,.17);
     al*=1.+.058*smoothReflex+.061*head;
     al*=1.+vec3(.025,-.016,-.012)*stretch;
     // Increase bounce on the compressed side to retain separation in shade.
     shine+=.026*head+.021*smoothReflex;
     float sheen=gauss(u+4.,25.)*gauss(depth-.73,.14);
     shine+=.028*sheen;
     // A broad softbox reflection and a warmer light returned by the skin.
     float wide=S(-.09,.70,n.y)*S(.08,.62,abs(n.z));
     float glint=G(dot(n,normalize(v+vec3(.25,.9,.4))),19.);
     float warm=gauss(u,48.);
     float bounced=gauss(u-19.,23.)*gauss(depth-.18,.175);
     float rimLigament=gauss(u-14.,12.)*gauss(abs(lateral)-25.,13.)*S(.43,.74,depth);
     al*=1.-vec3(.049,.094,.087)*rimLigament;
     al*=1.+vec3(.04,-.027,-.018)*warm;
     shine+=.046*glint*local+.030*wide*warm+.026*bounced;
     float silk=gauss(u+2.,47.)*gauss(depth-.69,.23)*gauss(u+21.*(depth-.6),24.);
     shine+=.016*silk;
     al*=1.-.078*gauss(depth-.37,.18)*gauss(u-13.,11.)*S(13.,37.,abs(lateral));

     // Local soft occlusion where the hamstring rolls over the head of
     // the calf. Skin coordinates keep the shadow on the tissue in orbit.
     float flank=S(11.,32.,abs(lateral))*(1.-S(.42,.63,depth));
     float rearRoll=gauss(u-3.-(depth-.20)*34.,13.)*gauss(depth-.246,.21)*flank;
     float soleus=gauss(u-84.,42.)*gauss(depth-.32,.17)*flank;
     float hollow=gauss(u-45.,20.)*gauss(depth-.39,.20)*flank;
     occ+=(.21-.052*progress)*rearRoll+.055*hollow;
     al*=1.-vec3(.025,.045,.041)*rearRoll;
     shine+=.020*soleus+.012*head;
     shine+=.032*patellar*G(h,10.)+.02*G(h,14.)*sideBone+.013*tendon;

   }
   occ*=.47+S(620.,825.,y)*.31;
   occ=mix(occ,occ*.44,S(.32,.79,limb));
   occ=mix(occ,.032+occ*.082,S(.56,.92,limb)*(1.-S(1175.,1324.,y)));
   al*=1.-vec3(.02,.079,.066)*S(.32,.79,limb)*max(gauss(y-785.,33.),gauss(y-1100.,33.));
   if(mat==2){
     vec3 c=texture2D(body,tc).rgb;
     float tone=clamp((c.r+c.g*.5)/1.33,.6,1.14);
     float a=anchor.y;
     vec3 dye=texture2D(body,tc,1.65).rgb;
     float blouse=plum*S(1019.,1055.,a)*(1.-S(1375.,1390.,a))*S(-.09,-.008,dye.b-dye.r)*(1.-info.x);
     // Carry the lower ribbing continuously across the original UV seams.
     float binding=y-1143.9-15.8*pow(sat((z-11.)/124.),1.6);
     float feather=max(.49,fwidth(binding)*.65);
     // The original atlas includes the shadow of the old arm in the cloth.
     // Define the armhole by the cut of the garment instead of its colour.
     float band=plum*S(-feather,feather,binding);
     float panel=band*(1.-S(.19,.42,aw));
     float side=S(53.,86.,x);
     float armpit=side*(1.-S(1264.,1302.,y))*(1.-S(30.,57.,z));
     float delta=.597-aw-.32*(1.-S(1208.,1256.,y));
     float bwidth=max(.014,.6*fwidth(delta));
     float lining=S(-bwidth,bwidth,delta);
     blouse=max(blouse,lining*band*armpit);
     blouse*=1.-S(.012,.041,-delta)*(1.-S(1260.,1292.,y));
     blouse=mix(blouse,panel,1.-S(1166.,1189.,y));
     blouse*=(1.-S(135.,163.,x));
     blouse=mix(S(.34,.57,blouse),panel,1.-S(1163.,1178.,y));
     if(y>1052.){
        al=mix(al,al*vec3(1.01,.94,.935)*(.34+tone*.77),.48*S(1052.,1125.,y)*(1.-S(.05,.54,limb)));
        float navel=gauss(x,6.)*gauss(y-1078.,10.)*(1.-limb);
        al*=1.-navel*.24;
        al=mix(al,ivory*vec3(1.,.981,.975),plum*(1.-S(1160.,1194.,y))*S(1096.,1140.,y)*(1.-S(.05,.39,limb)));
        float clothLight=mix(.46+.76*clamp(dot(c,vec3(.5,.9,.2)),.38,1.02),1.06,side*.84);
        al=mix(al,vec3(.451,.385,.595)*clothLight,blouse);
        al*=1.-.12*gauss(delta-.026,.017)*armpit*blouse;
        float stitch=gauss(binding-1.15,1.08)-.64*gauss(binding-2.84,1.35);
        al*=1.-.115*stitch*blouse;
        skin=1.-blouse;
     }
     float cuff=y-772.-.053*(x-84.)-.032*(z-22.);
     float seam=1039.+.065*(41.-z);
     float edgeWidth=max(.52*fwidth(cuff),.19);
     float liner=S(-edgeWidth,edgeWidth,cuff)*(1.-S(seam-1.,seam+1.,y))*(1.-limb);
     al=mix(al,mix(vec3(.017,.016,.019),vec3(.062,.048,.112),plum)*(1.-.21*gauss(cuff-9.,1.05)),liner);
     skin*=1.-liner;
     occ+=.27*liner+.25*S(705.,766.,y)*(1.-S(785.,880.,y))*(1.-limb);
     if(y<114.)al*=vec3(.99,.968,.969)*(1.-.063*gauss(y-21.,16.));
     if((y<48.&&z>89.)||(limb>.65&&y<870.)){
       vec4 bed=limb>.65?manus(refPoint):newPedis(anchor);
       float aa=clamp(fwidth(bed.z)*.55,.035,.46);
       float nm=1.-smoothstep(1.-aa,1.+aa,bed.z);
       float moon=1.-S(.18,.42,length(bed.xy*vec2(.71,1.54)+vec2(0.,1.36)));
       vec3 rose=mix(vec3(.927,.561,.557),vec3(.996,.727,.674),.46*moon+.94*S(.64,.88,bed.y));
       if(limb>.65){
         vec2 local=handPlane(refPoint);
         // Each hinge has its own axis and curvature. Pair a short broken
         // crease with a softer compression line that fades at the sides.
         vec4 ray=vec4(78.,114.,137.,27.4);
         if(local.y>40.) ray=vec4(52.,75.,76.,59.);
         else if(local.y>18.) ray=vec4(78.,114.,137.,27.4);
         else if(local.y>0.) ray=vec4(81.5,119.,145.,8.95);
         else if(local.y> -18.)ray=vec4(77.,112.,139.,-8.9);
         else ray=vec4(71.,99.,119.,-25.);
         float thumb=step(40.,local.y);
         float rel=local.y-ray.w;
         float onBack=S(.26,.90,n.y)*S(6.,12.,refPoint.y);
         float u=local.x-ray.y+(.043*rel-.16*sign(ray.w))*rel;
         u=mix(u,local.x-75.+.56*rel,thumb);
         float w=local.x-ray.z+.026*rel*rel-.055*rel;
         float span=gauss(rel,4.4)*onBack;
         float arc1=u+.11*sin(1.3*rel+.21*ray.x)+.063*sin(2.7*rel);
         float arc2=w-.19*sin(1.47*rel);
         float folds=gauss(arc1-.29,.32)+.65*gauss(arc1+1.52,.26)*gauss(rel+1.2,3.2)+.38*gauss(arc1-1.68,.28)*gauss(rel-1.,3.3);
         folds+=(1.-thumb)*.84*(gauss(arc2-.22,.28)+.54*gauss(arc2+1.3,.23));
         float knuckle=gauss(u,5.8)+.76*gauss(w,4.25)*(1.-thumb)+.86*gauss(local.x-ray.x,9.6);
         float edge=gauss(arc1+.11,.27)+.66*gauss(arc2+.29,.31)*(1.-thumb);
         float aaJoint=1.-S(.38,1.29,fwidth(local.x));
         al*=1.-vec3(.002,.098,.081)*S(5.,14.,refPoint.y)*gauss(rel,8.)*knuckle;
         al*=1.+span*aaJoint*(.066*edge-.132*folds);
         float valley=onBack*(
             gauss(local.x-80.,13.)*gauss(local.y-18.,5.7)+
             gauss(local.x-78.,13.)*gauss(local.y,5.3)+
             gauss(local.x-74.,12.)*gauss(local.y+17.9,5.3)+
             .5*gauss(local.x-59.,13.)*gauss(local.y-37.,6.8));
         al*=1.-vec3(.029,.064,.060)*valley;
         al*=1.+.041*onBack*gauss(rel,3.1)*gauss(local.x-ray.x+15.,22.);
         shine+=.047*knuckle*G(h,13.)*span;
         rose=mix(vec3(.884,.477,.444),vec3(.943,.628,.602),.35+.27*moon+.14*bed.y);
         rose=mix(rose,vec3(.99,.818,.743),S(.799,.916,bed.y+.048*bed.x*bed.x));
         shine+=nm*.155*gauss(bed.x-.31,.15)*gauss(bed.y+.045,.49);
       }
       rose*=1.-.105*bed.z*bed.z;
       al=mix(al,rose,nm);
       shine+=nm*.093*gauss(bed.x+.24,.245)*gauss(bed.y-.11,.69);
       al*=1.-(limb>.65?.178:.122)*gauss(bed.z-1.,.155);
       shine+=nm*(.078*G(h,25.)+.041*G(h2,37.));
     }
   }
 }else if(mat==4||mat==5){
   skin=0.;
   al=vec3(.481,.489,.493);
   float u=tc.x;
   if(mat==5)al*=1.-.115*thread(u,.119,.004);
   float weave=(sin(4.1*rp.x+3.57*y)+sin(3.61*z-5.17*y))*.5;
   al*=1.+(.02*weave+.072*noise)*(1.-S(.3,1.75,length(fwidth(rp))));
   occ*=.77;
 }else if(mat==6||mat==12){
   skin=0.;al=mat==6?vec3(.802,.758,.694):vec3(.77,.465,.165);metal=.54;
 }else if(mat==7){
   skin=0.;float t=tc.x;
   float ribbon=max(max(thread(t,.547,.006),thread(t,.575,.006)),max(thread(t,.941,.006),thread(t,.969,.006)));
   al=vec3(.020,.020,.019)*(.603+.614*tc.y-.28*thread(t,.253,.005)-.19*thread(t,.113,.004));
   al=mix(al,vec3(.914,.896,.86),ribbon);ink=1.;
 }else if(mat==9){
   skin=0.;float t=tc.x;
   float ribbon=thread(t,.972,.0038)+.36*thread(t,.959,.0019);
   al=vec3(.089,.076,.158)*(.95+.094*tc.y-.251*(1.-S(.111,.124,t))-.36*thread(t,.116,.0024));
   al=mix(al,vec3(.427,.388,.56),.67*ribbon);
   al*=1.-.36*info.z;occ*=.63;
 }else if(mat==8||mat==10){
   al=mat==8?vec3(.009,.008,.009):vec3(.028,.02,.054);skin=0.;ink=1.;
 }else if(mat==13){
   al=vec3(.022,.014,.014)*(.91+.095*sin(tc.x*55.)+.044*sin(tc.y*107.));
   hair=1.;skin=0.;occ=min(.43,ao);
 }else if(mat==14){al=info;skin=0.;}
 else if(mat==11){occ*=.68;al*=vec3(.958,.917,.898);}
 // Both halves of the upper neck use one continuous skin and normal field.
 float neck=0.;
 if(upright<.5)if((plum>.5&&(mat==1||mat==2))||(plum<.5&&(mat==1||mat==11))){
   float lat=abs(wp.z+3.);
   float arc=wp.x+(plum>.5?143.:137.)+.012*lat*lat;
   float front=wp.y+.008*lat*lat;
   neck=(1.-S(10.,29.,abs(arc)))*(1.-S(40.,53.,lat))*S(89.,115.,wp.y)*(1.-S(146.,159.,front));
   vec3 shared=normalize(vec3(16.-min(arc,16.),wp.y-92.,wp.z+3.));
   if(plum<.5) shared=normalize(vec3(26.-clamp(arc,-25.,22.),26.+arc,(wp.z+3.)*.78));
   n=normalize(mix(n,shared,neck));
   skin=mix(skin,1.,neck);
   al=mix(al,ivory*vec3(.978,.941,.932),neck);
   occ=mix(occ,.155+.072*gauss(arc+2.,12.),neck);
   d=dot(n,key);f=dot(n,fill);r=dot(n,rim);
   k=S(-.34,1.12,d);m=S(-.32,1.15,f);ed=G(r,2.);
   h=max(0.,dot(n,normalize(v+key)));h2=max(0.,dot(n,normalize(v+rim)));
   fres=G(1.-sat(dot(n,v)),3.);
 }
 vec3 irradiance=mix(vec3(.245,.224,.247),vec3(.428,.416,.461),n.y*.5+.5);
 irradiance+=k*vec3(.726,.698,.679)+m*vec3(.24,.261,.297)+ed*vec3(.588,.626,.69);
 irradiance+=vec3(.044,.047,.044)*(1.-S(-1.,-.11,n.y));
 vec3 rgb=al*irradiance;
 rgb+=vec3(.039,.008,.006)*skin*gauss(d-.09,.48);
 shine+=G(h,22.)*(.009+.025*skin+.022*hair)+G(h2,22.)*(.016+.028*skin+.036*hair);
 shine+=fres*(.013+.073*ed+skin*(.017+.072*ed));
 shine+=metal*(.34*G(h,49.)+.2*G(h2,27.));
 rgb+=shine*(1.-.67*ink)*(1.-.52*hair);
 float proximity=closure*(1.-.62*upright)*(1.-.90*neck);
 float amount=(mat==1?.36:mat==11?.49:mat==7||mat==9?.45:.84);
 // No extra deep crease along the preserved popliteal curve.
 if(mat==2)amount*=.97-.66*gauss(y-477.,127.);
 float contact=amount*proximity;
 rgb*=exp(-vec3(.89,1.10,1.17)*contact-vec3(.86,.97,1.0)*min(.91,occ));
 rgb*=.69+.31*S(0.,49.,wp.y);
 rgb*=.78+.22*S(.05,4.1,wp.y);
 rgb+=vec3(.014,.006,.004)*occ*skin;
 vec3 bright=max(rgb-.7,vec3(0.));
 rgb=min(rgb,vec3(.70))+bright/(1.+3.37*bright);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
}
`;/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.4
*/var On=Uint8Array,Ia=Uint16Array,rS=Int32Array,Gg=new On([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hg=new On([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),aS=new On([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wg=function(s,e){for(var t=new Ia(31),n=0;n<31;++n)t[n]=e+=1<<s[n-1];for(var i=new rS(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)i[r]=r-t[n]<<5|n;return{b:t,r:i}},Xg=Wg(Gg,2),qg=Xg.b,oS=Xg.r;qg[28]=258,oS[258]=28;var Yg=Wg(Hg,0),lS=Yg.b,cb=Yg.r,up=new Ia(32768);for(St=0;St<32768;++St)Ji=(St&43690)>>1|(St&21845)<<1,Ji=(Ji&52428)>>2|(Ji&13107)<<2,Ji=(Ji&61680)>>4|(Ji&3855)<<4,up[St]=((Ji&65280)>>8|(Ji&255)<<8)>>1;var Ji,St,cc=(function(s,e,t){for(var n=s.length,i=0,r=new Ia(e);i<n;++i)s[i]&&++r[s[i]-1];var a=new Ia(e);for(i=1;i<e;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(t){o=new Ia(1<<e);var l=15-e;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=e-s[i],u=a[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[up[u]>>l]=c}else for(o=new Ia(n),i=0;i<n;++i)s[i]&&(o[i]=up[a[s[i]-1]++]>>15-s[i]);return o}),hc=new On(288);for(St=0;St<144;++St)hc[St]=8;var St;for(St=144;St<256;++St)hc[St]=9;var St;for(St=256;St<280;++St)hc[St]=7;var St;for(St=280;St<288;++St)hc[St]=8;var St,Zg=new On(32);for(St=0;St<32;++St)Zg[St]=5;var St;var cS=cc(hc,9,1);var hS=cc(Zg,5,1),cp=function(s){for(var e=s[0],t=1;t<s.length;++t)s[t]>e&&(e=s[t]);return e},hi=function(s,e,t){var n=e/8|0;return(s[n]|s[n+1]<<8)>>(e&7)&t},hp=function(s,e){var t=e/8|0;return(s[t]|s[t+1]<<8|s[t+2]<<16)>>(e&7)},uS=function(s){return(s+7)/8|0},fS=function(s,e,t){return(e==null||e<0)&&(e=0),(t==null||t>s.length)&&(t=s.length),new On(s.subarray(e,t))};var dS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ui=function(s,e,t){var n=new Error(e||dS[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,ui),!t)throw n;return n},pS=function(s,e,t,n){var i=s.length,r=n?n.length:0,a=i*8,o=!t,l=e.i,c=o||l!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,p=e.d,v=e.m,m=e.n;if(!i||h&&!d)return o?new On(0):t.subarray(0,e.b||0);o&&(t=new On(i*3));var g=function(he){var me=t.length;if(he>me){var de=new On(Math.max(me*2,he));de.set(t),t=de}};do{if(!d){h=hi(s,u,1);var y=hi(s,u+1,3);if(u+=3,y)if(y==1)d=cS,p=hS,v=9,m=5;else if(y==2){var T=hi(s,u,31)+257,x=hi(s,u+10,15)+4,S=T+hi(s,u+5,31)+1;u+=14;for(var R=new On(S),w=new On(19),C=0;C<x;++C)w[aS[C]]=hi(s,u+C*3,7);u+=x*3;for(var V=cp(w),D=(1<<V)-1,O=cc(w,V,1),C=0;C<S;){var X=O[hi(s,u,D)];u+=X&15;var b=X>>4;if(b<16)R[C++]=b;else{var ae=0,Q=0;for(b==16?(Q=3+hi(s,u,3),u+=2,ae=R[C-1]):b==17?(Q=3+hi(s,u,7),u+=3):b==18&&(Q=11+hi(s,u,127),u+=7);Q--;)R[C++]=ae}}var pe=R.subarray(0,T),oe=R.subarray(T);v=cp(pe),m=cp(oe),d=cc(pe,v,1),p=cc(oe,m,1)}else ui(1);else{var b=uS(u)+4,M=s[b-4]|s[b-3]<<8,I=b+M;if(I>i){l&&ui(0);break}c&&g(f+M),t.set(s.subarray(b,Math.min(I,b+t.length-f)),f),e.b=f+=M,e.p=u=I*8,e.f=h;continue}if(u>a){l&&ui(0);break}}c&&g(f+131072);for(var ge=(1<<v)-1,Pe=(1<<m)-1,Ce=u;;Ce=u){var ae=d[hp(s,u)&ge],fe=ae>>4;if(u+=ae&15,u>a){l&&ui(0);break}if(ae||ui(2),fe<256)t[f++]=fe;else if(fe==256){Ce=u,d=null;break}else{var Z=fe-254;if(fe>264){var C=fe-257,ce=Gg[C];Z=hi(s,u,(1<<ce)-1)+qg[C],u+=ce}var _e=p[hp(s,u)&Pe],G=_e>>4;_e||ui(3),u+=_e&15;var oe=lS[G];if(G>3){var ce=Hg[G];oe+=hp(s,u)&(1<<ce)-1,u+=ce}if(u>a){l&&ui(0);break}c&&g(f+131072);var k=f+Z;if(f<oe){var j=r-oe,xe=Math.min(oe,k);for(j+f<0&&ui(3);f<xe;++f)t[f]=n[j+f]}for(;f<k;++f)t[f]=t[f-oe]}}e.l=d,e.p=Ce,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=p,e.n=m)}while(!h&&(c||f<t.length));return f!=t.length&&o?fS(t,0,f):t.subarray(0,f)};var mS=new On(0);var gS=function(s){(s[0]!=31||s[1]!=139||s[2]!=8)&&ui(6,"invalid gzip data");var e=s[3],t=10;e&4&&(t+=(s[10]|s[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!s[t++]);return t+(e&2)},xS=function(s){var e=s.length;return(s[e-4]|s[e-3]<<8|s[e-2]<<16|s[e-1]<<24)>>>0};function fp(s,e){var t=gS(s),n=s.length-t-8,i=xS(s);return(n<0||i>n*1032)&&ui(6,"invalid gzip data"),pS(s.subarray(t,-8),{i:2},e&&e.out||new On(i),e&&e.dictionary)}var vS=typeof TextDecoder<"u"&&new TextDecoder,_S=0;try{vS.decode(mS,{stream:!0}),_S=1}catch{}window.MULIGHT={};var Qg=s=>document.querySelector(s),pp=s=>Array.from(document.querySelectorAll(s)),tf=window.MULIGHT||{};function yS(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<t.length;n++)t[n]=e.charCodeAt(n);return t}async function dp(s){if(tf[s])return fp(yS(tf[s]));let e=await fetch(s);if(!e.ok)throw Error(s);let t=new Uint8Array(await e.arrayBuffer());return t[0]===31&&t[1]===139?fp(t):t}async function Jg(s){let e=await new fa().loadAsync(tf[s]?"data:image/webp;base64,"+tf[s]:s);return e.flipY=!1,e.anisotropy=4,e.needsUpdate=!0,e}function e1(s){let e=0;return{read(t){let n=[];for(let i=0;i<t;i++)n.push(s[e]|s[e+1]<<8|s[e+2]<<16|s[e+3]<<24),e+=4;return n},unpack(t,n,i=Int16Array){let r=new i(t*n),a=i.BYTES_PER_ELEMENT;for(let o=0;o<n;o++){let l=0;for(let c=0;c<t;c++){let h=e+o*a*t+c;l+=a===4?s[h]|s[h+t]<<8|s[h+t*2]<<16|s[h+t*3]<<24:s[h]|s[h+t]<<8,r[c*n+o]=l}}return e+=t*n*a,r},more(){return e<s.byteLength}}}var Zn={value:72},vb=Qg("#heel"),_b=Qg("main"),wn=()=>new hs,Ss=[wn(),wn()],MS=[wn(),wn()],SS=[wn(),wn()],bS=[wn(),wn()],wS=[wn(),wn()],yb=qu.clamp,Mb=pp(".model").map((s,e)=>({el:s,i:e,cam:new Yi(-1,1,1,-1,1,7500),center:new U,trace:s.querySelector(".trace")})),Pn;var AS=[[2.355,.018],[1.825,.042]],Sb=AS.map(s=>s.slice());var bs=[lf(),lf()],TS={value:0},t1={value:0},mp={value:0},Ms="walk";var ES=0;var nf=0;var RS=s=>s===1||Ms==="walk";var bb=matchMedia("(prefers-reduced-motion: reduce)");var n1=`vec3 ankle29(vec3 wp,vec3 n,vec3 v) {
 vec3 key=normalize(vec3(.65,.72,.51)),fill=normalize(vec3(.82,.43,.18)),rim=normalize(vec3(-.29,.5,-.97));
 float d=dot(n,key),ed=pow(clamp(dot(n,rim),0.,1.),2.);
 vec3 irr=mix(vec3(.245,.224,.247),vec3(.428,.416,.461),n.y*.5+.5);
 irr+=smoothstep(-.34,1.12,d)*vec3(.726,.698,.679)+smoothstep(-.32,1.15,dot(n,fill))*vec3(.24,.261,.297)+ed*vec3(.588,.626,.69);
 irr+=vec3(.044,.047,.044)*(1.-smoothstep(-1.,-.11,n.y));
 float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec3 rgb=vec3(.770,.527,.463)*irr+vec3(.039,.008,.006)*exp(-pow(abs(d-.09)/.48,2.));
 rgb+=fres*(.030+.145*ed);
 rgb*=.86+.14*smoothstep(67.,116.,wp.y);
 vec3 bright=max(rgb-.7,vec3(0.));
 return min(vec3(.70),rgb)+bright/(1.+3.37*bright);
}`;function i1(){return`
 float shift=abs(wp.z);
 float side=sign(wp.z);
 vec2 ctr=vec2(-23.+clamp((222.-wp.y)*.07,-4.,2.),49.+.037*(wp.y-211.));
 vec2 q=(vec2(wp.x,shift)-ctr)/vec2(30.8,24.7);
 vec2 outward=normalize(q);
 float fit=smoothstep(164.,201.,wp.y)*(1.-smoothstep(224.,257.,wp.y));
 vec2 mid=ctr+outward*vec2(30.8,24.7)*(1.+.002*(wp.y-212.)+FINETUNE);
 wp.xz=mix(wp.xz,vec2(mid.x,side*mid.y),fit);
 nrm=normalize(mix(nrm,normalize(vec3(outward.x,-.057,side*outward.y*1.23)),fit));
 `}var s1=`
attribute float ao;
attribute vec3 flatPos,highPos,flatN,highN;
uniform float lift;
${Ap}
#ifndef DETAIL
${vc}
#endif
varying float beforeY;
varying vec3 vN,world;
varying float occult,edgeY;
void main(){
 vec3 wp=position,nrm=normal;
 #ifdef MOVING
 float f=(lift-72.)/(lift<72.?72.:28.);
 wp+=max(0.,-f)*(flatPos-wp)+max(0.,f)*(highPos-wp);
 nrm=normalize(nrm+max(0.,-f)*(flatN-nrm)+max(0.,f)*(highN-nrm));
 #endif
 styleShoe(wp,nrm,float(PART_ID));
 #if KIND==2
 wp.y+=72.-lift;
 ${i1().replace("FINETUNE","(.0003-.00066*(wp.y-215.))")}
 wp.y+=lift-72.;
 #endif
 #ifdef DETAIL
 wp.z*=-1.;nrm.z*=-1.;
 #ifdef SHIN
 wp.y+=max(0.,72.-lift)*smoothstep(100.,167.,wp.y);
 #endif
 #endif
 beforeY=wp.y;
 #ifndef DETAIL
 moveBody(wp,nrm,-1.);
 #endif
 world=wp;vN=nrm;occult=ao;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);edgeY=gl_Position.y;
}`;function CS(s,e=!1){let t=new nn({vertexShader:s1,uniforms:{lift:Zn,roundTip:t1,blockHeel:mp,...bs[1]},side:on,fragmentShader:n1+`
 uniform float lift;
 varying vec3 vN,world;varying float occult,edgeY,beforeY;
 float sat(float x){return clamp(x,0.,1.);}
 float gauss(float a,float b){return exp(-a*a/(b*b));}
 float hash(vec2 p){return fract(sin(dot(p,vec2(37.1,18.2)))*42134.16);}
 void main(){
 vec3 V=normalize(cameraPosition-world);
 vec3 N=normalize(vN);if(dot(N,V)<0.)N=-N;
 vec3 K=normalize(vec3(.26,.85,.57)),B=normalize(vec3(-.77,.35,.61)),R=normalize(vec3(-.69,.68,-.52));
 float edge=pow(1.-sat(dot(V,N)),2.4),hi=dot(N,K),fill=dot(N,B),rim=sat(dot(N,R));
 float grain=hash(floor(gl_FragCoord.xy))-.5;
 float lum=.19+.80*smoothstep(-.53,1.05,hi)+.29*sat(fill)+.32*rim*rim;
 vec3 color=vec3(1.);float opacity=1.;
 #if KIND==0
 float ao=smoothstep(.1,.76,occult);
 vec3 bone=mix(vec3(.14,.25,.29),vec3(1.10,.994,.842),smoothstep(-.61,.89,hi)*.71+.23);
 color=bone*lum*(1.-.85*ao)+vec3(.24,.53,.52)*(.56*edge+pow(rim,5.)*.6)*(1.-.72*ao);
 color+=grain*.021;
 #ifdef ORANGE
 color=mix(color,vec3(1.53,.36,.078)*(.31+.91*lum)*(1.-.67*ao)+vec3(.32,.18,.071)*edge,.94);
 #endif
 opacity=1.-smoothstep(156.,222.,world.y);
 #elif KIND==1
 vec3 F=reflect(-V,N);
 float sweep=gauss(F.y-.54+.23*F.x,.159)*smoothstep(-.6,.42,F.z);
 float side=gauss(F.z+.64-.15*F.y,.11)*smoothstep(-.45,.49,F.y);
 vec3 spec=vec3(.078,.11,.125)*sweep+vec3(.15,.18,.21)*side;
 color=vec3(.010,.010,.012)*(.43+lum)+spec+vec3(.07)*edge;
 #ifdef TRIM
 color*=.33;
 #endif
 #elif KIND==2
 
 vec3 k=normalize(vec3(.65,.72,.51)),f=normalize(vec3(.82,.43,.18)),r=normalize(vec3(-.29,.5,-.97));
 float d=dot(N,k),ed=pow(sat(dot(N,r)),2.);
 vec3 lit=mix(vec3(.245,.224,.247),vec3(.428,.416,.461),N.y*.5+.5)+smoothstep(-.34,1.12,d)*vec3(.726,.698,.679)+smoothstep(-.32,1.15,dot(N,f))*vec3(.24,.261,.297)+ed*vec3(.588,.626,.69);
 color=vec3(.781,.524,.464)*lit+vec3(.039,.008,.006)*gauss(d-.09,.48)+(.03+.14*ed)*edge;
 if(beforeY>151.+lift)discard; color=ankle29(vec3(world.x,beforeY+72.-lift,world.z),N,V);
 
 #elif KIND==3
 float go=1.-smoothstep(177.,226.,world.y);
 color=vec3(.105,.44,.48)*(.44+.77*lum)+vec3(.53,.83,.79)*edge;
 opacity=(.079+.037*lum+.71*edge)*go;
 #ifdef LEATHER
 vec3 F=reflect(-V,N);
 float b=gauss(F.y-.55+.2*F.x,.19);
 color=vec3(.010,.115,.165)*(.32+lum)+vec3(.48,.95,.9)*edge+vec3(.073,.19,.25)*b;
 opacity=.16+.64*edge+.12*b;
 if(world.y<lift+1.&&world.x<-15.){opacity=mix(opacity,.88,1.-smoothstep(lift-21.,lift+1.,world.y));color*=.63;}
 #endif
 #ifdef ROLL
 color=vec3(.32,.91,.91);opacity=.86;
 #endif
 #ifdef BLACK
 color=vec3(.018,.095,.14)+vec3(.215,.46,.5)*edge;
 opacity=.84;
 #endif
 #endif
 #ifdef DETAIL
 opacity*=1.-smoothstep(.71,.997,edgeY);
 #endif
 gl_FragColor=vec4(color,opacity);
 #include <colorspace_fragment>
 }`,defines:{KIND:s,...e},transparent:s===3||s===0,depthWrite:s!==3});return(s===3||s===0)&&(t.forceSinglePass=!0),t}function IS(s,e,t){let n=e1(s),[i,r]=n.read(2),a=new rt,o=new Vi(n.unpack(i,24),24);["design","texInfo","facial","touch","bindPose","p0"].forEach((u,f)=>a.setAttribute(u,new ii(o,4,4*f))),a.setAttribute("position",new ii(o,3,20)),a.setIndex(new mt(n.unpack(r,1,Uint32Array),1)),r1(a,0);let c={...Object.fromEntries(Object.entries({legArc:0,correction:0,mirror:1,face:e,body:t,progress:0,poseScale:16,upright:1,plum:0}).map(([u,f])=>[u,{value:f}])),lift:Zn},h=`uniform float lift; varying float beforeY;
`+vc+kg.replace(/attribute vec4 p0,.*?;/,"attribute vec4 p0;").replace(/vec4 readPose[^]*?wp.z\*=mirror;/,"void main(){wp=p0.xyz/16.;refPoint=bindPose.xyz/32.;nrm=normalCode(p0.w);wp.z*=mirror;");for(let u=0;u<2;u++){let f=new nn({vertexShader:h,fragmentShader:`uniform float lift; varying float beforeY;
`+Vg,side:on,uniforms:{...c,lift:u?Zn:TS,...bs[u]}}),d=new Tt(a,f);d.frustumCulled=!1,d.material.fragmentShader=d.material.fragmentShader.replace("float proximity=closure","if(mat>=4&&mat<=6)occ*=.65;float proximity=closure"),u&&(d.material.vertexShader=d.material.vertexShader.replace("wp.z*=mirror;","wp.y+=72.;wp.z*=mirror;"+i1().replace("FINETUNE","0.")+"wp.y+=lift-72.;")),d.material.fragmentShader=d.material.fragmentShader.replace("vec3 irradiance=","if((mat==4||mat==5)&&y>1375.){float shoulder=S(1375.,1427.,y);n=normalize(mix(n,normalize(vec3(.12,1.,.21*sign(rp.x)*-1.)),shoulder*.60));k=mix(k,.88,shoulder*.70);occ*=1.-.53*shoulder;}vec3 irradiance="),u&&(d.material.fragmentShader=n1+d.material.fragmentShader.replace("gl_FragColor=vec4(rgb,1.);","if(beforeY<210.+lift)rgb=mix(ankle29(vec3(wp.x,beforeY+72.-lift,wp.z),n,v),rgb,smoothstep(158.+lift,210.+lift,beforeY));gl_FragColor=vec4(rgb,1.);").replace("void main(){","void main(){ if(beforeY<136.+lift)discard;")),f.vertexShader=f.vertexShader.replace("gl_Position=","beforeY=wp.y;moveBody(wp,nrm,tag);gl_Position="),Ss[u].add(d)}}var PS=[wn(),wn()],LS=[wn(),wn()];function DS(s,e,t,n){if(s===186||s===243)return;let i=e;if(s===193||s===168||s===13){i=e.clone();let r=new U(49,0,39),a=new U(101,0,34),o=a.clone().sub(r).applyAxisAngle(new U(0,1,0),.185).add(r),l=s===193?r:a,c=s===193?r:o;i.translate(-l.x,0,-l.z),i.rotateY(s===193?.185:-.272),i.translate(c.x,0,c.z)}for(let[r,a]of[n,t].entries()){let o=new Tt(e,a);o.frustumCulled=!1,LS[r].add(o);let l=new Tt(i,a);l.frustumCulled=!1,PS[r].add(l)}}function NS(s){let e=e1(s),t={},n=0;function i(o,l){let c=o+l.join()+"/"+(n>=507?n:0);return t[c]??=CS(o,{PART_ID:n,...Object.fromEntries(l.filter(Boolean).map(h=>[h,1]))})}function r(o,l,c){let h=new Tt(l,c);h.frustumCulled=!1,o.add(h)}function a(o,l,c,h){let u=["DETAIL",o?"MOVING":""],f="depth"+o+h.includes("SHIN")+(n>=507?n:0),d=t[f]??=new nn({vertexShader:s1,uniforms:{lift:Zn,roundTip:t1,blockHeel:mp},defines:{PART_ID:n,KIND:4,DETAIL:1,...h.includes("SHIN")?{SHIN:1}:{},...o?{MOVING:1}:{}},side:on,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",colorWrite:!1});r(c===0?wS[o]:bS[o],l,d);let p=i(c,u.concat(h));r(c===0?SS[o]:MS[o],l,p),c===0&&!o&&DS(n,l,p,d)}for(;e.more();){let[o,l,c,h]=e.read(4),u=l===10?13:o===400?4:10;n=o;let f=e.unpack(c,u),d=e.unpack(h,1,Uint16Array),p=(v,m)=>{let g=new rt,y=new Float32Array(c);for(let M=0;M<c;M++)y[M]=f[M*u+u-1]/250;g.setIndex(new mt(d,1)),g.setAttribute("ao",new mt(y,1));function b(M,I,T){let x=new Float32Array(c*3);for(let R=0;R<c;R++)for(let w=0;w<3;w++)x[R*3+w]=f[R*u+M*3+w]/64;let S=new rt;S.setIndex(g.index),S.setAttribute("position",new mt(x,3)),S.computeVertexNormals(),g.setAttribute(I,S.attributes.position),g.setAttribute(T,S.attributes.normal)}return b(v,"position","normal"),m&&(b(v-1,"flatPos","flatN"),b(v+1,"highPos","highN")),g};if(l===10){let v=[13,168,193].includes(o)?["ORANGE"]:[];a(0,p(0,!1),0,v),a(1,p(2,!0),0,v)}else if(o===400)a(0,p(0,!1),3,[]);else{let v=p(1,!0);r1(v,o),r(Ss[1],v,i(l===2?2:1,["MOVING",l>=4?"TRIM":""])),o!==503&&o<514&&a(1,v,3,[l===3?"LEATHER":l===4?"ROLL":l===5?"BLACK":"SHIN"])}}}function US(){let s=wn();Ss.push(s);for(let e of Ss[1].children){let t=e.material.clone();t.uniforms={...e.material.uniforms,...bs[0]};let n=new Tt(e.geometry,t);n.frustumCulled=!1,s.add(n)}}var $g=new Map,FS=new Map;function r1(s,e){$g.has(e)&&FS.set(s,[s.index,$g.get(e)])}var a1=[];function OS(){Ss.forEach((s,e)=>{let t=new Xi(1400,620);t.rotateX(-Math.PI/2),t.translate(0,-.36,0);let n={heelA:{value:new U},heelB:{value:new U},toeA:{value:new U},toeB:{value:new U},rim:{value:0}},i=new nn({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 pos;void main(){pos=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 pos;uniform vec3 heelA,heelB,toeA,toeB;uniform float rim;
    float area(vec2 d,vec2 r){d/=r;return exp(-1.32*dot(d,d));}
    float imprint(vec3 h,vec3 t){
     vec2 p=pos-h.xz,q=pos-t.xz;
     float hf=exp(-max(h.y,0.)/29.),tf=exp(-max(t.y,0.)/24.);
     return .117*area(mix(p,q,.56),vec2(148.,53.))*(.35+.33*(hf+tf))
        +.55*hf*area(p,vec2(39.,30.)*rim+vec2(10.,9.))
        +.19*hf*area(p,vec2(28.,25.))
        +.09*min(hf,tf)*area(mix(p,q,.52),vec2(62.,30.))
        +.43*tf*area(q,vec2(52.,41.))
        +.19*tf*area(q-vec2(34.,0.),vec2(36.,36.));
    }
    void main(){gl_FragColor=vec4(.16,.11,.09,min(.81,imprint(heelA,toeA)+imprint(heelB,toeB)));}`});a1.push(n),s.add(new Tt(t,i))})}function o1(){for(let s=0;s<2&&!(s>0&&(Ms==="train"||Ms==="pain"));s++){let e=RS(s),t=bs[s];cf(t,Ms==="walk"?s?"stiff":"walk":Ms==="train"?BS[ES].key:"still",nf,e?Zn.value:0,xp,gp);let n=a1[Ms==="walk"&&!s?2:s];n.rim.value=!e||Zn.value<4?.8:mp.value*.29;for(let i of[1,-1]){let[r,a]=or(t,i);a[0]+=e?Zn.value>72?-16*(Zn.value-72)/28:19*(72-Zn.value)/72:5,e||(a[2]=r[2]+i*13),n[i>0?"heelA":"heelB"].value.set(...r),n[i>0?"toeA":"toeB"].value.set(...a)}}}var BS=[{key:"raise",title:"\u6162\u63D0\u8E35",label:"4 \u6B21",seconds:16,unit:4,count:4,view:[1.95,.052],how:"\u4E24\u811A\u5E73\u884C\uFF0C\u6307\u5C16\u53EF\u6276\u53F0\u9762\u3002\u6162\u6162\u62AC\u8D77\u811A\u8DDF\uFF0C\u7A0D\u505C\uFF0C\u8F7B\u8F7B\u843D\u4E0B\u3002",avoid:"\u524D\u811A\u638C\u8D34\u5730\uFF0C\u811A\u8E1D\u522B\u5411\u5916\u5012\u3002\u7AD9\u4E0D\u7A33\u5C31\u5C11\u62AC\u4E00\u70B9\u3002"},{key:"balance",title:"\u5355\u817F\u5E73\u8861",label:"\u5404 5 \u79D2",seconds:14.4,unit:7.2,count:2,view:[2.75,.052],how:"\u5148\u6276\u7A33\uFF0C\u628A\u91CD\u5FC3\u79FB\u5230\u4E00\u53EA\u811A\u3002\u53E6\u4E00\u53EA\u811A\u7A0D\u79BB\u5730\uFF0C\u4FDD\u6301\u7EA6 5 \u79D2\uFF0C\u518D\u6362\u8FB9\u3002",avoid:"\u652F\u6491\u819D\u653E\u677E\uFF0C\u4E24\u8FB9\u9ACB\u5C3D\u91CF\u4E00\u6837\u9AD8\u3002\u6643\u52A8\u65F6\u628A\u811A\u653E\u56DE\u5730\u9762\u3002"},{key:"shift",title:"\u524D\u540E\u79FB\u91CD\u5FC3",label:"\u5404 2 \u6B21",seconds:20,unit:4,count:4,view:[2.12,.03],how:"\u4E00\u811A\u5728\u524D\uFF0C\u4E00\u811A\u5728\u540E\u3002\u8EAB\u4F53\u7F13\u7F13\u524D\u79FB\uFF0C\u540E\u8DDF\u8F7B\u62AC\uFF0C\u518D\u628A\u91CD\u5FC3\u9001\u56DE\u540E\u811A\u3002",avoid:"\u524D\u811A\u638C\u63A5\u7A33\uFF0C\u522B\u53EA\u628A\u5934\u5F80\u524D\u63A2\u3002\u4E24\u811A\u5DE6\u53F3\u7559\u4E9B\u8DDD\u79BB\u3002"},{key:"small",title:"\u5C0F\u6B65\u8D70",label:"8 \u6B65",seconds:8,unit:2,count:4,view:[2.02,.062],how:"\u627E\u4E00\u6BB5\u5E73\u5766\u7684\u8DEF\uFF0C\u76EE\u89C6\u524D\u65B9\u3002\u7F29\u5C0F\u6B65\u5B50\uFF0C\u5DE6\u53F3\u4EA4\u66FF\u8D70\uFF0C\u6700\u540E\u81EA\u7136\u505C\u7A33\u3002",avoid:"\u53CC\u811A\u5404\u8D70\u5404\u7684\u7EBF\uFF0C\u522B\u4EA4\u53C9\u3002\u9700\u8981\u6276\u7740\u8D70\u65F6\uFF0C\u6CBF\u7A33\u56FA\u53F0\u9762\u7EC3\u3002"}];var gp=-1,xp=1;var l1=(s=0,e=0,t=0)=>new U(s,e,t),Pa=Math.PI/180,vp=s=>Math.max(0,Math.min(1,s)),Ri=(s,e,t)=>s+(e-s)*t,uc=(s,e,t)=>{let n=vp((t-s)/(e-s));return n*n*(3-2*n)},zS=[[0,-2460,0,989,0,0,84,-132,0,0],[8,-1100,0,989,0,0,84,114,0,0],[14,-54,0,989,0,0,84,310,0,0],[17,200,92,1004,4,20,81,347,-.09,-.04],[21,510,436,1010,16,47,73,391,-.17,.02],[26,902,791,1047,36,66,62,445,-.04,.12],[31,1224,1136,1020,61,73,53,488,.13,.19],[36,1477,1465,973,83,78,54,518,.24,.18],[40,1610,1756,984,89,86,64,543,.25,.1],[45,1700,2092,1041,93,93,78,573,.11,.04],[50,1735,2442,1015,98,101,86,601,.02,.03],[55,1740,2788,858,104,111,88,623,-.09,.12],[60,1740,3135,569,110,116,86,647,-.2,.26],[63,1740,3340,351,111,122,76,662,-.25,.28],[65,1740,3470,260,103,125,64,681,-.17,.24],[68,1740,3644,159,94,116,42,704,-.02,.2],[70,1740,3755,161,92,106,30,699,.045,.26],[73,1740,3871,152,89,93,18,691,.095,.21],[76,1740,3961,143,88,89,9,682,.04,.11],[79,1740,4022,144,88,91,14,688,-.04,.07],[82,1740,4060,141,88,89,19,693,-.06,.06],[87,1740,4077,142,88,89,17,697,-.05,.08],[100,1740,4077,142,88,89,17,697,-.05,.08]],kS=[[14,.21,-.08,.03,-.16,-.24,-.05],[17,.32,-.18,-.22,-.12,-.27,-.35],[20,.41,-.72,-.8,-.1,-.21,-.29],[26,.59,-.99,-1.14,-.09,-.26,-.34],[32,.64,-.74,-.88,.015,-.58,-.74],[36,.55,-.37,-.52,.08,-.96,-1.03],[42,.46,.045,-.1,.24,-1.26,-1.42],[50,.22,.015,-.09,.36,-1.08,-1.17],[58,.37,-.16,-.35,.48,-.6,-.57],[63,.54,-.56,-.83,.33,-.28,-.42],[67,.66,-.83,-1,.09,-.46,-.69],[71,.5,-.81,-.95,.12,-.63,-.69],[74,.48,-.49,-.58,.15,-.45,-.54],[77,.39,-.53,-.66,.15,-.24,-.31],[80,.34,-.48,-.67,.11,-.28,-.33],[86,.3,-.51,-.68,.08,-.26,-.34],[100,.3,-.51,-.68,.08,-.26,-.34]],VS=[[14,-.21,.04,-.02,.21,.1,.02],[21,-.115,.48,.13,.37,.18,.32],[28,.03,.7,.22,.1,.33,.68],[35,.19,.85,.2,-.26,.43,.69],[41,.57,1.05,.29,-.38,.61,.98],[48,.91,.84,.17,-.21,.66,1.23],[55,1.1,.51,.07,.12,.4,1.44],[61,.98,.56,.15,.53,.46,1.33],[63,.91,.62,.23,.66,.37,1.2],[66,.72,.89,.32,.49,.36,.93],[69,.51,1.14,.24,.27,.39,.81],[73,.21,1.05,-.19,.07,.27,.96],[77,.08,.74,-.6,-.1,.12,1.11],[81,.08,.48,-.72,-.14,.14,1.06],[87,.02,.37,-.71,-.13,.14,1.04],[100,.02,.37,-.71,-.13,.14,1.04]];function ef(s,e=HS){let t=1;for(;t<e.length-1&&e[t][0]<s;)t++;let n=e[Math.max(0,t-2)],i=e[t-1],r=e[t],a=e[Math.min(e.length-1,t+1)],o=r[0]-i[0],l=vp((s-i[0])/o);return i.map((c,h)=>{let u=(r[h]-n[h])/(r[0]-n[0]),f=(a[h]-i[h])/(a[0]-i[0]);return c===r[h]&&(u=f=0),Ri(c,r[h],l*l*(3-2*l))+o*l*(1-l)*((1-l)*u-l*f)})}var GS=new hs,HS=zS,ln={look41:{value:0},pose39:{value:new gt},rot39:{value:new gt},scan39:{value:1},target39:{value:0},armR40:{value:new U},armL40:{value:new U},head40:{value:new Ee}},WS=`
   vec3 poseArm=s>0.?armR40:armL40;
   float elbow=poseArm.y*(1.-smoothstep(1024.,1148.,yy));
   float shoulder=poseArm.x*w;
   p.xy=vec2(-25.,lift+1086.)+gaitRotation(elbow)*vec2(p.x+25.,yy-1086.);
   p.xy=vec2(-22.,lift+1376.)+gaitRotation(shoulder)*vec2(p.x+22.,p.y-(lift+1376.));
   vec2 anchor=vec2(lift+1376.,s*173.);
   p.yz=anchor+gaitRotation(poseArm.z*w)*(p.yz-anchor);
   n.xy=gaitRotation(shoulder+elbow)*n.xy;
   n.yz=gaitRotation(poseArm.z*w)*n.yz;
   trunkY=1376.;`;function Kg(s){return(`uniform vec3 armR40,armL40;uniform vec2 head40;uniform float look41;
`+s).replace(/float elbow=rigUpper.y[\s\S]*?trunkY=1376\.;/,WS).replace("float phi=.675*mix(nearLeg,advance,.43)","float phi=mix(.69,1.07,smoothstep(.22,.47,max(l,r)))*mix(nearLeg,advance,.72)").replace("p.x+=sin(phi)*(955.-yy);","float panel40=(1.-smoothstep(712.,917.,yy))*smoothstep(.19,.44,max(l,r)); p.z*=1.+.29*panel40; p.x+=sin(phi)*(959.-yy)+panel40*mix(-26.,49.,fwd);")}var jg=`
uniform vec4 pose39,rot39;
vec3 toStage39(vec3 p,vec3 base,float armCode,bool isN){
 float k=base.y-lift;
 float weight=armCode>.5?1.:smoothstep(922.,1120.,k);
 float a=mix(pose39.w,pose39.z,weight);
 float neck=smoothstep(1360.,1500.,k);
 if(!isN){
  vec3 h=vec3(0.,lift+1400.,0.);
  p-=h;p.xz=gaitRotation(look41*neck)*p.xz;
  p.yz=gaitRotation(head40.x*neck)*p.yz;
  p.xy=gaitRotation(-head40.y*neck)*p.xy;
  p+=h;
  if(k<930.&&armCode<.5){
    float sd=sign(base.z);
    float loose=(1.-smoothstep(700.,920.,k))*smoothstep(14.,25.,rot39.z)*(1.-smoothstep(55.,67.,rot39.z));
    float kick=sd>0.?(.26-.22*smoothstep(26.,44.,rot39.z)):(.02+.18*smoothstep(22.,39.,rot39.z));
    vec2 anchor=vec2(925.+lift,sd*88.);
    p.yz=anchor+gaitRotation(-sd*kick*loose)*(p.yz-anchor);
  }
  p-=vec3(8.,925.+lift,0.);
 }
 p.xz=gaitRotation(rot39.x)*p.xz;
 p.xy=gaitRotation(a)*p.xy;
 if(!isN){
   p+=vec3(pose39.xy,rot39.y);
   float edge=rot39.w-p.x-0.00015*p.z*p.z;
   float top=738.+.23*max(0.,edge-106.)-.000068*pow(max(0.,edge-100.),2.);
   if(edge>38.&&pose39.z>.4&&abs(p.z)<920.) {
     float floor39=top-128.*(1.-smoothstep(45.,140.,edge));
     p.y+=smoothstep(38.,118.,edge)*max(0.,floor39+6.-p.y);
   }
   if(rot39.z>50.&&p.y<24.)p.y=.8+23.2*exp((p.y-24.)/23.2);
 }
 return p;
}
`;function XS(s){let e=new rt,t=new DataView(s.buffer,s.byteOffset),n=t.getUint32(0,!0),i=t.getUint32(4,!0),r=new Float32Array(s.buffer,s.byteOffset+8,n*4),a=new Float32Array(n*3),o=new Float32Array(n);for(let f=0;f<n;f++)a.set(r.subarray(f*4,f*4+3),f*3),o[f]=r[4*f+3];e.setAttribute("position",new mt(a,3)),e.setAttribute("zone",new mt(o,1)),e.setIndex(new mt(new Uint32Array(s.buffer,s.byteOffset+8+16*n,i),1)),e.computeVertexNormals();let l=`uniform float lift;
`+vc+jg+`
 attribute float zone;
 varying vec3 N,P;varying float site,fadeSite;
 void main(){
  vec3 b=position+vec3(0.,lift,0.),p=b,n=normal;
  bool arm=zone>=4.5&&zone<6.5;
  moveBody(p,n,arm?5.:(zone>6.5?2.:6.));
  P=toStage39(p,b,arm?1.:0.,false);
  N=toStage39(n,b,arm?1.:0.,true);
  site=zone;fadeSite=smoothstep(126.,232.,position.y)*(1.-smoothstep(1408.,1502.,position.y));
  if(b.z<0.&&zone>2.9)site=-site;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,c=`
 uniform float scan39,target39;
 varying float site,fadeSite;
 varying vec3 N,P;
 void main(){
  vec3 n=normalize(N),v=normalize(cameraPosition-P);
  if(dot(v,n)<0.)n=-n;
  float diff=.25+.72*max(0.,dot(normalize(vec3(-.47,.73,.74)),n));
  float rim=pow(max(0.,1.-abs(dot(n,v))),2.);
  float region=floor(site+.5);float activeSite=(target39<.5?(region==9.?1.:0.):(target39<1.5?(region==4.?1.:0.):(region==3.||region==5.?1.:0.)));
  vec3 bone=vec3(.66,.843,.84)*diff+vec3(.38,.84,.9)*rim+.11;
  vec3 bright=vec3(1.,.49,.13)*(.54+.75*diff)+vec3(.22,.26,.19)*rim;
  gl_FragColor=vec4(mix(bone,bright,activeSite),scan39*.96*fadeSite);
 }`,h=new Tt(e,new nn({vertexShader:Kg(l),fragmentShader:c,uniforms:{...ln,...bs[0],lift:Zn},transparent:!0,side:on,forceSinglePass:!0,depthWrite:!1,depthFunc:ki}));h.frustumCulled=!1;let u=h.clone();u.material=h.material.clone(),u.material.uniforms=h.material.uniforms,u.material.depthWrite=!0,u.material.transparent=!1,u.material.colorWrite=!1,GS.add(u,h);for(let f of Ss[2].children){let d=f.material;if(d.userData.done39)continue;d.userData.done39=!0;let p=!!d.uniforms.face;Object.assign(d.uniforms,ln);let v=p?"moveBody(wp,nrm,tag);":"moveBody(wp,nrm,-1.);",m=p?"((abs(tag-2.)<.25&&abs(wp.z)>171.&&wp.y-lift<1040.)||abs(tag-3.)<.25||abs(tag-5.)<.25?1.:0.)":"0.";d.vertexShader=Kg(d.vertexShader).replace("void moveBody(",jg+`
void moveBody(`).replace(v,"vec3 base39=wp;float arm39="+m+";"+v+"vec3 out39=toStage39(wp,base39,arm39,false);").replace("viewMatrix*vec4(wp,1.)","viewMatrix*vec4(out39,1.)"),d.fragmentShader=`uniform float scan39;
`+d.fragmentShader,p?d.fragmentShader=d.fragmentShader.replace("normalize(cameraPosition-wp)","normalize(vec3(1.,.08,.30))").replace("gl_FragColor=vec4(rgb,1.);",`
       float edge39=pow(max(0.,1.-abs(dot(n,v)),0.),2.);
       rgb*=vec3(.659,.672,.71);
       rgb+=edge39*vec3(.16,.12,.092)*max(0.,n.z+n.y*.52);
       float k39=smoothstep(142.,255.,beforeY)*(1.-smoothstep(1464.,1600.,beforeY))*scan39;
       vec3 aura=vec3(.009,.041,.057)+vec3(.044,.28,.30)*edge39+.084*rgb;
       rgb=mix(rgb,aura,k39*.957);
       gl_FragColor=vec4(rgb,1.);`.replace("max(0.,1.-abs(dot(n,v)),0.)","max(0.,1.-abs(dot(n,v)))")):d.fragmentShader=d.fragmentShader.replace("normalize(cameraPosition-world)","normalize(vec3(1.,.08,.30))").replace("gl_FragColor=vec4(color,opacity);","gl_FragColor=vec4(color*vec3(.659,.672,.71),opacity);")}}function qS(s,e){let[,t,n,i,r,a,o,l,c,h]=ef(s),u=o*Pa,f=995+(s-75)*228;Zn.value=64,nf=.548+.477*vp(s/14)+.046*uc(14,37,s),Ms="walk",xp=1,gp=-1,o1();let d=bs[0],p=uc(14,21,s),v=uc(51,68,s),m=ef(s,kS),g=ef(s,VS);for(let C of[1,-1]){let V=(C===1?d.rigKneeR:d.rigKneeL).value,D=(C===1?d.rigHipR:d.rigHipL).value,O=(C===1?d.rigRight:d.rigLeft).value,X=C>0?1:4,ae=Ri(V[2],m[X],p),Q=Ri(V[3],m[X+1],p),pe=Ri(O[3],m[X+2],p);if((C>0?ln.armR40:ln.armL40).value.set(Ri(C*d.rigUpper.value[0],g[X],p),Ri(.08,g[X+1],p),Ri(-C*.03,g[X+2],p)),p>0){let oe=D[0]-4*Math.cos(ae)+428*Math.sin(ae),ge=D[1]-4*Math.sin(ae)-428*Math.cos(ae);V.set([oe,ge,ae,Q]),O[0]=oe-26*Math.cos(Q)+423*Math.sin(Q)+22*Math.cos(pe)+138*Math.sin(pe),O[1]=ge-26*Math.sin(Q)-423*Math.cos(Q)+22*Math.sin(pe)-138*Math.cos(pe),O[2]+=C*(42*uc(23,45,s)+21*v),O[3]=pe}}d.rigAxis.value[3]=Ri(d.rigAxis.value[3],.08-.1*v,p),d.rigAxis.value[2]=Ri(d.rigAxis.value[2],-.19+.28*v,p),ln.pose39.value.set(n,i,r*Pa,a*Pa),ln.rot39.value.set(u,l,s,t),ln.scan39.value=e,ln.head40.value.set(c,h),ln.target39.value=s<27?0:s<49?1:2;let y=(C,V=r)=>{let D=(C[0]-8)*Math.cos(u)-C[2]*Math.sin(u),O=C[1]-989,X=V*Pa;return l1(n+D*Math.cos(X)-O*Math.sin(X),i+D*Math.sin(X)+O*Math.cos(X),l+(C[0]-8)*Math.sin(u)+C[2]*Math.cos(u))},b=y(or(d,1)[0],a),M=y(Ua(d,1,"knee"),a),I=M.clone().lerp(b,.207);I.x-=32*Math.cos(a*Pa),I.y-=32*Math.sin(a*Pa);let T=y([5,1408,203+d.rigRoot.value[2]]),x=y([5+220*h,1660,185*c]),S=y([6,961,157+d.rigRoot.value[2]],.42*r+.58*a);T.y=Math.max(48,T.y);let R=y(or(d,-1)[0],a),w=y(Ua(d,-1,"knee"),a);return{front:t,kneeOther:w,second:f,hip:S,knee:M,shoulder:T,ankle:b,ankleOther:R,head:x,leg:I,hx:n,hy:i,baseZ:l,up:r,low:a,world:y}}(function(){let s=[null,{name:"\u4E00\u8F66\u8BA9\u884C",short:"\u6591\u9A6C\u7EBF",ask:"\u767D\u8F66\u505C\u4E0B\u8BA9\u4F60\u3002\u4F60\u4F1A\u600E\u4E48\u8FC7\uFF1F",opts:["\u5411\u767D\u8F66\u53F8\u673A\u6325\u624B\uFF0C\u5FEB\u6B65\u901A\u8FC7","\u8FDB\u5165\u4E0B\u4E00\u6761\u8F66\u9053\u524D\uFF0C\u505C\u4E0B\u770B\u6E05\u6765\u8F66"],ok:1,hint:"\u4F60\u5728\u8FC7\u6591\u9A6C\u7EBF\uFF0C\u8FD1\u5904\u4E00\u8F86\u767D\u8F66\u6B63\u5728\u51CF\u901F\u3002",risk:"\u88AB\u6321\u4F4F\u7684\u7B2C\u4E8C\u8F86\u8F66",why:"\u7B2C 3.5 \u79D2\uFF0C\u4F60\u80FD\u770B\u89C1\u7EA2\u8F66\u3002\u6362\u5230\u7EA2\u8F66\u53F8\u673A\u7684\u89C6\u89D2\uFF0C\u767D\u8F66\u8FD8\u6321\u7740\u4F60\u5927\u534A\u4E2A\u8EAB\u4F53\u3002",do:"\u8FDB\u5165\u4E0B\u4E00\u6761\u8F66\u9053\u524D\u5148\u505C\u4E0B\uFF0C\u770B\u6E05\u4E24\u8FB9\uFF0C\u786E\u8BA4\u8F66\u8F86\u8BA9\u884C\u518D\u8D70\u3002",memo:"\u4E00\u8F86\u8F66\u505C\u4E0B\uFF0C\u4E0D\u4EE3\u8868\u6574\u6761\u8DEF\u90FD\u505C\u4E86\u3002",source:"\u90D1\u5DDE\u516C\u5B89 \xB7 \u6591\u9A6C\u7EBF\u4E0A\u7684\u89C6\u7EBF\u906E\u6321",url:"https://zzga.zhengzhou.gov.cn/jwzx/8590906.jhtml"},{name:"\u7EFF\u706F\u8DEF\u53E3",short:"\u7EFF\u706F",ask:"\u884C\u4EBA\u7EFF\u706F\u4EAE\u7740\uFF0C\u8FD9\u4E00\u6B65\u600E\u4E48\u8D70\uFF1F",opts:["\u5148\u770B\u8F6C\u5F2F\u8F66\u6709\u6CA1\u6709\u505C\u8BA9","\u770B\u7740\u5BF9\u9762\u7684\u7EFF\u706F\uFF0C\u76F4\u63A5\u8D77\u6B65"],ok:0,hint:"\u4F60\u8981\u8FC7\u8857\uFF0C\u5BF9\u9762\u7684\u884C\u4EBA\u4FE1\u53F7\u706F\u662F\u7EFF\u8272\u3002",risk:"\u8FD8\u5728\u8F6C\u5F2F\u7684\u8F66",why:"\u7EA2\u8F66\u7684\u8F6C\u5F2F\u8DEF\u7EBF\u548C\u6591\u9A6C\u7EBF\u4EA4\u53C9\u3002\u884C\u4EBA\u6709\u901A\u884C\u6743\uFF0C\u8F6C\u5F2F\u53F8\u673A\u5E94\u5F53\u8BA9\u884C\uFF0C\u4F46\u4ED6\u53EF\u80FD\u8FD8\u6CA1\u505C\u4E0B\u3002",do:"\u8D77\u6B65\u524D\u770B\u770B\u8F6C\u5F2F\u65B9\u5411\uFF0C\u786E\u8BA4\u6765\u8F66\u505C\u8BA9\u518D\u8D70\u3002\u8FC7\u8857\u65F6\u7EE7\u7EED\u7559\u610F\u3002",memo:"\u770B\u5B8C\u7EFF\u706F\uFF0C\u518D\u770B\u8F6C\u5F2F\u7684\u8F66\u3002",source:"\u9053\u8DEF\u4EA4\u901A\u5B89\u5168\u6CD5\u5B9E\u65BD\u6761\u4F8B \xB7 \u7B2C 38\u300139 \u6761",url:"https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_92d27a3736be4585af2357930349374c.html"},{name:"\u516C\u4EA4\u5230\u7AD9",short:"\u516C\u4EA4\u7AD9",ask:"\u4E0B\u4E86\u516C\u4EA4\u60F3\u53BB\u5BF9\u9762\uFF0C\u9009\u54EA\u6761\u8DEF\uFF1F",opts:["\u6CBF\u4EBA\u884C\u9053\u8D70\u5230\u524D\u9762\u7684\u6591\u9A6C\u7EBF","\u8D34\u7740\u516C\u4EA4\u8F66\u5934\uFF0C\u8D70\u6700\u77ED\u7684\u8DEF"],ok:0,hint:"\u516C\u4EA4\u505C\u9760\u5728\u8DEF\u8FB9\uFF0C\u6591\u9A6C\u7EBF\u5728\u524D\u9762\u51E0\u6B65\u3002",risk:"\u516C\u4EA4\u8F66\u5934\u7684\u89C6\u7EBF\u6B7B\u89D2",why:"\u516C\u4EA4\u8F66\u6321\u4F4F\u4E86\u65C1\u8FB9\u5F00\u6765\u7684\u7EA2\u8F66\u3002\u4F60\u521A\u4ECE\u8F66\u5934\u63A2\u51FA\u53BB\uFF0C\u53F8\u673A\u624D\u6709\u673A\u4F1A\u770B\u89C1\u4F60\u3002",do:"\u6CBF\u4EBA\u884C\u9053\u8D70\u5230\u8FC7\u8857\u5904\u3002\u89C6\u7EBF\u8FD8\u88AB\u6321\uFF0C\u5C31\u7B49\u516C\u4EA4\u9A76\u79BB\uFF0C\u770B\u6E05\u518D\u8FC7\u3002",memo:"\u4E0B\u8F66\u5148\u8D70\u4EBA\u884C\u9053\uFF0C\u4E0D\u4ECE\u8F66\u5934\u8F66\u5C3E\u94BB\u51FA\u53BB\u3002",source:"\u4E0A\u6D77\u516C\u5B89 \xB7 \u516C\u4EA4\u7AD9\u8FC7\u8857\u5B89\u5168",url:"https://gaj.sh.gov.cn/shga/wzXxfbGj/detail?pa=110ef360e4374a41e4b118f860451df1e15b9b34cb6f1576aad5d930269f8104"},{name:"\u8D27\u8F66\u8F6C\u5F2F",short:"\u5927\u8D27\u8F66",ask:"\u8D27\u8F66\u8F66\u5934\u8FC7\u53BB\u4E86\uFF0C\u5F2F\u91CC\u9762\u80FD\u8D70\u5417\uFF1F",opts:["\u6CBF\u8DEF\u8FB9\u7A7A\u9699\u8DDF\u7740\u8F66\u5934\u5F80\u524D\u8D70","\u5728\u8F6C\u5F2F\u8303\u56F4\u5916\u7B49\u6574\u8F86\u8F66\u901A\u8FC7"],ok:1,hint:"\u4F60\u7AD9\u5728\u8DEF\u53E3\u5185\u4FA7\uFF0C\u8D27\u8F66\u6B63\u5728\u5411\u53F3\u8F6C\u3002",risk:"\u6BD4\u524D\u8F6E\u66F4\u9760\u91CC\u7684\u540E\u8F6E",why:"\u8F6C\u5F2F\u65F6\uFF0C\u53F3\u540E\u8F6E\u6BD4\u53F3\u524D\u8F6E\u66F4\u9760\u8FD1\u5F2F\u5185\u3002\u4E24\u6761\u8F6E\u8FF9\u4E4B\u95F4\u7684\u6A59\u8272\u533A\u57DF\u6709\u98CE\u9669\uFF0C\u8F66\u8EAB\u8FD8\u53EF\u80FD\u626B\u5230\u66F4\u8FDC\u3002",do:"\u548C\u8F6C\u5F2F\u8F66\u8F86\u4FDD\u6301\u8DDD\u79BB\uFF0C\u522B\u6324\u8FDB\u8F66\u8EAB\u4E0E\u8DEF\u7F18\u4E4B\u95F4\u3002\u7B49\u6574\u8F86\u8F66\u901A\u8FC7\u518D\u8D70\u3002",memo:"\u8F66\u5934\u8FC7\u53BB\u4E86\uFF0C\u8FD8\u8981\u7B49\u8F66\u5C3E\u3002",source:"\u5317\u4EAC\u4EA4\u7BA1 \xB7 \u5927\u578B\u8F66\u8F86\u5185\u8F6E\u5DEE",url:"https://jtgl.beijing.gov.cn/jgj/jgxx/94246/mtlj/743812159/index.html"},{name:"\u8F66\u8F86\u504F\u79FB",short:"\u8F66\u504F\u4E86",ask:"\u7EA2\u8F66\u6B63\u51B2\u5411\u8DEF\u8FB9\uFF0C\u773C\u4E0B\u54EA\u91CC\u80FD\u9000\uFF1F",opts:["\u6CBF\u8DEF\u6CBF\u5F80\u524D\u8DD1\uFF0C\u548C\u8F66\u540C\u5411","\u5411\u4EBA\u884C\u9053\u5185\u4FA7\u7684\u7A7A\u5730\u907F\u5F00"],ok:1,hint:"\u4F60\u5728\u4EBA\u884C\u9053\u8FB9\uFF0C\u7559\u610F\u8F66\u5934\u65B9\u5411\u548C\u5468\u56F4\u7684\u7A7A\u5730\u3002",risk:"\u8F66\u5934\u6B63\u5728\u504F\u5411\u8DEF\u8FB9",why:"\u8FD9\u8F86\u8F66\u6B63\u5728\u504F\u5411\u4EBA\u884C\u9053\u3002\u987A\u7740\u8DEF\u6CBF\u8DD1\uFF0C\u4ECD\u53EF\u80FD\u7559\u5728\u5B83\u524D\u8FDB\u7684\u8303\u56F4\u91CC\u3002\u8FD9\u91CC\u5185\u4FA7\u6709\u4E00\u7247\u6CA1\u6709\u969C\u788D\u7684\u7A7A\u5730\u3002",do:"\u5148\u770B\u8F66\u5F80\u54EA\u53BB\uFF0C\u518D\u627E\u80FD\u79BB\u5F00\u5B83\u8DEF\u5F84\u7684\u7A7A\u5730\u3002\u5B9E\u9645\u8DEF\u51B5\u4F1A\u53D8\uFF0C\u6CA1\u6709\u56FA\u5B9A\u7684\u8EB2\u907F\u65B9\u5411\u3002",memo:"\u770B\u8F66\u5934\uFF0C\u4E5F\u770B\u9000\u8DEF\u3002\u522B\u80CC\u56FA\u5B9A\u7684\u8EB2\u907F\u52A8\u4F5C\u3002",source:"\u6DF1\u5733\u4EA4\u8B66 \xB7 \u8DEF\u4FA7\u8F66\u8F86\u98CE\u9669\u6848\u4F8B",url:"https://szjj.sz.gov.cn/m/YD_JTAQ/YD_DXAL/content/post_11562152.html"},{name:"\u4E8B\u6545\u4E4B\u540E",short:"\u76EE\u51FB\u4E8B\u6545",ask:"\u6709\u4EBA\u88AB\u649E\u5012\u4E86\u3002\u4F60\u662F\u8DEF\u8FB9\u7684\u76EE\u51FB\u8005\uFF0C\u5148\u505A\u4EC0\u4E48\uFF1F",opts:["\u5728\u5B89\u5168\u5904\u6253 120\uFF0C\u518D\u62A5\u8B66","\u8D76\u7D27\u51B2\u8FC7\u53BB\uFF0C\u628A\u4EBA\u6276\u5230\u8DEF\u8FB9"],ok:0,hint:"\u8FD9\u4E00\u5173\u4F60\u662F\u8DEF\u8FB9\u7684\u76EE\u51FB\u8005\u3002\u542B\u6A21\u62DF\u78B0\u649E\uFF0C\u53EF\u76F4\u63A5\u5224\u65AD\u3002",risk:"\u4E8B\u6545\u540E\u7684\u7B2C\u4E8C\u6B21\u78B0\u649E",why:"\u65C1\u8FB9\u8F66\u9053\u8FD8\u6709\u8F66\u9A76\u6765\uFF0C\u8D38\u7136\u8FDB\u5165\u53EF\u80FD\u8BA9\u4F60\u4E5F\u53D7\u4F24\u3002\u968F\u610F\u642C\u52A8\u4F24\u8005\u8FD8\u53EF\u80FD\u52A0\u91CD\u635F\u4F24\u3002",do:"\u5148\u786E\u4FDD\u81EA\u8EAB\u5B89\u5168\u3002\u6253 120 \u62A5\u5730\u70B9\u3001\u4EBA\u6570\u548C\u4F24\u60C5\uFF0C\u518D\u6253 110 \u6216\u8BF7\u65C1\u4EBA\u62A5\u8B66\u3002\u542C\u4ECE\u8C03\u5EA6\u6307\u5BFC\uFF0C\u975E\u7D27\u6025\u5371\u9669\u4E0D\u8981\u968F\u610F\u642C\u52A8\u4F24\u8005\u3002",memo:"\u5148\u4FDD\u5B89\u5168\uFF0C\u518D\u547C\u6551\u3002\u62A5\u5730\u70B9\u3001\u4EBA\u6570\u548C\u4F24\u60C5\u3002",source:"\u5317\u4EAC\u6025\u6551\u4E2D\u5FC3 \xB7 \u62E8\u6253 120 \u4E0E\u73B0\u573A\u6551\u52A9",url:"https://wjw.beijing.gov.cn/bmfw_20143/jkzs/jzjj/202605/t20260513_4649458.html"}],e={split:"M3 5H21V19H3ZM12 5V19",play:"M6 4 19 12 6 20Z",pause:"M7 5V19M17 5V19",arrow:"M4 12H20M14 6l6 6-6 6",prev:"M20 12H4M10 6l-6 6 6 6",rew:"M12 5 3 12 12 19ZM21 5 12 12 21 19Z",check:"m4 12 5 5 11-11",close:"M5 5 19 19M5 19 19 5",reset:"M4 4V10H10M4 10a8.4 8.4 0 1 1 .6 6",info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 11v5M12 7.6v.3",full:"M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15",save:"M12 3V15M7 10l5 5 5-5M4 16v5h16V16",report:"M6 3H18Q20 3 20 5V19Q20 21 18 21H6Q4 21 4 19V5Q4 3 6 3ZM8 8H16M8 12H16M8 16H12",more:"M4 12H20M12 4V20",less:"M4 12H20",cam:"M3 8h4L9 5h6l2 3h4v12H3ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0",eye:"M2 12Q12-2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",drive:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 11Q12 8 21 11M3 13Q10 13 11 21M21 13Q14 13 13 21",top:"m2 8 10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5",menu:"M3 6H21M3 12H21M3 18H21",rotate:"M9 18C-3 16 1 6 12 6S26 16 15 18M18 14l-4 4 4 3",1:"M2 5H22M1 19H23M3 16 6 8M8 16 11 8M13 16 16 8M18 16 21 8",2:"M7 3H17V21H7ZM4 5l3 3M4 11l3 3M20 5l-3 3M20 11l-3 3M12 7v.2M12 12v.2M12 17v.2",3:"M5 18V6Q5 3 8 3H16Q19 3 19 6V18ZM5 12H19M5 7H19M8 15h1M15 15h1M7 18v3M17 18v3M2 8V11M22 8V11",4:"M2 17V5H14V17H9M14 9H19L22 14V17H20M2 17h3M9 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 17h2",5:"M3 18V12L6 6H18L21 12V18ZM3 11H21M6 14h2M16 14h2M5 18v2M19 18v2M7 3H17",6:"M12 3 1.5 21H22.5ZM12 10V14M12 17v.15"},t=(q,_=18)=>'<svg width="'+_+'" height="'+_+'" viewBox="0 0 24 24" fill="'+(q==="play"?"currentColor":"none")+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+e[q]+'"/></svg>',n=q=>String(q).padStart(2,"0"),i='<h2>\u600E\u4E48\u73A9</h2><p>\u6BCF\u5173\u770B 4.5 \u79D2\uFF0C\u753B\u9762\u505C\u4E0B\u540E\u518D\u9009\u62E9\u3002\u53EF\u4EE5\u6682\u505C\u3001\u62D6\u52A8\u65F6\u95F4\u8F74\u3001\u6362\u89C6\u89D2\u3002\u5224\u65AD\u4E0D\u9650\u65F6\uFF0C\u6700\u540E\u4E00\u5173\u6709\u975E\u8840\u8165\u6A21\u62DF\u78B0\u649E\uFF0C\u53EF\u70B9\u300C\u76F4\u63A5\u5224\u65AD\u300D\u8DF3\u8FC7\u3002</p><p>\u5728\u753B\u9762\u4E0A\u62D6\u52A8\u65CB\u8F6C\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u7F29\u653E\u3002\u6309\u7A7A\u683C\u64AD\u653E\u6216\u6682\u505C\uFF0C\u6570\u5B57 1 \u5230 5 \u5207\u6362\u955C\u5934\u3002\u300C\u540C\u5C4F\u300D\u540C\u6B65\u663E\u793A\u884C\u4EBA\u4E0E\u6765\u8F66\u53F8\u673A\u7684\u89C6\u91CE\uFF0C\u6700\u540E\u4E00\u5173\u6539\u7528\u76EE\u51FB\u8005\u548C\u7EA2\u8F66\u53F8\u673A\u7684\u89C6\u91CE\u3002\u7B54\u5B8C\u70B9\u300C\u5012\u6D41\u91CD\u770B\u300D\uFF0C\u56DE\u5230\u9009\u62E9\u524D\u518D\u8BD5\u3002</p><p>\u6A59\u8272\u8868\u793A\u98CE\u9669\u8DEF\u5F84\u6216\u533A\u57DF\uFF0C\u767D\u8272\u865A\u7EBF\u8868\u793A\u53EF\u80FD\u5192\u9669\u8FDB\u5165\u7684\u65B9\u5411\uFF0C\u8584\u8377\u8272\u8868\u793A\u53C2\u8003\u4F4D\u7F6E\u6216\u8DEF\u7EBF\u3002\u62A5\u544A\u4FDD\u7559\u7B2C\u4E00\u6B21\u548C\u6700\u8FD1\u4E00\u6B21\u9009\u62E9\uFF0C\u53EA\u5B58\u5728\u672C\u6D4F\u89C8\u5668\u3002\u7EC3\u4E60\u4E0D\u6D4B\u771F\u5B9E\u53CD\u5E94\u901F\u5EA6\uFF0C\u4E5F\u4E0D\u80FD\u9884\u6D4B\u4E8B\u6545\u6982\u7387\u3002</p><h3>\u4E3A\u4EC0\u4E48\u662F 27 \u79D2\uFF1F</h3><p>\u636E<a href="https://www.who.int/zh/news/item/20-07-2026-road-deaths-fall-by-21--globally-but-stronger-action-is-needed-to-save-lives">\u4E16\u754C\u536B\u751F\u7EC4\u7EC7</a>\u4F30\u8BA1\uFF0C2025 \u5E74\u5168\u7403\u7EA6 116 \u4E07\u4EBA\u6B7B\u4E8E\u9053\u8DEF\u4EA4\u901A\u4E8B\u6545\uFF0C\u5168\u5E74\u5E73\u5747\u7EA6\u6BCF 27 \u79D2 1 \u4EBA\uFF0C\u5305\u542B\u6240\u6709\u9053\u8DEF\u4F7F\u7528\u8005\u3002\u516D\u6BB5\u89C2\u5BDF\u5171 27 \u79D2\uFF0C\u5B9E\u9645\u4F53\u9A8C\u4E0D\u9650\u65F6\u3002</p><h3>\u8D44\u6599\u4E0E\u8BF4\u660E</h3><p>\u573A\u666F\u4E3A\u865A\u6784\u6559\u5B66\u6A21\u62DF\u3002\u8F66\u901F\u3001\u89C6\u91CE\u3001\u78B0\u649E\u4E0E\u8DEF\u5F84\u5747\u4E3A\u793A\u610F\uFF0C\u4E0D\u8FD8\u539F\u5177\u4F53\u4E8B\u6545\uFF0C\u4E0D\u5212\u5206\u8D23\u4EFB\u3002\u9A7E\u9A76\u4EBA\u5E94\u9075\u5B88\u4EA4\u901A\u89C4\u5219\u3001\u4E3B\u52A8\u8BA9\u884C\u3002\u6025\u6551\u53F7\u7801\u9002\u7528\u4E2D\u56FD\u5927\u9646\u3002</p>'+s.slice(1).map((q,_)=>'<a href="'+q.url+'">'+n(_+1)+"\u3000"+q.source+"</a><br>").join("")+'<a href="https://ycga.yancheng.gov.cn/art/2024/11/13/art_45115_4254042.html">\u76D0\u57CE\u516C\u5B89 \xB7 \u4E8B\u6545\u73B0\u573A\u5B89\u5168</a><h3>\u6C90\u5149\u5B9E\u9A8C\u5BA4</h3><p>Three.js \u5B9E\u65F6\u6E32\u67D3\uFF0C\u8857\u666F\u8FDC\u666F\u7531 AI \u8F85\u52A9\u751F\u6210\u3002\u4EBA\u7269\u6539\u7F16\u81EA <a href="https://sketchfab.com/3d-models/f3b93fb5b1ad4949b09553d3731e06ff">kindman-boy</a> \u7684\u6A21\u578B\uFF0C\u6539\u52A8\u670D\u88C5\u3001\u59FF\u6001\u548C\u6750\u8D28\uFF0C\u8BB8\u53EF <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>\u3002\u5185\u542B\u7531 <a href="https://github.com/Charleeh/ecorche/tree/320805e06aee51e2e6f6b22533eb2a59d43f2d4d">\xC9corch\xE9</a> \u6539\u7F16\u7684\u9AA8\u9ABC\u6570\u636E\uFF0C\u57FA\u4E8E BodyParts3D \xA9 The Database Center for Life Science \u548C Gauthier Kervyn \u7684 Z-Anatomy\uFF0C\u6539\u7F16\u90E8\u5206\u6309 <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> \u5171\u4EAB\u3002</p>',r=Math.PI,a=r/180,o=4.5,l=[0,7.45,7.7,8.1,7.65,7.2,7.6],c=[0,5.72,5.83,7.12,6.28,5.94,5.51],h=l1,u=uc,f=Ri,d=(q,_=0,L=1)=>Math.min(L,Math.max(_,q)),p=(q,_)=>Math.max(d((Math.abs(_-1715)-3435)/1550),d((Math.abs(q-50)-2390)/1100))*131*d((Math.abs(_-1715)-3435)/12),v={white:[4740,1850,912,3740,333],red:[4740,1850,912,3740,333],bus:[10600,2470,2420,8050,485],truck:[8350,2460,1300,6250,505]};function m(q,_,L,W,B,H=0){let[ne,K,ie,re,Ae]=v[q];return{kind:q,x:_,z:L,a:W,yaw:-W,length:ne,width:K,frontAxle:ie,rearAxle:re,r:Ae,d:B,steer:H}}function g(q,_,L){return[q.x+Math.cos(q.a)*_-Math.sin(q.a)*L,q.z+Math.sin(q.a)*_+Math.cos(q.a)*L]}function y(q,_,L){return g(q,_?-q.frontAxle:-q.rearAxle,(L?1:-1)*(q.kind==="truck"||q.kind==="bus"?1010:786))}function b(q){let _=(q-4.5)*.37+.585,L=d(_,0,r/2),W=6100,B=-3300+W*Math.sin(L)+Math.min(0,_)*W,H=9530-W*Math.cos(L)+Math.max(0,_-r/2)*W;return m("truck",B+6250*Math.cos(L),H+6250*Math.sin(L),L,W*_,.665*u(-.16,.08,_)*(1-u(1.43,1.68,_)))}function M(q){let _=.638+(q-o)*.448,L=d(_,0,r*.5),W=r*.5-L,B=-2e3-5e3*Math.cos(L)+Math.max(0,_-r*.5)*5e3,H=-5e3+5e3*Math.sin(L)+Math.min(0,_)*5e3;return m("red",B+3740*Math.cos(W),H+3740*Math.sin(W),W,5e3*_,-.49*u(-.16,.13,_)*(1-u(1.44,1.67,_)))}function I(q){let _=(q-o)*4260-5970,L=-40-2160*u(-12e3,5100,_),W=-2160/17100*6*d((_+12e3)/17100)*(1-d((_+12e3)/17100));return m("red",_,L,Math.atan(W),_*1.009)}function T(q,_,L=!1){let W=Math.max(0,_-o),B=L?W:0,H=L?0:W,ne=_-o,K=(Ve,Ze,yt)=>m(Ve,Ze,yt,0,Ze);function ie(Ve,Ze,yt,He=_){let xt=d(He/yt),ct=.14,Lt=xt<ct?xt*xt/(2*ct):xt<1-ct?xt-ct/2:1-ct-(1-xt)*(1-xt)/(2*ct);return f(Ve,Ze,Lt/(1-ct))}let re=(Ve,Ze,yt,He,xt,ct=0,Lt=p(Ve,Ze))=>({x:Ve,z:Ze,yaw:yt,dist:He,motion:xt,look:ct,floor:Lt}),Ae=(Ve,Ze)=>u(0,.34,Ve)*(1-u(Ze-.32,Ze,Ve)),Be,ke,Re=0,Ge,it;if(q===1){let Ve=ie(-2870,118,3.92)+ie(0,2050,1.48,B);Be=re(0,Ve,r*.5,Ve+2870,Ae(_,3.92)+Ae(B,1.48),.62*u(3.51,4.35,_)-.47*u(0,1,B));let Ze=-1550-9160*Math.pow(1-d(_/2.74),2);ke=[K("red",ne*3790-5170,3430),K("white",Ze,0)],Ge=[0,2380]}else if(q===2){let Ve=ie(-4670,-2220,3.06)+ie(0,1850,1.5,B);Be=re(-60,Ve,r/2,4670+Ve,Ae(_,3.06)+Ae(B,1.5),-.16*u(2.7,3.35,_)+.99*u(3.56,4.5,_)),ke=[M(_)],Ge=[-60,-880]}else if(q===3){let Ve=ie(-6780,-3530,3.62)+ie(0,3620,3.55,H),Ze=5740-ie(0,4230,2.98,Math.max(0,B-.19));Be=re(Ve,Ze,-1.571*(u(3.57,4.34,_)-u(0,.59,H)+u(2.96,3.58,H)),6780+Ve+5740-Ze,Ae(_,3.62)+Ae(H,3.55)+Ae(Math.max(0,B-.19),2.98),-.49*u(3.5,4.4,_)*(1-u(0,.49,W))),ke=[K("red",-11100+ne*2710,0),K("bus",-4400,3430)],Ge=[-3530,1150]}else if(q===4){let Ve=ie(-5050,-2e3,3.64)+ie(0,3280,2.24,B);Be=re(Ve,7e3,0,Ve+5050,Ae(_,3.64)+Ae(B,2.24),-.98*u(2.7,4.2,_)*(1-u(0,.9,B)),131*d((-1500-Ve)/1100)),ke=[b(_)],Ge=[1110,7150]}else if(q===5){let Ve=ie(-4600,0,4.46)+ie(0,1650,1.65,B),Ze=-2340-ie(0,2830,1.79,Math.max(0,H-.18));Be=re(Ve,Ze,-1.58*u(0,.47,H),Ve+4600-2340-Ze,Ae(_,4.46)+Ae(B,1.65)+Ae(Math.max(0,H-.18),1.79),-.94*u(2.75,4.23,_)*(1-u(.08,.62,W)),131),ke=[I(_)],Ge=[0,-1920]}else{let Ve=_<=1.5?0:Math.min(100,25*(_-1.5));_>o&&(Ve=75+25*d(ne/3.1));let Ze=ef(Ve);Be={impact:Ve,lead:Math.max(0,1.5-_),x:Ze[2],z:Ze[7]},ke=[K("red",995+ne*2290,3430),K("white",Ze[1]-Math.max(0,1.5-_)*4250,0)],Ge=[3540,3430],it=[3540,5680-ie(0,2230,1.21,B)]}return{id:q,t:_,h:Be,vs:ke,target:Ge,observer:it,driver:Re,wrong:L}}function x(q){let _=q.h;if(ln.look41.value=0,_.impact!=null&&!_.lead)return qS(_.impact,0);let{x:L,z:W,yaw:B,dist:H,motion:ne,look:K,floor:ie}=_;_.lead&&(L=0,W=-132-_.lead*874,B=84*a,H=.548*840-_.lead*874,ne=1,K=0,ie=p(L,W)),Zn.value=64,Ms="walk",xp=1,gp=-1,nf=H/840;let re=bs[0];if(o1(),ne<.999){let Ve=bs[1];cf(Ve,"still",0,64,1,-1);for(let Ze of Object.keys(re)){if(Ze==="rigRoot"||Ze==="rigUpper")continue;let yt=re[Ze].value;for(let He=0;He<yt.length;He++)yt[He]=f(Ve[Ze].value[He],yt[He],ne)}for(let Ze=0;Ze<3;Ze++)re.rigRoot.value[Ze]*=ne;re.rigUpper.value[0]*=ne}let Ae=989+ie,Be=K+.023*Math.sin(q.t*2.8),ke=Be*.82;re.rigAxis.value[2]-=Be*.18;let Re=.025*Math.sin(q.t*3.67)*(1-ne),Ge=q.id===5?u(4.29,4.78,q.t)*(1-u(5.8,6.9,q.t)):0;ln.head40.value.set(.024*Math.cos(nf*6.28)*ne,-.034+Re),ln.look41.value=ke,ln.pose39.value.set(L,Ae,0,0),ln.rot39.value.set(B,W,0,-5e4),ln.scan39.value=0;for(let Ve of[-1,1]){let Ze=re.rigUpper.value[0]*Ve;(Ve>0?ln.armR40:ln.armL40).value.set(Ze+Re+Ge*.185,.09+Ge*.53+re.rigUpper.value[1]*.45,-Ve*(.031+.09*Ge))}let it=Ve=>h(L+(Ve[0]-8)*Math.cos(B)-Ve[2]*Math.sin(B),Ae+Ve[1]-989,W+(Ve[0]-8)*Math.sin(B)+Ve[2]*Math.cos(B));return{hx:L,hy:Ae,baseZ:W,world:it,head:it([0,1660,0]),hip:it([0,978,0]),shoulder:it([0,1390,142]),knee:it(Ua(re,1,"knee")),kneeOther:it(Ua(re,-1,"knee")),ankle:it(or(re,1)[0]),ankleOther:it(or(re,-1)[0])}}let S=document.querySelector("#view"),R=document.querySelector("#ink"),w=R.getContext("2d"),C,V,D,O=1,X=1,ae=1,Q,pe,oe,ge=0,Pe=0,Ce=1,fe=0,Z=!1,ce=0,_e=!1,G=!1,k=new kn,j=new kn,xe=[null,[-1550,630,1550,23,15,4170,8160],[-1690,920,-880,165,18,5750,13400],[-4340,950,3960,39,16,5030,10400],[770,830,6140,24,22,5850,12900],[-2200,570,-1400,147,21,4420,10350],[1530,770,1460,8,20,4680,9500]],he=[null,[-1840,1440,10650],[-1850,280,12250],[-4950,2540,10450],[400,6140,12300],[-1740,-1900,8880],[2230,2370,10400]],me=["","\u90BB\u9053\u6765\u8F66","\u8F6C\u5F2F\u8DEF\u5F84","\u89C6\u7EBF\u53D7\u963B","\u5185\u8F6E\u5DEE","\u8F66\u8F86\u504F\u79BB","\u6765\u8F66\u65B9\u5411"];async function de(){Pn=new lc({canvas:S,alpha:!1,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),Pn.autoClear=!1,Pn.setClearColor(5661553,1);let q=new Image;q.src="assets/street.png";let[_,L,W,B,H]=await Promise.all([dp("assets/actor.bin"),dp("assets/parts.bin"),Jg("assets/Head.webp"),Jg("assets/Body.webp"),dp("assets/bones.bin"),q.decode()]);IS(_,W,B),NS(L),US(),OS(),XS(H),Ss[2].children.at(-1).visible=!1,D=new zt(46,1,29,128e3),C=yp(sr,Pn,q),V={red:rf(sr),white:rf(sr),bus:bp(sr),truck:wp(sr)},V.red.traverse(ne=>{ne.material?.name==="Pearl ceramic"&&(ne.material.color.set(10690071),ne.material.metalness=.34,ne.material.roughness=.27)});for(let ne of Object.values(V))C.scene.add(ne);C.scene.add(k,j);for(let[ne,K]of Object.entries(V))K.traverse(ie=>{if(ie.isMesh&&(ie.userData.solid=ie.material,ne!=="red")){let re=ie.material.clone();re.transparent=!0,re.opacity=ne==="truck"?.21:.19,re.depthWrite=!1,re.side=ai,re.forceSinglePass=!0,ie.userData.xray=re}});_e=!0}function N(){let q=S.parentNode.getBoundingClientRect();if(O=Math.max(1,Math.round(q.width)),X=Math.max(1,Math.round(q.height)),ae=Math.min(devicePixelRatio||1,2,Math.sqrt(247e4/(O*X))),!Pn)return;let _=Math.round(O*ae),L=Math.round(X*ae);(S.width!==_||S.height!==L)&&(Pn.setSize(_,L,!1),R.width=_,R.height=L,w.setTransform(ae,0,0,ae,0,0))}function F(q){for(let _ of q.children)_.geometry.dispose(),_.material.dispose();q.clear()}function $(q,_,L,W,B,H=16,ne=!1){let K=[],ie=[],re=0;for(let Re=0;Re<_.length;Re++){for(let Ge of[_[Re],L[Re]])K.push(Ge[0],H,Ge[1]);Re>0&&ie.push(re-2,re-1,re,re-1,re,re+1),re+=2}let Ae=new rt;Ae.setAttribute("position",new $e(K,3)),Ae.setIndex(ie);let Be=new Hn({color:W,side:on,depthWrite:!1,depthTest:!ne,transparent:!0,opacity:B,toneMapped:!1}),ke=new Tt(Ae,Be);ke.renderOrder=H,q.add(ke)}let se=(q,_,L,W,B=1,H=18,ne=!1)=>{let K=[],ie=[];for(let re=0;re<_.length;re++){let Ae=_[Math.max(0,re-1)],Be=_[Math.min(re+1,_.length-1)],ke=Be[0]-Ae[0],Re=Be[1]-Ae[1],Ge=L*.5/(Math.hypot(ke,Re)||1);K.push([_[re][0]-Re*Ge,_[re][1]+ke*Ge]),ie.push([_[re][0]+Re*Ge,_[re][1]-ke*Ge])}$(q,K,ie,W,B,H,ne)};function ue(q){if(ce===q)return;ce=q,F(k);let _=16751432,L=15335281,W=6348743,B=Array.from({length:77},(ne,K)=>T(q,Math.max(0,o-2.9)+K/76*(l[q]-o+2.9),!1).vs[0]);if(q===4){let ne=Array.from({length:92},(re,Ae)=>b(.4+Ae/91*8.6)),K=ne.map(re=>y(re,!0,!0)),ie=ne.map(re=>y(re,!1,!0));$(k,K,ie,_,.38,35),se(k,K,93,16772576,.9,39),se(k,ie,115,_,.99,40)}else{let ne=B.map(re=>g(re,0,-910)),K=B.map(re=>g(re,0,910)),ie=q===5?152:22;$(k,ne,K,16741181,.23,ie);for(let re of[ne,K])se(k,re,38,_,.81,ie+3);for(let re=2;re<76;re+=6){let Ae=B[re];se(k,[g(Ae,-170,-186),g(Ae,42,0),g(Ae,-170,186)],54,16764294,.94,ie+4)}}let H=[null,[[0,118],[0,4200]],[[-60,-2170],[-60,1040]],[[-3530,5740],[-3530,0]],[[-2e3,7e3],[2830,7e3]],[[0,-2340],[2010,-2340]],[[3540,5680],[3540,850]]][q];for(let ne=0;ne<12;ne++){let K=ie=>H[0].map((re,Ae)=>f(re,H[1][Ae],ie/12));se(k,[K(ne),K(ne+.55)],67,16777215,.92,q>=3?163:33)}if(q===3||q===5){let ne=q===3?[[-3530,5740],[0,5740]]:[[0,-2340],[0,-5170]];se(k,ne,83,W,.95,158);let[K,ie]=ne[1],re=q===3?[[K-280,ie-176],[K,ie],[K-280,ie+176]]:[[K-176,ie+280],[K,ie],[K+176,ie+280]];se(k,re,79,W,.98,164)}}function ze(q){let _=q.kind==="truck",[L,W]=g(q,_?-995:-2020,_?-585:-390);return[L,_?2060:1198,W]}function Ne(q){let _=q.h;return q.id===6?[q.observer[0],1690,q.observer[1]]:[_.x,1610+_.floor,_.z]}function tt(q){F(j);let _=q.vs[0],L=ze(_),W=Ne(q);if(Z){if(q.id===6){let B=q.observer[1];se(j,[[3540,B-10],[3540,B+10]],210,9172935,1,160)}if(q.id===1||q.id===3||q.id===2){let B=q.vs[1],H=[L[0],L[2]],ne=[W[0],W[2]];if(B&&L[0]<B.x-150){let K=[[-120,-.49],[-120,.49],[-B.length+120,-.49],[-B.length+120,.49]].map(([ke,Re])=>g(B,ke,Re*B.width)),ie=q.id===1?-1:1;K.sort((ke,Re)=>Math.atan2(ke[0]-H[0],ie*(ke[1]-H[1]))-Math.atan2(Re[0]-H[0],ie*(Re[1]-H[1])));let re=K[0],Ae=K.at(-1),Be=ke=>{let Re=Math.min(2.8,11100/Math.hypot(ke[0]-H[0],ke[1]-H[1]));return ke.map((Ge,it)=>f(H[it],Ge,Math.max(1.18,Re)))};$(j,[re,Be(re)],[Ae,Be(Ae)],16757586,.22,46)}se(j,[H,ne],35,16773034,.93,179)}}}function lt(q,_,L=0){let W=O/X,B=W<1.04,H=q.id,ne=q.h,K=q.t,[ie,re,Ae,Be,ke,Re,Ge]=xe[H];H===2&&(ie+=100,Ae+=220);let it=.5,Ve=.51;if(H===1&&(Ae=f(-810,1510,u(0,4.45,K)),ie=-1540),H===3&&(ie+=Math.max(0,ne.x+3530)*.43),H===5&&(ie=f(-4910,-1470,u(0,4.7,K)),Ae=f(-1800,-2390,u(3.6,6,K))),H===6){let xt=u(1.91,4.4,K);ie=f(280,1680,xt),Re=f(2930,5740,xt),Ge=f(4600,10100,xt),Ae=f(540,2730,xt),ke=f(14,25,xt),Ve=f(.51,.45,xt)}if(_&&(ie=-630,re=895,Ae=310,Be=24,ke=7,it=B?.59:.668,Ve=B?.649:.49,Re=B?3770:2350,Ge=B?3180:3900),fe===1||fe===2){let xt=q.vs[0],ct=fe===1?Ne(q):ze(xt),Lt=xt.a,Vt=-.072,ji=H===1?u(1.55,3,K)*(1-u(3.65,4.66,K)):0;fe===2&&H===1&&(Lt-=.124*ji),fe===2&&H===2&&(Lt-=.61*u(1.9,4.6,K)*(1-u(4.8,6.1,K))),fe===1&&(H===6?Lt=-1.57-.3*u(3,5,q.t):(Lt=ne.yaw+ne.look,H===1&&(Lt+=.36+.57*ji),H===2&&(Lt-=.56),H===3&&(Lt+=.1),H===4&&(Lt-=.32),H===5&&(Lt-=2.08*u(1.2,3.1,q.t)*(1-u(0,.6,Math.max(0,q.t-o))))),Vt=H===2?-.042:-.126),D.clearViewOffset(),D.aspect=W,D.fov=d(2*Math.atan(Math.tan(55*a)/Math.max(.88,W))/a/Ce/(1+(G?fe===2?.89:.56:.26)*ji),26,112),Lt+=ge*a,Vt-=Pe*a,D.position.set(...ct),D.lookAt(ct[0]+1e3*Math.cos(Lt),ct[1]+1e3*Math.tan(Vt),ct[2]+1e3*Math.sin(Lt)),D.updateProjectionMatrix(),D.updateMatrixWorld();return}let Ze=fe===3?1:L,yt=he[H];ie=f(ie,yt[0],Ze),Ae=f(Ae,yt[1],Ze),re=f(re,0,Ze),Be=f(Be,H===5||H===2?180:0,Ze),ke=f(ke,77,Ze),Re=f(Re,yt[2],Ze),Ge=f(Ge,H===4?14700:H===3?15e3:13200,Ze),Ve=f(Ve,.51,Ze),!_&&B?(Re=Math.max(Re,Ge/W*.925),Ve=.51):Re=Math.max(Re,Ge/W),Be=(Be+ge)*a,ke=d(ke+Pe,4,89)*a;let He=Math.min(26750,Re*(_?2.63:2));D.position.set(ie+He*Math.cos(ke)*Math.sin(Be),re+He*Math.sin(ke),Ae+He*Math.cos(ke)*Math.cos(Be)),D.lookAt(ie,re,Ae),D.fov=2*Math.atan(Re/2/He/Ce)/a,D.aspect=W,D.setViewOffset(W*1e3,1e3,(.5-it)*W*1e3,(.5-Ve)*1e3,W*1e3,1e3),D.updateProjectionMatrix(),D.updateMatrixWorld()}function ht(q,_,L){let W=h(q,_,L).project(D);return[(W.x*.5+.5)*O,(.5-.5*W.y)*X,W.z]}function Y(q,_,L="#ffad63",W=1){let[B,H,ne]=q;if(ne<0||ne>1||B<0||B>O||H<0||H>X)return;let K=w,ie=d(O/1070,.75,1.22);K.save(),K.translate(B,H),K.scale(ie,ie),K.strokeStyle=L,K.lineWidth=2.3,K.fillStyle=L+"42",K.beginPath(),K.arc(0,0,13,0,2*Math.PI),K.stroke(),K.fill(),K.fillStyle=L,K.beginPath(),K.arc(0,0,4,0,2*Math.PI),K.fill(),K.font='bold 15px "Microsoft YaHei", sans-serif';let re=K.measureText(_).width+22,Ae=d(B/ie+(W<0?-re-26:26),4,O/ie-re-4)-B/ie,Be=_==="\u53F3\u540E\u8F6E"?52:H/ie<88?25:-49;K.strokeStyle=L,K.lineWidth=1.5,K.beginPath(),K.moveTo(0,0),K.lineTo(Ae+re*.5,Be+17),K.stroke(),K.fillStyle="#0e1a20f5",K.beginPath(),K.roundRect(Ae,Be,re,33,7),K.fill(),K.fillStyle=L,K.textAlign="center",K.textBaseline="middle",K.fillText(_,Ae+re/2,Be+16.5),K.restore()}function Et(q,_=!1,L=0){if(fe!==4)return ut(q,_,L);let W=O,B=X,H=S.width,ne=S.height,K=W/B>=1.24,ie=K?Math.round(H*.5):H,re=K?ne:Math.round(ne*.5),Ae=Z;Z=!1,G=!0,Pn.setScissorTest(!0);try{for(let Be=0;Be<2;Be++){let ke=Be&&K?ie:0,Re=Be&&!K?re:0,Ge=Be?H-ke:ie,it=Be?ne-Re:re;fe=Be+1,O=Ge/ae,X=it/ae,Pn.setViewport(ke,ne-Re-it,Ge,it),Pn.setScissor(ke,ne-Re-it,Ge,it),w.save(),w.translate(ke/ae,Re/ae),w.beginPath(),w.rect(0,0,O,X),w.clip(),ut(q),w.restore()}}finally{fe=4,G=!1,Z=Ae,O=W,X=B,Pn.setScissorTest(!1),Pn.setViewport(0,0,H,ne)}}function ut(q,_=!1,L=0){if(!_e)return;let W=x(q),B=q.id,H=q.vs[0];lt(q,_,L);for(let ne of Object.values(V))ne.visible=!1;for(let ne of q.vs){let K=V[ne.kind];K.visible=!(ne===H&&fe===2),K.position.set(ne.x,ne.kind==="red"&&B===5?131*u(-3350,1050,ne.x):0,ne.z),K.rotation.y=ne.yaw,K.traverse(ie=>{ie.userData.solid&&(ie.material=Z&&ie.userData.xray?ie.userData.xray:ie.userData.solid)});for(let[ie,re]of K.userData.wheels.entries())re.rotation.z=-ne.d/ne.r,re.rotation.y=re.position.x>-ne.frontAxle-50?-ne.steer:0;K.userData.rightIndicator&&(K.userData.rightIndicator.emissiveIntensity=Math.sin(q.t*9)>0?3.5:.12)}if(C.update(B,fe===1&&B!==6?null:W,fe===2?q.vs.slice(1):q.vs),Z&&ue(B),k.visible=Z,tt(q),Pn.clear(),Pn.render(C.scene,D),(fe!==1||B===6)&&Pn.render(Ss[2],D),w.clearRect(0,0,O,X),fe===2){let ne=O,K=X,ie=w.createLinearGradient(0,K*.82,0,K);ie.addColorStop(0,"#101d2600"),ie.addColorStop(1,"#111d22cf"),w.fillStyle=ie,w.fillRect(0,K*.82,ne,K*.18),w.save(),w.beginPath(),w.rect(0,0,ne,K),w.clip();let re=K*(ne/K<.88?.77:.911),Ae=w.createLinearGradient(0,re,0,K);Ae.addColorStop(0,"#41484d"),Ae.addColorStop(.32,"#202529"),Ae.addColorStop(1,"#13181c"),w.beginPath(),w.moveTo(0,K),w.lineTo(0,re+19),w.quadraticCurveTo(ne*.49,re-16,ne,re+24),w.lineTo(ne,K),w.fillStyle=Ae,w.fill(),w.strokeStyle="#60686d",w.lineWidth=1.5,w.stroke();let Be=ne*.45,ke=re+Math.min(ne*.23,120);w.beginPath(),w.ellipse(Be,ke,Math.min(ne*.28,220),Math.min(ne*.225,103),0,0,Math.PI*2),w.lineWidth=19,w.strokeStyle="#0f1316",w.stroke(),w.lineWidth=2,w.strokeStyle="#32383d",w.stroke(),w.restore()}if(!Z&&B===6&&q.t>3.32&&fe!==1&&fe!==2&&Y(ht(3540,161,q.observer[1]),"\u76EE\u51FB\u8005","#89eed9",1),Z&&fe!==2){let[ne,K]=q.target;if(B===4){let ie=y(b(4.12),!0,!0),re=y(b(5.97),!1,!0);Y(ht(ie[0],100,ie[1]),"\u53F3\u524D\u8F6E","#fff6d8"),Y(ht(re[0],168,re[1]),"\u53F3\u540E\u8F6E","#ffad63",-1)}else B===6?(fe!==1&&Y(ht(3540,161,q.observer[1]),"\u4F60\u5728\u8FD9\u91CC","#89eed9",1),Y(ht(H.x-1220,1370,H.z),"\u90BB\u9053\u6765\u8F66","#ffad63",-1)):(Y(ht(ne,B===5?238:145,K),me[B],"#ffad63",B===3?-1:1),B===5&&fe!==1&&Y(ht(0,173,-4960),"\u5185\u4FA7\u7A7A\u5730","#89eed9",-1))}}let qe=q=>document.getElementById(q),Ie=(q,_)=>qe(q).onclick=_;pp("[data-i]").forEach(q=>q.innerHTML=t(q.dataset.i,19));let _t=qe("home").querySelector(".lab-lockup"),je="home",Ke=1,P=0,A=!1,te=-1,Te=1,Se=0,Le=1,Fe=!1,ve=0,Me=!1,De=0,J={},E=!0,z="mulight.road.v41.1";try{let q=JSON.parse(localStorage.getItem(z)||"{}");for(let _=1;_<=6;_++){let L=q[_];L&&[0,1].includes(L.first)&&[0,1].includes(L.last)&&(J[_]=L)}}catch{E=!1}function ee(){try{localStorage.setItem(z,JSON.stringify(J))}catch{E=!1}}let le=()=>Object.keys(J).length,be=()=>s.slice(1).filter((q,_)=>J[_+1]?.first===q.ok).length,we=()=>te>=0&&te!==s[Ke].ok,Xe=()=>te<0?o:(we()?c:l)[Ke];function ye(q,_){let L=qe(q);L.innerHTML!==_&&(L.innerHTML=_)}function nt(){let q=le()===6;qe("recap").hidden=!q,ye("start",q?"\u67E5\u770B\u6211\u7684\u62A5\u544A "+t("arrow",23):t("play",20)+(le()?"\u7EE7\u7EED\u6311\u6218\u3000"+le()+"/6":"\u5F00\u59CB\u6311\u6218")),ye("road",s.slice(1).map((_,L)=>'<button data-go="'+(L+1)+'"><b>'+t(L+1,27)+"</b><div><small>"+n(L+1)+(J[L+1]?"\u3000\u5DF2\u5B8C\u6210":"")+"</small>"+_.name+"</div>"+t(J[L+1]?"check":"arrow",16)+"</button>").join("")),ye("steps",s.slice(1).map((_,L)=>'<button data-go="'+(L+1)+'" title="'+_.name+'" class="'+(L+1===Ke?"active":J[L+1]?"visited":"")+'">'+(L+1===Ke?n(L+1)+" <span>"+_.name+"</span>":J[L+1]?t("check",15):n(L+1))+"</button>").join(""))}function Oe(){ye("cameras",["\u73B0\u573A",Ke===6?"\u76EE\u51FB\u8005":"\u884C\u4EBA","\u53F8\u673A","\u4FEF\u89C6","\u540C\u5C4F"].map((q,_)=>'<button data-cam="'+_+'" aria-pressed="'+(fe===_)+'">'+t(["cam","eye","drive","top","split"][_],16)+q+"</button>").join("")),qe("pair").hidden=fe!==4,qe("pair").firstElementChild.textContent=Ke===6?"\u76EE\u51FB\u8005\u89C6\u89D2":"\u884C\u4EBA\u89C6\u89D2",qe("pair").lastElementChild.textContent=Ke===4?"\u8D27\u8F66\u53F8\u673A\u89C6\u89D2":"\u7EA2\u8F66\u53F8\u673A\u89C6\u89D2",qe("guide").hidden=te<0||fe===4,qe("guide").setAttribute("aria-pressed",String(Z))}function Ue(){ge=Pe=0,Ce=1,De=0}function et(q){fe=q,Ue(),Oe(),ft()}function ft(){if(!_e||(N(),qe("pair").className=O/X>=1.24?"across":"stack",Et(T(Ke,P,we()),je==="home",u(0,1,De)),je==="home"))return;let q=qe("seek"),_=Xe();q.max=_,q.value=P,q.style.setProperty("--p",100*P/_+"%"),qe("now").textContent=P.toFixed(1)+"s",qe("limit").textContent=_.toFixed(1)+"s",qe("play").dataset.r!==String(A)&&(qe("play").dataset.r=String(A),qe("play").innerHTML=t(A?"pause":"play",16));let L=Le<0?"\u65F6\u95F4\u5012\u6D41":Fe?"\u6162\u653E\u91CD\u770B":je==="ask"?"\u753B\u9762\u5B9A\u683C":je==="result"?P<o?"\u56DE\u770B\u4E8B\u53D1\u524D":we()?A?"\u98CE\u9669\u6162\u653E":"\u98CE\u9669\u793A\u610F":"\u907F\u9669\u793A\u610F":A?"\u89C2\u5BDF\u4E2D":"\u5DF2\u6682\u505C",W=Le<0?-2.9:Fe?.75:te>=0&&P>=o&&we()&&A?Te*.6:Te;qe("speed").textContent=String(+W.toFixed(2))+"\xD7",qe("status").textContent!==L&&(qe("status").textContent=L),qe("status").className=Le<0?"reverse":""}function Pt(q){if(ve=0,!A)return;let _=Se?Math.min((q-Se)/1e3,.084):0;Se=q;let L=te>=0&&P>=o&&we()?.6:1;P=d(P+_*(Le<0?-2.9:Fe?.75:Te*L),0,Xe()),De>0&&(De+=_/.92,De>=1&&(fe=3,De=0,Oe())),Le<0&&P<=bt&&(te=-1,Le=1,Fe=!0,Z=!1,kt("observe")),P>=Xe()&&Le>0&&(De&&(fe=3,Ue(),Oe()),A=!1,Fe=!1,te===-1&&kt("ask")),ft(),A&&(ve=requestAnimationFrame(Pt))}function Rt(q){A=q,Se=0,ve&&cancelAnimationFrame(ve),ve=A?requestAnimationFrame(Pt):0,ft()}function kt(q){je=q,document.body.dataset.state=q,nt(),Oe();let _=s[Ke],L="<small>"+n(Ke)+" / 06\u3000"+_.name+"</small>";if(q==="observe"&&(qe("dock").innerHTML="<div>"+L+"<h2>"+_.hint+'</h2></div><button id="skip" class="secondary">\u76F4\u63A5\u5224\u65AD '+t("arrow")+"</button>"),q==="ask"&&(qe("dock").innerHTML="<div>"+L+"<h2>"+_.ask+'</h2></div><div id="opts">'+_.opts.map((W,B)=>'<button data-answer="'+B+'"><strong>'+"AB"[B]+"</strong>"+W+"</button>").join("")+"</div>"),q==="result"){let W=we(),B=J[Ke];qe("dock").innerHTML='<article><h2 class="'+(W?"bad":"good")+'">'+t(W?"close":"check",20)+(W?"\u6709\u98CE\u9669":B.first!==B.last?"\u5DF2\u6539\u5BF9":"\u5224\u65AD\u6B63\u786E")+"<span>"+_.risk+"</span>"+(Ke===1?'<button id="contrast">'+t("split",16)+"\u5BF9\u7167\u7B2C 3.5 \u79D2</button>":"")+"</h2><p>"+_.why+'</p><p class="fix">'+_.do+'</p></article><div class="nexts"><button class="secondary" id="retry">'+t("reset")+'\u91CD\u65B0\u9009\u62E9</button><button class="action" id="next">'+(le()===6?"\u67E5\u770B\u62A5\u544A":"\u4E0B\u4E00\u5173")+t("arrow")+"</button></div>"}}function fi(){for(let q=0;q<6;q++){let _=(Ke+q)%6+1;if(!J[_])return _}return 1}function Xt(q,_=!1){if(Rt(!1),te=-1,Fe=!1,Le=1,Z=!1,fe=0,Ue(),!q){Ke=1,P=o,kt("home"),ft();return}Ke=q,P=_?o:0,kt(_?"ask":"observe"),Rt(!_)}function cn(q){if(je!=="ask")return;te=q;let _=J[Ke]||{first:q};_.last=q,J[Ke]=_,ee(),Le=1,Fe=!1,Z=!0,P=o,fe===0&&Math.abs(ge)<60&&Ce<1.5?(Ue(),De=1e-4):fe!==3&&(Ue(),fe=3),kt("result"),Rt(!0)}function An(){Rt(!1),De>0&&(fe=3,Ue()),te=-1,Fe=!1,Le=1,P=o,Z=!1,De=0,kt("ask"),ft()}let bt=0;function Kt(){je!=="home"&&(P||(P=o),bt=Math.max(0,Math.min(o-2,P-1.8)),Le=-1,Fe=!1,De&&(fe=3,Ue(),Oe()),je==="ask"&&kt("observe"),Rt(!0))}function gn(q){A=!1,P=d(q,0,Xe()),Le=1,Fe=!1,te<0&&kt(P===o?"ask":"observe"),De&&(fe=3,Ue(),Oe()),Rt(!1)}function Ot(){if(A)return Rt(!1);P>=Xe()&&Le>0&&(P=te===-1?0:o,je==="ask"&&kt("observe")),Rt(!0)}function Tn(q){let _=qe("sheet");_.dataset.run=A?"1":"0",Rt(!1),qe("copy").innerHTML=q,pp("#copy a").forEach(L=>{L.target="_blank",L.rel="noopener noreferrer"}),_.showModal(),_.scrollTop=0}function $i(){qe("sheet").dataset.run="0",qe("sheet").close()}qe("sheet").onclose=()=>{qe("sheet").dataset.run==="1"&&Rt(!0)},Ie("close41",()=>qe("sheet").close()),Ie("docs",()=>Tn(i)),qe("sheet").addEventListener("click",q=>{q.target===qe("sheet")&&!q.target.matches(":hover")&&qe("sheet").close()}),Ie("home",()=>Xt(0)),Ie("start",()=>le()===6?rr():Xt(s.findIndex((q,_)=>_&&!J[_]))),Ie("play",Ot),Ie("back",Kt),Ie("guide",()=>{Z=!Z,Oe(),ft()}),Ie("center",()=>et(fe)),Ie("speed",()=>{Te=Te===1?.5:Te===.5?.25:Te===.25?1.5:1,qe("speed").textContent=Te+"\xD7"}),Ie("screen",async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Tn("<h2>\u5168\u5C4F</h2><p>\u5F53\u524D\u7A97\u53E3\u4E0D\u652F\u6301\u5168\u5C4F\u3002\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u81EA\u5E26\u7684\u5168\u5C4F\u6A21\u5F0F\u3002</p>")}}),qe("seek").oninput=q=>gn(+q.target.value),document.addEventListener("click",q=>{let _=q.target.closest("button");!_||!_e||(_.dataset.go&&($i(),Xt(+_.dataset.go,!!_.dataset.review)),_.dataset.cam!=null&&et(+_.dataset.cam),_.dataset.answer!=null&&cn(+_.dataset.answer),_.id==="skip"&&gn(o),_.id==="contrast"&&(gn(3.5),Z=!1,et(4)),_.id==="retry"&&An(),_.id==="next"&&(le()===6?rr():Xt(fi())))}),document.addEventListener("keydown",q=>{!_e||je==="home"||qe("sheet").open||q.altKey||q.ctrlKey||(q.code==="Space"&&!["BUTTON","INPUT"].includes(q.target.tagName)&&(q.preventDefault(),Ot()),/^[1-5]$/.test(q.key)&&et(+q.key-1))}),document.addEventListener("visibilitychange",()=>{document.hidden&&A&&Rt(!1)});function di(q){Ce=d(Ce*q,.65,2.5),ft()}Ie("plus41",()=>di(1.2)),Ie("minus41",()=>di(1/1.2)),S.onwheel=q=>{je!=="home"&&(q.preventDefault(),di(Math.exp(-q.deltaY*.001)))};let Ki=new Map,La=()=>{let[q,_]=Array.from(Ki.values());return Math.hypot(q.x-_.x,q.y-_.y)||1};S.onpointerdown=q=>{je!=="home"&&(S.setPointerCapture(q.pointerId),Ki.set(q.pointerId,q))},S.onpointermove=q=>{let _=Ki.get(q.pointerId);if(!_)return;let L=Ki.size===2?La():0;if(Ki.set(q.pointerId,q),L)return di(La()/L);ge-=(q.x-_.x)*.23/Ce,Pe=d(Pe+(q.y-_.y)*.16/Ce,-42,53),ft()},S.onlostpointercapture=S.onpointercancel=S.onpointerup=q=>Ki.delete(q.pointerId),new ResizeObserver(ft).observe(qe("set"));async function fc(){try{await Promise.all([de(),_t.decode()]),Xt(0),requestAnimationFrame(()=>{qe("cover").hidden=!0})}catch(q){console.error(q),qe("cover").innerHTML='<h2>3D \u573A\u666F\u672A\u80FD\u8F7D\u5165</h2><p>\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002\u5982\u679C\u4ECD\u6253\u4E0D\u5F00\uFF0C\u8BF7\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\uFF0C\u5E76\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u3002</p><button class="action" onclick="location.reload()">\u91CD\u8BD5</button>'}}function dc(){let q=be(),_=0,L=0,W=[];for(let B=1;B<=6;B++){let H=s[B],ne=J[B];ne.last===H.ok?_++:W.push(B),ne.first!==H.ok&&ne.last===H.ok&&L++}return{first:q,latest:_,changed:L,todo:W}}function rr(){if(le()!==6)return;let{first:q,latest:_,changed:L,todo:W}=dc(),B=W[0]||s.findIndex((K,ie)=>ie&&K.ok!==J[ie].first),H=B>0?s[B]:null,ne=H?(W.length?"\u5EFA\u8BAE\u91CD\u770B":"\u5DF2\u6539\u5BF9\uFF0C\u518D\u8BB0\u4E00\u904D")+"\u300C"+H.risk+"\u300D"+H.do:"\u516D\u6B21\u5224\u65AD\u90FD\u9009\u5230\u4E86\u8F83\u7A33\u59A5\u7684\u505A\u6CD5\u3002\u6362\u5230\u53F8\u673A\u89C6\u89D2\uFF0C\u8BD5\u8BD5\u5728\u767D\u8F66\u65C1\u8FB9\u8FD8\u80FD\u4E0D\u80FD\u770B\u89C1\u884C\u4EBA\u3002";Tn('<div class="report41"><small class="lab-series">/\u3000\u751F\u6B7B 27 \u79D2</small><h2>\u5371\u9669\u8BC6\u522B\u62A5\u544A</h2><div class="numbers">'+[["\u9996\u6B21\u8BC6\u522B",q],["\u91CD\u9009\u6539\u5BF9",L],["\u76EE\u524D\u6B63\u786E",_]].map(([K,ie])=>"<div>"+K+"<strong>"+ie+(K==="\u91CD\u9009\u6539\u5BF9"?" \u5173":"<i> / 6</i>")+"</strong></div>").join("")+"</div><p>"+ne+'</p><div class="reviews">'+s.slice(1).map((K,ie)=>{let re=J[ie+1],Ae=re.last===K.ok?re.first===re.last?"\u8BC6\u522B\u6B63\u786E":"\u5DF2\u6539\u5BF9":"\u518D\u7EC3\u4E00\u6B21";return'<button data-go="'+(ie+1)+'" data-review="1"><b>'+n(ie+1)+"</b><span><strong>"+K.risk+"</strong>"+K.memo+'</span><em class="'+(re.last===K.ok?"good":"bad")+'">'+Ae+t("arrow",14)+"</em></button>"}).join("")+"</div><small>\u70B9\u51FB\u4EFB\u610F\u4E00\u9879\u53EF\u91CD\u9009\u3002"+(E?"\u672C\u6B21\u8BB0\u5F55\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002":"\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u4FDD\u5B58\uFF0C\u5237\u65B0\u540E\u8BB0\u5F55\u4F1A\u6D88\u5931\u3002")+'\u7ED3\u679C\u4EC5\u7528\u4E8E\u7EC3\u4E60\u3002</small><div class="nexts"><button class="action" id="export">'+t("save")+'\u4FDD\u5B58\u62A5\u544A\u56FE\u7247</button><button class="secondary" id="resetAll">'+t("reset")+'\u518D\u6765\u4E00\u8F6E</button></div><div id="exportAlt"></div></div>'),qe("copy").querySelector(".lab-series").prepend(_t.cloneNode()),qe("sheet").dataset.run="0",Ie("export",sf),Ie("resetAll",()=>{qe("copy").innerHTML='<h2>\u91CD\u65B0\u6311\u6218\u516D\u4E2A\u573A\u666F\uFF1F</h2><p>\u8FD9\u4F1A\u6E05\u9664\u672C\u8F6E\u7684\u9996\u6B21\u5224\u65AD\u548C\u91CD\u9009\u8BB0\u5F55\u3002\u4FDD\u5B58\u8FC7\u7684\u62A5\u544A\u56FE\u7247\u4ECD\u4F1A\u4FDD\u7559\u3002</p><div class="nexts"><button id="clear" class="action">\u6E05\u9664\u5E76\u5F00\u59CB</button><button id="cancel" class="secondary">\u56DE\u5230\u62A5\u544A</button></div>',Ie("clear",()=>{J={},ee(),$i(),Xt(1)}),Ie("cancel",rr)})}function sf(){let q=document.createElement("canvas");q.width=1200,q.height=1640;let _=q.getContext("2d"),L="#defc68",W="#f5faf9",B="#afbec1",H="#11191c",ne=(Re,Ge,it,Ve,Ze)=>{_.fillStyle=Ze,_.fillRect(Re,Ge,it,Ve)};function K(Re,Ge,it,Ve,Ze=W,yt=500,He=1060){_.font=yt+" "+Ve+'px "Microsoft YaHei UI", "PingFang SC", sans-serif',_.fillStyle=Ze,_.fillText(Re,Ge,it,He)}let{first:ie,latest:re,changed:Ae}=dc();ne(0,0,1200,1640,H),_.imageSmoothingQuality="high",_.drawImage(_t,70,52,54*_t.naturalWidth/_t.naturalHeight,54),K("/   \u751F\u6B7B 27 \u79D2",395,90,30,B,600),K("\u5371\u9669\u8BC6\u522B\u62A5\u544A",65,213,86,W,750),K("\u9996\u6B21\u8BC6\u522B   "+ie+" / 6",70,320,46,L,650),K("\u91CD\u9009\u6539\u5BF9   "+Ae+" \u5173",459,320,36,W,600),K("\u76EE\u524D\u6B63\u786E   "+re+" / 6",824,320,36,W,600);for(let Re=1;Re<=6;Re++){let Ge=383+180*(Re-1),it=s[Re],Ve=J[Re];ne(70,Ge,1060,2,"#364147"),K(n(Re),70,Ge+74,34,L,700),K(it.risk,154,Ge+74,40,W,650,745),K(Ve.last!==it.ok?"\u518D\u7EC3\u4E00\u6B21":Ve.first===Ve.last?"\u8BC6\u522B\u6B63\u786E":"\u5DF2\u6539\u5BF9",955,Ge+72,32,Ve.last!==it.ok?"#ffac76":L,600),K(it.memo,154,Ge+135,32,B,450,960)}ne(70,1463,1060,2,"#364147"),K("\u4E8B\u6545\u73B0\u573A\u5148\u4FDD\u5B89\u5168\u3002\u4E2D\u56FD\u5927\u9646\u6025\u6551 120\uFF0C\u62A5\u8B66 110\u3002",70,1539,33,W,600),K("\u865A\u6784\u573A\u666F\u7EC3\u4E60\uFF0C\u4E0D\u9884\u6D4B\u4E2A\u4EBA\u4E8B\u6545\u98CE\u9669\u3002",70,1595,26,B);let Be=q.toDataURL("image/png"),ke=document.createElement("a");ke.download="\u6C90\u5149\u5B9E\u9A8C\u5BA4_\u5371\u9669\u8BC6\u522B\u62A5\u544A.png",ke.href=Be,document.body.appendChild(ke),ke.click(),ke.remove(),qe("exportAlt").innerHTML='<details><summary>\u6CA1\u6709\u4E0B\u8F7D\uFF1F\u5C55\u5F00\u56FE\u7247\uFF0C\u957F\u6309\u6216\u53F3\u952E\u4FDD\u5B58</summary><img alt="\u6211\u7684\u5371\u9669\u8BC6\u522B\u62A5\u544A" width="100%"></details>',qe("exportAlt").querySelector("img").src=Be}Ie("recap",rr),fc()})();})();
