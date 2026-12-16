import{q as ke,v as pe,w as je,x as Ie,y as he,z as qe,F as Te,A as we,B as ae,D as Xe,E as me,G as Ne,V as R,H as _e,J as le,L as Ye,K as Je,N as Ze,Q as De,T as Fe,C as $e,X as Ke,s as Qe,c as et,Y as tt,Z as nt,$ as it,t as O,a0 as at,b as Q,f as st,a1 as Be,a2 as ot}from"./index-DrWWATMC.js";const rt=`<div class="rv-trail-layout">
  <div class="rv-trail-stage" aria-label="可旋转的三维轨迹预览"><canvas class="rv-trail-overlay" aria-hidden="true"></canvas></div>
  <aside class="rv-trail-settings">
    <fieldset><legend>视角</legend>
      <div><button class="rv-trail-sync">对齐回放视角</button> <button class="rv-trail-fit">俯视整局</button></div>
      <label>投影 <select class="rv-trail-projection"><option value="orthographic">正交</option><option value="perspective">透视</option></select></label>
      <label>景深 <input class="rv-trail-blur" type="range" min="0" max="100" value="0"><output></output></label>
      <div><select class="rv-trail-drag" aria-label="拖动方式"><option value="auto">按设备拖动</option><option value="orbit">拖动旋转</option><option value="pan">拖动平移</option></select>
        <button class="rv-trail-minus" aria-label="缩小">−</button> <button class="rv-trail-plus" aria-label="放大">＋</button></div>
    </fieldset>
    <fieldset><legend>单位路线</legend>
      <label>配色 <select class="rv-trail-colors"><option value="player">按玩家</option><option value="team">按阵营</option></select></label>
      <label>透明度 <input class="rv-trail-opacity" type="range" min="0" max="100" value="20"><output></output></label>
    </fieldset>
    <fieldset><legend>弹药</legend>
      <label><input class="rv-trail-ammo" type="checkbox" checked> 显示弹药轨迹</label>
      <label>透明度 <input class="rv-trail-light" type="range" min="0" max="100" value="5"><output></output></label>
    </fieldset>
    <fieldset><legend>目标区</legend>
      <label><input class="rv-trail-box" type="checkbox" checked> 点位框</label>
      <label><input class="rv-trail-name" type="checkbox" checked> 点位名</label>
    </fieldset>
    <p class="rv-trail-status" role="status"></p>
  </aside>
</div>
`;he.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ie},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};pe.line={uniforms:je.merge([he.common,he.fog,he.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class He extends ke{constructor(e){super({type:"LineMaterial",uniforms:je.clone(pe.line.uniforms),vertexShader:pe.line.vertexShader,fragmentShader:pe.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const Ce=new me,de=new R;class Ge extends qe{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],n=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],a=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(a),this.setAttribute("position",new Te(e,3)),this.setAttribute("uv",new Te(n,2))}applyMatrix4(e){const n=this.attributes.instanceStart,a=this.attributes.instanceEnd;return n!==void 0&&(n.applyMatrix4(e),a.applyMatrix4(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=new we(n,6,1);return this.setAttribute("instanceStart",new ae(a,3,0)),this.setAttribute("instanceEnd",new ae(a,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));const a=new we(n,6,1);return this.setAttribute("instanceColorStart",new ae(a,3,0)),this.setAttribute("instanceColorEnd",new ae(a,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Xe(e.geometry)),this}fromLineSegments(e){const n=e.geometry;return this.setPositions(n.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new me);const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;e!==void 0&&n!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ce.setFromBufferAttribute(n),this.boundingBox.union(Ce))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ne),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,n=this.attributes.instanceEnd;if(e!==void 0&&n!==void 0){const a=this.boundingSphere.center;this.boundingBox.getCenter(a);let c=0;for(let l=0,u=e.count;l<u;l++)de.fromBufferAttribute(e,l),c=Math.max(c,a.distanceToSquared(de)),de.fromBufferAttribute(n,l),c=Math.max(c,a.distanceToSquared(de));this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}const ye=new le,Le=new R,Pe=new R,E=new le,z=new le,I=new le,be=new R,xe=new Je,M=new Ye,Oe=new R,ue=new me,fe=new Ne,N=new le;let F,ee;function Re(d,e,n){return N.set(0,0,-e,1).applyMatrix4(d.projectionMatrix),N.multiplyScalar(1/N.w),N.x=ee/n.width,N.y=ee/n.height,N.applyMatrix4(d.projectionMatrixInverse),N.multiplyScalar(1/N.w),Math.abs(Math.max(N.x,N.y))}function lt(d,e){const n=d.matrixWorld,a=d.geometry,c=a.attributes.instanceStart,l=a.attributes.instanceEnd,u=Math.min(a.instanceCount,c.count);for(let s=0,f=u;s<f;s++){M.start.fromBufferAttribute(c,s),M.end.fromBufferAttribute(l,s),M.applyMatrix4(n);const v=new R,S=new R;F.distanceSqToSegment(M.start,M.end,S,v),S.distanceTo(v)<ee*.5&&e.push({point:S,pointOnLine:v,distance:F.origin.distanceTo(S),object:d,face:null,faceIndex:s,uv:null,uv1:null})}}function ct(d,e,n){const a=e.projectionMatrix,l=d.material.resolution,u=d.matrixWorld,s=d.geometry,f=s.attributes.instanceStart,v=s.attributes.instanceEnd,S=Math.min(s.instanceCount,f.count),h=-e.near;F.at(1,I),I.w=1,I.applyMatrix4(e.matrixWorldInverse),I.applyMatrix4(a),I.multiplyScalar(1/I.w),I.x*=l.x/2,I.y*=l.y/2,I.z=0,be.copy(I),xe.multiplyMatrices(e.matrixWorldInverse,u);for(let g=0,C=S;g<C;g++){if(E.fromBufferAttribute(f,g),z.fromBufferAttribute(v,g),E.w=1,z.w=1,E.applyMatrix4(xe),z.applyMatrix4(xe),E.z>h&&z.z>h)continue;if(E.z>h){const _=E.z-z.z,T=(E.z-h)/_;E.lerp(z,T)}else if(z.z>h){const _=z.z-E.z,T=(z.z-h)/_;z.lerp(E,T)}E.applyMatrix4(a),z.applyMatrix4(a),E.multiplyScalar(1/E.w),z.multiplyScalar(1/z.w),E.x*=l.x/2,E.y*=l.y/2,z.x*=l.x/2,z.y*=l.y/2,M.start.copy(E),M.start.z=0,M.end.copy(z),M.end.z=0;const W=M.closestPointToPointParameter(be,!0);M.at(W,Oe);const k=Ze.lerp(E.z,z.z,W),V=k>=-1&&k<=1,P=be.distanceTo(Oe)<ee*.5;if(V&&P){M.start.fromBufferAttribute(f,g),M.end.fromBufferAttribute(v,g),M.start.applyMatrix4(u),M.end.applyMatrix4(u);const _=new R,T=new R;F.distanceSqToSegment(M.start,M.end,T,_),n.push({point:T,pointOnLine:_,distance:F.origin.distanceTo(T),object:d,face:null,faceIndex:g,uv:null,uv1:null})}}}class dt extends _e{constructor(e=new Ge,n=new He({color:Math.random()*16777215})){super(e,n),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,n=e.attributes.instanceStart,a=e.attributes.instanceEnd,c=new Float32Array(2*n.count);for(let u=0,s=0,f=n.count;u<f;u++,s+=2)Le.fromBufferAttribute(n,u),Pe.fromBufferAttribute(a,u),c[s]=s===0?0:c[s-1],c[s+1]=c[s]+Le.distanceTo(Pe);const l=new we(c,2,1);return e.setAttribute("instanceDistanceStart",new ae(l,1,0)),e.setAttribute("instanceDistanceEnd",new ae(l,1,1)),this}raycast(e,n){const a=this.material.worldUnits,c=e.camera;if(c===null&&!a&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),a===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const l=e.params.Line2!==void 0&&e.params.Line2.threshold||0;F=e.ray;const u=this.matrixWorld,s=this.geometry,f=this.material;ee=f.linewidth+l,s.boundingSphere===null&&s.computeBoundingSphere(),fe.copy(s.boundingSphere).applyMatrix4(u);let v;if(a)v=ee*.5;else{const h=Math.max(c.near,fe.distanceToPoint(F.origin));v=Re(c,h,f.resolution)}if(fe.radius+=v,F.intersectsSphere(fe)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),ue.copy(s.boundingBox).applyMatrix4(u);let S;if(a)S=ee*.5;else{const h=Math.max(c.near,ue.distanceToPoint(F.origin));S=Re(c,h,f.resolution)}ue.expandByScalar(S),F.intersectsBox(ue)!==!1&&(a?lt(this,n):ct(this,c,n))}onBeforeRender(e){const n=this.material.uniforms;n&&n.resolution&&(e.getViewport(ye),this.material.uniforms.resolution.value.set(ye.z,ye.w))}}function ut(d,e){const n=d.renderer,a=[new De,new De],c=new ke({uniforms:{alphaTeam:{value:a[0].texture},bravoTeam:{value:a[1].texture}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 screenUv;
      void main() { screenUv = uv; gl_Position = vec4(position.xy, 0., 1.); }
    `,fragmentShader:`
      uniform sampler2D alphaTeam, bravoTeam;
      varying vec2 screenUv;
      void main() {
        vec4 a = texture2D(alphaTeam, screenUv), b = texture2D(bravoTeam, screenUv);
        float coverage = a.a + b.a;
        if (coverage == 0.) discard;
        // 目标纹理中的 RGB 已乘覆盖率。平方根保留稀疏一侧穿过密集路线的颜色。
        float wa = sqrt(a.a), wb = sqrt(b.a);
        vec3 color = (a.rgb / max(wa, 0.001) + b.rgb / max(wb, 0.001)) / (wa + wb);
        gl_FragColor = vec4(color, coverage - a.a * b.a);
        #include <colorspace_fragment>
      }
    `}),l=new _e(new Fe(2,2),c);l.frustumCulled=!1,l.renderOrder=2,d.scene.add(l);const u=new Ie,s=new $e;return{render(){const f=d.camera,v=f.layers.mask,S=n.getRenderTarget(),h=n.getClearAlpha();n.getClearColor(s),n.getDrawingBufferSize(u);try{n.setClearColor(0,0),e.colorWrite=!1,a.forEach((g,C)=>{g.setSize(u.x,u.y),f.layers.set(C+1),n.setRenderTarget(g),n.render(d.scene,f)})}finally{e.colorWrite=!0,f.layers.mask=v,n.setRenderTarget(S),n.setClearColor(s,h)}},dispose(){l.removeFromParent(),l.geometry.dispose(),c.dispose();for(const f of a)f.dispose()}}}const Se="#d8c28f";function ft(d,e,n){const{bounds:a,height:c,minimap:l}=n,u=new me,s=new R,f=[];function v(r,i,x){const b=new Ge;b.setPositions(r);const o=new He({color:i,linewidth:x===1?.8:1.45,transparent:!0,depthWrite:!1});(x===1||x===2)&&(o.linewidth*=3,o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float radius = length(vec2(vUv.x, max(abs(vUv.y) - 1.0, 0.0)));
        float core = 1.0 - smoothstep(0.22, 0.42, radius);
        float halo = 0.22 * (1.0 - smoothstep(0.28, 1.0, radius));
        alpha *= mix(halo, 1.0, core);
      `));const p=new dt(b,o);return p.renderOrder=x,d.scene.add(p),f.push(p),p}const S=a.xmax-a.xmin,h=a.zmax-a.zmin,g=new Fe(S,h,128,128).rotateX(-Math.PI/2).translate(a.xmin+S/2,0,a.zmin+h/2),C=g.attributes.position;for(let r=0;r<C.count;r++)C.setY(r,c(C.getX(r),C.getZ(r)));const U=new Ke({color:l?"#849197":"#29353c",polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),W=new _e(g,U);W.layers.enable(1),W.layers.enable(2),d.scene.add(W),u.expandByPoint(s.set(a.xmin,0,a.zmin)),u.expandByPoint(s.set(a.xmax,0,a.zmax));let k=!1;async function V(r){let i;try{i=await new nt().loadAsync(r)}catch{return!1}return k?(i.dispose(),!1):(i.colorSpace=it,U.map=i,U.needsUpdate=!0,d.invalidate(),!0)}const P=new Map;function _(r,i,x,b){const o=new Set(b?.breaks.map(Math.fround)),p=Math.min(x,e.duration),w=m=>{const D=i[m+1],G=i[m+3];return s.set(D,b&&!b.air?c(D,G)+2:i[m+2],G)};for(let m=4;m<i.length&&i[m-4]<p;m+=4){if(o.has(i[m])||b?.carried.some(([y,A])=>i[m-4]<A&&i[m]>y))continue;const D=w(m-4),G=D.x,te=D.y,ne=D.z,t=w(m);G===t.x&&te===t.y&&ne===t.z||(i[m]>p&&t.lerp({x:G,y:te,z:ne},(i[m]-p)/(i[m]-i[m-4])),r.push(G,te,ne,t.x,t.y,t.z),u.expandByPoint(t),u.expandByPoint(s.set(G,te,ne)))}}for(const r of e.units){let i=P.get(r.player);i||(i=[],P.set(r.player,i)),_(i,r.track,Math.min(r.end??1/0,r.death??1/0),r)}const T=[...P].map(([r,i])=>({player:r,object:v(i,"#adbcc6",2)})),se=new Map(e.players.map(r=>[r.id,r.team]));for(const{player:r,object:i}of T)i.layers.set(se.get(r)==="bravo"?2:1);const q=ut(d,U),J=[];for(const r of e.missiles)_(J,r.track,r.end);const j=v(J,Se,1),Z=[];for(const r of e.shots){const i=Qe(e,r,(w,m,D)=>et(w.track,m,D)?(w.air||(D.y=c(D.x,D.z)),!0):!1,c);if(!i)continue;let{x,y:b,z:o}=i.from;const p=i.apex||i.drop?20:1;for(let w=1;w<=p;w++)tt(i,w/p,s),Z.push(x,b,o,s.x,s.y,s.z),u.expandByPoint(s),{x,y:b,z:o}=s}const H=v(Z,Se,1),oe=[],$=e.zones.filter(r=>r.outline.length>=3).map(r=>{const i=new R;return r.outline.forEach(([x,b],o)=>{const[p,w]=r.outline[(o+1)%r.outline.length];oe.push(x,c(x,b)+4,b,p,c(p,w)+4,w),i.add(s.set(x,c(x,b)+6,b))}),{name:r.name,center:i.divideScalar(r.outline.length)}}),re=v(oe,"#dce3e5",3);return re.material.opacity=.8,{extent:u,units:T,missiles:j,fire:H,zones:re,labels:$,composite:q,minimapReady:l?V(l):Promise.resolve(!1),dispose(){k=!0,q.dispose();for(const r of f)r.geometry.dispose(),r.material.dispose();g.dispose(),U.map?.dispose(),U.dispose()}}}const We=new WeakMap;function ht(d,e,n,a,c){const l=d.scene,u=d.surfaceSnapshot();if(!l||!u)throw new Error(O("请先载入对局。"));n.innerHTML=rt,at(n);const s=i=>n.querySelector(".rv-trail-"+i),f=i=>s(i),v=i=>s(i),S=s("stage"),h=s("overlay"),g=s("status"),C=s("settings"),U=document.createElement("button");U.type="button",U.className="rv-trail-settings-toggle",n.append(U);const W=v("projection"),k=f("blur"),V=f("opacity");k.type="checkbox",k.nextElementSibling?.remove();const P=f("ammo"),_=f("light"),T=f("box"),se=f("name"),q=v("colors"),J=v("drag"),j=We.get(d);j&&(V.value=j.opacity,P.checked=j.ammo,_.value=j.light,T.checked=j.boxes,se.checked=j.names,q.value=j.mode,J.value=j.drag);const Z=new AbortController,H=(i,x,b)=>i.addEventListener(x,b,{signal:Z.signal});function oe(i){C.hidden=!i,Q(U,()=>O(i?"收起设置":"展开设置")),U.setAttribute("aria-expanded",String(i))}oe(!window.matchMedia("(pointer: coarse)").matches||n.clientWidth>900),Q(g,()=>O("正在生成轨迹…")),a.disabled=!0;let $=()=>{},re=()=>{};function r(){We.set(d,{opacity:V.value,ammo:P.checked,light:_.value,boxes:T.checked,names:se.checked,mode:q.value,drag:J.value}),Z.abort(),$(),n.replaceChildren()}try{let i=function(){o.setProjection(W.value),o.setPostTuning({dof:{enabled:k.checked}}),_.disabled=!P.checked;for(const t of[V,_])t.parentElement.querySelector("output").value=t.value+"%";for(const{player:t,object:y}of p.units){const A=G.get(t)?.team;y.material.color.set((q.value==="team"&&A?w.teams[A]:m.get(t)?.color)??e.players.neutral),y.material.opacity=V.valueAsNumber/100,y.visible=y.material.opacity>0}for(const[t,y]of[[p.missiles,.8],[p.fire,.45]])t.material.opacity=_.valueAsNumber/100*y,t.visible=P.checked&&t.material.opacity>0;p.zones.visible=T.checked,o.invalidate()},x=function(){const t=d.stage.viewSnapshot();o.focus.copy(t.focus),o.yaw=t.yaw,o.tilt=t.tilt,o.span=t.span,W.value=t.projection,k.checked=d.stage.getPostTuning().dof.enabled,i()},b=function(t){const y=o.width,A=o.height;if(t.save(),t.scale(t.canvas.width/y,t.canvas.height/A),t.font="600 13px system-ui",se.checked)for(const B of p.labels){const L=o.toScreen(B.center);L&&(t.textAlign="center",t.lineWidth=3,t.strokeStyle="#102027",t.fillStyle="#f2f5f4",t.strokeText(B.name,L.x,L.y),t.fillText(B.name,L.x,L.y))}t.textAlign="left";const X=q.value==="team"?1:Math.max(1,Math.min(5,Math.floor((y-86)/108))),ie=Math.min(138,(y-86)/X),Y=["alpha","bravo"].map(B=>{const L=q.value==="team"?[{name:O("单位路线"),color:w.teams[B]}]:D.filter(K=>K.team===B).map(K=>({name:K.name||String(K.id),color:m.get(K.id)?.color??e.players.neutral}));return{team:B,entries:L,count:Math.max(1,Math.ceil(L.length/X))}}),Ee=34+Y.reduce((B,L)=>B+L.count*18,0),ce=A-Ee-8,Ve=Math.min(X,Math.max(1,...Y.map(B=>B.entries.length))),ve=Math.min(y-16,Math.max(250,70+Ve*ie));t.fillStyle="rgba(10,19,25,.83)",t.fillRect(8,ce,ve,Ee),t.fillStyle="#edf3f4",t.fillText(te||O("未知地图"),18,ce+19,ve-110),P.checked&&_.valueAsNumber>0&&(t.fillStyle=Se,t.textAlign="right",t.fillText(O("弹药")+" "+_.value+"%",ve-3,ce+19),t.textAlign="left");let ge=ce+39;t.font="12px system-ui";for(const{team:B,entries:L,count:K}of Y)t.fillStyle="#c0cbd1",t.fillText(B==="alpha"?"Alpha":"Bravo",18,ge),L.forEach((ze,Me)=>{const Ae=62+Me%X*ie,Ue=ge+Math.floor(Me/X)*18;t.fillStyle=ze.color,t.fillRect(Ae,Ue-5,10,3),t.fillStyle="#e5edf0",t.fillText(ze.name,Ae+14,Ue,ie-17)}),ge+=K*18;t.restore()};const o=new st(S,e);$=()=>o.dispose(),o.attachControls({panOnDrag:t=>J.value==="pan"||J.value==="auto"&&t==="touch"});const p=ft(o,l,u);o.onFrame=p.composite.render,$=()=>{p.dispose(),o.dispose()};let w=d.trailColors(),m=w.styles??Be(e).stylesFor(l.players);re=t=>{e=t,w=d.trailColors(),m=w.styles??Be(e).stylesFor(l.players),o.setTheme(e),i()};const D=[...l.players].sort((t,y)=>t.id-y.id),G=new Map(D.map(t=>[t.id,t])),te=l.mapName||l.map,ne=ot(()=>o.invalidate());Z.signal.addEventListener("abort",ne,{once:!0}),o.afterFrame=()=>{const t=o.renderer.domElement;(h.width!==t.width||h.height!==t.height)&&(h.width=t.width,h.height=t.height);const y=h.getContext("2d");y.clearRect(0,0,h.width,h.height),b(y)},H(C,"input",i),H(s("sync"),"click",x),H(s("fit"),"click",()=>{W.value="orthographic",o.yaw=0,o.tilt=Math.PI/2,i(),o.fit({xmin:p.extent.min.x,xmax:p.extent.max.x,zmin:p.extent.min.z,zmax:p.extent.max.z}),o.maxSpan=Math.max(o.span*2,o.maxSpan)}),H(s("plus"),"click",()=>o.zoomAt(.78)),H(s("minus"),"click",()=>o.zoomAt(1/.78)),H(U,"click",()=>oe(C.hidden)),H(a,"click",()=>{const t={width:o.width,height:o.height},y=1920/Math.max(t.width,t.height),A=document.createElement("canvas");A.width=Math.max(1,Math.round(t.width*y)),A.height=Math.max(1,Math.round(t.height*y));try{o.beginCapture(t,A),o.updateCamera(),p.composite.render(),o.renderScene();const X=A.getContext("2d");X.drawImage(o.renderer.domElement,0,0,A.width,A.height),b(X),A.toBlob(ie=>{if(!ie){Q(g,()=>O("PNG 生成失败，请重试。"));return}const Y=document.createElement("a");Y.href=URL.createObjectURL(ie),Y.download=c+"-"+l.match+"-trails.png",Y.click(),setTimeout(()=>URL.revokeObjectURL(Y.href),6e4)})}catch{Q(g,()=>O("PNG 生成失败，请重试。"))}finally{o.endCapture()}}),x(),u.minimap&&Q(g,()=>O("正在载入轨迹图底图…")),p.minimapReady.then(t=>{Z.signal.aborted||(Q(g,()=>O(t?"弹药层包含记录的导弹轨迹和推算的射弹轨迹。":"底图不可用，保存的 PNG 将使用当前地形。")),a.disabled=!1)})}catch(i){$(),$=()=>{},Q(g,()=>O("无法生成轨迹图：{0}",i.message))}return{dispose:r,refreshColors:re}}export{ht as mountTrailMap};
