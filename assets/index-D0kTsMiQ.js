const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./trail-map-DzOA805K.js","./trail-map-Oa7AbLcI.css","./unit-gallery-U0OniisW.js","./unit-gallery-BEj8FGjC.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const _m="modulepreload",vm=function(i,e){return new URL(i,e).href},Gu={},Ys=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(u=>{if(u=vm(u,n),u in Gu)return;Gu[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(n)for(let f=a.length-1;f>=0;f--){const _=a[f];if(_.href===u&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":_m,h||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((f,_)=>{p.addEventListener("load",f),p.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},xm={"在浏览器里播放《Broken Arrow》的对局回放：单位轨迹、开火、击毁与目标区争夺。回放文件只在本机解析。":"Watch Broken Arrow replays in your browser. Follow units, firefights, kills and objective captures. Replay files are processed on your device.","BA-Briefing · 对局回放":"BA-Briefing · Match replay","《Broken Arrow》对局回放":"Broken Arrow replays",地图预览:"Map preview",语言:"Language",音效预览:"Sound preview",单音试听距离:"Listening distance","近 · 250 米":"Near · 250 m","中 · 1,500 米":"Medium · 1,500 m","远 · 6,000 米":"Far · 6,000 m",其他音效与片段:"More sounds and clips",展示对局:"Featured match","观看 Central Village":"Watch Central Village","5 对 5 · 39:48":"5v5 · 39:48",导入战报:"Import replay",选择回放文件:"Choose a replay file",或把文件拖进页面:"or drop it anywhere on this page","游戏下载的回放在：":"Find your downloaded replays in",文件名形如:"Look for","ru_fight_<比赛编号>.replay.zip":"ru_fight_<match ID>.replay.zip","。文件只在浏览器里解析，不会上传。":". Your browser reads the file locally. It stays on your device.",制作镜头:"Shot production","点选单位查看详情，默认同时聚焦并跟随。":"Select a unit to inspect it. By default, the camera also follows it.",实例编号:"Instance ID","触屏上单指拖动平移，双指捏合缩放、转动调整朝向。打开画面右上角的「单指旋转」后，左右拖动旋转，上下拖动调整俯仰。":"On a touchscreen, drag to pan. Pinch to zoom or twist with two fingers to rotate. Enable one-finger orbit to drag horizontally to rotate or vertically to tilt.","鼠标左键拖动旋转，中键、右键或 Shift 拖动平移，滚轮缩放。默认点选单位或在单位上向上滚轮即可跟随。向下滚轮、平移或双指操作可退出跟随。「回到总览」可重新框住目标区。":"Drag with the left mouse button to orbit. Middle-drag, right-drag or Shift-drag to pan. Scroll to zoom. Click a unit or scroll up over it to follow. Scroll down, pan or use two fingers to stop following. Reset view frames the objectives again.","空格播放暂停，← → 前后五秒。F1 隐藏或显示界面。":"Space plays or pauses. Use ← and → to skip five seconds. F1 hides or shows the interface.","支持 WebMCP。":"Supports WebMCP.","非官方工具，与 Steel Balalaika 无关。地图与单位数据取自游戏文件，权利归原作者所有。":"An unofficial tool unaffiliated with Steel Balalaika. Map and unit data come from the game and belong to their respective owners.",选择地图:"Choose a map",关闭地图预览:"Close map preview",目标区总览:"Frame objectives",完整地图:"Full map","左键旋转 · 右键平移 · 滚轮缩放":"Left-drag to orbit · Right-drag to pan · Scroll to zoom",缩小地图:"Zoom out on map",放大地图:"Zoom in on map",松开以导入回放:"Drop to import replay","把游戏的回放文件（ru_fight_<比赛编号>.replay.zip）拖进页面，或在左侧选择。\n文件只在浏览器里解析，不会上传。":`Drop a replay file (ru_fight_<match ID>.replay.zip) here or choose a file in the left panel.
The file stays on your device.`,"触屏上单指拖动平移，双指捏合缩放、转动调整朝向。打开画面左下角的「单指旋转」后，左右拖动旋转，上下拖动调整俯仰。":"On a touchscreen, drag to pan. Pinch to zoom or twist with two fingers to rotate. Enable one-finger orbit to drag horizontally to rotate or vertically to tilt.","鼠标左键拖动旋转，中键、右键或 Shift 拖动平移，滚轮缩放。点击或拖动左上小地图可快速跳转视角。默认点选单位或在单位上向上滚轮即可跟随，向下滚轮、平移或双指操作退出跟随。":"Drag with the left mouse button to orbit. Middle-drag, right-drag or Shift-drag to pan. Scroll to zoom. Click or drag the top-left minimap to jump the camera. Click a unit or scroll up over it to follow; scroll down, pan or use two fingers to stop.","鼠标左键拖动旋转，中键、右键或 Shift 拖动平移，滚轮缩放。点击或拖动右下角小地图可快速跳转视角。默认点选单位或在单位上向上滚轮即可跟随，向下滚轮、平移或双指操作退出跟随。":"Drag with the left mouse button to orbit. Middle-drag, right-drag or Shift-drag to pan. Scroll to zoom. Click or drag the bottom-right minimap to jump the camera. Click a unit or scroll up over it to follow; scroll down, pan or use two fingers to stop.",总控栏:"Console",战术简报:"Tactical Briefing",灯光:"Lights",蓝光:"Blue",红警:"Red",双色:"Dual",泛光:"Bloom",开:"ON",关:"OFF",光学与后期:"Optical & Post",强度:"Strength",半径:"Radius",阈值:"Threshold",虚化强度:"Blur",合焦范围:"Focus",焦距偏移:"Offset","两侧灯效 LAMPS":"Edge Lamps",两侧灯效:"Edge lamps",战术链路概览:"Tactical link overview",画面选项:"Display options",镜头与视口:"Camera & viewport",视口操作:"Viewport",全屏显示:"Full screen",战场图层:"Tactical layers",取消选中:"Deselect unit",对局与导入:"Match & import",收起全部:"Fold all",拉丝强度:"Flare",重置光学参数:"Reset optics",游戏回放路径说明:"Replay folder path",切换两侧灯光模式:"Cycle edge lighting mode",小地图总览:"Tactical minimap","小地图总览，点击或拖动跳转视角":"Tactical minimap. Click or drag to move the camera",战术简报总控栏:"Tactical briefing console",功能栏:"Command bar",核心功能:"Core controls",视角与光学控制:"View & optical controls","单位模型加载失败，请重试。":"Could not load the unit models. Please try again.","正在打开地图预览…":"Opening map preview…","地图预览初始化失败，请关闭后重试。":"Could not open the map preview. Close it and try again.","Central Village 展示对局":"Central Village showcase","正在载入 {0}…":"Loading {0}…","载入展示对局失败：{0}":"Could not load the featured match: {0}","已载入 {0}":"Loaded {0}","{0}：{1}":"{0}: {1}",比赛编号:"Match ID",胜方:"Winner",客户端:"Client",全部正常:"All operational","正在读取地图列表…":"Loading map list…",地图列表为空:"The map list is empty","地图加载失败（{0}）":"Could not load map ({0})",编辑:"Edit",编辑回放配色:"Edit replay colors",回放配色:"Replay colors",关闭配色:"Close color editor",恢复默认配色:"Reset colors",地图尺度:"Map scale","按回放的默认俯角和屏幕尺寸绘制，自上而下为本机、队友、对手。":"Models at the replay’s default tilt and screen scale. Rows show your units, allies and opponents.","玩家色的半透明全息体，亮色部件是远看时的识别特征。兵种之外按单位表的 Type 与 Role 分出变体。":"Models use player colors. Bright details help identify units at a distance. Variants follow the unit type and role in the game data.","白色弹体，弹头或尾焰发亮，颜色区分弹种。枪弹只画一段曳光，没有模型。":"Projectile types have different nose or exhaust colors. Small-arms rounds appear as tracers.","拖动转动，双击复位":"Drag to rotate. Double-click to reset.","{0} 种单位模型、{1} 种射弹。拖动卡片里的模型可以转动，双击复位。":"{0} unit models and {1} projectile types. Drag a model to rotate it or double-click to reset.","{0} 个三角面 · 地图上约 {1} px · 近看 {2} m":"{0} triangles · ~{1} px on the map · {2} m close up","弹药表 {0} 种":"Ammunition entries ({0})","单位表 {0} 种":"Unit entries ({0})","04:11 航弹落地":"04:11 Bomb impact","32:47 核爆":"32:47 Nuclear blast","04:56 履带行进":"04:56 Tank tracks","05:00 旋翼掠过":"05:00 Helicopter flyby","14:28 地面交火":"14:28 Ground engagement","00:16 导弹交战":"00:16 Missile engagement","08:24 火炮与落点":"08:24 Artillery impacts",航弹爆炸:"Bomb blast",核爆:"Nuclear blast",机炮:"Autocannon",主炮:"Main gun","迫击炮 / 榴弹":"Mortar / grenade",导弹发射:"Missile launch",炮弹落地:"Shell impact",空爆:"Airburst",单位击毁:"Unit destroyed","音效载入失败，可再次点击试听。":"Could not load the sound. Select it again to retry.",回放里的单位不在对局模型中:"A unit in the replay is missing from the match model",回放里的单位缺少型号:"A unit in the replay has no model ID","回放里的单位 {0} 与对局模型不符":"Unit {0} does not match the match model",回放里没有可以对齐时钟的出生记录或录像日期:"No spawn record or recording date is available to synchronize the replay clock",回放缺少开战时间和开战阶段记录:"The replay has no battle start time or battle phase record","回放文件超过 256 MiB":"The replay exceeds 256 MiB","这不是回放文件：压缩包里没有 manifest.json":"The archive is missing manifest.json. Choose a replay ZIP.",回放内容大小异常:"The replay contents exceed the expected size","暂不支持回放格式 {0}":"Replay format {0} is not supported",回放缺少清单指定的文件:"The replay is missing a file listed in its manifest","回放内容无法解析：{0}":"Could not parse the replay: {0}","无法打开回放 ZIP，文件可能不完整":"Could not open the replay ZIP. The file may be incomplete.","回放记录缺少字段 {0}":"Replay record is missing field {0}",回放记录不完整:"Incomplete replay record",回放里的变长整数过长:"A variable-length integer in the replay is too long",回放里有无效的字段编号:"The replay contains an invalid field number","回放里有不支持的字段类型 {0}":"The replay contains an unsupported field type ({0})",回放数据包长度不符:"Replay packet length mismatch",回放里有未知的位置更新:"The replay contains an unknown position update",无法读取回放:"Could not read the replay",解析回放的后台线程出错:"The replay import worker failed","回放已更换。":"The replay has changed.","请提供 draft 或 recipe 其中一项。":"Provide exactly one of draft or recipe.","镜头单来自另一份回放。":"The shot recipe belongs to a different replay.","未知主题。":"Unknown theme.","未知镜头。":"Unknown shot.","时间超出当前对局。":"Time is outside this match.","查询结束时间早于开始时间。":"The query end time precedes its start time.","镜头单 JSON":"Shot recipe JSON","镜头预览 · 第 {0} 帧":"Shot preview · Frame {0}","导出 {0} / {1} 帧":"Exported {0} of {1} frames","下载 MP4":"Download MP4","剪辑提示点 JSON":"Editing cues JSON","操作已取消。":"Operation cancelled.","请重新读取当前会话。":"Read the current session again.","制作画布正在使用。":"The production canvas is busy.","帧号超出镜头范围。":"Frame number is outside this shot.","请求号已用于另一镜头。":"This request ID is already in use for another shot.","已完成 · {0} 帧":"Complete · Frames: {0}",已取消:"Cancelled","未知导出任务。":"Unknown export job.","片段必须在回放内，且结束时间晚于开始时间。":"The clip must fall within the replay and end after its start time.","请选择偶数宽高、最长边不超过 3840、短边不超过 2160，以及 30 或 60 fps。":"Choose even dimensions up to 3840 on the long edge and 2160 on the short edge, at 30 or 60 fps.","输出帧数超出范围。":"Output frame count is out of range.","未知单位 #{0}":"Unknown unit #{0}","#{0} 在此刻没有位置。可检查 {1}–{2} 秒。":"Unit #{0} has no position at this time. Check {1}–{2} seconds.",单位具体数值:"Unit detailed specifications",战术数值档案:"Tactical Dossier",信息分页:"Dossier pages",火力总览:"Overview",详细信息:"Details",改装配置:"Customizations",查询单位具体信息:"Unit Specifications",收起具体信息:"Hide Specifications","正在读取改装…":"Loading loadout…",暂无军械数据:"No arsenal data",标准原厂配置:"Standard configuration",生命:"Health",护甲:"Armor","前甲 KE/HEAT":"Front KE/HEAT",编制:"Squad",载员:"Seats",造价:"Cost",隐蔽:"Stealth",侦察视野:"Optics",速度:"Speed",重量:"Weight",方向装甲:"Armor",两栖:"Amphibious",可空投:"Air-droppable","该单位未装备进攻性武器。":"This unit carries no offensive weapons.",武器与射程:"Weapons & Range",穿深:"Pen",伤害:"Dmg",目标:"Targets",点击查看该武器详细参数:"Click to inspect detailed weapon specs",瞄准时间:"Aim time",装填时间:"Reload time","弹匣 / 连发":"Mag / Burst",行进间射击:"Fire on move",支持:"Yes",需静止:"Stationary",雷达测距增益:"Radar boost",弹道类型:"Trajectory",对地射程:"Ground range",低空射程:"Low alt. range",高空射程:"High alt. range",单发伤害:"Damage",杀伤半径:"Blast radius",穿甲深度:"Penetration",弹着散布:"Dispersion",弹药速度:"Velocity",补给消耗:"Supply cost","可被 APS 拦截":"Intercepted by APS",激光制导:"Laser-guided",攻顶弹道:"Top-attack",制导特性:"Guidance"},bm={预览:"Previews",单位模型:"Unit models",主题:"Theme",回放:"Replay",对局:"Match",预览轨迹图:"Open trail map",选项:"Options",选中单位:"Selected unit",兵种:"Unit class",状态:"Status",血量:"Health",压制:"Suppression",部件:"Components",操作:"Controls",关闭:"Close",重试:"Retry",单指旋转:"One-finger orbit",地图:"Map",时长:"Duration",单位:"Units",解析:"Parse time",未知:"Unknown",不受压制:"Immune to suppression",简报台:"Briefing",热成像:"Thermal",中立:"Neutral",射弹:"Projectiles",目标区:"Objectives",返回回放:"Back to replay",对局回放画面:"Match replay view",视角操作:"Camera controls","切换单指拖动方式，旋转时上下拖动可调整俯仰":"Switch one-finger drag mode. In orbit mode, drag vertically to tilt.",回到总览:"Reset view",停止跟随:"Stop following",跟随中:"Following",播放:"Play",暂停:"Pause",播放倍速:"Playback speed",比赛时间:"Match time",导出视频:"Export video","当前窗口无法退出全屏。":"Could not exit full screen in this window.","正在载入对局…":"Loading match…","对局 #{0}":"Match #{0}",未知地图:"Unknown map","{0} 名玩家 · {1} 个单位 · {2}":"Players: {0} · Units: {1} · {2}","地图资源载入失败（{0}），改用平地显示。":"Map assets could not be loaded ({0}). Showing flat terrain.",这张地图:"this map","没有 {0} 的地图资源，改用平地显示。":"No assets are available for {0}. Showing flat terrain.",脚下光斑:"Unit halos",显示补给:"Show supplies",近期轨迹:"Recent trails",射弹与开火:"Projectiles and gunfire",聚焦并跟随选中单位:"Follow selected units",击毁报幕:"Kill feed",报幕大小:"Kill feed size",报幕不透明度:"Kill feed opacity",正交:"Orthographic",透视:"Perspective",投影方式:"Projection",景深:"Depth of field",游戏单位标签:"In-game unit labels",自动隐藏重叠标签:"Hide overlapping labels",标签不透明度:"Label opacity","导出轨迹图 PNG":"Save trail map PNG","轨迹图载入失败，请重新打开预览。":"Could not load the trail map. Reopen the preview to try again.","玩家 #{0}":"Player #{0}","导弹 / 航弹 / 间瞄 / 火箭 / 炮弹":"Missiles / Bombs / Indirect / Rockets / Shells","目标区 中立 / Alpha / Bravo":"Objectives: Neutral / Alpha / Bravo","目标区 中立 / 我方 / 对方":"Objectives: Neutral / Friendly / Enemy","{0} 目标区易手":"{0} Objective captured",退出全屏:"Exit full screen",进入全屏:"Enter full screen","当前窗口无法切换全屏。":"Full screen is unavailable in this window.",音量:"Volume",回放音量:"Replay volume","回放音量 {0}%":"Replay volume {0}%",未知单位:"Unknown unit","{0} {1}（{2} Pts）击毁 {3}（{4} Pts）":"{0} {1} ({2} pts) destroyed {3} ({4} pts)","单位 #{0}":"Unit #{0}",击毁者未知:"Unknown attacker","{0}–{1} · {2} 次摧毁":"{0}–{1} · Kills: {2}","，跳至首个事件":", jump to the first event",击毁:"destroyed",瞄准:"Targeting",装填:"Loading",光学:"Optics",机动:"Mobility",正常:"Operational",受损:"Damaged",严重受损:"Heavily damaged",镇定:"Calm",受压制:"Suppressed",恐慌:"Panicked",血量未知:"Health unknown",雷达开启:"Radar on",雷达关闭:"Radar off",雷达未知:"Radar status unknown","补给 {0} kg":"Supply {0} kg","乘坐 {0}":"Aboard {0}",载具:"transport","已被击毁（{0}）":"Destroyed at {0}","{0} 部署":"Deploys at {0}",已离场:"Left the field",驻守建筑:"Garrisoned",在林地里:"In forest",在场:"Deployed",本机:"You",队友:"Ally",对手:"Opponent",视角:"View",配色:"Colors",旋转:"Rotate",斜视:"Oblique",侧视:"Side",俯视:"Top",视距:"Viewing distance",默认视距:"Default zoom",全图:"Full map",可旋转的三维轨迹预览:"Interactive 3D trail map",对齐回放视角:"Match replay view",俯视整局:"Top-down overview",投影:"Projection",拖动方式:"Drag mode",按设备拖动:"Device default",拖动旋转:"Drag to orbit",拖动平移:"Drag to pan",缩小:"Zoom out",放大:"Zoom in",单位路线:"Unit trails",按玩家:"By player",按阵营:"By team",透明度:"Opacity",弹药:"Ammunition",显示弹药轨迹:"Show ammunition trails",点位框:"Objective outlines",点位名:"Objective names","请先载入对局。":"Load a match first.",收起设置:"Hide settings",展开设置:"Show settings","正在生成轨迹…":"Generating trails…","PNG 生成失败，请重试。":"Could not create the PNG. Please try again.","正在载入轨迹图底图…":"Loading the trail map background…","弹药层包含记录的导弹轨迹和推算的射弹轨迹。":"Ammunition trails include recorded missile paths and estimated projectile paths.","底图不可用，保存的 PNG 将使用当前地形。":"Map background unavailable. The PNG will use the terrain shown here.","无法生成轨迹图：{0}":"Could not generate the trail map: {0}","自动（当前画面）":"Auto (current view)","4K（2160p）":"4K (2160p)",导出回放视频:"Export replay video","使用当前镜头、投影与图层。时间可填分:秒或秒数。":"Uses the current camera, projection and layers. Enter times as minutes:seconds or seconds.",开始时间:"Start time",结束时间:"End time",导出倍速:"Export speed",帧率:"Frame rate",分辨率:"Resolution",视频预览:"Video preview",视频预览画面:"Video preview canvas",播放预览:"Play preview",暂停预览:"Pause preview",预览进度:"Preview position",视频导出进度:"Video export progress",生成视频:"Generate video","保存 MP4":"Save MP4","成片 {0} · {1} × {2} · {3} fps · MP4":"Output {0} · {1} × {2} · {3} fps · MP4","请在 0:00 至 {0} 之间选择时间，结束须晚于开始。":"Choose times between 0:00 and {0}. End time must be later than start time.",取消导出:"Cancel export","正在准备视频编码…":"Preparing video encoder…","正在导出 {0}%":"Exporting {0}%","视频已就绪 · {0} × {1} · {2}":"Video ready · {0} × {1} · {2}","导出失败：{0}":"Export failed: {0}","无法创建视频画布。":"Could not create the video canvas.","当前设备无法编码 {0} × {1} 的视频。请尝试较低分辨率或更新浏览器 / WebView2。":"This device cannot encode {0} × {1} video. Try a lower resolution or update your browser or WebView2.",履带:"Tracks",旋翼:"Rotors",步枪:"Rifle",机枪:"Machine gun",火炮:"Artillery",命中:"Hit",点选:"Select",占领:"Capture",建筑地面修正与地图网格不匹配:"Building ground corrections do not match the map grid",无效的建筑地面修正单元:"Invalid building ground correction cell",道路几何数据不完整:"Road geometry data is incomplete","不支持的回放场景格式 {0}":"Unsupported replay scene format {0}","建筑模型缺少实例数据：{0}":"Building model lacks instance data: {0}","地图 GLB 应有一块地形网格，实际 {0} 块":"Expected one terrain mesh in the map GLB, found {0}","地图 GLB 的地形没有底图":"The map GLB terrain has no base texture","高度网格大小与 map.json 不符":"Height grid dimensions do not match map.json",侦察:"Recon vehicle","低矮轻车上立一根桅杆，顶端是一对亮色镜筒":"A low vehicle with twin optics on a raised mast.",楔形车体:"Wedge-shaped hull",桅杆:"Mast",双目镜筒:"Twin optics",步兵:"Infantry","三枚菱形人偶呈三角队形，没有车体":"Three diamond figures form a triangle.",领队人偶:"Squad leader",左翼人偶:"Left rifleman",右翼人偶:"Right rifleman",坦克:"Tank","低宽车体，长炮管水平伸出车首":"A long, level gun extends over a low, wide hull.",车体:"Hull",六角炮塔:"Hexagonal turret",长炮管:"Long barrel",步战:"IFV","高车体配小炮塔和短炮，炮塔侧挂亮色导弹箱":"A tall hull carries a small turret, short gun and bright side-mounted missile pod.",高车体:"Tall hull",小炮塔:"Small turret",短炮:"Short gun",导弹箱:"Missile pod",运输:"Transport","前置驾驶室加一节篷布货厢，没有武器":"An unarmed truck with a forward cab and covered cargo bed.",底盘:"Chassis",驾驶室:"Cab",篷布货厢:"Covered cargo bed",补给:"Supply","前置驾驶室，后面堆着三只亮色货箱":"Three bright crates sit behind the cab.","下层货箱 ×2":"Lower crates ×2",上层货箱:"Upper crate",远程防空:"Long-range air defense","两枚亮色导弹陡峭地斜指天空，车尾立雷达板":"Twin missiles point skyward ahead of a rear radar panel.",转台:"Turntable",双联导弹:"Twin missiles",雷达板:"Radar panel","后置大方炮塔，长炮管低角度扬起越过车首":"A long gun rises slightly over the nose from a large rear turret.",后置炮塔:"Rear turret",扬起的炮管:"Elevated barrel",直升机:"Helicopter","亮色交叉桨叶压在尖头机身上，后拖细尾梁":"Bright crossed blades sit above a pointed fuselage with a thin tail boom.",机身:"Fuselage",尾梁与尾翼:"Tail boom and fin",交叉旋翼:"Crossed rotor blades",固定翼:"Fixed-wing aircraft","后掠三角翼与尖机身组成箭头，带一片垂尾":"Swept delta wings and a pointed nose form an arrowhead with a single tail fin.",三角翼:"Delta wings",垂尾:"Tail fin",反坦克车:"ATGM carrier","低矮轻车顶上一根短支柱，架着一对朝前的亮色长发射筒":"Twin forward-facing launch tubes sit on a short mount above a light hull.",轻车体:"Light hull",支柱:"Mount",双联发射筒:"Twin launch tubes",火箭炮:"Rocket artillery","驾驶室后方斜举一只窄长的发射箱，前端压过驾驶室，箱口一面发亮":"A long launcher tilts over the cab with its bright opening facing forward.",发射箱:"Launcher pod",亮色箱口:"Bright launcher opening",迫击炮:"Mortar","方箱车体中部竖起一根粗短的亮色炮管，仰角约 60°":"A short, thick barrel rises at about 60° from the center of a boxy hull.",炮座:"Gun mount",粗短炮管:"Short, thick barrel",近程防空:"Short-range air defense","炮塔两侧向外伸出一对上扬的亮色发射箱，塔后立雷达板":"Elevated launcher pods flank the turret, with a radar panel behind them.",炮塔与横轴:"Turret and crossbar","发射箱 ×2":"Launcher pods ×2",武装直升机:"Attack helicopter","窄长机身伸出一对短翼，翼下挂两只亮色武器吊舱":"Stub wings on a slender fuselage carry two bright weapon pods.",窄机身:"Narrow fuselage",短翼:"Stub wings","武器吊舱 ×2":"Weapon pods ×2",轰炸机:"Bomber","长机身配大展弦比后掠翼，翼下四个亮色发动机短舱":"Long swept wings carry four bright engine nacelles alongside a slender fuselage.",后掠翼:"Swept wings","发动机短舱 ×4":"Engine nacelles ×4","侦察（徒步）":"Recon infantry","两枚人偶，领队举着一对亮色镜筒":"A two-person team with the lead scout holding bright binoculars.",领队人偶与镜筒:"Lead scout with binoculars",僚员人偶:"Second scout","侦察（坦克）":"Recon tank","坦克的车体与长炮管，炮塔上加一根顶着亮色镜筒的桅杆":"A tank hull and long gun with a turret-mounted observation mast.","侦察（步战）":"Recon IFV","步战的高车体、小炮塔和短炮，导弹箱换成顶着亮色镜筒的桅杆":"A tall IFV hull with a small turret, short gun and mast-mounted optics.",无人机:"Fixed-wing drone","细长机身配一副平直的长翼和 V 形尾翼，机头下挂亮色光电球":"Long straight wings and a V-tail frame a thin fuselage with a sensor ball below the nose.",平直长翼:"Long straight wings","V 形尾翼":"V-tail",光电球:"Sensor ball",旋翼无人机:"Rotor drone","小机身伸出 X 形四臂，臂端是四块亮色旋翼":"Four bright rotors sit at the tips of X-shaped arms around a small fuselage.","X 形机臂":"X-shaped arms","旋翼 ×4":"Rotors ×4",其他:"Other","六角底座上悬一枚菱形，表示无法归类的单位":"A diamond floats above a hexagonal base for unclassified units.",六角底座:"Hexagonal base",菱形标记:"Diamond marker",导弹:"Missile","细长白色弹体，四片尾翼，弹头发亮":"A slender white body with four tail fins and a bright nose.",弹体:"Body",发亮的弹头:"Bright nose",十字尾翼:"Cruciform fins",航弹:"Bomb","粗短的水滴形弹体，红色弹头朝下坠落":"A short teardrop body falls with its red nose pointing down.",尾锥与尾翼:"Tail cone and fins",间瞄炮弹:"Indirect-fire shell","短粗的炮弹，橙色引信头，沿高抛弧线飞行":"A short, thick shell with an orange fuze follows a high arc.",发亮的引信头:"Bright fuze",火箭弹:"Rocket","细弹体拖一截橙色尾焰，直线飞行":"A slim rocket flies straight with a short orange exhaust trail.",弹头:"Nose",尾焰:"Exhaust",炮弹:"Shell","整根发亮的白色方柱，像曳光弹一样直飞":"A bright white streak flies straight like a tracer.",曳光弹体:"Tracer body"},mf={...bm,...xm},Oo="ba-briefing.locale";function Fo(i){switch(i?.toLowerCase().split("-")[0]){case"zh":return"zh-CN";case"en":return"en"}}function Hu(i,e,t){return Fo(i)??Fo(e)??t.map(Fo).find(Boolean)??"en"}let no="zh-CN";const Hl=new Set,ui=()=>no;function Bo(i){no!==i&&(no=i,Hl.forEach(e=>e()))}function Ni(i){return Hl.add(i),()=>{Hl.delete(i)}}function Vl(i){return Object.hasOwn(mf,i)}function le(i,...e){const t=no==="en"?mf[i]:i;return e.length?t.replace(/\{(\d+)\}/g,(n,s)=>String(e[Number(s)])):t}class $n extends Error{constructor(e,t=[]){super(),this.source=e,this.args=t}source;args;get message(){return le(this.source,...this.args)}}const Vn=i=>Vl(i)?le(i):i,Yc=new WeakMap;function Pt(i,e){const t=document.createTextNode(e());i.replaceChildren(t),Yc.set(t,()=>{t.data=e()})}const Wl=new WeakMap;function Rs(i,e,t){let n=Wl.get(i);n||(n=new Map,Wl.set(i,n)),n.set(e,t),i.setAttribute(e,t())}function gf(i,e){const t=document.createTreeWalker(i,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);for(e(i);t.nextNode();)e(t.currentNode)}function Ar(i){gf(i,e=>{if(e instanceof Text){const t=e.data,n=t.trim();if(!Vl(n))return;const s=()=>{e.data=t.replace(n,()=>le(n))};Yc.set(e,s),s()}else if(e instanceof Element)for(const t of["aria-label","title","alt","content"]){const n=e.getAttribute(t);n&&Vl(n)&&Rs(e,t,()=>le(n))}})}function ym(i){const e=new URL(location.href);let t=null;try{t=localStorage.getItem(Oo)}catch{}Bo(Hu(e.searchParams.get("lang"),t,navigator.languages));const n=()=>{document.documentElement.lang=i.value=ui()};n(),Ar(document.documentElement),Ni(()=>{n(),gf(document,s=>{s instanceof Text?Yc.get(s)?.():s instanceof Element&&Wl.get(s)?.forEach((r,a)=>s.setAttribute(a,r()))})}),window.addEventListener("storage",s=>{if(s.storageArea!==localStorage||s.key!==null&&s.key!==Oo)return;const r=new URL(location.href).searchParams.get("lang");Bo(Hu(r,s.newValue,navigator.languages))}),i.onchange=()=>{const s=i.value;try{localStorage.setItem(Oo,s)}catch{}const r=new URL(location.href);r.searchParams.has("lang")&&(r.searchParams.set("lang",s),history.replaceState(history.state,"",r)),Bo(s)}}const Vu=new Map,_f=new Map;function vf(i){return _f.get(i)}function xf(i,e="./"){const t=Vu.get(i);if(t)return t;const n=e.endsWith("/")?e:`${e}/`,s=fetch(`${n}arsenal/units/${i}.json`).then(r=>r.ok?r.json():null).catch(()=>null).then(r=>(_f.set(i,r),r));return Vu.set(i,s),s}const Zc=2,Mm=50;function Ci(i){return i!=null&&i>0?Math.round(i*Zc):null}function ko(i){return i!=null&&i>0?Math.round(i*Zc*10)/10:null}function Sm(i){return i!=null&&i>0?Math.round(1/i*100)/100:null}function Wu(i,e){return e==="zh-CN"?i.zh||i.en||i.name:i.en||i.zh||i.name}function wm(i){const e=i.TargetType||0;return{infantry:(e&2)!==0,vehicle:(e&36)!==0,helicopter:(e&24)!==0||i.LowAltRange>0,aircraft:(e&1920)!==0||i.HighAltRange>0}}function Tm(i,e){const t=e==="zh-CN",n=[];if(i.IsAPS&&n.push({kind:"aps",label:t?`主动防御 ×${i.APSQuantity}`:`APS ×${i.APSQuantity}`,detail:t?`冷却 ${i.APSCooldown}s`:`CD ${i.APSCooldown}s`}),i.IsRadar&&n.push({kind:"radar",label:t?"防空雷达":"Radar",detail:`${i.RadarLowAltWeaponRangeModifier}× / ${i.RadarHighAltWeaponRangeModifier}×`}),i.IsSmoke&&i.SmokeAmmunitionQuantity>0&&n.push({kind:"smoke",label:t?`烟幕 ×${i.SmokeAmmunitionQuantity}`:`Smoke ×${i.SmokeAmmunitionQuantity}`,detail:t?`冷却 ${i.SmokeCooldown}s`:`CD ${i.SmokeCooldown}s`}),i.IsInfantrySprint&&n.push({kind:"sprint",label:t?"疾跑":"Sprint",detail:`${i.SprintDuration}s / ${i.SprintCooldown}s`}),i.IsLaserDesignator){const s=Ci(i.LaserMaxRange);n.push({kind:"laser",label:t?"激光指示":"Laser",detail:s?`${s}m`:""})}return i.ECMAccuracyMultiplier>0&&n.push({kind:"ecm",label:`ECM ${Math.round(i.ECMAccuracyMultiplier*100)}%`,detail:""}),i.IsDecoy&&i.DecoyQuantity>0&&n.push({kind:"decoy",label:t?`热诱弹 ×${i.DecoyQuantity}`:`Flares ×${i.DecoyQuantity}`,detail:""}),n}function bf(i,e=[],t="zh-CN"){const{unit:n,graph:s}=i,r=new Set(e),a=s.slots.filter(V=>V.unit_id===n.id).slice().sort((V,ce)=>V.order-ce.order||V.id-ce.id),o=new Map;for(const V of s.options){const ce=o.get(V.slot_id)??[];ce.push(V),o.set(V.slot_id,ce)}for(const V of o.values())V.sort((ce,he)=>ce.order-he.order||ce.id-he.id);const l=[],c=[];for(const V of a){const ce=o.get(V.id)??[];if(!ce.length)continue;const he=ce.find(Le=>r.has(Le.id))??ce.find(Le=>Le.id===V.default_option_id)??ce.find(Le=>Le.is_default)??ce[0];l.push(he),c.push({slotId:V.id,slotName:Wu(V,t),optionId:he.id,optionName:Wu(he,t),cost:he.cost||0,isDefault:he.id===V.default_option_id||he.cost===0&&he.order===0})}let u=n.id,h=null,d=null,p=null,f=null,_=null,m=!1;const g=new Map;let b=!1;const y=new Map;for(const V of l){const ce=V.overrides;if(ce){typeof ce.ReplaceUnitId=="number"&&ce.ReplaceUnitId>0&&(u=ce.ReplaceUnitId),typeof ce.ArmorId=="number"&&ce.ArmorId>0&&(h=ce.ArmorId),typeof ce.MobilityId=="number"&&ce.MobilityId>0&&(d=ce.MobilityId),typeof ce.MainSensorId=="number"&&ce.MainSensorId>0&&(p=ce.MainSensorId),typeof ce.ExtraSensorId=="number"&&ce.ExtraSensorId>0&&(f=ce.ExtraSensorId),typeof ce.StealthOverride=="number"&&ce.StealthOverride>0&&(_=ce.StealthOverride);for(const[he,Le]of Object.entries(ce)){const I=/^Ability(\d+)Id$/.exec(he);if(I){m=!0;const R=Number(I[1]);typeof Le=="number"&&Le>0?g.set(R,Le):g.delete(R);continue}const w=/^Turret(\d+)Id$/.exec(he);if(w){b=!0;const R=Number(w[1]);y.set(R,typeof Le=="number"?Le:0)}}}}const x=s.replacementUnits.find(V=>V.id===u)??n,S=new Map(s.armors.map(V=>[V.Id,V])),T=s.unitArmors.filter(V=>V.UnitId===u),v=(h!=null?S.get(h):void 0)??T.map(V=>S.get(V.ArmorId)).find(V=>V?.IsDefault)??T.map(V=>S.get(V.ArmorId)).find(Boolean)??s.armors[0];let M=null;if(v){const V=v.KinArmorFront+v.KinArmorSides+v.KinArmorRear+v.KinArmorTop+v.HeatArmorFront+v.HeatArmorSides+v.HeatArmorRear+v.HeatArmorTop;x.typeId===2||V===0&&v.ArmorValue>0?M={kind:"infantry",scalar:v.ArmorValue}:V>0?M={kind:"directional",kin:[v.KinArmorFront,v.KinArmorSides,v.KinArmorRear,v.KinArmorTop],heat:[v.HeatArmorFront,v.HeatArmorSides,v.HeatArmorRear,v.HeatArmorTop]}:v.ArmorValue>0&&(M={kind:"infantry",scalar:v.ArmorValue})}const N=new Map(s.mobility.map(V=>[V.Id,V])),L=s.unitPropulsions.filter(V=>V.UnitId===u),C=(d!=null?N.get(d):void 0)??L.map(V=>N.get(V.MobilityId)).find(Boolean)??s.mobility[0],U=new Map(s.sensors.map(V=>[V.Id,V])),P=[];if(p!=null||f!=null){if(p!=null){const V=U.get(p);V&&P.push(V)}if(f!=null){const V=U.get(f);V&&P.push(V)}}else{const V=s.sensorUnits.filter(ce=>ce.UnitId===u);for(const ce of V){const he=U.get(ce.SensorId);he&&P.push(he)}!P.length&&s.sensors.length&&P.push(s.sensors.find(ce=>ce.IsDefault)??s.sensors[0])}const A=P.reduce((V,ce)=>Math.max(V,ce.OpticsGround||0),0),F=P.reduce((V,ce)=>Math.max(V,ce.OpticsLowAltitude||0),0),k=P.reduce((V,ce)=>Math.max(V,ce.OpticsHighAltitude||0),0),H=new Map(s.abilities.map(V=>[V.Id,V])),te=[];if(m)for(const[,V]of[...g.entries()].sort((ce,he)=>ce[0]-he[0]))V>0&&!te.includes(V)&&te.push(V);else for(const V of s.unitAbilities)V.UnitId===u&&!te.includes(V.AbilityId)&&te.push(V.AbilityId);const q=te.map(V=>H.get(V)).filter(V=>V!==void 0),X=q.find(V=>V.IsRadar),O=X&&X.RadarLowAltWeaponRangeModifier||1,Y=X&&X.RadarHighAltWeaponRangeModifier||1,_e=X&&X.RadarLowAltOpticsModifier||1,z=X&&X.RadarHighAltOpticsModifier||1,oe=[];for(const V of q)oe.push(...Tm(V,t));const ge=new Map(s.turrets.map(V=>[V.Id,V])),Te=new Map;for(const V of s.turrets)if(V.ParentTurretId!=null&&V.ParentTurretId>0){const ce=Te.get(V.ParentTurretId)??[];ce.push(V),Te.set(V.ParentTurretId,ce)}const de=new Map,we=s.turretUnits.filter(V=>V.UnitId===u).slice().sort((V,ce)=>V.Order-ce.Order||V.Id-ce.Id);for(const V of we){const ce=ge.get(V.TurretId);if(!ce||ce.ParentTurretId!=null||!ce.IsDefault)continue;let he=V.Order;for(;de.has(he);)he++;de.set(he,ce.Id)}if(!b&&de.size===0)for(const V of we){const ce=ge.get(V.TurretId);if(!ce||ce.ParentTurretId!=null)continue;let he=V.Order;for(;de.has(he);)he++;de.set(he,ce.Id)}for(const[V,ce]of y)ce>0?de.set(V,ce):de.delete(V);const rt=[],Be=(V,ce=0)=>{if(ce>4)return;rt.push(V);const he=Te.get(V);if(he)for(const Le of he)Be(Le.Id,ce+1)};for(const[,V]of[...de.entries()].sort((ce,he)=>ce[0]-he[0]))V>0&&Be(V);const ze=new Map,Oe=[],G=(V,ce=1)=>{ze.has(V)||Oe.push(V),ze.set(V,(ze.get(V)??0)+ce)};for(const V of rt){const ce=s.turretWeapons.filter(he=>he.TurretId===V).slice().sort((he,Le)=>he.Order-Le.Order||he.Id-Le.Id);for(const he of ce)G(he.WeaponId,1)}const $=s.squadMembers.filter(V=>V.UnitId===u);if($.length>0){const V=new Map;for(const he of $)he.PrimaryWeaponId&&he.PrimaryWeaponId>0&&V.set(he.PrimaryWeaponId,(V.get(he.PrimaryWeaponId)??0)+1),he.SpecialWeaponId&&he.SpecialWeaponId>0&&V.set(he.SpecialWeaponId,(V.get(he.SpecialWeaponId)??0)+1);const ce=s.squadWeapons.filter(he=>he.UnitId===u).slice().sort((he,Le)=>he.Order-Le.Order||he.Id-Le.Id);for(const he of ce){const Le=V.get(he.WeaponId);Le&&Le>0&&(G(he.WeaponId,Le),V.delete(he.WeaponId))}for(const[he,Le]of V)G(he,Le)}const ae=new Map(s.weapons.map(V=>[V.Id,V])),fe=new Map(s.ammo.map(V=>[V.Id,V])),me=[];for(const V of Oe){const ce=ae.get(V);if(!ce)continue;const he=ze.get(V)??1;let Le=s.weaponAmmunitions.filter(w=>w.WeaponId===V&&w.UnitId===u).slice().sort((w,R)=>w.Order-R.Order||w.Id-R.Id);if(!Le.length){const w=new Set;Le=s.weaponAmmunitions.filter(R=>R.WeaponId===V).slice().sort((R,se)=>R.Order-se.Order||R.Id-se.Id).filter(R=>w.has(R.AmmunitionId)?!1:(w.add(R.AmmunitionId),!0))}const I=[];for(const w of Le){const R=fe.get(w.AmmunitionId);if(!R)continue;const se=Ci(R.GroundRange),ie=Ci(R.LowAltRange),pe=Ci(R.HighAltRange),ve=Ci(R.MinimalRange),J=ie!=null&&X&&O>1?Math.round(ie*O):null,ne=pe!=null&&X&&Y>1?Math.round(pe*Y):null;I.push({id:R.Id,name:(R.HUDName||R.Name||"").trim(),quantity:Math.max(0,Math.round((w.Quantity||0)*he)),damage:R.Damage,armorTargeted:R.ArmorTargeted===2?"explosive":"kinetic",penMin:R.PenetrationAtGroundRange,penMax:R.PenetrationAtMinRange,groundRange:se,lowAirRange:ie,highAirRange:pe,lowAirRangeWithRadar:J,highAirRangeWithRadar:ne,minRange:ve,dispersionH:ko(R.DispersionHorizontalRadius),dispersionV:ko(R.DispersionVerticalRadius),aoeRadius:ko(R.HealthAOERadius),supplyCost:R.SupplyCost,trajectoryType:R.TrajectoryType,canBeIntercepted:!!R.CanBeIntercepted,laserGuided:!!R.LaserGuided,topAttack:!!R.TopArmorAttack,muzzleVelocity:R.MuzzleVelocity,maxSpeed:R.MaxSpeed,targets:wm(R)})}me.push({id:ce.Id,name:(ce.HUDName||ce.Name||"").trim(),count:he,aimTimeMin:ce.AimTimeMin,aimTimeMax:ce.AimTimeMax,reloadTimeMin:ce.MagazineReloadTimeMin,reloadTimeMax:ce.MagazineReloadTimeMax,magazineSize:ce.MagazineSize,shotsPerBurstMin:ce.ShotsPerBurstMin,shotsPerBurstMax:ce.ShotsPerBurstMax,timeBetweenShots:ce.TimeBetweenShotsInBurst,timeBetweenBurstsMin:ce.TimeBetweenBurstsMin,timeBetweenBurstsMax:ce.TimeBetweenBurstsMax,canShootOnTheMove:!!ce.CanShootOnTheMove,isRadarDependent:!!ce.IsRadarDependent||I.some(w=>w.lowAirRangeWithRadar!=null||w.highAirRangeWithRadar!=null),type:ce.Type,rounds:I})}const qe=C?.Weight&&C.Weight>0?C.Weight:x.weight&&x.weight>10?x.weight:null,Fe=Ci(A),it=Ci(F),at=Ci(k),ut=it!=null&&X?Math.round(it*_e):null,K=at!=null&&X?Math.round(at*z):null,At=c.reduce((V,ce)=>V+ce.cost,0),tt=n.cost||0,vt={baseCost:tt,totalCost:tt+At,maxHealth:v?.MaxHealthPoints??null,armor:M,soldiers:$.length,seats:x.seats??n.seats??0,weightKg:qe,liftKg:C?.HeavyLiftWeight??0,opticsGround:Fe,opticsLowAir:it,opticsHighAir:at,opticsLowAirRadar:ut,opticsHighAirRadar:K,stealth:Sm(_??x.stealth??n.stealth),roadSpeed:C?.MaxSpeedRoad?C.MaxSpeedRoad:null,offRoadSpeed:C?.MaxCrossCountrySpeed?C.MaxCrossCountrySpeed:null,reverseSpeed:C?.MaxSpeedReverse?C.MaxSpeedReverse:null,waterSpeed:C?.IsAmphibious&&C.MaxSpeedWater?C.MaxSpeedWater:null,cruiseSpeed:C?.CruiseSpeed?C.CruiseSpeed:null,afterburnerSpeed:C?.AfterburnerSpeed?C.AfterburnerSpeed:null,turnRate:C?.TurnRate?C.TurnRate:null,amphibious:!!C?.IsAmphibious,airDroppable:!!C?.IsAirDroppable,hasRadar:!!X,radarLowWeaponMult:O,radarHighWeaponMult:Y,abilities:oe};return{unitId:n.id,effectiveUnitId:u,baseName:(x.name||n.name).trim(),customizations:c,stats:vt,weapons:me}}function Am(i,e,t="zh-CN"){const n=t==="zh-CN",s=e==="on",r=new Map,a=(l,c,u)=>{if(!Number.isFinite(c)||c<=0)return;const h=`${l}:${c}`;let d=r.get(h);d||(d={kind:l,displayMeters:c,weapons:[]},r.set(h,d)),d.weapons.includes(u)||d.weapons.push(u)};for(const l of i.weapons){if(!l.rounds.length)continue;const c=new Map;for(const m of l.rounds)if(m.groundRange!=null&&m.groundRange>0){const g=c.get(m.groundRange)??[];g.push(m.name),c.set(m.groundRange,g)}let u=null;if(c.size===1){const[m]=c.keys();u=m,a("ground",m,l.name)}else if(c.size>1)for(const[m,g]of c){u=Math.max(u??0,m);const b=g[0]?` (${g[0]})`:"";a("ground",m,`${l.name}${b}`)}let h=0,d=!1;for(const m of l.rounds){const g=s&&l.isRadarDependent&&m.lowAirRangeWithRadar!=null?m.lowAirRangeWithRadar:m.lowAirRange;g!=null&&g>h&&(h=g,d=s&&l.isRadarDependent&&m.lowAirRangeWithRadar!=null)}if(h>0&&(u==null||h!==u||l.isRadarDependent)){const m=d?n?`${l.name} (低空 · 雷达)`:`${l.name} (Low alt. w/ radar)`:n?`${l.name} (低空)`:`${l.name} (Low alt.)`;a("lowAir",h,m)}let p=0,f=!1;for(const m of l.rounds){const g=s&&l.isRadarDependent&&m.highAirRangeWithRadar!=null?m.highAirRangeWithRadar:m.highAirRange;g!=null&&g>p&&(p=g,f=s&&l.isRadarDependent&&m.highAirRangeWithRadar!=null)}if(p>0){const m=f?n?`${l.name} (高空 · 雷达)`:`${l.name} (High alt. w/ radar)`:n?`${l.name} (高空)`:`${l.name} (High alt.)`;a("highAir",p,m)}const _=new Set;for(const m of l.rounds)m.minRange!=null&&m.minRange>=Mm&&_.add(m.minRange);for(const m of _){const g=n?`${l.name} (最小射界)`:`${l.name} (Min range)`;a("min",m,g)}}const o={min:0,ground:1,lowAir:2,highAir:3};return[...r.values()].sort((l,c)=>l.displayMeters-c.displayMeters||o[l.kind]-o[c.kind]).map(l=>({kind:l.kind,displayMeters:l.displayMeters,worldRadius:l.displayMeters/Zc,label:l.weapons.join(" | "),weapons:l.weapons}))}const Em=[12,20,27,31,94,156,163,188,192,221,225,227,231,233,250,251,321,330,389,393,394,448,466,489,508,545,634],Rm=[16,518],Xu={units:Em,radarlessOptions:Rm},Cm=["瞄准","装填","光学","机动"],Lm=["正常","受损","严重受损"],yf=["镇定","受压制","恐慌"];function Ha(i,e){let t=0,n=i.length;for(;t<n;){const s=t+n>>>1;i[s][0]<=e?t=s+1:n=s}return i[t-1]}function Mf(i,e,t){const n=i&&Ha(i.health,t)?.[1],s=i&&Ha(i.stress,t)?.[1],r=i&&Ha(i.components,t),a=s!=null&&i?.maxStress?s/i.maxStress:null,o=a===null?null:a>=.8?2:a>=(e?.4:.5)?1:0;return{health:n,maxHealth:i?.maxHealth,stressRatio:a,stressLevel:o,stressImmune:i?.maxStress===0,components:r}}const Pm=.05,Im=3,Um=1,Dm=40;function Nm(i,e){const t=Math.floor(i.length/4),n=[],s=[];if(!t)return{track:new Float32Array(0),breaks:s};const r=(l,c)=>n.push(l,i[c*4+1],i[c*4+2],i[c*4+3]),a=(l,c)=>Math.hypot(i[l*4+1]-i[c*4+1],i[l*4+2]-i[c*4+2],i[l*4+3]-i[c*4+3])>Pm;r(i[0],0);let o=0;for(let l=1;l<t;l++){if(!a(l,l-1))continue;const c=i[o*4],u=i[l*4];if(u-c>Im){const p=l-1>o?i[(l-1)*4]:c,f=Math.max(p,u-Um);f>c&&r(f,o)}const h=n.length-4,d=Math.hypot(i[l*4+1]-n[h+1],i[l*4+2]-n[h+2],i[l*4+3]-n[h+3]);d>Dm&&d/Math.max(u-n[h],.001)>e&&(u-.01>n[h]&&n.push(u-.01,n[h+1],n[h+2],n[h+3]),s.push(u)),r(u,l),o=l}return o<t-1&&r(i[(t-1)*4],t-1),{track:Float32Array.from(n),breaks:s}}const vn={Foot:2,Vehicle:4,Rotary:8,FixedWing:16},un={Ifv:10,Tank:11,AntiTank:13,Supply:14,ShortRangeAir:16,ScoutHeli:70,AttackHeli:73,Uav:100,Mlrs:130,Mortar:131,Bomber:162};function Om(i){switch(i){case vn.Foot:return 30;case vn.Rotary:return 200;case vn.FixedWing:return 1e3;default:return 60}}const Fm=i=>i===vn.Rotary||i===vn.FixedWing,Bm={207:"artillery",210:"artillery",218:"artillery",382:"artillery",635:"artillery",391:"ifv",24:"tank"};function km(i,e,t,n){return(n===void 0?void 0:Bm[n])??Sf(i,e,t)}function Sf(i,e,t){switch(e){case vn.Foot:return i==="recon"?"reconFoot":"infantry";case vn.Rotary:return i!=="helicopter"||t===un.Uav?"rotorDrone":t===un.AttackHeli||t===un.ScoutHeli?"attackHeli":"helicopter";case vn.FixedWing:return i==="other"?"other":i==="recon"||t===un.Uav?"drone":t===un.Bomber?"bomber":"jet"}switch(i){case"recon":return t===un.Tank?"reconTank":t===un.Ifv?"reconIfv":"recon";case"ifv":return t===un.AntiTank?"atgmCarrier":"ifv";case"artillery":return t===un.Mlrs?"mlrs":t===un.Mortar?"mortar":"artillery";case"airDefense":return t===un.ShortRangeAir?"shorad":"airDefense";case"other":return e!==vn.Vehicle?"other":t===un.Tank?"tank":t===un.Ifv?"ifv":t===un.Supply?"transport":"other"}return i}function wf(i,e){if(e<i.born||e>=(i.end??1/0))return null;const t=i.weightKg&&Ha(i.weightKg,e)?.[1];return le("补给 {0} kg",t??"—")}const zm=30,Ku=.3;function Gm(i){if(i.format!==1)throw new Error(le("不支持的回放场景格式 {0}",i.format));const e=i.units.map(s=>{const r=s.type??(s.foot?vn.Foot:s.kind==="helicopter"?vn.Rotary:s.kind==="jet"?vn.FixedWing:vn.Vehicle),{track:a,breaks:o}=Nm(s.track,Om(r)),l=s.role??-1;return{id:s.id,player:s.player,unit:s.unit,kind:s.kind,name:s.name===`型号 #${s.unit}`?`#${s.unit}`:s.name,cost:s.cost??null,thumbnail:s.thumbnail??null,foot:!!s.foot,type:r,role:l,air:Fm(r),model:km(s.kind,r,l,s.unit),born:s.born,end:s.end,death:s.death,track:a,carried:s.carried??[],breaks:o,status:s.status,options:s.options,...s.radar?.length?{radar:s.radar}:{}}}),t=i.missiles.filter(s=>s.track.length>=4).map(s=>{const r=Float32Array.from(s.track),a=r[r.length-4];return{...s,track:r,end:Math.min(s.end??a+Ku,a+Ku)}}).sort((s,r)=>s.born-r.born),n=i.shots.map(([s,r,a,o,l,c,u])=>({t:s,shooter:r,ammo:a,target:o,point:l===void 0?null:{x:l,y:c,z:u}})).sort((s,r)=>s.t-r.t);return{match:i.match,map:i.map,mapName:i.mapName,duration:i.duration,players:i.players,units:e,byId:new Map(e.map(s=>[s.id,s])),missiles:t,shots:n,ammo:new Map(Object.entries(i.ammo).flatMap(([s,r])=>r?[[Number(s),r]]:[])),buildingDestructions:i.buildingDestructions??[],supplies:i.supplies??[],supplyExplosions:i.supplyExplosions??[],deaths:i.deaths,control:i.control,zoneCount:i.zoneCount??null,zones:i.zones??[],hasRadarTelemetry:e.some(s=>(s.radar?.length??0)>0)}}function Fr(i,e){const t=i.radar;if(t&&t.length>=2){const n=Jc(t,e,2)-1;if(n<0)return"unknown";const s=t[n*2+1];return s===1?"on":s===0?"off":"unknown"}return!Xu.units.includes(i.unit)||i.options?.some(n=>Xu.radarlessOptions.includes(n))?"none":"unknown"}const Hm={on:"雷达开启",off:"雷达关闭",unknown:"雷达未知",none:null};function qu(i,e){if(e<i.born||e>=(i.death??1/0)||e>=(i.end??1/0))return null;const t=Hm[Fr(i,e)];return t&&le(t)}function Jc(i,e,t=4){let n=0,s=Math.floor(i.length/t);for(;n<s;){const r=n+s>>1;i[r*t]<=e?n=r+1:s=r}return n}function Ft(i,e,t){const n=Jc(i,e)-1;if(n<0)return!1;const s=n*4;if(s+4>=i.length)return t.x=i[s+1],t.y=i[s+2],t.z=i[s+3],!0;const r=(e-i[s])/Math.max(1e-6,i[s+4]-i[s]);return t.x=i[s+1]+(i[s+5]-i[s+1])*r,t.y=i[s+2]+(i[s+6]-i[s+2])*r,t.z=i[s+3]+(i[s+7]-i[s+3])*r,!0}const zo={x:0,y:0,z:0},Go={x:0,y:0,z:0};function $u(i,e,t=0){if(!Ft(i,e,Go))return t;for(let s=1;s<=24&&Ft(i,e-s,zo);s*=2){const r=Go.x-zo.x,a=Go.z-zo.z;if(r*r+a*a>4)return Math.atan2(r,a)}const n=Jc(i,e)-1;for(let s=n;s>0;s--){const r=(s-1)*4,a=s*4,o=i[a+1]-i[r+1],l=i[a+3]-i[r+3];if(o*o+l*l>4&&o*o+l*l<1600)return Math.atan2(o,l)}return t}function Bs(i,e){if(e<i.born)return{phase:"absent",carrier:0};if(i.death!==null&&e>=i.death){const t=Math.min(i.end??1/0,i.death+zm);return{phase:e<t&&!i.foot?"wreck":"absent",carrier:0}}if(i.end!==null&&e>=i.end)return{phase:"absent",carrier:0};for(const[t,n,s]of i.carried)if(e>=t&&e<n)return{phase:"carried",carrier:s};return{phase:"alive",carrier:0}}function Vm(i,e){let t=-1/0;for(const n of i.breaks)if(n<=e)t=n;else break;return t}function ns(i,e,t){let n=0,s=i.length;for(;n<s;){const r=n+s>>1;t(i[r])<e?n=r+1:s=r}return n}const Wm=9.81;function Tf(i,e,t,n){const s=i.ammo.get(e.ammo),r=i.byId.get(e.shooter);if(!s||!r)return null;const a={x:0,y:0,z:0},o={x:0,y:0,z:0};if(!t(r,e.t,a))return null;r.air||(a.y+=2.5);const l=e.target?i.byId.get(e.target):void 0;let c=1;const u=()=>{const p=Math.hypot(o.x-a.x,o.z-a.z),f=Math.max(s.speed,80);switch(s.kind){case"indirect":return Math.min(60,Math.max(4,p/(f*(s.trajectory===40?.9:s.trajectory===30?.45:.55))));case"bomb":return Math.min(60,Math.max(3,Math.sqrt(2*Math.max(0,a.y-o.y)/Wm),p/220));default:return Math.min(20,Math.max(.05,Math.hypot(p,o.y-a.y)/f))}};if(l){if(!t(l,e.t,o))return null;c=u(),t(l,Math.min(e.t+c,l.death??1/0),o),c=u()}else if(e.point)o.x=e.point.x,o.z=e.point.z,o.y=n(o.x,o.z),c=u();else return null;l&&!l.air&&(o.y+=1.2);const h=Math.hypot(o.x-a.x,o.z-a.z),d=s.kind!=="indirect"?0:h*(s.trajectory===30?.5:s.trajectory===40?.16:.3);return{kind:s.kind,from:a,to:o,duration:c,apex:d,drop:s.kind==="bomb",aoe:s.aoe}}function Va(i,e,t){const n=Math.min(Math.max(e,0),1);return t.x=i.from.x+(i.to.x-i.from.x)*n,t.z=i.from.z+(i.to.z-i.from.z)*n,t.y=i.drop?i.from.y+(i.to.y-i.from.y)*n*n:i.from.y+(i.to.y-i.from.y)*n+i.apex*4*n*(1-n),t}const Xm=[{key:"infantry",titleZh:"可打击步兵",titleEn:"Targets infantry",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><circle cx="8" cy="3.8" r="2"/><path d="M4.5 13.5v-3.2c0-1.6 1.5-2.6 3.5-2.6s3.5 1 3.5 2.6v3.2"/></svg>'},{key:"vehicle",titleZh:"可打击载具",titleEn:"Targets vehicles",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M2.5 9.5h11l-1.2-2.8H6l-1.2 1.2H2.5v1.6z"/><path d="M9.5 6.7h4"/><circle cx="4.5" cy="11.5" r="1.2"/><circle cx="8" cy="11.5" r="1.2"/><circle cx="11.5" cy="11.5" r="1.2"/></svg>'},{key:"helicopter",titleZh:"可打击低空旋翼",titleEn:"Targets helicopters",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M2.5 4.2h11M8 4.2v2.4"/><path d="M5.2 6.8h4.8l1.6 1.8v1.4H5.2l-2.5-1.2v-1l2.5-1z"/><path d="M5 12h6.2"/></svg>'},{key:"aircraft",titleZh:"可打击高空战机",titleEn:"Targets aircraft",svg:'<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.35"><path d="M8 2l1.6 4.4 4.4 2.4v1.4l-4.4-1.2-.3 3.2 1.7 1.1v1l-3-.8-3 .8v-1l1.7-1.1-.3-3.2L2 10.2V8.8l4.4-2.4z"/></svg>'}];function ke(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n}function Wn(i){return Number.isInteger(i)?String(i):String(Number(i.toFixed(2)))}function Yu(i,e){return i<=0&&e<=0?"—":Math.abs(i-e)<.001?`${Wn(i)} s`:`${Wn(i)}–${Wn(e)} s`}function Ho(i,e){return i!=null&&i>0?`${i}–${e} m`:`${e} m`}function Km(i,e){switch(i){case 10:return e?"直射弹道":"Direct shot";case 20:return e?"曲射炮弹":"Indirect fire";case 30:return e?"高抛曲射":"High-angle arc";case 40:return e?"低伸曲射":"Low-angle arc";case 50:case 60:return e?"火箭弹道":"Rocket";case 70:case 80:return e?"航空炸弹":"Air-dropped bomb";case 90:case 100:case 110:case 120:return e?"制导导弹":"Guided missile";default:return e?`弹道 #${i}`:`Trajectory #${i}`}}function Zu(i,e){const t=ke("span","dossier-targets");for(const n of Xm){const s=i[n.key],r=ke("span",s?"dossier-tgt on":"dossier-tgt");r.innerHTML=n.svg,r.title=e?n.titleZh:n.titleEn,t.append(r)}return t}function qm(i){const e={infantry:!1,vehicle:!1,helicopter:!1,aircraft:!1};for(const t of i.rounds)e.infantry||=t.targets.infantry,e.vehicle||=t.targets.vehicle,e.helicopter||=t.targets.helicopter,e.aircraft||=t.targets.aircraft;return e}function $m(i){return i.rounds[0]}function Ym(i,e){const t=C=>document.getElementById(C),n=t("right-intel"),s=t("unit-mods"),r=t("unit-mods-list"),a=t("unit-dossier-toggle"),o=t("unit-dossier"),l=t("dossier-tab-overview"),c=t("dossier-tab-detail"),u=t("dossier-core-stats"),h=t("dossier-page-overview"),d=t("dossier-page-detail");let p=null,f=!1,_="overview",m=0,g="",b=null,y=0;function x(){n.dataset.dossier=f?"open":"closed",o.hidden=!f,a.setAttribute("aria-expanded",String(f)),a.textContent=le(f?"收起具体信息":"查询单位具体信息"),l.setAttribute("aria-selected",String(_==="overview")),c.setAttribute("aria-selected",String(_==="detail")),l.classList.toggle("active",_==="overview"),c.classList.toggle("active",_==="detail"),h.hidden=_!=="overview",d.hidden=_!=="detail"}function S(C,U){if(r.replaceChildren(),U){r.append(ke("span","intel-mods-empty",le("正在读取改装…")));return}if(!C){r.append(ke("span","intel-mods-empty",le("暂无军械数据")));return}if(!C.customizations.length){r.append(ke("span","intel-mods-empty",le("标准原厂配置")));return}for(const P of C.customizations){const A=ke("div",P.isDefault?"intel-mod-row":"intel-mod-row upgraded"),F=ke("span","intel-mod-slot",P.slotName),k=ke("strong","intel-mod-val",P.optionName);A.append(F,k),P.cost>0&&A.append(ke("span","intel-mod-cost",`+${P.cost}`)),r.append(A)}}function T(C,U){const P=ui()==="zh-CN",A=C.stats;u.replaceChildren();const F=ke("div","dossier-stat-grid"),k=(O,Y,_e="")=>{const z=ke("div","dossier-stat");z.append(ke("span","dossier-stat-label",O));const oe=ke("strong","dossier-stat-val",Y);_e&&(oe.title=_e),z.append(oe),_e&&z.append(ke("small","dossier-stat-sub",_e)),F.append(z)};k(le("生命"),A.maxHealth!=null?String(A.maxHealth):"—"),A.armor?.kind==="infantry"?k(le("护甲"),String(A.armor.scalar)):A.armor?.kind==="directional"?k(le("前甲 KE/HEAT"),`${A.armor.kin[0]} / ${A.armor.heat[0]}`):k(le("护甲"),"0"),A.soldiers>0?k(le("编制"),P?`${A.soldiers} 人`:`${A.soldiers}`):A.seats>0?k(le("载员"),P?`${A.seats} 座`:`${A.seats}`):k(le("造价"),`${A.totalCost} PTS`),k(le("隐蔽"),A.stealth!=null?Wn(A.stealth):"—");const H=A.opticsGround!=null?`${A.opticsGround}m`:"—",te=U&&A.opticsHighAirRadar!=null?A.opticsHighAirRadar:A.opticsHighAir,q=te!=null?P?`对空 ${te}m${U&&A.hasRadar?" (雷达)":""}`:`Air ${te}m${U&&A.hasRadar?" (R)":""}`:"";if(k(le("侦察视野"),H,q),A.cruiseSpeed!=null)k(le("速度"),`${A.cruiseSpeed} km/h`,A.afterburnerSpeed?`AB ${A.afterburnerSpeed}`:"");else if(A.roadSpeed!=null){const O=A.offRoadSpeed&&A.offRoadSpeed!==A.roadSpeed?P?`越野 ${A.offRoadSpeed}`:`Off ${A.offRoadSpeed}`:"";k(le("速度"),`${A.roadSpeed} km/h`,O)}else k(le("速度"),"—");if(A.weightKg!=null){const O=A.weightKg>=1e3?`${(A.weightKg/1e3).toFixed(1)} t`:`${A.weightKg} kg`;k(le("重量"),O,A.liftKg>0?P?`吊运 ${(A.liftKg/1e3).toFixed(1)}t`:`Lift ${(A.liftKg/1e3).toFixed(1)}t`:"")}else A.soldiers>0&&k(le("造价"),`${A.totalCost} PTS`);if(u.append(F),A.armor?.kind==="directional"){const O=ke("div","dossier-armor-box"),Y=P?["前","侧","后","顶"]:["F","S","R","T"],_e=ke("div","dossier-armor-row dossier-armor-head");_e.append(ke("span","",le("方向装甲")),...Y.map(ge=>ke("span","",ge)));const z=ke("div","dossier-armor-row kin");z.append(ke("span","","KE"),...A.armor.kin.map(ge=>ke("strong","",String(ge))));const oe=ke("div","dossier-armor-row heat");oe.append(ke("span","","HEAT"),...A.armor.heat.map(ge=>ke("strong","",String(ge)))),O.append(_e,z,oe),u.append(O)}const X=A.abilities.map(O=>O.detail?`${O.label} (${O.detail})`:O.label);if(A.amphibious&&X.push(le("两栖")),A.airDroppable&&X.push(le("可空投")),X.length){const O=ke("div","dossier-abilities");for(const Y of X)O.append(ke("span","dossier-ability-chip",Y));u.append(O)}}function v(C,U){const P=ui()==="zh-CN";if(h.replaceChildren(),!C.weapons.length){h.append(ke("p","dossier-empty",le("该单位未装备进攻性武器。")));return}const A=ke("div","dossier-ov-head");A.append(ke("span","",le("武器与射程")),ke("span","num",le("穿深")),ke("span","num",le("伤害")),ke("span","tgt",le("目标"))),h.append(A),C.weapons.forEach((F,k)=>{const H=ke("button","dossier-ov-row");H.type="button",H.title=le("点击查看该武器详细参数"),H.onclick=()=>{m=k,_="detail",x(),M(C,U)};const te=ke("div","dossier-ov-info"),q=ke("div","dossier-ov-title");q.append(ke("strong","",F.name)),F.count>1&&q.append(ke("span","dossier-qty-badge",`×${F.count}`)),F.canShootOnTheMove&&q.append(ke("span","dossier-flag",P?"行进射":"MOVE")),F.isRadarDependent&&q.append(ke("span","dossier-flag radar",P?"雷达":"RADAR")),te.append(q);const X=ke("div","dossier-ov-meta"),O=Math.max(0,...F.rounds.map(we=>we.groundRange??0)),Y=Math.max(0,...F.rounds.map(we=>(U&&F.isRadarDependent?we.lowAirRangeWithRadar??we.lowAirRange:we.lowAirRange)??0)),_e=Math.max(0,...F.rounds.map(we=>(U&&F.isRadarDependent?we.highAirRangeWithRadar??we.highAirRange:we.highAirRange)??0));O>0&&X.append(ke("span","dossier-range-pill ground",`${O}m`)),Y>0&&(O===0||Y!==O||F.isRadarDependent)&&X.append(ke("span","dossier-range-pill air",`${P?"低空":"Low"} ${Y}m`)),_e>0&&X.append(ke("span","dossier-range-pill high-air",`${P?"高空":"High"} ${_e}m`));const z=$m(F);z&&z.quantity>0&&X.append(ke("span","dossier-ammo-pill",`×${z.quantity}`)),F.rounds.length>1&&X.append(ke("span","dossier-ammo-more",P?`${F.rounds.length} 弹种`:`${F.rounds.length} rounds`)),te.append(X);const oe=z?z.penMax:0,ge=ke("span",`dossier-ov-num ${z?.armorTargeted==="explosive"?"heat":"kin"}`,oe>0?String(oe):"—"),Te=ke("span","dossier-ov-num",z?Wn(z.damage):"—"),de=Zu(qm(F),P);H.append(te,ge,Te,de),h.append(H)})}function M(C,U){const P=ui()==="zh-CN";if(d.replaceChildren(),!C.weapons.length){d.append(ke("p","dossier-empty",le("该单位未装备进攻性武器。")));return}m>=C.weapons.length&&(m=0);const A=ke("div","dossier-detail-layout"),F=ke("div","dossier-weapon-rail");F.setAttribute("role","tablist"),C.weapons.forEach((O,Y)=>{const _e=ke("button",Y===m?"dossier-weapon-tab active":"dossier-weapon-tab");_e.type="button",_e.setAttribute("role","tab"),_e.setAttribute("aria-selected",String(Y===m)),_e.append(ke("span","dossier-wt-name",O.name)),O.count>1&&_e.append(ke("span","dossier-wt-count",`×${O.count}`)),_e.onclick=()=>{m=Y,M(C,U)},F.append(_e)});const k=C.weapons[m],H=ke("div","dossier-weapon-body"),te=ke("div","dossier-wb-head");te.append(ke("strong","",k.name)),k.count>1&&te.append(ke("span","dossier-qty-badge",`×${k.count}`)),H.append(te);const q=ke("dl","dossier-kv"),X=(O,Y,_e,z="")=>{O.append(ke("dt","",Y),ke("dd",z,_e))};if(X(q,le("瞄准时间"),Yu(k.aimTimeMin,k.aimTimeMax)),X(q,le("装填时间"),Yu(k.reloadTimeMin,k.reloadTimeMax)),k.magazineSize>0){const O=k.shotsPerBurstMax>1?` (${k.shotsPerBurstMin}–${k.shotsPerBurstMax})`:"";X(q,le("弹匣 / 连发"),`${k.magazineSize}${O}`)}X(q,le("行进间射击"),le(k.canShootOnTheMove?"支持":"需静止")),k.isRadarDependent&&X(q,le("雷达测距增益"),le(U?"雷达开启":"雷达关闭")),H.append(q);for(const O of k.rounds){const Y=ke("div","dossier-ammo-card"),_e=ke("div","dossier-ammo-head");_e.append(ke("strong","",O.name),O.quantity>0?ke("span","dossier-ammo-pill",`×${O.quantity}`):ke("span"),Zu(O.targets,P)),Y.append(_e);const z=ke("dl","dossier-kv");if(X(z,le("弹道类型"),Km(O.trajectoryType,P)),O.groundRange!=null&&X(z,le("对地射程"),Ho(O.minRange,O.groundRange)),O.lowAirRange!=null){const de=O.lowAirRangeWithRadar!=null?` (${P?"开雷达":"w/ radar"} ${O.lowAirRangeWithRadar} m)`:"";X(z,le("低空射程"),`${Ho(O.minRange,O.lowAirRange)}${de}`)}if(O.highAirRange!=null){const de=O.highAirRangeWithRadar!=null?` (${P?"开雷达":"w/ radar"} ${O.highAirRangeWithRadar} m)`:"";X(z,le("高空射程"),`${Ho(O.minRange,O.highAirRange)}${de}`)}X(z,le("单发伤害"),Wn(O.damage)),O.aoeRadius!=null&&X(z,le("杀伤半径"),`${Wn(O.aoeRadius)} m`);const oe=O.penMin===O.penMax?`${O.penMax} mm`:`${O.penMin}–${O.penMax} mm`,ge=O.armorTargeted==="explosive"?P?"化学能 / 爆破":"HEAT / Explosive":P?"动能穿甲":"Kinetic AP";X(z,le("穿甲深度"),`${oe} · ${ge}`,O.armorTargeted==="explosive"?"heat":"kin"),(O.dispersionV!=null||O.dispersionH!=null)&&X(z,le("弹着散布"),`V: ${Wn(O.dispersionV??0)}m / H: ${Wn(O.dispersionH??0)}m`);const Te=O.maxSpeed>0?O.maxSpeed:O.muzzleVelocity;if(Te>0&&X(z,le("弹药速度"),`${Math.round(Te)} m/s`),O.supplyCost>0&&X(z,le("补给消耗"),`${Wn(O.supplyCost)} kg`),X(z,le("可被 APS 拦截"),O.canBeIntercepted?"+":"−",O.canBeIntercepted?"warn":""),O.laserGuided||O.topAttack){const de=[O.laserGuided?le("激光制导"):"",O.topAttack?le("攻顶弹道"):""].filter(Boolean).join(" · ");X(z,le("制导特性"),de)}Y.append(z),H.append(Y)}A.append(F,H),d.append(A)}function N(C,U,P){const A=ui();b=C?bf(C,U,A):null,S(b,!1),a.disabled=!b,f&&b&&(T(b,P),v(b,P),M(b,P)),x(),e()}function L(){const C=i.selected,U=C===null?void 0:i.scene?.byId.get(C);if(C!==p&&(p=C,f=!1,_="overview",m=0,g="",b=null),!U){s.hidden=!0,a.hidden=!0,f=!1,x();return}s.hidden=!1,a.hidden=!1;const P=ui(),A=Fr(U,i.time)==="on",F=(U.options??[]).join(","),k=`${U.id}|${U.unit}|${F}|${P}|${A}|${f}`;if(k===g){x();return}const H=vf(U.unit);if(H!==void 0){g=k,N(H,U.options??[],A);return}g="",S(null,!0),a.disabled=!0,x();const te=++y,q=U.id,X=U.unit,O=U.options??[];xf(X).then(Y=>{if(te!==y||i.selected!==q)return;const _e=i.scene?.byId.get(q),z=_e?Fr(_e,i.time)==="on":!1;g=`${q}|${X}|${O.join(",")}|${ui()}|${z}|${f}`,N(Y,O,z)})}return a.onclick=()=>{b&&(f=!f,f&&(_="overview"),g="",L(),e())},l.onclick=()=>{_!=="overview"&&(_="overview",x())},c.onclick=()=>{_!=="detail"&&(_="detail",x())},x(),{sync:L,isOpen:()=>f,syncLabels(){g="",L()}}}const jc="187",Zm=0,Ju=1,Jm=2,Wa=1,jm=2,br=3,Fi=0,fn=1,dn=2,ts=0,Er=1,gi=2,ju=3,Qu=4,Qm=5,Es=100,eg=101,tg=102,ng=103,ig=104,sg=200,rg=201,ag=202,og=203,Af=204,Ef=205,lg=206,cg=207,ug=208,hg=209,dg=210,fg=211,pg=212,mg=213,gg=214,Xl=0,Kl=1,ql=2,ks=3,$l=4,Yl=5,Zl=6,Jl=7,Rf=0,_g=1,vg=2,fi=0,Qc=1,eu=2,tu=3,nu=4,iu=5,su=6,ru=7,eh="attached",xg="detached",Cf=300,zs=301,Br=302,Vo=303,Wo=304,Gs=1e3,Kn=1001,io=1002,Vt=1003,Lf=1004,yr=1005,Yt=1006,Xa=1007,In=1008,gn=1009,Pf=1010,If=1011,kr=1012,au=1013,jn=1014,Tn=1015,ln=1016,wo=1017,ou=1018,Hs=1020,Uf=35902,Df=35899,Nf=1021,Of=1022,xn=1023,Bi=1026,Ui=1027,lu=1028,cu=1029,is=1030,uu=1031,hu=1033,Ka=33776,qa=33777,$a=33778,Ya=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,so=37490,oc=37491,lc=37808,cc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,vc=37818,xc=37819,bc=37820,yc=37821,Mc=36492,Sc=36494,wc=36495,Tc=36283,Ac=36284,ro=36285,Ec=36286,zr=2300,Gr=2301,Xo=2302,th=2303,nh=2400,ih=2401,sh=2402,bg=2500,yg=0,Ff=1,Rc=2,Mg=3200,Cc=0,Sg=1,Pi="",Ht="srgb",yn="srgb-linear",ao="linear",yt="srgb",Ko=7680,wg=7681,Tg=517,Bf=519,Ag=512,Eg=513,Rg=514,kf=515,Cg=516,Lg=517,zf=518,Gf=519,Hf=35044,zt=35048,rh="300 es",Un=2e3,Hr=2001;function Pg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ug(){const i=Vr("canvas");return i.style.display="block",i}const ah={};function oo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Vf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Vf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Vf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ps(...i){const e=i.join(" ");e in ah||(ah[e]=!0,Ke(...i))}function Dg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ng={[Xl]:Xl,[ql]:Zl,[$l]:$l,[ks]:Yl,[Kl]:Kl,[Zl]:ql,[Jl]:Jl,[Yl]:ks};class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oh=1234567;const Rr=Math.PI/180,Vs=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function Og(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fg(i,e,t){return i!==e?(t-i)/(e-i):0}function Cr(i,e,t){return(1-t)*i+t*e}function Bg(i,e,t,n){return Cr(i,e,1-Math.exp(-t*n))}function kg(i,e=1){return e-Math.abs(du(i,e*2)-e)}function zg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vg(i,e){return i+Math.random()*(e-i)}function Wg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(oh=i);let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kg(i){return i*Rr}function qg(i){return i*Vs}function $g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*u,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function To(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(i,e){if(e.constructor===Float32Array)return i;const t=To(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pu(i,e){if(e.constructor===Float32Array)return i;const t=To(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Jg={DEG2RAD:Rr,RAD2DEG:Vs,generateUUID:Nn,clamp:et,euclideanModulo:du,mapLinear:Og,inverseLerp:Fg,lerp:Cr,damp:Bg,pingpong:kg,smoothstep:zg,smootherstep:Gg,randInt:Hg,randFloat:Vg,randFloatSpread:Wg,seededRandom:Xg,degToRad:Kg,radToDeg:qg,isPowerOfTwo:$g,ceilPowerOfTwo:Yg,floorPowerOfTwo:Wf,setQuaternionFromProperEuler:Zg,normalize:pu,denormalize:fu};class be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class An{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],f=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==p||u!==f){let m=l*d+c*p+u*f+h*_;m<0&&(d=-d,p=-p,f=-f,_=-_,m=-m);let g=1-o;if(m<.9995){const b=Math.acos(m),y=Math.sin(b);g=Math.sin(g*b)/y,o=Math.sin(o*b)/y,l=l*g+d*o,c=c*g+p*o,u=u*g+f*o,h=h*g+_*o}else{l=l*g+d*o,c=c*g+p*o,u=u*g+f*o,h=h*g+_*o;const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+u*h+l*p-c*d,e[t+1]=l*f+u*d+c*h-o*p,e[t+2]=c*f+u*p+o*d-l*h,e[t+3]=u*f-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"YXZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"ZXY":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"ZYX":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"YZX":this._x=d*u*h+c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h-d*p*f;break;case"XZY":this._x=d*u*h-c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h+d*p*f;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qo.copy(this).projectOnVector(e),this.sub(qo)}reflect(e){return this.sub(qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new D,lh=new An;class st{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],f=n[8],_=s[0],m=s[3],g=s[6],b=s[1],y=s[4],x=s[7],S=s[2],T=s[5],v=s[8];return r[0]=a*_+o*b+l*S,r[3]=a*m+o*y+l*T,r[6]=a*g+o*x+l*v,r[1]=c*_+u*b+h*S,r[4]=c*m+u*y+h*T,r[7]=c*g+u*x+h*v,r[2]=d*_+p*b+f*S,r[5]=d*m+p*y+f*T,r[8]=d*g+p*x+f*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,f=t*h+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/f;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(e,t)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-e)),this}translate(e,t){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $o=new st,ch=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){const i={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yn]:{primaries:e,whitePoint:n,transfer:ao,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const ct=jg();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class Qg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=Vr("canvas")),ls.width=e.width,ls.height=e.height;const s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e0=0;class mu{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yo(s[a].image)):r.push(Yo(s[a]))}else r=Yo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let t0=0;const Zo=new D;class Wt extends as{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=Kn,s=Kn,r=Yt,a=In,o=xn,l=gn,c=Wt.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Nn(),this.name="",this.source=new mu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Cf;Wt.DEFAULT_ANISOTROPY=1;class Ct{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],f=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(p+1)/2,S=(g+1)/2,T=(u+d)/4,v=(h+_)/4,M=(f+m)/4;return y>x&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=v/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-f)*(m-f)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-f)/b,this.y=(h-_)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class n0 extends as{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new mu(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends n0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Xf extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class i0 extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ye{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,h,d,p,f,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,p,f,_,m)}set(e,t,n,s,r,a,o,l,c,u,h,d,p,f,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=f,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,f=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,f=c*u,_=c*h;t[0]=d+_*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-f,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,f=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,f=o*u,_=o*h;t[0]=l*u,t[4]=f*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,f=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=f*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+f,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,p=a*c,f=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=p*h-f,t[2]=f*h-p,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,n){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),bi.crossVectors(n,pn),bi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),bi.crossVectors(n,pn)),bi.normalize(),ra.crossVectors(pn,bi),s[0]=bi.x,s[4]=ra.x,s[8]=pn.x,s[1]=bi.y,s[5]=ra.y,s[9]=pn.y,s[2]=bi.z,s[6]=ra.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],f=n[2],_=n[6],m=n[10],g=n[14],b=n[3],y=n[7],x=n[11],S=n[15],T=s[0],v=s[4],M=s[8],N=s[12],L=s[1],C=s[5],U=s[9],P=s[13],A=s[2],F=s[6],k=s[10],H=s[14],te=s[3],q=s[7],X=s[11],O=s[15];return r[0]=a*T+o*L+l*A+c*te,r[4]=a*v+o*C+l*F+c*q,r[8]=a*M+o*U+l*k+c*X,r[12]=a*N+o*P+l*H+c*O,r[1]=u*T+h*L+d*A+p*te,r[5]=u*v+h*C+d*F+p*q,r[9]=u*M+h*U+d*k+p*X,r[13]=u*N+h*P+d*H+p*O,r[2]=f*T+_*L+m*A+g*te,r[6]=f*v+_*C+m*F+g*q,r[10]=f*M+_*U+m*k+g*X,r[14]=f*N+_*P+m*H+g*O,r[3]=b*T+y*L+x*A+S*te,r[7]=b*v+y*C+x*F+S*q,r[11]=b*M+y*U+x*k+S*X,r[15]=b*N+y*P+x*H+S*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],f=e[3],_=e[7],m=e[11],g=e[15],b=l*p-c*d,y=o*p-c*h,x=o*d-l*h,S=a*p-c*u,T=a*d-l*u,v=a*h-o*u;return t*(_*b-m*y+g*x)-n*(f*b-m*S+g*T)+s*(f*y-_*S+g*v)-r*(f*x-_*T+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],f=e[12],_=e[13],m=e[14],g=e[15],b=t*o-n*a,y=t*l-s*a,x=t*c-r*a,S=n*l-s*o,T=n*c-r*o,v=s*c-r*l,M=u*_-h*f,N=u*m-d*f,L=u*g-p*f,C=h*m-d*_,U=h*g-p*_,P=d*g-p*m,A=b*P-y*U+x*C+S*L-T*N+v*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/A;return e[0]=(o*P-l*U+c*C)*F,e[1]=(s*U-n*P-r*C)*F,e[2]=(_*v-m*T+g*S)*F,e[3]=(d*T-h*v-p*S)*F,e[4]=(l*L-a*P-c*N)*F,e[5]=(t*P-s*L+r*N)*F,e[6]=(m*x-f*v-g*y)*F,e[7]=(u*v-d*x+p*y)*F,e[8]=(a*U-o*L+c*M)*F,e[9]=(n*L-t*U-r*M)*F,e[10]=(f*T-_*x+g*b)*F,e[11]=(h*x-u*T-p*b)*F,e[12]=(o*N-a*C-l*M)*F,e[13]=(t*C-n*N+s*M)*F,e[14]=(_*y-f*S-m*b)*F,e[15]=(u*S-h*y+d*b)*F,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,f=r*h,_=a*u,m=a*h,g=o*h,b=l*c,y=l*u,x=l*h,S=n.x,T=n.y,v=n.z;return s[0]=(1-(_+g))*S,s[1]=(p+x)*S,s[2]=(f-y)*S,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(d+g))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(f+y)*v,s[9]=(m-b)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);const c=1/a,u=1/o,h=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Un,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s);let f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===Un)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Hr)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Un,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s);let f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===Un)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===Hr)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const cs=new D,Rn=new Ye,s0=new D(0,0,0),r0=new D(1,1,1),bi=new D,ra=new D,pn=new D,hh=new Ye,dh=new An;class ki{constructor(e=0,t=0,n=0,s=ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ki.DEFAULT_ORDER="XYZ";class gu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a0=0;const fh=new D,us=new An,si=new Ye,aa=new D,ir=new D,o0=new D,l0=new An,ph=new D(1,0,0),mh=new D(0,1,0),gh=new D(0,0,1),_h={type:"added"},c0={type:"removed"},hs={type:"childadded",child:null},Jo={type:"childremoved",child:null};class Nt extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new D,t=new ki,n=new An,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new st}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(ir,aa,this.up):si.lookAt(aa,ir,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),us.setFromRotationMatrix(si),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),hs.child=e,this.dispatchEvent(hs),hs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new D(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bn extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u0={type:"move"};class jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=du(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qo(a,r,e+1/3),this.g=Qo(a,r,e),this.b=Qo(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ct.workingToColorSpace(tn.copy(this),e),Math.round(et(tn.r*255,0,255))*65536+Math.round(et(tn.g*255,0,255))*256+Math.round(et(tn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ht){ct.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(oa);const n=Cr(yi.h,oa.h,t),s=Cr(yi.s,oa.s,t),r=Cr(yi.l,oa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ce;Ce.NAMES=Kf;class h0 extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Cn=new D,ri=new D,el=new D,ai=new D,ds=new D,fs=new D,vh=new D,tl=new D,nl=new D,il=new D,sl=new Ct,rl=new Ct,al=new Ct;class Pn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),ri.subVectors(n,t),el.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(ri),l=Cn.dot(el),c=ri.dot(ri),u=ri.dot(el),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,f=(a*u-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),al.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),ri.subVectors(e,t),Cn.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Cn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Pn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;ds.subVectors(s,n),fs.subVectors(r,n),tl.subVectors(e,n);const l=ds.dot(tl),c=fs.dot(tl);if(l<=0&&c<=0)return t.copy(n);nl.subVectors(e,s);const u=ds.dot(nl),h=fs.dot(nl);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ds,a);il.subVectors(e,r);const p=ds.dot(il),f=fs.dot(il);if(f>=0&&p<=f)return t.copy(r);const _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(fs,o);const m=u*f-p*h;if(m<=0&&h-u>=0&&p-f>=0)return vh.subVectors(r,s),o=(h-u)/(h-u+(p-f)),t.copy(s).addScaledVector(vh,o);const g=1/(m+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class On{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),ca.subVectors(this.max,sr),ps.subVectors(e.a,sr),ms.subVectors(e.b,sr),gs.subVectors(e.c,sr),Mi.subVectors(ms,ps),Si.subVectors(gs,ms),Wi.subVectors(ps,gs);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Wi.z,Wi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Wi.z,0,-Wi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Wi.y,Wi.x,0];return!ol(t,ps,ms,gs,ca)||(t=[1,0,0,0,1,0,0,0,1],!ol(t,ps,ms,gs,ca))?!1:(ua.crossVectors(Mi,Si),t=[ua.x,ua.y,ua.z],ol(t,ps,ms,gs,ca))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const oi=[new D,new D,new D,new D,new D,new D,new D,new D],Ln=new D,la=new On,ps=new D,ms=new D,gs=new D,Mi=new D,Si=new D,Wi=new D,sr=new D,ca=new D,ua=new D,Xi=new D;function ol(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);const o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const kt=new D,ha=new be;let d0=0;class Lt extends as{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?To(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.array)}}class qf extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $f extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const f0=new On,rr=new D,ll=new D;class ti{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):f0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);const t=rr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(ll)),this.expandByPoint(rr.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let p0=0;const Mn=new Ye,cl=new Nt,_s=new D,mn=new On,ar=new On,$t=new D;class gt extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pg(e)?$f:qf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(mn.min,ar.min),mn.expandByPoint($t),$t.addVectors(mn.max,ar.max),mn.expandByPoint($t)):(mn.expandByPoint(ar.min),mn.expandByPoint(ar.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$t.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(e,c),$t.add(_s)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new D,l[N]=new D;const u=new D,h=new D,d=new D,p=new be,f=new be,_=new be,m=new D,g=new D;function b(N,L,C){c[N]=c[L]=c[C]=1,u.fromBufferAttribute(n,N),h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,C),p.fromBufferAttribute(r,N),f.fromBufferAttribute(r,L),_.fromBufferAttribute(r,C),h.sub(u),d.sub(u),f.sub(p),_.sub(p);const U=1/(f.x*_.y-_.x*f.y);isFinite(U)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(U),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(U),o[N].add(m),o[L].add(m),o[C].add(m),l[N].add(g),l[L].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,L=y.length;N<L;++N){const C=y[N],U=C.start,P=C.count;for(let A=U,F=U+P;A<F;A+=3)b(e.getX(A+0),e.getX(A+1),e.getX(A+2))}const x=new D,S=new D,T=new D,v=new D;function M(N){T.fromBufferAttribute(s,N),v.copy(T);const L=o[N];x.copy(L),x.sub(T.multiplyScalar(T.dot(L))).normalize(),S.crossVectors(v,L);const U=S.dot(l[N])<0?-1:1;a.setXYZW(N,x.x,x.y,x.z,U)}for(let N=0,L=n.count;N<L;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){const f=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,f=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let g=0;g<u;g++)d[f++]=c[p++]}return new Lt(d,u,h)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hf,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Nn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const an=new D;class _u{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?To(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new _u(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fu(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.data.array)}}const ul=new D,m0=new D,g0=new st;class hi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ul.subVectors(n,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||g0.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _0=0;class Yn extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Er,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Ef,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const li=new D,hl=new D,da=new D,fa=new D;class Qr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hl.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),fa.copy(this.origin).sub(hl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(da),o=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),u=Math.abs(1-a*a);let h,d,p,f;if(u>0)if(h=a*l-o,d=a*o-l,f=r*u,h>=0)if(d>=-f)if(d<=f){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-f?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=f?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(hl).addScaledVector(da,d),p}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,p=e.z-a.z,f=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,y=n.z-a.z,x=Math.abs(l),S=Math.abs(c),T=Math.abs(u);let v,M,N,L,C,U,P,A,F,k,H,te;if(x>=S&&x>=T?(N=l,U=h,F=f,te=g,l>=0?(v=c,M=u,L=d,C=p,P=_,A=m,k=b,H=y):(v=u,M=c,L=p,C=d,P=m,A=_,k=y,H=b)):S>=T?(N=c,U=d,F=_,te=b,c>=0?(v=u,M=l,L=p,C=h,P=m,A=f,k=y,H=g):(v=l,M=u,L=h,C=p,P=f,A=m,k=g,H=y)):(N=u,U=p,F=m,te=y,u>=0?(v=l,M=c,L=h,C=d,P=f,A=_,k=g,H=b):(v=c,M=l,L=d,C=h,P=_,A=f,k=b,H=g)),N===0)return null;const q=v/N,X=M/N,O=1/N,Y=L-q*U,_e=C-X*U,z=P-q*F,oe=A-X*F,ge=k-q*te,Te=H-X*te,de=ge*oe-Te*z,we=Y*Te-_e*ge,rt=z*_e-oe*Y;if(s){if(de<0||we<0||rt<0)return null}else if((de<0||we<0||rt<0)&&(de>0||we>0||rt>0))return null;const Be=de+we+rt;if(Be===0)return null;const ze=O*(de*U+we*F+rt*te);return(Be>0?ze<0:ze>0)?null:this.at(ze/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Di extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bh=new Ye,Ki=new Qr,pa=new ti,yh=new D,ma=new D,ga=new D,_a=new D,dl=new D,va=new D,Mh=new D,xa=new D;class wt extends Nt{constructor(e=new gt,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(dl.fromBufferAttribute(h,e),a?va.addScaledVector(dl,u):va.addScaledVector(dl.sub(t),u))}t.add(va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(pa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(pa,yh)===null||Ki.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(bh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){const m=d[f],g=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,S=y;x<S;x+=3){const T=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=ba(this,g,e,n,c,u,h,T,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){const b=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=ba(this,a,e,n,c,u,h,b,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){const m=d[f],g=a[m.materialIndex],b=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,S=y;x<S;x+=3){const T=x,v=x+1,M=x+2;s=ba(this,g,e,n,c,u,h,T,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=f,g=_;m<g;m+=3){const b=m,y=m+1,x=m+2;s=ba(this,a,e,n,c,u,h,b,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function v0(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Fi,o),l===null)return null;xa.copy(o),xa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:i}}function ba(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ma),i.getVertexPosition(l,ga),i.getVertexPosition(c,_a);const u=v0(i,e,t,n,ma,ga,_a,Mh);if(u){const h=new D;Pn.getBarycoord(Mh,ma,ga,_a,h),s&&(u.uv=Pn.getInterpolatedAttribute(s,o,l,c,h,new be)),r&&(u.uv1=Pn.getInterpolatedAttribute(r,o,l,c,h,new be)),a&&(u.normal=Pn.getInterpolatedAttribute(a,o,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};Pn.getNormal(ma,ga,_a,d.normal),u.face=d,u.barycoord=h}return u}const or=new Ct,Sh=new Ct,wh=new Ct,x0=new Ct,Th=new Ye,ya=new D,fl=new ti,Ah=new Ye,pl=new Qr;class b0 extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingBox.expandByPoint(ya)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ya),this.boundingSphere.expandByPoint(ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(s),e.ray.intersectsSphere(fl)!==!1&&(Ah.copy(s).invert(),pl.copy(e.ray).applyMatrix4(Ah),!(this.boundingBox!==null&&pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Sh.fromBufferAttribute(s.attributes.skinIndex,e),wh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(or.copy(t),t.set(0,0,0,0)):(or.set(t.x,t.y,t.z,1),t.set(0,0,0)),or.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=wh.getComponent(r);if(a!==0){const o=Sh.getComponent(r);Th.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(x0.copy(or).applyMatrix4(Th),a)}}return t.isVector4&&(t.w=or.w),t.applyMatrix4(this.bindMatrixInverse)}}class Zf extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ea extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,u=Vt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Eh=new Ye,y0=new Ye;class vu{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:y0;Eh.multiplyMatrices(o,t[r]),Eh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new vu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ea(t,e,e,xn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Zf),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class _n extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const vs=new Ye,Rh=new Ye,Ma=[],Ch=new On,M0=new Ye,lr=new wt,cr=new ti;class Zn extends wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,M0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),Ch.copy(e.boundingBox).applyMatrix4(vs),this.boundingBox.union(Ch)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,vs),cr.copy(e.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Rh.multiplyMatrices(n,vs),lr.matrixWorld=Rh,lr.raycast(e,Ma);for(let a=0,o=Ma.length;a<o;a++){const l=Ma[a];l.instanceId=r,l.object=this,t.push(l)}Ma.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,lu,Tn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qi=new ti,S0=new be(.5,.5),Sa=new D;class Wr{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],f=r[8],_=r[9],m=r[10],g=r[11],b=r[12],y=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,g-f,S-b).normalize(),s[1].setComponents(c+a,p+u,g+f,S+b).normalize(),s[2].setComponents(c+o,p+h,g+_,S+y).normalize(),s[3].setComponents(c-o,p-h,g-_,S-y).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,p-d,g-m,S-x).normalize();else if(s[4].setComponents(c-l,p-d,g-m,S-x).normalize(),t===Un)s[5].setComponents(c+l,p+d,g+m,S+x).normalize();else if(t===Hr)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=S0.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lh=new Ye;class xu{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wr),n[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new xu().copy(this)}}class Qn extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const lo=new D,co=new D,Ph=new Ye,ur=new Qr,wa=new ti,ml=new D,Ih=new D;class ei extends Nt{constructor(e=new gt,t=new Qn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lo.fromBufferAttribute(t,s-1),co.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lo.distanceTo(co);e.setAttribute("lineDistance",new _t(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Ph.copy(s).invert(),ur.copy(e.ray).applyMatrix4(Ph);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=p,m=f-1;_<m;_+=c){const g=u.getX(_),b=u.getX(_+1),y=Ta(this,e,ur,l,g,b,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(f-1),m=u.getX(p),g=Ta(this,e,ur,l,_,m,f-1);g&&t.push(g)}}else{const p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=p,m=f-1;_<m;_+=c){const g=Ta(this,e,ur,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Ta(this,e,ur,l,f-1,p,f-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ta(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(lo.fromBufferAttribute(o,s),co.fromBufferAttribute(o,r),t.distanceSqToSegment(lo,co,ml,Ih)>n)return;ml.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ml);if(!(c<e.near||c>e.far))return{distance:c,point:Ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Uh=new D,Dh=new D;class Ao extends ei{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uh.fromBufferAttribute(t,s),Dh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uh.distanceTo(Dh);e.setAttribute("lineDistance",new _t(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Jf extends ei{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class uo extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Nh=new Ye,Lc=new Qr,Aa=new ti,Ea=new D;class Lr extends Nt{constructor(e=new gt,t=new uo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Nh.copy(s).invert(),Lc.copy(e.ray).applyMatrix4(Nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,_=p;f<_;f++){const m=c.getX(f);Ea.fromBufferAttribute(h,m),Oh(Ea,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,_=p;f<_;f++)Ea.fromBufferAttribute(h,f),Oh(Ea,f,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oh(i,e,t,n,s,r,a){const o=Lc.distanceSqToPoint(i);if(o<t){const l=new D;Lc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class jf extends Wt{constructor(e=[],t=zs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qf extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ws extends Wt{constructor(e,t,n=jn,s,r,a,o=Vt,l=Vt,c,u=Bi,h=1){if(u!==Bi&&u!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ep extends Ws{constructor(e,t=jn,n=zs,s,r,a=Vt,o=Vt,l,c=Bi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class tp extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vi extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(h,2));function f(_,m,g,b,y,x,S,T,v,M,N){const L=x/v,C=S/M,U=x/2,P=S/2,A=T/2,F=v+1,k=M+1;let H=0,te=0;const q=new D;for(let X=0;X<k;X++){const O=X*C-P;for(let Y=0;Y<F;Y++){const _e=Y*L-U;q[_]=_e*b,q[m]=O*y,q[g]=A,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=T>0?1:-1,u.push(q.x,q.y,q.z),h.push(Y/v),h.push(1-X/M),H+=1}}for(let X=0;X<M;X++)for(let O=0;O<v;O++){const Y=d+O+F*X,_e=d+O+F*(X+1),z=d+(O+1)+F*(X+1),oe=d+(O+1)+F*X;l.push(Y,_e,oe),l.push(_e,z,oe),te+=6}o.addGroup(p,te,N),p+=te,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ss extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let f=0;const _=[],m=n/2;let g=0;b(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(p,2));function b(){const x=new D,S=new D;let T=0;const v=(t-e)/n;for(let M=0;M<=r;M++){const N=[],L=M/r,C=L*(t-e)+e;for(let U=0;U<=s;U++){const P=U/s,A=P*l+o,F=Math.sin(A),k=Math.cos(A);S.x=C*F,S.y=-L*n+m,S.z=C*k,h.push(S.x,S.y,S.z),x.set(F,v,k).normalize(),d.push(x.x,x.y,x.z),p.push(P,1-L),N.push(f++)}_.push(N)}for(let M=0;M<s;M++)for(let N=0;N<r;N++){const L=_[N][M],C=_[N+1][M],U=_[N+1][M+1],P=_[N][M+1];(e>0||N!==0)&&(u.push(L,C,P),T+=3),(t>0||N!==r-1)&&(u.push(C,U,P),T+=3)}c.addGroup(g,T,0),g+=T}function y(x){const S=f,T=new be,v=new D;let M=0;const N=x===!0?e:t,L=x===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*L,0),d.push(0,L,0),p.push(.5,.5),f++;const C=f;for(let U=0;U<=s;U++){const A=U/s*l+o,F=Math.cos(A),k=Math.sin(A);v.x=N*k,v.y=m*L,v.z=N*F,h.push(v.x,v.y,v.z),d.push(0,L,0),T.x=F*.5+.5,T.y=k*.5*L+.5,p.push(T.x,T.y),f++}for(let U=0;U<s;U++){const P=S+U,A=C+U;x===!0?u.push(A,A+1,P):u.push(A+1,A,P),M+=3}c.addGroup(g,M,x===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Eo extends ss{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Eo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],d=n[s+1]-u,p=(a-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],a=[],o=new D,l=new Ye;for(let p=0;p<=e;p++){const f=p/e;s[p]=this.getTangentAt(f,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const f=Math.acos(et(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(et(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class bu extends ni{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class w0 extends bu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let d=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Fh=new D,Bh=new D,gl=new yu,_l=new yu,vl=new yu;class T0 extends ni{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Bh.subVectors(s[0],s[1]).add(s[0]),c=Bh);const h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Fh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fh),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let f=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);_<1e-4&&(_=1),f<1e-4&&(f=_),m<1e-4&&(m=_),gl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,f,_,m),_l.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,f,_,m),vl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,f,_,m)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),_l.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),vl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(gl.calc(l),_l.calc(l),vl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kh(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function A0(i,e){const t=1-i;return t*t*e}function E0(i,e){return 2*(1-i)*i*e}function R0(i,e){return i*i*e}function Pr(i,e,t,n){return A0(i,e)+E0(i,t)+R0(i,n)}function C0(i,e){const t=1-i;return t*t*t*e}function L0(i,e){const t=1-i;return 3*t*t*i*e}function P0(i,e){return 3*(1-i)*i*i*e}function I0(i,e){return i*i*i*e}function Ir(i,e,t,n,s){return C0(i,e)+L0(i,t)+P0(i,n)+I0(i,s)}class np extends ni{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class U0 extends ni{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y),Ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ip extends ni{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class D0 extends ni{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sp extends ni{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pr(e,s.x,r.x,a.x),Pr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class N0 extends ni{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Pr(e,s.x,r.x,a.x),Pr(e,s.y,r.y,a.y),Pr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rp extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(kh(o,l.x,c.x,u.x,h.x),kh(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new be().fromArray(s))}return this}}var Pc=Object.freeze({__proto__:null,ArcCurve:w0,CatmullRomCurve3:T0,CubicBezierCurve:np,CubicBezierCurve3:U0,EllipseCurve:bu,LineCurve:ip,LineCurve3:D0,QuadraticBezierCurve:sp,QuadraticBezierCurve3:N0,SplineCurve:rp});class O0 extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Pc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class zh extends O0{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ip(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new sp(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new np(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new rp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new bu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ro extends zh{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new zh().fromJSON(s))}return this}}function F0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=ap(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=H0(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let d=t;d<s;d+=t){const p=i[d],f=i[d+1];p<o&&(o=p),f<l&&(l=f),p>u&&(u=p),f>h&&(h=f)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Xr(r,a,t,o,l,c,0),a}function ap(i,e,t,n,s){let r;if(s===Q0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Gh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Gh(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(qr(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xs(t,t.next)||Dt(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&q0(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?k0(i,n,s,r):B0(i)){e.push(l.i,i.i,c.i),qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=z0(rs(i),e),Xr(i,e,t,n,s,r,2)):a===2&&G0(i,e,t,n,s,r):Xr(rs(i),e,t,n,s,r,1);break}}}function B0(i){const e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c);let f=n.next;for(;f!==e;){if(f.x>=u&&f.x<=d&&f.y>=h&&f.y<=p&&Mr(s,o,r,l,a,c,f.x,f.y)&&Dt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function k0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Dt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,d=a.y,p=Math.min(o,l,c),f=Math.min(u,h,d),_=Math.max(o,l,c),m=Math.max(u,h,d),g=Ic(p,f,e,t,n),b=Ic(_,m,e,t,n);let y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=b;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==s&&y!==a&&Mr(o,u,l,h,c,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=f&&x.y<=m&&x!==s&&x!==a&&Mr(o,u,l,h,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=_&&y.y>=f&&y.y<=m&&y!==s&&y!==a&&Mr(o,u,l,h,c,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=b;){if(x.x>=p&&x.x<=_&&x.y>=f&&x.y<=m&&x!==s&&x!==a&&Mr(o,u,l,h,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function z0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Xs(n,s)&&lp(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),qr(t),qr(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function G0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Z0(a,o)){let l=cp(a,o);a=rs(a,a.next),l=rs(l,l.next),Xr(a,e,t,n,s,r,0),Xr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function H0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=ap(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Y0(c))}s.sort(V0);for(let r=0;r<s.length;r++)t=W0(s[r],t);return t}function V0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function W0(i,e){const t=X0(i,e);if(!t)return e;const n=cp(t,i);return rs(n,n.next),rs(t,t.next)}function X0(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Xs(i,t))return t;do{if(Xs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&op(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&K0(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function K0(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function q0(i,e,t,n){let s=i;do s.z===0&&(s.z=Ic(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ic(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Y0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function op(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Mr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&op(i,e,t,n,s,r,a,o)}function Z0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!J0(i,e)&&(Kr(i,e)&&Kr(e,i)&&j0(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Xs(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xs(i,e){return i.x===e.x&&i.y===e.y}function lp(i,e,t,n){const s=Ca(Dt(i,e,t)),r=Ca(Dt(i,e,n)),a=Ca(Dt(t,n,i)),o=Ca(Dt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ra(i,t,e)||r===0&&Ra(i,n,e)||a===0&&Ra(t,i,n)||o===0&&Ra(t,e,n))}function Ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ca(i){return i>0?1:i<0?-1:0}function J0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function j0(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cp(i,e){const t=Uc(i.i,i.x,i.y),n=Uc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Gh(i,e,t,n){const s=Uc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class e_{static triangulate(e,t,n=2){return F0(e,t,n)}}class es{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return es.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Hh(e),Vh(n,e);let a=e.length;t.forEach(Hh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vh(n,t[l]);const o=e_.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Hh(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ta extends gt{constructor(e=new Ro([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:t_;let y,x=!1,S,T,v,M;if(g){y=g.getSpacedPoints(u),x=!0,d=!1;const G=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,G),T=new D,v=new D,M=new D}d||(m=0,p=0,f=0,_=0);const N=o.extractPoints(c);let L=N.shape;const C=N.holes;if(!es.isClockWise(L)){L=L.reverse();for(let G=0,$=C.length;G<$;G++){const ae=C[G];es.isClockWise(ae)&&(C[G]=ae.reverse())}}function P(G){const ae=10000000000000001e-36;let fe=G[0];for(let me=1;me<=G.length;me++){const qe=me%G.length,Fe=G[qe],it=Fe.x-fe.x,at=Fe.y-fe.y,ut=it*it+at*at,K=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(fe.x),Math.abs(fe.y)),At=ae*K*K;if(ut<=At){G.splice(qe,1),me--;continue}fe=Fe}}P(L),C.forEach(P);const A=C.length,F=L;for(let G=0;G<A;G++){const $=C[G];L=L.concat($)}function k(G,$,ae){return $||je("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector($,ae)}const H=L.length;function te(G,$,ae){let fe,me,qe;const Fe=G.x-$.x,it=G.y-$.y,at=ae.x-G.x,ut=ae.y-G.y,K=Fe*Fe+it*it,At=Fe*ut-it*at;if(Math.abs(At)>Number.EPSILON){const tt=Math.sqrt(K),vt=Math.sqrt(at*at+ut*ut),V=$.x-it/tt,ce=$.y+Fe/tt,he=ae.x-ut/vt,Le=ae.y+at/vt,I=((he-V)*ut-(Le-ce)*at)/(Fe*ut-it*at);fe=V+Fe*I-G.x,me=ce+it*I-G.y;const w=fe*fe+me*me;if(w<=2)return new be(fe,me);qe=Math.sqrt(w/2)}else{let tt=!1;Fe>Number.EPSILON?at>Number.EPSILON&&(tt=!0):Fe<-Number.EPSILON?at<-Number.EPSILON&&(tt=!0):Math.sign(it)===Math.sign(ut)&&(tt=!0),tt?(fe=-it,me=Fe,qe=Math.sqrt(K)):(fe=Fe,me=it,qe=Math.sqrt(K/2))}return new be(fe/qe,me/qe)}const q=[];for(let G=0,$=F.length,ae=$-1,fe=G+1;G<$;G++,ae++,fe++)ae===$&&(ae=0),fe===$&&(fe=0),q[G]=te(F[G],F[ae],F[fe]);const X=[];let O,Y=q.concat();for(let G=0,$=A;G<$;G++){const ae=C[G];O=[];for(let fe=0,me=ae.length,qe=me-1,Fe=fe+1;fe<me;fe++,qe++,Fe++)qe===me&&(qe=0),Fe===me&&(Fe=0),O[fe]=te(ae[fe],ae[qe],ae[Fe]);X.push(O),Y=Y.concat(O)}let _e;if(m===0)_e=es.triangulateShape(F,C);else{const G=[],$=[];for(let ae=0;ae<m;ae++){const fe=ae/m,me=p*Math.cos(fe*Math.PI/2),qe=f*Math.sin(fe*Math.PI/2)+_;for(let Fe=0,it=F.length;Fe<it;Fe++){const at=k(F[Fe],q[Fe],qe);we(at.x,at.y,-me),fe===0&&G.push(at)}for(let Fe=0,it=A;Fe<it;Fe++){const at=C[Fe];O=X[Fe];const ut=[];for(let K=0,At=at.length;K<At;K++){const tt=k(at[K],O[K],qe);we(tt.x,tt.y,-me),fe===0&&ut.push(tt)}fe===0&&$.push(ut)}}_e=es.triangulateShape(G,$)}const z=_e.length,oe=f+_;for(let G=0;G<H;G++){const $=d?k(L[G],Y[G],oe):L[G];x?(v.copy(S.normals[0]).multiplyScalar($.x),T.copy(S.binormals[0]).multiplyScalar($.y),M.copy(y[0]).add(v).add(T),we(M.x,M.y,M.z)):we($.x,$.y,0)}for(let G=1;G<=u;G++)for(let $=0;$<H;$++){const ae=d?k(L[$],Y[$],oe):L[$];x?(v.copy(S.normals[G]).multiplyScalar(ae.x),T.copy(S.binormals[G]).multiplyScalar(ae.y),M.copy(y[G]).add(v).add(T),we(M.x,M.y,M.z)):we(ae.x,ae.y,h/u*G)}for(let G=m-1;G>=0;G--){const $=G/m,ae=p*Math.cos($*Math.PI/2),fe=f*Math.sin($*Math.PI/2)+_;for(let me=0,qe=F.length;me<qe;me++){const Fe=k(F[me],q[me],fe);we(Fe.x,Fe.y,h+ae)}for(let me=0,qe=C.length;me<qe;me++){const Fe=C[me];O=X[me];for(let it=0,at=Fe.length;it<at;it++){const ut=k(Fe[it],O[it],fe);x?we(ut.x,ut.y+y[u-1].y,y[u-1].x+ae):we(ut.x,ut.y,h+ae)}}}ge(),Te();function ge(){const G=s.length/3;if(d){let $=0,ae=H*$;for(let fe=0;fe<z;fe++){const me=_e[fe];rt(me[2]+ae,me[1]+ae,me[0]+ae)}$=u+m*2,ae=H*$;for(let fe=0;fe<z;fe++){const me=_e[fe];rt(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let $=0;$<z;$++){const ae=_e[$];rt(ae[2],ae[1],ae[0])}for(let $=0;$<z;$++){const ae=_e[$];rt(ae[0]+H*u,ae[1]+H*u,ae[2]+H*u)}}n.addGroup(G,s.length/3-G,0)}function Te(){const G=s.length/3;let $=0;de(F,$),$+=F.length;for(let ae=0,fe=C.length;ae<fe;ae++){const me=C[ae];de(me,$),$+=me.length}n.addGroup(G,s.length/3-G,1)}function de(G,$){let ae=G.length;for(;--ae>=0;){const fe=ae;let me=ae-1;me<0&&(me=G.length-1);for(let qe=0,Fe=u+m*2;qe<Fe;qe++){const it=H*qe,at=H*(qe+1),ut=$+fe+it,K=$+me+it,At=$+me+at,tt=$+fe+at;Be(ut,K,At,tt)}}}function we(G,$,ae){l.push(G),l.push($),l.push(ae)}function rt(G,$,ae){ze(G),ze($),ze(ae);const fe=s.length/3,me=b.generateTopUV(n,s,fe-3,fe-2,fe-1);Oe(me[0]),Oe(me[1]),Oe(me[2])}function Be(G,$,ae,fe){ze(G),ze($),ze(fe),ze($),ze(ae),ze(fe);const me=s.length/3,qe=b.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);Oe(qe[0]),Oe(qe[1]),Oe(qe[3]),Oe(qe[1]),Oe(qe[2]),Oe(qe[3])}function ze(G){s.push(l[G*3+0]),s.push(l[G*3+1]),s.push(l[G*3+2])}function Oe(G){r.push(G.x),r.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n_(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pc[s.type]().fromJSON(s)),new ta(n,e.options)}}const t_={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],p=e[s*3+1],f=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-h),new be(d,1-f),new be(_,1-g)]:[new be(o,1-l),new be(u,1-h),new be(p,1-f),new be(m,1-g)]}};function n_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Dn extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],f=[],_=[],m=[];for(let g=0;g<u;g++){const b=g*d-a;for(let y=0;y<c;y++){const x=y*h-r;f.push(x,-b,0),_.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<o;b++){const y=b+c*g,x=b+c*(g+1),S=b+1+c*(g+1),T=b+1+c*g;p.push(y,x,T),p.push(x,S,T)}this.setIndex(p),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Vw extends gt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,s=new D,r=new D;if(e.index!==null){const a=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const h=l[c],d=h.start,p=h.count;for(let f=d,_=d+p;f<_;f+=3)for(let m=0;m<3;m++){const g=o.getX(f+m),b=o.getX(f+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,b),Wh(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{const a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const u=3*o+c,h=3*o+(c+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,h),Wh(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new _t(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function Wh(i,e,t){const n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function Ks(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Xh(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Xh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=Ks(i[t]);for(const s in n)e[s]=n[s]}return e}function Xh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function i_(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function up(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const $r={clone:Ks,merge:on};var s_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bt extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s_,this.fragmentShader=r_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=i_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class hp extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mu extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fn extends Mu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class a_ extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class o_ extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class l_ extends Qn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Li(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function c_(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Kh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function u_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Zs{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class h_ extends Zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=e,o=2*t-n;break;case sh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=e,l=2*n-t;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),_=f*f,m=_*f,g=-d*m+2*d*_-d*f,b=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*_+.5*f,x=p*m-p*_;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+b*a[c+S]+y*a[l+S]+x*a[h+S];return r}}class d_ extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class f_ extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class p_ extends Zs{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const f=(n-t)/(s-t),_=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*f;return r}const d=o*2,p=e-1;for(let f=0;f!==o;++f){const _=a[c+f],m=a[l+f],g=p*d+f*2,b=h[g],y=h[g+1],x=e*d+f*2,S=u[x],T=u[x+1],v=g_(n,t,b,S,s);r[f]=dp(v,_,y,T,m)}return r}}function dp(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function m_(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function g_(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=dp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=m_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Bn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sr(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new f_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new d_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new h_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new p_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Gr:t=this.InterpolantFactoryMethodLinear;break;case Xo:t=this.InterpolantFactoryMethodSmooth;break;case th:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Xo;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sr(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sr(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ig(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){const _=t[h+f];if(_!==t[d+f]||_!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Gr;class Js extends Bn{constructor(e,t,n){super(e,t,n)}}Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=zr;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class fp extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}fp.prototype.ValueTypeName="color";class Yr extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}Yr.prototype.ValueTypeName="number";class __ extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Zr extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new __(this.times,this.values,this.getValueSize(),e)}}Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class js extends Bn{constructor(e,t,n){super(e,t,n)}}js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=zr;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;class ho extends Bn{constructor(e,t,n,s){super(e,t,n,s)}}ho.prototype.ValueTypeName="vector";class v_{constructor(e="",t=-1,n=[],s=bg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(b_(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Bn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=c_(l);l=Kh(l,1,u),c=Kh(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Yr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function x_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yr;case"vector":case"vector2":case"vector3":case"vector4":return ho;case"color":return fp;case"quaternion":return Zr;case"bool":case"boolean":return Js;case"string":return js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function b_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=x_(i.type);if(i.times===void 0){const n=[],s=[];u_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Sr(i.settings)&&(t.settings={inTangents:Li(i.settings.inTangents,Float32Array),outTangents:Li(i.settings.outTangents,Float32Array)}),t}const di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class y_{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],f=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const M_=new y_;class Qs{constructor(e){this.manager=e!==void 0?e:M_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class S_ extends Error{constructor(e,t){super(e),this.response=t}}class pp extends Qs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ci[e]!==void 0){ci[e].push({onLoad:t,onProgress:n,onError:s});return}ci[e]=[],ci[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ci[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0;let _=0;const m=new ReadableStream({start(g){b();function b(){h.read().then(({done:y,value:x})=>{if(y)g.close();else{_+=x.byteLength;const S=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:p});for(let T=0,v=u.length;T<v;T++){const M=u[T];M.onProgress&&M.onProgress(S)}g.enqueue(x),b()}},y=>{g.error(y)})}}});return new Response(m)}else throw new S_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{di.add(`file:${e}`,c);const u=ci[e];delete ci[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=ci[e];if(u===void 0)throw this.manager.itemError(e),c;delete ci[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const xs=new WeakMap;class w_ extends Qs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=xs.get(a);h===void 0&&(h=[],xs.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Vr("img");function l(){u(),t&&t(this);const h=xs.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}xs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),di.remove(`image:${e}`);const d=xs.get(this)||[];for(let p=0;p<d.length;p++){const f=d[p];f.onError&&f.onError(h)}xs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class mp extends Qs{constructor(e){super(e)}load(e,t,n,s){const r=new Wt,a=new w_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Su extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const xl=new Ye,Zh=new D,Jh=new D;class wu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const La=new D,Pa=new An,kn=new D;class gp extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(La,Pa,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Pa,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(La,Pa,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Pa,kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wi=new D,jh=new be,Qh=new be;class sn extends gp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Qh),t.subVectors(Qh,jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class T_ extends wu{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class A_ extends Su{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new T_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class E_ extends wu{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0}}class R_ extends Su{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new E_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class er extends gp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class C_ extends wu{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class L_ extends Su{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new C_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ur{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ww extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const bl=new WeakMap;class P_ extends Qs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{bl.has(a)===!0?(s&&s(bl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),bl.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const bs=-90,ys=1;class Dc extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(bs,ys,e,t);s.layers=this.layers,this.add(s);const r=new sn(bs,ys,e,t);r.layers=this.layers,this.add(r);const a=new sn(bs,ys,e,t);a.layers=this.layers,this.add(a);const o=new sn(bs,ys,e,t);o.layers=this.layers,this.add(o);const l=new sn(bs,ys,e,t);l.layers=this.layers,this.add(l);const c=new sn(bs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class I_ extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Tu="\\[\\]\\.:\\/",U_=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",D_="[^"+Tu.replace("\\.","")+"]",N_=/((?:WC+[\/:])*)/.source.replace("WC",Au),O_=/(WCOD+)?/.source.replace("WCOD",D_),F_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),B_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),k_=new RegExp("^"+N_+O_+F_+B_+"$"),z_=["material","materials","bones","map"];class G_{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U_,"")}static parseTrackName(e){const t=k_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);z_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=G_;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Xw extends Yf{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const ed=new Ye;class _p{constructor(e,t,n=0,s=1/0){this.ray=new Qr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return Nc(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Nc(e[s],this,n,t);return n.sort(td),n}}function td(i,e){return i.distance-e.distance}function Nc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Nc(r[a],e,t,!0)}}const nd=new D,Ia=new D,Ms=new D,Ss=new D,yl=new D,H_=new D,V_=new D;class Kw{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){nd.subVectors(e,this.start),Ia.subVectors(this.end,this.start);const n=Ia.dot(Ia);if(n===0)return 0;let r=Ia.dot(nd)/n;return t&&(r=et(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=H_,n=V_){const s=10000000000000001e-32;let r,a;const o=this.start,l=e.start,c=this.end,u=e.end;Ms.subVectors(c,o),Ss.subVectors(u,l),yl.subVectors(o,l);const h=Ms.dot(Ms),d=Ss.dot(Ss),p=Ss.dot(yl);if(h<=s&&d<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(h<=s)r=0,a=p/d,a=et(a,0,1);else{const f=Ms.dot(yl);if(d<=s)a=0,r=et(-f/h,0,1);else{const _=Ms.dot(Ss),m=h*d-_*_;m!==0?r=et((_*p-f*d)/m,0,1):r=0,a=(_*r+p)/d,a<0?(a=0,r=et(-f/h,0,1)):a>1&&(a=1,r=et((_-f)/h,0,1))}}return t.copy(o).addScaledVector(Ms,r),n.copy(l).addScaledVector(Ss,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}function id(i,e,t,n){const s=W_(n);switch(t){case Nf:return i*e;case lu:return i*e/s.components*s.byteLength;case cu:return i*e/s.components*s.byteLength;case is:return i*e*2/s.components*s.byteLength;case uu:return i*e*2/s.components*s.byteLength;case Of:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case hu:return i*e*4/s.components*s.byteLength;case Ka:case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:case rc:case ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:case so:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mc:case Sc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ro:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W_(i){switch(i){case gn:case Pf:return{byteLength:1,components:1};case kr:case If:case ln:return{byteLength:2,components:1};case wo:case ou:return{byteLength:2,components:4};case jn:case au:case Tn:return{byteLength:4,components:1};case Uf:case Df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);function vp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function X_(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<h.length;p++){const f=h[d],_=h[p];_.start<=f.start+f.count+1?f.count=Math.max(f.count,_.start+_.count-f.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,f=h.length;p<f;p++){const _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var K_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q_=`#ifdef USE_ALPHAHASH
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
#endif`,$_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Iv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Fv=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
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
#endif`,Vv=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wv=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tx=`#if defined( USE_POINTS_UV )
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
#endif`,nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ix=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,px=`#ifdef USE_NORMALMAP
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
#endif`,mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ex=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ix=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`#include <common>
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
}`,jx=`#if DEPTH_PACKING == 3200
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
}`,Qx=`#define DISTANCE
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
}`,eb=`#define DISTANCE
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`uniform float scale;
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
}`,sb=`uniform vec3 diffuse;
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
}`,rb=`#include <common>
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#define LAMBERT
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
}`,lb=`#define LAMBERT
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
}`,cb=`#define MATCAP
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
}`,ub=`#define MATCAP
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
}`,hb=`#define NORMAL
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
}`,db=`#define NORMAL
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
}`,fb=`#define PHONG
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
}`,pb=`#define PHONG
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
}`,mb=`#define STANDARD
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
}`,gb=`#define STANDARD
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
}`,_b=`#define TOON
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
}`,vb=`#define TOON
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
}`,xb=`uniform float size;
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
}`,bb=`uniform vec3 diffuse;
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
}`,yb=`#include <common>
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
}`,Mb=`uniform vec3 color;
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
}`,Sb=`uniform float rotation;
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
}`,wb=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:K_,alphahash_pars_fragment:q_,alphamap_fragment:$_,alphamap_pars_fragment:Y_,alphatest_fragment:Z_,alphatest_pars_fragment:J_,aomap_fragment:j_,aomap_pars_fragment:Q_,batching_pars_vertex:ev,batching_vertex:tv,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:av,clipping_planes_fragment:ov,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:uv,color_fragment:hv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:_v,displacementmap_vertex:vv,emissivemap_fragment:xv,emissivemap_pars_fragment:bv,colorspace_fragment:yv,colorspace_pars_fragment:Mv,envmap_fragment:Sv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:Fv,envmap_vertex:Ev,fog_vertex:Rv,fog_pars_vertex:Cv,fog_fragment:Lv,fog_pars_fragment:Pv,gradientmap_pars_fragment:Iv,lightmap_pars_fragment:Uv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Ov,lights_toon_fragment:Bv,lights_toon_pars_fragment:kv,lights_phong_fragment:zv,lights_phong_pars_fragment:Gv,lights_physical_fragment:Hv,lights_physical_pars_fragment:Vv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:Kv,lightprobes_pars_fragment:qv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Yv,logdepthbuf_pars_vertex:Zv,logdepthbuf_vertex:Jv,map_fragment:jv,map_pars_fragment:Qv,map_particle_fragment:ex,map_particle_pars_fragment:tx,metalnessmap_fragment:nx,metalnessmap_pars_fragment:ix,morphinstance_vertex:sx,morphcolor_vertex:rx,morphnormal_vertex:ax,morphtarget_pars_vertex:ox,morphtarget_vertex:lx,normal_fragment_begin:cx,normal_fragment_maps:ux,normal_pars_fragment:hx,normal_pars_vertex:dx,normal_vertex:fx,normalmap_pars_fragment:px,clearcoat_normal_fragment_begin:mx,clearcoat_normal_fragment_maps:gx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:vx,opaque_fragment:xx,packing:bx,premultiplied_alpha_fragment:yx,project_vertex:Mx,dithering_fragment:Sx,dithering_pars_fragment:wx,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Ex,shadowmap_pars_vertex:Rx,shadowmap_vertex:Cx,shadowmask_pars_fragment:Lx,skinbase_vertex:Px,skinning_pars_vertex:Ix,skinning_vertex:Ux,skinnormal_vertex:Dx,specularmap_fragment:Nx,specularmap_pars_fragment:Ox,tonemapping_fragment:Fx,tonemapping_pars_fragment:Bx,transmission_fragment:kx,transmission_pars_fragment:zx,uv_pars_fragment:Gx,uv_pars_vertex:Hx,uv_vertex:Vx,worldpos_vertex:Wx,background_vert:Xx,background_frag:Kx,backgroundCube_vert:qx,backgroundCube_frag:$x,cube_vert:Yx,cube_frag:Zx,depth_vert:Jx,depth_frag:jx,distance_vert:Qx,distance_frag:eb,equirect_vert:tb,equirect_frag:nb,linedashed_vert:ib,linedashed_frag:sb,meshbasic_vert:rb,meshbasic_frag:ab,meshlambert_vert:ob,meshlambert_frag:lb,meshmatcap_vert:cb,meshmatcap_frag:ub,meshnormal_vert:hb,meshnormal_frag:db,meshphong_vert:fb,meshphong_frag:pb,meshphysical_vert:mb,meshphysical_frag:gb,meshtoon_vert:_b,meshtoon_frag:vb,points_vert:xb,points_frag:bb,shadow_vert:yb,shadow_frag:Mb,sprite_vert:Sb,sprite_frag:wb},Ue={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Xn={basic:{uniforms:on([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:on([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:on([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:on([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:on([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ce(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:on([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:on([Ue.points,Ue.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:on([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:on([Ue.common,Ue.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:on([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:on([Ue.sprite,Ue.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:on([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:on([Ue.lights,Ue.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Xn.physical={uniforms:on([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Ua={r:0,b:0,g:0},Tb=new Ye,xp=new st;xp.set(-1,0,0,0,1,0,0,0,1);function Ab(i,e,t,n,s,r){const a=new Ce(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){const x=b.backgroundBlurriness>0;y=e.get(y,x)}return y}function f(b){let y=!1;const x=p(b);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,y){const x=p(y);x&&x.isCubeTexture?(c===void 0&&(c=new wt(new vi(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Ks(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tb.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=ct.getTransfer(x.colorSpace)!==yt,(u!==x||h!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new wt(new Dn(2,2),new bt({name:"BackgroundMaterial",uniforms:Ks(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(Ua,up(i)),t.buffers.color.setClear(Ua.r,Ua.g,Ua.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:f,addToRenderList:_,dispose:g}}function Eb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(C,U,P,A,F){let k=!1;const H=h(C,A,P,U);r!==H&&(r=H,c(r.object)),k=p(C,A,P,F),k&&f(C,A,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,x(C,U,P,A),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function h(C,U,P,A){const F=A.wireframe===!0;let k=n[U.id];k===void 0&&(k={},n[U.id]=k);const H=C.isInstancedMesh===!0?C.id:0;let te=k[H];te===void 0&&(te={},k[H]=te);let q=te[P.id];q===void 0&&(q={},te[P.id]=q);let X=q[F];return X===void 0&&(X=d(l()),q[F]=X),X}function d(C){const U=[],P=[],A=[];for(let F=0;F<t;F++)U[F]=0,P[F]=0,A[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:A,object:C,attributes:{},index:null}}function p(C,U,P,A){const F=r.attributes,k=U.attributes;let H=0;const te=P.getAttributes();for(const q in te)if(te[q].location>=0){const O=F[q];let Y=k[q];if(Y===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),O===void 0||O.attribute!==Y||Y&&O.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==A}function f(C,U,P,A){const F={},k=U.attributes;let H=0;const te=P.getAttributes();for(const q in te)if(te[q].location>=0){let O=k[q];O===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(O=C.instanceColor));const Y={};Y.attribute=O,O&&O.data&&(Y.data=O.data),F[q]=Y,H++}r.attributes=F,r.attributesNum=H,r.index=A}function _(){const C=r.newAttributes;for(let U=0,P=C.length;U<P;U++)C[U]=0}function m(C){g(C,0)}function g(C,U){const P=r.newAttributes,A=r.enabledAttributes,F=r.attributeDivisors;P[C]=1,A[C]===0&&(i.enableVertexAttribArray(C),A[C]=1),F[C]!==U&&(i.vertexAttribDivisor(C,U),F[C]=U)}function b(){const C=r.newAttributes,U=r.enabledAttributes;for(let P=0,A=U.length;P<A;P++)U[P]!==C[P]&&(i.disableVertexAttribArray(P),U[P]=0)}function y(C,U,P,A,F,k,H){H===!0?i.vertexAttribIPointer(C,U,P,F,k):i.vertexAttribPointer(C,U,P,A,F,k)}function x(C,U,P,A){_();const F=A.attributes,k=P.getAttributes(),H=U.defaultAttributeValues;for(const te in k){const q=k[te];if(q.location>=0){let X=F[te];if(X===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(X=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(X=C.instanceColor)),X!==void 0){const O=X.normalized,Y=X.itemSize,_e=e.get(X);if(_e===void 0)continue;const z=_e.buffer,oe=_e.type,ge=_e.bytesPerElement,Te=oe===i.INT||oe===i.UNSIGNED_INT||X.gpuType===au;if(X.isInterleavedBufferAttribute){const de=X.data,we=de.isInterleavedBuffer===!0?de.stride:de.itemSize,rt=X.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Be=0;Be<q.locationSize;Be++)g(q.location+Be,de.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<q.locationSize;Be++)m(q.location+Be);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Be=0;Be<q.locationSize;Be++)y(q.location+Be,Y/q.locationSize,oe,O,we*ge,(rt+Y/q.locationSize*Be)*ge,Te)}else{if(X.isInstancedBufferAttribute){for(let de=0;de<q.locationSize;de++)g(q.location+de,X.meshPerAttribute);C.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let de=0;de<q.locationSize;de++)m(q.location+de);i.bindBuffer(i.ARRAY_BUFFER,z);for(let de=0;de<q.locationSize;de++)y(q.location+de,Y/q.locationSize,oe,O,Y*ge,Y/q.locationSize*de*ge,Te)}}else if(H!==void 0){const O=H[te];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(q.location,O);break;case 3:i.vertexAttrib3fv(q.location,O);break;case 4:i.vertexAttrib4fv(q.location,O);break;default:i.vertexAttrib1fv(q.location,O)}}}}b()}function S(){N();for(const C in n){const U=n[C];for(const P in U){const A=U[P];for(const F in A){const k=A[F];for(const H in k)u(k[H].object),delete k[H];delete A[F]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;const U=n[C.id];for(const P in U){const A=U[P];for(const F in A){const k=A[F];for(const H in k)u(k[H].object),delete k[H];delete A[F]}}delete n[C.id]}function v(C){for(const U in n){const P=n[U];for(const A in P){const F=P[A];if(F[C.id]===void 0)continue;const k=F[C.id];for(const H in k)u(k[H].object),delete k[H];delete F[C.id]}}}function M(C){for(const U in n){const P=n[U],A=C.isInstancedMesh===!0?C.id:0,F=P[A];if(F!==void 0){for(const k in F){const H=F[k];for(const te in H)u(H[te].object),delete H[te];delete F[k]}delete P[A],Object.keys(P).length===0&&delete n[U]}}}function N(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Rb(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Cb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==xn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const M=v===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==gn&&v!==Tn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,maxSamples:S,samples:T}}function Lb(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new hi,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const f=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||f===null||f.length===0||r&&!m)r?u(null):c();else{const b=r?0:n,y=b*4;let x=g.clippingState||null;l.value=x,x=u(f,d,y,p);for(let S=0;S!==y;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,f){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,f!==!0||m===null){const g=p+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,x=p;y!==_;++y,x+=4)a.copy(h[y]).applyMatrix4(b,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Eu extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ts});r.uniforms.tEquirect.value=t;const a=new wt(s,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Yt),new Dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const sd=256,Pb=3,Ib=20,bp=256,yp=16,Ub=3,Db=new D,Nb=new Ce;class fo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dc(1,10,null),this._boxMesh=new wt(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Db}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Nb));const m=new Dc(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sd,Wf(e))}_fromTexture(e,t){e.mapping===zs||e.mapping===Br?this._setSize(e.image.length===0?sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=rd(e,!1,!1),n=Math.log2(e)-Pb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zs||e.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=od()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ob(),this._integrationMaterial=Fb());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yp);for(let a=0;a<=n;a++){const o=fo.lodToRoughness(a,n);if(a>n-Ub)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(bp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bb());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function rd(i,e,t){return new Eu(i,{minFilter:In,generateMipmaps:e,type:ln,colorSpace:yn,depthBuffer:t})}function na(i,e,t){return new bt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:fn,blending:ts,depthTest:!1,depthWrite:!1})}function Ob(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function Fb(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function Bb(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ib}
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
	`)}function ad(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===Vo||p===Wo)if(e.has(d)){const f=e.get(d).texture;return o(f,d.mapping)}else{const f=d.image;if(f&&f.height>0){const _=new Eu(f.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,f=p===Vo||p===Wo,_=p===zs||p===Br;if(f||_){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new fo(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return f&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new fo(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,p){return p===Vo?d.mapping=zs:p===Wo&&(d.mapping=Br),d}function l(d){let p=0;const f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function c(d){const p=d.target;p.removeEventListener("dispose",c);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zb(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function Gb(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);const _=r.get(f);_&&(e.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(f){const _=f.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(f){const _=f.index,m=f.attributes.position;let g=0;if(m===void 0)return;const b=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?$f:qf,x=new y(Math.ceil(b/3)*6,1),S=x.array;if(_!==null){const v=_.array;g=_.version;for(let M=0,N=0;M<b;M+=3){const L=v[M+0],C=v[M+1],U=v[M+2];S[N++]=L,S[N++]=C,S[N++]=C,S[N++]=U,S[N++]=U,S[N++]=L}}else{g=m.version;for(let v=0,M=0;v<b;v+=3){const N=v+0,L=v+1,C=v+2;S[M++]=N,S[M++]=L,S[M++]=L,S[M++]=C,S[M++]=C,S[M++]=N}}x.version=g;const T=r.get(f);T&&e.remove(T),r.set(f,x)}function d(f){const _=r.get(f);if(_){const m=f.index;m!==null&&_.version<m.version&&h(f)}else h(f);return r.get(f)}function p(){for(const f in s){const _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Hb(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Vb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Wb(i,e,t){const n=new WeakMap,s=new Ct;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),f===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,S=1;x>e.maxTextureSize&&(S=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*S*4*h),v=new Xf(T,x,S,h);v.type=Tn,v.needsUpdate=!0;const M=y*4;for(let L=0;L<h;L++){const C=m[L],U=g[L],P=b[L],A=x*S*4*L;for(let F=0;F<C.count;F++){const k=F*M;p===!0&&(s.fromBufferAttribute(C,F),T[A+k+0]=s.x,T[A+k+1]=s.y,T[A+k+2]=s.z,T[A+k+3]=0),f===!0&&(s.fromBufferAttribute(U,F),T[A+k+4]=s.x,T[A+k+5]=s.y,T[A+k+6]=s.z,T[A+k+7]=0),_===!0&&(s.fromBufferAttribute(P,F),T[A+k+8]=s.x,T[A+k+9]=s.y,T[A+k+10]=s.z,T[A+k+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new be(x,S)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xb(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Kb={[Qc]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[su]:"AGX_TONE_MAPPING",[ru]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function qb(i,e,t,n,s,r){const a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new gt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));const h=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new wt(u,h),p=new er(-1,1,1,-1,0,1);let f=null,_=null,m=!1,g,b=null,y=[],x=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let v=0;v<y.length;v++){const M=y[v];M.setSize&&M.setSize(S,T)}},this.setEffects=function(S){y=S,x=y.length>0&&y[0].isRenderPass===!0;const T=a.width,v=a.height;y.length>0&&o===null&&(o=new cn(T,v,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new cn(T,v,{type:ln,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&y.some(N=>N.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ws(T,v),r===!0&&(c.format=Ui,c.type=Hs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let N=0;N<y.length;N++){const L=y[N];L.setSize&&L.setSize(T,v),M&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===fi&&y.length===0)return!1;if(b=T,T!==null){const v=T.width,M=T.height;(a.width!==v||a.height!==M)&&this.setSize(v,M)}return x===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=fi,!0},this.hasRenderPass=function(){return x},this.end=function(S,T){S.toneMapping=g,m=!0;let v=a,M=o;for(let N=0;N<y.length;N++){const L=y[N];L.enabled!==!1&&(L.render(S,M,v,T),L.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(f!==S.outputColorSpace||_!==S.toneMapping){f=S.outputColorSpace,_=S.toneMapping,h.defines={},ct.getTransfer(f)===yt&&(h.defines.SRGB_TRANSFER="");const N=Kb[_];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(b),S.render(d,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Mp=new Wt,Sp=new Ws(1,1),wp=new ep(1),Tp=new Xf,Ap=new i0,Ep=new jf,ld=[],cd=[],ud=new Float32Array(16),hd=new Float32Array(9),dd=new Float32Array(4);function tr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Co(i,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $b(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Zb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function Jb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function jb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;dd.set(n),i.uniformMatrix2fv(this.addr,!1,dd),Kt(t,n)}}function Qb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),Kt(t,n)}}function ey(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Xt(t,n))return;ud.set(n),i.uniformMatrix4fv(this.addr,!1,ud),Kt(t,n)}}function ty(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ny(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function iy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function sy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function ry(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ay(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function oy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function ly(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Lo(i){return i.version===0&&(i.compareFunction=Gf,i.needsUpdate=!0),i}function cy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Lo(Sp):r=Mp,t.setTexture2D(e||r,s)}function uy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function hy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Lo(wp):r=Ep,t.setTextureCube(e||r,s)}function dy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tp,s)}function fy(i){switch(i){case 5126:return $b;case 35664:return Yb;case 35665:return Zb;case 35666:return Jb;case 35674:return jb;case 35675:return Qb;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return hy;case 36289:case 36303:case 36311:case 36292:return dy}}function py(i,e){i.uniform1fv(this.addr,e)}function my(i,e){const t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function gy(i,e){const t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function _y(i,e){const t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function vy(i,e){const t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xy(i,e){const t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function by(i,e){const t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yy(i,e){i.uniform1iv(this.addr,e)}function My(i,e){i.uniform2iv(this.addr,e)}function Sy(i,e){i.uniform3iv(this.addr,e)}function wy(i,e){i.uniform4iv(this.addr,e)}function Ty(i,e){i.uniform1uiv(this.addr,e)}function Ay(i,e){i.uniform2uiv(this.addr,e)}function Ey(i,e){i.uniform3uiv(this.addr,e)}function Ry(i,e){i.uniform4uiv(this.addr,e)}function Cy(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Lo(Sp):a=Mp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ly(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ap,r[a])}function Py(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Lo(wp):a=Ep;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Iy(i,e,t){const n=this.cache,s=e.length,r=Co(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tp,r[a])}function Uy(i){switch(i){case 5126:return py;case 35664:return my;case 35665:return gy;case 35666:return _y;case 35674:return vy;case 35675:return xy;case 35676:return by;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return Sy;case 35669:case 35673:return wy;case 5125:return Ty;case 36294:return Ay;case 36295:return Ey;case 36296:return Ry;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Iy}}class Dy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fy(t.type)}}class Ny{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uy(t.type)}}class Oy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ml=/(\w+)(\])?(\[|\.)?/g;function fd(i,e){i.seq.push(e),i.map[e.id]=e}function Fy(i,e,t){const n=i.name,s=n.length;for(Ml.lastIndex=0;;){const r=Ml.exec(n),a=Ml.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(t,c===void 0?new Dy(o,i,e):new Ny(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Oy(o),fd(t,h)),t=h}}}class Za{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Fy(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function pd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const By=37297;let ky=0;function zy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const md=new st;function Gy(i){ct._getMatrix(md,ct.workingColorSpace,i);const e=`mat3( ${md.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ao:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zy(i.getShaderSource(e),o)}else return r}function Hy(i,e){const t=Gy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Vy={[Qc]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[nu]:"ACESFilmic",[su]:"AgX",[ru]:"Neutral",[iu]:"Custom"};function Wy(i,e){const t=Vy[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Da=new D;function Xy(){ct.getLuminanceCoefficients(Da);const i=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function qy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $y(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wr(i){return i!==""}function _d(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(Yy,Zy)}function Zy(i,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oc(t)}const Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(Jy,jy)}function jy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Qy={[Wa]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function eM(i){return Qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tM={[Br]:"ENVMAP_MODE_REFRACTION"};function nM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iM={[Rf]:"ENVMAP_BLENDING_MULTIPLY",[_g]:"ENVMAP_BLENDING_MIX",[vg]:"ENVMAP_BLENDING_ADD"};function sM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iM[i.combine]||"ENVMAP_BLENDING_NONE"}function rM(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=eM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nM(t),h=sM(t),d=Ky(t),p=qy(r),f=s.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wr).join(`
`),m.length>0&&(m+=`
`)):(_=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),m=[bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?ot.tonemapping_pars_fragment:"",t.toneMapping!==fi?Wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Hy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=Oc(a),a=_d(a,t),a=vd(a,t),o=Oc(o),o=_d(o,t),o=vd(o,t),a=xd(a),o=xd(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=g+_+a,y=g+m+o,x=pd(s,s.VERTEX_SHADER,b),S=pd(s,s.FRAGMENT_SHADER,y);s.attachShader(f,x),s.attachShader(f,S),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(L){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(x)||"",P=s.getShaderInfoLog(S)||"",A=C.trim(),F=U.trim(),k=P.trim();let H=!0,te=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,x,S);else{const q=gd(s,x,"vertex"),X=gd(s,S,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+A+`
`+q+`
`+X)}else A!==""?Ke("WebGLProgram: Program Info Log:",A):(F===""||k==="")&&(te=!1);te&&(L.diagnostics={runnable:H,programLog:A,vertexShader:{log:F,prefix:_},fragmentShader:{log:k,prefix:m}})}s.deleteShader(x),s.deleteShader(S),v=new Za(s,f),M=$y(s,f)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(f,By)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ky++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=S,this}let aM=0;class oM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lM(e),t.set(e,n)),n}}class lM{constructor(e){this.id=aM++,this.code=e,this.usedTimes=0}}function cM(i){return i===is||i===so||i===ro}function uM(i,e,t,n,s,r){const a=new gu,o=new oM,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,M,N,L,C,U){const P=L.fog,A=C.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||F,k),te=d[v.type];let q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));const X=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,O=X!==void 0?X.length:0;let Y=0;A.morphAttributes.position!==void 0&&(Y=1),A.morphAttributes.normal!==void 0&&(Y=2),A.morphAttributes.color!==void 0&&(Y=3);let _e,z,oe,ge;if(te){const Ae=Xn[te];_e=Ae.vertexShader,z=Ae.fragmentShader}else{_e=v.vertexShader,z=v.fragmentShader;const Ae=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Ae,pt),oe=Ae.id,ge=pt.id}const Te=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,rt=C.isBatchedMesh===!0,Be=!!v.map,ze=!!v.matcap,Oe=!!H,G=Oe&&H.isPMREMTexture===!0,$=!!v.aoMap,ae=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,me=!!v.normalMap,qe=!!v.displacementMap,Fe=!!v.emissiveMap,it=!!v.metalnessMap,at=!!v.roughnessMap,ut=v.anisotropy>0,K=v.clearcoat>0,At=v.diffuseRoughness>0,tt=v.dispersion>0,vt=v.retroreflectivity>0,V=v.iridescence>0,ce=v.sheen>0,he=v.transmission>0,Le=ut&&!!v.anisotropyMap,I=K&&!!v.clearcoatMap,w=K&&!!v.clearcoatNormalMap,R=K&&!!v.clearcoatRoughnessMap,se=At&&!!v.diffuseRoughnessMap,ie=V&&!!v.iridescenceMap,pe=V&&!!v.iridescenceThicknessMap,ve=ce&&!!v.sheenColorMap,J=ce&&!!v.sheenRoughnessMap,ne=!!v.specularMap,ye=!!v.specularColorMap,B=!!v.specularIntensityMap,ee=he&&!!v.transmissionMap,Q=he&&!!v.thicknessMap,Se=!!v.gradientMap,Me=!!v.alphaMap,ue=v.alphaTest>0,De=!!v.alphaHash,Ze=!!v.extensions;let xe=fi;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Pe=G?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,$e={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:_e,fragmentShader:z,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:rt,batchingColor:rt&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:ze,envMap:Oe,envMapMode:Oe&&H.mapping,envMapPMREM:G,envMapMaxLod:G?Pe.length-1:null,envMapSize:G?Pe[0].width:null,aoMap:$,lightMap:ae,bumpMap:fe,normalMap:me,displacementMap:qe,emissiveMap:Fe,normalMapObjectSpace:me&&v.normalMapType===Sg,normalMapTangentSpace:me&&v.normalMapType===Cc,packedNormalMap:me&&v.normalMapType===Cc&&cM(v.normalMap.format),metalnessMap:it,roughnessMap:at,anisotropy:ut,anisotropyMap:Le,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:R,diffuseRoughness:At,diffuseRoughnessMap:se,dispersion:tt,retroreflection:vt,iridescence:V,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:ce,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:ne,specularColorMap:ye,specularIntensityMap:B,transmission:he,transmissionMap:ee,thicknessMap:Q,gradientMap:Se,opaque:v.transparent===!1&&v.blending===Er&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:ue,alphaHash:De,combine:v.combine,mapUv:Be&&p(v.map.channel),aoMapUv:$&&p(v.aoMap.channel),lightMapUv:ae&&p(v.lightMap.channel),bumpMapUv:fe&&p(v.bumpMap.channel),normalMapUv:me&&p(v.normalMap.channel),displacementMapUv:qe&&p(v.displacementMap.channel),emissiveMapUv:Fe&&p(v.emissiveMap.channel),metalnessMapUv:it&&p(v.metalnessMap.channel),roughnessMapUv:at&&p(v.roughnessMap.channel),anisotropyMapUv:Le&&p(v.anisotropyMap.channel),clearcoatMapUv:I&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(v.sheenRoughnessMap.channel),specularMapUv:ne&&p(v.specularMap.channel),specularColorMapUv:ye&&p(v.specularColorMap.channel),specularIntensityMapUv:B&&p(v.specularIntensityMap.channel),transmissionMapUv:ee&&p(v.transmissionMap.channel),thicknessMapUv:Q&&p(v.thicknessMap.channel),alphaMapUv:Me&&p(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(me||ut),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!A.attributes.uv&&(Be||Me),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===yt,decodeVideoTextureEmissive:Fe&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function _(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)M.push(N),M.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){const M=d[v.type];let N;if(M){const L=Xn[M];N=$r.clone(L.uniforms)}else N=v.uniforms;return N}function y(v,M){let N=u.get(M);return N!==void 0?++N.usedTimes:(N=new rM(i,M,v,s),c.push(N),u.set(M,N)),N}function x(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function T(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:b,acquireProgram:y,releaseProgram:x,releaseShaderCache:S,programs:c,dispose:T}}function hM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,_,m,g){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[e]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=f,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function l(d,p,f,_,m,g,b){b.reversedDepth===!0&&(m=-m);const y=o(d,p,f,_,m,g);f.transmission>0?n.push(y):f.transparent===!0?s.push(y):t.push(y)}function c(d,p,f,_,m,g){const b=o(d,p,f,_,m,g);f.transmission>0?n.unshift(b):f.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,p){t.length>1&&t.sort(d||dM),n.length>1&&n.sort(p||yd),s.length>1&&s.sort(p||yd)}function h(){for(let d=e,p=i.length;d<p;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function fM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function pM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function mM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let gM=0;function _M(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vM(i){const e=new pM,t=mM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Ye,a=new Ye;function o(c){let u=0,h=0,d=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,f=0,_=0,m=0,g=0,b=0,y=0,x=0,S=0,T=0,v=0,M=0,N=0,L=0;c.sort(_M);for(let U=0,P=c.length;U<P;U++){const A=c[U],F=A.color,k=A.intensity,H=A.distance;let te=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===is?te=A.shadow.map.texture:te=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=F.r*k,h+=F.g*k,d+=F.b*k;else if(A.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(A.sh.coefficients[q],k);L++}else if(A.isSunLight){const q=e.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[f]=O,n.sunShadowMap[f]=te;const Y=X.getViewportCount();for(let _e=0;_e<Y;_e++)n.sunShadowMatrix[_+_e]=X.getMatrix(_e),n.sunShadowCascade[_+_e]=X._cascadeData[_e];_+=Y,f++}n.sun[p]=q,p++}else if(A.isDirectionalLight){const q=e.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=te,n.directionalShadowMatrix[m]=A.shadow.matrix,S++}n.directional[m]=q,m++}else if(A.isSpotLight){const q=e.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(F).multiplyScalar(k),q.distance=H,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,n.spot[b]=q;const X=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,X.updateMatrices(A),A.castShadow&&N++),n.spotLightMatrix[b]=X.matrix,A.castShadow){const O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,n.spotShadow[b]=O,n.spotShadowMap[b]=te,v++}b++}else if(A.isRectAreaLight){const q=e.get(A);q.color.copy(F).multiplyScalar(k),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),n.rectArea[y]=q,y++}else if(A.isPointLight){const q=e.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){const X=A.shadow,O=t.get(A);O.shadowIntensity=X.intensity,O.shadowBias=X.bias,O.shadowNormalBias=X.normalBias,O.shadowRadius=X.radius,O.shadowMapSize=X.mapSize,O.shadowCameraNear=X.camera.near,O.shadowCameraFar=X.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=te,n.pointShadowMatrix[g]=A.shadow.matrix,T++}n.point[g]=q,g++}else if(A.isHemisphereLight){const q=e.get(A);q.skyColor.copy(A.color).multiplyScalar(k),q.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[x]=q,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==b||C.rectAreaLength!==y||C.hemiLength!==x||C.numSunShadows!==f||C.numDirectionalShadows!==S||C.numPointShadows!==T||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==L)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=y,n.point.length=g,n.hemi.length=x,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=b,C.rectAreaLength=y,C.hemiLength=x,C.numSunShadows=f,C.numDirectionalShadows=S,C.numPointShadows=T,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=L,n.version=gM++)}function l(c,u){let h=0,d=0,p=0,f=0,_=0,m=0;const g=u.matrixWorldInverse;for(let b=0,y=c.length;b<y;b++){const x=c[b];if(x.isSunLight){const S=n.sun[h];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),h++}else if(x.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(x.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const S=n.point[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){const S=n.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Sd(i){const e=new vM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Sd(i),e.set(s,[o])):r>=a.length?(o=new Sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,MM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],SM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],wd=new Ye,hr=new D,Sl=new D;function wM(i,e,t){let n=new Wr;const s=new be,r=new be,a=new Ct,o=new a_,l=new o_,c={},u=t.maxTextureSize,h={[Fi]:fn,[fn]:Fi,[dn]:dn},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:bM,fragmentShader:yM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const f=new gt;f.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new wt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let g=this.type;this.render=function(T,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===jm&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);const N=i.getRenderTarget(),L=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ts),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const P=g!==this.type;P&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(F=>F.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,F=T.length;A<F;A++){const k=T[A],H=k.shadow;if(H===void 0){Ke("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const te=H.getFrameExtents();s.multiply(te),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/te.y),s.y=r.y*te.y,H.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===br){if(k.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new cn(s.x,s.y,{format:is,type:ln,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Ws(s.x,s.y,Tn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=Bi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt}else k.isPointLight?(H.map=new Eu(s.x),H.map.depthTexture=new ep(s.x,jn)):(H.map=new cn(s.x,s.y),H.map.depthTexture=new Ws(s.x,s.y,jn)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=Bi,this.type===Wa?(H.map.depthTexture.compareFunction=q?zf:kf,H.map.depthTexture.minFilter=Yt,H.map.depthTexture.magFilter=Yt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const X=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,M);const O=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Y=0;Y<X;Y++){const _e=H.getCamera(Y);if(k.isPointLight){const z=H.camera,oe=H.matrix,ge=k.distance||z.far;ge!==z.far&&(z.far=ge,z.updateProjectionMatrix()),hr.setFromMatrixPosition(k.matrixWorld),z.position.copy(hr),Sl.copy(z.position),Sl.add(MM[Y]),z.up.copy(SM[Y]),z.lookAt(Sl),z.updateMatrixWorld(),oe.makeTranslation(-hr.x,-hr.y,-hr.z),wd.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(wd,z.coordinateSystem,z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(H.map),i.clear());const z=H.getViewport(Y);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(a)}n=H.getFrustum(Y),x(v,M,_e,k,O,this.type)}H.isPointLightShadow!==!0&&this.type===br&&b(H,M),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,C)};function b(T,v){const M=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new cn(s.x,s.y,{format:is,type:ln}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,M,d,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,M,p,_,null)}function y(T,v,M,N){let L=null;const C=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)L=C;else if(L=M.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const U=L.uuid,P=v.uuid;let A=c[U];A===void 0&&(A={},c[U]=A);let F=A[P];F===void 0&&(F=L.clone(),A[P]=F,v.addEventListener("dispose",S)),L=F}if(L.visible=v.visible,L.wireframe=v.wireframe,N===br?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:h[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,M.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const U=i.properties.get(L);U.light=M}return L}function x(T,v,M,N,L,C){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&C===br)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const A=e.update(T),F=T.material;if(Array.isArray(F)){const k=A.groups;for(let H=0,te=k.length;H<te;H++){const q=k[H],X=F[q.materialIndex];if(X&&X.visible){const O=y(T,X,N,C);T.onBeforeShadow(i,T,v,M,A,O,q),i.renderBufferDirect(M,null,A,O,T,q),T.onAfterShadow(i,T,v,M,A,O,q)}}}else if(F.visible){const k=y(T,F,N,C);T.onBeforeShadow(i,T,v,M,A,k,null),i.renderBufferDirect(M,null,A,k,T,null),T.onAfterShadow(i,T,v,M,A,k,null)}}const P=T.children;for(let A=0,F=P.length;A<F;A++)x(P[A],v,M,N,L,C)}function S(T){T.target.removeEventListener("dispose",S);for(const M in c){const N=c[M],L=T.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function TM(i,e){function t(){let B=!1;const ee=new Ct;let Q=null;const Se=new Ct(0,0,0,0);return{setMask:function(Me){Q!==Me&&!B&&(i.colorMask(Me,Me,Me,Me),Q=Me)},setLocked:function(Me){B=Me},setClear:function(Me,ue,De,Ze,xe){xe===!0&&(Me*=Ze,ue*=Ze,De*=Ze),ee.set(Me,ue,De,Ze),Se.equals(ee)===!1&&(i.clearColor(Me,ue,De,Ze),Se.copy(ee))},reset:function(){B=!1,Q=null,Se.set(-1,0,0,0)}}}function n(){let B=!1,ee=!1,Q=null,Se=null,Me=null;return{setReversed:function(ue){if(ee!==ue){const De=e.get("EXT_clip_control");ue?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ee=ue;const Ze=Me;Me=null,this.setClear(Ze)}},getReversed:function(){return ee},setTest:function(ue){ue?de(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(ue){Q!==ue&&!B&&(i.depthMask(ue),Q=ue)},setFunc:function(ue){if(ee&&(ue=Ng[ue]),Se!==ue){switch(ue){case Xl:i.depthFunc(i.NEVER);break;case Kl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ue}},setLocked:function(ue){B=ue},setClear:function(ue){Me!==ue&&(Me=ue,ee&&(ue=1-ue),i.clearDepth(ue))},reset:function(){B=!1,Q=null,Se=null,Me=null,ee=!1}}}function s(){let B=!1,ee=null,Q=null,Se=null,Me=null,ue=null,De=null,Ze=null,xe=null;return{setTest:function(Pe){B||(Pe?de(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Pe){ee!==Pe&&!B&&(i.stencilMask(Pe),ee=Pe)},setFunc:function(Pe,$e,Ae){(Q!==Pe||Se!==$e||Me!==Ae)&&(i.stencilFunc(Pe,$e,Ae),Q=Pe,Se=$e,Me=Ae)},setOp:function(Pe,$e,Ae){(ue!==Pe||De!==$e||Ze!==Ae)&&(i.stencilOp(Pe,$e,Ae),ue=Pe,De=$e,Ze=Ae)},setLocked:function(Pe){B=Pe},setClear:function(Pe){xe!==Pe&&(i.clearStencil(Pe),xe=Pe)},reset:function(){B=!1,ee=null,Q=null,Se=null,Me=null,ue=null,De=null,Ze=null,xe=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},d={},p=new WeakMap,f=[],_=null,m=!1,g=null,b=null,y=null,x=null,S=null,T=null,v=null,M=new Ce(0,0,0),N=0,L=!1,C=null,U=null,P=null,A=null,F=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,te=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=te>=2);let X=null,O={};const Y=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),z=new Ct().fromArray(Y),oe=new Ct().fromArray(_e);function ge(B,ee,Q,Se){const Me=new Uint8Array(4),ue=i.createTexture();i.bindTexture(B,ue),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<Q;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(ee+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ue}const Te={};Te[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(ks),fe(!1),me(Ju),de(i.CULL_FACE),$(ts);function de(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function we(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function rt(B,ee){return d[B]!==ee?(i.bindFramebuffer(B,ee),d[B]=ee,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ee),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Be(B,ee){let Q=f,Se=!1;if(B){Q=p.get(ee),Q===void 0&&(Q=[],p.set(ee,Q));const Me=B.textures;if(Q.length!==Me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,De=Me.length;ue<De;ue++)Q[ue]=i.COLOR_ATTACHMENT0+ue;Q.length=Me.length,Se=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Se=!0);Se&&i.drawBuffers(Q)}function ze(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const Oe={[Es]:i.FUNC_ADD,[eg]:i.FUNC_SUBTRACT,[tg]:i.FUNC_REVERSE_SUBTRACT};Oe[ng]=i.MIN,Oe[ig]=i.MAX;const G={[sg]:i.ZERO,[rg]:i.ONE,[ag]:i.SRC_COLOR,[Af]:i.SRC_ALPHA,[dg]:i.SRC_ALPHA_SATURATE,[ug]:i.DST_COLOR,[lg]:i.DST_ALPHA,[og]:i.ONE_MINUS_SRC_COLOR,[Ef]:i.ONE_MINUS_SRC_ALPHA,[hg]:i.ONE_MINUS_DST_COLOR,[cg]:i.ONE_MINUS_DST_ALPHA,[fg]:i.CONSTANT_COLOR,[pg]:i.ONE_MINUS_CONSTANT_COLOR,[mg]:i.CONSTANT_ALPHA,[gg]:i.ONE_MINUS_CONSTANT_ALPHA};function $(B,ee,Q,Se,Me,ue,De,Ze,xe,Pe){if(B===ts){m===!0&&(we(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),B!==Qm){if(B!==g||Pe!==L){if((b!==Es||S!==Es)&&(i.blendEquation(i.FUNC_ADD),b=Es,S=Es),Pe)switch(B){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",B);break}else switch(B){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ju:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",B);break}y=null,x=null,T=null,v=null,M.set(0,0,0),N=0,g=B,L=Pe}return}Me=Me||ee,ue=ue||Q,De=De||Se,(ee!==b||Me!==S)&&(i.blendEquationSeparate(Oe[ee],Oe[Me]),b=ee,S=Me),(Q!==y||Se!==x||ue!==T||De!==v)&&(i.blendFuncSeparate(G[Q],G[Se],G[ue],G[De]),y=Q,x=Se,T=ue,v=De),(Ze.equals(M)===!1||xe!==N)&&(i.blendColor(Ze.r,Ze.g,Ze.b,xe),M.copy(Ze),N=xe),g=B,L=!1}function ae(B,ee){B.side===dn?we(i.CULL_FACE):de(i.CULL_FACE);let Q=B.side===fn;ee&&(Q=!Q),fe(Q),B.blending===Er&&B.transparent===!1?$(ts):$(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Se=B.stencilWrite;o.setTest(Se),Se&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Fe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function me(B){B!==Zm?(de(i.CULL_FACE),B!==U&&(B===Ju?i.cullFace(i.BACK):B===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),U=B}function qe(B){B!==P&&(H&&i.lineWidth(B),P=B)}function Fe(B,ee,Q){B?(de(i.POLYGON_OFFSET_FILL),(A!==ee||F!==Q)&&(A=ee,F=Q,a.getReversed()&&(ee=-ee,Q=-Q),i.polygonOffset(ee,Q))):we(i.POLYGON_OFFSET_FILL)}function it(B){B?de(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function at(B){B===void 0&&(B=i.TEXTURE0+k-1),X!==B&&(i.activeTexture(B),X=B)}function ut(B,ee,Q){Q===void 0&&(X===null?Q=i.TEXTURE0+k-1:Q=X);let Se=O[Q];Se===void 0&&(Se={type:void 0,texture:void 0},O[Q]=Se),(Se.type!==B||Se.texture!==ee)&&(X!==Q&&(i.activeTexture(Q),X=Q),i.bindTexture(B,ee||Te[B]),Se.type=B,Se.texture=ee)}function K(){const B=O[X];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function vt(){try{i.texSubImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function V(){try{i.texSubImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function Le(){try{i.texStorage2D(...arguments)}catch(B){je("WebGLState:",B)}}function I(){try{i.texStorage3D(...arguments)}catch(B){je("WebGLState:",B)}}function w(){try{i.texImage2D(...arguments)}catch(B){je("WebGLState:",B)}}function R(){try{i.texImage3D(...arguments)}catch(B){je("WebGLState:",B)}}function se(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function ie(B,ee){h[B]!==ee&&(i.pixelStorei(B,ee),h[B]=ee)}function pe(B){z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function ve(B){oe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),oe.copy(B))}function J(B,ee){let Q=c.get(ee);Q===void 0&&(Q=new WeakMap,c.set(ee,Q));let Se=Q.get(B);Se===void 0&&(Se=i.getUniformBlockIndex(ee,B.name),i.uniformBlockBinding(ee,Se,Se),Q.set(B,Se))}function ne(B,ee,Q){const Me=c.get(ee).get(B);l[Me]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,Q),l[Me]=Q)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,O={},d={},l={},p=new WeakMap,f=[],_=null,m=!1,g=null,b=null,y=null,x=null,S=null,T=null,v=null,M=new Ce(0,0,0),N=0,L=!1,C=null,U=null,P=null,A=null,F=null,z.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:we,bindFramebuffer:rt,drawBuffers:Be,useProgram:ze,setBlending:$,setMaterial:ae,setFlipSided:fe,setCullFace:me,setLineWidth:qe,setPolygonOffset:Fe,setScissorTest:it,activeTexture:at,bindTexture:ut,unbindTexture:K,compressedTexImage2D:At,compressedTexImage3D:tt,texImage2D:w,texImage3D:R,pixelStorei:ie,getParameter:se,updateUBOMapping:J,uniformBlockBinding:ne,texStorage2D:Le,texStorage3D:I,texSubImage2D:vt,texSubImage3D:V,compressedTexSubImage2D:ce,compressedTexSubImage3D:he,scissor:pe,viewport:ve,reset:ye}}function AM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h=new Set;let d;const p=new WeakMap,f=new Set,_=new FinalizationRegistry(I=>f.delete(I));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Vr("canvas")}function b(I,w,R){let se=1;const ie=Le(I);if((ie.width>R||ie.height>R)&&(se=R/Math.max(ie.width,ie.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const pe=Math.floor(se*ie.width),ve=Math.floor(se*ie.height);d===void 0&&(d=g(pe,ve));const J=w?g(pe,ve):d;return J.width=pe,J.height=ve,J.getContext("2d").drawImage(I,0,0,pe,ve),Ke("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+ve+")."),J}else return"data"in I&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,w,R,se,ie,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(R===i.FLOAT&&(J=i.R32F),R===i.HALF_FLOAT&&(J=i.R16F),R===i.UNSIGNED_BYTE&&(J=i.R8),R===i.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),R===i.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(J=i.R8UI),R===i.UNSIGNED_SHORT&&(J=i.R16UI),R===i.UNSIGNED_INT&&(J=i.R32UI),R===i.BYTE&&(J=i.R8I),R===i.SHORT&&(J=i.R16I),R===i.INT&&(J=i.R32I)),w===i.RG&&(R===i.FLOAT&&(J=i.RG32F),R===i.HALF_FLOAT&&(J=i.RG16F),R===i.UNSIGNED_BYTE&&(J=i.RG8),R===i.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),R===i.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(J=i.RG8UI),R===i.UNSIGNED_SHORT&&(J=i.RG16UI),R===i.UNSIGNED_INT&&(J=i.RG32UI),R===i.BYTE&&(J=i.RG8I),R===i.SHORT&&(J=i.RG16I),R===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(J=i.RGB8UI),R===i.UNSIGNED_SHORT&&(J=i.RGB16UI),R===i.UNSIGNED_INT&&(J=i.RGB32UI),R===i.BYTE&&(J=i.RGB8I),R===i.SHORT&&(J=i.RGB16I),R===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),R===i.UNSIGNED_INT&&(J=i.RGBA32UI),R===i.BYTE&&(J=i.RGBA8I),R===i.SHORT&&(J=i.RGBA16I),R===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(R===i.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),R===i.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){const ne=pe?ao:ct.getTransfer(ie);R===i.FLOAT&&(J=i.RGBA32F),R===i.HALF_FLOAT&&(J=i.RGBA16F),R===i.UNSIGNED_BYTE&&(J=ne===yt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),R===i.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(I,w){let R;return I?w===null||w===jn||w===Hs?R=i.DEPTH24_STENCIL8:w===Tn?R=i.DEPTH32F_STENCIL8:w===kr&&(R=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===jn||w===Hs?R=i.DEPTH_COMPONENT24:w===Tn?R=i.DEPTH_COMPONENT32F:w===kr&&(R=i.DEPTH_COMPONENT16),R}function M(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Vt&&I.minFilter!==Yt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function N(I){const w=new WeakRef(I);n.get(I).__ref=w,f.add(w),_.register(I,w,w)}function L(I){const w=n.get(I).__ref;w!==void 0&&(f.delete(w),_.unregister(w))}function C(I){P(I.target)}function U(I){A(I.target)}function P(I){I.removeEventListener("dispose",C),L(I),k(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function A(I){I.removeEventListener("dispose",U),L(I),te(I)}function F(){for(const I of f){const w=I.deref();w!==void 0&&(w.isRenderTarget===!0?A(w):P(w))}f.clear(),h.clear()}function k(I){const w=n.get(I);if(w.__webglInit===void 0)return;const R=I.source,se=p.get(R);if(se){const ie=se[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(I),Object.keys(se).length===0&&p.delete(R)}n.remove(I)}function H(I){const w=n.get(I);i.deleteTexture(w.__webglTexture);const R=I.source,se=p.get(R);delete se[w.__cacheKey],a.memory.textures--}function te(I){const w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();const R=I.depthTexture;if(R&&R.renderTarget===I&&P(R),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let pe=0;pe<w.__webglFramebuffer[ie].length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[ie][pe]);else i.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)i.deleteFramebuffer(w.__webglFramebuffer[ie]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const se=I.textures;for(let ie=0,pe=se.length;ie<pe;ie++){const ve=n.get(se[ie]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(se[ie])}n.remove(I)}let q=0;function X(){q=0}function O(){return q}function Y(I){q=I}function _e(){const I=q;return I>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,I}function z(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function oe(I,w){const R=n.get(I);if(I.isVideoTexture&&ce(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&R.__version!==I.version){const se=I.image;if(se===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(R,I,w);return}}else I.isExternalTexture&&(R.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+w)}function ge(I,w){const R=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&R.__version!==I.version){ae(R,I,w);return}else I.isExternalTexture&&(R.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+w)}function Te(I,w){const R=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&R.__version!==I.version){ae(R,I,w);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+w)}function de(I,w){const R=n.get(I);if(I.version>0&&R.__version!==I.version){fe(R,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+w)}const we={[Gs]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},rt={[Vt]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Be={[Ag]:i.NEVER,[Gf]:i.ALWAYS,[Eg]:i.LESS,[kf]:i.LEQUAL,[Rg]:i.EQUAL,[zf]:i.GEQUAL,[Cg]:i.GREATER,[Lg]:i.NOTEQUAL};function ze(I,w){if(w.type===Tn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Yt||w.magFilter===Xa||w.magFilter===yr||w.magFilter===In||w.minFilter===Yt||w.minFilter===Xa||w.minFilter===yr||w.minFilter===In)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,we[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,we[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,we[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,rt[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,rt[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vt||w.minFilter!==yr&&w.minFilter!==In||w.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(I,w){let R=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",C),N(w));const se=w.source;let ie=p.get(se);ie===void 0&&(ie={},p.set(se,ie));const pe=z(w);if(pe!==I.__cacheKey){ie[pe]===void 0&&(ie[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,R=!0),ie[pe].usedTimes++;const ve=ie[I.__cacheKey];ve!==void 0&&(ie[I.__cacheKey].usedTimes--,ve.usedTimes===0&&H(w)),I.__cacheKey=pe,I.__webglTexture=ie[pe].texture}return R}function G(I,w,R){return Math.floor(Math.floor(I/R)/w)}function $(I,w,R,se){const pe=I.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,R,se,w.data);else{pe.sort((B,ee)=>B.start-ee.start);let ve=0;for(let B=1;B<pe.length;B++){const ee=pe[ve],Q=pe[B],Se=ee.start+ee.count,Me=G(Q.start,w.width,4),ue=G(ee.start,w.width,4);Q.start<=Se+1&&Me===ue&&G(Q.start+Q.count-1,w.width,4)===Me?ee.count=Math.max(ee.count,Q.start+Q.count-ee.start):(++ve,pe[ve]=Q)}pe.length=ve+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let B=0,ee=pe.length;B<ee;B++){const Q=pe[B],Se=Math.floor(Q.start/4),Me=Math.ceil(Q.count/4),ue=Se%w.width,De=Math.floor(Se/w.width),Ze=Me,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,ue,De,Ze,xe,R,se,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function ae(I,w,R){let se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=i.TEXTURE_3D);const ie=Oe(I,w),pe=w.source;t.bindTexture(se,I.__webglTexture,i.TEXTURE0+R);const ve=n.get(pe);if(pe.version!==ve.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const xe=ct.getPrimaries(ct.workingColorSpace),Pe=w.colorSpace===Pi?null:ct.getPrimaries(w.colorSpace),$e=w.colorSpace===Pi||xe===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ne=b(w.image,!1,s.maxTextureSize);ne=he(w,ne);const ye=r.convert(w.format,w.colorSpace),B=r.convert(w.type);let ee=T(w.internalFormat,ye,B,w.normalized,w.colorSpace,w.isVideoTexture);ze(se,w);let Q;const Se=w.mipmaps,Me=w.isVideoTexture!==!0,ue=ve.__version===void 0||ie===!0,De=pe.dataReady,Ze=M(w,ne);if(w.isDepthTexture)ee=v(w.format===Ui,w.type),ue&&(Me?t.texStorage2D(i.TEXTURE_2D,1,ee,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ee,ne.width,ne.height,0,ye,B,null));else if(w.isDataTexture)if(Se.length>0){Me&&ue&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,Se[0].width,Se[0].height);for(let xe=0,Pe=Se.length;xe<Pe;xe++)Q=Se[xe],Me?De&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Q.width,Q.height,ye,B,Q.data):t.texImage2D(i.TEXTURE_2D,xe,ee,Q.width,Q.height,0,ye,B,Q.data);w.generateMipmaps=!1}else Me?(ue&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,ne.width,ne.height),De&&$(w,ne,ye,B)):t.texImage2D(i.TEXTURE_2D,0,ee,ne.width,ne.height,0,ye,B,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,Se[0].width,Se[0].height,ne.depth);for(let xe=0,Pe=Se.length;xe<Pe;xe++)if(Q=Se[xe],w.format!==xn)if(ye!==null)if(Me){if(De)if(w.layerUpdates.size>0){const $e=id(Q.width,Q.height,w.format,w.type);for(const Ae of w.layerUpdates){const pt=Q.data.subarray(Ae*$e/Q.data.BYTES_PER_ELEMENT,(Ae+1)*$e/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Ae,Q.width,Q.height,1,ye,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Q.width,Q.height,ne.depth,ye,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ee,Q.width,Q.height,ne.depth,0,Q.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Q.width,Q.height,ne.depth,ye,B,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ee,Q.width,Q.height,ne.depth,0,ye,B,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&ue&&t.texStorage2D(i.TEXTURE_2D,Ze,ee,Se[0].width,Se[0].height);for(let xe=0,Pe=Se.length;xe<Pe;xe++)Q=Se[xe],w.format!==xn?ye!==null?Me?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Q.width,Q.height,ye,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ee,Q.width,Q.height,0,Q.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?De&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Q.width,Q.height,ye,B,Q.data):t.texImage2D(i.TEXTURE_2D,xe,ee,Q.width,Q.height,0,ye,B,Q.data)}else if(w.isDataArrayTexture)if(Me){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ee,ne.width,ne.height,ne.depth),De)if(w.layerUpdates.size>0){const xe=id(ne.width,ne.height,w.format,w.type);for(const Pe of w.layerUpdates){const $e=ne.data.subarray(Pe*xe/ne.data.BYTES_PER_ELEMENT,(Pe+1)*xe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,ne.width,ne.height,1,ye,B,$e)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ye,B,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,ne.width,ne.height,ne.depth,0,ye,B,ne.data);else if(w.isData3DTexture)Me?(ue&&t.texStorage3D(i.TEXTURE_3D,Ze,ee,ne.width,ne.height,ne.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ye,B,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ee,ne.width,ne.height,ne.depth,0,ye,B,ne.data);else if(w.isFramebufferTexture){if(ue)if(Me)t.texStorage2D(i.TEXTURE_2D,Ze,ee,ne.width,ne.height);else{let xe=ne.width,Pe=ne.height;for(let $e=0;$e<Ze;$e++)t.texImage2D(i.TEXTURE_2D,$e,ee,xe,Pe,0,ye,B,null),xe>>=1,Pe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ne.parentNode!==xe){xe.appendChild(ne),h.add(w),xe.onpaint=Pe=>{const $e=Pe.changedElements;for(const Ae of h)$e.includes(Ae.image)&&(Ae.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{const $e=i.RGBA,Ae=i.RGBA,pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,Ae,pt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Me&&ue){const xe=Le(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ze,ee,xe.width,xe.height)}for(let xe=0,Pe=Se.length;xe<Pe;xe++)Q=Se[xe],Me?De&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ye,B,Q):t.texImage2D(i.TEXTURE_2D,xe,ee,ye,B,Q);w.generateMipmaps=!1}else if(Me){if(ue){const xe=Le(ne);t.texStorage2D(i.TEXTURE_2D,Ze,ee,xe.width,xe.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,B,ne)}else t.texImage2D(i.TEXTURE_2D,0,ee,ye,B,ne);y(w)&&w.mipmapsAutoUpdate===!0&&x(se),ve.__version=pe.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function fe(I,w,R){if(w.image.length!==6)return;const se=Oe(I,w),ie=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+R);const pe=n.get(ie);if(ie.version!==pe.__version||se===!0){t.activeTexture(i.TEXTURE0+R);const ve=ct.getPrimaries(ct.workingColorSpace),J=w.colorSpace===Pi?null:ct.getPrimaries(w.colorSpace),ne=w.colorSpace===Pi||ve===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const ye=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,ee=[];for(let Ae=0;Ae<6;Ae++)!ye&&!B?ee[Ae]=b(w.image[Ae],!0,s.maxCubemapSize):ee[Ae]=B?w.image[Ae].image:w.image[Ae],ee[Ae]=he(w,ee[Ae]);const Q=ee[0],Se=r.convert(w.format,w.colorSpace),Me=r.convert(w.type);let ue=T(w.internalFormat,Se,Me,w.normalized,w.colorSpace);const De=w.isVideoTexture!==!0,Ze=pe.__version===void 0||se===!0,xe=ie.dataReady;let Pe=M(w,Q);ze(i.TEXTURE_CUBE_MAP,w);let $e;if(w.isDepthTexture){if(ue=v(w.format===Ui,w.type),Ze)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Q.width,Q.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ue,Q.width,Q.height,0,Se,Me,null)}else if(ye){De&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ue,Q.width,Q.height);for(let Ae=0;Ae<6;Ae++){$e=ee[Ae].mipmaps;for(let pt=0;pt<$e.length;pt++){const Et=$e[pt];w.format!==xn?Se!==null?De?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,Et.width,Et.height,Se,Et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,ue,Et.width,Et.height,0,Et.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,Et.width,Et.height,Se,Me,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,ue,Et.width,Et.height,0,Se,Me,Et.data)}}}else{if($e=w.mipmaps,De&&Ze){$e.length>0&&Pe++;const Ae=Le(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ue,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(B){De?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ee[Ae].width,ee[Ae].height,Se,Me,ee[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ue,ee[Ae].width,ee[Ae].height,0,Se,Me,ee[Ae].data);for(let pt=0;pt<$e.length;pt++){const Jt=$e[pt].image[Ae].image;De?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,Jt.width,Jt.height,Se,Me,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,ue,Jt.width,Jt.height,0,Se,Me,Jt.data)}}else{De?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Se,Me,ee[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ue,Se,Me,ee[Ae]);for(let pt=0;pt<$e.length;pt++){const Et=$e[pt];De?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,Se,Me,Et.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,ue,Se,Me,Et.image[Ae])}}}y(w)&&w.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),pe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function me(I,w,R,se,ie,pe){const ve=r.convert(R.format,R.colorSpace),J=r.convert(R.type),ne=T(R.internalFormat,ve,J,R.normalized,R.colorSpace),ye=n.get(w),B=n.get(R);if(B.__renderTarget=w,!ye.__hasExternalTextures){const ee=Math.max(1,w.width>>pe),Q=Math.max(1,w.height>>pe);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,pe,ne,ee,Q,w.depth,0,ve,J,null):t.texImage2D(ie,pe,ne,ee,Q,0,ve,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),V(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ie,B.__webglTexture,0,vt(w)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ie,B.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(I,w,R){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){const se=w.depthTexture,ie=se&&se.isDepthTexture?se.type:null,pe=v(w.stencilBuffer,ie),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;V(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(w),pe,w.width,w.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(w),pe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,I)}else{const se=w.textures;for(let ie=0;ie<se.length;ie++){const pe=se[ie],ve=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),ne=T(pe.internalFormat,ve,J,pe.normalized,pe.colorSpace);V(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(w),ne,w.width,w.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(I,w,R){const se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(w.depthTexture);ie.__renderTarget=w;const pe=se?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),se?de(w.depthTexture,0):oe(w.depthTexture,0);const ve=ie.__webglTexture,J=vt(w),ne=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,ye=w.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Bi)V(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ne,ve,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ne,ve,0);else if(w.depthTexture.format===Ui)V(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ne,ve,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ne,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(I){const w=n.get(I),R=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const se=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),se){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,se.removeEventListener("dispose",ie)};se.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=se}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(R)for(let se=0;se<6;se++)Fe(w.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?Fe(w.__webglFramebuffer[0],I,0):Fe(w.__webglFramebuffer,I,0);else if(R){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]===void 0)w.__webglDepthbuffer[se]=i.createRenderbuffer(),qe(w.__webglDepthbuffer[se],I,!1);else{const ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qe(w.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(I,w,R){const se=n.get(I);w!==void 0&&me(se.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&it(I)}function ut(I){const w=I.texture,R=n.get(I),se=n.get(w);I.addEventListener("dispose",U),N(I);const ie=I.textures,pe=I.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=w.version,a.memory.textures++),pe){R.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){R.__webglFramebuffer[J]=[];for(let ne=0;ne<w.mipmaps.length;ne++)R.__webglFramebuffer[J][ne]=i.createFramebuffer()}else R.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){R.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)R.__webglFramebuffer[J]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(ve)for(let J=0,ne=ie.length;J<ne;J++){const ye=n.get(ie[J]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&V(I)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let J=0;J<ie.length;J++){const ne=ie[J];R.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[J]);const ye=r.convert(ne.format,ne.colorSpace),B=r.convert(ne.type),ee=T(ne.internalFormat,ye,B,ne.normalized,ne.colorSpace,I.isXRRenderTarget===!0),Q=vt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ee,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,R.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(R.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ze(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)me(R.__webglFramebuffer[J][ne],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ne);else me(R.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(w)?x(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,ne=ie.length;J<ne;J++){const ye=ie[J],B=n.get(ye);let ee=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,B.__webglTexture),ze(ee,ye),me(R.__webglFramebuffer,I,ye,i.COLOR_ATTACHMENT0+J,ee,0),y(ye)&&x(ee)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),ze(J,w),w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)me(R.__webglFramebuffer[ne],I,w,i.COLOR_ATTACHMENT0,J,ne);else me(R.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,J,0);y(w)?x(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&it(I)}function K(I){const w=I.textures;for(let R=0,se=w.length;R<se;R++){const ie=w[R];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const pe=S(I),ve=n.get(ie).__webglTexture;t.bindTexture(pe,ve),x(pe),t.unbindTexture()}}}const At=[];function tt(I){if(I.samples>0){if(V(I)===!1){const w=I.textures,R=I.width,se=I.height;let ie=i.COLOR_BUFFER_BIT;const pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(I),J=w.length>1;if(J)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);const B=n.get(w[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,R,se,0,0,R,se,ie,i.NEAREST),l===!0&&(At.length=0,At.push(i.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&At.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);const B=n.get(w[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function vt(I){return Math.min(s.maxSamples,I.samples)}function V(I){const w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(I){const w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function he(I,w){const R=I.colorSpace,se=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||R!==yn&&R!==Pi&&(ct.getTransfer(R)===yt?(se!==xn||ie!==gn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",R)),w}function Le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=X,this.getTextureUnits=O,this.setTextureUnits=Y,this.setTexture2D=oe,this.setTexture2DArray=ge,this.setTexture3D=Te,this.setTextureCube=de,this.rebindTextures=at,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=me,this.useMultisampledRTT=V,this.dispose=F}function EM(i,e){function t(n,s=Pi){let r;const a=ct.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ou)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===If)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===au)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Nf)return i.ALPHA;if(n===Of)return i.RGB;if(n===xn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===cu)return i.RED_INTEGER;if(n===is)return i.RG;if(n===uu)return i.RG_INTEGER;if(n===hu)return i.RGBA_INTEGER;if(n===Ka||n===qa||n===$a||n===Ya)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc||n===rc||n===ac||n===so||n===oc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rc)return r.COMPRESSED_R11_EAC;if(n===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===vc||n===xc||n===bc||n===yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===ro||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const RM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CM=`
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

}`;class LM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bt({vertexShader:RM,fragmentShader:CM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class PM extends as{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,f=null;const _=typeof XRWebGLBinding<"u",m=new LM,g={},b=t.getContextAttributes();let y=null,x=null;const S=[],T=[],v=new be;let M=null,N=null;const L=new sn;L.viewport=new Ct;const C=new sn;C.viewport=new Ct;const U=[L,C],P=new I_;let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let oe=S[z];return oe===void 0&&(oe=new jo,S[z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(z){let oe=S[z];return oe===void 0&&(oe=new jo,S[z]=oe),oe.getGripSpace()},this.getHand=function(z){let oe=S[z];return oe===void 0&&(oe=new jo,S[z]=oe),oe.getHandSpace()};function k(z){const oe=T.indexOf(z.inputSource);if(oe===-1)return;const ge=S[oe];ge!==void 0&&(ge.update(z.inputSource,z.frame,c||a),ge.dispatchEvent({type:z.type,data:z.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let z=0;z<S.length;z++){const oe=T[z];oe!==null&&(T[z]=null,S[z].disconnect(oe))}A=null,F=null,m.reset();for(const z in g)delete g[z];if(e.setRenderTarget(y),p=null,d=null,h=null,s=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),N!==null){const z=N.camera;z.fov=N.fov,z.zoom=N.zoom,z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Te=null,de=null;b.depth&&(de=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=b.stencil?Ui:Bi,Te=b.stencil?Hs:jn);const we={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new cn(d.textureWidth,d.textureHeight,{format:xn,type:gn,depthTexture:new Ws(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new cn(p.framebufferWidth,p.framebufferHeight,{format:xn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(z){for(let oe=0;oe<z.removed.length;oe++){const ge=z.removed[oe],Te=T.indexOf(ge);Te>=0&&(T[Te]=null,S[Te].disconnect(ge))}for(let oe=0;oe<z.added.length;oe++){const ge=z.added[oe];let Te=T.indexOf(ge);if(Te===-1){for(let we=0;we<S.length;we++)if(we>=T.length){T.push(ge),Te=we;break}else if(T[we]===null){T[we]=ge,Te=we;break}if(Te===-1)break}const de=S[Te];de&&de.connect(ge)}}function q(z,oe){oe===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(oe.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let oe=z.near,ge=z.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),P.near=C.near=L.near=oe,P.far=C.far=L.far=ge,(A!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,F=P.far),P.layers.mask=z.layers.mask|6,L.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;const Te=z.parent,de=P.cameras;q(P,Te);for(let we=0;we<de.length;we++)q(de[we],Te);P.projectionMatrix.copy(L.projectionMatrix),P.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&z.isPerspectiveCamera&&(N={camera:z,fov:z.fov,zoom:z.zoom}),X(z,P,Te)};function X(z,oe,ge){ge===null?z.matrix.copy(oe.matrixWorld):(z.matrix.copy(ge.matrixWorld),z.matrix.invert(),z.matrix.multiply(oe.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(oe.projectionMatrix),z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Vs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(z){return g[z]};let O=null;function Y(z,oe){if(u=oe.getViewerPose(c||a),f=oe,u!==null){const ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Te=!1;ge.length!==P.cameras.length&&(P.cameras.length=0,Te=!0);for(let Be=0;Be<ge.length;Be++){const ze=ge[Be];let Oe=null;if(p!==null)Oe=p.getViewport(ze);else{const $=h.getViewSubImage(d,ze);Oe=$.viewport,Be===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let G=U[Be];G===void 0&&(G=new sn,G.layers.enable(Be),G.viewport=new Ct,U[Be]=G),G.matrix.fromArray(ze.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(ze.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Be===0&&(P.matrix.copy(G.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Te===!0&&P.cameras.push(G)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Be=h.getDepthInformation(ge[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<ge.length;Be++){const ze=ge[Be].camera;if(ze){let Oe=g[ze];Oe||(Oe=new tp,g[ze]=Oe);const G=h.getCameraImage(ze);Oe.sourceTexture=G}}}}for(let ge=0;ge<S.length;ge++){const Te=T[ge],de=S[ge];Te!==null&&de!==void 0&&de.update(Te,oe,c||a)}O&&O(z,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),f=null}const _e=new vp;_e.setAnimationLoop(Y),this.setAnimationLoop=function(z){O=z},this.dispose=function(){}}}const IM=new Ye,Rp=new st;Rp.set(-1,0,0,0,1,0,0,0,1);function UM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,up(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,y,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,b,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const b=e.get(g),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function DM(i,e,t,n){let s={},r={};function a(b,y){const x=y.program;n.uniformBlockBinding(b,x,s[b.id])}function o(b,y){let x=s[b.id];x===void 0&&(f(b),x=l(b),s[b.id]=x,b.addEventListener("dispose",m));const S=y.program;n.updateUBOMapping(b,S);const T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function l(b){const y=i.createBuffer(),x=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(b){const y=s[b.id],x=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,v=x.length;T<v;T++){const M=x[T];if(Array.isArray(M))for(let N=0,L=M.length;N<L;N++)u(M[N],T,N,S);else u(M,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,y,x,S){if(d(b,y,x,S)===!0){const T=b.__offset,v=b.value;if(Array.isArray(v)){let M=0;for(let N=0;N<v.length;N++){const L=v[N],C=_(L,!0);h(L,b.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,b.__data)}}function h(b,y,x){typeof b=="number"||typeof b=="boolean"?y[x]=b:b.isMatrix3?(y[x]=b.elements[0],y[x+1]=b.elements[1],y[x+2]=b.elements[2],y[x+3]=0,y[x+4]=b.elements[3],y[x+5]=b.elements[4],y[x+6]=b.elements[5],y[x+7]=0,y[x+8]=b.elements[6],y[x+9]=b.elements[7],y[x+10]=b.elements[8],y[x+11]=0):ArrayBuffer.isView(b)?y.set(b.subarray(0,y.length-x),x):b.toArray(y,x)}function d(b,y,x,S){const T=b.value,v=y+"_"+x;if(Array.isArray(T)){S[v]===void 0&&(S[v]=[]);const M=S[v];let N=!1;for(let L=0;L<T.length;L++)p(T[L],M,L)===!0&&(N=!0);return N}return p(T,S,v)}function p(b,y,x){if(y[x]===void 0)return typeof b=="number"||typeof b=="boolean"?y[x]=b:ArrayBuffer.isView(b)?y[x]=b.slice():y[x]=b.clone(),!0;{const S=y[x];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return y[x]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function f(b){const y=b.uniforms;let x=0;const S=16;for(let v=0,M=y.length;v<M;v++){const N=Array.isArray(y[v])?y[v]:[y[v]];for(let L=0,C=N.length;L<C;L++){const U=N[L],P=Array.isArray(U.value)?U.value:[U.value],A=Array.isArray(y[v])||Array.isArray(U.value);let F=x;for(let H=0,te=P.length;H<te;H++){const q=P[H],X=_(q,A),O=x%S,Y=O%X.boundary,_e=O+Y;x+=Y,_e!==0&&S-_e<X.storage&&(x+=S-_e),H===0&&(F=x),x+=X.storage}const k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((x-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}const T=x%S;return T>0&&(x+=S-T),b.__size=x,b.__cache={},this}function _(b,y){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=16,x.storage=48):b.isMatrix4?(x.boundary=16,x.storage=64):b.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(x.boundary=16,x.storage=b.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",b),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(b){const y=b.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}const NM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function OM(){return zn===null&&(zn=new ea(NM,16,16,is,ln),zn.name="DFG_LUT",zn.minFilter=Yt,zn.magFilter=Yt,zn.wrapS=Kn,zn.wrapT=Kn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class FM{constructor(e={}){const{canvas:t=Ug(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=gn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const _=p,m=new Set([hu,uu,cu]),g=new Set([gn,jn,kr,Hs,wo,ou]),b=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let S=null,T=null;const v=[],M=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let C=!1,U=null,P=null,A=null,F=null;this._outputColorSpace=Ht;let k=0,H=0,te=null,q=-1,X=null;const O=new Ct,Y=new Ct;let _e=null;const z=new Ce(0);let oe=0,ge=t.width,Te=t.height,de=1,we=null,rt=null;const Be=new Ct(0,0,ge,Te),ze=new Ct(0,0,ge,Te);let Oe=!1;const G=new Wr,$=new xu;let ae=!1,fe=!1;const me=new Ye,qe=new D,Fe=new Ct,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let at=!1;function ut(){return te===null?de:1}let K=n;function At(E,W){return t.getContext(E,W)}let tt,vt,V,ce,he,Le,I,w,R,se,ie,pe,ve,J,ne,ye,B,ee,Q,Se,Me,ue,De;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jc}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),K===null){const W="webgl2";if(K=At(W,E),K===null)throw At(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(E){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),je("WebGLRenderer: "+E.message),E}function Ze(){tt=new zb(K),tt.init(),Me=new EM(K,tt),vt=new Cb(K,tt,e,Me),V=new TM(K,tt),vt.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),P=K.createFramebuffer(),A=K.createFramebuffer(),F=K.createFramebuffer(),ce=new Vb(K),he=new hM,Le=new AM(K,tt,V,he,vt,Me,ce),I=new kb(L),w=new X_(K),ue=new Eb(K,w),R=new Gb(K,w,ce,ue),se=new Xb(K,R,w,ue,ce),ee=new Wb(K,vt,Le),ne=new Lb(he),ie=new uM(L,I,tt,vt,ue,ne),pe=new UM(L,he),ve=new fM,J=new xM(tt),B=new Ab(L,I,V,se,f,l),ye=new wM(L,se,vt),De=new DM(K,ce,vt,V),Q=new Rb(K,tt,ce),Se=new Hb(K,tt,ce),ce.programs=ie.programs,L.capabilities=vt,L.extensions=tt,L.properties=he,L.renderLists=ve,L.shadowMap=ye,L.state=V,L.info=ce}_!==gn&&(N=new qb(_,t.width,t.height,o,s,r));const xe=new PM(L,K);this.xr=xe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(E){E!==void 0&&(de=E,this.setSize(ge,Te,!1))},this.getSize=function(E){return E.set(ge,Te)},this.setSize=function(E,W,re=!0){if(xe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=E,Te=W,t.width=Math.floor(E*de),t.height=Math.floor(W*de),re===!0&&(t.style.width=E+"px",t.style.height=W+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(ge*de,Te*de).floor()},this.setDrawingBufferSize=function(E,W,re){ge=E,Te=W,de=re,t.width=Math.floor(E*re),t.height=Math.floor(W*re),this.setViewport(0,0,E,W)},this.setEffects=function(E){if(_===gn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let W=0;W<E.length;W++)if(E[W].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(O)},this.getViewport=function(E){return E.copy(Be)},this.setViewport=function(E,W,re,Z){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,W,re,Z),V.viewport(O.copy(Be).multiplyScalar(ut()).round())},this.getScissor=function(E){return E.copy(ze)},this.setScissor=function(E,W,re,Z){E.isVector4?ze.set(E.x,E.y,E.z,E.w):ze.set(E,W,re,Z),V.scissor(Y.copy(ze).multiplyScalar(ut()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(E){V.setScissorTest(Oe=E)},this.setOpaqueSort=function(E){we=E},this.setTransparentSort=function(E){rt=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,W=!0,re=!0){let Z=0;if(E){let j=!1;if(te!==null){const Re=te.texture.format;j=m.has(Re)}if(j){const Re=te.texture.type,He=g.has(Re),Ee=B.getClearColor(),Ne=B.getClearAlpha(),Xe=Ee.r,nt=Ee.g,dt=Ee.b;He?(b[0]=Xe,b[1]=nt,b[2]=dt,b[3]=Ne,K.clearBufferuiv(K.COLOR,0,b)):(y[0]=Xe,y[1]=nt,y[2]=dt,y[3]=Ne,K.clearBufferiv(K.COLOR,0,y))}else Z|=K.COLOR_BUFFER_BIT}W&&(Z|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Z|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&K.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),B.dispose(),ve.dispose(),J.dispose(),Le.dispose(),he.dispose(),I.dispose(),se.dispose(),R.dispose(),ue.dispose(),De.dispose(),ie.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Pu),xe.removeEventListener("sessionend",Iu),Gi.stop()};function Pe(E){E.preventDefault(),oo("WebGLRenderer: Context Lost."),C=!0}function $e(){oo("WebGLRenderer: Context Restored."),C=!1;const E=ce.autoReset,W=ye.enabled,re=ye.autoUpdate,Z=ye.needsUpdate,j=ye.type;Ze(),ce.autoReset=E,ye.enabled=W,ye.autoUpdate=re,ye.needsUpdate=Z,ye.type=j}function Ae(E){je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){const W=E.target;W.removeEventListener("dispose",pt),Et(W)}function Et(E){Jt(E),he.remove(E)}function Jt(E){const W=he.get(E).programs;W!==void 0&&(W.forEach(function(re){ie.releaseProgram(re)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,re,Z,j,Re){W===null&&(W=it);const He=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ee=pm(E,W,re,Z,j);V.setMaterial(Z,He);let Ne=re.index,Xe=1;if(Z.wireframe===!0){if(Ne=R.getWireframeAttribute(re),Ne===void 0)return;Xe=2}const nt=re.drawRange,dt=re.attributes.position;let Ve=nt.start*Xe,ft=(nt.start+nt.count)*Xe;Re!==null&&(Ve=Math.max(Ve,Re.start*Xe),ft=Math.min(ft,(Re.start+Re.count)*Xe)),Ne!==null?(Ve=Math.max(Ve,0),ft=Math.min(ft,Ne.count)):dt!=null&&(Ve=Math.max(Ve,0),ft=Math.min(ft,dt.count));const Bt=ft-Ve;if(Bt<0||Bt===1/0)return;ue.setup(j,Z,Ee,re,Ne);let Rt,Tt=Q;if(Ne!==null&&(Rt=w.get(Ne),Tt=Se,Tt.setIndex(Rt)),j.isMesh)Z.wireframe===!0?(V.setLineWidth(Z.wireframeLinewidth*ut()),Tt.setMode(K.LINES)):Tt.setMode(K.TRIANGLES);else if(j.isLine){let jt=Z.linewidth;jt===void 0&&(jt=1),V.setLineWidth(jt*ut()),j.isLineSegments?Tt.setMode(K.LINES):j.isLineLoop?Tt.setMode(K.LINE_LOOP):Tt.setMode(K.LINE_STRIP)}else j.isPoints?Tt.setMode(K.POINTS):j.isSprite&&Tt.setMode(K.TRIANGLES);if(j.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const jt=j._multiDrawStarts,We=j._multiDrawCounts,rn=j._multiDrawCount,xt=Ne?w.get(Ne).bytesPerElement:1,Hi=he.get(Z).currentProgram.getUniforms();for(let Qt=0;Qt<rn;Qt++)Hi.setValue(K,"_gl_DrawID",Qt),Tt.render(jt[Qt]/xt,We[Qt])}else if(j.isInstancedMesh)Tt.renderInstances(Ve,Bt,j.count);else if(re.isInstancedBufferGeometry){const jt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,We=Math.min(re.instanceCount,jt);Tt.renderInstances(Ve,Bt,We)}else Tt.render(Ve,Bt)};function os(E,W,re,Z){U!==null&&E.isNodeMaterial&&U.setObject(Z,E),ae===!0&&ne.setState(E,re,!1),E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,nr(E,W,Z),E.side=Fi,E.needsUpdate=!0,nr(E,W,Z),E.side=dn):nr(E,W,Z)}this.compile=function(E,W,re=null){re===null&&(re=E),U!==null&&U.renderStart(E,W,re),T=J.get(re),T.init(W),M.push(T),re.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),E!==re&&E.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(T.pushLight(j),j.castShadow&&T.pushShadow(j))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),fe=this.localClippingEnabled,ae=ne.init(this.clippingPlanes,fe),ae===!0&&ne.setGlobalState(this.clippingPlanes,W),U!==null&&ye.render(T.state.shadowsArray,re,W);const Z=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Re=j.material;if(Re)if(Array.isArray(Re))for(let He=0;He<Re.length;He++){const Ee=Re[He];os(Ee,re,W,j),Z.add(Ee)}else os(Re,re,W,j),Z.add(Re)}),T=M.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(E,W,re=null){const Z=this.compile(E,W,re);return new Promise(j=>{function Re(){if(Z.forEach(function(He){const Ne=he.get(He).currentProgram;(Ne===void 0||Ne.isReady())&&Z.delete(He)}),Z.size===0){j(E);return}setTimeout(Re,10)}tt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let zi=null;function dm(E){zi&&zi(E)}function Pu(){Gi.stop()}function Iu(){Gi.start()}const Gi=new vp;Gi.setAnimationLoop(dm),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(E){zi=E,xe.setAnimationLoop(E),E===null?Gi.stop():Gi.start()},xe.addEventListener("sessionstart",Pu),xe.addEventListener("sessionend",Iu),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;U!==null&&U.renderStart(E,W);const re=xe.enabled===!0&&xe.isPresenting===!0,Z=N!==null&&(te===null||re)&&N.begin(L,te);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(W),W=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,W,te),T=J.get(E,M.length),T.init(W),T.state.textureUnits=Le.getTextureUnits(),M.push(T),me.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?$.setFromArrayCamera(W):G.setFromProjectionMatrix(me,Un,W.reversedDepth),fe=this.localClippingEnabled,ae=ne.init(this.clippingPlanes,fe),S=ve.get(E,v.length),S.init(),v.push(S),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){const He=L.xr.getDepthSensingMesh();He!==null&&No(He,W,-1/0,L.sortObjects)}No(E,W,0,L.sortObjects),S.finish(),U!==null&&U.updateLights(T.state.lightsArray),L.sortObjects===!0&&S.sort(we,rt),at=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,at&&B.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ne.beginShadows();const j=T.state.shadowsArray;if(ye.render(j,E,W),ae===!0&&ne.endShadows(),(Z&&N.hasRenderPass())===!1){const He=S.opaque,Ee=S.transmissive;if(T.setupLights(),W.isArrayCamera){const Ne=W.cameras;if(Ee.length>0)for(let Xe=0,nt=Ne.length;Xe<nt;Xe++){const dt=Ne[Xe];Du(He,Ee,E,dt)}at&&B.render(E);for(let Xe=0,nt=Ne.length;Xe<nt;Xe++){const dt=Ne[Xe];Uu(S,E,dt,dt.viewport)}}else Ee.length>0&&Du(He,Ee,E,W),at&&B.render(E),Uu(S,E,W)}te!==null&&H===0&&(Le.updateMultisampleRenderTarget(te),Le.updateRenderTargetMipmap(te)),Z&&N.end(L),E.isScene===!0&&E.onAfterRender(L,E,W),ue.resetDefaultState(),q=-1,X=null,M.pop(),M.length>0?(T=M[M.length-1],Le.setTextureUnits(T.state.textureUnits),ae===!0&&ne.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,U!==null&&U.renderEnd()};function No(E,W,re,Z){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const He=W.isArrayCamera?$:G;if(!E.frustumCulled||E.intersectsFrustum(He)){Z&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);const Ee=se.update(E),Ne=E.material;Ne.visible&&S.push(E,Ee,Ne,re,Fe.z,null,W)}}else if(E.isMesh||E.isLine||E.isPoints){const He=W.isArrayCamera?$:G;if(!E.frustumCulled||E.intersectsFrustum(He)){const Ee=se.update(E),Ne=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Fe.copy(Ee.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(Ne)){const Xe=Ee.groups;for(let nt=0,dt=Xe.length;nt<dt;nt++){const Ve=Xe[nt],ft=Ne[Ve.materialIndex];ft&&ft.visible&&S.push(E,Ee,ft,re,Fe.z,Ve,W)}}else Ne.visible&&S.push(E,Ee,Ne,re,Fe.z,null,W)}}}const Re=E.children;for(let He=0,Ee=Re.length;He<Ee;He++)No(Re[He],W,re,Z)}function Uu(E,W,re,Z){const{opaque:j,transmissive:Re,transparent:He}=E;T.setupLightsView(re),ae===!0&&ne.setGlobalState(L.clippingPlanes,re),Z&&V.viewport(O.copy(Z)),j.length>0&&ia(j,W,re),Re.length>0&&ia(Re,W,re),He.length>0&&ia(He,W,re),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function Du(E,W,re,Z){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){const Ve=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new cn(1,1,{generateMipmaps:!0,type:Ve?ln:gn,minFilter:In,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const Re=T.state.transmissionRenderTarget[Z.id],He=Z.viewport||O;Re.setSize(He.z*L.transmissionResolutionScale,He.w*L.transmissionResolutionScale);const Ee=L.getRenderTarget(),Ne=L.getActiveCubeFace(),Xe=L.getActiveMipmapLevel();L.setRenderTarget(Re),L.getClearColor(z),oe=L.getClearAlpha(),oe<1&&L.setClearColor(16777215,.5),L.clear(),at&&B.render(re);const nt=L.toneMapping;L.toneMapping=fi;const dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),ae===!0&&ne.setGlobalState(L.clippingPlanes,Z),ia(E,re,Z),Le.updateMultisampleRenderTarget(Re),Le.updateRenderTargetMipmap(Re),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ft=0,Bt=W.length;ft<Bt;ft++){const Rt=W[ft],{object:Tt,geometry:jt,material:We,group:rn}=Rt;if(We.side===dn&&Tt.layers.test(Z.layers)){const xt=We.side;We.side=fn,We.needsUpdate=!0,Nu(Tt,re,Z,jt,We,rn),We.side=xt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(Le.updateMultisampleRenderTarget(Re),Le.updateRenderTargetMipmap(Re))}L.setRenderTarget(Ee,Ne,Xe),L.setClearColor(z,oe),dt!==void 0&&(Z.viewport=dt),L.toneMapping=nt}function ia(E,W,re){const Z=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Re=E.length;j<Re;j++){const He=E[j],{object:Ee,geometry:Ne,group:Xe}=He;let nt=He.material;nt.allowOverride===!0&&Z!==null&&(nt=Z),Ee.layers.test(re.layers)&&Nu(Ee,W,re,Ne,nt,Xe)}}function Nu(E,W,re,Z,j,Re){U!==null&&j.isNodeMaterial&&U.setObject(E,j),E.onBeforeRender(L,W,re,Z,j,Re),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(L,W,re,Z,E,Re),j.transparent===!0&&j.side===dn&&j.forceSinglePass===!1?(j.side=fn,j.needsUpdate=!0,L.renderBufferDirect(re,W,Z,j,E,Re),j.side=Fi,j.needsUpdate=!0,L.renderBufferDirect(re,W,Z,j,E,Re),j.side=dn):L.renderBufferDirect(re,W,Z,j,E,Re),E.onAfterRender(L,W,re,Z,j,Re)}function Ou(E){let W=0;for(const re of E)re.texture!==null&&W++;return W}function nr(E,W,re){W.isScene!==!0&&(W=it);const Z=he.get(E),j=T.state.lights,Re=T.state.shadowsArray,He=j.state.version,Ee=ie.getParameters(E,j.state,Re,W,re,T.state.lightProbeGridArray),Ne=ie.getProgramCacheKey(Ee);let Xe=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;const nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=I.get(E.envMap||Z.environment,nt),Z.envMapRotation=Z.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",pt),Xe=new Map,Z.programs=Xe,Z.programVariants=new Map);let dt=Xe.get(Ne);if(dt!==void 0){if(Z.currentProgram===dt&&Z.lightsStateVersion===He)return Bu(E,Ee),dt}else Ee.uniforms=ie.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,re,Ee),E.onBeforeCompile(Ee,L),dt=ie.acquireProgram(Ee,Ne),Xe.set(Ne,dt),Z.uniforms=Ee.uniforms;const Ve=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ne.uniform),Bu(E,Ee),Z.needsLights=gm(E),Z.lightsStateVersion=He,Z.needsLights&&(Ve.ambientLightColor.value=j.state.ambient,Ve.lightProbe.value=j.state.probe,Ve.sunLights.value=j.state.sun,Ve.sunLightShadows.value=j.state.sunShadow,Ve.directionalLights.value=j.state.directional,Ve.directionalLightShadows.value=j.state.directionalShadow,Ve.spotLights.value=j.state.spot,Ve.spotLightShadows.value=j.state.spotShadow,Ve.rectAreaLights.value=j.state.rectArea,Ve.ltc_1.value=j.state.rectAreaLTC1,Ve.ltc_2.value=j.state.rectAreaLTC2,Ve.pointLights.value=j.state.point,Ve.pointLightShadows.value=j.state.pointShadow,Ve.hemisphereLights.value=j.state.hemi,Ve.sunShadowMatrix.value=j.state.sunShadowMatrix,Ve.sunShadowCascade.value=j.state.sunShadowCascade,Ve.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ve.spotLightMatrix.value=j.state.spotLightMatrix,Ve.spotLightMap.value=j.state.spotLightMap,Ve.pointShadowMatrix.value=j.state.pointShadowMatrix),Z.numLightProbeGrids=Ou(T.state.lightProbeGridArray),Z.currentProgram=dt,Z.uniformsList=null,dt}function fm(E,W,re,Z,j){const Re=he.get(E),He=Re.currentProgram.id+","+Z+","+j;let Ee=Re.programVariants.get(He);return Ee===void 0?(Ee=nr(E,W,re),Re.programVariants.set(He,Ee)):(Re.currentProgram=Ee,Re.uniformsList=null,Re.outputColorSpace=Z,Re.toneMapping=j),Ee}function Fu(E){if(E.uniformsList===null){const W=E.currentProgram.getUniforms();E.uniformsList=Za.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Bu(E,W){const re=he.get(E);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function pm(E,W,re,Z,j){W.isScene!==!0&&(W=it),Le.resetTextureUnits();const Re=W.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,Ee=te===null?L.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ct.workingColorSpace,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Xe=I.get(Z.envMap||He,Ne),nt=Z.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,dt=!!re.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ve=!!re.morphAttributes.position,ft=!!re.morphAttributes.normal,Bt=!!re.morphAttributes.color;let Rt=fi;Z.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Rt=L.toneMapping);const Tt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,jt=Tt!==void 0?Tt.length:0,We=he.get(Z),rn=T.state.lights;if(ae===!0&&(fe===!0||E!==X)){const It=E===X&&Z.id===q;ne.setState(Z,E,It)}let xt=!1,Hi=!1;Z.version===We.__version?We.needsLights&&We.lightsStateVersion!==rn.state.version||j.isBatchedMesh&&We.batching===!1||!j.isBatchedMesh&&We.batching===!0||j.isBatchedMesh&&We.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&We.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&We.instancing===!1||!j.isInstancedMesh&&We.instancing===!0||j.isSkinnedMesh&&We.skinning===!1||!j.isSkinnedMesh&&We.skinning===!0||j.isInstancedMesh&&We.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&We.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&We.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&We.instancingMorph===!1&&j.morphTexture!==null||We.envMap!==Xe||Z.fog===!0&&We.fog!==Re||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ne.numPlanes||We.numIntersection!==ne.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==dt||We.morphTargets!==Ve||We.morphNormals!==ft||We.morphColors!==Bt||We.morphTargetsCount!==jt||We.numLightProbeGrids!==Ou(T.state.lightProbeGridArray)?xt=!0:(We.outputColorSpace!==Ee||We.toneMapping!==Rt)&&(Hi=!0):(xt=!0,We.__version=Z.version);let Qt=We.currentProgram;(xt===!0||Hi===!0)&&(Qt=Hi===!0?fm(Z,W,j,Ee,Rt):nr(Z,W,j),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,Qt,We));let sa=!1,xi=!1,Vi=!1;const mt=Qt.getUniforms(),Zt=We.uniforms;if(V.useProgram(Qt.program)&&(sa=!0,xi=!0,Vi=!0),Z.id!==q&&(q=Z.id,xi=!0),sa||X!==E){V.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),mt.setValue(K,"projectionMatrix",E.projectionMatrix),mt.setValue(K,"viewMatrix",E.matrixWorldInverse);const qt=mt.map.cameraPosition;qt!==void 0&&qt.setValue(K,qe.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&mt.setValue(K,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&mt.setValue(K,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,xi=!0,Vi=!0)}if(We.needsLights&&(rn.state.sunShadowMap.length>0&&mt.setValue(K,"sunShadowMap",rn.state.sunShadowMap,Le),rn.state.directionalShadowMap.length>0&&mt.setValue(K,"directionalShadowMap",rn.state.directionalShadowMap,Le),rn.state.spotShadowMap.length>0&&mt.setValue(K,"spotShadowMap",rn.state.spotShadowMap,Le),rn.state.pointShadowMap.length>0&&mt.setValue(K,"pointShadowMap",rn.state.pointShadowMap,Le)),j.isSkinnedMesh){mt.setOptional(K,j,"bindMatrix"),mt.setOptional(K,j,"bindMatrixInverse");const It=j.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(K,"boneTexture",It.boneTexture,Le))}j.isBatchedMesh&&(mt.setOptional(K,j,"batchingTexture"),mt.setValue(K,"batchingTexture",j._matricesTexture,Le),mt.setOptional(K,j,"batchingIdTexture"),mt.setValue(K,"batchingIdTexture",j._indirectTexture,Le),mt.setOptional(K,j,"batchingColorTexture"),j._colorsTexture!==null&&mt.setValue(K,"batchingColorTexture",j._colorsTexture,Le));const En=re.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ee.update(j,re,Qt),(xi||We.receiveShadow!==j.receiveShadow)&&(We.receiveShadow=j.receiveShadow,mt.setValue(K,"receiveShadow",j.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(Zt.envMapIntensity.value=W.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=OM()),xi){if(mt.setValue(K,"toneMappingExposure",L.toneMappingExposure),We.needsLights&&mm(Zt,Vi),Re&&Z.fog===!0&&pe.refreshFogUniforms(Zt,Re),pe.refreshMaterialUniforms(Zt,Z,de,Te,T.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){const It=x;let qt=0;for(const ii of T.state.lightProbeGridArray)ii.texture!==null&&(It.textures[qt]=ii.texture,It.min[qt]=ii.boundingBox.min,It.max[qt]=ii.boundingBox.max,It.resolution[qt]=ii.resolution,qt++);for(const ii in It)It[ii].length=qt;Zt.probesSH.value=It.textures,Zt.probesMin.value=It.min,Zt.probesMax.value=It.max,Zt.probesResolution.value=It.resolution}Za.upload(K,Fu(We),Zt,Le)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Za.upload(K,Fu(We),Zt,Le),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&mt.setValue(K,"center",j.center),mt.setValue(K,"modelViewMatrix",j.modelViewMatrix),mt.setValue(K,"normalMatrix",j.normalMatrix),mt.setValue(K,"modelMatrix",j.matrixWorld),Z.uniformsGroups!==void 0){const It=Z.uniformsGroups;for(let qt=0,ii=It.length;qt<ii;qt++){const zu=It[qt];De.update(zu,Qt),De.bind(zu,Qt)}}return Qt}function mm(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.sunLights.needsUpdate=W,E.sunLightShadows.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function gm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(E,W,re){const Z=he.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),he.get(E.texture).__webglTexture=W,he.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:re,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,W){const re=he.get(E);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,re=0){te=E,k=W,H=re;let Z=null,j=!1,Re=!1;if(E){const Ee=he.get(E);if(Ee.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(K.FRAMEBUFFER,Ee.__webglFramebuffer),O.copy(E.viewport),Y.copy(E.scissor),_e=E.scissorTest,V.viewport(O),V.scissor(Y),V.setScissorTest(_e),q=-1;return}else if(Ee.__webglFramebuffer===void 0)Le.setupRenderTarget(E);else if(Ee.__hasExternalTextures)Le.rebindTextures(E,he.get(E.texture).__webglTexture,he.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const nt=E.depthTexture;if(Ee.__boundDepthTexture!==nt){if(nt!==null&&he.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(E)}}const Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Re=!0);const Xe=he.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[W])?Z=Xe[W][re]:Z=Xe[W],j=!0):E.samples>0&&Le.useMultisampledRTT(E)===!1?Z=he.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?Z=Xe[re]:Z=Xe,O.copy(E.viewport),Y.copy(E.scissor),_e=E.scissorTest}else O.copy(Be).multiplyScalar(de).floor(),Y.copy(ze).multiplyScalar(de).floor(),_e=Oe;if(re!==0&&(Z=P),V.bindFramebuffer(K.FRAMEBUFFER,Z)&&V.drawBuffers(E,Z),V.viewport(O),V.scissor(Y),V.setScissorTest(_e),j){const Ee=he.get(E.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ee.__webglTexture,re)}else if(Re){const Ee=W;for(let Ne=0;Ne<E.textures.length;Ne++){const Xe=he.get(E.textures[Ne]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ne,Xe.__webglTexture,re,Ee)}}else if(E!==null&&re!==0){const Ee=he.get(E.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ee.__webglTexture,re)}q=-1};function ku(E){const W=he.get(E);return(W.__readFormat!==E.format||W.__readType!==E.type)&&(W.__readFormat=E.format,W.__readType=E.type,W.__formatReadable=vt.textureFormatReadable(E.format),W.__typeReadable=vt.textureTypeReadable(E.type)),W}this.readRenderTargetPixels=function(E,W,re,Z,j,Re,He,Ee=0){if(!(E&&E.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){V.bindFramebuffer(K.FRAMEBUFFER,Ne);try{const Xe=E.textures[Ee],nt=Xe.format,dt=Xe.type;E.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ee);const Ve=ku(Xe);if(Ve.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-Z&&re>=0&&re<=E.height-j&&K.readPixels(W,re,Z,j,Me.convert(nt),Me.convert(dt),Re)}finally{const Xe=te!==null?he.get(te).__webglFramebuffer:null;V.bindFramebuffer(K.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,W,re,Z,j,Re,He,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=he.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(W>=0&&W<=E.width-Z&&re>=0&&re<=E.height-j){V.bindFramebuffer(K.FRAMEBUFFER,Ne);const Xe=E.textures[Ee],nt=Xe.format,dt=Xe.type;E.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ee);const Ve=ku(Xe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ft),K.bufferData(K.PIXEL_PACK_BUFFER,Re.byteLength,K.STREAM_READ),K.readPixels(W,re,Z,j,Me.convert(nt),Me.convert(dt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const Bt=te!==null?he.get(te).__webglFramebuffer:null;V.bindFramebuffer(K.FRAMEBUFFER,Bt);const Rt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Dg(K,Rt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ft),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Re),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(ft),K.deleteSync(Rt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,W=null,re=0){const Z=Math.pow(2,-re),j=Math.floor(E.image.width*Z),Re=Math.floor(E.image.height*Z),He=W!==null?W.x:0,Ee=W!==null?W.y:0;Le.setTexture2D(E,0),K.copyTexSubImage2D(K.TEXTURE_2D,re,0,0,He,Ee,j,Re),V.unbindTexture()},this.copyTextureToTexture=function(E,W,re=null,Z=null,j=0,Re=0){let He,Ee,Ne,Xe,nt,dt,Ve,ft,Bt;const Rt=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(re!==null)He=re.max.x-re.min.x,Ee=re.max.y-re.min.y,Ne=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,nt=re.min.y,dt=re.isBox3?re.min.z:0;else{const mt=Math.pow(2,-j);He=Math.floor(Rt.width*mt),Ee=Math.floor(Rt.height*mt),E.isDataArrayTexture?Ne=Rt.depth:E.isData3DTexture?Ne=Math.floor(Rt.depth*mt):Ne=1,Xe=0,nt=0,dt=0}Z!==null?(Ve=Z.x,ft=Z.y,Bt=Z.z):(Ve=0,ft=0,Bt=0);const Tt=Me.convert(W.format),jt=Me.convert(W.type);let We;W.isData3DTexture?(Le.setTexture3D(W,0),We=K.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Le.setTexture2DArray(W,0),We=K.TEXTURE_2D_ARRAY):(Le.setTexture2D(W,0),We=K.TEXTURE_2D),V.activeTexture(K.TEXTURE0),V.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,W.flipY),V.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),V.pixelStorei(K.UNPACK_ALIGNMENT,W.unpackAlignment);const rn=V.getParameter(K.UNPACK_ROW_LENGTH),xt=V.getParameter(K.UNPACK_IMAGE_HEIGHT),Hi=V.getParameter(K.UNPACK_SKIP_PIXELS),Qt=V.getParameter(K.UNPACK_SKIP_ROWS),sa=V.getParameter(K.UNPACK_SKIP_IMAGES);V.pixelStorei(K.UNPACK_ROW_LENGTH,Rt.width),V.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Rt.height),V.pixelStorei(K.UNPACK_SKIP_PIXELS,Xe),V.pixelStorei(K.UNPACK_SKIP_ROWS,nt),V.pixelStorei(K.UNPACK_SKIP_IMAGES,dt);const xi=E.isDataArrayTexture||E.isData3DTexture,Vi=W.isDataArrayTexture||W.isData3DTexture;if(E.isDepthTexture){const mt=he.get(E),Zt=he.get(W),En=he.get(mt.__renderTarget),It=he.get(Zt.__renderTarget);V.bindFramebuffer(K.READ_FRAMEBUFFER,En.__webglFramebuffer),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<Ne;qt++)xi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,he.get(E).__webglTexture,j,dt+qt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,he.get(W).__webglTexture,Re,Bt+qt)),K.blitFramebuffer(Xe,nt,Xe+He,nt+Ee,Ve,ft,Ve+He,ft+Ee,K.DEPTH_BUFFER_BIT,K.NEAREST);V.bindFramebuffer(K.READ_FRAMEBUFFER,null),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||he.has(E)){const mt=he.get(E),Zt=he.get(W);V.bindFramebuffer(K.READ_FRAMEBUFFER,A),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,F);for(let En=0;En<Ne;En++)xi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,mt.__webglTexture,j,dt+En):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,mt.__webglTexture,j),Vi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Zt.__webglTexture,Re,Bt+En):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Zt.__webglTexture,Re),j!==0?K.blitFramebuffer(Xe,nt,Xe+He,nt+Ee,Ve,ft,Ve+He,ft+Ee,K.COLOR_BUFFER_BIT,K.NEAREST):Vi?K.copyTexSubImage3D(We,Re,Ve,ft,Bt+En,Xe,nt,He,Ee):K.copyTexSubImage2D(We,Re,Ve,ft,Xe,nt,He,Ee);V.bindFramebuffer(K.READ_FRAMEBUFFER,null),V.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Vi?E.isDataTexture||E.isData3DTexture?K.texSubImage3D(We,Re,Ve,ft,Bt,He,Ee,Ne,Tt,jt,Rt.data):W.isCompressedArrayTexture?K.compressedTexSubImage3D(We,Re,Ve,ft,Bt,He,Ee,Ne,Tt,Rt.data):K.texSubImage3D(We,Re,Ve,ft,Bt,He,Ee,Ne,Tt,jt,Rt):E.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Re,Ve,ft,He,Ee,Tt,jt,Rt.data):E.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Re,Ve,ft,Rt.width,Rt.height,Tt,Rt.data):K.texSubImage2D(K.TEXTURE_2D,Re,Ve,ft,He,Ee,Tt,jt,Rt);V.pixelStorei(K.UNPACK_ROW_LENGTH,rn),V.pixelStorei(K.UNPACK_IMAGE_HEIGHT,xt),V.pixelStorei(K.UNPACK_SKIP_PIXELS,Hi),V.pixelStorei(K.UNPACK_SKIP_ROWS,Qt),V.pixelStorei(K.UNPACK_SKIP_IMAGES,sa),Re===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&K.generateMipmap(We),V.unbindTexture()},this.initRenderTarget=function(E){he.get(E).__webglFramebuffer===void 0&&Le.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Le.setTextureCube(E,0):E.isData3DTexture?Le.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Le.setTexture2DArray(E,0):Le.setTexture2D(E,0),V.unbindTexture()},this.resetState=function(){k=0,H=0,te=null,V.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Cs=160,BM=Cs+1,Td=1.4,kM={ground:{color:15136767,opacity:.84,dashed:!1},lowAir:{color:6479103,opacity:.9,dashed:!1},highAir:{color:2992383,opacity:.94,dashed:!1},min:{color:16744093,opacity:.86,dashed:!0}};function zM(i){const e=new Float32Array(Cs*3),t=new gt;t.setAttribute("position",new Lt(e,3));const n=new Qn({color:15136767,transparent:!0,opacity:.84,depthWrite:!1}),s=new Jf(t,n);s.frustumCulled=!1,s.renderOrder=4.6,s.visible=!1;const r=new Float32Array(BM*3),a=new gt;a.setAttribute("position",new Lt(r,3));const o=new l_({color:16744093,transparent:!0,opacity:.86,dashSize:16,gapSize:10,depthWrite:!1}),l=new ei(a,o);l.frustumCulled=!1,l.renderOrder=4.6,l.visible=!1;const c=new Float32Array(24),u=new gt;u.setAttribute("position",new Lt(c,3));const h=new Qn({color:15136767,transparent:!0,opacity:.72,depthWrite:!1}),d=new Ao(u,h);return d.frustumCulled=!1,d.renderOrder=4.65,d.visible=!1,i.add(s,l,d),{solid:s,solidPos:e,dashed:l,dashedPos:r,dashedMat:o,solidMat:n,ticks:d,tickPos:c,tickMat:h}}const dr=(i,e,t)=>Math.min(t,Math.max(e,i)),ws={x:0,y:0,z:0},Ad=new D;function GM(i,e){const t=new bn;t.name="ac7-weapon-range-rings",t.visible=!1,i.stage.scene.add(t);const n=[],s=[];let r=!1,a=!1,o="",l=[],c=0,u=0;function h(P){r!==P&&(r=P,r||x(),i.stage.invalidate())}const d=P=>{P.key==="Alt"&&(a&&!P.ctrlKey&&!P.metaKey&&P.preventDefault(),h(!0))},p=P=>{P.key==="Alt"&&(a&&!P.ctrlKey&&!P.metaKey&&P.preventDefault(),h(!1))},f=()=>h(!1),_=()=>{document.hidden&&h(!1)},m=i.stage.renderer.domElement,g=P=>{a=!0,h(P.altKey)},b=()=>{a=!1},y=P=>{a=!0,h(P.altKey)};window.addEventListener("keydown",d),window.addEventListener("keyup",p),window.addEventListener("blur",f),document.addEventListener("visibilitychange",_),m.addEventListener("pointerenter",g),m.addEventListener("pointerleave",b),m.addEventListener("pointermove",y);function x(){t.visible=!1;for(const P of n)P.solid.visible=!1,P.dashed.visible=!1,P.ticks.visible=!1;e.hidden=!0;for(const P of s)P.hidden=!0;o="",l=[]}function S(P){for(;n.length<P;)n.push(zM(t))}function T(P){for(;s.length<P;){const A=document.createElement("div");A.className="range-tag",A.hidden=!0;const F=document.createElement("strong"),k=document.createElement("span");A.append(F,k),e.append(A),s.push(A)}}function v(P){const A=i.scene;if(!A)return null;const F=A.byId.get(P);if(!F)return null;const{phase:k,carrier:H}=Bs(F,i.time);if(k==="absent")return null;if(k==="carried"&&H){const te=A.byId.get(H);if(te&&Ft(te.track,i.time,ws))return{x:ws.x,z:ws.z}}return Ft(F.track,i.time,ws)?{x:ws.x,z:ws.z}:null}function M(P,A,F){const k=i.surfaceSnapshot();if(!k)return;const{bounds:H,height:te}=k,q=(X,O)=>te(dr(X,H.xmin,H.xmax),dr(O,H.zmin,H.zmax))+Td;S(F.length);for(let X=0;X<n.length;X++){const O=n[X];if(X>=F.length){O.solid.visible=!1,O.dashed.visible=!1,O.ticks.visible=!1;continue}const Y=F[X],_e=kM[Y.kind],z=Y.worldRadius;if(_e.dashed){for(let ge=0;ge<=Cs;ge++){const Te=ge/Cs*Math.PI*2,de=P+Math.cos(Te)*z,we=A+Math.sin(Te)*z;O.dashedPos[ge*3]=de,O.dashedPos[ge*3+1]=q(de,we),O.dashedPos[ge*3+2]=we}O.dashed.geometry.attributes.position.needsUpdate=!0,O.dashedMat.color.setHex(_e.color),O.dashedMat.opacity=_e.opacity,O.dashedMat.dashSize=Math.max(8,z*.032),O.dashedMat.gapSize=Math.max(6,z*.022),O.dashed.computeLineDistances(),O.dashed.visible=!0,O.solid.visible=!1}else{for(let ge=0;ge<Cs;ge++){const Te=ge/Cs*Math.PI*2,de=P+Math.cos(Te)*z,we=A+Math.sin(Te)*z;O.solidPos[ge*3]=de,O.solidPos[ge*3+1]=q(de,we),O.solidPos[ge*3+2]=we}O.solid.geometry.attributes.position.needsUpdate=!0,O.solidMat.color.setHex(_e.color),O.solidMat.opacity=_e.opacity,O.solid.visible=!0,O.dashed.visible=!1}const oe=dr(z*.032,4,28);for(let ge=0;ge<4;ge++){const Te=ge*Math.PI/2,de=Math.cos(Te),we=Math.sin(Te),rt=P+de*z,Be=A+we*z,ze=P+de*Math.max(0,z-oe),Oe=A+we*Math.max(0,z-oe),G=ge*6;O.tickPos[G]=rt,O.tickPos[G+1]=q(rt,Be)+.2,O.tickPos[G+2]=Be,O.tickPos[G+3]=ze,O.tickPos[G+4]=q(ze,Oe)+.2,O.tickPos[G+5]=Oe}O.ticks.geometry.attributes.position.needsUpdate=!0,O.tickMat.color.setHex(_e.color),O.tickMat.opacity=_e.opacity*.85,O.ticks.visible=!0}t.visible=F.length>0}function N(P,A,F){const k=i.surfaceSnapshot();if(!k||!F.length){e.hidden=!0;return}const{bounds:H,height:te}=k,q=(Oe,G)=>te(dr(Oe,H.xmin,H.xmax),dr(G,H.zmin,H.zmax))+Td+.5,X=i.stage.camera.position;let O=P-X.x,Y=A-X.z;const _e=Math.hypot(O,Y);_e>.001?(O/=_e,Y/=_e):(O=0,Y=-1);const z=Math.atan2(Y,O),oe=m.getBoundingClientRect(),ge=e.parentElement?.getBoundingClientRect()??oe,Te=oe.left-ge.left,de=oe.top-ge.top,we=i.stage.width,rt=i.stage.height,Be=[0,.35,-.35,.75,-.75,Math.PI,Math.PI+.4,Math.PI-.4],ze=[];for(let Oe=0;Oe<F.length;Oe++){const G=F[Oe];let $=null;for(const ae of Be){const fe=z+ae,me=P+Math.cos(fe)*G.worldRadius,qe=A+Math.sin(fe)*G.worldRadius;Ad.set(me,q(me,qe),qe);const Fe=i.stage.toScreen(Ad);if(Fe&&Fe.x>=44&&Fe.x<=we-44&&Fe.y>=68&&Fe.y<=rt-78){$=Fe;break}}$&&ze.push({idx:Oe,ring:G,x:Te+$.x,y:de+$.y})}ze.sort((Oe,G)=>Oe.y-G.y);for(let Oe=1;Oe<ze.length;Oe++){const G=ze[Oe-1],$=ze[Oe];Math.abs($.x-G.x)<160&&$.y-G.y<38&&($.y=G.y+38)}T(ze.length),e.hidden=ze.length===0;for(let Oe=0;Oe<s.length;Oe++){const G=s[Oe];if(Oe>=ze.length){G.hidden=!0;continue}const $=ze[Oe];G.hidden=!1,G.dataset.kind=$.ring.kind;const[ae,fe]=G.children;ae.textContent=`${$.ring.displayMeters}m`,fe.textContent=$.ring.label,G.style.transform=`translate(${Math.round($.x)}px, ${Math.round($.y)}px) translate(-50%, -50%)`}}function L(){const P=i.root.classList.contains("rv-ui-hidden")||i.root.classList.contains("rv-trail-mode"),A=i.hovered;if(!r||P||A===null||!i.scene){(t.visible||!e.hidden)&&(x(),i.stage.invalidate());return}const F=i.scene.byId.get(A);if(!F){(t.visible||!e.hidden)&&(x(),i.stage.invalidate());return}const k=v(A);if(!k){(t.visible||!e.hidden)&&(x(),i.stage.invalidate());return}const H=vf(F.unit);if(H===void 0){xf(F.unit).then(()=>i.stage.invalidate()),(t.visible||!e.hidden)&&(x(),i.stage.invalidate());return}if(H===null){(t.visible||!e.hidden)&&(x(),i.stage.invalidate());return}const te=ui(),q=Fr(F,i.time),X=`${F.id}|${F.unit}|${q}|${te}|${Math.round(k.x*2)}|${Math.round(k.z*2)}`;if(X!==o){const O=bf(H,F.options??[],te);l=Am(O,q,te),c=k.x,u=k.z,o=X,M(k.x,k.z,l),i.stage.invalidate()}}function C(){if(!t.visible||!l.length){e.hidden||(e.hidden=!0);return}N(c,u,l)}function U(){L(),C()}return{sync3D:L,syncLabels:C,refresh:U,setAltForTest(P){h(P)},dispose(){window.removeEventListener("keydown",d),window.removeEventListener("keyup",p),window.removeEventListener("blur",f),document.removeEventListener("visibilitychange",_),m.removeEventListener("pointerenter",g),m.removeEventListener("pointerleave",b),m.removeEventListener("pointermove",y),t.removeFromParent();for(const P of n)P.solid.geometry.dispose(),P.solidMat.dispose(),P.dashed.geometry.dispose(),P.dashedMat.dispose(),P.ticks.geometry.dispose(),P.tickMat.dispose();e.replaceChildren()}}}function HM(i){const e=Math.max(1,i.xmax-i.xmin),t=Math.max(1,i.zmax-i.zmin),n=Math.max(e,t),s=n/100,r=n/10,a=Math.max(4,Math.round(e/r)),o=Math.max(4,Math.round(t/r));return{cols:a,rows:o,stepX:e/a,stepZ:t/o,widthX:e,depthZ:t,centerX:(i.xmin+i.xmax)/2,centerZ:(i.zmin+i.zmax)/2,maxSpan:n,unitScale:s}}const po=(i,e,t)=>Math.min(t,Math.max(e,i));function wl(i,e,t){const n=Math.max(1e-6,t.xmax-t.xmin),s=Math.max(1e-6,t.zmax-t.zmin);return{u:po((i-t.xmin)/n*100,0,100),v:po((e-t.zmin)/s*100,0,100)}}function VM(i,e,t){const n=po(i,0,100)/100,s=po(e,0,100)/100;return{x:t.xmin+n*(t.xmax-t.xmin),z:t.zmin+s*(t.zmax-t.zmin)}}function WM(i,e,t=140,n=140){const s=Math.max(1,i.xmax-i.xmin),r=Math.max(1,i.zmax-i.zmin),a=new Float32Array((t+1)*(n+1));let o=1/0,l=-1/0;for(let g=0;g<=n;g++){const b=i.zmin+g/n*r;for(let y=0;y<=t;y++){const x=i.xmin+y/t*s,S=e(x,b),T=Number.isFinite(S)?S:0;a[g*(t+1)+y]=T,T<o&&(o=T),T>l&&(l=T)}}if(!Number.isFinite(o)||!Number.isFinite(l))return{minor:new Float32Array(0),major:new Float32Array(0),interval:4,minY:0,maxY:0};const c=l-o;if(c<.75)return{minor:new Float32Array(0),major:new Float32Array(0),interval:4,minY:o,maxY:l};const u=c>360?12:c>200?8:c>110?6:4,h=Math.floor(o/u)*u+.5,d=Math.min(72,Math.ceil((l-h)/u)+1),p=[],f=[],_=(g,b)=>({x:i.xmin+g/t*s,z:i.zmin+b/n*r,h:a[b*(t+1)+g]}),m=(g,b,y)=>{const x=Math.min(g.h,b.h,y.h),S=Math.max(g.h,b.h,y.h),T=Math.max(0,Math.ceil((x-h)/u)),v=Math.min(d-1,Math.floor((S-h)/u));for(let M=T;M<=v;M++){const N=h+M*u,L=M%3===0,C=L?f:p,U=L?1.15:.75;let P=0,A=0,F=0,k=0,H=0;const te=[[g,b],[b,y],[y,g]];for(const[q,X]of te){if(q.h<N==X.h<N)continue;const O=X.h-q.h;if(Math.abs(O)<1e-6)continue;const Y=(N-q.h)/O,_e=q.x+(X.x-q.x)*Y,z=q.z+(X.z-q.z)*Y;P===0?(A=_e,F=z):(k=_e,H=z),P++}P===2&&C.push(A,N+U,F,k,N+U,H)}};for(let g=0;g<n;g++)for(let b=0;b<t;b++){const y=_(b,g),x=_(b+1,g),S=_(b,g+1),T=_(b+1,g+1);m(y,x,S),m(x,T,S)}return{minor:Float32Array.from(p),major:Float32Array.from(f),interval:u,minY:o,maxY:l}}function Gn(i,e,t,n,s){if(!e.length)return null;const r=new gt,a=e instanceof Float32Array?e:Float32Array.from(e);r.setAttribute("position",new _t(a,3));const o=new Qn({color:t,opacity:n,transparent:n<1,depthWrite:!1}),l=new Ao(r,o);return l.renderOrder=s,i.add(l),l}function XM(i,e,t){const n=e.maxSpan*7.2,s=new Dn(n,n).rotateX(-Math.PI/2),r=new bt({transparent:!1,depthWrite:!0,uniforms:{uCenter:{value:[e.centerX,e.centerZ]},uScale:{value:e.unitScale},uLampTint:{value:new Ce(2985215)}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec2 uCenter;
      uniform float uScale;
      uniform vec3 uLampTint;
      varying vec3 vWorld;
      void main() {
        vec2 p = (vWorld.xz - uCenter) / max(uScale, 1.0);
        float dist = length(p);
        float fade = smoothstep(190.0, 48.0, dist);

        vec2 majorCell = abs(fract(p / 10.0 + 0.5) - 0.5) * 10.0;
        vec2 fw = max(fwidth(p), vec2(0.02));
        float majorLine = 1.0 - smoothstep(0.0, max(fw.x, fw.y) * 1.15, min(majorCell.x, majorCell.y));

        vec2 dotCell = abs(fract(p / 2.5 + 0.5) - 0.5) * 2.5;
        float microDot = 1.0 - smoothstep(0.05, 0.14 + max(fw.x, fw.y) * 0.65, length(dotCell));
        float onMajorAxis = 1.0 - smoothstep(0.08, 0.25, min(majorCell.x, majorCell.y));

        float sideWash = smoothstep(42.0, 120.0, abs(p.x)) * exp(-abs(p.y - 20.0) * 0.022) * fade;
        float tableSheen = exp(-dist * 0.018) * 0.006;

        vec3 col = vec3(0.0005, 0.0014, 0.0038);
        col += majorLine * fade * vec3(0.0055, 0.014, 0.028);
        col += microDot * onMajorAxis * fade * vec3(0.016, 0.042, 0.078);
        col += uLampTint * (sideWash * 0.016 + tableSheen);

        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),a=new wt(s,r);return a.position.set(e.centerX,t,e.centerZ),a.renderOrder=-3,i.add(a),r}function KM(i,e,t,n){if(typeof document>"u")return;const s=t.unitScale,r=(o,l,c,u,h,d)=>{const p=document.createElement("canvas");p.width=o,p.height=l;const f=p.getContext("2d");if(!f)return;f.clearRect(0,0,o,l),f.fillStyle="#c8ecff",f.textBaseline="middle",f.textAlign="center",h(f,o,l);const _=new Qf(p);_.anisotropy=4;const m=new Dn(c,u).rotateX(-Math.PI/2),g=new Di({map:_,transparent:!0,opacity:.82,depthWrite:!1}),b=new wt(m,g);b.position.set(...d),b.renderOrder=2,i.add(b)},a=Array.from({length:t.cols},(o,l)=>String.fromCharCode(65+l));r(2048,128,t.widthX+6*s,5.4*s,(o,l,c)=>{const u=3*s/(t.widthX+6*s)*l,h=l-u*2;o.font="600 44px 'Cascadia Mono', Consolas, monospace",a.forEach((d,p)=>{o.fillText(d,u+(p+.5)/t.cols*h,c*.62)}),o.font="500 22px 'Cascadia Mono', Consolas, monospace",o.globalAlpha=.72,"ABCDEFGHIJ".split("").forEach((d,p)=>{o.fillText(d,u+(p+.5)/(t.cols*10)*h,c*.18)})},[t.centerX,n+.5,e.zmax+4*s]),r(1024,64,t.widthX+4*s,3.5*s,(o,l,c)=>{const u=2*s/(t.widthX+4*s)*l,h=l-u*2;o.font="500 26px 'Cascadia Mono', Consolas, monospace",o.globalAlpha=.62,a.forEach((d,p)=>{o.fillText(d,u+(p+.5)/t.cols*h,c*.5)})},[t.centerX,n+.5,e.zmin-3.2*s]),r(128,2048,5*s,t.depthZ+6*s,(o,l,c)=>{const u=3*s/(t.depthZ+6*s)*c,h=c-u*2;o.font="600 42px 'Cascadia Mono', Consolas, monospace";for(let d=0;d<t.rows;d++)o.fillText(String(d+1),l*.42,u+(d+.5)/t.rows*h)},[e.xmin-3.8*s,n+.5,t.centerZ]),r(1024,64,t.widthX,2.5*s,(o,l,c)=>{o.font="600 22px 'Cascadia Mono', Consolas, monospace",o.globalAlpha=.76,o.fillText("45",l*.2,c*.54),o.fillText("30",l*.5,c*.54),o.fillText("15",l*.8,c*.54)},[t.centerX,n+1.8,t.centerZ+.1*t.depthZ+1.6*s])}function qM(i,e){const t=new bn;t.name="Ac7Cartography";const n=HM(i),s=n.unitScale,r=WM(i,e),a=r.minY+.6,o=XM(t,n,r.minY-8),l=(G,$)=>e(G,$)+.9,c=[],u=80,h=Math.max(40,Math.round(80*n.depthZ/n.widthX));for(let G=0;G<=n.rows;G++){const $=i.zmin+G*n.stepZ;for(let ae=0;ae<u;ae++){const fe=i.xmin+ae/u*n.widthX,me=i.xmin+(ae+1)/u*n.widthX;c.push(fe,l(fe,$),$,me,l(me,$),$)}}for(let G=0;G<=n.cols;G++){const $=i.xmin+G*n.stepX;for(let ae=0;ae<h;ae++){const fe=i.zmin+ae/h*n.depthZ,me=i.zmin+(ae+1)/h*n.depthZ;c.push($,l($,fe),fe,$,l($,me),me)}}Gn(t,c,8110822,.3,.5);const d=[],p=2.5*s,f=.85*s;for(let G=0;G<n.rows;G++){const $=i.zmin+(G+.5)*n.stepZ;for(let ae=i.xmin;ae<i.xmax;ae+=p){const fe=Math.min(i.xmax,ae+f);d.push(ae,l(ae,$),$,fe,l(fe,$),$)}}for(let G=0;G<n.cols;G++){const $=i.xmin+(G+.5)*n.stepX;for(let ae=i.zmin;ae<i.zmax;ae+=p){const fe=Math.min(i.zmax,ae+f);d.push($,l($,ae),ae,$,l($,fe),fe)}}Gn(t,d,4949930,.14,.4);const _=[],m=[],g=.62*s;for(let G=0;G<=n.cols;G++){const $=i.xmin+G*n.stepX;for(let ae=0;ae<=n.rows;ae++){const fe=i.zmin+ae*n.stepZ,me=l($,fe)+.3;_.push($-g,me,fe,$+g,me,fe,$,me,fe-g,$,me,fe+g),m.push($,me+.2,fe)}}Gn(t,_,13364991,.82,.7);const b=new Ce().setRGB(1.15,1.55,2.15),y=new gt;y.setAttribute("position",new _t(m,3));const x=new Lr(y,new uo({color:b,size:2.3,sizeAttenuation:!1,depthWrite:!1}));x.renderOrder=.8,t.add(x);const S=[];for(let G=0;G<=n.rows;G++){const $=i.zmin+G*n.stepZ;for(let ae=0;ae<n.cols;ae++)for(let fe=1;fe<=4;fe++){const me=i.xmin+(ae+fe/5)*n.stepX;S.push(me,l(me,$)+.2,$)}}for(let G=0;G<=n.cols;G++){const $=i.xmin+G*n.stepX;for(let ae=0;ae<n.rows;ae++)for(let fe=1;fe<=4;fe++){const me=i.zmin+(ae+fe/5)*n.stepZ;S.push($,l($,me)+.2,me)}}const T=new gt;T.setAttribute("position",new _t(S,3));const v=new Lr(T,new uo({color:9098485,size:1.5,sizeAttenuation:!1,transparent:!0,opacity:.52,depthWrite:!1}));v.renderOrder=.6,t.add(v);const M=1.55*s,N=2.25*s,L=i.xmin-M,C=i.xmax+M,U=i.zmin-M,P=i.zmax+M,A=i.xmin-N,F=i.xmax+N,k=i.zmin-N,H=i.zmax+N;Gn(t,[L,a,U,C,a,U,C,a,U,C,a,P,C,a,P,L,a,P,L,a,P,L,a,U,A,a,H,F,a,H,A,a,k,A,a,H],10279157,.66,.7);const q=[],X=n.cols*10,O=n.rows*10;for(let G=0;G<=X;G++){const $=i.xmin+G/X*n.widthX,ae=G%10===0,fe=G%5===0,me=(ae?1.85:fe?1.15:.62)*s;if(q.push($,a,i.zmax,$,a,i.zmax+me),G%2===0){const qe=(ae?1.35:.52)*s;q.push($,a,i.zmin,$,a,i.zmin-qe)}}for(let G=0;G<=O;G++){const $=i.zmin+G/O*n.depthZ,ae=G%10===0,fe=G%5===0,me=(ae?1.85:fe?1.15:.62)*s;if(q.push(i.xmin,a,$,i.xmin-me,a,$),G%2===0){const qe=(ae?1.35:.52)*s;q.push(i.xmax,a,$,i.xmax+qe,a,$)}}Gn(t,q,11855100,.68,.7);const Y=A-1.2*s,_e=H+1.2*s,z=1.1*s;Gn(t,[Y-z,a,_e,Y+z,a,_e,Y,a,_e-z,Y,a,_e+z,A,a,H,A-2.8*s,a,H,A,a,H,A,a,H+2.8*s],13955839,.85,.8);const oe=n.centerZ+.1*n.depthZ,ge=n.widthX*.72,Te=n.centerX-ge,de=n.centerX+ge,we=(G,$)=>G>=i.xmin&&G<=i.xmax&&$>=i.zmin&&$<=i.zmax?l(G,$)+.25:a,rt=[],Be=1.25*s;for(let G=Te;G<de;G+=Be){const $=Math.min(de,G+Be);rt.push(G,we(G,oe),oe,$,we($,oe),oe),rt.push(G,we(G,oe+.36*s),oe+.36*s,$,we($,oe+.36*s),oe+.36*s)}for(let G=0;G<=Math.round((de-Te)/Be);G++){const $=Te+G*Be,ae=G%8===0,fe=G%4===0,me=(ae?1.05:fe?.65:.36)*s,qe=we($,oe+.36*s);rt.push($,qe,oe+.36*s,$,qe,oe+.36*s+me)}Gn(t,rt,12774143,.62,.7);const ze=[];for(const G of[-.3,0,.3]){const $=n.centerX+G*n.widthX,ae=1.2*s,fe=we($,oe)+.4;ze.push($-ae,fe,oe,$+ae,fe,oe,$,fe,oe-ae,$,fe,oe+ae)}Gn(t,ze,b,.92,.8),KM(t,i,n,a),Gn(t,r.minor,6136511,.48,.6);const Oe=new Ce().setRGB(.22,1.05,2.15);return Gn(t,r.major,Oe,.72,.75),{group:t,setLampColor(G){o.uniforms.uLampTint.value.setHex(G)},dispose(){t.traverse(G=>{if(G instanceof wt||G instanceof ei||G instanceof Lr){G.geometry.dispose();const $=Array.isArray(G.material)?G.material:[G.material];for(const ae of $)"map"in ae&&ae.map instanceof Qf&&ae.map.dispose(),ae.dispose()}})}}}class Po{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $M=new er(-1,1,1,-1,0,1);class YM extends gt{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const ZM=new YM;class Ru{constructor(e){this._mesh=new wt(ZM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$M)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}const Na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class JM extends Po{constructor(){super(),this.isOutputPass=!0,this.uniforms=$r.clone(Na.uniforms),this.material=new hp({name:Na.name,uniforms:this.uniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Ru(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===eu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===tu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===su?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ru?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===iu&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class jM extends Po{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}class Tl extends Po{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$r.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ru(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Ja={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},QM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class qs extends Po{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new be(e.x,e.y):new be(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,a,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new cn(r,a,{type:ln,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const d=new cn(r,a,{type:ln,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=QM;this.highPassUniforms=$r.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$r.clone(Ja.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,premultipliedAlpha:!0,blending:gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new Di,this._fsQuad=new Ru(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new be(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=qs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new bt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new be(.5,.5)},direction:{value:new be(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}qs.BlurDirectionX=new be(1,0);qs.BlurDirectionY=new be(0,1);const qn={bloom:{enabled:!0,strength:.64,radius:.34,threshold:.56},dof:{enabled:!0,maxBlur:7.5,focusRange:.22,focusOffset:0,nearWeight:1.25,farWeight:1.35,bokehGain:.45}},eS=`
  uniform float uIsOrtho;
  uniform vec3 uCameraPos;
  uniform vec3 uFocusPoint;
  uniform vec3 uCamForward;
  uniform mat4 uInvViewProj;
  uniform float uFocusY;
  uniform float uFocusDist;
  uniform float uFocusRange;
  uniform float uFocusOffset;
  uniform float uNearWeight;
  uniform float uFarWeight;

  float computeCoc(vec2 uv) {
    vec4 ndcNear = vec4(uv * 2.0 - 1.0, -1.0, 1.0);
    vec4 ndcFar  = vec4(uv * 2.0 - 1.0,  1.0, 1.0);
    vec4 wNear = uInvViewProj * ndcNear;
    vec4 wFar  = uInvViewProj * ndcFar;
    vec3 rayOrigin = wNear.xyz / wNear.w;
    vec3 rayDir = normalize(wFar.xyz / wFar.w - rayOrigin);

    if (rayDir.y >= -0.015) {
      return clamp(uFarWeight, 0.0, 1.6);
    }

    float rel = 0.0;
    if (uIsOrtho > 0.5) {
      float tHit = (uFocusY - rayOrigin.y) / rayDir.y;
      vec3 hitPos = rayOrigin + rayDir * tHit;
      float targetDist = max(uFocusDist, 1.0);
      rel = (dot(hitPos - uFocusPoint, uCamForward) - targetDist * uFocusOffset) / targetDist;
    } else {
      float hitDist = (uFocusY - uCameraPos.y) / rayDir.y;
      if (hitDist <= 0.0) {
        return clamp(uFarWeight, 0.0, 1.6);
      }
      float targetDist = max(uFocusDist * (1.0 + uFocusOffset), 0.5);
      rel = (hitDist - targetDist) / targetDist;
    }

    float coc = 0.0;
    if (rel < 0.0) {
      coc = smoothstep(uFocusRange * 0.78, uFocusRange * 0.78 + 0.52, -rel) * uNearWeight;
    } else {
      coc = smoothstep(uFocusRange, uFocusRange + 0.88, rel) * uFarWeight;
    }
    return clamp(coc, 0.0, 1.6);
  }
`;function Ed(i){const e=qn.dof;return{uniforms:{tDiffuse:{value:null},uResolution:{value:new be(1,1)},uPixelRatio:{value:1},uAxis:{value:new be(i[0],i[1])},uIsOrtho:{value:0},uCameraPos:{value:new D},uFocusPoint:{value:new D},uCamForward:{value:new D(0,-1,0)},uInvViewProj:{value:new Ye},uFocusY:{value:0},uFocusDist:{value:1200},uMaxBlur:{value:e.maxBlur},uFocusRange:{value:e.focusRange},uFocusOffset:{value:e.focusOffset},uNearWeight:{value:e.nearWeight},uFarWeight:{value:e.farWeight},uBokehGain:{value:e.bokehGain}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform float uPixelRatio;
      uniform vec2 uAxis;
      uniform float uMaxBlur;
      uniform float uBokehGain;
      varying vec2 vUv;

      ${eS}

      const int HALF_TAPS = 10;

      void main() {
        vec4 center = texture2D(tDiffuse, vUv);
        float coc = computeCoc(vUv);
        float radiusPx = coc * uMaxBlur * uPixelRatio;

        if (radiusPx < 0.25) {
          gl_FragColor = center;
          return;
        }

        vec2 stepUv = (uAxis * (radiusPx / float(HALF_TAPS))) / uResolution;
        vec3 accum = center.rgb;
        float totalWeight = 1.0;

        for (int i = -HALF_TAPS; i <= HALF_TAPS; i++) {
          if (i == 0) continue;
          float t = float(i) / float(HALF_TAPS);
          vec2 sampleUv = clamp(vUv + stepUv * float(i), vec2(0.001), vec2(0.999));
          float sampleCoc = computeCoc(sampleUv);
          float leakGuard = smoothstep(0.0, 0.35, sampleCoc);
          float kernel = exp(-t * t * 1.45) * mix(0.25, 1.0, leakGuard);

          vec3 s = texture2D(tDiffuse, sampleUv).rgb;
          float lum = dot(s, vec3(0.2126, 0.7152, 0.0722));
          float bokehBoost = 1.0 + min(lum, 2.5) * uBokehGain * min(coc, 1.0);
          float w = kernel * bokehBoost;
          accum += s * w;
          totalWeight += w;
        }

        gl_FragColor = vec4(accum / totalWeight, center.a);
      }`}}function tS(i,e){const t=new cn(Math.max(1,Math.round(i)),Math.max(1,Math.round(e)),{type:ln,depthBuffer:!0,stencilBuffer:!0,samples:4,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1});return t.texture.name="Ac7Post.scene",t}function Rd(i,e,t="Ac7Post.post"){const n=new cn(Math.max(1,Math.round(i)),Math.max(1,Math.round(e)),{type:ln,depthBuffer:!1,stencilBuffer:!1,samples:0});return n.texture.name=t,n}class nS{renderer;sceneTarget;postTargetA;postTargetB;scenePass;copyPass;bloomPass;dofPasses;outputPass;bloomEnabled=qn.bloom.enabled;dofEnabled=qn.dof.enabled;viewProj=new Ye;invViewProj=new Ye;camForward=new D;constructor(e,t,n,s,r,a){this.renderer=e;const o=Math.max(1,Math.round(s*a)),l=Math.max(1,Math.round(r*a));this.sceneTarget=tS(o,l),this.postTargetA=Rd(o,l,"Ac7Post.postA"),this.postTargetB=Rd(o,l,"Ac7Post.postB"),this.scenePass=new jM(t,n),this.scenePass.renderToScreen=!1,this.copyPass=new Tl(Ja),this.copyPass.material.blending=ts,this.copyPass.material.depthTest=!1,this.copyPass.material.depthWrite=!1,this.copyPass.renderToScreen=!1;const c=qn.bloom;this.bloomPass=new qs(new be(o,l),c.strength,c.radius,c.threshold),this.bloomPass.renderToScreen=!1,this.dofPasses=[new Tl(Ed([1,0])),new Tl(Ed([0,1]))];for(const u of this.dofPasses)u.material.depthTest=!1,u.material.depthWrite=!1,u.renderToScreen=!1;this.outputPass=new JM,this.outputPass.renderToScreen=!0,this.setSize(s,r,a),this.applyTuning(qn)}setSize(e,t,n){const s=Math.max(1,Math.round(Math.max(1,e)*n)),r=Math.max(1,Math.round(Math.max(1,t)*n));this.sceneTarget.setSize(s,r),this.postTargetA.setSize(s,r),this.postTargetB.setSize(s,r),this.bloomPass.resolution.set(s,r),this.bloomPass.setSize(s,r);for(const a of this.dofPasses)a.uniforms.uResolution.value.set(s,r),a.uniforms.uPixelRatio.value=n}applyTuning(e){this.bloomEnabled=e.bloom.enabled,this.bloomPass.enabled=e.bloom.enabled,this.bloomPass.strength=e.bloom.strength,this.bloomPass.radius=e.bloom.radius,this.bloomPass.threshold=e.bloom.threshold,this.dofEnabled=e.dof.enabled&&e.dof.maxBlur>.05;for(const t of this.dofPasses)t.enabled=this.dofEnabled,t.uniforms.uMaxBlur.value=e.dof.maxBlur,t.uniforms.uFocusRange.value=e.dof.focusRange,t.uniforms.uFocusOffset.value=e.dof.focusOffset,t.uniforms.uNearWeight.value=e.dof.nearWeight,t.uniforms.uFarWeight.value=e.dof.farWeight,t.uniforms.uBokehGain.value=e.dof.bokehGain}render(e,t,n){const s=this.renderer.getRenderTarget();this.scenePass.camera=e,this.scenePass.render(this.renderer,this.postTargetA,this.sceneTarget,0,!1);let r=this.sceneTarget,a=this.postTargetA;if(this.bloomEnabled&&(this.copyPass.render(this.renderer,this.postTargetA,this.sceneTarget,0,!1),this.bloomPass.render(this.renderer,this.postTargetB,this.postTargetA,0,!1),r=this.postTargetA,a=this.postTargetB),this.dofEnabled){e.updateMatrixWorld(),this.viewProj.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.invViewProj.copy(this.viewProj).invert();const o=e instanceof er,l=o?n:e.position.distanceTo(t);e.getWorldDirection(this.camForward);for(const c of this.dofPasses){c.uniforms.uIsOrtho.value=o?1:0,c.uniforms.uInvViewProj.value.copy(this.invViewProj),c.uniforms.uCameraPos.value.copy(e.position),c.uniforms.uFocusPoint.value.copy(t),c.uniforms.uCamForward.value.copy(this.camForward),c.uniforms.uFocusY.value=t.y,c.uniforms.uFocusDist.value=Math.max(l,1),c.render(this.renderer,a,r,0,!1);const u=a;a=r===this.sceneTarget?this.postTargetB:r,r=u}}this.outputPass.render(this.renderer,a,r,0,!1),this.renderer.setRenderTarget(s)}dispose(){this.scenePass.dispose(),this.copyPass.dispose(),this.bloomPass.dispose();for(const e of this.dofPasses)e.dispose();this.outputPass.dispose(),this.sceneTarget.dispose(),this.postTargetA.dispose(),this.postTargetB.dispose()}}const iS=""+new URL("caption-icons-BAlRzrHd.webp",import.meta.url).href,sS=16,rS=96,aS=44,oS=JSON.parse('["BALLOON-Label.webp","BALT_LEO2A7-Label.webp","BALT_LEO2A7_TRAIN-Label.webp","BLT_CV9035-Label.webp","BLT_EST_SCOUTS-Label.webp","BLT_GELEZINIS-Label.webp","BLT_JAGER-Label.webp","BLT_JALAVAE-Label.webp","BLT_MEHANIZETIE-Label.webp","BLT_PZH2000-Label.webp","BLT_RARDEN-Label.webp","BLT_RESERVISTS-Label.webp","BLT_SNIPER-Label.webp","BLT_SPIKE-Label.webp","BLT_UNIMOG-Label.webp","BLT_VILKAS-Label.webp","BLT_XA180-Label.webp","DLC2_AS360-label.webp","DLC2_C27J_SPARTAN-label.webp","DLC2_CV9035-label.webp","DLC2_CV9035_SPIKE-Label.webp","DLC2_EST_SCOUTS-label.webp","DLC2_ESTSOF-label.webp","DLC2_GELEZINIS-label.webp","DLC2_GMG-label.webp","DLC2_GROM-label.webp","DLC2_GWAGEN_AT-label.webp","DLC2_HUMVEE-label.webp","DLC2_IRIST-label.webp","DLC2_JAGER-label.webp","DLC2_JALAVAE-label.webp","DLC2_JAVELIN-label.webp","DLC2_K9EST-label.webp","DLC2_KAITSELIIT-label.webp","DLC2_KASP-label.webp","DLC2_KNT-label.webp","DLC2_L39_ALBATROS-label.webp","DLC2_LAND_ROVER-label.webp","DLC2_LEO2A8-label.webp","DLC2_M109O-label.webp","DLC2_M113_PANZERMORSER-label.webp","DLC2_M2-label.webp","DLC2_M2_GMG-label.webp","DLC2_MILAN_ER-label.webp","DLC2_MRCV-label.webp","DLC2_MRCV_BUSHMASTER2-Label.webp","DLC2_MRCV_JAVELIN-Label.webp","DLC2_NASAMS-label.webp","DLC2_PIORUN-label.webp","DLC2_PZH2000-label.webp","DLC2_RARDEN-label.webp","DLC2_RBS70-label.webp","DLC2_SISU_E13TP-label.webp","DLC2_SNAIPERU_KOMANDA-label.webp","DLC2_SNAIPRID-label.webp","DLC2_SPARTAN.webp","DLC2_SPARTAN_SPIKE-Label.webp","DLC2_SPIKE_LR-label.webp","DLC2_SUV-label.webp","DLC2_TGB_1111-label.webp","DLC2_TGB_RBS-Label.webp","DLC2_UH60M-label.webp","DLC2_UNIMOG_MISTRAL-label.webp","DLC2_UNIMOG_ZU_23_2-label.webp","DLC2_VILKAS-label.webp","DLC2_XA180-label.webp","DLC2_ZALIUKAI-label.webp","DLC2_ZEMESSARDZE-label.webp","DLC3_AN26-Label.webp","DLC3_BARS-Label.webp","DLC3_BARS_IGLA-Label.webp","DLC3_BARS_KORNET-Label.webp","DLC3_BMPT_GADUKA-Label.webp","DLC3_BPM97_2A72-Label.webp","DLC3_BPM97_GSCH30_IGLA-Label.webp","DLC3_BPM97_KORD-Label.webp","DLC3_BPM97_SPITSA-Label.webp","DLC3_BPM97_SPITSA_ATGM-Label.webp","DLC3_BPM97_STRELA10-Label.webp","DLC3_CHABORZ_AGS-Label.webp","DLC3_CHABORZ_GSHG-Label.webp","DLC3_CHABORZ_KORD-Label.webp","DLC3_CHABORZ_KORNET-Label.webp","DLC3_FLOKS-Label.webp","DLC3_FSB_SNIPER-Label.webp","DLC3_FSB_SNIPER_OSV96-Label.webp","DLC3_GIATSINT_K-Label.webp","DLC3_KA226T-Label.webp","DLC3_KA226T_CARGO-Label.webp","DLC3_KA50-Label.webp","DLC3_KA60-Label.webp","DLC3_KAMA-Label.webp","DLC3_KAMAZ_6560-Label.webp","DLC3_KAMAZ_PANTSIR-Label.webp","DLC3_KAMAZ_TOR-Label.webp","DLC3_KORD-Label.webp","DLC3_KPVT-Label.webp","DLC3_MALVA-Label.webp","DLC3_MDP_01-Label.webp","DLC3_MI8_AMTSH_VN-Label.webp","DLC3_MIG31_BM-Label.webp","DLC3_MIG31_K-Label.webp","DLC3_MIG31_NUKE-Label.webp","DLC3_POGRANICHNIKI-Label.webp","DLC3_POGRANICHNIKI_SV98-Label.webp","DLC3_RESERVISTI_MEH-Label.webp","DLC3_RESERVISTI_MOTO-Label.webp","DLC3_ROSGVARDIA-Label.webp","DLC3_ROSGVARDIA_CQC-Label.webp","DLC3_S400_X16-Label.webp","DLC3_S400_X4-Label.webp","DLC3_S70-Label.webp","DLC3_SHCHUKA-Label.webp","DLC3_Shchuka_KPVT-Label.webp","DLC3_Shchuka_ZU23-Label.webp","DLC3_SPECNAZ_ALPHA-Label.webp","DLC3_SPECNAZ_ALPHA_AK107-Label.webp","DLC3_SPECNAZ_VYMPEL-Label.webp","DLC3_SPECNAZ_VYMPEL_AEK999-Label.webp","DLC3_SPECNAZ_VYMPEL_RPO-Label.webp","DLC3_T62M-Label.webp","DLC3_T72A-Label.webp","DLC3_TIGR_AGS-Label.webp","DLC3_TIGR_AP23-Label.webp","DLC3_TIGR_BRSHM-Label.webp","DLC3_TIGR_IGLA-Label.webp","DLC3_TIGR_KORD-Label.webp","DLC3_TIGR_KORNET-Label.webp","DLC3_TIGR_KORNET_M-Label.webp","DLC3_TIGR_SBRM-Label.webp","DLC3_TOS2-Label.webp","DLC3_TU95-Label.webp","DLC3_TYPHOON_K-Label.webp","DLC3_TYPHOON_K_AP23-Label.webp","DLC3_TYPHOON_K_KORD-Label.webp","DLC3_URAGAN_M1_220MM-Label.webp","DLC3_URAGAN_M1_300MM-Label.webp","DLC3_URAN9-Label.webp","DLC3_YAK130-Label.webp","OFFICER-Label.webp","PLACEHOLDER-Label.webp","RU_2S1_GVOZDIKA-Label.webp","RU_2S3_AKACIYA-Label.webp","RU_2S41_DROK-Label.webp","RU_A222-Label.webp","RU_AGS_17-Label.webp","RU_AGS_30-Label.webp","RU_AGS_40-Label.webp","RU_AGS_AK-Label.webp","RU_AN_72P-Label.webp","RU_BARBARIS_57MM-Label.webp","RU_BLACK_BERET-Label.webp","RU_BM_21-Label.webp","RU_BM_30-Label.webp","RU_BMD2_CMD-Label.webp","RU_BMD2_KONKURS-Label.webp","RU_BMD2_KORNET-Label.webp","RU_BMD4_CMD-Label.webp","RU_BMD_2-Label.webp","RU_BMD_4-Label.webp","RU_BMO1-Label.webp","RU_BMO_T-Label.webp","RU_BMP1-Label.webp","RU_BMP1_2A72-Label.webp","RU_BMP1_KONKURS-Label.webp","RU_BMP2-Label.webp","RU_BMP2_KONKURS-Label.webp","RU_BMP2_KORNET-Label.webp","RU_BMP3-Label.webp","RU_BMP3_EPOKHA-Label.webp","RU_BMP3F-Label.webp","RU_BMP_KHRIZANTEMA-Label.webp","RU_BMP_KORNET-Label.webp","RU_BMPT-Label.webp","RU_BRDM2-Label.webp","RU_BRDM2_KORNET-Label.webp","RU_BRDM3-Label.webp","RU_BRDM_KONKURS-Label.webp","RU_BRM_1K-Label.webp","RU_BRM_1K_OBR21-Label.webp","RU_BRM_3K-Label.webp","RU_BRM_3K_57-Label.webp","RU_BT3F-Label.webp","RU_BTO-Label.webp","RU_BTR80-Label.webp","RU_BTR82-Label.webp","RU_BTR82_AT-Label.webp","RU_BTR90-Label.webp","RU_BTR90_100MM-Label.webp","RU_BTR90_KORNET-Label.webp","RU_BTR_MDM-Label.webp","RU_BTR_MDM_ZU23-Label.webp","RU_BTR_MDM_ZU23_IGLA-Label.webp","RU_BTRD-Label.webp","RU_BTRD_KORD-Label.webp","RU_BTRD_ROBOT-Label.webp","RU_BTRD_SKREZHET-Label.webp","RU_BTRD_SKREZHET_IGLA-Label.webp","RU_BUK_M2-Label.webp","RU_BUK_M3-Label.webp","RU_BUMERANG_KORD-Label.webp","RU_DERIVACIYA_AA-Label.webp","RU_DERIVACIYA_SOSNA-Label.webp","RU_DIVERSANTI_V1-Label.webp","RU_DT30-Label.webp","RU_FAGOT-Label.webp","RU_FLAMETHROWER-Label.webp","RU_FORPOST-Label.webp","RU_GIAZINT-Label.webp","RU_GORNOSTRELKI-Label.webp","RU_GV_MOTOSTRELKI-Label.webp","RU_HMG_KORD-Label.webp","RU_IGLA-Label.webp","RU_IGLA_AK-Label.webp","RU_IL76-Label.webp","RU_INFORMERS-Label.webp","RU_INGENERISTURM-Label.webp","RU_ISKANDER_K-Label.webp","RU_K16_BUMERANG-Label.webp","RU_KA29-Label.webp","RU_KA52-Label.webp","RU_KA52K-Label.webp","RU_KAMAZ_43501-Label.webp","RU_Koalitsiya-Label.webp","RU_KONKURS-Label.webp","RU_KONKURS_M-Label.webp","RU_KORD_METIS-Label.webp","RU_KORNET-Label.webp","RU_KORNET_D1-Label.webp","RU_KORNET_D1_X8-Label.webp","RU_KORSAR-Label.webp","RU_KURGANETS-Label.webp","RU_KURGANETS_KORD-Label.webp","RU_KURGANETS_LSHO-Label.webp","RU_MACHINA_S-Label.webp","RU_MAGNOLIA-Label.webp","RU_MALKA-Label.webp","RU_MASHINA_S_MRU-Label.webp","RU_METIS_AK-Label.webp","RU_MI24_K-Label.webp","RU_MI24_P-Label.webp","RU_MI24_PN-Label.webp","RU_MI24_VP-Label.webp","RU_MI26-Label.webp","RU_MI28N-Label.webp","RU_MI28NM-Label.webp","RU_MI35M-Label.webp","RU_MI38T-Label.webp","RU_MI8_AMTSH-Label.webp","RU_MI8_MTV2-Label.webp","RU_MI8_MTV5-Label.webp","RU_MIG29-Label.webp","RU_MORSKAYA_PEHOTA-Label.webp","RU_MORSKAYA_RAZVEDKA-Label.webp","RU_MOTOSTRELKI-Label.webp","RU_MOTOSTRELKI_BMP-Label.webp","RU_MSTA-Label.webp","RU_MTLB-Label.webp","RU_MTLB_2A72-Label.webp","RU_MTLB_DEVA-Label.webp","RU_MTLB_DILEMA-Label.webp","RU_MTLB_GSCH30_IGLA-Label.webp","RU_MTLB_KPVT-Label.webp","RU_MTLB_LUCHNIK-Label.webp","RU_MTLB_MORTAR-Label.webp","RU_MTLB_SOSNA-Label.webp","RU_MTLB_ZU-Label.webp","RU_MTSM-Label.webp","RU_NAPARNIK-Label.webp","RU_NONA_S-Label.webp","RU_NONA_SVK-Label.webp","RU_ORION-Label.webp","RU_OSA_AKM-Label.webp","RU_PATSIR_M2DT-Label.webp","RU_PDSS-Label.webp","RU_PILOT-Label.webp","RU_PKP-Label.webp","RU_POGRANICHNIKI-Label.webp","RU_PRP4-Label.webp","RU_PRP5-Label.webp","RU_PRP_5G-Label.webp","RU_PT76-Label.webp","RU_PT76_2A72-Label.webp","RU_PT76_AU220-Label.webp","RU_PTS4-Label.webp","RU_Razvedka-Label.webp","RU_REOSTAT-Label.webp","RU_REOSTAT_UPGRADED-Label.webp","RU_RESERVIST-Label.webp","RU_ROSGVARDIA-Label.webp","RU_RPG29-Label.webp","RU_S300-Label.webp","RU_S300F-Label.webp","RU_S350-Label.webp","RU_SAPERI-Label.webp","RU_SARMAT_2-Label.webp","RU_SARMAT_2_AGS-Label.webp","RU_SARMAT_2_GSHG-Label.webp","RU_SARMAT_2_METIS-Label.webp","RU_SHILKA-Label.webp","RU_SNAIPERY_ASVK-Label.webp","RU_SNAIPERY_SV98-Label.webp","RU_SPECNAZ_GRU-Label.webp","RU_SPECNAZ_VDV-Label.webp","RU_SPECNAZ_VDV_CQC-Label.webp","RU_SPECNAZ_VMF-Label.webp","RU_SPECNAZ_VYMPEL-Label.webp","RU_SPEСNAZ_VMF_ASVK-Label.webp","RU_SPG9-Label.webp","RU_SPRUT_SD-Label.webp","RU_SPRUT_SDM-Label.webp","RU_SSO-Label.webp","RU_SSO_CQC-Label.webp","RU_STRELA10M-Label.webp","RU_STURM_S-Label.webp","RU_STURMOVIKI-Label.webp","RU_SU24-Label.webp","RU_SU24M2-Label.webp","RU_SU25-Label.webp","RU_SU25SM-Label.webp","RU_SU27SM-Label.webp","RU_SU30SM-Label.webp","RU_SU33-Label.webp","RU_SU34-Label.webp","RU_SU35S-Label.webp","RU_SU57-Label.webp","RU_T14-Label.webp","RU_T15-Label.webp","RU_T72B-Label.webp","RU_T72B3-Label.webp","RU_T80_BVM-Label.webp","RU_T90A-Label.webp","RU_T90A_CMD-Label.webp","RU_T90M-Label.webp","RU_T90M_Recon-Label.webp","RU_TANK_CREW-Label.webp","RU_TOCHKA-Label.webp","RU_TOR-Label.webp","RU_TOR_M2DT-Label.webp","RU_TOROS-Label.webp","RU_TOROS_RAPIRA-Label.webp","RU_TOROS_S60-Label.webp","RU_TOS-Label.webp","RU_TU160-Label.webp","RU_TU160_NUKE-Label.webp","RU_TU22M3-Label.webp","RU_TU95MS-Label.webp","RU_TUNGUSKA-Label.webp","RU_TUNGUSKA_PANTSIR-Label.webp","RU_TYPHOON_VDV_KORD-Label.webp","RU_Tyulpan-Label.webp","RU_UAZ-Label.webp","RU_UAZ_FAGOT_M-Label.webp","RU_UAZ_SPG9-Label.webp","RU_UR77-Label.webp","RU_URAL_4320-Label.webp","RU_URAL_5323-Label.webp","RU_URAL_ZU-Label.webp","RU_URAL_ZU_IGLA-Label.webp","RU_URAL_ZU_S60-Label.webp","RU_VDV_ASAULT-Label.webp","RU_VDV_METIS_PKP-Label.webp","RU_VDV_PARA-Label.webp","RU_VDV_PKPM-Label.webp","RU_VDV_RAZVEDKA-Label.webp","RU_VDV_SNIPER_DVL10-Label.webp","RU_VDV_SNIPER_T5000-Label.webp","RU_VDV_TBG-Label.webp","RU_VENA-Label.webp","RU_VERBA-Label.webp","RU_YAK38-Label.webp","RU_ZSU_23_4_IGLA-Label.webp","RU_ZSU_23_4_NO_RADAR-Label.webp","RU_ZUBR-Label.webp","US_A10-Label.webp","US_AAVP-Label.webp","US_AC130_GUNSHIP-Label.webp","US_ACV-Label.webp","US_ACV_BUSHMASTER-Label.webp","US_AH6-Label.webp","US_AH64_APACHE-Label.webp","US_AH64_LONGBOW-Label.webp","US_AH_1W-Label.webp","US_AH_1Z-Label.webp","US_AIRBORNE_RECCE-Label.webp","US_AIRBORNE_RECCE_M107-Label.webp","US_ALREIGHT_BURK-Label.webp","US_AMPV-Label.webp","US_AMPV_BUSHMASTER-Label.webp","US_AMPV_MC-Label.webp","US_ARMY_SNIPERS-Label.webp","US_ARMY_SNIPERS_M107-Label.webp","US_AV8B_NA-Label.webp","US_AV8B_PLUS-Label.webp","US_B1_NUKE-Label.webp","US_B1B-Label.webp","US_B2-Label.webp","US_B2_NUKE-Label.webp","US_B52-Label.webp","US_BOOKER-Label.webp","US_BOOKER_50MM-Label.webp","US_BRADLEY_A2-Label.webp","US_BRADLEY_A3-Label.webp","US_BRADLEY_FIST-Label.webp","US_BRADLEY_LINEBACKER-Label.webp","US_BRUTUS-Label.webp","US_C130-Label.webp","US_C17-Label.webp","US_CAAT_JAVELIN-Label.webp","US_CAAT_TOW-Label.webp","US_CATFAE-Label.webp","US_CAV_AA-Label.webp","US_CAV_RIFLEMEN-Label.webp","US_CAVALRY_SCOUTS-Label.webp","US_CH47-Label.webp","US_CH53-Label.webp","US_CH53K-Label.webp","US_COMBAT_ENGINEERS-Label.webp","US_CRAM-Label.webp","US_DELTA_FORCE-Label.webp","US_DELTA_FORCE_LR-Label.webp","US_DRAGON-Label.webp","US_EA6B-Label.webp","US_ENGINEERS-Label.webp","US_F117-Label.webp","US_F15C-Label.webp","US_F15E-Label.webp","US_F16_BLOCK52-Label.webp","US_F16_BLOCK70-Label.webp","US_F16CJ-Label.webp","US_F22-Label.webp","US_F35-Label.webp","US_FA18C-Label.webp","US_FA18D-Label.webp","US_FIRE_TEAM-Label.webp","US_FORCE_RECON-Label.webp","US_GREEN_BERETS-Label.webp","US_HEMTT-Label.webp","US_HIMARS-Label.webp","US_HUMVEE_AVENGER-Label.webp","US_HUMVEE_GMV-Label.webp","US_HUMVEE_HAWKEYE-Label.webp","US_HUMVEE_LRAS3-Label.webp","US_HUMVEE_PATROL-Label.webp","US_HUMVEE_TOW-Label.webp","US_ICV_DRAGON-Label.webp","US_IFAV_AGL-Label.webp","US_IFAV_M2-Label.webp","US_IFAV_TOW-Label.webp","US_JAVELIN-Label.webp","US_LAV25-Label.webp","US_LAV_AD-Label.webp","US_LAV_AT-Label.webp","US_LAV_L-Label.webp","US_LAV_M-Label.webp","US_LAV_M_DRAGONFIRE-Label.webp","US_LCAC-Label.webp","US_LHA_SHIP-Label.webp","US_LMTV-Label.webp","US_LMTV_PIG-Label.webp","US_LVSR-Label.webp","US_M106A3-Label.webp","US_M109_IRON_THUNDER-Label.webp","US_M109_PALADIN-Label.webp","US_M1117-Label.webp","US_M1117_AGL_M2-Label.webp","US_M1117_AK-Label.webp","US_M113A3-Label.webp","US_M1150-Label.webp","US_M1288GMV-Label.webp","US_M1297-Label.webp","US_M1A1_FEP-Label.webp","US_M1A1_HC-Label.webp","US_M1A2-Label.webp","US_M1A2_SEP-Label.webp","US_M1A2_SEPV2-Label.webp","US_M1A2_SEPV3-Label.webp","US_M1A2_TUA-Label.webp","US_M2-Label.webp","US_M240_JAVELIN-Label.webp","US_M270A1-Label.webp","US_M270A2-Label.webp","US_M2A2_ESV-Label.webp","US_M3A2_CFV-Label.webp","US_M3A3_CFV-Label.webp","US_M3A3_ESV-Label.webp","US_M548A3-Label.webp","US_M60-Label.webp","US_M60_CEV-Label.webp","US_M8AGS-Label.webp","US_M901A3-Label.webp","US_M981_FIST-Label.webp","US_M985-Label.webp","US_MARINE_RAIDERS-Label.webp","US_MARINE_SRAW-Label.webp","US_MARINES-Label.webp","US_MATV-Label.webp","US_MECH_AA-Label.webp","US_MECH_MMG-Label.webp","US_MECH_RIFLEMEN-Label.webp","US_MEH_DRAGON-Label.webp","US_MH47_SOAR-Label.webp","US_MH6-Label.webp","US_MH60M_DAP-Label.webp","US_MH60M_SOAR-Label.webp","US_MH60X-Label.webp","US_MICLIC-Label.webp","US_MK19-Label.webp","US_MML-Label.webp","US_MQ4_GLOBAL_HAWK-Label.webp","US_MQ_9-Label.webp","US_MTV-Label.webp","US_MTVR-Label.webp","US_MV22-Label.webp","US_NAVY_SEALS-Label.webp","US_OH58_KIOWA-Label.webp","US_PARARESCUEMEN-Label.webp","US_PARATROOPERS-Label.webp","US_PARATROOPERS_BASIC-Label.webp","US_PATRIOT_MSE-Label.webp","US_PATRIOT_PAC2-Label.webp","US_PATRIOT_PAC3-Label.webp","US_PILOT-Label.webp","US_PIVADS-Label.webp","US_PLS-Label.webp","US_RAH66-Label.webp","US_RANGER_JAVELIN-Label.webp","US_RANGER_RRC-Label.webp","US_RANGERS-Label.webp","US_RANGERS_CGM3-Label.webp","US_RANGERS_CGM4-Label.webp","US_RANGERS_CQC-Label.webp","US_RANGERS_MGL-Label.webp","US_RANGERS_SNIPER_M107-Label.webp","US_RANGERS_SNIPER_M2010-Label.webp","US_RANGERS_STINGER-Label.webp","US_RQ170-Label.webp","US_RQ7-Label.webp","US_RSOV-Label.webp","US_SCOUT_SNIPERS-Label.webp","US_SCOUT_SNIPERS_M107-Label.webp","US_SCOUTS-Label.webp","US_SEARAM-Label.webp","US_SHERIDAN-Label.webp","US_SLAMRAAM-Label.webp","US_SMAW_TEAM-Label.webp","US_STINGER_F-Label.webp","US_STRYKER_ATGM-Label.webp","US_STRYKER_ESV-Label.webp","US_STRYKER_ICV-Label.webp","US_STRYKER_MC-Label.webp","US_STRYKER_MGS-Label.webp","US_STRYKER_RV-Label.webp","US_STRYKER_RV_BUSHMASTER-Label.webp","US_STRYKER_SHORAD-Label.webp","US_STT-Label.webp","US_STYKER_SPH-Label.webp","US_TOW2-Label.webp","US_UH1Y_VENOM-Label.webp","US_UH60-Label.webp","US_UH60M-Label.webp","US_USMC_RESERVE-Label.webp","VIP-Label.webp","ZMB_ARMORED-Label.webp","ZMB_BOOMER-Label.webp","ZMB_CIVILIANS-Label.webp","ZMB_POLICE-Label.webp","ZMB_RUNNER-Label.webp","ZMB_SMOKER-Label.webp","ZMB_SPITTER-Label.webp","ZMB_SUV-Label.webp","ZMB_SWARM.webp","ZMB_THROWER-Label.webp","ZMB_WALKER-Label.webp"]'),lS={1:185,2:477,3:168,4:256,5:550,6:444,7:250,8:381,9:328,10:439,11:438,12:93,13:326,14:487,15:401,16:402,17:414,19:380,20:554,21:552,22:549,23:268,24:551,25:547,26:485,27:404,28:403,29:450,30:452,31:337,33:548,34:451,35:464,37:484,40:389,41:387,44:325,46:220,47:443,48:440,49:469,50:441,51:442,52:458,53:472,54:471,57:499,59:495,60:254,61:435,62:412,63:545,64:518,65:413,66:479,68:539,69:546,70:493,72:528,73:535,74:529,75:532,76:534,77:527,78:375,79:502,80:513,81:560,82:470,84:512,86:383,87:382,89:159,90:158,91:144,92:152,93:153,94:272,95:92,96:132,97:91,98:350,99:447,100:240,102:242,103:510,105:89,106:379,107:239,108:363,109:369,110:227,111:362,112:146,113:151,114:364,115:366,116:304,117:294,118:288,119:308,120:212,121:224,122:206,123:285,124:301,125:302,126:252,127:290,128:205,129:107,130:312,131:115,132:361,133:210,134:369,135:103,136:117,137:84,138:274,139:373,140:456,141:193,142:190,143:99,144:309,145:248,146:423,147:409,148:478,149:507,150:419,151:228,152:295,153:415,154:454,155:143,156:291,157:329,158:330,159:558,160:392,162:463,163:520,164:460,166:222,167:81,168:323,169:324,170:271,171:140,172:195,173:174,176:434,177:436,180:377,182:543,183:489,184:538,185:467,186:491,187:490,188:523,189:461,190:481,191:476,192:198,194:122,195:129,196:125,197:127,198:342,199:257,200:266,201:314,202:313,203:264,204:183,205:141,206:196,207:269,208:170,209:180,210:368,211:201,212:182,213:172,214:165,215:278,216:160,217:176,218:270,219:75,220:74,221:299,222:357,223:135,224:130,225:293,226:217,227:110,228:356,229:284,230:281,231:198,232:223,233:347,234:142,235:161,236:331,237:334,238:333,239:330,240:173,241:524,242:437,243:475,244:474,245:473,246:486,247:463,249:443,250:418,251:521,252:177,253:218,254:231,255:327,256:244,257:90,258:87,259:513,260:505,261:243,262:504,263:246,264:509,266:249,267:515,268:247,269:241,270:381,271:221,272:503,273:219,274:501,275:416,276:516,277:541,278:390,280:345,281:214,282:374,283:425,284:428,285:427,286:429,287:426,288:393,289:426,291:432,292:433,293:395,294:431,295:431,297:430,298:424,299:396,300:398,301:376,302:406,303:406,304:406,305:407,306:317,307:319,308:316,309:251,310:251,311:251,312:322,313:370,314:138,315:100,316:68,317:343,318:101,319:321,320:421,321:386,322:522,323:522,324:522,325:275,326:275,327:275,328:207,329:230,330:457,331:131,332:494,333:540,336:435,338:527,339:533,340:391,341:436,342:555,343:409,344:117,345:84,346:302,347:300,348:365,349:303,350:384,351:517,352:227,353:147,354:115,355:205,356:212,357:225,358:206,359:493,360:316,361:214,362:510,363:510,364:525,365:162,366:253,367:305,368:305,369:145,370:498,371:497,372:151,373:336,374:318,375:453,376:480,377:422,379:346,380:245,381:204,382:235,383:187,384:286,385:274,386:482,387:483,388:405,389:544,390:511,391:506,392:459,393:508,394:338,395:536,396:16,397:149,398:255,399:276,400:211,401:315,402:238,403:215,404:213,405:216,406:311,407:561,408:449,409:531,410:529,411:419,413:411,414:557,415:557,416:526,417:302,418:203,419:209,420:407,421:492,422:236,423:355,425:184,426:9,427:14,428:559,429:463,430:467,431:461,432:443,433:447,434:5,435:8,436:11,437:6,438:13,439:12,440:546,441:478,442:449,443:3,444:15,445:10,446:208,447:537,448:519,449:417,450:339,451:325,452:556,453:399,454:226,455:351,456:426,457:468,458:234,459:227,460:227,461:326,462:562,463:316,465:320,466:292,467:496,468:4,469:7,470:436,471:354,472:562,473:514,474:184,475:242,476:267,477:157,478:154,479:332,480:168,481:1,482:11,483:11,484:0,485:570,486:139,487:335,488:2,489:457,490:573,491:567,492:569,493:568,494:564,495:572,496:566,497:565,498:19,499:55,500:64,501:65,502:467,503:38,504:52,505:37,506:5,507:34,508:47,509:59,510:40,511:39,512:36,513:30,514:8,515:33,516:67,517:22,518:66,519:43,520:43,521:57,522:48,523:25,524:51,525:21,526:29,527:58,528:35,529:53,530:54,531:61,532:17,533:41,535:27,536:18,537:14,538:63,539:32,540:49,541:26,542:46,543:50,544:42,545:28,602:120,604:106,610:289,611:88,612:71,613:70,615:121,616:69,622:306,623:85,624:95,625:96,626:277,627:112,628:137,629:288,632:98,633:111,634:94,635:83,636:97,637:97,638:500,639:148,640:360,644:385,645:367,701:412,702:102,703:329,704:213,705:497,706:411,707:499,708:423,710:571,711:563,713:562},Us={columns:sS,width:rS,height:aS,files:oS,base:lS},mo=1.65,go=.36,Jr=1.2,Fc=1.4;function Oa(i,e,t,n,s,r=!1){const a=new Dn(2,2).rotateX(-Math.PI/2),o=new _n(new Float32Array(e),1).setUsage(zt);a.setAttribute("progress",o);const l=new Zn(a,new bt({uniforms:n,vertexShader:`
      attribute float progress;
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vProgress = progress;
        #ifdef USE_INSTANCING_COLOR
        vColor = instanceColor;
        #else
        vColor = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:t,transparent:!0,depthWrite:!1,depthTest:!1,blending:gi}),e);return l.instanceMatrix.setUsage(zt),r&&(l.instanceColor=new _n(new Float32Array(e*3),3).setUsage(zt)),l.frustumCulled=!1,l.renderOrder=s,i.add(l),{mesh:l,progress:o,count:0}}class cS{pulses;impacts;marks;supplyBlasts;flashes;flashPos;flashPower;flashSize;flashCount=0;matrix=new Ye;worldPerPixel=1;constructor(e,t,n,s=1024){this.supplyBlasts=Oa(e,s,`
      varying vec2 vUv;
      varying float vProgress;
      void main() {
        float radius = mix(0.15, 0.95, 1.0 - pow(1.0 - vProgress, 2.0));
        float r = length(vUv);
        float aa = max(0.006, fwidth(r));
        float ring = 1.0 - smoothstep(0.013, 0.013 + aa, abs(r - radius));
        gl_FragColor = vec4(1.0, 0.24, 0.012, ring * (1.0 - vProgress));
        #include <colorspace_fragment>
      }`,{},6),this.pulses=Oa(e,s,`
      uniform vec3 uRing;
      uniform vec3 uCore;
      varying vec2 vUv;
      varying float vProgress;
      void main() {
        float r = length(vUv);
        float d = abs(r - 0.82);
        float aa = max(0.012, fwidth(r));
        float line = 1.0 - smoothstep(0.014, 0.014 + aa, d);
        float halo = exp(-d * 16.0) * step(r, 1.0);
        float strength = pow(1.0 - vProgress, 0.7);
        vec3 color = mix(uCore * 1.3, uRing * 1.8, line);
        gl_FragColor = vec4(color, strength * (0.9 * line + 0.45 * halo));
        #include <colorspace_fragment>
      }`,{uRing:{value:new Ce(t.pulse.ring)},uCore:{value:new Ce(t.pulse.core)}},6),this.impacts=Oa(e,s,`
      uniform vec3 uColor;
      varying vec2 vUv;
      varying float vProgress;
      void main() {
        float r = length(vUv);
        float grow = 0.35 + 0.65 * (1.0 - pow(1.0 - vProgress, 3.0));
        float aa = max(0.01, fwidth(r));
        float edge = 1.0 - smoothstep(0.02, 0.02 + aa * 1.5, abs(r - grow));
        float fill = (1.0 - smoothstep(grow - aa, grow, r)) * (0.18 + 0.5 * (1.0 - smoothstep(0.0, 0.25, vProgress)) * (1.0 - r));
        float fade = pow(1.0 - vProgress, 1.4);
        gl_FragColor = vec4(uColor * 1.4, fade * (0.75 * edge + fill));
        #include <colorspace_fragment>
      }`,{uColor:{value:new Ce(t.impact)}},5),this.marks=Oa(e,s,`
      varying vec2 vUv;
      varying float vProgress;
      varying vec3 vColor;
      void main() {
        float r = length(vUv);
        float aa = fwidth(r);
        float ring = 1.0 - smoothstep(aa * 0.7, aa * 1.7, abs(r - 0.9));
        float dash = step(0.42, fract(atan(vUv.y, vUv.x) / 6.2831853 * 16.0));
        float pip = 1.0 - smoothstep(aa * 1.2, aa * 2.4, r);
        float fill = (1.0 - smoothstep(0.86, 0.9, r)) * 0.07 * vProgress;
        float a = (0.28 + 0.72 * vProgress * vProgress) * (ring * dash + pip) + fill;
        gl_FragColor = vec4(vColor * 1.25, a);
        #include <colorspace_fragment>
      }`,{},5,!0);const r=new gt;this.flashPos=new _t(new Float32Array(s*3),3).setUsage(zt),this.flashPower=new _t(new Float32Array(s),1).setUsage(zt),this.flashSize=new _t(new Float32Array(s),1).setUsage(zt),r.setAttribute("position",this.flashPos),r.setAttribute("power",this.flashPower),r.setAttribute("size",this.flashSize),this.flashes=new Lr(r,new bt({uniforms:{uRatio:typeof n=="number"?{value:n}:n,uColor:{value:new Ce(t.flash)}},vertexShader:`
        attribute float power;
        attribute float size;
        uniform float uRatio;
        varying float vPower;
        void main() {
          vPower = power;
          gl_PointSize = (14.0 + 14.0 * power) * size * uRatio;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform vec3 uColor;
        varying float vPower;
        void main() {
          vec2 p = abs(gl_PointCoord * 2.0 - 1.0);
          float r = length(p);
          float beam = exp(-min(p.x, p.y) * 26.0) * exp(-r * 3.2);
          float core = exp(-r * r * 36.0);
          gl_FragColor = vec4(uColor * 2.2, vPower * (core + 0.8 * beam) * (1.0 - smoothstep(0.6, 1.0, r)));
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,depthTest:!1,blending:gi})),this.flashes.frustumCulled=!1,this.flashes.renderOrder=7,e.add(this.flashes)}begin(e){this.worldPerPixel=e,this.pulses.count=0,this.impacts.count=0,this.marks.count=0,this.supplyBlasts.count=0,this.flashCount=0}pulse(e,t){const n=this.pulses;if(t<0||t>=mo||n.count>=n.mesh.instanceMatrix.count)return;const s=t/mo,r=(8+52*(1-(1-s)**1.45))*this.worldPerPixel;this.matrix.makeScale(r,1,r).setPosition(e.x,e.y+1,e.z),n.mesh.setMatrixAt(n.count,this.matrix),n.progress.setX(n.count++,s)}supplyExplosion(e,t){const n=this.supplyBlasts;if(t<0||t>=Fc||n.count>=n.mesh.instanceMatrix.count)return;const s=Math.max(54,15*this.worldPerPixel);this.matrix.makeScale(s,1,s).setPosition(e.x,e.y+1,e.z),n.mesh.setMatrixAt(n.count,this.matrix),n.progress.setX(n.count++,t/Fc)}impact(e,t,n){const s=this.impacts;if(n<0||n>=Jr||s.count>=s.mesh.instanceMatrix.count)return;const r=Math.max(t,6*this.worldPerPixel);this.matrix.makeScale(r,1,r).setPosition(e.x,e.y+.8,e.z),s.mesh.setMatrixAt(s.count,this.matrix),s.progress.setX(s.count++,n/Jr)}mark(e,t,n,s){const r=this.marks;if(n<0||n>=1||r.count>=r.mesh.instanceMatrix.count)return;const a=Math.max(t,9*this.worldPerPixel);this.matrix.makeScale(a,1,a).setPosition(e.x,e.y+.8,e.z),r.mesh.setMatrixAt(r.count,this.matrix),r.mesh.setColorAt(r.count,s),r.progress.setX(r.count++,n)}flash(e,t,n=1){t<0||t>=go||n<=0||this.flashCount>=this.flashPower.count||(this.flashPos.setXYZ(this.flashCount,e.x,e.y+2,e.z),this.flashSize.setX(this.flashCount,n),this.flashPower.setX(this.flashCount++,(1-t/go)**.65))}end(){for(const e of[this.pulses,this.impacts,this.marks,this.supplyBlasts])e.mesh.count=e.count,e.mesh.visible=e.count>0,e.mesh.instanceMatrix.needsUpdate=!0,e.mesh.instanceColor&&(e.mesh.instanceColor.needsUpdate=!0),e.progress.needsUpdate=!0;this.flashes.geometry.setDrawRange(0,this.flashCount),this.flashes.visible=this.flashCount>0,this.flashPos.needsUpdate=!0,this.flashPower.needsUpdate=!0,this.flashSize.needsUpdate=!0}get stats(){return{pulses:this.pulses.count,impacts:this.impacts.count,marks:this.marks.count,flashes:this.flashCount}}setTheme(e){const t=this.pulses.mesh.material.uniforms;t.uRing.value.set(e.pulse.ring),t.uCore.value.set(e.pulse.core),this.impacts.mesh.material.uniforms.uColor.value.set(e.impact),this.flashes.material.uniforms.uColor.value.set(e.flash)}}function Ut(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const h=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let f=0;f<p.count;++f)h.push(p.getX(f)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Cd(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][d]);const f=Cd(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(f)}}}return l}function Cd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Lt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let d=0,p=u.count;d<p;d++)for(let f=0;f<t;f++){const _=u.getComponent(d,f);o.setComponent(d+h,f,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Ld(i,e){if(e===yg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rc||e===Ff){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Rc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const Pd=["missile","bomb","indirect","rocket","shell","bullet"],Cp={recon:{kind:"recon",label:"侦察",cue:"低矮轻车上立一根桅杆，顶端是一对亮色镜筒",parts:["楔形车体","桅杆","双目镜筒"],airborne:!1,screenPx:20,minWorld:6},infantry:{kind:"infantry",label:"步兵",cue:"三枚菱形人偶呈三角队形，没有车体",parts:["领队人偶","左翼人偶","右翼人偶"],airborne:!1,screenPx:16,minWorld:5},tank:{kind:"tank",label:"坦克",cue:"低宽车体，长炮管水平伸出车首",parts:["车体","六角炮塔","长炮管"],airborne:!1,screenPx:25,minWorld:10},ifv:{kind:"ifv",label:"步战",cue:"高车体配小炮塔和短炮，炮塔侧挂亮色导弹箱",parts:["高车体","小炮塔","短炮","导弹箱"],airborne:!1,screenPx:22,minWorld:8},transport:{kind:"transport",label:"运输",cue:"前置驾驶室加一节篷布货厢，没有武器",parts:["底盘","驾驶室","篷布货厢"],airborne:!1,screenPx:22,minWorld:8},supply:{kind:"supply",label:"补给",cue:"前置驾驶室，后面堆着三只亮色货箱",parts:["底盘","驾驶室","下层货箱 ×2","上层货箱"],airborne:!1,screenPx:22,minWorld:8},airDefense:{kind:"airDefense",label:"远程防空",cue:"两枚亮色导弹陡峭地斜指天空，车尾立雷达板",parts:["车体","转台","双联导弹","雷达板"],airborne:!1,screenPx:23,minWorld:9},artillery:{kind:"artillery",label:"火炮",cue:"后置大方炮塔，长炮管低角度扬起越过车首",parts:["车体","后置炮塔","扬起的炮管"],airborne:!1,screenPx:26,minWorld:11},helicopter:{kind:"helicopter",label:"直升机",cue:"亮色交叉桨叶压在尖头机身上，后拖细尾梁",parts:["机身","尾梁与尾翼","交叉旋翼"],airborne:!0,screenPx:27,minWorld:16},jet:{kind:"jet",label:"固定翼",cue:"后掠三角翼与尖机身组成箭头，带一片垂尾",parts:["机身","三角翼","垂尾"],airborne:!0,screenPx:30,minWorld:18},atgmCarrier:{kind:"atgmCarrier",label:"反坦克车",cue:"低矮轻车顶上一根短支柱，架着一对朝前的亮色长发射筒",parts:["轻车体","支柱","双联发射筒"],airborne:!1,screenPx:20,minWorld:6.5},mlrs:{kind:"mlrs",label:"火箭炮",cue:"驾驶室后方斜举一只窄长的发射箱，前端压过驾驶室，箱口一面发亮",parts:["底盘","驾驶室","发射箱","亮色箱口"],airborne:!1,screenPx:24,minWorld:10},mortar:{kind:"mortar",label:"迫击炮",cue:"方箱车体中部竖起一根粗短的亮色炮管，仰角约 60°",parts:["车体","炮座","粗短炮管"],airborne:!1,screenPx:22,minWorld:7},shorad:{kind:"shorad",label:"近程防空",cue:"炮塔两侧向外伸出一对上扬的亮色发射箱，塔后立雷达板",parts:["车体","炮塔与横轴","发射箱 ×2","雷达板"],airborne:!1,screenPx:23,minWorld:8},attackHeli:{kind:"attackHeli",label:"武装直升机",cue:"窄长机身伸出一对短翼，翼下挂两只亮色武器吊舱",parts:["窄机身","尾梁与尾翼","交叉旋翼","短翼","武器吊舱 ×2"],airborne:!0,screenPx:27,minWorld:16},bomber:{kind:"bomber",label:"轰炸机",cue:"长机身配大展弦比后掠翼，翼下四个亮色发动机短舱",parts:["机身","后掠翼","发动机短舱 ×4","垂尾"],airborne:!0,screenPx:36,minWorld:40},reconFoot:{kind:"reconFoot",label:"侦察（徒步）",cue:"两枚人偶，领队举着一对亮色镜筒",parts:["领队人偶与镜筒","僚员人偶"],airborne:!1,screenPx:16,minWorld:5},reconTank:{kind:"reconTank",label:"侦察（坦克）",cue:"坦克的车体与长炮管，炮塔上加一根顶着亮色镜筒的桅杆",parts:["车体","六角炮塔","长炮管","桅杆","双目镜筒"],airborne:!1,screenPx:25,minWorld:10},reconIfv:{kind:"reconIfv",label:"侦察（步战）",cue:"步战的高车体、小炮塔和短炮，导弹箱换成顶着亮色镜筒的桅杆",parts:["高车体","小炮塔","短炮","桅杆","双目镜筒"],airborne:!1,screenPx:22,minWorld:8},drone:{kind:"drone",label:"无人机",cue:"细长机身配一副平直的长翼和 V 形尾翼，机头下挂亮色光电球",parts:["机身","平直长翼","V 形尾翼","光电球"],airborne:!0,screenPx:27,minWorld:14},rotorDrone:{kind:"rotorDrone",label:"旋翼无人机",cue:"小机身伸出 X 形四臂，臂端是四块亮色旋翼",parts:["机身","X 形机臂","旋翼 ×4","光电球"],airborne:!0,screenPx:19,minWorld:5},other:{kind:"other",label:"其他",cue:"六角底座上悬一枚菱形，表示无法归类的单位",parts:["六角底座","菱形标记"],airborne:!1,screenPx:15,minWorld:5},missile:{kind:"missile",label:"导弹",cue:"细长白色弹体，四片尾翼，弹头发亮",parts:["弹体","发亮的弹头","十字尾翼"],airborne:!0,screenPx:17,minWorld:5},bomb:{kind:"bomb",label:"航弹",cue:"粗短的水滴形弹体，红色弹头朝下坠落",parts:["弹体","发亮的弹头","尾锥与尾翼"],airborne:!0,screenPx:14,minWorld:3},indirect:{kind:"indirect",label:"间瞄炮弹",cue:"短粗的炮弹，橙色引信头，沿高抛弧线飞行",parts:["弹体","发亮的引信头"],airborne:!0,screenPx:12,minWorld:2},rocket:{kind:"rocket",label:"火箭弹",cue:"细弹体拖一截橙色尾焰，直线飞行",parts:["弹体","弹头","尾焰"],airborne:!0,screenPx:13,minWorld:2.5},shell:{kind:"shell",label:"炮弹",cue:"整根发亮的白色方柱，像曳光弹一样直飞",parts:["曳光弹体"],airborne:!0,screenPx:12,minWorld:3}},uS=["tank","ifv","atgmCarrier","recon","reconFoot","reconTank","reconIfv","drone","rotorDrone","transport","supply","artillery","mlrs","mortar","airDefense","shorad","infantry","helicopter","attackHeli","jet","bomber","other"],_o=["missile","bomb","indirect","rocket","shell"],ht=(i,e,t)=>new vi(i,e,t).translate(0,e/2,0);function Sn(i,e){return new ta(new Ro(i.map(([t,n])=>new be(t,n))),{depth:e,bevelEnabled:!1}).rotateY(-Math.PI/2).translate(e/2,0,0)}function ja(i,e){return new ta(new Ro(i.map(([t,n])=>new be(t,n))),{depth:e,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,e,0)}function hS(i,e){return new ta(new Ro(i.map(([t,n])=>new be(t,n))),{depth:e,bevelEnabled:!1}).translate(0,0,-e/2)}function Lp(i,e){const t=i.map(([u,h,d])=>new D(u,h,d)),n=t.reduce((u,h)=>u.add(h),new D).divideScalar(t.length),s=[],r=new D,a=new D,o=new D,l=new D;for(const[u,h,d]of e){r.subVectors(t[h],t[u]),a.subVectors(t[d],t[u]),o.crossVectors(r,a),l.copy(t[u]).add(t[h]).add(t[d]).divideScalar(3).sub(n);const p=o.dot(l)>=0?[u,h,d]:[u,d,h];for(const f of p)s.push(t[f].x,t[f].y,t[f].z)}const c=new gt;return c.setAttribute("position",new _t(s,3)),c}function Ti(i,e,t,n){return Lp([[0,0,t],[0,0,n],[-i/2,0,0],[i/2,0,0],[0,e/2,0],[0,-e/2,0]],[[0,3,4],[0,4,2],[0,2,5],[0,5,3],[1,4,3],[1,2,4],[1,5,2],[1,3,5]])}function Id(i,e){const t=i*.56;return Lp([[0,0,0],[0,i,0],[e,t,0],[0,t,e],[-e,t,0],[0,t,-e]],[[0,2,3],[0,3,4],[0,4,5],[0,5,2],[1,2,3],[1,3,4],[1,4,5],[1,5,2]])}function dS(i,e,t){const n=ht(i,i,e).translate(0,-i/2,e/2),s=new Eo(i/Math.SQRT2,t,4).rotateY(Math.PI/4).rotateX(Math.PI/2).translate(0,0,e+t/2);return Ut([St(n),St(s)])}function St(i){const e=i.index?i.toNonIndexed():i;for(const t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e}const Ie=(i,e=0)=>({geometry:i,tone:e}),fr=(i,e,t,n=6)=>St(new ss(i,i,t-e,n).rotateX(Math.PI/2).translate(0,0,(e+t)/2)),Ts=(i,e,t,n=6)=>St(new Eo(i,Math.abs(t-e),n).rotateX(t>e?Math.PI/2:-Math.PI/2).translate(0,0,(e+t)/2)),Ud=(i,e,t)=>Ut([0,Math.PI/2].map(n=>St(new vi(i,.012,e).rotateZ(n).translate(0,0,t)))),Al=()=>Ie(ht(.42,.12,1),-.35),El=()=>Ie(Sn([[.16,.12],[.5,.12],[.5,.26],[.42,.36],[.16,.36]],.44));function Rl(i,e,t,n){const s=e+n,r=Ut([.07,-.07].map(a=>St(new ss(.065,.065,.16,6).rotateX(Math.PI/2).translate(i+a,s+.04,t+.05))));return[Ie(ht(.06,n,.06).translate(i,e,t),-.1),Ie(Ut([r,St(ht(.2,.06,.07).translate(i,s+.01,t))]),.6)]}const Dd=()=>[Ie(Sn([[-.5,0],[.42,0],[.52,.12],[.4,.19],[-.5,.19]],.62)),Ie(ja([[-.2,-.2],[.2,-.2],[.24,0],[.15,.18],[-.15,.18],[-.24,0]],.14).translate(0,.19,-.06),.08),Ie(ht(.055,.055,.62).translate(0,.225,.41),.12)],Nd=()=>[Ie(Sn([[-.46,0],[.34,0],[.48,.12],[.3,.28],[-.46,.28]],.56)),Ie(ht(.26,.1,.26).translate(-.03,.28,-.02),.08),Ie(ht(.04,.04,.34).translate(-.03,.31,.28),.1)];function fS(i){switch(i){case"tank":return Dd();case"reconTank":return[...Dd(),...Rl(.1,.33,-.18,.24)];case"ifv":return[...Nd(),Ie(ht(.07,.08,.22).translate(.15,.29,-.03),.45)];case"reconIfv":return[...Nd(),...Rl(.15,.28,-.12,.26)];case"transport":return[Al(),El(),Ie(hS([[-.25,.12],[.25,.12],[.25,.33],[.16,.42],[-.16,.42],[-.25,.33]],.6).translate(0,0,-.17),.12)];case"supply":return[Al(),El(),Ie(ht(.44,.18,.29).translate(0,.12,-.32),.38),Ie(ht(.44,.18,.29).translate(0,.12,-.01),.38),Ie(ht(.38,.16,.3).rotateY(.2).translate(0,.3,-.17),.5)];case"airDefense":{const e=Ut([.09,-.09].map(t=>dS(.07,.46,.11).rotateX(-.84).translate(t,.3,-.24)));return[Ie(Sn([[-.48,0],[.4,0],[.5,.11],[.38,.19],[-.48,.19]],.58)),Ie(ht(.36,.08,.36).translate(0,.19,-.12)),Ie(e,.55),Ie(ht(.26,.17,.03).rotateX(-.26).translate(0,.19,-.42),.2)]}case"artillery":{const e=Ut([St(ht(.07,.07,.82).translate(0,-.035,.41)),St(ht(.11,.11,.07).translate(0,-.055,.8))]);return[Ie(Sn([[-.5,0],[.4,0],[.5,.11],[.38,.19],[-.5,.19]],.62)),Ie(ht(.52,.22,.5).translate(0,.19,-.2),.06),Ie(e.rotateX(-.38).translate(0,.32,.03),.18)]}case"atgmCarrier":{const e=Ut([.055,-.055].map(t=>St(ht(.075,.075,.5).translate(t,-.0375,0))));return[Ie(Sn([[-.44,0],[.34,0],[.48,.1],[.3,.21],[-.44,.21]],.5)),Ie(ht(.07,.17,.07).translate(0,.21,-.18),-.1),Ie(e.rotateX(-.1).translate(0,.42,-.05),.55)]}case"mlrs":{const e=t=>t.rotateX(-.55).translate(0,.14,-.44);return[Al(),El(),Ie(e(ht(.3,.18,.74).translate(0,0,.37)),.22),Ie(e(ht(.34,.22,.035).translate(0,-.02,.7575)),.72)]}case"mortar":return[Ie(Sn([[-.46,0],[.36,0],[.48,.11],[.34,.25],[-.46,.25]],.54)),Ie(ht(.3,.06,.3).translate(0,.25,-.1),.06),Ie(fr(.07,0,.44).rotateX(-1.08).translate(0,.29,-.16),.5)];case"shorad":{const e=Ut([.27,-.27].map(t=>St(ht(.09,.13,.26).translate(0,-.065,0).rotateX(-.42).translate(t,.29,-.04))));return[Ie(Sn([[-.48,0],[.4,0],[.5,.11],[.38,.2],[-.48,.2]],.58)),Ie(Ut([St(ht(.3,.14,.3).translate(0,.2,-.06)),St(ht(.5,.04,.05).translate(0,.27,-.04))]),.04),Ie(e,.55),Ie(ht(.24,.12,.025).rotateX(-.3).translate(0,.34,-.2))]}case"recon":return[Ie(Sn([[-.42,0],[.32,0],[.46,.1],[.26,.2],[-.42,.2]],.46)),...Rl(0,.2,-.2,.42)];case"infantry":return[Ie(pr(0,.16,1.1),.12),Ie(pr(-.17,-.12,1)),Ie(pr(.17,-.12,1))];case"reconFoot":{const e=Ut([.045,-.045].map(t=>St(new ss(.04,.04,.11,6).rotateX(Math.PI/2).translate(t,.44,.13))));return[Ie(Ut([pr(0,.06,1.15),e]),.15),Ie(pr(.2,-.16,.95))]}case"helicopter":{const e=Ut([Math.PI/4,-Math.PI/4].map(t=>St(ht(1.04,.022,.085).rotateY(t).translate(0,.15,-.02))));return[Ie(Ti(.3,.26,.42,-.24)),Ie(Ut([St(ht(.07,.07,.48).translate(0,-.025,-.44)),St(ht(.03,.16,.11).translate(0,-.01,-.64))]),-.05),Ie(Ut([e,St(ht(.09,.05,.09).translate(0,.12,-.02))]),.24)]}case"attackHeli":{const e=Ut([Math.PI/4,-Math.PI/4].map(n=>St(ht(1,.02,.08).rotateY(n).translate(0,.12,-.02)))),t=Ut([.23,-.23].map(n=>St(ht(.075,.075,.22).translate(n,-.13,.02))));return[Ie(Ti(.16,.24,.46,-.22)),Ie(Sn([[-.18,-.05],[-.62,-.01],[-.68,.14],[-.6,.14],[-.57,.03],[-.18,.03]],.05),-.05),Ie(e,.08),Ie(ht(.52,.025,.1).translate(0,-.05,.01)),Ie(t,.55)]}case"bomber":{const e=Ut([.2,.4,-.2,-.4].map(t=>St(ht(.055,.05,.17).translate(t,-.07,.16-.58*Math.abs(t)-.03))));return[Ie(Ti(.12,.12,.62,-.6)),Ie(ja([[0,.16],[.62,-.2],[.6,-.28],[0,-.06],[-.6,-.28],[-.62,-.2]],.022).translate(0,-.02,0),.06),Ie(e,.5),Ie(Sn([[-.6,0],[-.4,0],[-.5,.2],[-.6,.2]],.02))]}case"jet":return[Ie(Ti(.13,.11,.62,-.5)),Ie(ja([[0,.26],[.5,-.22],[.44,-.3],[0,-.2],[-.44,-.3],[-.5,-.22]],.025).translate(0,-.02,0),.08),Ie(Sn([[-.5,0],[-.28,0],[-.42,.22],[-.52,.22]],.022).translate(0,.03,0),.22)];case"drone":{const e=Ut([.62,Math.PI-.62].map(t=>St(ht(.22,.014,.1).translate(.11,0,0).rotateZ(t).translate(0,.01,-.42))));return[Ie(Ti(.1,.1,.4,-.48)),Ie(ja([[0,.12],[.62,.05],[.62,0],[0,-.06],[-.62,0],[-.62,.05]],.02).translate(0,0,.04),.08),Ie(e,.1),Ie(Ti(.1,.1,.05,-.05).translate(0,-.06,.28),.7)]}case"rotorDrone":{const e=Ut([Math.PI/4,-Math.PI/4].map(n=>St(ht(.86,.03,.05).rotateY(n)))),t=Ut([[1,1],[1,-1],[-1,1],[-1,-1]].map(([n,s])=>St(ht(.2,.016,.2).rotateY(Math.PI/4).translate(n*.3,.035,s*.3))));return[Ie(ht(.2,.09,.28).translate(0,-.04,0)),Ie(e,-.05),Ie(t,.5),Ie(Ti(.08,.08,.04,-.04).translate(0,-.08,.12),.7)]}case"other":return[Ie(new ss(.24,.24,.09,6).translate(0,.045,0),-.12),Ie(Ti(.2,.28,.1,-.1).translate(0,.27,0),.4)];case"missile":return[Ie(fr(.05,-.5,.36)),Ie(Ts(.05,.36,.6),1),Ie(Ud(.24,.12,-.42))];case"bomb":return[Ie(fr(.11,-.16,.2,8)),Ie(Ts(.11,.2,.36,8),1),Ie(Ut([Ts(.11,-.16,-.36,8),Ud(.3,.1,-.33)]))];case"indirect":return[Ie(fr(.085,-.22,.1,8)),Ie(Ts(.085,.1,.3,8),1)];case"rocket":return[Ie(fr(.045,-.3,.26)),Ie(Ts(.045,.26,.36)),Ie(Ts(.07,-.3,-.58),1)];case"shell":return[Ie(St(new vi(.11,.11,.9)),1)]}}function pr(i,e,t){return Ut([St(Id(.32*t,.075*t)),St(Id(.1*t,.05*t).translate(0,.34*t,0))]).translate(i,0,e)}function pS(i){const e=i.getAttribute("position"),t=i.getAttribute("normal"),n=o=>`${e.getX(o).toFixed(4)},${e.getY(o).toFixed(4)},${e.getZ(o).toFixed(4)}`,s=new Map;for(let o=0;o<e.count;o++){const l=new D(t.getX(o),t.getY(o),t.getZ(o)),c=s.get(n(o))??[];c.some(u=>u.dot(l)>.999)||c.push(l),s.set(n(o),c)}const r=new Map;for(const[o,l]of s){const c=l.reduce((h,d)=>h.add(d),new D).normalize(),u=Math.min(...l.map(h=>h.dot(c)));r.set(o,c.multiplyScalar(1/Math.max(u,.4)))}const a=new Float32Array(e.count*3);for(let o=0;o<e.count;o++)r.get(n(o)).toArray(a,o*3);return new _t(a,3)}function mS(i){const e=St(i.geometry);return e.computeVertexNormals(),e.setAttribute("tone",new _t(new Float32Array(e.getAttribute("position").count).fill(i.tone),1)),e}const Od=new Map;function jr(i){let e=Od.get(i);if(e)return e;const t=Ut(fS(i).map(mS));t.computeBoundingBox(),t.computeBoundingSphere();const n=t.boundingBox.getSize(new D);return e={spec:Cp[i],geometry:t,triangles:t.getAttribute("position").count/3,extent:Math.max(n.x,n.z),radius:t.boundingSphere.radius},Od.set(i,e),e}function Pp(i,e,t=1){return Math.max(i.spec.screenPx*t*e,i.spec.minWorld)/i.extent}function gS(i){return{uLightDir:{value:new D(...i.light.dir).normalize()},uAmbient:{value:i.light.ambient},uDiffuse:{value:i.light.diffuse},uSky:{value:i.light.sky}}}function _S(i,e){i.uLightDir.value.set(...e.light.dir).normalize(),i.uAmbient.value=e.light.ambient,i.uDiffuse.value=e.light.diffuse,i.uSky.value=e.light.sky}const Ip=`
uniform vec3 uLightDir;
uniform float uAmbient;
uniform float uDiffuse;
uniform float uSky;
vec3 lit(vec3 base, vec3 n) {
  float lambert = max(dot(n, uLightDir), 0.0);
  return base * (uAmbient + uDiffuse * lambert + uSky * (n.y * 0.5 + 0.5));
}`,Fd=`
uniform float uScale;
attribute float tone;
attribute float fade;
attribute vec2 cover;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vIsOrtho;
varying vec3 vColor;
varying float vTone;
varying float vHeight;
varying float vFade;
varying vec2 vCover;
void main() {
  mat4 model = modelMatrix * instanceMatrix;
  vec4 world = model * vec4(position * uScale, 1.0);
  vWorld = world.xyz;
  vIsOrtho = step(0.5, projectionMatrix[3][3]);
  vNormal = normalize(mat3(model) * normal);
  vColor = instanceColor;
  vTone = tone;
  vHeight = position.y;
  vFade = fade;
  vCover = cover;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,vS=`
${Ip}
uniform float uGrounded;
uniform float uFill;
uniform float uRim;
uniform float uScan;
uniform float uPixelRatio;
uniform float uTime;
uniform float uCover;
uniform float uCoverFlicker;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vIsOrtho;
varying vec3 vColor;
varying float vTone;
varying float vHeight;
varying float vFade;
varying vec2 vCover;
void main() {
  vec3 n = normalize(vNormal);
  // 兼容正交与透视镜头：正交取视图矩阵第三行，透视取指向相机的世界向量
  vec3 toCamera = vIsOrtho > 0.5
    ? normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))
    : normalize(cameraPosition - vWorld);
  float rim = pow(1.0 - abs(dot(n, toCamera)), 2.0);
  // 识别部件（导弹、镜筒、货箱、旋翼）提亮，底盘压暗
  vec3 base = vTone >= 0.0 ? mix(vColor, vec3(1.0), vTone * 0.85) : vColor * (1.0 + vTone);
  vec3 color = lit(base, n) * 1.2 + base * 0.12 * smoothstep(0.7, 1.0, n.y);
  // 屏幕空间扫描线，三像素一档；在林地里缓慢上卷
  float roll = vCover.x * uTime * 4.0 * uPixelRatio;
  color *= 1.0 - uScan * step(0.5, fract((gl_FragCoord.y + roll) / (3.0 * uPixelRatio)));
  color += mix(base, vec3(1.0), 0.35) * rim * uRim;
  // 林地隐蔽：填充降到基线以下并缓慢、不规则地起伏（约 4 秒与 10 秒两个周期叠加），每个单位相位不同；亮边只跟一半
  float beat = 0.7 * sin(uTime * 1.55 + vCover.y * 37.0) + 0.3 * sin(uTime * 0.63 + vCover.y * 13.0);
  float hidden = vCover.x * ((1.0 - uCover) + uCoverFlicker * (0.5 + 0.5 * beat));
  // 淡化（残骸）主要落在填充上，亮边保留大半：像藏在树冠下的轮廓，而不是整体变暗
  float alpha = (uFill + 0.3 * max(vTone, 0.0)) * vFade * (1.0 - hidden) + 0.55 * rim * uRim * mix(vFade, 1.0, 0.5) * (1.0 - 0.5 * hidden);
  // 地面单位底部渐隐，像从地面投出来的影像
  alpha *= mix(1.0, mix(0.45, 1.0, smoothstep(0.0, 0.14, vHeight)), uGrounded);
  gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  #include <colorspace_fragment>
}`;function xS(i,e,t,n,s){const r={value:1},a={value:e.unit.cover},o={value:e.unit.coverFlicker},l={value:e.unit.fill},c={value:e.unit.rim},u={value:e.unit.scan},h=new bt({uniforms:{uScale:r},vertexShader:Fd,fragmentShader:"void main() { gl_FragColor = vec4(0.0); }",colorWrite:!1,transparent:!0}),d=new bt({uniforms:{...i,uScale:r,uGrounded:{value:t?1:0},uFill:l,uRim:c,uScan:u,uPixelRatio:typeof n=="number"?{value:n}:n,uTime:s,uCover:a,uCoverFlicker:o},vertexShader:Fd,fragmentShader:vS,transparent:!0,depthWrite:!1,depthFunc:ks});return{depth:h,body:d,setScale(p){r.value=p},setTheme(p){l.value=p.unit.fill,c.value=p.unit.rim,u.value=p.unit.scan,a.value=p.unit.cover,o.value=p.unit.coverFlicker}}}function bS(i,e,t){const n={value:1},s={value:new Ce(e.projectile.body)},r={value:new Ce(e.projectile[t])};return{material:new bt({uniforms:{uLightDir:i.uLightDir,uScale:n,uBody:s,uHead:r},vertexShader:`
      uniform float uScale;
      attribute float tone;
      varying vec3 vNormal;
      varying float vTone;
      void main() {
        mat4 model = modelMatrix * instanceMatrix;
        vNormal = normalize(mat3(model) * normal);
        vTone = tone;
        gl_Position = projectionMatrix * viewMatrix * model * vec4(position * uScale, 1.0);
      }`,fragmentShader:`
      uniform vec3 uLightDir;
      uniform vec3 uBody;
      uniform vec3 uHead;
      varying vec3 vNormal;
      varying float vTone;
      void main() {
        float shade = 0.72 + 0.28 * max(dot(normalize(vNormal), uLightDir), 0.0);
        vec3 color = mix(uBody * shade, uHead * 1.6, clamp(vTone, 0.0, 1.0));
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`}),setScale(o){n.value=o},setTheme(o){s.value.set(o.projectile.body),r.value.set(o.projectile[t])}}}const Bd=`
attribute vec4 garrison;
attribute float destroyedAt;
uniform float uReplayTime;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vIsOrtho;
varying vec4 vGarrison;
void main() {
  #ifdef DESTROYED_BUILDING
    bool visible = uReplayTime >= destroyedAt;
  #else
    bool visible = uReplayTime < destroyedAt;
  #endif
  if (!visible) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  mat4 model = modelMatrix;
  #ifdef USE_INSTANCING
    model = model * instanceMatrix;
  #endif
  vec4 world = model * vec4(position, 1.0);
  vWorld = world.xyz;
  vIsOrtho = step(0.5, projectionMatrix[3][3]);
  vNormal = normalize(mat3(model) * normal);
  vGarrison = garrison;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,kd=`
${Ip}
uniform vec3 uSide;
uniform vec3 uRoof;
uniform float uTint;
varying vec3 vNormal;
varying vec3 vWorld;
varying float vIsOrtho;
varying vec4 vGarrison;
void main() {
  vec3 n = normalize(vNormal);
  vec3 base = mix(uSide, uRoof, smoothstep(0.55, 0.9, n.y));
  vec3 color = lit(base, n);
  // AC7 建筑全息 Fresnel 边缘亮线：在深黑蓝底图上勾勒出清晰的建筑体块
  vec3 toCam = vIsOrtho > 0.5
    ? normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))
    : normalize(cameraPosition - vWorld);
  float fresnel = pow(1.0 - abs(dot(n, toCam)), 2.4);
  color += vec3(0.30, 0.71, 0.92) * fresnel * 0.16;
  // 有步兵驻守：墙面向玩家色染一层，屋顶更亮，远看也能认出是哪一方占着；亮度与全息单位的填充相当
  vec3 held = lit(vGarrison.rgb, n) * mix(0.95, 1.25, smoothstep(0.55, 0.9, n.y)) + vGarrison.rgb * fresnel * 0.35;
  color = mix(color, held, vGarrison.a * uTint);
  #ifdef DESTROYED_BUILDING
    gl_FragColor = vec4(color * 0.40, 0.60);
  #else
    gl_FragColor = vec4(color, 1.0);
  #endif
  #include <colorspace_fragment>
}`;function Up(i,e){const t=new bt({uniforms:{...i,uReplayTime:{value:0},uSide:{value:new Ce(e.buildings.side)},uRoof:{value:new Ce(e.buildings.roof)},uTint:{value:e.garrison.tint}},vertexShader:Bd,fragmentShader:kd}),n=new bt({uniforms:t.uniforms,vertexShader:Bd,fragmentShader:kd,defines:{DESTROYED_BUILDING:1},transparent:!0});return{material:t,destroyed:n,setTheme(s){t.uniforms.uSide.value.set(s.buildings.side),t.uniforms.uRoof.value.set(s.buildings.roof),t.uniforms.uTint.value=s.garrison.tint}}}const Dr=1;function yS(){return new bt({vertexShader:`
      void main() {
        mat4 model = modelMatrix * instanceMatrix;
        vec4 world = model * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:"void main() { gl_FragColor = vec4(0.0); }",transparent:!0,colorWrite:!1,depthWrite:!1,stencilWrite:!0,stencilWriteMask:Dr,stencilFuncMask:Dr,stencilRef:Dr,stencilFunc:Bf,stencilZPass:wg})}function MS(){return new bt({uniforms:{uOutline:{value:1}},vertexShader:`
      uniform float uOutline;
      attribute vec3 edge;
      varying vec3 vColor;
      void main() {
        mat4 model = modelMatrix * instanceMatrix;
        vec4 world = model * vec4(position, 1.0);
        vec3 dir = transpose(inverse(mat3(model))) * edge;
        world.xyz += normalize(dir) * length(edge) * uOutline;
        vColor = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec3 vColor;
      void main() {
        gl_FragColor = vec4(vColor * 1.25, 1.0);
        #include <colorspace_fragment>
      }`,transparent:!0,stencilWrite:!0,stencilWriteMask:0,stencilFuncMask:Dr,stencilRef:Dr,stencilFunc:Tg})}const zd=`
varying vec3 vWorld;
varying vec2 vUv;
varying float vIsOrtho;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vUv = uv;
  vIsOrtho = step(0.5, projectionMatrix[3][3]);
  gl_Position = projectionMatrix * viewMatrix * world;
}`,Gd=`
uniform vec3 uLightDir;
uniform sampler2D uMap;
uniform vec3 uLow;
uniform vec3 uHigh;
uniform vec3 uBackground;
uniform float uGamma;
uniform float uRelief;
uniform vec3 uGrid;
uniform float uGridSpacing;
uniform vec3 uContour;
uniform float uContourInterval;
uniform vec4 uBounds;
uniform sampler2D uCover;
uniform float uHasCover;
uniform vec4 uCoverXform;
uniform vec3 uForest;
uniform vec3 uRoad;
uniform vec3 uWater;
uniform vec3 uBuilt;
uniform float uCanopy;
uniform float uCanopyAlpha;
uniform float uCanopyWallAlpha;
uniform vec3 uLampTint;
varying vec3 vWorld;
varying vec2 vUv;
varying float vIsOrtho;

float line(float coord, float width) {
  float d = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), 1e-4);
  return 1.0 - smoothstep(width * 0.5, width * 0.5 + 1.0, d);
}

vec2 coverUv(vec2 xz) { return vec2(xz.x * uCoverXform.x + uCoverXform.y, xz.y * uCoverXform.z + uCoverXform.w); }
float forestAt(vec2 xz) { return smoothstep(0.2, 0.6, texture2D(uCover, coverUv(xz)).r); }

void main() {
  vec3 tex = texture2D(uMap, vUv).rgb;
  float lum = dot(tex, vec3(0.28, 0.56, 0.16));
  // 有地表分类时底图只给明暗起伏，地物由分类图画出
  lum = mix(lum, 0.32 + 0.35 * lum, uHasCover);
  vec3 color = mix(uLow, uHigh, pow(clamp(lum, 0.0, 1.0), uGamma));
  #ifdef ROAD_SURFACE
  if (uHasCover < 0.5) color = mix(color, uRoad, 0.75);
  #endif
  if (uHasCover > 0.5) {
    vec4 cover = texture2D(uCover, coverUv(vWorld.xz));
    color = mix(color, uWater, cover.b * 0.92);
    color = mix(color, uBuilt, cover.a * 0.6);
    #ifdef ROAD_SURFACE
    color = mix(color, uRoad, 0.75);
    #else
    color = mix(color, uRoad, cover.g * 0.75);
    #endif
    // 林冠是一层高 uCanopy 米的薄板：沿视线从冠顶高度往下找第一处林地。
    // 兼容正交与透视相机，斜视低角度下也能呈现真实立体树冠厚度
    vec3 toCamera = vIsOrtho > 0.5
      ? normalize(vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]))
      : normalize(cameraPosition - vWorld);
    vec2 lean = toCamera.xz / max(toCamera.y, 0.28) * uCanopy;
    vec2 top = vWorld.xz + lean;
    float seen = forestAt(top);
    // 顶面：半透明的林冠色，底图的明暗起伏透得出来；边缘一圈略亮，读得出林子的轮廓
    float raw = texture2D(uCover, coverUv(top)).r;
    float rim = seen * (1.0 - smoothstep(0.5, 0.8, raw));
    vec3 ink = uForest * (1.25 + 0.9 * rim) * seen * uCanopyAlpha;
    float veil = seen * uCanopyAlpha;
    // 侧壁：冠顶以下五档，越低越暗，比顶面实一些
    for (int k = 1; k <= 5; k++) {
      float h = 1.0 - float(k) / 5.0;
      float a = forestAt(vWorld.xz + lean * h) * (1.0 - seen);
      ink += uForest * mix(0.55, 0.95, h) * a * uCanopyWallAlpha;
      veil += a * uCanopyWallAlpha;
      seen += a;
    }
    color = color * (1.0 - veil) + ink;
  }
  // 低多边形地形的每个面按坡向明暗，起伏读得出来
  vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  if (n.y < 0.0) n = -n;
  color *= 1.0 - uRelief * 0.5 + uRelief * 0.65 * max(dot(n, uLightDir), 0.0);
  // 弱化着色器内置栅格/等高线，让位于 AC7 三维矢量精密网格与矢量等高线
  vec2 minor = vWorld.xz / uGridSpacing, major = minor / 4.0;
  float minorLine = max(line(minor.x, 1.0), line(minor.y, 1.0));
  float majorLine = max(line(major.x, 1.0), line(major.y, 1.0));
  float minorFade = 1.0 - smoothstep(0.02, 0.045, fwidth(minor.x));
  float majorFade = 1.0 - smoothstep(0.03, 0.09, fwidth(major.x));
  color = mix(color, uGrid, max(minorLine * 0.10 * minorFade, majorLine * 0.10 * mix(0.55, 1.0, majorFade)));
  float alt = vWorld.y / uContourInterval;
  float contour = line(alt, 1.0) * smoothstep(0.02, 0.2, fwidth(alt)) * (1.0 - smoothstep(0.6, 1.2, fwidth(alt)));
  color = mix(color, uContour, contour * 0.10);
  // 两侧光学灯效掠射微光
  float edgeGlow = pow(abs(vUv.x - 0.5) * 2.0, 3.2) * 0.02;
  color += uLampTint * edgeGlow;
  // 地图四边柔和衔接到底部光学玻璃桌
  vec2 size = uBounds.zw - uBounds.xy;
  vec2 q = min(vWorld.xz - uBounds.xy, uBounds.zw - vWorld.xz) / max(size.x, size.y);
  float edge = smoothstep(0.0, 0.018, min(q.x, q.y));
  color = mix(uBackground, color, edge);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}`;function Dp(i,e,t,n){const s=new bt({uniforms:{uLightDir:i.uLightDir,uMap:{value:t},uLow:{value:new Ce},uHigh:{value:new Ce},uBackground:{value:new Ce},uGamma:{value:1},uRelief:{value:0},uGrid:{value:new Ce},uGridSpacing:{value:250},uContour:{value:new Ce},uContourInterval:{value:15},uBounds:{value:[n.xmin,n.zmin,n.xmax,n.zmax]},uCover:{value:null},uHasCover:{value:0},uCoverXform:{value:[0,0,0,0]},uForest:{value:new Ce},uRoad:{value:new Ce},uWater:{value:new Ce},uBuilt:{value:new Ce},uCanopy:{value:0},uCanopyAlpha:{value:.5},uCanopyWallAlpha:{value:.7},uLampTint:{value:new Ce(2985215)}},vertexShader:zd,fragmentShader:Gd}),r=a=>{const o=s.uniforms;o.uLow.value.set(a.terrain.low),o.uHigh.value.set(a.terrain.high),o.uBackground.value.set(a.background),o.uGamma.value=a.terrain.gamma,o.uRelief.value=a.terrain.relief,o.uGrid.value.set(a.terrain.grid),o.uGridSpacing.value=a.terrain.gridSpacing,o.uContour.value.set(a.terrain.contour),o.uContourInterval.value=a.terrain.contourInterval,o.uForest.value.set(a.terrain.forest),o.uRoad.value.set(a.terrain.road),o.uWater.value.set(a.terrain.water),o.uBuilt.value.set(a.terrain.built),o.uCanopy.value=a.terrain.canopy,o.uCanopyAlpha.value=a.terrain.canopyAlpha,o.uCanopyWallAlpha.value=a.terrain.canopyWallAlpha};return r(e),{material:s,setTheme:r,setLampColor(a){s.uniforms.uLampTint.value.setHex(a)},roadMaterial(){return new bt({uniforms:s.uniforms,vertexShader:zd,fragmentShader:Gd,defines:{ROAD_SURFACE:1},side:dn,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})},setCover(a,o=[0,0,0,0]){s.uniforms.uCover.value=a,s.uniforms.uHasCover.value=a?1:0,s.uniforms.uCoverXform.value=o}}}function SS(i){return new bt({uniforms:{uAlpha:{value:i.unit.pad}},vertexShader:`
      attribute float strength;
      varying vec2 vUv;
      varying float vStrength;
      varying vec3 vColor;
      void main() {
        vUv = uv * 2.0 - 1.0;
        vStrength = strength;
        vColor = instanceColor;
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uAlpha;
      varying vec2 vUv;
      varying float vStrength;
      varying vec3 vColor;
      void main() {
        float r = length(vUv);
        float a = (1.0 - smoothstep(0.0, 1.0, r)) * (1.0 - smoothstep(0.0, 1.0, r)) * uAlpha * vStrength;
        gl_FragColor = vec4(vColor, a);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:gi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}const Hd={missile:{trailSeconds:1.6,width:.7,gain:.9,flash:1.2},bomb:{trailSeconds:.8,width:.6,gain:.6,flash:0},indirect:{trailSeconds:1.4,width:.7,gain:.6,flash:1.6},rocket:{trailSeconds:.5,width:.65,gain:.65,flash:1},shell:{trailSeconds:.14,width:.4,gain:1.6,flash:.9},bullet:{trailSeconds:.07,width:.22,gain:.9,flash:.45}},Vd=new D(0,0,1);class wS{batches=new Map;matrix=new Ye;quat=new An;scale=new D;dir=new D;worldPerPixel=1;counts={missile:0,bomb:0,indirect:0,rocket:0,shell:0,bullet:0};constructor(e,t,n,s=1024){for(const r of _o){const a=bS(t,n,r),o=new Zn(jr(r).geometry,a.material,s);o.instanceMatrix.setUsage(zt),o.frustumCulled=!1,o.renderOrder=4,o.count=0,e.add(o),this.batches.set(r,{mesh:o,material:a,count:0})}}begin(e){this.worldPerPixel=e;for(const t of this.batches.values())t.count=0;for(const t of Object.keys(this.counts))this.counts[t]=0}add(e,t,n){if(this.counts[e]++,e==="bullet")return;const s=this.batches.get(e);s.count>=s.mesh.instanceMatrix.count||(this.quat.setFromUnitVectors(Vd,n.lengthSq()>1e-8?this.dir.copy(n).normalize():Vd),this.matrix.compose(t,this.quat,this.scale.setScalar(1)),s.mesh.setMatrixAt(s.count++,this.matrix))}end(){for(const[e,t]of this.batches)t.material.setScale(Pp(jr(e),this.worldPerPixel)),t.mesh.count=t.count,t.mesh.visible=t.count>0,t.count&&(t.mesh.instanceMatrix.clearUpdateRanges(),t.mesh.instanceMatrix.addUpdateRange(0,t.count*16),t.mesh.instanceMatrix.needsUpdate=!0)}get stats(){return{...this.counts}}setTheme(e){for(const t of this.batches.values())t.material.setTheme(e)}}class TS{constructor(e,t=24e3){this.capacity=t,this.xyz=new Float32Array(t*12),this.rgb=new Float32Array(t*12),this.profile=new Float32Array(t*8);const n=new Uint32Array(t*6);for(let r=0;r<t;r++)n.set([4*r,4*r+1,4*r+2,4*r+2,4*r+1,4*r+3],r*6);this.geometry.setIndex(new Lt(n,1)),this.geometry.setAttribute("position",new Lt(this.xyz,3).setUsage(zt)),this.geometry.setAttribute("color",new Lt(this.rgb,3).setUsage(zt)),this.geometry.setAttribute("profile",new Lt(this.profile,2).setUsage(zt));const s=new bt({uniforms:{uCore:{value:.22}},vertexShader:`
        attribute vec3 color;
        attribute vec2 profile;
        varying vec3 vInk;
        varying vec2 vShape;
        void main() {
          vInk = color;
          vShape = profile;
          gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float uCore;
        varying vec3 vInk;
        varying vec2 vShape;
        void main() {
          float x = abs(vShape.x);
          float aa = fwidth(x);
          float core = 1.0 - smoothstep(uCore - aa, uCore + aa, x);
          float glow = exp(-x * x * 5.0) * (1.0 - smoothstep(0.7, 1.0, x));
          gl_FragColor = vec4(vInk * (1.0 + 0.45 * core), vShape.y * (0.95 * core + 0.32 * glow));
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,side:dn,blending:gi});this.mesh=new wt(this.geometry,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh)}capacity;xyz;rgb;profile;geometry=new gt;mesh;count=0;forward=new D;normal=new D;delta=new D;begin(e,t){this.count=0,e.getWorldDirection(this.forward),this.mesh.material.uniforms.uCore.value=t}segment(e,t,n,s,r,a,o){if(this.count>=this.capacity||(this.delta.subVectors(t,e),this.delta.lengthSq()<1e-6))return;this.normal.crossVectors(this.delta,this.forward).normalize();const l=this.count++,c=this.normal,u=(h,d,p,f,_)=>{const m=(l*4+h)*3,g=(l*4+h)*2;this.xyz[m]=d.x+c.x*p*f,this.xyz[m+1]=d.y+c.y*p*f,this.xyz[m+2]=d.z+c.z*p*f,this.rgb[m]=n.r,this.rgb[m+1]=n.g,this.rgb[m+2]=n.b,this.profile[g]=p,this.profile[g+1]=_};u(0,e,-1,s,a),u(1,e,1,s,a),u(2,t,-1,r,o),u(3,t,1,r,o)}end(){for(const e of Object.values(this.geometry.attributes))e.clearUpdateRanges(),this.count&&(e.addUpdateRange(0,this.count*4*e.itemSize),e.needsUpdate=!0);this.geometry.setDrawRange(0,this.count*6),this.mesh.visible=this.count>0}get segments(){return this.count}}const $i=new D,Yi=new D,Cl=new D,Wd=new Ce,Ll=(i,e)=>{if(e<=0||i>=e)return 1;const t=i/e;return t*t*(3-2*t)};function Pl(i,e,t,n,s,r,a,o=14,l=0,c=0){Wd.copy(s).multiplyScalar(a);const u=n/o;if(!e(t,Yi))return;Yi.y+=l;let h=1,d=0;const p=(f,_,m,g,b,y)=>i.segment(f,_,Wd,r*(.35+.65*m)*(.55+.45*b),r*(.35+.65*g)*(.55+.45*y),m**1.3*b,g**1.3*y);for(let f=1;f<=o;f++){const _=t-f*u;if(!e(_,$i))return;$i.y+=l;const m=1-f/o,g=$i.distanceTo(Yi),b=d+g;if(d<c&&b>c&&g>0){const y=(c-d)/g;Cl.lerpVectors(Yi,$i,y);const x=h+(m-h)*y;p(Cl,Yi,x,h,1,Ll(d,c)),p($i,Cl,m,x,1,1)}else p($i,Yi,m,h,Ll(b,c),Ll(d,c));Yi.copy($i),h=m,d=b}}const AS=60+Jr,hn=i=>`${String(Math.floor(i/60)).padStart(2,"0")}:${String(Math.floor(i%60)).padStart(2,"0")}`;class ES{constructor(e,t){this.scene=e,this.layers=t,t.terrain.setBuildingDestructions(e.buildingDestructions);for(const n of e.units)this.modelKind.set(n.id,n.model);for(const n of e.players)this.team.set(n.id,n.team);for(const n of Pd)this.kindColors[n]=new Ce}scene;layers;modelKind=new Map;styles=new Map;colors=new Map;kindColors={};wreck=new Ce;team=new Map;objectiveAlphaTeam=null;flights=new Map;garrisons=new Map;noGarrisons=new Map;inside=new Map;counts={garrisoned:0,carried:0,covered:0,wrecks:0};setStyles(e,t,n,s=!1){this.styles=e,this.colors=new Map([...e].map(([r,a])=>[r,new Ce(a.color)]));for(const r of Pd)this.kindColors[r].set(t.projectile[r]);this.wreck.set(t.unit.wreck),this.objectiveAlphaTeam=s?"alpha":n===null?null:this.team.get(n)??null,this.garrisons.clear()}position=(e,t,n)=>Ft(e.track,t,n)?(e.air||(n.y=this.layers.terrain.height(n.x,n.z)),!0):!1;ground=(e,t)=>this.layers.terrain.height(e,t);flight(e){let t=this.flights.get(e);return t===void 0&&(t=Tf(this.scene,this.scene.shots[e],this.position,this.ground),this.flights.set(e,t)),t}ammoKind(e){return this.scene.ammo.get(e)?.kind??"missile"}zoneOwner(e,t){let n=null;for(const s of this.scene.control){if(s.t>t)break;s.zone===e&&(n=s.owner)}return n===null?"neutral":n===this.objectiveAlphaTeam?"alpha":"bravo"}label(e){const t=this.scene.byId.get(e);return t?`${this.styles.get(t.player)?.label??""} ${t.name}`.trim():""}draw(e,t,n,s){const{units:r,terrain:a,effects:o,zones:l}=this.layers;a.sampleBuildings(e);const c=t;this.garrisons.clear(),this.inside.clear(),this.counts={garrisoned:0,carried:0,covered:0,wrecks:0};for(const u of this.scene.units){const{phase:h,carrier:d}=Bs(u,e);if(h==="absent")continue;if(h==="carried"){this.counts.carried++;const S=this.scene.byId.get(d);S&&u.id===r.selected&&this.position(S,e,Gt)&&r.ring(u.id,Gt.x,a.height(Gt.x,Gt.z),Gt.z,10);continue}const p=u.air,f=h==="wreck"?u.death:e;if(!Ft(u.track,f,nn))continue;const _=a.height(nn.x,nn.z),m=u.id===r.selected,g=this.colors.get(u.player)??this.wreck,b=this.modelKind.get(u.id);if(h==="wreck"){if(p)continue;this.counts.wrecks++,r.add({id:u.id,kind:b,position:Gt.set(nn.x,_,nn.z),ground:_,yaw:$u(u.track,f),color:this.wreck,fade:n.unit.wreckOpacity,bare:!0,air:!1});continue}if(u.foot&&s.garrison){const S=a.buildingAt(nn.x,nn.y,nn.z);if(S>=0){this.counts.garrisoned++,this.inside.set(u.id,S),(!this.garrisons.has(S)||this.styles.get(u.player)?.role==="self")&&this.garrisons.set(S,g);const T=a.building(S),v=Math.max(T.hx,T.hz);r.ring(u.id,T.x,T.base,T.z,v*1.25),r.pickable(u.id,T.x,T.top,T.z,v);continue}}Gt.set(nn.x,p?nn.y:_,nn.z);let y=0;!p&&s.cover&&a.cover&&(y=Math.min(1,a.cover.forest(nn.x,nn.z)*1.6),y>0&&this.counts.covered++);const x=r.add({id:u.id,kind:b,position:Gt,ground:_,yaw:$u(u.track,e),color:g,cover:y,air:p,scale:m?1.25:1});if(s.trails){Np=u,vo=Math.max(u.born,Vm(u,e)),Op=p,Fp=a;const S=u.model==="jet"||u.model==="bomber"?n.trail.jetSeconds:p?n.trail.airSeconds:n.trail.groundSeconds,T=n.trail.glowPx*c*(m?1.45:1);Pl(this.layers.trails,RS,e,S,g,T,n.trail.gain*(1-.35*y),12,p?0:1.5+2*c,x*n.trail.head)}}a.setGarrisons(s.garrison?this.garrisons:this.noGarrisons),s.shots&&(this.drawMissiles(e,c,n),this.drawShots(e,c,n,s.bullets));for(let u=ns(this.scene.deaths,e-mo,h=>h[0]);u<this.scene.deaths.length;u++){const[h,,d]=this.scene.deaths[u];if(h>e)break;const p=this.scene.byId.get(d);p&&e-h<mo&&this.position(p,h,Gt)&&o.pulse(Gt,e-h)}for(const u of this.scene.zones)l.setOwner(u.uid,this.zoneOwner(u.uid,e))}drawMissiles(e,t,n){const{projectiles:s,effects:r,trails:a}=this.layers;for(const o of this.scene.missiles){if(o.born>e)break;if(e>=o.end+Jr)continue;const l=this.ammoKind(o.ammo),c=Hd[l];e-o.born<go&&Ft(o.track,o.born,Gt)&&r.flash(Gt,e-o.born,c.flash),e<o.end?(Ft(o.track,e,Gt),Ft(o.track,Math.max(o.born,e-.05),Fa),s.add(l,Gt,Kd.subVectors(Gt,Fa)),Bp=o.track,vo=o.born,Pl(a,CS,e,c.trailSeconds,this.kindColors[l],n.trail.glowPx*c.width*t,c.gain,10)):Ft(o.track,o.end,Gt)&&r.impact(Gt,this.scene.ammo.get(o.ammo)?.aoe??0,e-o.end)}}drawShots(e,t,n,s){const{projectiles:r,effects:a,trails:o}=this.layers,l=this.scene.shots;for(let c=ns(l,e-AS,u=>u.t);c<l.length&&l[c].t<=e;c++){const u=l[c],h=this.ammoKind(u.ammo);if(h==="bullet"&&!s)continue;const d=e-u.t,p=this.flight(c);if(!p)continue;const f=Hd[h];d<go&&a.flash(p.from,d,f.flash),d<p.duration?((p.apex>0||p.drop)&&a.mark(p.to,Math.max(p.aoe,4),d/p.duration,this.kindColors[h]),Va(p,d/p.duration,Gt),Va(p,Math.max(0,d-.03)/p.duration,Fa),Va(p,Math.min(p.duration,d+.03)/p.duration,Xd),r.add(h,Gt,Kd.subVectors(Xd,Fa)),Bc=p,kc=u.t,Pl(o,LS,e,Math.min(f.trailSeconds,p.duration),this.kindColors[h],n.trail.glowPx*f.width*t,f.gain,h==="bullet"?2:8)):h!=="bullet"&&d<p.duration+Jr&&a.impact(p.to,Math.max(p.aoe,2),d-p.duration)}}status(e,t){const n=this.scene.byId.get(e);if(!n)return"";const{phase:s,carrier:r}=Bs(n,t);return s==="carried"?le("乘坐 {0}",this.scene.byId.get(r)?.name??le("载具")):s==="wreck"||n.death!==null&&t>=n.death?le("已被击毁（{0}）",hn(n.death)):s==="absent"?t<n.born?le("{0} 部署",hn(n.born)):le("已离场"):this.inside.has(e)?le("驻守建筑"):!n.air&&Ft(n.track,t,nn)&&(this.layers.terrain.cover?.forest(nn.x,nn.z)??0)>.3?le("在林地里"):le("在场")}get stats(){return this.counts}}const Gt=new D,nn=new D,Fa=new D,Xd=new D,Kd=new D;let Np=null,vo=0,Op=!1,Fp=null,Bp=new Float32Array,Bc=null,kc=0;function RS(i,e){return i<vo||!Ft(Np.track,i,e)?!1:(Op||(e.y=Fp.height(e.x,e.z)),!0)}function CS(i,e){return i>=vo&&Ft(Bp,i,e)}function LS(i,e){return i<kc?!1:(Va(Bc,(i-kc)/Bc.duration,e),!0)}const kp=6,Ai=24,Il=2,zp=new Map(Us.files.map((i,e)=>[i,e])),Gp=Us.base;let PS;function IS(i){const e=zp.get(i.thumbnail??"")??Gp[i.unit];if(e===void 0)return null;const{columns:t,width:n,height:s}=Us;return{columns:t,width:n,height:s,sx:e%t*n,sy:Math.floor(e/t)*s}}function Hp(){return PS??=(async()=>{const i=new Image;i.src=iS;try{return await i.decode(),i}catch{return null}})()}function US(i,e,t){let s=ns(i.deaths,e,a=>a[0]);for(;s<i.deaths.length&&i.deaths[s][0]===e;)s++;const r=[];for(let a=s-1;a>=0&&r.length<t;a--){const[o,l,c]=i.deaths[a];if(e-o>=kp)break;const u=i.byId.get(c);u&&r.push({at:o,killer:i.byId.get(l),victim:u})}return r.reverse()}function qd(i,e,t){if(i.measureText(e).width<=t)return e;let n=e.length;for(;n&&i.measureText(e.slice(0,n)+"…").width>t;)n--;return n?e.slice(0,n)+"…":""}class DS{sizePercent=50;opacityPercent=100;icons=null;async ready(){this.icons=await Hp()}layout(e,t,n,s){const r=Math.max(1,n-36),a=Math.min(396,r),o=Math.min(this.sizePercent/50,r/Math.min(232,a)),l=Math.min(r,a*o),c=(Ai+Il)*o;if(!c||!this.opacityPercent)return{rows:[],width:l,height:0,scale:o};const u=Math.max(1,Math.min(8,Math.floor(s*.46/c))),h=US(e,t,u);return{rows:h,width:l,height:h.length*c,scale:o}}render(e,t,n,s,r,a,o,l){const{rows:c,scale:u}=t,h=o.font;if(!c.length)return;const d=Math.max(1,Math.round(t.width*s)),p=Math.max(1,Math.round(t.height*s));e.width!==d&&(e.width=d),e.height!==p&&(e.height=p);const f=e.getContext("2d");f.resetTransform(),f.clearRect(0,0,d,p);const _=t.width/u;let m=c.length*(Ai+Il);f.setTransform(d/_,0,0,p/m,0,0);const g=_>=350?34:0,b=14,y=(_-g-b)/2,x=g+y+b,S=_>=290?36:28,T=S*Us.height/Us.width,v=(M,N,L)=>{const C=L+Ai/2,U=zp.get(M.thumbnail??"")??Gp[M.unit];if(f.fillStyle=o.fg,this.icons&&U!==void 0){const{columns:k,width:H,height:te}=Us;f.drawImage(this.icons,U%k*H,Math.floor(U/k)*te,H,te,N+4,C-T/2,S,T)}else f.font="13px "+h,f.fillText("◇",N+7,C);const P=(M.cost??"—")+" Pts";f.font="600 10px "+h;const A=N+y-7-f.measureText(P).width;f.fillStyle=o.fg,f.fillText(P,A,C);const F=N+S+8;f.font="600 11px "+h,f.fillStyle=r.get(M.player)?.color??a.players.neutral,f.fillText(qd(f,M.name,A-F-5),F,C)};f.save(),f.textBaseline="middle",f.textAlign="left",f.shadowBlur=0;for(let M=c.length-1;M>=0;M--){const{at:N,killer:L,victim:C}=c[M],U=n-N,P=1-(1-Math.min(1,U/.32))**3,A=Math.min(1,(kp-U)/.5),F=!!L&&M>0&&c[M-1].killer?.id===L.id,k=m-Ai;f.save(),f.globalAlpha*=P*A,f.translate(l?0:(1-P+(1-A)**2)*28,0);const H=F?x:0;if(f.save(),f.globalAlpha*=.55,f.fillStyle=o.ground,f.fillRect(H,k,_-H,Ai),f.restore(),f.fillStyle=r.get(C.player)?.color??a.players.neutral,f.fillRect(_-2,k,2,Ai),!F){const te=k+Ai/2;g&&(f.font="10px "+h,f.fillStyle=o.soft,f.fillText(hn(N),5,te)),L?v(L,g,k):(f.fillStyle=o.soft,f.font="11px "+h,f.fillText(qd(f,le("击毁者未知"),y-10),g+5,te)),f.font="600 14px "+h,f.fillStyle=o.soft,f.fillText("›",x-10,te)}v(C,x,k),f.restore(),m-=(Ai+Il)*(l?1:P)}f.restore()}}function NS(i,e,t,n,s=!1){const r=s?-1:1,a=n-e,o=Math.abs(a),l=(t-i)*r;if(l<=12||o<1)return[{x:i,y:e},{x:t,y:n}];const c=Math.min(28,Math.max(10,(l-o)*.45));if(l>=o+20){const h=i+r*c;return[{x:i,y:e},{x:h,y:e},{x:h+r*o,y:n},{x:t,y:n}]}const u=i+r*Math.min(18,l*.35);return[{x:i,y:e},{x:u,y:e},{x:t,y:n}]}const $d={blue:2985215,red:15084648,dual:8148168},Zi={x:0,y:0,z:0};function OS(i,e){const t=R=>document.getElementById(R),n=t("left-dock"),s=t("dock-toggle"),r=t("fold-all"),a=t("bar-telemetry"),o=t("spec-sector"),l=t("spec-match"),c=t("spec-contacts"),u=t("lighting-mode"),h=t("tune-bloom-on"),d=t("tune-bloom-state"),p=t("branch-bloom"),f=t("tune-dof-on"),_=t("tune-dof-state"),m=t("branch-dof"),g=t("view-fullscreen"),b=t("sat-frame"),y=t("sat-img"),x=t("sat-canvas"),S=t("sat-camera"),T=t("sat-map-name"),v=t("sat-coords"),M=t("sat-span"),N=t("sat-targets"),L=t("sat-units"),C=t("op-name"),U=t("ac7-leaders"),P=t("ac7-callout"),A=t("right-intel"),F=t("sat-window"),k=t("intel-frame"),H=t("unit-recon-canvas"),te=t("unit-coords"),q=document.querySelector(".briefing-main"),X=x.getContext("2d"),O=U.getContext("2d"),Y=H.getContext("2d");let _e=1,z=null,oe=0,ge=0,Te=null,de=null;Hp().then(R=>{Te=R,i.selected!==null&&ce()});const we=()=>[...n.querySelectorAll(":scope > details.ac7-entry")];function rt(){const R=we().some(se=>!se.hidden&&se.open);r.hidden=!R}for(const R of we())R.addEventListener("toggle",()=>{rt(),i.stage.invalidate()});r.onclick=()=>{for(const R of we())R.hidden||(R.open=!1);rt(),i.stage.invalidate()},rt();function Be(R){n.dataset.collapsed=String(!R),s.setAttribute("aria-pressed",String(R)),document.body.classList.toggle("dock-collapsed",!R),i.stage.invalidate()}s.onclick=()=>Be(n.dataset.collapsed==="true");function ze(){const R=!!document.fullscreenElement;g.textContent=le(R?"退出全屏":"全屏显示"),g.setAttribute("aria-pressed",String(R))}g.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}},document.addEventListener("fullscreenchange",ze);function Oe(){const R=u.value in $d?u.value:"blue";document.body.dataset.lighting=R,i.setLampColor($d[R])}u.onchange=Oe;function G(R){h.checked=R.bloom.enabled,d.textContent=le(R.bloom.enabled?"开":"关"),p.dataset.disabled=String(!R.bloom.enabled),f.checked=R.dof.enabled,_.textContent=le(R.dof.enabled?"开":"关"),m.dataset.disabled=String(!R.dof.enabled)}function $(R,se,ie){const pe=t(R),ve=pe.nextElementSibling,J=ne=>{pe.value=String(ne),ve&&(ve.textContent=ne.toFixed(se))};return pe.addEventListener("input",()=>{const ne=pe.valueAsNumber;ve&&(ve.textContent=ne.toFixed(se)),ie(ne)}),J}const ae=$("tune-bloom-strength",2,R=>i.stage.setPostTuning({bloom:{strength:R}})),fe=$("tune-bloom-radius",2,R=>i.stage.setPostTuning({bloom:{radius:R}})),me=$("tune-bloom-threshold",2,R=>i.stage.setPostTuning({bloom:{threshold:R}})),qe=$("tune-dof-blur",1,R=>i.stage.setPostTuning({dof:{maxBlur:R}})),Fe=$("tune-dof-range",2,R=>i.stage.setPostTuning({dof:{focusRange:R}})),it=$("tune-dof-offset",2,R=>i.stage.setPostTuning({dof:{focusOffset:R}})),at=$("tune-lamp-intensity",2,R=>{_e=R,document.documentElement.style.setProperty("--lamp-intensity",String(R))});function ut(){const R=i.stage.getPostTuning();ae(R.bloom.strength),fe(R.bloom.radius),me(R.bloom.threshold),qe(R.dof.maxBlur),Fe(R.dof.focusRange),it(R.dof.focusOffset),at(_e),document.documentElement.style.setProperty("--lamp-intensity",String(_e)),G(R)}h.onchange=()=>{i.stage.setPostTuning({bloom:{enabled:h.checked}}),G(i.stage.getPostTuning())},f.onchange=()=>{i.stage.setPostTuning({dof:{enabled:f.checked}}),G(i.stage.getPostTuning())},t("tune-reset").onclick=()=>{i.stage.setPostTuning({bloom:{...qn.bloom},dof:{...qn.dof}}),u.value="blue",Oe(),_e=1,ut()};function K(R){const se=i.surfaceSnapshot();if(!se)return;const ie=b.getBoundingClientRect();if(!ie.width||!ie.height)return;const pe=(R.clientX-ie.left)/ie.width*100,ve=(R.clientY-ie.top)/ie.height*100,{x:J,z:ne}=VM(pe,ve,se.bounds);i.panTo(J,ne)}let At=!1;b.addEventListener("pointerdown",R=>{if(R.button===0){At=!0;try{b.setPointerCapture(R.pointerId)}catch{}K(R)}}),b.addEventListener("pointermove",R=>{At&&K(R)});const tt=()=>{At=!1};b.addEventListener("pointerup",tt),b.addEventListener("pointercancel",tt);function vt(){const R=Math.min(window.devicePixelRatio||1,2),se=Math.max(1,q.clientWidth),ie=Math.max(1,q.clientHeight);(se!==oe||ie!==ge)&&(oe=se,ge=ie,U.width=Math.round(se*R),U.height=Math.round(ie*R),O?.setTransform(R,0,0,R,0,0));const pe=Math.max(1,b.clientWidth),ve=Math.max(1,b.clientHeight),J=Math.round(pe*R),ne=Math.round(ve*R);if((x.width!==J||x.height!==ne)&&(x.width=J,x.height=ne,X?.setTransform(R,0,0,R,0,0)),!A.hidden){const ye=Math.max(1,k.clientWidth),B=Math.max(1,k.clientHeight),ee=Math.round(ye*R),Q=Math.round(B*R);(H.width!==ee||H.height!==Q)&&(H.width=ee,H.height=Q,Y?.setTransform(R,0,0,R,0,0))}}function V(){const R=i.scene,se=i.surfaceSnapshot(),ie=Math.max(1,b.clientWidth),pe=Math.max(1,b.clientHeight);if(X?.clearRect(0,0,ie,pe),!R||!se){y.hidden=!0,S.hidden=!0,T.textContent="STANDBY",v.textContent="X: — Z: —",M.textContent="SPAN: —",N.textContent="TGT ×0",L.textContent="UNIT ×0",C.textContent="STANDBY // AWAITING REPLAY",a.textContent="SYS // STANDBY",o.textContent="STANDBY",l.textContent="—",c.textContent="0 / 0";return}const ve=(R.mapName||R.map||"UNKNOWN").toUpperCase();T.textContent=ve,C.textContent=`OPERATION ${ve}`,a.textContent=`ONLINE // ${ve} #${R.match}`,o.textContent=ve,l.textContent=`#${R.match}`,se.minimap!==z&&(z=se.minimap,se.minimap?(y.src=se.minimap,y.hidden=!1):y.hidden=!0);const{bounds:J}=se,ne=i.stage.focus,ye=wl(ne.x,ne.z,J);S.hidden=!1,S.style.left=`${ye.u.toFixed(2)}%`,S.style.top=`${ye.v.toFixed(2)}%`;const B=Math.max(1,J.xmax-J.xmin),ee=Math.max(1,J.zmax-J.zmin),Q=i.stage.width/Math.max(1,i.stage.height),Se=Math.min(100,Math.max(8,i.stage.span/ee*100)),Me=Math.min(100,Math.max(8,i.stage.span*Q/B*100));S.style.width=`${Me.toFixed(1)}%`,S.style.height=`${Se.toFixed(1)}%`,v.textContent=`X:${Math.round(ne.x)} Z:${Math.round(ne.z)}`,M.textContent=`SPAN ${Math.round(i.stage.span)}M`;let ue=0;if(X){const De=i.time;for(const Pe of R.zones){if(!Pe.outline.length)continue;const $e=Pe.outline.reduce((os,zi)=>os+zi[0],0)/Pe.outline.length,Ae=Pe.outline.reduce((os,zi)=>os+zi[1],0)/Pe.outline.length,pt=wl($e,Ae,J),Et=pt.u/100*ie,Jt=pt.v/100*pe;X.strokeStyle="rgba(180, 232, 255, 0.78)",X.lineWidth=1,X.beginPath(),X.moveTo(Et,Jt-3.5),X.lineTo(Et+3.5,Jt),X.lineTo(Et,Jt+3.5),X.lineTo(Et-3.5,Jt),X.closePath(),X.stroke()}const Ze=i.selected;let xe=null;for(const Pe of R.units){const{phase:$e}=Bs(Pe,De);if($e!=="alive"||!Ft(Pe.track,De,Zi))continue;ue++;const Ae=wl(Zi.x,Zi.z,J),pt=Ae.u/100*ie,Et=Ae.v/100*pe,Jt=i.styleOf(Pe.player)?.color??"#8ce2ff";X.fillStyle=Jt,X.fillRect(pt-1.3,Et-1.3,2.6,2.6),Pe.id===Ze&&(xe={px:pt,py:Et,color:Jt})}xe&&(X.strokeStyle="#ffffff",X.lineWidth=1.4,X.beginPath(),X.arc(xe.px,xe.py,5.5,0,Math.PI*2),X.stroke())}N.textContent=`TGT ×${R.zones.length}`,L.textContent=`UNIT ×${ue}`,c.textContent=`${ue} / ${R.units.length}`}function ce(){if(!Y||A.hidden)return;const R=Math.max(1,k.clientWidth),se=Math.max(1,k.clientHeight);Y.clearRect(0,0,R,se);const ie=Y.createRadialGradient(R*.5,se*.52,8,R*.5,se*.52,R*.72);ie.addColorStop(0,"rgba(22, 62, 96, 0.42)"),ie.addColorStop(.65,"rgba(6, 18, 34, 0.88)"),ie.addColorStop(1,"#020812"),Y.fillStyle=ie,Y.fillRect(0,0,R,se),Y.strokeStyle="rgba(136, 206, 245, 0.11)",Y.lineWidth=1;for(let ue=24;ue<R;ue+=24)Y.beginPath(),Y.moveTo(ue+.5,0),Y.lineTo(ue+.5,se),Y.stroke();for(let ue=20;ue<se;ue+=20)Y.beginPath(),Y.moveTo(0,ue+.5),Y.lineTo(R,ue+.5),Y.stroke();Y.fillStyle="rgba(170, 226, 255, 0.035)";for(let ue=0;ue<se;ue+=3)Y.fillRect(0,ue,R,1);const pe=i.selected,ve=i.unitCard(pe),J=pe===null?void 0:i.scene?.byId.get(pe),ne=ve?.owner?.role==="enemy",ye=ne?"#ff7ab6":"#96e6ff",B=ne?"rgba(255, 118, 178, 0.42)":"rgba(150, 230, 255, 0.42)";Y.strokeStyle="rgba(196, 236, 255, 0.22)",Y.beginPath(),Y.moveTo(0,se*.5),Y.lineTo(R,se*.5),Y.moveTo(R*.5,0),Y.lineTo(R*.5,se),Y.stroke(),Y.strokeStyle=B,Y.beginPath(),Y.arc(R*.5,se*.5,Math.min(R,se)*.34,0,Math.PI*2),Y.stroke();const ee=J?IS(J):null;if(Te&&ee){const ue=Math.min(R*.72,178),De=ue*(ee.height/ee.width),Ze=(R-ue)*.5,xe=(se-De)*.5;de??=document.createElement("canvas"),(de.width!==ee.width||de.height!==ee.height)&&(de.width=ee.width,de.height=ee.height);const Pe=de.getContext("2d");Pe&&(Pe.clearRect(0,0,ee.width,ee.height),Pe.globalCompositeOperation="source-over",Pe.drawImage(Te,ee.sx,ee.sy,ee.width,ee.height,0,0,ee.width,ee.height),Pe.globalCompositeOperation="source-atop",Pe.fillStyle=ne?"rgba(255, 198, 224, 0.94)":"rgba(214, 244, 255, 0.94)",Pe.fillRect(0,0,ee.width,ee.height),Pe.globalCompositeOperation="source-over",Y.save(),Y.shadowColor=ne?"rgba(255, 76, 148, 0.72)":"rgba(96, 212, 255, 0.72)",Y.shadowBlur=14,Y.drawImage(de,Ze,xe,ue,De),Y.restore())}else{const ue=Math.min(R,se)*.22;Y.save(),Y.strokeStyle=ye,Y.lineWidth=1.6,Y.shadowColor=ye,Y.shadowBlur=10,Y.beginPath(),Y.moveTo(R*.5,se*.5-ue),Y.lineTo(R*.5+ue*1.15,se*.5),Y.lineTo(R*.5,se*.5+ue),Y.lineTo(R*.5-ue*1.15,se*.5),Y.closePath(),Y.stroke(),Y.restore()}const Q=8,Se=10;Y.strokeStyle=ye,Y.lineWidth=1.2;const Me=[[Q,Q,1,1],[R-Q,Q,-1,1],[Q,se-Q,1,-1],[R-Q,se-Q,-1,-1]];for(const[ue,De,Ze,xe]of Me)Y.beginPath(),Y.moveTo(ue+Ze*Se,De),Y.lineTo(ue,De),Y.lineTo(ue,De+xe*Se),Y.stroke();if(J&&Ft(J.track,i.time,Zi)){const ue=Math.max(0,Math.round(Zi.y));te.textContent=`X:${Math.round(Zi.x)} Z:${Math.round(Zi.z)} ALT:${ue}M`}else if(pe!==null&&i.scene){const ue=i.scene.supplies.find(De=>De.id===pe);ue?te.textContent=`X:${Math.round(ue.x)} Z:${Math.round(ue.z)}`:te.textContent="X:— Z:—"}}function he(){if(!O)return;const R=Math.max(1,q.clientWidth),se=Math.max(1,q.clientHeight);O.clearRect(0,0,R,se),P.hidden=!0;const ie=i.root.classList.contains("rv-ui-hidden")||i.root.classList.contains("rv-trail-mode");if(document.body.classList.toggle("hud-hidden",ie),ie)return;const pe=i.selected;if(pe===null||A.hidden)return;const ve=i.unitScreenAnchor(pe);if(!ve)return;const J=i.unitCard(pe),ne=J?null:i.selectedSupplyText;if(!J&&!ne)return;const ye=i.stage.renderer.domElement.getBoundingClientRect(),B=q.getBoundingClientRect(),ee=ye.left-B.left+ve.x,Q=ye.top-B.top+ve.y;if(!(ee>16&&ee<R-16&&Q>56&&Q<se-64))return;const Me=J?.owner?.role==="enemy",ue=J?J.owner?.color??"#8ce2ff":"#dff4ff";if(A.offsetWidth>0){const De=A.getBoundingClientRect(),Ze=k.getBoundingClientRect(),xe=De.left-B.left-2,Pe=(Ze.height>0?(Ze.top+Ze.bottom)/2:(De.top+De.bottom)/2)-B.top;if(xe-ee>20){const $e=NS(xe,Pe,ee,Q,!0);O.beginPath(),O.moveTo($e[0].x,$e[0].y);for(let Ae=1;Ae<$e.length;Ae++)O.lineTo($e[Ae].x,$e[Ae].y);O.strokeStyle=Me?"rgba(255, 118, 178, 0.76)":"rgba(154, 232, 255, 0.76)",O.lineWidth=1,O.stroke(),O.fillStyle=ue,O.beginPath(),O.arc(xe,Pe,2.2,0,Math.PI*2),O.arc(ee,Q,2.5,0,Math.PI*2),O.fill()}}P.className=`projection ${J?Me?"pink":"blue":"white"}`,P.textContent=J?`${J.name}  #${J.id}`:ne,P.style.transform=`translate(${Math.round(ee)}px, ${Math.round(Q)}px)`,P.hidden=!1}function Le(){if(A.hidden)return;const R=window.getComputedStyle(F);if(R.display!=="none"&&R.visibility!=="hidden"){const se=q.getBoundingClientRect(),ie=F.getBoundingClientRect();if(ie.height>0){const pe=se.top+72,ve=Math.max(220,Math.floor(ie.top-pe-16));A.style.setProperty("--intel-max-h",`${ve}px`);return}}A.style.removeProperty("--intel-max-h")}function I(){Le(),vt(),V(),ce(),he(),e?.()}const w=new ResizeObserver(I);return w.observe(q),w.observe(b),w.observe(F),w.observe(k),w.observe(A),i.onFrameRender=I,Oe(),ut(),ze(),I(),{refresh:I,syncLabels(){G(i.stage.getPostTuning()),ze()},dispose(){w.disconnect(),document.removeEventListener("fullscreenchange",ze)}}}function FS(i){return i.arrayBuffer().then(e=>new Promise((t,n)=>{const s=new Worker(new URL(""+new URL("worker-C34wPExs.js",import.meta.url).href,import.meta.url),{type:"module"});s.onmessage=r=>{s.terminate(),r.data.scene?t({scene:r.data.scene,ms:r.data.ms??0}):r.data.issue?n(new $n(r.data.issue.source,r.data.issue.args)):n(r.data.error?new Error(r.data.error):new $n("无法读取回放"))},s.onerror=r=>{s.terminate(),n(r.message?new Error(r.message):new $n("解析回放的后台线程出错"))},s.postMessage(e,[e])}))}function zc(i){const e={alpha:[i.players.self,...i.players.allies],bravo:i.players.enemies};return{teams:{alpha:e.alpha[0],bravo:e.bravo[0]},stylesFor(t){const n=new Map;for(const s of["alpha","bravo"]){const r=t.filter(l=>l.team===s).sort((l,c)=>l.id-c.id),a=e[s],o=Math.ceil(r.length/a.length);r.forEach(({id:l},c)=>{const u=c%a.length;let h=a[u];if(c>=a.length){const d=a[(u+1)%a.length],p=Math.floor(c/a.length)/o;h="#"+new Ce(h).lerp(new Ce(d),p).getHexString()}n.set(l,{color:h,label:s==="alpha"?"Alpha":"Bravo",role:s==="alpha"?"ally":"enemy"})})}return n}}}const Yd=["neutral","alpha","bravo"],Ul={neutral:"中立",alpha:"Alpha",bravo:"Bravo"};function BS(i,e,t,n){const s=i.root.querySelector(".rv-legend"),r=document.createElement("button");r.type="button",r.className="legend-trigger",Rs(r,"title",()=>le("编辑回放配色")),Rs(r,"aria-label",()=>le("编辑回放配色")),Rs(s,"data-edit",()=>le("编辑")),r.setAttribute("aria-haspopup","dialog"),n?(n.replaceChildren(r),r.append(s)):(s.replaceWith(r),r.append(s));const a=document.createElement("section");a.className="legend-editor",a.id="legend-editor",a.popover="auto",a.setAttribute("role","dialog"),a.setAttribute("aria-labelledby","legend-heading"),r.popoverTargetElement=a;const o=document.createElement("header"),l=document.createElement("strong");l.id="legend-heading",Pt(l,()=>le("回放配色"));const c=document.createElement("button");c.type="button",c.textContent="×",Rs(c,"aria-label",()=>le("关闭配色")),c.onclick=()=>{a.hidePopover(),r.focus()},o.append(l,c);const u=document.createElement("div"),h=document.createElement("button");h.type="button",Pt(h,()=>le("恢复默认配色")),a.append(o,u,h),i.root.append(a);let d=e,p="",f=new Map;function _(){try{f.size?localStorage.setItem(p,JSON.stringify(Object.fromEntries(f))):localStorage.removeItem(p)}catch{}}function m(){const x={...d,projectile:{...d.projectile},objective:{...d.objective}},S=zc(d),T={...S.teams};for(const v of _o)x.projectile[v]=f.get("shot."+v)??d.projectile[v];for(const v of Yd){const M=v==="neutral"?d.objective.neutral:S.teams[v];x.objective[v]=f.get("zone."+v)??M,v!=="neutral"&&(T[v]=x.objective[v])}i.setTheme(x,{teams:T,stylesFor(v){const M=S.stylesFor(v);for(const[N,L]of M)L.color=f.get("player."+N)??L.color;return M}}),h.disabled=!f.size,t()}function g(x,S){const T=document.createElement("fieldset"),v=document.createElement("legend");v.textContent=x,T.append(v);for(const{id:M,label:N,color:L}of S){const C=document.createElement("label"),U=document.createElement("input");U.type="color",U.value=f.get(M)??L,U.setAttribute("aria-label",x+" · "+N),U.onchange=()=>{U.value===L.toLowerCase()?f.delete(M):f.set(M,U.value),_(),m()},C.title=N;const P=document.createElement("span");P.textContent=N,C.append(U,P),T.append(C)}u.append(T)}function b(){u.replaceChildren();const x=i.scene?.players??[],S=zc(d),T=S.stylesFor(x);for(const v of["alpha","bravo"])g(Ul[v],[...T].filter(([,M])=>M.label===Ul[v]).map(([M,N])=>({id:"player."+M,label:i.playerName(M),color:N.color})));g(le("射弹"),_o.map(v=>({id:"shot."+v,label:Vn(jr(v).spec.label),color:d.projectile[v]}))),g(le("目标区"),Yd.map(v=>({id:"zone."+v,label:Vn(Ul[v]),color:v==="neutral"?d.objective.neutral:S.teams[v]}))),h.disabled=!f.size}function y(){if(!a.matches(":popover-open"))return;const x=r.getBoundingClientRect(),S=r.closest("#left-dock")?.getBoundingClientRect().right??x.right,T=Math.max(x.right,S),v=a.offsetWidth,M=a.offsetHeight,N=T+v+20<=innerWidth,L=N?T+12:Math.max(8,Math.min(innerWidth-v-8,x.left)),C=N?Math.max(66,Math.min(innerHeight-M-74,x.top-16)):Math.max(8,Math.min(innerHeight-M-8,x.top-M-6));a.style.left=`${L}px`,a.style.top=`${C}px`}return a.addEventListener("beforetoggle",x=>{x.newState==="open"&&(b(),requestAnimationFrame(y))}),window.addEventListener("resize",y),window.addEventListener("scroll",y,!0),Ni(()=>{a.matches(":popover-open")&&(b(),y())}),h.onclick=()=>{f.clear(),_(),m(),b()},function(S){d=S,p=`ba-briefing.colors.${S.id}.${i.scene?.match??0}`,f=new Map;try{const T=JSON.parse(localStorage.getItem(p)??"{}");for(const[v,M]of Object.entries(T))typeof M=="string"&&/^#[a-f0-9]{6}$/i.test(M)&&f.set(v,M)}catch{}m(),a.matches(":popover-open")&&(b(),y())}}const Ji={forest:2,built:3,water:4,road:6,runway:8};function kS(i,e,t,n,s=!1){const[r,a,o,l]=n,c=new Uint16Array(256);c[Ji.forest]=61440,c[Ji.road]=s?0:3840,c[Ji.runway]=c[Ji.road],c[Ji.water]=240,c[Ji.built]=15;const u=new Uint16Array(i.length);for(let d=0;d<i.length;d++)u[d]=c[i[d]];const h=new ea(u,e,t,xn,wo);return h.magFilter=Yt,h.minFilter=In,h.generateMipmaps=!0,h.needsUpdate=!0,{classAt(d,p){const f=Math.floor(d*r+a),_=Math.floor(p*o+l);return f<0||_<0||f>=e||_>=t?0:i[_*e+f]},forest(d,p){const f=Math.floor(d*r+a),_=Math.floor(p*o+l);let m=0;for(let g=Math.max(0,_-1);g<=Math.min(t-1,_+1);g++)for(let b=Math.max(0,f-1);b<=Math.min(e-1,f+1);b++)i[g*e+b]===Ji.forest&&m++;return m/9},texture:h,uv:[r/e,a/e,o/t,l/t],dispose(){h.dispose()}}}async function zS(i,e=!1){const[t,n]=await Promise.all([fetch(i+"terrain-classes.json").then(h=>{if(!h.ok)throw new Error(`terrain-classes.json ${h.status}`);return h.json()}),fetch(i+"terrain-classes.png").then(h=>{if(!h.ok)throw new Error(`terrain-classes.png ${h.status}`);return h.blob()})]),s=await createImageBitmap(n,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),{width:r,height:a}=s,l=new OffscreenCanvas(r,a).getContext("2d",{willReadFrequently:!0});l.drawImage(s,0,0),s.close();const c=l.getImageData(0,0,r,a).data,u=new Uint8Array(r*a);for(let h=0;h<u.length;h++)u[h]=c[h*4];return kS(u,r,a,t.sceneToPixel,e)}function GS(i){const e=new Map,t=new Map,n=i.clone();return Vp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vp(i.children[n],e.children[n],t)}class Wp extends Qs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new KS(t)}),this.register(function(t){return new qS(t)}),this.register(function(t){return new $S(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new ZS(t)}),this.register(function(t){return new JS(t)}),this.register(function(t){return new jS(t)}),this.register(function(t){return new QS(t)}),this.register(function(t){return new XS(t)}),this.register(function(t){return new e1(t)}),this.register(function(t){return new YS(t)}),this.register(function(t){return new n1(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new VS(t)}),this.register(function(t){return new Zd(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zd(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new a1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Ur.extractUrlBase(e);a=Ur.resolveURL(c,this.path)}else a=Ur.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new pp(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xp){try{a[lt.KHR_BINARY_GLTF]=new o1(e)}catch(h){s&&s(h);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new b1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case lt.KHR_MATERIALS_UNLIT:a[h]=new WS;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[h]=new l1(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[h]=new c1;break;case lt.KHR_MESH_QUANTIZATION:a[h]=new u1;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function HS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class VS{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new L_(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new R_(u),c.distance=h;break;case"spot":c=new A_(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class WS{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Di}extendParams(e,t,n){const s=[];e.color=new Ce(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],yn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ht))}return Promise.all(s)}}class XS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class KS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(r,r)}return Promise.all(s)}}class qS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class $S{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class YS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class ZS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],yn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ht)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class JS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class jS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],yn),Promise.all(s)}}class QS{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class e1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],yn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ht)),Promise.all(s)}}class t1{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class n1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?Fn:null}extendMaterialParams(e,t){const n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class i1{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class s1{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class r1{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Zd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class a1{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const f of h){const _=new Ye,m=new D,g=new An,b=new D(1,1,1),y=new Zn(f.geometry,f.material,d);for(let S=0;S<d;S++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,S),l.SCALE&&b.fromBufferAttribute(l.SCALE,S),y.setMatrixAt(S,_.compose(m,g,b));let x=null;for(const S in l)if(S==="_COLOR_0"){const T=l[S];y.instanceColor=new _n(T.array,T.itemSize,T.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(x===null){const v=y.geometry;x=new gt,x.name=v.name;for(const M in v.attributes)x.setAttribute(M,v.attributes[M]);for(const M in v.morphAttributes)x.morphAttributes[M]=v.morphAttributes[M];v.index!==null&&x.setIndex(v.index),x.morphTargetsRelative=v.morphTargetsRelative;for(const M of v.groups)x.addGroup(M.start,M.count,M.materialIndex);v.boundingBox!==null&&(x.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(x.boundingSphere=v.boundingSphere.clone()),x.drawRange.start=v.drawRange.start,x.drawRange.count=v.drawRange.count,x.userData=Object.assign({},v.userData),y.geometry=x}const T=l[S];x.setAttribute(S,new _n(T.array,T.itemSize,T.normalized))}Nt.prototype.copy.call(y,f),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Xp="glTF",mr=12,Jd={JSON:1313821514,BIN:5130562};class o1{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-mr,r=new DataView(e,mr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Jd.JSON){const c=new Uint8Array(e,mr+a,o);this.content=n.decode(c)}else if(l===Jd.BIN){const c=mr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class l1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=Gc[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=Gc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],p=Ds[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const f in p.attributes){const _=p.attributes[f],m=l[f];m!==void 0&&(_.normalized=m)}h(p)},o,c,yn,d)})})}}class c1{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class u1{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class Kp extends Zs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,f=e*c,_=f-c,m=-2*p+3*d,g=p-d,b=1-m,y=g-d+h;for(let x=0;x!==o;x++){const S=a[_+x+o],T=a[_+x+l]*u,v=a[f+x+o],M=a[f+x]*u;r[x]=b*S+y*T+m*v+g*M}return r}}const h1=new An;class d1 extends Kp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return h1.fromArray(r).normalize().toArray(r),r}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jd={9728:Vt,9729:Yt,9984:Lf,9985:Xa,9986:yr,9987:In},Qd={33071:Kn,33648:io,10497:Gs},Dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ei={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},f1={CUBICSPLINE:void 0,LINEAR:Gr,STEP:zr},Nl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function p1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Mu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fi})),i.DefaultMaterial}function ji(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function m1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function g1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _1(i){let e;const t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ol(t.attributes):e=i.indices+":"+Ol(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ol(i.targets[n]);return e}function Ol(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function v1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const x1=new Ye;class b1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new HS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new mp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new P_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ji(r,o,s),Hn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Ur.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Dl[s.type],o=Ds[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Lt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Dl[s.type],c=Ds[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,f=s.normalized===!0;let _,m;if(p&&p!==h){const g=Math.floor(d/p),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let y=t.cache.get(b);y||(_=new c(o,g*p,s.count*p/u),y=new Yf(_,p/u),t.cache.add(b,y)),m=new _u(y,l,d%p/u,f)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),m=new Lt(_,l,f);if(s.sparse!==void 0){const g=Dl.SCALAR,b=Ds[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,S=new b(a[1],y,s.sparse.count*g),T=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,M=S.length;v<M;v++){const N=S[v];if(m.setX(N,T[v*l]),l>=2&&m.setY(N,T[v*l+1]),l>=3&&m.setZ(N,T[v*l+2]),l>=4&&m.setW(N,T[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=jd[d.magFilter]||Yt,u.minFilter=jd[d.minFilter]||In,u.wrapS=Qd[d.wrapS]||Gs,u.wrapT=Qd[d.wrapT]||Gs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(p,f){t.parse(d,p,f)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const p=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,f){let _=p;t.isImageBitmapLoader===!0&&(_=function(m){const g=new Wt(m);g.needsUpdate=!0,p(g)}),t.load(Ur.resolveURL(d,r.path),_,void 0,f)})})}const h=u.then(function(d){return c===!0&&o.revokeObjectURL(l),Hn(d,a),d.userData.mimeType=a.mimeType||v1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new uo,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Qn,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Mu}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[lt.KHR_MATERIALS_UNLIT]){const h=s[lt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],yn),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ht)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=dn);const u=r.alphaMode||Nl.OPAQUE;if(u===Nl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Nl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Di&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Di&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Di){const h=r.emissiveFactor;o.emissive=new Ce().setRGB(h[0],h[1],h[2],yn)}return r.emissiveTexture!==void 0&&a!==Di&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ht)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Hn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ji(s,h,r),h})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return ef(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=_1(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ef(new gt,c,t),c.mode===wn.TRIANGLE_STRIP?d=d.then(p=>Ld(p,Ff)):c.mode===wn.TRIANGLE_FAN&&(d=d.then(p=>Ld(p,Rc))),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?p1(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,f=u.length;p<f;p++){const _=u[p],m=a[p];let g;const b=c[p];if(m.mode===wn.TRIANGLES||m.mode===wn.TRIANGLE_STRIP||m.mode===wn.TRIANGLE_FAN||m.mode===void 0){const y=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&x?new b0(_,b):new wt(_,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===wn.LINES)g=new Ao(_,b);else if(m.mode===wn.LINE_STRIP)g=new ei(_,b);else if(m.mode===wn.LINE_LOOP)g=new Jf(_,b);else if(m.mode===wn.POINTS)g=new Lr(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&g1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Hn(g,r),m.extensions&&ji(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,f=h.length;p<f;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&ji(s,h[0],r),h[0];const d=new bn;r.extensions&&ji(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,f=h.length;p<f;p++)d.add(h[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Jg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new er(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new Ye;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new vu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],f=s.samplers[p.sampler],_=p.target,m=_.node,g=s.parameters!==void 0?s.parameters[f.input]:f.input,b=s.parameters!==void 0?s.parameters[f.output]:f.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",b)),c.push(f),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],f=h[2],_=h[3],m=h[4],g=[];for(let y=0,x=d.length;y<x;y++){const S=d[y],T=p[y],v=f[y],M=_[y],N=m[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const L=n._createAnimationTracks(S,T,v,M,N);if(L)for(let C=0;C<L.length;C++)g.push(L[C])}const b=new v_(r,void 0,g);return Hn(b,s),b})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,x1)});for(let p=0,f=h.length;p<f;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,f=h[0];u.pivot=new D().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],f.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Zf:c.length>1?u=new bn:c.length===1?u=c[0]:u=new Nt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Hn(u,r),r.extensions&&ji(n,u,r),r.matrix!==void 0){const h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new bn;n.name&&(r.name=s.createUniqueName(n.name)),Hn(r,n),n.extensions&&ji(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(GS(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof Yn||d instanceof Wt)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Ei[r.path]===Ei.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Ei[r.path]){case Ei.weights:u=Yr;break;case Ei.rotation:u=Zr;break;case Ei.translation:case Ei.scale:u=ho;break;default:n.itemSize===1?u=Yr:u=ho;break}const h=s.interpolation!==void 0?f1[s.interpolation]:Gr,d=this._getArrayFromAccessor(n);for(let p=0,f=l.length;p<f;p++){const _=new u(l[p]+"."+Ei[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Hc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Zr?d1:Kp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function y1(i,e,t){const n=e.attributes,s=new On;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),o.normalized){const u=Hc(Ds[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,l=new D;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){const _=Hc(Ds[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ti;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function ef(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Gc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),Hn(i,e),y1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?m1(i,e.targets,t):i})}function qp(i,e,t,n,s,r){return s+r<=1?i+s*(e-i)+r*(t-i):n+(1-s)*(t-n)+(1-r)*(e-n)}function tf(i,e,t,n,s,r){const[a,o,l,c]=s.map(h=>h*e);let u=n*e;for(let h=0;h<=r;h++)for(let d=0;d<=r;d++)for(let p=0;p<e;p++)t[u++]=qp(i[a+p],i[o+p],i[l+p],i[c+p],d/r,h/r)}function $p(i,e,t,n,s){const r=new Uint16Array(n),a=r[1],o=a+1,l=1+o*o;if(r.length<2||r[0]!==t||a!==8||(r.length-2)%l!==0)throw new $n("建筑地面修正与地图网格不匹配");const c=new Map;for(let S=2;S<r.length;S+=l){const T=r[S];if(T>=t*t||c.has(T))throw new $n("无效的建筑地面修正单元");c.set(T,r.subarray(S+1,S+l))}const u=i.getAttribute("position"),h=i.getAttribute("uv"),d=(e.xmax-e.xmin)/t,p=(e.zmax-e.zmin)/t,f=new Uint32Array((t+1)*(t+1)),_=u.count+c.size*o*o,m=new Float32Array(_*3),g=new Float32Array(_*2);m.set(u.array),g.set(h.array);for(let S=0;S<u.count;S++){const T=Math.round((u.getX(S)-e.xmin)/d),v=Math.round((u.getZ(S)-e.zmin)/p);f[v*(t+1)+T]=S}const b=[],y=i.getIndex();for(let S=0;S<y.count;S+=3){const T=y.getX(S),v=y.getX(S+1),M=y.getX(S+2),N=Math.floor(((u.getX(T)+u.getX(v)+u.getX(M))/3-e.xmin)/d),L=Math.floor(((u.getZ(T)+u.getZ(v)+u.getZ(M))/3-e.zmin)/p);c.has(L*t+N)||b.push(T,v,M)}let x=u.count;for(const[S,T]of c){const v=S%t,N=Math.floor(S/t)*(t+1)+v,L=[f[N],f[N+1],f[N+t+1],f[N+t+2]];tf(u.array,3,m,x,L,a),tf(h.array,2,g,x,L,a);for(let C=0;C<=a;C++)for(let U=0;U<=a;U++){const P=x+C*o+U;m[P*3+1]-=T[C*o+U]/10,!(C===a||U===a)&&b.push(P,P+o,P+1,P+1,P+o,P+o+1)}x+=o*o}return i.setAttribute("position",new Lt(m,3)),i.setAttribute("uv",new Lt(g,2)),i.deleteAttribute("normal"),i.setIndex(b),i.computeBoundingBox(),i.computeBoundingSphere(),(S,T)=>{const v=s(S,T),M=Math.max(0,Math.min(t,(S-e.xmin)/d)),N=Math.max(0,Math.min(t,(T-e.zmin)/p)),L=Math.min(t-1,Math.floor(M)),C=Math.min(t-1,Math.floor(N)),U=c.get(C*t+L);if(!U)return v;const P=(M-L)*a,A=(N-C)*a,F=Math.min(a-1,Math.floor(P)),k=Math.min(a-1,Math.floor(A)),H=k*o+F;return v-qp(U[H],U[H+1],U[H+o],U[H+o+1],P-F,A-k)/10}}async function M1(i,e,t){const n=new Uint8Array(i);if(n[0]===31&&n[1]===139){const f=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));i=await new Response(f).arrayBuffer()}const s=new DataView(i),r=s.getUint32(0,!0),a=s.getUint32(4,!0),o=r<=65536?2:4;if(!r||!a||a%3||i.byteLength!==8+4*r+a*o)throw new $n("道路几何数据不完整");const l=new Uint16Array(i,8,2*r),c=new Float32Array(r*3),u=new Float32Array(r*2);for(let f=0;f<r;f++){const _=l[f*2]/65535,m=l[f*2+1]/65535,g=e.xmin+_*(e.xmax-e.xmin),b=e.zmin+m*(e.zmax-e.zmin);c.set([g,t(g,b),b],f*3),u.set([_,1-m],f*2)}const h=8+4*r,d=o===2?new Uint16Array(i,h,a):new Uint32Array(i,h,a),p=new gt;return p.setAttribute("position",new Lt(c,3)),p.setAttribute("uv",new Lt(u,2)),p.setIndex(new Lt(d,1)),p}async function S1(i){const{scene:e}=await new Wp().parseAsync(i,"");e.updateMatrixWorld(!0);const t=[];return e.traverse(n=>{if(!(n instanceof wt))return;if(!(n instanceof Zn))throw new $n("建筑模型缺少实例数据：{0}",[n.name]);const s=[];for(let r=0;r<n.count;r++){const a=new Ye;n.getMatrixAt(r,a),s.push(a.premultiply(n.matrixWorld))}t.push({geometry:n.geometry,matrices:s,enterable:!n.name.startsWith("decor_")})}),t}function xo(i,e,t,n=!1){const s=(i.xmax-i.xmin)/e,r=(i.zmax-i.zmin)/e;return(a,o)=>{const l=Math.min(Math.max((a-i.xmin)/s,0),e-1e-4),c=Math.min(Math.max((o-i.zmin)/r,0),e-1e-4),u=Math.floor(l),h=Math.floor(c),d=l-u,p=c-h,f=(g,b)=>t[g+b*(e+1)];if(n){const g=f(u,h),b=f(u+1,h),y=f(u,h+1),x=f(u+1,h+1);return d+p<=1?g+d*(b-g)+p*(y-g):x+(1-d)*(y-x)+(1-p)*(b-x)}const _=f(u,h)+(f(u+1,h)-f(u,h))*d,m=f(u,h+1)+(f(u+1,h+1)-f(u,h+1))*d;return _+(m-_)*p}}function w1(i){const e=i.index?i.toNonIndexed():i.clone();for(const t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e.computeVertexNormals(),e}const Io=i=>(i.index?i.index.count:i.getAttribute("position").count)/3,As=64,Yp=new Float32Array(1),T1=new Int32Array(Yp.buffer);function Ba(i){return Yp[0]=i||0,T1[0]}function A1(i){const e=i.elements,t=Ba(e[12])^Ba(e[13])<<2^Ba(-e[14])>>2;let n=Math.atan2(-e[8],e[10])*180/Math.PI;return n<-1e-4*180/Math.PI&&(n+=360),Math.imul(t,31)+Ba(n)+22103|0}class Zp{constructor(e,t,n){this.root=e,this.materials=t,this.bounds=n}root;materials;bounds;footprints=[];refs=[];grid=new Map;batches=[];maskMaterial=yS();outlineMaterial=MS();lit=new Set;networkIds=new Map;signature="";triangles=0;add(e,t,n=!0){e.boundingBox||e.computeBoundingBox();const s=e.boundingBox,r=new On,a=t.filter(_=>(r.copy(s).applyMatrix4(_),r.max.x>=this.bounds.xmin&&r.min.x<=this.bounds.xmax&&r.max.z>=this.bounds.zmin&&r.min.z<=this.bounds.zmax));if(!a.length)return;const o=w1(e);o.boundingBox=s.clone();const l=new _n(new Float32Array(a.length*4),4).setUsage(zt),c=new _n(new Float32Array(a.length).fill(1/0),1);o.setAttribute("garrison",l),o.setAttribute("destroyedAt",c),o.clearGroups(),o.addGroup(0,o.getAttribute("position").count,0),o.addGroup(0,o.getAttribute("position").count,1);const u=new Zn(o,this.materials[0],a.length);u.renderOrder=-2;const h=this.batches.length,d=new D,p=new D,f=new D;a.forEach((_,m)=>{if(u.setMatrixAt(m,_),!n)return;const g=_.elements,b=Math.hypot(g[0],g[1],g[2]),y=Math.hypot(g[8],g[9],g[10]),x=(s.min.x+s.max.x)/2,S=(s.min.z+s.max.z)/2;d.set(x,0,S).applyMatrix4(_),p.set(x,s.min.y,S).applyMatrix4(_),f.set(x,s.max.y,S).applyMatrix4(_);const T=Math.hypot(g[0],g[2])||1,v=Math.hypot(g[8],g[10])||1,M=this.footprints.length;this.footprints.push({x:d.x,z:d.z,ux:g[0]/T,uz:g[2]/T,vx:g[8]/v,vz:g[10]/v,hx:(s.max.x-s.min.x)/2*b,hz:(s.max.z-s.min.z)/2*y,base:p.y,top:f.y}),this.refs.push({batch:h,index:m});const N=A1(_);this.networkIds.set(N,this.networkIds.has(N)?-1:M);const L=Math.hypot(this.footprints[M].hx,this.footprints[M].hz);for(let C=Math.floor((d.x-L)/As);C<=Math.floor((d.x+L)/As);C++)for(let U=Math.floor((d.z-L)/As);U<=Math.floor((d.z+L)/As);U++){const P=C*100003+U,A=this.grid.get(P);A?A.push(M):this.grid.set(P,[M])}}),u.computeBoundingSphere(),this.root.add(u),this.batches.push({geometry:o,mesh:u,garrison:l,destroyedAt:c,matrices:a,highlight:null}),this.triangles+=Io(o)*a.length}at(e,t,n){const s=this.grid.get(Math.floor(e/As)*100003+Math.floor(n/As));if(!s)return-1;for(const r of s){const a=this.footprints[r];if(t<a.base+1.5||t>a.top+3)continue;const o=e-a.x,l=n-a.z;if(Math.abs(o*a.ux+l*a.uz)<=a.hx+.5&&Math.abs(o*a.vx+l*a.vz)<=a.hz+.5)return r}return-1}setDestructions(e){for(const{destroyedAt:t,mesh:n}of this.batches)n.material=this.materials[0],t.array.fill(1/0),t.needsUpdate=!0;for(const[t,n]of e){let s;for(let l=-3;l<=3;l++){const c=this.networkIds.get(n+l|0);if(c!==void 0){if(c<0||s!==void 0){s=void 0;break}s=c}}if(s===void 0)continue;const{batch:r,index:a}=this.refs[s];this.batches[r].mesh.material=this.materials;const o=this.batches[r].destroyedAt;o.setX(a,Math.min(t,o.getX(a)))}}set(e){let t="";for(const[r,a]of e)t+=`${r}:${a.getHex()},`;if(t===this.signature)return;this.signature=t;const n=new Set;for(const r of this.lit){const a=this.refs[r],o=this.batches[a.batch];o.garrison.setXYZW(a.index,0,0,0,0),n.add(o)}this.lit.clear();const s=new Map;for(const[r,a]of e){const o=this.refs[r];if(!o)continue;const l=this.batches[o.batch];l.garrison.setXYZW(o.index,a.r,a.g,a.b,1),n.add(l),this.lit.add(r);const c=s.get(l)??[];c.push({index:o.index,color:a}),s.set(l,c)}for(const r of n)r.garrison.needsUpdate=!0;for(const r of this.batches){const a=s.get(r)??[];if(!a.length){r.highlight&&(r.highlight.mask.visible=r.highlight.outline.visible=!1);continue}if(!r.highlight||r.highlight.outline.instanceMatrix.count<a.length){r.highlight&&(this.root.remove(r.highlight.mask,r.highlight.outline),r.highlight.mask.dispose(),r.highlight.outline.dispose()),r.geometry.hasAttribute("edge")||r.geometry.setAttribute("edge",pS(r.geometry));const c=new Zn(r.geometry,this.outlineMaterial,Math.max(8,a.length*2)),u=new Zn(r.geometry,this.maskMaterial,0);u.instanceMatrix=c.instanceMatrix,u.renderOrder=-1.5,c.renderOrder=-1,u.frustumCulled=c.frustumCulled=!1,this.root.add(u,c),r.highlight={mask:u,outline:c}}const{mask:o,outline:l}=r.highlight;a.forEach(({index:c,color:u},h)=>{l.setMatrixAt(h,r.matrices[c]),l.setColorAt(h,u)}),o.count=l.count=a.length,o.visible=l.visible=!0,l.instanceMatrix.needsUpdate=!0,l.instanceColor.needsUpdate=!0}}frame(e,t){this.outlineMaterial.uniforms.uOutline.value=t*e}dispose(){for(const e of this.batches)e.mesh.dispose(),e.geometry.dispose(),e.highlight?.mask.dispose(),e.highlight?.outline.dispose();this.maskMaterial.dispose(),this.outlineMaterial.dispose()}}function Jp(i,e,t,n,s,r,a,o,l,c){let u=0,h=a,d=null;return{root:i,bounds:e,height:t,buildings:r.footprints.length,get triangles(){return o+u+r.triangles},setBuildingDestructions:p=>r.setDestructions(p),sampleBuildings:p=>{s.material.uniforms.uReplayTime.value=p},async addRoads(p){const f=await M1(p,e,l),_=n.roadMaterial(),m=new wt(f,_);m.name="Roads",m.renderOrder=1,i.add(m),u=Io(f),c.push(f,_)},buildingAt:(p,f,_)=>r.at(p,f,_),building:p=>r.footprints[p],setGarrisons:p=>r.set(p),frame:p=>r.frame(p,h.garrison.outlinePx),get cover(){return d},setCover(p){d?.dispose(),d=p,n.setCover(p?.texture??null,p?.uv)},setTheme(p){h=p,n.setTheme(p),s.setTheme(p)},setLampColor(p){n.setLampColor(p)},dispose(){for(const p of c)p.dispose();r.dispose(),d?.dispose(),n.material.dispose(),s.material.dispose(),s.destroyed.dispose()}}}function jp(i,e,t){const{bounds:n,segments:s}=t,r=n.xmax-n.xmin,a=n.zmax-n.zmin,o=new Dn(r,a,s,s).rotateX(-Math.PI/2).translate(n.xmin+r/2,0,n.zmin+a/2),l=o.getAttribute("position"),c=new Float32Array((s+1)*(s+1));for(let S=0;S<l.count;S++){const T=l.getX(S),v=l.getZ(S),M=t.heightAt(T,v);l.setY(S,M);const N=Math.round((T-n.xmin)/r*s),L=Math.round((v-n.zmin)/a*s);c[N+L*(s+1)]=M}const u=xo(n,s,c,!0),h=t.buildingGround?$p(o,n,s,t.buildingGround,u):xo(n,s,c),d=Dp(i,e,t.map,n),p=new bn;p.add(new wt(o,d.material));const f=Up(i,e),_=new Zp(p,[f.material,f.destroyed],n),m=new vi(1,1,1).translate(0,.5,0),g=new An,b=new D,y=new D,x=new D(0,1,0);t.buildings?.length&&_.add(m,t.buildings.map(S=>new Ye().compose(y.set(S.x,h(S.x,S.z)-.5,S.z),g.setFromAxisAngle(x,S.yaw),b.set(S.w,S.h,S.l))));for(const S of t.templates??[])_.add(S.geometry,S.matrices,S.enterable);return Jp(p,n,h,d,f,_,e,Io(o),t.buildingGround?h:u,[o,m,t.map])}async function E1(i,e,t,n){const s=await new Wp().parseAsync(t,"");s.scene.updateMatrixWorld(!0);const r=[],a=new Map;if(s.scene.traverse(M=>{if(!(M instanceof wt))return;if(M.geometry.getAttribute("uv")){r.push(M);return}const N=a.get(M.geometry)??{matrices:[],enterable:!M.name.startsWith("decor_")};N.matrices.push(M.matrixWorld.clone()),a.set(M.geometry,N)}),r.length!==1)throw new $n("地图 GLB 应有一块地形网格，实际 {0} 块",[r.length]);const o=r[0],l=o.geometry.clone().applyMatrix4(o.matrixWorld),c=o.material.map;if(!c)throw new $n("地图 GLB 的地形没有底图");const u=l.getAttribute("position");let h=1/0,d=-1/0,p=1/0,f=-1/0;for(let M=0;M<u.count;M++)h=Math.min(h,u.getX(M)),d=Math.max(d,u.getX(M)),p=Math.min(p,u.getZ(M)),f=Math.max(f,u.getZ(M));const _={xmin:h,xmax:d,zmin:p,zmax:f},m=Math.round(Math.sqrt(u.count))-1,g=new Float32Array((m+1)*(m+1));for(let M=0;M<u.count;M++){const N=Math.round((u.getX(M)-h)/(d-h)*m),L=Math.round((u.getZ(M)-p)/(f-p)*m);g[N+L*(m+1)]=u.getY(M)}const b=Dp(i,e,c,_),y=Up(i,e),x=new bn;x.add(new wt(l,b.material));const S=new Zp(x,[y.material,y.destroyed],_);for(const[M,{matrices:N,enterable:L}]of a)S.add(M,N,L);const T=xo(_,m,g,!0),v=n?$p(l,_,m,n,T):xo(_,m,g);return Jp(x,_,v,b,y,S,e,Io(l),n?v:T,[l,c])}function R1(i,e,t){const n=new Set(e.map(c=>c.zone)),s=i.layouts.matchmaking??[],r=Object.values(i.layouts).filter(c=>[...n].every(u=>c.includes(u))),a=t?r.filter(c=>c.length===t):[],o=c=>c.find(u=>u===s)??[...c].sort((u,h)=>u.length-h.length)[0],l=new Set(a.length?o(a):r.length?o(r):[...s,...n]);return i.objectives.filter(c=>l.has(c.uid)).map(c=>({uid:c.uid,name:c.name,outline:c.outline}))}const C1=128,Qp=(i,e)=>(i.endsWith("/")?i:`${i}/`)+e;async function Qi(i){const e=await fetch(i);if(!e.ok)throw new Error(`${i.split("/").slice(-2).join("/")} ${e.status}`);return e}async function L1(i){return(await Qi(Qp(i,"index.json"))).json()}function P1(i,e){if(!e)return;const t=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"");return i.find(n=>t(n.scene)===t(e))}function I1(i,e){const{cols:t,rows:n,step:s,origin:r,scale:a}=i.heights;return(o,l)=>{const c=Math.min(Math.max((o-r[0])/s,0),t-1.0001),u=Math.min(Math.max((l-r[1])/s,0),n-1.0001),h=Math.floor(c),d=Math.floor(u),p=c-h,f=u-d,_=(b,y)=>e[y*t+b]*a,m=_(h,d)+(_(h+1,d)-_(h,d))*p,g=_(h,d+1)+(_(h+1,d+1)-_(h,d+1))*p;return m+(g-m)*f}}async function U1(i,e,t,n){const s=Qp(i,`${e.slug}/`),r=await(await Qi(s+"map.json")).json();let a;const o=r.buildingGround?Qi(s+r.buildingGround).then(c=>c.arrayBuffer()):void 0;if(r.terrain){const[c,u]=await Promise.all([Qi(s+r.terrain).then(h=>h.arrayBuffer()),o]);a=await E1(t,n,c,u)}else{const[c,u,h,d]=await Promise.all([Qi(s+"terrain-heights.bin").then(f=>f.arrayBuffer()),new mp().loadAsync(s+"minimap.jpg"),r.buildings?Qi(s+r.buildings).then(f=>f.arrayBuffer()).then(S1):[],o]),p=new Int16Array(c);if(p.length!==r.heights.cols*r.heights.rows)throw new $n("高度网格大小与 map.json 不符");u.colorSpace=Ht,u.anisotropy=4,a=jp(t,n,{bounds:r.bounds,segments:C1,heightAt:I1(r,p),map:u,templates:h,buildingGround:d})}let l=!1;if(r.roads)try{await a.addRoads(await(await Qi(s+r.roads)).arrayBuffer()),l=!0}catch(c){console.warn("道路几何载入失败，使用地表分类道路。",c)}return a.setCover(await zS(s,l).catch(()=>null)),{entry:e,info:r,terrain:a}}const D1=i=>new bt({uniforms:{uColor:{value:i}},vertexShader:`
    attribute vec2 glow;
    varying vec2 vGlow;
    void main() { vGlow = glow; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
    uniform vec3 uColor;
    varying vec2 vGlow;
    void main() {
      gl_FragColor = vec4(uColor * vGlow.x, vGlow.y);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:dn,blending:gi}),N1=i=>new bt({uniforms:{uColor:{value:i},uStrength:{value:.2}},vertexShader:`
    varying vec2 vSurface;
    void main() {
      vSurface = position.xz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform vec3 uColor;
    uniform float uStrength;
    varying vec2 vSurface;
    void main() {
      float pattern = (vSurface.x + vSurface.y * 0.8) * 0.028;
      float edge = abs(fract(pattern) - 0.5);
      float stripe = 1.0 - smoothstep(0.11, 0.11 + max(fwidth(pattern), 0.02), edge);
      float alpha = (0.06 + stripe * 0.28) * uStrength;
      gl_FragColor = vec4(uColor * (1.15 + stripe * 0.35), alpha);
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,side:dn,blending:gi});function O1(i,e,t,n){const s=[],r=[],a=[],o=new be,l=new be,c=new be,u=new be,h=(_,m,g,b,y)=>{s.push(_,m,g),r.push(b,y)};for(let _=0;_<i.length;_++){const m=i[_],g=i[(_+i.length-1)%i.length],b=i[(_+1)%i.length];o.set(m.x-g.x,m.z-g.z).normalize(),l.set(b.x-m.x,b.z-m.z).normalize(),c.set(-o.y-l.y,o.x+l.x).normalize();const y=t/Math.max(.45,c.dot(u.set(-l.y,l.x))),x=c.x*y,S=c.y*y;h(m.x-x,m.y+3,m.z-S,1.25,.8),h(m.x+x,m.y+3,m.z+S,1.25,.8),h(m.x+x,m.y-1.5,m.z+S,.85,.7),h(m.x,m.y+3,m.z,1.3,.36),h(m.x,m.y+3+n*.35,m.z,.95,.15),h(m.x,m.y+3+n,m.z,.5,0);const T=_*6,v=(_+1)%i.length*6;for(const[M,N]of[[0,1],[1,2],[3,4],[4,5]])a.push(T+M,v+M,v+N,T+M,v+N,T+N)}const d=new gt;d.setAttribute("position",new _t(s,3)),d.setAttribute("glow",new _t(r,2)),d.setIndex(a);const p=new wt(d,D1(e));p.renderOrder=2;const f=new ei(new gt().setFromPoints([...i,i[0]].map(_=>new D(_.x,_.y+3.2,_.z))),new Qn({color:e,transparent:!0,opacity:.88}));return[p,f]}function F1(i,e,t,n,s,r){const a=N1(r),o=[];if(i.length>=3){const p=Math.max(...e.map(m=>m.y),s)+1.8,f=i.map(([m,g])=>new be(m,g)),_=es.triangulateShape(f,[]);if(_.length>0){const m=i.map(([y,x])=>new D(y,p,x)),g=new gt().setFromPoints(m);g.setIndex(_.flat());const b=new wt(g,a);b.renderOrder=1.5,o.push(b)}}const l=s+3,c=s+72,u=22,h=new ei(new gt().setFromPoints([new D(t,l,n),new D(t,c,n)]),new Qn({color:r,transparent:!0,opacity:.82}));h.renderOrder=4;const d=new ei(new gt().setFromPoints([new D(t-u,c,n),new D(t,c,n+u),new D(t+u,c,n),new D(t,c,n-u),new D(t-u,c,n)]),new Qn({color:r,transparent:!0,opacity:.95}));return d.renderOrder=4,o.push(h,d),{items:o,hatchMat:a,pinY:c}}class B1{constructor(e,t){this.scene=e,this.theme=t}scene;zones=new Map;theme;build(e,t,n=2.8,s=34){this.clear();for(const r of e){const a=[];r.outline.forEach(([_,m],g)=>{const[b,y]=r.outline[(g+1)%r.outline.length],x=Math.max(1,Math.ceil(Math.hypot(b-_,y-m)/40));for(let S=0;S<x;S++){const T=_+(b-_)*S/x,v=m+(y-m)*S/x;a.push(new D(T,t(T,v)+2,v))}});const o=new Ce(this.theme.objective.neutral),l=new bn;l.add(...O1(a,o,n,s));const c=r.outline.reduce((_,m)=>_+m[0],0)/r.outline.length,u=r.outline.reduce((_,m)=>_+m[1],0)/r.outline.length,h=t(c,u),{items:d,hatchMat:p,pinY:f}=F1(r.outline,a,c,u,h,o);l.add(...d),this.scene.add(l),this.zones.set(r.id,{shape:r,group:l,color:o,hatchMat:p,owner:"neutral",anchor:new D(c,f+8,u)})}}setOwner(e,t){const n=this.zones.get(e);!n||n.owner===t||(n.owner=t,this.paint(n))}paint(e){e.color.set(this.theme.objective[e.owner]),e.hatchMat.uniforms.uStrength.value=e.owner==="neutral"?.22:1,e.group.traverse(t=>{t instanceof ei&&t.material.color.copy(e.color)})}ownerColor(e){return this.theme.objective[e]}entries(){return[...this.zones.values()].map(e=>({id:e.shape.id,name:e.shape.name,owner:e.owner,anchor:e.anchor}))}setTheme(e){this.theme=e;for(const t of this.zones.values())this.paint(t)}clear(){for(const e of this.zones.values())this.scene.remove(e.group),e.group.traverse(t=>{(t instanceof wt||t instanceof ei)&&(t.geometry.dispose(),t.material.dispose())});this.zones.clear()}}function nf(i){return i==="touch"?8:4}function sf(i,e){const t=e.x-i.x,n=e.y-i.y;return{x:(i.x+e.x)/2,y:(i.y+e.y)/2,distance:Math.hypot(t,n),angle:Math.atan2(n,t)}}function k1(i,e){const t=i.renderer.domElement,n=new Map;let s=null,r=null,a=null,o=!1;function l(f){const _=t.getBoundingClientRect();return{x:f.clientX-_.left,y:f.clientY-_.top}}function c(){s=null,r=null,a=null;const[f,_]=n.values();n.size===1&&(s={start:{...f},last:{...f},moved:!1}),n.size===2&&(r={start:sf(f,_),span:i.span,yaw:i.yaw,moved:!1})}function u(f){if(!a)return;const _=i.groundAt(f.x,f.y);_&&i.focus.sub(_.sub(a))}function h(f){if(!s)return;const{start:_,last:m}=s;if(!s.moved){if(Math.hypot(f.x-_.x,f.y-_.y)<nf(f.type))return;s.moved=!0,o=!1,f.pan&&(e.onPanStart?.(),a=i.groundAt(_.x,_.y))}f.pan?u(f):(i.yaw-=(f.x-m.x)*.006,i.tilt=Math.min(Math.PI/2,Math.max(.35,i.tilt+(f.y-m.y)*.004))),s.last={x:f.x,y:f.y},i.invalidate()}function d(){if(!r)return;const[f,_]=n.values(),m=sf(f,_),g=r.start;if(Math.min(m.distance,g.distance)<12){c();return}const b=m.angle-g.angle;if(!r.moved){const y=Math.abs(Math.sin(b/2))*g.distance;if(Math.max(Math.hypot(m.x-g.x,m.y-g.y),Math.abs(m.distance-g.distance),y)<5)return;e.onPanStart?.(),a=i.groundAt(g.x,g.y),r.moved=!0}i.span=Math.max(i.minSpan,Math.min(i.maxSpan,r.span*g.distance/m.distance)),i.yaw=r.yaw+b,u(m),i.invalidate()}t.addEventListener("contextmenu",f=>f.preventDefault()),t.addEventListener("mousedown",f=>{f.button===1&&f.preventDefault()}),t.addEventListener("auxclick",f=>f.preventDefault()),t.addEventListener("pointerdown",f=>{const _=n.values().next().value;if(f.button>2||_&&(_.type!=="touch"||f.pointerType!=="touch"))return;const m=f.button===1||f.button===2||f.shiftKey||(e.panOnDrag?.(f.pointerType)??f.pointerType==="touch");n.set(f.pointerId,{...l(f),type:f.pointerType,pan:m,primaryButton:f.button===0}),o=n.size===1,c(),t.setPointerCapture(f.pointerId),e.onLeave?.()}),t.addEventListener("pointermove",f=>{const _=l(f),m=n.get(f.pointerId);if(!m){!n.size&&f.pointerType!=="touch"&&e.onHover?.(_.x,_.y);return}Object.assign(m,_),s?h(m):r&&d()});function p(f){const _=n.get(f.pointerId);if(_){if(f.type==="pointerup"&&o&&_.primaryButton&&s){const m=l(f);Math.hypot(m.x-s.start.x,m.y-s.start.y)<nf(_.type)&&e.onClick?.(m.x,m.y,_.type)}n.delete(f.pointerId),o=!1,c()}}t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p),t.addEventListener("lostpointercapture",p),t.addEventListener("pointerleave",()=>e.onLeave?.()),t.addEventListener("wheel",f=>{f.preventDefault();const _=f.deltaMode===WheelEvent.DOM_DELTA_LINE?16:f.deltaMode===WheelEvent.DOM_DELTA_PAGE?i.height:1,m=f.deltaY*_;if(!m||n.size)return;const g=l(f),b=Math.exp(Math.min(160,Math.max(-160,m))*.0018);e.onZoom?.(b,g.x,g.y)||i.zoomAt(b,g.x,g.y)},{passive:!1})}const Qa=2e4,Vc=-.36;function z1(i){return{near:Math.max(2,Math.min(i*.01,80)),far:Math.max(Qa*3,i*6+4e4)}}class G1{constructor(e,t){this.host=e,this.renderer=new FM({antialias:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(new Ce(t.background)),this.renderer.domElement.style.display="block",this.renderer.domElement.style.width=this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",e.append(this.renderer.domElement),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e),this.resize()}host;renderer;scene=new h0;ortho=new er(-1,1,1,-1,1,Qa*3);perspective=new sn(42,1,1,Qa*4);projection="perspective";blur=qn.dof.maxBlur/12;post=null;postTuning={bloom:{...qn.bloom},dof:{...qn.dof}};get camera(){return this.projection==="perspective"?this.perspective:this.ortho}get viewDistance(){return this.span/(2*Math.tan(this.perspective.fov*Math.PI/360))}focus=new D;yaw=Vc;tilt=.76;span=1400;minSpan=120;maxSpan=2e4;onFrame=null;afterFrame=null;pending=0;animating=!1;observer;groundRay=new _p;groundPointer=new be;groundPlane=new hi(new D(0,1,0));captureSize=null;displayPixelRatio=Math.min(window.devicePixelRatio,2);pixelRatio={value:this.displayPixelRatio};lastFrame=0;frameMs=[];cpuMs=0;get width(){return this.captureSize?.width??(this.host.clientWidth||1)}get height(){return this.captureSize?.height??(this.host.clientHeight||1)}get worldPerPixel(){return this.span/this.height}viewSnapshot(){return{focus:this.focus.clone(),yaw:this.yaw,tilt:this.tilt,span:this.span,projection:this.projection,blur:this.blur}}setTheme(e){this.renderer.setClearColor(new Ce(e.background)),this.invalidate()}resize(){this.captureSize||(this.sizeRenderer(this.displayPixelRatio),this.invalidate())}sizeRenderer(e){this.renderer.setDrawingBufferSize(this.width,this.height,e),this.pixelRatio.value=e,this.post?.setSize(this.width,this.height,e)}updateCamera(){const e=this.width/this.height,t=this.camera;let n=Qa;if(t instanceof sn){t.aspect=e,n=this.viewDistance;const l=z1(n);t.near=l.near,t.far=l.far}else t.left=-this.span*e/2,t.right=this.span*e/2,t.top=this.span/2,t.bottom=-this.span/2;const s=Math.cos(this.tilt),r=Math.sin(this.tilt),a=Math.sin(this.yaw),o=Math.cos(this.yaw);t.position.set(this.focus.x+a*s*n,this.focus.y+r*n,this.focus.z+o*s*n),t.up.set(-a*r,s,-o*r),t.lookAt(this.focus),t.updateProjectionMatrix(),t.updateMatrixWorld()}setProjection(e){this.projection=e,this.updateCamera(),this.invalidate()}setDepthOfField(e){this.blur=Math.max(0,Math.min(1,e)),this.postTuning.dof.enabled=this.blur>.005,this.postTuning.dof.maxBlur=this.blur*12,this.post?.applyTuning(this.postTuning),this.invalidate()}getPostTuning(){return{bloom:{...this.postTuning.bloom},dof:{...this.postTuning.dof}}}setPostTuning(e){e.bloom&&Object.assign(this.postTuning.bloom,e.bloom),e.dof&&Object.assign(this.postTuning.dof,e.dof),this.blur=this.postTuning.dof.enabled?Math.min(1,this.postTuning.dof.maxBlur/12):0,this.post?.applyTuning(this.postTuning),this.invalidate()}invalidate(){this.pending||this.captureSize||(this.pending=requestAnimationFrame(e=>this.frame(e)))}setAnimating(e){this.animating=e,this.lastFrame=0,e&&this.invalidate()}frame(e){this.pending=0,this.lastFrame&&(this.frameMs.push(e-this.lastFrame),this.frameMs.length>60&&this.frameMs.shift()),this.lastFrame=this.animating?e:0;const t=performance.now();this.updateCamera(),this.onFrame?.(e),this.renderScene(),this.cpuMs=performance.now()-t,this.afterFrame?.(),this.animating&&this.invalidate()}beginCapture(e,t){this.captureSize=e,cancelAnimationFrame(this.pending),this.pending=0,this.sizeRenderer(Math.min(t.width/e.width,t.height/e.height))}endCapture(){this.captureSize=null,this.resize()}renderScene(){this.postTuning.bloom.enabled||this.postTuning.dof.enabled&&this.postTuning.dof.maxBlur>.05?(this.post||(this.post=new nS(this.renderer,this.scene,this.camera,this.width,this.height,this.pixelRatio.value),this.post.applyTuning(this.postTuning)),this.post.render(this.camera,this.focus,this.viewDistance)):this.renderer.render(this.scene,this.camera)}get frameInterval(){return this.frameMs.length?this.frameMs.reduce((e,t)=>e+t,0)/this.frameMs.length:0}fit(e,t=0,n=1.06){this.fitPoints([new D(e.xmin,t,e.zmin),new D(e.xmax,t,e.zmin),new D(e.xmin,t,e.zmax),new D(e.xmax,t,e.zmax)],n)}fitPoints(e,t=1.16){if(!e.length)return;this.updateCamera();const n=this.camera.quaternion,s=n.clone().invert(),r=e.map(c=>c.clone().applyQuaternion(s)),a=new On().setFromPoints(r).getCenter(new D);this.focus.copy(a).applyQuaternion(n);const o=this.width/this.height,l=this.projection==="perspective"?Math.tan(this.perspective.fov*Math.PI/360):0;this.span=this.minSpan;for(const c of r){c.sub(a);const u=Math.max(Math.abs(c.x)/o,Math.abs(c.y))*t+l*c.z;this.span=Math.max(this.span,2*u)}this.maxSpan=Math.max(this.maxSpan,this.span),this.invalidate()}groundAt(e,t,n=new D){this.updateCamera();let s=1-t/this.height*2;if(this.projection==="perspective"){const r=Math.tan(this.tilt-.12)/Math.tan(this.perspective.fov*Math.PI/360);s=Math.min(s,r)}return this.groundRay.setFromCamera(this.groundPointer.set(e/this.width*2-1,s),this.camera),this.groundPlane.constant=-this.focus.y,this.groundRay.ray.intersectPlane(this.groundPlane,n)}toScreen(e,t={x:0,y:0}){const n=e.clone().applyMatrix4(this.camera.matrixWorldInverse);return this.camera instanceof sn&&n.z>=-this.camera.near||(n.applyMatrix4(this.camera.projectionMatrix),Math.abs(n.z)>1||Math.abs(n.x)>1.1||Math.abs(n.y)>1.1)?null:(t.x=(n.x+1)*this.width/2,t.y=(1-n.y)*this.height/2,t)}zoomAt(e,t=this.width/2,n=this.height/2){const s=this.groundAt(t,n);this.span=Math.min(this.maxSpan,Math.max(this.minSpan,this.span*e));const r=this.groundAt(t,n);s&&r&&this.focus.add(s.sub(r)),this.invalidate()}attachControls(e={}){k1(this,e)}get info(){const e=this.renderer.info.render;return{calls:e.calls,triangles:e.triangles,lines:e.lines,points:e.points}}dispose(){this.pending&&cancelAnimationFrame(this.pending),this.observer.disconnect(),this.post?.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove()}}const _i={id:"ac7",label:"战术简报",background:"#02060e",terrain:{low:"#040a16",high:"#112642",gamma:1.32,relief:.48,grid:"#2c698d",gridSpacing:450,contour:"#4588ad",contourInterval:12,forest:"#0b3d30",road:"#1b3f63",water:"#030d20",built:"#0c1c31",canopy:11.5,canopyAlpha:.62,canopyWallAlpha:.84},buildings:{side:"#0d1c2d",roof:"#1f3954"},garrison:{outlinePx:2.2,tint:.72},objective:{neutral:"#7fb8d8",alpha:"#4fd2ff",bravo:"#ff4c8e"},players:{self:"#5ce1ff",transferred:"#a5f3fc",allies:["#38bdf8","#22d3ee","#60a5fa","#818cf8","#34d399"],enemies:["#ff4c8e","#ff2e6e","#fb7185","#e11d74","#d946ef"],neutral:"#dff4ff"},unit:{fill:.56,rim:1.08,scan:.18,pad:.26,cover:.86,coverFlicker:.5,wreck:"#8eaec4",wreckOpacity:.34},trail:{groundSeconds:14,airSeconds:9,jetSeconds:4,corePx:1.6,glowPx:6.5,gain:1.25,head:1.6},projectile:{body:"#e2f4ff",missile:"#9be8ff",bomb:"#ff4c8e",indirect:"#ffb84d",rocket:"#ff6b8b",shell:"#e6f7ff",bullet:"#7dd3fc"},impact:"#ff5c98",flash:"#bae6fd",pulse:{ring:"#ff8dc0",core:"#ff387c"},select:{ring:"#8ce2ff",hover:"#dff4ff"},light:{dir:[-.45,.82,.36],ambient:.36,diffuse:.62,sky:.18}},qw=[_i],eo={self:"本机",ally:"队友",enemy:"对手"};function H1(i,e,t,n=eo){const s=new Map,r=e.find(u=>u.id===t),a=r?.team??e[0]?.team;r&&s.set(r.id,{role:"self",color:i.players.self,label:n.self});const o=[...e].sort((u,h)=>u.id-h.id);let l=0,c=0;for(const u of o)s.has(u.id)||(u.team===a?s.set(u.id,{role:"ally",color:i.players.allies[l++%i.players.allies.length],label:n.ally}):s.set(u.id,{role:"enemy",color:i.players.enemies[c++%i.players.enemies.length],label:n.enemy}));return s}const V1=new D(0,1,0);function rf(i,e){return new bt({uniforms:{uColor:{value:new Ce(i)},uOpacity:{value:e},uWidth:{value:.1}},vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uWidth;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float aa = fwidth(r);
        float band = smoothstep(1.0 - uWidth - aa, 1.0 - uWidth, r) * (1.0 - smoothstep(1.0 - aa, 1.0, r));
        float angle = atan(vUv.y, vUv.x);
        float gap = smoothstep(0.16, 0.2, abs(sin(angle * 2.0 + 0.7854)));
        gl_FragColor = vec4(uColor, band * gap * uOpacity);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,depthTest:!1})}class W1{constructor(e,t,n=1,s=256,r=4096){this.scene=e,this.pixelRatio=n,this.theme=t,this.light=gS(t);for(const c of uS)this.batch(c,s);const a=new Dn(2,2).rotateX(-Math.PI/2);this.padStrength=new _n(new Float32Array(r),1).setUsage(zt),a.setAttribute("strength",this.padStrength),this.pads=new Zn(a,SS(t),r),this.pads.instanceMatrix.setUsage(zt),this.pads.instanceColor=new _n(new Float32Array(r*3),3).setUsage(zt),this.pads.frustumCulled=!1,this.pads.renderOrder=1,e.add(this.pads);const o=new gt;this.stemPositions=new _t(new Float32Array(r*6),3).setUsage(zt),this.stemColors=new _t(new Float32Array(r*6),3).setUsage(zt),o.setAttribute("position",this.stemPositions),o.setAttribute("color",this.stemColors),this.stems=new Ao(o,new Qn({vertexColors:!0,transparent:!0,opacity:.55,depthWrite:!1})),this.stems.frustumCulled=!1,this.stems.renderOrder=2,e.add(this.stems);const l=new Dn(2,2).rotateX(-Math.PI/2);this.selectRing=new wt(l,rf(t.select.ring,.95)),this.hoverRing=new wt(l,rf(t.select.hover,.6));for(const c of[this.selectRing,this.hoverRing])c.renderOrder=5,c.visible=!1,c.frustumCulled=!1,e.add(c)}scene;pixelRatio;light;batches=new Map;pads;padStrength;padCount=0;stems;stemPositions;stemColors;stemCount=0;selectRing;hoverRing;matrix=new Ye;quat=new An;scaleVec=new D;worldPerPixel=1;density=1;theme;time={value:0};coverCount=0;drawn=[];drawnIndex=0;selected=null;hovered=null;showPads=!0;batch(e,t){const n=this.batches.get(e);if(n&&n.body.instanceMatrix.count>=t)return n;n&&(this.scene.remove(n.depth,n.body),n.depth.dispose(),n.body.dispose(),n.geometry.dispose());const s=jr(e),r=s.geometry.clone(),a=new _n(new Float32Array(t).fill(1),1).setUsage(zt);r.setAttribute("fade",a);const o=new _n(new Float32Array(t*2),2).setUsage(zt);r.setAttribute("cover",o);const l=n?.materials??xS(this.light,this.theme,!s.spec.airborne,this.pixelRatio,this.time),c=new Zn(r,l.body,t);c.instanceMatrix.setUsage(zt),c.instanceColor=new _n(new Float32Array(t*3),3).setUsage(zt);const u=new Zn(r,l.depth,t);u.instanceMatrix=c.instanceMatrix,u.instanceColor=c.instanceColor,u.renderOrder=2.9,c.renderOrder=3;for(const d of[u,c])d.frustumCulled=!1,d.count=0,this.scene.add(d);const h={model:s,geometry:r,depth:u,body:c,fade:a,cover:o,materials:l,count:0,scale:1};return n&&(h.count=n.count,h.scale=n.scale,c.instanceMatrix.array.set(n.body.instanceMatrix.array),c.instanceColor.array.set(n.body.instanceColor.array),a.array.set(n.fade.array),o.array.set(n.cover.array)),this.batches.set(e,h),h}begin(e,t=0){this.worldPerPixel=e,this.time.value=t,this.coverCount=0,this.density=Math.min(1,Math.max(.68,1.12-e/40));for(const n of this.batches.values())n.count=0,n.scale=Pp(n.model,e,this.density);this.padCount=0,this.stemCount=0,this.drawnIndex=0,this.selectRing.visible=!1,this.hoverRing.visible=!1}add(e){let t=this.batches.get(e.kind)??this.batch(e.kind,64);t.count>=t.body.instanceMatrix.count&&(t=this.batch(e.kind,t.count*2));const n=e.scale??1,s=e.fade??1,r=e.cover??0,a=t.count++;r>0&&this.coverCount++,this.quat.setFromAxisAngle(V1,e.yaw),this.matrix.compose(e.position,this.quat,this.scaleVec.setScalar(n)),t.body.setMatrixAt(a,this.matrix),t.body.setColorAt(a,e.color),t.fade.setX(a,s),t.cover.setXY(a,r,e.id*.618034%1);const o=t.scale*t.model.extent*n,l=e.air??t.model.spec.airborne;if(this.showPads&&!e.bare&&this.padCount<this.pads.instanceMatrix.count){const h=this.padCount++,d=o*(l?.42:.72);this.matrix.makeScale(d,1,d).setPosition(e.position.x,e.ground+.4,e.position.z),this.pads.setMatrixAt(h,this.matrix),this.pads.setColorAt(h,e.color),this.padStrength.setX(h,(l?.55:1)*s*(1-.4*r))}if(l&&!e.bare&&this.stemCount*2<this.stemPositions.count){const h=this.stemCount++*6,d=e.color;this.stemPositions.array.set([e.position.x,e.position.y,e.position.z,e.position.x,e.ground+.5,e.position.z],h),this.stemColors.array.set([d.r*s,d.g*s,d.b*s,d.r*.25*s,d.g*.25*s,d.b*.25*s],h)}const c=l?e.position.y:e.position.y+o*.15,u=this.drawn[this.drawnIndex]??(this.drawn[this.drawnIndex]={id:0,x:0,y:0,z:0,r:0});return u.id=e.id,u.x=e.position.x,u.y=c,u.z=e.position.z,u.r=o*.5,this.drawnIndex++,(e.id===this.selected||e.id===this.hovered)&&this.ring(e.id,e.position.x,e.ground,e.position.z,o*.72),o}ring(e,t,n,s,r){if(e!==this.selected&&e!==this.hovered)return;const a=e===this.selected?this.selectRing:this.hoverRing,o=Math.max(r,15*this.worldPerPixel);a.position.set(t,n+.6,s),a.scale.setScalar(o),a.material.uniforms.uWidth.value=Math.min(.5,1.6*this.worldPerPixel/o),a.visible=!0}pickable(e,t,n,s,r){const a=this.drawn[this.drawnIndex]??(this.drawn[this.drawnIndex]={id:0,x:0,y:0,z:0,r:0});a.id=e,a.x=t,a.y=n,a.z=s,a.r=r,this.drawnIndex++}end(){for(const e of this.batches.values())if(e.body.count=e.count,e.depth.count=e.count,e.body.visible=e.depth.visible=e.count>0,e.materials.setScale(e.scale),e.count){e.body.instanceMatrix.clearUpdateRanges(),e.body.instanceMatrix.addUpdateRange(0,e.count*16),e.body.instanceMatrix.needsUpdate=!0,e.body.instanceColor.clearUpdateRanges(),e.body.instanceColor.addUpdateRange(0,e.count*3),e.body.instanceColor.needsUpdate=!0;for(const t of[e.fade,e.cover])t.clearUpdateRanges(),t.addUpdateRange(0,e.count*t.itemSize),t.needsUpdate=!0}this.pads.count=this.padCount,this.pads.visible=this.padCount>0,this.pads.instanceMatrix.needsUpdate=!0,this.pads.instanceColor.needsUpdate=!0,this.padStrength.needsUpdate=!0,this.stems.geometry.setDrawRange(0,this.stemCount*2),this.stems.visible=this.stemCount>0,this.stemPositions.needsUpdate=!0,this.stemColors.needsUpdate=!0}pick(e,t,n,s,r,a=10){const o=new D;let l=null,c=1/0;for(let u=0;u<this.drawnIndex;u++){const h=this.drawn[u];o.set(h.x,h.y,h.z).applyMatrix4(e.matrixWorldInverse);const d=e.projectionMatrix.elements[15]+o.z*e.projectionMatrix.elements[11];if(d<=0||(o.applyMatrix4(e.projectionMatrix),Math.abs(o.z)>1))continue;const p=(o.x+1)*s/2,f=(1-o.y)*r/2,_=Math.max(a,h.r*e.projectionMatrix.elements[5]*r/(2*d)),m=Math.hypot(p-t,f-n);m<_&&m<c&&(c=m,l=h.id)}return l}anchor(e){for(let t=0;t<this.drawnIndex;t++)if(this.drawn[t].id===e)return this.drawn[t];return null}*anchors(){for(let e=0;e<this.drawnIndex;e++)yield this.drawn[e]}get stats(){let e=0;for(const t of this.batches.values())e+=t.count;return{units:e}}get flickering(){return this.coverCount>0&&this.theme.unit.coverFlicker>0}setTheme(e){this.theme=e,_S(this.light,e);for(const t of this.batches.values())t.materials.setTheme(e);this.pads.material.uniforms.uAlpha.value=e.unit.pad,this.selectRing.material.uniforms.uColor.value.set(e.select.ring),this.hoverRing.material.uniforms.uColor.value.set(e.select.hover)}}const em=30,tm='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 2.8a.65.65 0 0 1 .98-.56l8.2 5.2a.65.65 0 0 1 0 1.12l-8.2 5.2a.65.65 0 0 1-.98-.56V2.8Z"/></svg>',X1='<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.6" width="3.2" height="10.8" rx="0.9"/><rect x="9.3" y="2.6" width="3.2" height="10.8" rx="0.9"/></svg>';function bo(i,e){const t=e?"playing":"paused";i.dataset.state!==t&&(i.dataset.state=t,i.innerHTML=e?X1:tm)}function K1(i,e){const t=i.querySelector("canvas"),n=t.getContext("2d",{alpha:!1}),s=i.querySelector("button"),r=i.querySelector("input"),a=i.querySelector("time");let o=null,l=null,c=0,u=0;function h(){cancelAnimationFrame(c),c=0,l?.end(),l=null,s.setAttribute("aria-label",le("播放预览")),bo(s,!1)}function d(){if(!o||!n)return;const f=o.fps??em,_=Math.min(Math.floor((u-o.start)*f/o.speed),Math.ceil((o.end-o.start)*f/o.speed-1e-8)-1),m=o.start+Math.max(0,_)*o.speed/f,g=l??e(t);try{g.draw(n,m,o.captions,_/f)}finally{l||g.end()}r.value=String(u),a.textContent=hn(m)}s.onclick=()=>{if(l||!o){h();return}u>=o.end&&(u=o.start),l=e(t),bo(s,!0),s.setAttribute("aria-label",le("暂停预览"));const f=performance.now(),_=u,m=g=>{o&&(u=Math.min(o.end,_+(g-f)/1e3*o.speed),d(),u<o.end?c=requestAnimationFrame(m):h())};c=requestAnimationFrame(m)},r.oninput=()=>{h(),u=r.valueAsNumber,d()};function p(f){if(o&&f&&o.start===f.start&&o.end===f.end&&o.speed===f.speed&&o.size===f.size){o=f,d();return}if(h(),f&&o?.start!==f.start&&(u=f.start),o=f,i.hidden=!f||!n,!f||!n)return;u=Math.min(f.end,Math.max(f.start,u)),r.min=String(f.start),r.max=String(f.end);const _=Math.min(1,960/f.size.width,540/f.size.height);t.width=Math.max(1,Math.round(f.size.width*_)),t.height=Math.max(1,Math.round(f.size.height*_)),d()}return{update:p,pause:h}}const q1={select:[.05,.19],mainGun:[.34,.49],capture:[.93,.9],rifle:[1.93,.13],machineGun:[2.16,.21],autocannon:[2.47,.23],artillery:[2.8,.65],mortar:[3.55,.29],launch:[3.94,.65],ground:[4.69,.46],hit:[5.25,.24],airburst:[5.59,.36],destroy:[6.05,.79],bomb:[6.94,1.15],nuclear:[8.19,3.7],tracks:[11.99,1.5],rotor:[13.59,1.75]},$1={mainGun:[1,2,7,8,11,12,23,24,48,49,54,72,124,125,126,139,140,141,142,144,168,169,170,171,172,173,194,197,223,224,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,264,265,356,435,436,493,498,499,500,504,505,514,532,540,541,575,576,577,602,701,713,714,715,716,717],machineGun:[9,19,27,51,70,75,76,93,153,155,156,163,280,360,362,365,368,373,380,386,390,434,471,472,473,479,480,488,510,511,513,528,621,724,907,913],autocannon:[3,10,22,25,26,32,36,53,55,56,58,60,62,64,65,74,78,79,82,90,146,161,162,176,177,189,195,196,198,199,201,204,205,206,207,208,209,210,212,213,221,222,231,262,266,267,277,278,292,293,295,305,307,330,332,333,350,378,379,437,454,457,490,491,506,507,534,546,561,563,564,567,569,570,571,604],mortar:[6,21,29,50,51,71,87,99,117,118,132,133,134,135,136,150,183,187,190,191,192,193,273,279,324,404,405,406,409,410,414,415,416,417,418,422,450,467,470,486,529,558,588,622,623,624,762,911,915,956],artillery:[4,37,57,68,92,149,152,174,228,229,236,237,261,281,347,348,349,408,412,413,414,417,419,420,421,423,424,425,426,446,448,481,489,503,565,581,605,606,607,610,611,612,613,625,718,910]},Y1=[2,3,4,9,13,14,15,16,26,27,28,31,37,40,41,53,54,78,89,90,98,141,142,144,151,156,157,158,162,171,172,182,183,185,186,187,188,189,190,191,192,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,221,229,230,231,232,233,234,235,236,237,238,239,240,243,244,245,246,247,254,255,365,376,381,382,384,386,387,391,394,422,426,429,430,431,443,445,446,450,453,457,458,461,471,476,477,478,479,480,481,488,498,499,502,503,510,511,539,540,542,543,602,615,628,703],Z1=[304,340,453,901,902],Ii={clips:q1,ammo:$1,tracked:Y1,nuclear:Z1},J1=""+new URL("combat-CVCTT5oD.ogg",import.meta.url).href,af={select:0,capture:0,rifle:770,machineGun:870,autocannon:1150,mortar:1300,mainGun:1500,artillery:1850,ground:1500,hit:980,airburst:1750,launch:1480,destroy:1800,bomb:2400,nuclear:5700,tracks:330,rotor:620};function Wc(i,e,t=0){if(!af[i])return{gain:1,cutoff:2e4,pan:0};const n=Math.max(0,e-180),s=1/(1+(n/af[i])**1.45),r=1/(1+(n/800)**2);return{gain:s,cutoff:360+15e3*Math.min(r,s**1.4),pan:t}}class j1{x=0;y=0;z=0;cosYaw=1;sinYaw=0;update(e){const t=e.viewDistance;this.cosYaw=Math.cos(e.yaw),this.sinYaw=Math.sin(e.yaw),this.x=e.focus.x+this.sinYaw*Math.cos(e.tilt)*t,this.y=e.focus.y+Math.sin(e.tilt)*t,this.z=e.focus.z+this.cosYaw*Math.cos(e.tilt)*t}mix(e,t){const n=t.x-this.x,s=t.y-this.y,r=t.z-this.z,a=Math.hypot(n,s,r),o=(n*this.cosYaw-r*this.sinYaw)/Math.max(1,a);return Wc(e,a,o*.86)}}const Q1=new Set(Ii.tracked);function ew(i){return i.model==="helicopter"?"rotor":Q1.has(i.unit)?"tracks":null}function tw(i,e,t,n){const s=e-.45;if(Bs(i,e).phase!=="alive"||Bs(i,s).phase!=="alive"||i.breaks.some(a=>a>s&&a<=e)||!Ft(i.track,s,n)||!Ft(i.track,e,t))return 0;const r=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z)/.45;return r>1.2&&r<(i.air?170:45)?r:0}const ka={select:["ui",0,6],capture:["capture",.48,6],destroy:["destroy",.31,5],rifle:["small",.18,1],machineGun:["small",.18,2],autocannon:["gun",.17,2],mainGun:["gun",.17,4],artillery:["gun",.18,4],mortar:["gun",.17,3],launch:["launch",.22,4],hit:["hit",.17,2],ground:["blast",.22,3],airburst:["blast",.22,3],bomb:["bomb",.22,5],nuclear:["nuclear",1.2,8],tracks:["tracks",0,0],rotor:["rotor",0,0]};class nw{ctx=null;output=null;master=null;volume=1;buffer=null;loading=null;voices=new Set;loops=new Map;movers=[];listener=new j1;nextSpatial=0;last=new Map;generation=0;build=null;events=null;setScene(e,t=[]){this.stop(),this.build=e,this.events=null,this.movers=[];for(const n of t){const s=ew(n);s&&this.movers.push({unit:n,cue:s})}}setVolume(e){if(this.volume=e,e||this.stop(),!this.master)return;const{gain:t,context:n}=this.master,s=n.currentTime,r=t.value;t.cancelScheduledValues(s),t.setValueAtTime(r,s),t.linearRampToValueAtTime(e,s+.015)}async unlock(){if(this.volume===0)return;this.ctx||(this.ctx=new AudioContext,this.output=this.ctx.createDynamicsCompressor(),this.output.threshold.value=-10,this.output.knee.value=8,this.output.ratio.value=4,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.output.connect(this.master).connect(this.ctx.destination));const e=this.ctx,t=e.state==="running"?Promise.resolve():e.resume();this.loading??=fetch(J1).then(async n=>{if(!n.ok)throw new Error(`HTTP ${n.status}`);const s=await e.decodeAudioData(await n.arrayBuffer());e===this.ctx&&(this.buffer=s)}).catch(n=>{throw this.loading=null,n}),await Promise.all([this.loading,t])}fade(e,t=.015){const{source:n,gain:s}=e,r=s.context.currentTime,a=s.gain.value;s.gain.cancelScheduledValues(r),s.gain.setValueAtTime(a,r),s.gain.linearRampToValueAtTime(0,r+t),n.stop(r+t),this.voices.delete(e)}stop(){this.generation++;for(const e of this.voices)this.fade(e);for(const e of this.loops.values())this.fade(e);this.loops.clear(),this.nextSpatial=0,this.last.clear()}async audition(e,t=0){if(this.volume===0)return;const n=this.generation;await this.unlock(),this.generation===n&&!document.hidden&&this.play(e,1,Wc(e,t),1,null)}play(e,t,n,s,r,a=!1){const o=this.ctx;if(!o||!this.buffer||!this.output||!this.volume||o.state!=="running")return null;const l=ka[e][2];if(!a&&this.voices.size>=6){let m=null,g=l;for(const b of this.voices){const y=ka[b.cue][2];y<g&&(m=b,g=y)}if(!m)return null;this.fade(m)}const c=o.createBufferSource(),u=o.createGain(),h=o.createStereoPanner();c.buffer=this.buffer,c.playbackRate.value=s;const d=o.createBiquadFilter();d.type="lowpass",d.Q.value=.707,d.frequency.value=n.cutoff,u.gain.value=a?0:t*n.gain,a&&u.gain.setTargetAtTime(t*n.gain,o.currentTime,.06),h.pan.value=n.pan,c.connect(d).connect(u).connect(h).connect(this.output);const p={cue:e,source:c,filter:d,gain:u,stereo:h,level:t,position:r};a||this.voices.add(p),c.onended=()=>{this.voices.delete(p),c.disconnect(),d.disconnect(),u.disconnect(),h.disconnect()};const[f,_]=Ii.clips[e];if(a)c.loop=!0,c.loopStart=f,c.loopEnd=f+_,c.start(0,f);else{if(e==="rotor"||e==="tracks"){const m=o.currentTime,g=t*n.gain;u.gain.setValueAtTime(0,m),u.gain.linearRampToValueAtTime(g,m+.05),u.gain.setValueAtTime(g,m+_-.08),u.gain.linearRampToValueAtTime(0,m+_)}c.start(0,f,_)}return p}updateVoice(e,t,n){const s=e.gain.context.currentTime;e.gain.gain.setTargetAtTime(n*t.gain,s,.055),e.filter.frequency.setTargetAtTime(t.cutoff,s,.055),e.stereo.pan.setTargetAtTime(t.pan,s,.055)}updateMovement(e){const t=new Map,n={x:0,y:0,z:0},s={...n};for(const{unit:r,cue:a}of this.movers){const o=tw(r,e,n,s);if(!o)continue;const l=this.listener.mix(a,n),c=Math.min(1,o/(a==="tracks"?11:32)),u=.36+.38*c,h=t.get(a);l.gain*u<.028||h&&h.spatial.gain*h.level>=l.gain*u||t.set(a,{spatial:l,level:u,rate:.88+.18*c})}for(const[r,a]of this.loops)t.has(r)||(this.fade(a,.12),this.loops.delete(r));for(const[r,{spatial:a,level:o,rate:l}]of t){const c=this.loops.get(r);if(c)this.updateVoice(c,a,o),c.source.playbackRate.setTargetAtTime(l,c.source.context.currentTime,.1);else{const u=this.play(r,o,a,l,null,!0);u&&this.loops.set(r,u)}}}tick(e,t,n,s,r,a){if(t<=e||!this.volume||!this.buffer||!this.ctx||!this.build||document.hidden)return;const o=this.events??=this.build(),l=this.ctx.currentTime;if(this.listener.update(n),l>=this.nextSpatial){this.nextSpatial=l+.09;for(const u of this.voices)u.position&&this.updateVoice(u,this.listener.mix(u.cue,u.position),u.level);this.updateMovement(t)}const c=new Map;for(let u=ns(o,e,h=>h.at);u<o.length&&o[u].at<=t;u++){const h=o[u],[d,p,f]=ka[h.cue];if(h.at<=e||l-(this.last.get(d)??-1/0)<p||!s&&h.cue!=="destroy"&&h.cue!=="capture"||!r&&d==="small")continue;const _=h.position?this.listener.mix(h.cue,h.position):Wc(h.cue,0),m=h.gain*_.gain;if(m<.025)continue;const g=f+m+(h.unit===a?.7:0);g>(c.get(d)?.rank??-1/0)&&c.set(d,{e:h,spatial:_,rank:g})}for(const{e:u,spatial:h}of[...c.values()].sort((d,p)=>p.rank-d.rank).slice(0,3)){const d=((Math.round(u.at*100)+u.unit)%9-4)*.009;this.play(u.cue,u.gain,h,u.cue==="capture"?1:1+d,u.position)&&this.last.set(ka[u.cue][0],l)}}dispose(){this.setScene(null),this.output?.disconnect(),this.master?.disconnect(),this.ctx&&this.ctx.close(),this.ctx=this.output=this.master=this.buffer=null}}const iw=new Set(Ii.nuclear);function of(i,e){return iw.has(i)||/\b(nuke|nuclear)\b/i.test(e?.name??"")?"nuclear":e?.kind==="bomb"?"bomb":null}const gr={machineGun:new Set(Ii.ammo.machineGun),autocannon:new Set(Ii.ammo.autocannon),mortar:new Set(Ii.ammo.mortar),mainGun:new Set(Ii.ammo.mainGun),artillery:new Set(Ii.ammo.artillery)};function sw(i,e){switch(e.kind){case"bullet":return gr.machineGun.has(i)?"machineGun":"rifle";case"rocket":case"missile":return"launch";case"bomb":return null;case"indirect":return e.trajectory===40?"launch":e.trajectory===30?"mortar":"artillery";case"shell":{if(gr.mortar.has(i))return"mortar";if(gr.mainGun.has(i))return"mainGun";if(gr.artillery.has(i))return"artillery";if(gr.autocannon.has(i))return"autocannon";const t=e.name.match(/\b(\d+(?:\.\d+)?)\s*(?:[x×]\s*\d+\s*)?mm\b/i);return t&&Number(t[1])>=75?"mainGun":"autocannon"}}}function rw(i,e,t){const n=[],s=new Map(i.deaths.map(([l,,c])=>[c,l])),r=new Map,a=new Set;function o(l,c,u,h,d){h!=="bomb"&&h!=="nuclear"&&u&&Math.abs((s.get(u)??1/0)-l)<=.55||n.push({at:l,position:c,unit:u,cue:h,gain:d})}for(const l of i.missiles){const c=l.source+"/"+l.ammo,u=r.get(c);u?u.push(l):r.set(c,[l]);const h={x:l.track[1],y:l.track[2],z:l.track[3]};Ft(l.track,l.born,h);const d=i.ammo.get(l.ammo);d?.kind!=="bomb"&&n.push({at:l.born,cue:"launch",position:h,unit:l.source??0,gain:1});const p={...h};if(!Ft(l.track,l.end,p))continue;const f=l.target?i.byId.get(l.target):void 0,_={...p},m=f&&l.end>=f.born&&l.end<=Math.min(f.death??1/0,f.end??1/0)+.55&&e(f,l.end,_)&&Math.hypot(_.x-p.x,_.y-p.y,_.z-p.z)<36,g=of(l.ammo,d);let b=p.y;const y=l.track.length-4;if(g&&y>=4&&l.track[y]>l.track[y-4]){const M=Math.min(.25,Math.max(0,l.end-l.track[y]));b+=Math.min(0,l.track[y+2]-l.track[y-2])*M/(l.track[y]-l.track[y-4])}const x=t(p.x,p.z),S=g==="nuclear"&&i.deaths.some(([M,,N])=>{const L=i.byId.get(N);return Math.abs(M-l.end)<=.6&&L&&e(L,M,_)&&Math.hypot(_.x-p.x,_.y-p.y,_.z-p.z)<320}),T=b<x+25,v=g&&(m||T||S)?g:m?"hit":T?"ground":"airburst";o(l.end,p,m?f.id:0,v,1)}for(const l of i.shots){const c=i.ammo.get(l.ammo),u=i.byId.get(l.shooter);if(!c||!u)continue;const h=r.get(l.shooter+"/"+l.ammo);if(h){let y;for(let x=ns(h,l.t-.3,S=>S.born);x<h.length&&h[x].born<=l.t+.3;x++){const S=h[x];a.has(S.id)||S.target&&l.target&&S.target!==l.target||(!y||Math.abs(S.born-l.t)<Math.abs(y.born-l.t))&&(y=S)}if(y){a.add(y.id);continue}}const d=sw(l.ammo,c),p={x:0,y:0,z:0};if(d&&e(u,l.t,p)&&n.push({at:l.t,cue:d,position:p,unit:u.id,gain:c.kind==="rocket"?.8:1}),c.kind==="bullet")continue;const f=Tf(i,l,e,t);if(!f)continue;const _=/smoke|illumination/i.test(c.name)||d==="autocannon"||d==="mortar",m=i.byId.get(l.target),g=l.t+f.duration,b=m&&g<=Math.min(m.death??1/0,m.end??1/0)+.55;o(g,f.to,b?m.id:0,of(l.ammo,c)??(b?"hit":m?.air?"airburst":"ground"),_?.43:c.kind==="bomb"?1:.9)}for(const[l,,c]of i.deaths){const u=i.byId.get(c),h={x:0,y:0,z:0};u&&e(u,l,h)&&n.push({at:l,cue:"destroy",position:h,unit:c,gain:u.foot?.52:1})}for(const l of i.control)l.owner&&n.push({at:l.t,cue:"capture",position:null,unit:0,gain:1});return n.sort((l,c)=>l.at-c.at)}const aw=""+new URL("LabelIcon_AimShoot-DWPlIX1q.png",import.meta.url).href,ow=""+new URL("LabelIcon_AmmoLoad-D9V0LF7u.png",import.meta.url).href,lw=""+new URL("LabelIcon_Mobility-DHxnsmGe.png",import.meta.url).href,cw=""+new URL("LabelIcon_Optics-D-di9eAu.png",import.meta.url).href,uw=""+new URL("LabelIcon_Radar-2XtqfVEy.png",import.meta.url).href,hw=""+new URL("Label_BG-C6i_MTXL.png",import.meta.url).href,dw=""+new URL("Label_Border-BNMaF7qc.png",import.meta.url).href,fw=""+new URL("Label_HP_Bg-Bd5MaPKY.png",import.meta.url).href,pw=""+new URL("Label_HP_Outline-Ch60pXZ6.png",import.meta.url).href,mw=""+new URL("Label_HP_Progress-C9bDHqCU.png",import.meta.url).href,gw=""+new URL("Label_StressGlow-n4rsIPtO.png",import.meta.url).href,_w=""+new URL("Label_SupplyIcon-CzuXEf0R.png",import.meta.url).href,vw=""+new URL("units-BF4xzhxh.webp",import.meta.url).href,xw={1:[185,503,186],2:[477],3:[166,471,168],4:[256],5:[550],6:[444],7:[250],8:[381],9:[328],10:[439],11:[438],12:[93,3111,93,3112,94,3111,93,3112,94],13:[326],14:[487,1905,488],15:[401],16:[402],17:[414],19:[380],20:[554],21:[552,1896,553,1897,553],22:[549,15,445],23:[268,270,349],24:[551],25:[547],26:[485],27:[404],28:[403],29:[450],30:[452],31:[337],33:[548],34:[451],35:[464,30,465,2085,466,2086,466],37:[484],40:[389],41:[387,63,388,64,388],44:[325],46:[220],47:[443],48:[440],49:[469],50:[441],51:[442],52:[458],53:[472],54:[471],57:[499,3345,499,3346,499],59:[493],60:[254],61:[435,1476,435,1477,435],62:[413,3316,413,3317,413],63:[545,1472,545,1473,495,1472,545,1473,495],64:[518],65:[411],66:[479],68:[540,1474,540,1475,541,1475,541],69:[546],70:[494,1520,494,1521,494],72:[526,1845,526,1846,529,1845,526,1846,529],73:[533,1852,533,1856,534,1852,533,1856,534],74:[527,1847,527,1848,527,1847,527,1848,528],75:[530],76:[532,1482,532,1483,531,1482,532,1483,531],77:[535,1480,535,1481,535],78:[375],79:[502],80:[513],81:[560],82:[470],84:[512],86:[383],87:[382],89:[157],90:[156,184,154,748,153],91:[144],92:[172],93:[173],94:[272],95:[92],96:[132,1452,134,1453,133],97:[91],98:[350,1892,350,1893,208,1892,350,1893,208],99:[447,193,446,194,448],100:[240],102:[242],103:[510],105:[89],106:[379],107:[239],108:[363,3128,360,3129,367,3301,363,3128,360,3129,367,3301,363],109:[369],110:[226,1508,226,1509,226],111:[362],112:[146],113:[151],114:[364],115:[366,1500,366,1501,365,1500,366,1501,365],116:[304,1502,304,1503,303,1503,303],117:[294,2030,294,2031,216,2030,294,2031,216],118:[287],119:[308],120:[212,1514,212,1515,212],121:[223,1516,223,1517,224],122:[206,1518,206,1519,206],123:[290],124:[301,1498,301,1499,300,1498,301,1499,300],125:[302,1496,302,1497,302,1857,302],126:[252],127:[289],128:[205,1512,205,1513,205],129:[107,3025,107,3026,288,3025,108,3026,107],130:[312,1839,312,1840,311,1840,311],131:[113,1510,113,1511,113,1511,114],132:[361,1955,361,1956,225,1955,361,1956,225],133:[210],134:[369],135:[103,3054,103,3055,277,3054,103,3055,104],136:[115,1492,115,1493,115,3038,306,1493,116,3038,117],137:[84,1494,84,1495,84,3039,85,1494,84,1495,84,3039,85],138:[274,1748,274,1749,274],139:[373],140:[456],141:[190,245,191],142:[195,1431,196,1432,196,1433,197],143:[99],144:[309,261,310],145:[248],146:[423,3347,423,3348,423],147:[409,1490,409,1491,409,1491,409],148:[478],149:[507],150:[419,1849,419,1850,419,1850,420],151:[227,276,228],152:[295,278,296,1636,297,1637,298],153:[415],154:[454,2040,455],155:[143],156:[291],157:[329],158:[330],159:[558],160:[392],162:[463,305,462],163:[520],164:[460],166:[222],167:[81,328,80,3109,79,3110,82],168:[323],169:[324],170:[271],171:[140],172:[192],173:[174],176:[434],177:[436,1486,436,1487,436,2053,436],180:[377,379,378],182:[543],183:[489],184:[538],185:[467],186:[491],187:[490],188:[523],189:[461],190:[481],191:[476],192:[198],194:[122,421,126,422,123],195:[129,426,124],196:[125],197:[127,434,128],198:[342],199:[257,443,262,444,258,445,258],200:[266,449,261],201:[315],202:[313,454,263,456,265],203:[264,457,259,459,260],204:[183],205:[141],206:[193,466,194],207:[269],208:[167],209:[180,479,181,480,280,1708,181],210:[368],211:[201,483,202],212:[182],213:[171,490,170],214:[163,491,164,492,164,493,165],215:[278,1711,178,1712,179],216:[158],217:[176,506,176,507,176,512,279],218:[270],219:[75,514,73,515,76,3022,77],220:[74,1460,78],221:[299,518,372,520,371],222:[357,522,358,1899,359],223:[135,525,136,526,136,3133,135],224:[130],225:[293],226:[217],227:[110,531,109],228:[356],229:[284],230:[281,535,282,536,283],231:[198,541,198,543,198,543,199],232:[233],233:[347,548,348],234:[142],235:[159],236:[331],237:[334],238:[333],239:[330],240:[169],241:[524],242:[437],243:[475],244:[474],245:[473],246:[486],247:[463],249:[443],250:[418,2111,542],251:[521],252:[177,621,175],253:[218,635,200],254:[230,641,231,643,232],255:[327,647,150],256:[244],257:[90],258:[87,3027,87,3028,88,3028,88],259:[513],260:[505],261:[243],262:[504],263:[246],264:[509],266:[249],267:[515],268:[247],269:[241],270:[381],271:[221],272:[503],273:[219],274:[501],275:[416],276:[516,1488,516,1489,555,1488,516,1489,555],277:[539],278:[390,1484,390,1485,391,1485,391],280:[345],281:[214],282:[374],283:[425],284:[429],285:[428],286:[427],287:[426],288:[393],289:[426],291:[432],292:[433],293:[394,1019,394,1020,394,1021,394,1023,394,1024,394,1025,394,1026,395],294:[431],295:[431],297:[430],298:[424],299:[396,1076,396,1078,396,1079,396,1080,396,1082,396,1083,397,2077,396],300:[398],301:[376],302:[406],303:[406],304:[406],305:[407],306:[317],307:[319],308:[316],309:[251],310:[251],311:[251],312:[322],313:[370],314:[138],315:[100],316:[68],317:[343,1398,343,1399,343,1400,343,1401,343,1403,343,1404,343,1740,344],318:[101],319:[321],320:[421,1843,421,1844,449,1843,421,1844,408],321:[386],322:[522],323:[522],324:[522],325:[275],326:[275],327:[275],328:[207],329:[229],330:[457],331:[131],332:[495],333:[541],336:[435],338:[535],339:[531],340:[391],341:[436],342:[555],343:[409],344:[115],345:[84],346:[302],347:[300],348:[365],349:[303],350:[384,3126,384,3127,385,3126,384,3127,385],351:[517,2069,518,2070,517,2069,518,2070,517],352:[226],353:[147],354:[113],355:[205],356:[212],357:[224],358:[206],359:[494],360:[316],361:[214],362:[510],363:[510],364:[525],365:[160,1613,162,1614,162,1615,161],366:[253],367:[305,1618,305,1619,305,1619,307],368:[305],369:[145],370:[498,3115,498,3116,500,3115,498,3116,500],371:[497,3331,497,3332,497],372:[151,1622,151,1623,151],373:[336],374:[318],375:[453],376:[480],377:[422],379:[346],380:[245],381:[204],382:[235],383:[187,1733,189,1734,188],384:[285,1742,286],385:[274],386:[482],387:[483],388:[405],389:[544],390:[511],391:[506,1805,410],392:[459],393:[508],394:[341,1824,341,1825,273],395:[536],396:[16],397:[149],398:[255],399:[276,1837,276,1838,211,1837,276,1838,211],400:[211],401:[314],402:[238,3117,238,3118,148,3118,148],403:[215,2058,215,2059,203,2058,215,2059,203],404:[213,3329,213,3330,213],405:[216],406:[311],407:[561,1841,561,1842,493,1841,561,1842,493],408:[449],409:[529],410:[527],411:[419],413:[412,3333,412,3334,412],414:[557,1853,557,1854,557],415:[557],416:[534],417:[302],418:[203],419:[209],420:[407],421:[492],422:[236],423:[355],425:[184,1879,184,1880,185,1987,185],426:[9],427:[14],428:[559],429:[463],430:[467],431:[461],432:[443],433:[447],434:[5],435:[8],436:[11],437:[6],438:[13],439:[12],440:[546],441:[478],442:[449],443:[3],444:[15],445:[10],446:[208],447:[537],448:[519],449:[417],450:[338,1917,339,1920,340],451:[325],452:[556],453:[399,1949,400],454:[225],455:[351,1960,353,1961,352],456:[426],457:[468],458:[234,1971,237],459:[226,1975,226,1976,226],460:[226],461:[326],462:[562],463:[316],465:[320],466:[292],467:[496],468:[4],469:[7],470:[436],471:[354],472:[562],473:[514],474:[184],475:[242],476:[267],477:[155],478:[152],479:[332],480:[166],481:[1],482:[11],483:[11],484:[0],485:[570],486:[139],487:[335],488:[2],489:[457],490:[573],491:[567],492:[569],493:[568],494:[564],495:[572],496:[566],497:[565],498:[19,2196,20],499:[55,2159,56,2161,56],500:[64],501:[65],502:[467],503:[38],504:[52],505:[37],506:[5],507:[34],508:[47],509:[59,2208,60],510:[40],511:[39],512:[36],513:[30,2138,30,2140,5,2141,8,2138,30,2140,23,2141,8],514:[8],515:[33,2142,33,2143,34,2144,67,2142,33,2143,34,2144,67],516:[67],517:[21,2145,21,2146,66,2145,21,2146,66],518:[66],519:[43,2147,43,2148,43,2149,57,2147,43,2148,31,2149,57],520:[43],521:[57],522:[48,2150,48,2151,25,2152,51,2150,48,2151,25,2152,51],523:[25],524:[51],525:[22,2162,22,2163,29,2164,58,2162,22,2163,29,2164,58],526:[29],527:[58],528:[35,2165,35,2166,53,2167,54,2165,35,2166,53,2167,54],529:[53],530:[54],531:[61],532:[17],533:[41,2168,41,2169,574,2216,42,2168,41,2169,24,2216,42],534:[574],535:[27],536:[18],537:[14],538:[63,2172,63,2173,62],539:[32],540:[49],541:[26],542:[46,2177,46,2178,45,2179,44],543:[50],544:[42],545:[28],602:[120],604:[106,3062,106,3063,287,3062,106,3063,105],610:[288],611:[88],612:[71,3029,71,3030,70,3037,69,3029,71,3030,70,3037,69],613:[70],615:[121,3033,72],616:[69],622:[306],623:[85],624:[95,3052,95,3053,96,3052,95,3053,96],625:[96],626:[277],627:[112,3060,118,3061,119],628:[137],629:[287],632:[98],633:[111],634:[94],635:[83],636:[97,3113,97,3114,97,3113,97,3114,86],637:[97],638:[500],639:[148],640:[360],644:[385],645:[367],701:[413],702:[102],703:[329],704:[213],705:[497],706:[412],707:[499],708:[423],710:[571],711:[563],713:[562],718:[21],719:[493]},bw=xw,yw=Object.assign({"./unit-label-assets/LabelIcon_AimShoot.png":aw,"./unit-label-assets/LabelIcon_AmmoLoad.png":ow,"./unit-label-assets/LabelIcon_Mobility.png":lw,"./unit-label-assets/LabelIcon_Optics.png":cw,"./unit-label-assets/LabelIcon_Radar.png":uw,"./unit-label-assets/Label_BG.png":hw,"./unit-label-assets/Label_Border.png":dw,"./unit-label-assets/Label_HP_Bg.png":fw,"./unit-label-assets/Label_HP_Outline.png":pw,"./unit-label-assets/Label_HP_Progress.png":mw,"./unit-label-assets/Label_StressGlow.png":gw,"./unit-label-assets/Label_SupplyIcon.png":_w});function Mw(i){const e=bw[i.unit];if(!e)return-1;for(let t=e.length-2;t>=1;t-=2)if(i.options?.includes(e[t]))return e[t+1];return e[0]}const nm=["LabelIcon_AimShoot","LabelIcon_AmmoLoad","LabelIcon_Optics","LabelIcon_Mobility"],Sw=["LabelIcon_Radar","Label_BG","Label_Border","Label_SupplyIcon","Label_HP_Bg","Label_HP_Outline","Label_HP_Progress","Label_StressGlow",...nm,"units"],ww=[void 0,"#ffc04d","#ff5551"],lf=["","#ffd170","#ff605f"],Ri=.9,za=.9,Tw=.5,Aw=3.6;function cf(i,e){return i.left<e.right&&i.right>e.left&&i.top<e.bottom&&i.bottom>e.top}class Ew{constructor(e){this.invalidate=e,this.canvas.className="rv-game-labels",this.canvas.style.opacity=String(this.opacity),this.canvas.hidden=!0}invalidate;canvas=document.createElement("canvas");ctx=this.canvas.getContext("2d");exportCtx;art=new Map;tints=new Map;visible=[];position=new D;images=new Set;requested=new Set;opacity=za;pulsing=!1;autoHide=!1;get opacityFraction(){return this.opacity/za}async ready(){this.load(),await Promise.all([...this.images].map(e=>e.decode()))}setOpacity(e){this.opacity=za*e,this.canvas.style.opacity=String(this.opacity),this.opacity===0&&this.hide(),this.invalidate()}load(){for(const e of Sw){if(this.requested.has(e))continue;this.requested.add(e);const t=new Image;this.images.add(t),t.onload=()=>{this.art.set(e,t),this.invalidate()},t.src=e==="units"?vw:yw[`./unit-label-assets/${e}.png`]}}sprite(e,t){const n=this.art.get(e);if(!n||!t)return n;const s=e+t;let r=this.tints.get(s);if(!r){r=document.createElement("canvas"),r.width=n.width,r.height=n.height;const a=r.getContext("2d");a.drawImage(n,0,0),a.globalCompositeOperation="source-in",a.fillStyle=t,a.fillRect(0,0,n.width,n.height),this.tints.set(s,r)}return r}hide(){this.visible=[],this.pulsing=!1,this.canvas.hidden=!0}pick(e,t){return this.visible.find(n=>e>=n.left&&e<=n.right&&t>=n.top&&t<=n.bottom)?.entity.id??null}showsSupplyTitle(e){return this.visible.some(t=>t.entity.id===e&&t.supplyTitle!==void 0)}show(e,t){if(this.opacity===0)return;this.canvas.hidden=!1;const{shown:n,pulsing:s}=this.render(this.ctx,e,t);this.visible=n,this.pulsing=s}drawVideo(e,t){this.opacity!==0&&(this.exportCtx??=document.createElement("canvas").getContext("2d"),this.render(this.exportCtx,t,[]),e.save(),e.globalAlpha*=this.opacity,e.shadowBlur=0,e.drawImage(this.exportCtx.canvas,0,0,t.stage.width,t.stage.height),e.restore())}render(e,t,n){const{stage:s,units:r,supplies:a,scene:o,time:l,animationTime:c,styles:u}=t;this.load();const h=s.pixelRatio.value,d=Math.round(s.width*h),p=Math.round(s.height*h);(e.canvas.width!==d||e.canvas.height!==p)&&(e.canvas.width=d,e.canvas.height=p),e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,d,p),e.setTransform(h,0,0,h,0,0);const f=[];e.save(),e.shadowBlur=0,e.font='600 11px "Segoe UI", sans-serif';const _=y=>y.left>=0&&y.right<=s.width&&y.top>=0&&y.bottom<=s.height&&!n.some(x=>cf(x,y));for(const y of r.anchors()){const x=o.byId.get(y.id);if(!x||x.death!==null&&l>=x.death)continue;const S=s.toScreen(this.position.set(y.x,y.y,y.z));if(!S)continue;const T=Math.round(S.x),v=Math.round(S.y)-8,M=x.id===r.selected,N=Ri*Math.max(M?48:30,Math.min(75,e.measureText(x.name).width/2+3)),L=Fr(x,l)==="on",C=T+Math.max(N,L?40*Ri:0),U={entity:x,selected:M,x:T,y:v,radarOn:L,scale:Ri,left:T-N,right:C,top:v-Ri*(M?73:58),bottom:v};_(U)&&f.push(U)}for(const{data:y,anchor:x}of a.visibleEntries()){const S=s.toScreen(x);if(!S)continue;const T=y.id===r.selected,v=Math.min(Ri,Math.max(.45,1.5/s.worldPerPixel)),M=Math.round(S.x),N=Math.round(S.y+25*v),L={entity:y,selected:T,x:M,y:N,scale:v,left:M-28*v,right:M+28*v,top:N-44*v,bottom:N};if(!_(L))continue;const C=T||y.id===r.hovered?wf(y,l):null;if(C){const U=(e.measureText(C).width/2+3)*Ri,P=Math.max(U,Math.min(s.width-U,M));for(const A of[L.top-6,L.bottom+20]){const F={left:P-U,right:P+U,top:A-14,bottom:A};if(_(F)){L.supplyTitle={text:C,x:P,y:A},L.left=Math.min(L.left,F.left),L.right=Math.max(L.right,F.right),L.top=Math.min(L.top,F.top),L.bottom=Math.max(L.bottom,A);break}}}f.push(L)}const m=y=>y.selected?2:y.entity.id===r.hovered?1:0;f.sort((y,x)=>m(x)-m(y)||y.entity.id-x.entity.id);const g=[];let b=!1;for(const y of f)(!this.autoHide||!g.some(x=>cf(x,y)))&&g.push(y);for(let y=g.length-1;y>=0;y--){const x=g[y];this.paint(e,x,l,c,u)&&(b=!0)}return e.restore(),{shown:g,pulsing:b}}paint(e,t,n,s,r){const{entity:a,selected:o,x:l,y:c,scale:u}=t,h="player"in a?r.get(a.player)?.color??"#ddd":o?"#fff":"#bcc6ce";e.save(),e.translate(l,c),e.scale(u,u);const d=(x,S,T,v,M,N)=>{const L=this.sprite(x,N);L&&e.drawImage(L,S,T,v,M)};e.save(),e.globalAlpha=Tw/za,d("Label_BG",-28,-44,56,44),e.restore(),d("Label_Border",-28,-44,56,44,h);const p=(x,S,T)=>{e.textAlign="center",e.textBaseline="bottom",e.lineJoin="round",e.lineWidth=3,e.strokeStyle="#111820",e.strokeText(x,0,S,146),e.fillStyle=T,e.fillText(x,0,S,146)};if(!("unit"in a))return d("Label_SupplyIcon",-20,-36,40,6320/292),t.supplyTitle&&(e.translate((t.supplyTitle.x-l)/u,(t.supplyTitle.y-c)/u),e.scale(Ri/u,Ri/u),p(t.supplyTitle.text,0,"#fff")),e.restore(),!1;t.radarOn&&d("LabelIcon_Radar",28,-27.5,12,12,"#00ff66");const f=a,_=Mf(f.status,f.foot,n),m=_.stressLevel;if(m){e.save();const x=(s-f.born)*2*Math.PI/Aw;e.globalAlpha=.55+.45*Math.cos(x),d("Label_StressGlow",-27,-38,54,24,lf[m]),e.restore()}const g=this.art.get("units"),b=Mw(f);if(g&&b>=0&&e.drawImage(g,b%16*104,Math.floor(b/16)*54,104,54,-23.5,-37.5,47,24),_.health!=null&&_.maxHealth){d("Label_HP_Bg",-25,-43,50,4);const x=Math.min(1,Math.max(0,_.health/_.maxHealth));e.save(),e.beginPath(),e.rect(-25,-43,50*x,4),e.clip(),d("Label_HP_Progress",-25,-43,50,4,h),e.restore(),d("Label_HP_Outline",-25,-43,50,4,h)}const y=_.components;if(y&&nm.forEach((x,S)=>{const T=ww[y[S+1]];T&&d(x,[-29,-18,6,17][S],S===0||S===3?-18:-13,12,12,T)}),p(f.name,-44,"#fff"),o){const x=_.health==null?le("血量未知"):`${Math.round(_.health*10)/10}/${_.maxHealth??"?"} HP`,S=m!==null?` · ${le(yf[m])}`:_.stressImmune?" · "+le("不受压制"):"";p(x+S,-58,m?lf[m]:"#dce8ec")}return e.restore(),!!m}}const uf=75;function hf(i){return new bt({uniforms:{uActive:{value:Number(i)},uTime:{value:0}},vertexShader:`
      varying vec2 point;
      void main() {
        point = 2.0 * uv - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform float uActive, uTime;
      varying vec2 point;
      void main() {
        float r = length(point);
        float aa = clamp(fwidth(r), 0.003, 0.09);
        float band = max(0.036, aa * 1.3);
        float outer = 1.0 - smoothstep(1.0 - aa, 1.0, r);
        float rim = smoothstep(1.0 - band - aa, 1.0 - band, r) * outer;
        float halo = smoothstep(1.0 - band - 0.045, 1.0 - band, r) * outer;
        float phase = atan(point.y, point.x) - uTime * 3.14159;
        float sweep = pow(0.5 + 0.5 * cos(phase), 7.0) * uActive;
        float opacity = 0.85 * (rim * (0.56 + 0.12 * uActive) + halo * sweep * 0.32);
        if (opacity < 0.001) discard;
        vec3 color = mix(vec3(0.57, 0.60, 0.63), vec3(1.0, 0.59, 0.035), uActive);
        gl_FragColor = vec4(mix(color, vec3(1.0, 0.92, 0.48), sweep), opacity);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}class Rw{root=new bn;idle=hf(!1);consuming=hf(!0);entries=[];blasts=[];raycaster=new _p;pointer=new be;hits=[];constructor(e){e.add(this.root)}build(e,t,n){this.clear(),this.blasts=t.map(({t:s,x:r,z:a,airY:o})=>({t:s,position:new D(r,o??n(r,a),a)})).sort((s,r)=>s.t-r.t);for(const s of e){const r=new Dn(uf*2,uf*2,10,10).rotateX(-Math.PI/2),a=r.getAttribute("position");for(let l=0;l<a.count;l++)a.setY(l,n(s.x+a.getX(l),s.z+a.getZ(l))+1.6);const o=new wt(r,this.idle);o.position.set(s.x,0,s.z),o.visible=!1,this.root.add(o),this.entries.push({data:s,disc:o,anchor:new D(s.x,n(s.x,s.z)+3,s.z)})}}draw(e,t,n){if(this.root.visible=t,!!t){for(let s=ns(this.blasts,e-Fc,r=>r.t);s<this.blasts.length&&this.blasts[s].t<=e;s++){const r=this.blasts[s];n.supplyExplosion(r.position,e-r.t)}this.consuming.uniforms.uTime.value=e;for(const{data:s,disc:r}of this.entries){if(r.visible=e>=s.born&&e<(s.end??1/0),!r.visible)continue;const a=s.active[ns(s.active,e,o=>o[1])];r.material=a&&a[0]<=e&&e<a[1]?this.consuming:this.idle}}}*visibleEntries(){if(this.root.visible)for(const e of this.entries)e.disc.visible&&(yield e)}pick(e,t,n){this.pointer.set(t/e.width*2-1,1-n/e.height*2),this.raycaster.setFromCamera(this.pointer,e.camera);let s=1/0,r=null;for(const{data:a,disc:o}of this.visibleEntries()){this.hits.length=0,this.raycaster.intersectObject(o,!1,this.hits);const l=this.hits[0]?.uv;if(!l)continue;const c=(2*l.x-1)**2+(2*l.y-1)**2;c<=1&&c<s&&(r=a.id,s=c)}return r}clear(){for(const{disc:e}of this.entries)e.geometry.dispose();this.entries=[],this.blasts=[],this.root.clear()}dispose(){this.clear(),this.root.removeFromParent(),this.idle.dispose(),this.consuming.dispose()}}function Cw(i){const e=Math.min(1,1920/Math.max(i.width,i.height)),t=n=>Math.max(2,2*Math.round(n*e/2));return[{label:"自动（当前画面）",width:t(i.width),height:t(i.height)},{label:"720p",width:1280,height:720},{label:"1080p",width:1920,height:1080},{label:"1440p",width:2560,height:1440},{label:"4K（2160p）",width:3840,height:2160}]}function _r(i){const e=Math.round(i*1e3),t=Math.floor(e/6e4),n=String(Math.floor(e/1e3)%60).padStart(2,"0"),s=String(e%1e3).padStart(3,"0").replace(/0+$/,"");return`${t}:${n}${s?"."+s:""}`}function df(i){const e=i.trim();if(/^\d+(?:\.\d{1,3})?$/.test(e))return Number(e);const t=/^(\d+):([0-5]\d(?:\.\d{1,3})?)$/.exec(e);return t?Number(t[1])*60+Number(t[2]):NaN}function Lw(i){const e=document.createElement("dialog");e.className="rv-export-dialog",e.setAttribute("aria-label","导出回放视频"),e.innerHTML=`<form>
    <h3>导出回放视频</h3>
    <p>使用当前镜头、投影与图层。时间可填分:秒或秒数。</p>
    <fieldset>
      <label>开始时间<input name="start" type="text" autocomplete="off" required></label>
      <label>结束时间<input name="end" type="text" autocomplete="off" required></label>
      <label>导出倍速<select name="speed"></select></label>
      <label>帧率<select name="fps"><option>30</option><option>60</option></select></label>
      <label>分辨率<select name="resolution"></select></label>
      <label class="rv-caption-switch"><input type="checkbox" name="captions">击毁报幕</label>
    </fieldset>
    <fieldset class="rv-video-preview" aria-label="视频预览">
      <canvas aria-label="视频预览画面"></canvas>
      <div class="rv-preview-transport">
        <button type="button" aria-label="播放预览">${tm}</button>
        <input type="range" step="any" aria-label="预览进度">
        <time></time>
      </div>
    </fieldset>
    <p class="rv-export-status" role="status"></p>
    <progress max="1" value="0" aria-label="视频导出进度" hidden></progress>
    <div class="rv-export-actions">
      <button type="button">关闭</button><button type="submit">生成视频</button><a hidden>保存 MP4</a>
    </div>
  </form>`,Ar(e);const t=e.querySelector("form"),n=t.querySelector("fieldset"),s=t.elements.namedItem("start"),r=t.elements.namedItem("end"),a=t.elements.namedItem("speed"),o=t.elements.namedItem("fps"),l=t.elements.namedItem("resolution"),c=t.elements.namedItem("captions");c.checked=i.captions;const u=t.querySelector(".rv-video-preview"),h=K1(u,i.capture),d=Cw(i.canvasSize);for(const[C,U]of d.entries()){const P=new Option("",C===0?"auto":String(U.height));Pt(P,()=>Vn(U.label)),l.add(P)}const p=t.querySelector('[role="status"]'),f=t.querySelector("progress"),_=t.querySelector('.rv-export-actions [type="button"]'),m=t.querySelector('[type="submit"]'),g=t.querySelector("a"),b=Math.floor(i.duration*1e3)/1e3,y=Math.round(i.time*1e3)/1e3,x=y>=b?Math.max(0,b-30):y;s.value=_r(x),r.value=_r(Math.min(b,x+30));for(const C of i.speeds)a.add(new Option(`${C}×`,String(C)));a.value=String(i.speed);let S=null,T="",v=null;const M=()=>{T&&URL.revokeObjectURL(T),T="",g.removeAttribute("href"),g.hidden=!0};function N(){M();const C=df(s.value),U=df(r.value),P=Number.isFinite(C)&&U>C&&U<=b;m.disabled=!P,m.hidden=!1;const A=d[l.selectedIndex],F=Number(a.value);v=P?{start:C,end:U,speed:F,fps:o.value==="60"?60:em,size:A,captions:c.checked}:null,h.update(v),Pt(p,()=>P?le("成片 {0} · {1} × {2} · {3} fps · MP4",_r((U-C)/F),A.width,A.height,o.value):le("请在 0:00 至 {0} 之间选择时间，结束须晚于开始。",_r(b)))}function L(){e.isConnected&&(S?.abort(),h.pause(),M(),e.close(),e.remove(),i.onClose())}return n.oninput=N,t.onsubmit=async C=>{if(C.preventDefault(),S||T||m.disabled||!v)return;const U=v,P=U.size;h.pause();const A=S=new AbortController;u.disabled=n.disabled=m.disabled=!0,Pt(_,()=>le("取消导出")),f.value=0,f.hidden=!1,Pt(p,()=>le("正在准备视频编码…"));try{const{encodeClip:F}=await Ys(async()=>{const{encodeClip:te}=await import("./video-encoder-Dm2MjnNM.js");return{encodeClip:te}},[],import.meta.url);A.signal.throwIfAborted();const k=i.capture(P);A.signal.addEventListener("abort",k.end,{once:!0});let H;try{H=await F(U,A.signal,(te,q)=>k.draw(te,q,U.captions,(q-U.start)/U.speed),te=>{A.signal.aborted||(f.value=te,Pt(p,()=>le("正在导出 {0}%",Math.floor(te*100))))})}finally{A.signal.removeEventListener("abort",k.end),A.signal.aborted||k.end()}A.signal.throwIfAborted(),T=URL.createObjectURL(H),g.href=T,g.download=`replay-${i.match}_${U.start}-${U.end}_${U.speed}x_${P.width}x${P.height}.mp4`,g.hidden=!1,m.hidden=!0,Pt(p,()=>le("视频已就绪 · {0} × {1} · {2}",P.width,P.height,_r((U.end-U.start)/U.speed))),g.focus()}catch(F){A.signal.aborted||Pt(p,()=>le("导出失败：{0}",F instanceof Error?F.message:String(F)))}finally{S=null,u.disabled=n.disabled=m.disabled=!1,f.hidden=!0,Pt(_,()=>le("关闭"))}},_.onclick=L,e.oncancel=C=>{C.preventDefault(),L()},i.host.append(e),e.showModal(),N(),L}function Pw(i,e,t,n){const s=Math.max(1,e.duration),r=Math.max(1,Math.min(100,Math.ceil(s/10),Math.floor(i.clientWidth/12))),a=Array.from({length:r},()=>[]);for(const p of e.deaths){const f=p[0];f>=0&&f<=s&&a[Math.min(r-1,Math.floor(f/s*r))].push(p)}const o=Math.max(1,...a.map(p=>p.length)),l=document.createElement("div");l.className="rv-death-popover",l.setAttribute("role","group");const c=[];let u=null;function h(){u?.setAttribute("aria-expanded","false"),u=null,l.remove()}const d=p=>{const f=e.byId.get(p),_=document.createElement("span");_.textContent=f?.name||(p?le("单位 #{0}",p):le("击毁者未知")),_.title=f?`${f.name} · #${p}`:_.textContent;const m=f&&t.get(f.player)?.color;return m&&(_.style.color=m),_};a.forEach((p,f)=>{if(!p.length)return;const _=document.createElement("div");_.className="rv-death-bin",_.style.left=`${f/r*100}%`,_.style.width=`${100/r}%`;const m=document.createElement("button");m.type="button",m.className="rv-death",m.style.setProperty("--bar-height",`${Math.max(9,p.length/o*100)}%`);const g=le("{0}–{1} · {2} 次摧毁",hn(f*s/r),hn((f+1)*s/r),p.length);m.setAttribute("aria-label",g+le("，跳至首个事件")),m.setAttribute("aria-expanded","false"),m.tabIndex=c.length?-1:0,c.push(m),_.append(m),i.append(_);function b(){if(u===m)return;h(),u=m,m.setAttribute("aria-expanded","true");const y=document.createElement("strong");y.textContent=g,l.setAttribute("aria-label",g);const x=document.createElement("div");x.className="rv-death-list";for(const[M,N,L]of p){const C=document.createElement("button");C.type="button";const U=document.createElement("time");U.textContent=hn(M);const P=document.createElement("span");P.textContent="›",P.setAttribute("aria-label",le("击毁")),C.append(U,d(N),P,d(L)),C.onclick=()=>n(M),x.append(C)}l.replaceChildren(y,x),_.append(l);const S=i.closest(".rv").getBoundingClientRect(),T=_.getBoundingClientRect(),v=Math.min(S.right-l.offsetWidth-6,Math.max(S.left+6,T.left+(T.width-l.offsetWidth)/2));l.style.left=`${v-T.left}px`}_.onpointerenter=b,_.onpointerleave=()=>{u===m&&!l.contains(document.activeElement)&&h()},_.addEventListener("focusout",y=>{u===m&&!_.contains(y.relatedTarget)&&h()}),m.onfocus=()=>{for(const y of c)y.tabIndex=y===m?0:-1;b()},m.onclick=()=>{b(),n(p[0][0])},_.onkeydown=y=>{if(y.key==="Escape")m.focus(),h();else if(y.target===m&&(y.key==="ArrowLeft"||y.key==="ArrowRight")){const x=c.indexOf(m)+(y.key==="ArrowLeft"?-1:1);c[Math.max(0,Math.min(c.length-1,x))].focus()}else if(y.target===m&&y.key==="ArrowDown")b(),l.querySelector("button")?.focus();else return;y.preventDefault(),y.stopPropagation()}})}const Iw={font:'"Segoe UI", "Microsoft YaHei UI", "PingFang SC", system-ui, sans-serif',ground:"#030915",fg:"#e2f4ff",soft:"#8eaec4"},Fl=[.5,1,2,4,8,16,32],ff=.76,Uw=700,Dw=200,pf=(i,e)=>(1-Math.max(0,Math.min(1,i/e)))**3,Ge=(i,e="",t="")=>{const n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n};function Bl(i,e,t){const n=Ge("label","rv-option-row",i),s=Ge("input");Object.assign(s,{type:"range",min:"0",max:"100",step:"1",value:String(e)}),s.setAttribute("aria-label",i);const r=Ge("span","rv-amount",e+"%");return s.setAttribute("aria-valuetext",r.textContent),s.oninput=()=>{r.textContent=s.value+"%",s.setAttribute("aria-valuetext",r.textContent),t(s.valueAsNumber/100)},n.append(s,r),n}class Nw{constructor(e,t){this.options=t,this.theme=t.theme??_i,this.root=Ge("div","rv");const n=Ge("div","rv-scene");n.tabIndex=0,n.setAttribute("aria-label","对局回放画面");const s=Ge("div","rv-stage"),r=Ge("div","rv-camera-tools");r.setAttribute("role","group"),r.setAttribute("aria-label","视角操作");const a=Ge("button","rv-touch-rotate","单指旋转");a.type="button",a.setAttribute("aria-pressed","false"),a.title="切换单指拖动方式，旋转时上下拖动可调整俯仰",a.onclick=()=>a.setAttribute("aria-pressed",String(a.getAttribute("aria-pressed")!=="true"));const o=Ge("button","","回到总览");o.type="button",o.onclick=()=>{this.resetOverview()},r.append(a,o);const l=Ge("div","rv-labels");l.setAttribute("aria-hidden","true");const c=Ge("div","rv-unit-label");c.hidden=!0,l.append(this.badges.canvas,c);const u=Ge("div","rv-title"),h=Ge("p"),d=Ge("div","rv-map");d.setAttribute("role","heading"),d.setAttribute("aria-level","3");const p=Ge("span"),f=Ge("div","rv-unit-radar");f.hidden=!0,u.append(h,d,p,f);const _=Ge("div","rv-legend"),m=Ge("div","rv-follow");m.hidden=!0;const g=Ge("strong");g.setAttribute("role","status");const b=Ge("button","","×");b.type="button",b.title="停止跟随",b.setAttribute("aria-label",b.title),b.onclick=()=>{this.stopFollowing(),n.focus({preventScroll:!0})},m.append(Ge("span","","跟随中"),g,b);const y=Ge("div","rv-readouts"),x=Ge("div","rv-team-controls");x.append(this.fullscreenButton(),_),y.append(x,m);const S=Ge("canvas","rv-caption");S.setAttribute("role","img"),S.hidden=!0;const T=Ge("p","rv-status");T.setAttribute("role","status");const v=Ge("div","rv-empty",t.emptyText??""),M=Ge("div","rv-footer");M.append(T,S,y),n.append(s,l,u,r,M,v);const N=Ge("div","rv-transport"),L=Ge("button","rv-play");L.type="button",bo(L,!1),L.setAttribute("aria-label","播放");const C=Ge("time","rv-clock","00:00"),U=Ge("span","rv-end","/ 00:00"),P=Ge("select","rv-speed");P.setAttribute("aria-label","播放倍速");for(const z of Fl)P.add(new Option(`${z}×`,String(z)));P.value=String(this.speed);const A=Ge("div","rv-timeline"),F=Ge("div","rv-pins"),k=Ge("input","rv-seek");Object.assign(k,{type:"range",min:"0",max:"0",step:"0.05",value:"0"}),k.setAttribute("aria-label","比赛时间"),A.append(F,k);const H=Ge("button","rv-export-open","导出视频");H.type="button",H.onclick=()=>{this.trailContainer||this.openExport()},this.trailBack.type="button",this.trailBack.onclick=()=>{const z=this.trailOpener;this.closeTrailMap(),(z?.isConnected?z:n).focus({preventScroll:!0})},N.append(this.trailBack,L,C,U,P,A,this.volumeControl(),H),this.root.append(n,N),e.append(this.root),this.el={scene:n,labels:l,hover:c,kicker:h,title:d,note:p,radar:f,legend:_,caption:S,status:T,empty:v,play:L,exportButton:H,clock:C,end:U,speed:P,pins:F,seek:k,follow:m,followName:g};const te=new ResizeObserver(()=>this.buildPins());te.observe(F),this.disposers.push(()=>te.disconnect()),this.stage=new G1(s,this.theme),this.mountOptions();const q=this.stage.pixelRatio;this.units=new W1(this.stage.scene,this.theme,q),this.trails=new TS(this.stage.scene,6e4),this.projectiles=new wS(this.stage.scene,this.units.light,this.theme),this.effects=new cS(this.stage.scene,this.theme,q),this.zones=new B1(this.stage.scene,this.theme),this.supplies=new Rw(this.stage.scene),this.stage.onFrame=z=>this.frame(z),this.stage.afterFrame=()=>{this.updateTransport(),this.onFrameRender?.()},this.stage.attachControls({panOnDrag:z=>z==="touch"&&a.getAttribute("aria-pressed")!=="true",onZoom:(z,oe,ge)=>this.zoomOnUnit(z,oe,ge),onPanStart:()=>this.stopFollowing(),onHover:(z,oe)=>{this.pointer={x:z,y:oe},this.stage.invalidate()},onLeave:()=>{this.pointer=null,this.units.hovered!==null&&(this.units.hovered=null,this.stage.invalidate())},onClick:(z,oe,ge)=>{if(!this.match)return;const Te=this.pickEntity(z,oe,ge==="touch"?18:10);Te!==null&&Te!==this.units.selected&&this.auditionSound("select"),this.select(Te)}}),s.addEventListener("pointerdown",()=>n.focus({preventScroll:!0}));const X=()=>{this.audio.stop(),this.skipAudioTick=!0};document.addEventListener("visibilitychange",X),this.disposers.push(()=>document.removeEventListener("visibilitychange",X)),L.onclick=()=>this.togglePlay(),P.onchange=()=>this.setSpeed(Number(P.value)),k.oninput=()=>this.seek(Number(k.value));const O=z=>{if(z.key==="Escape"&&document.fullscreenElement===this.root&&!z.defaultPrevented&&!this.closeExport&&!this.root.querySelector(":popover-open")){z.preventDefault(),document.exitFullscreen().catch(()=>this.setStatus("当前窗口无法退出全屏。"));return}if(this.closeExport||this.trailContainer||!this.match||z.altKey||z.ctrlKey||z.metaKey)return;const oe=z.target;oe.closest("input:not(.rv-seek),select,textarea,[contenteditable]")||(t.globalKeys?oe.closest("button"):!this.root.contains(oe))||oe.closest("button")&&z.code==="Space"||(z.code==="Space"&&(z.preventDefault(),this.togglePlay()),(z.key==="ArrowLeft"||z.key==="ArrowRight")&&(z.preventDefault(),this.seek(this.t+(z.key==="ArrowRight"?5:-5))))},Y=t.globalKeys?window:this.root;Y.addEventListener("keydown",O),this.disposers.push(()=>Y.removeEventListener("keydown",O));const _e=z=>{if(z.key!=="F1"||z.altKey||z.ctrlKey||z.metaKey||z.defaultPrevented||!this.match||!this.root.getClientRects().length||(z.preventDefault(),this.closeExport||this.trailContainer||z.repeat))return;this.root.classList.toggle("rv-ui-hidden")&&(this.root.querySelector("details[open]")?.removeAttribute("open"),n.focus({preventScroll:!0})),this.stage.invalidate()};window.addEventListener("keydown",_e),this.disposers.push(()=>window.removeEventListener("keydown",_e)),Ar(this.root),t.optionsHost&&Ar(t.optionsHost),t.projectionHost&&Ar(t.projectionHost),this.disposers.push(Ni(()=>{this.options.palette?this.refreshDisplayText():this.applyTheme()})),this.applyTheme(),this.showEmpty()}options;root;stage;layers={pads:!0,supplies:!0,trails:!0,shots:!0,bullets:!0,cover:!0,garrison:!0,focus:!0,captions:!0,unitLabels:!1,autoHideLabels:!1};onChange=null;onFrameRender=null;theme;cartography=null;lampHex=2985215;units;badges=new Ew(()=>this.stage.invalidate());trails;projectiles;effects;zones;supplies;terrain=null;map=null;mapIndex=null;match=null;audio=new nw;skipAudioTick=!1;styles=new Map;observerId=null;t=0;playing=!1;closeExport=null;speed=4;lastTick=0;feed=new DS;hud={...Iw};reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");trailBack=Ge("button","rv-trail-back","返回回放");trailOpener=null;trailContainer=null;trailMap=null;resumeAfterTrails=!1;pointer=null;follow=null;zoneTags=[];flickerTimer=0;loadToken=0;disposers=[];layerInputs=new Map;layerBranches=new Map;el;refreshDisplayText(){this.buildLegend(),this.buildPins(),this.stage.invalidate()}get scene(){return this.match?.scene??null}surfaceSnapshot(){if(!this.terrain)return null;const{bounds:e,height:t}=this.terrain,n=this.options.maps.replace(/\/?$/,"/");return{bounds:{...e},height:t,minimap:this.map?n+this.map.entry.slug+"/minimap.jpg":null}}get time(){return this.t}get observer(){return this.observerId}get isPlaying(){return this.playing}async load(e,t=null){this.closeTrailMap(!1),this.closeExport?.();const n=++this.loadToken;this.setPlaying(!1),this.setStatus("正在载入对局…");let s;try{s=Gm(e)}catch(c){throw this.setStatus(""),c}let r=null,a;try{[r]=await Promise.all([this.loadMap(s),this.feed.ready()])}catch(c){a=c instanceof Error?c:new Error(String(c))}if(n!==this.loadToken){r&&r!==this.map&&r.terrain.dispose();return}this.closeTrailMap(!1),this.closeExport?.(),this.useTerrain(r,s),r&&!s.zones.length&&(s.zones=R1(r.info,s.control,s.zoneCount)),this.match=new ES(s,{units:this.units,trails:this.trails,projectiles:this.projectiles,effects:this.effects,zones:this.zones,terrain:this.terrain});const o=this.match.position,l=this.terrain;this.audio.setScene(()=>rw(s,o,(c,u)=>l.height(c,u)),s.units),this.observerId=s.players.some(c=>c.id===t)?t:s.players[0]?.id??null,this.units.selected=null,this.units.hovered=null,this.zones.build(s.zones.map(c=>({id:c.uid,name:c.name,outline:c.outline})),this.terrain.height),this.supplies.build(s.supplies,s.supplyExplosions,this.terrain.height),this.buildZoneLabels(),this.t=0,this.el.seek.max=String(s.duration),this.el.end.textContent=`/ ${hn(s.duration)}`,Pt(this.el.kicker,()=>le("对局 #{0}",s.match)),Pt(this.el.title,()=>s.mapName||s.map||le("未知地图")),Pt(this.el.note,()=>le("{0} 名玩家 · {1} 个单位 · {2}",s.players.length,s.units.length,hn(s.duration))),this.el.empty.hidden=!0,this.root.classList.add("rv-loaded"),Pt(this.el.status,()=>r?"":a?le("地图资源载入失败（{0}），改用平地显示。",a.message):le("没有 {0} 的地图资源，改用平地显示。",s.map??le("这张地图"))),this.applyTheme(),this.resetOverview(),this.onChange?.()}clear(e=this.options.emptyText??""){this.closeTrailMap(!1),this.closeExport?.(),this.loadToken++,this.stopFollowing(),this.setPlaying(!1),this.match=null,this.audio.setScene(null),this.units.selected=this.units.hovered=null,this.zones.clear(),this.supplies.clear(),this.buildZoneLabels(),this.options.emptyText=e,this.showEmpty(),this.stage.invalidate(),this.onChange?.()}showEmpty(){Pt(this.el.empty,()=>Vn(this.options.emptyText??"")),this.el.empty.hidden=!this.el.empty.textContent,this.root.classList.remove("rv-loaded","rv-ui-hidden"),this.root.querySelector("details[open]")?.removeAttribute("open"),this.el.kicker.textContent="",this.el.title.textContent="",this.el.note.textContent="",this.el.end.textContent="/ 00:00",this.el.seek.max="0",this.el.pins.replaceChildren(),this.el.caption.hidden=!0,this.el.legend.replaceChildren()}setStatus(e){Pt(this.el.status,()=>Vn(e))}async loadMap(e){this.mapIndex??=L1(this.options.maps).catch(n=>{throw this.mapIndex=null,n});const t=P1(await this.mapIndex,e.map);return t?this.map?.entry.slug===t.slug?this.map:U1(this.options.maps,t,this.units.light,this.theme):null}useTerrain(e,t){e&&e===this.map||(this.cartography?.group.removeFromParent(),this.cartography?.dispose(),this.cartography=null,this.terrain?.root.removeFromParent(),this.terrain?.dispose(),this.map=e,this.terrain=e?.terrain??Ow(this.units.light,this.theme,t),this.terrain.setTheme(this.theme),this.terrain.setLampColor(this.lampHex),this.stage.scene.add(this.terrain.root),this.cartography=qM(this.terrain.bounds,this.terrain.height),this.cartography.setLampColor(this.lampHex),this.stage.scene.add(this.cartography.group))}setLampColor(e){this.lampHex=e,this.cartography?.setLampColor(e),this.terrain?.setLampColor(e),this.stage.invalidate()}panTo(e,t){this.terrain&&(this.stopFollowing(),this.stage.focus.set(e,this.terrain.height(e,t),t),this.stage.invalidate())}unitScreenAnchor(e){const t=this.units.anchor(e);if(t)return this.stage.toScreen(new D(t.x,t.y,t.z));if(this.layers.supplies&&this.terrain){const n=this.match?.scene.supplies.find(s=>s.id===e);if(n)return this.stage.toScreen(new D(n.x,this.terrain.height(n.x,n.z),n.z))}return null}setObserver(e){this.match?.scene.players.some(t=>t.id===e)&&(this.observerId=e,this.applyTheme(),this.onChange?.())}setLayer(e,t){this.layers[e]=t;const n=this.layerInputs.get(e);n&&(n.checked=t);const s=this.layerBranches.get(e);s&&(s.dataset.disabled=String(!t)),e==="unitLabels"&&!t&&this.badges.hide(),e==="supplies"&&!t&&(this.badges.hide(),this.match?.scene.supplies.some(r=>r.id===this.selected)&&this.select(null)),e==="autoHideLabels"&&(this.badges.autoHide=t),e==="focus"&&(t&&this.selected!==null&&this.startFollowing(this.selected),t||this.stopFollowing()),this.stage.invalidate()}mountOptions(){const e=Ge("div","rv-options"),t=(c,u,h="")=>{const d=Ge("label",h),p=Ge("span","rv-opt-label",u),f=Ge("input");return f.type="checkbox",f.checked=this.layers[c],f.onchange=()=>this.setLayer(c,f.checked),this.layerInputs.set(c,f),d.append(f,p),d},n=Ge("select");n.append(new Option("透视","perspective"),new Option("正交","orthographic")),n.onchange=()=>this.stage.setProjection(n.value);const s=Ge("label","rv-option-row rv-projection-row");if(s.append(Ge("span","rv-opt-label","投影方式"),n),this.options.optionsHost){for(const[p,f]of[["pads","脚下光斑"],["supplies","显示补给"],["trails","近期轨迹"],["shots","射弹与开火"],["focus","聚焦并跟随选中单位"]])e.append(t(p,f,"vis-row"));const c=Ge("div","vis-node");c.append(t("unitLabels","游戏单位标签","vis-row vis-parent"));const u=Ge("div","vis-children");u.dataset.parent="unitLabels",u.dataset.disabled=String(!this.layers.unitLabels),u.append(t("autoHideLabels","自动隐藏重叠标签","vis-row vis-branch"),Object.assign(Bl("标签不透明度",100,p=>this.badges.setOpacity(p)),{className:"rv-option-row vis-row vis-branch"})),this.layerBranches.set("unitLabels",u),c.append(u),e.append(c);const h=Ge("div","vis-node");h.append(t("captions","击毁报幕","vis-row vis-parent"));const d=Ge("div","vis-children");d.dataset.parent="captions",d.dataset.disabled=String(!this.layers.captions),d.append(Object.assign(this.captionControl("sizePercent","报幕大小"),{className:"rv-option-row vis-row vis-branch"}),Object.assign(this.captionControl("opacityPercent","报幕不透明度"),{className:"rv-option-row vis-row vis-branch"})),this.layerBranches.set("captions",d),h.append(d),e.append(h),this.options.projectionHost?(this.options.projectionHost.append(s),this.disposers.push(()=>s.remove())):e.append(s),this.options.optionsHost.append(e),this.disposers.push(()=>e.remove());return}for(const[c,u]of[["pads","脚下光斑"],["supplies","显示补给"],["trails","近期轨迹"],["shots","射弹与开火"],["focus","聚焦并跟随选中单位"],["captions","击毁报幕"]])e.append(t(c,u));e.append(this.captionControl("sizePercent","报幕大小"),this.captionControl("opacityPercent","报幕不透明度")),e.append(s),e.append(t("unitLabels","游戏单位标签"),t("autoHideLabels","自动隐藏重叠标签"),Bl("标签不透明度",100,c=>this.badges.setOpacity(c)));const r=Ge("details","rv-menu"),a=Ge("summary");a.setAttribute("aria-label","选项"),a.title="选项";const o=Ge("button","rv-trail-action","预览轨迹图");o.type="button",o.onclick=()=>{r.open=!1,this.openTrailMap(a)},e.prepend(Ge("strong","","选项")),e.append(o),r.append(a,e),this.el.scene.append(r);const l=c=>{r.open&&!r.contains(c.target)&&(r.open=!1)};document.addEventListener("pointerdown",l),this.disposers.push(()=>document.removeEventListener("pointerdown",l)),r.onkeydown=c=>{c.key==="Escape"&&r.open&&(c.preventDefault(),r.open=!1,a.focus())}}captionControl(e,t){const n="bax.replay.caption."+e;try{const r=localStorage.getItem(n);r!==null&&/^\d{1,3}$/.test(r)&&Number(r)<=100&&(this.feed[e]=Number(r))}catch{}const s=Bl(t,this.feed[e],r=>{this.feed[e]=Math.round(r*100),this.stage.invalidate()});return s.addEventListener("change",()=>{try{localStorage.setItem(n,String(this.feed[e]))}catch{}}),s}trailColors(){return{teams:this.options.palette?.teams??this.theme.objective,styles:this.options.palette?.teamColorsOnly?void 0:this.styles}}async openTrailMap(e=document.activeElement instanceof HTMLElement?document.activeElement:null){if(!this.match||this.trailContainer)return;const t=Ge("div","rv-trail-container"),n=this.el.exportButton;this.trailContainer=t,this.trailOpener=e,this.el.scene.append(t),this.resumeAfterTrails=this.playing,this.setPlaying(!1),this.root.classList.remove("rv-ui-hidden"),this.root.classList.add("rv-trail-mode"),this.trailBack.focus({preventScroll:!0}),Pt(n,()=>le("导出轨迹图 PNG")),n.disabled=!0;try{const{mountTrailMap:s}=await Ys(async()=>{const{mountTrailMap:r}=await import("./trail-map-DzOA805K.js");return{mountTrailMap:r}},__vite__mapDeps([0,1]),import.meta.url);if(this.trailContainer!==t)return;this.trailMap=s(this,this.theme,t,n,this.options.trailFilePrefix??"BAX")}catch{if(this.trailContainer!==t)return;this.closeTrailMap(),this.setStatus("轨迹图载入失败，请重新打开预览。")}}closeTrailMap(e=!0){this.trailContainer&&(this.trailMap?.dispose(),this.trailMap=null,this.trailContainer.remove(),this.trailContainer=null,this.trailOpener=null,this.root.classList.remove("rv-trail-mode"),Pt(this.el.exportButton,()=>le("导出视频")),this.el.exportButton.disabled=!1,this.setPlaying(e&&this.resumeAfterTrails))}setTheme(e,t=this.options.palette){this.options.theme=e,this.options.palette=t,this.applyTheme()}setPalette(e){const t=this.options.palette;if(this.options.palette=e,!!this.match){if(t?.teams.alpha===e.teams.alpha&&t.teams.bravo===e.teams.bravo&&t.teamColorsOnly===e.teamColorsOnly){const n=e.stylesFor(this.match.scene.players);if(n.size===this.styles.size&&[...n].every(([s,r])=>{const a=this.styles.get(s);return a?.color===r.color&&a.role===r.role&&a.label===r.label}))return}this.applyTheme()}}playerName(e){return this.match?.scene.players.find(t=>t.id===e)?.name||le("玩家 #{0}",e)}styleOf(e){return this.styles.get(e)}applyTheme(){const e=this.options.theme??_i,t=this.options.palette,n=this.theme=t?{...e,objective:{...e.objective,...t.teams}}:e,s=this.match?.scene.players??[];this.styles=t?.stylesFor(s)??H1(n,s,this.observerId,this.options.labels??{self:Vn(eo.self),ally:Vn(eo.ally),enemy:Vn(eo.enemy)}),this.match?.setStyles(this.styles,n,this.observerId,!!t),this.hud.ground=n.background,this.stage.setTheme(n),this.units.setTheme(n),this.projectiles.setTheme(n),this.effects.setTheme(n),this.zones.setTheme(n),this.terrain?.setTheme(n),this.root.style.setProperty("--rv-bg",n.background),this.updateFollowReadout(),this.trailMap?.refreshColors(n),this.refreshDisplayText()}buildLegend(){const e=this.el.legend;if(e.replaceChildren(),!this.match)return;const t=this.theme,n=new Map;for(const[a,o]of this.styles){let l=n.get(o.label);l||(l=Ge("span"),n.set(o.label,l));const c=Ge("i");c.style.background=o.color,c.title=this.playerName(a),l.append(c)}for(const[a,o]of n)o.append(a),e.append(o);const s=Ge("span","rv-shot");for(const a of _o){const o=Ge("i");o.style.background=o.style.color=t.projectile[a],o.title=Vn(jr(a).spec.label),s.append(o)}s.append(le("导弹 / 航弹 / 间瞄 / 火箭 / 炮弹")),e.append(s);const r=Ge("span","rv-zone");for(const a of["neutral","alpha","bravo"]){const o=Ge("i");o.style.borderColor=t.objective[a],r.append(o)}r.append(le(this.options.palette?"目标区 中立 / Alpha / Bravo":"目标区 中立 / 我方 / 对方")),e.append(r)}buildPins(){const e=this.el.pins;if(e.replaceChildren(),!this.match)return;const t=this.match.scene,n=(s,r,a,o)=>{const l=Ge("i",o);l.style.left=`${s/Math.max(1,t.duration)*100}%`,l.style.background=r,l.title=a,e.append(l)};Pw(e,t,this.styles,s=>this.seek(s));for(const s of t.control)n(s.t,this.theme.objective[this.match.zoneOwner(s.zone,s.t)],le("{0} 目标区易手",hn(s.t)),"rv-capture")}fullscreenButton(){const e=Ge("button","rv-fullscreen");e.type="button",e.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg>';const t=e.querySelector("path"),n=()=>{const s=document.fullscreenElement===this.root;t.setAttribute("d",s?"M3 8h5V3m8 0v5h5m0 8h-5v5m-8 0v-5H3":"M8 3H3v5m18 0V3h-5m0 18h5v-5M3 16v5h5"),e.title=le(s?"退出全屏":"进入全屏"),e.setAttribute("aria-label",e.title)};return n(),document.addEventListener("fullscreenchange",n),this.disposers.push(Ni(n)),this.disposers.push(()=>document.removeEventListener("fullscreenchange",n)),e.onclick=async()=>{try{document.fullscreenElement===this.root?await document.exitFullscreen():await this.root.requestFullscreen()}catch{this.setStatus("当前窗口无法切换全屏。")}},e}volumeControl(){const e=Ge("label","rv-volume","音量"),t=Ge("input");Object.assign(t,{type:"range",min:"0",max:"100",step:"1",value:"100"}),t.setAttribute("aria-label","回放音量");const n="bax.replay.volumePercent";try{const r=localStorage.getItem(n);r!==null&&/^\d{1,3}$/.test(r)&&Number(r)<=100&&(t.value=r)}catch{}const s=()=>{this.audio.setVolume(t.valueAsNumber/100),t.setAttribute("aria-valuetext",t.value+"%"),e.title=le("回放音量 {0}%",t.value)};return s(),this.disposers.push(Ni(s)),t.oninput=()=>{s(),this.playing&&t.valueAsNumber>0&&this.prepareAudio()},t.onchange=()=>{try{localStorage.setItem(n,t.value)}catch{}},e.append(t),e}async prepareAudio(){try{return await this.audio.unlock(),!0}catch{return!1}}async auditionSound(e,t=0){try{await this.audio.audition(e,t)}catch{}}setPlaying(e){this.playing=e&&this.match!==null,this.playing?this.prepareAudio():this.audio.stop(),this.lastTick=0,this.stage.setAnimating(this.playing),this.stage.invalidate()}togglePlay(){this.match&&(!this.playing&&this.t>=this.match.scene.duration&&(this.t=0),this.setPlaying(!this.playing))}seek(e){this.match&&(this.audio.stop(),this.t=Math.min(Math.max(e,0),this.match.scene.duration),this.stage.invalidate())}setSpeed(e){this.speed=e;const{speed:t}=this.el;if(t.querySelector("[data-custom-speed]")?.remove(),!Fl.includes(e)){const n=new Option(`${e}×`,String(e));n.dataset.customSpeed="",t.add(n)}t.value=String(e),this.updateTransport()}setView(e){this.stopFollowing();const t=this.terrain;if(!t)return;const n=t.bounds;if(this.stage.yaw=Vc,this.stage.tilt=e==="top"?Math.PI/2-.001:e==="wide"?ff:.82,e!=="local"||!this.match){this.stage.fit(n,t.height((n.xmin+n.xmax)/2,(n.zmin+n.zmax)/2));return}let s=0;const r=new D,a=new D;for(const o of this.match.scene.units)o.player!==this.observerId||this.t<o.born||o.death!==null&&this.t>=o.death||!Ft(o.track,this.t,a)||(r.add(a),s++);s?r.divideScalar(s):r.set((n.xmin+n.xmax)/2,0,(n.zmin+n.zmax)/2),r.y=t.height(r.x,r.z),this.stage.focus.copy(r),this.stage.span=1800,this.stage.invalidate()}resetOverview(){this.stage.yaw=Vc,this.stage.tilt=ff,this.frameObjectives()}frameObjectives(){const e=this.terrain;if(!e||!this.match)return;this.stopFollowing();const t=this.match.scene.zones.flatMap(n=>n.outline.map(([s,r])=>new D(s,e.height(s,r),r)));t.length?this.stage.fitPoints(t):this.setView("wide")}pickEntity(e,t,n=10){return(this.root.classList.contains("rv-ui-hidden")?null:this.badges.pick(e,t))??this.units.pick(this.stage.camera,e,t,this.stage.width,this.stage.height,n)??(this.layers.supplies?this.supplies.pick(this.stage,e,t):null)}zoomOnUnit(e,t,n){if(!this.layers.focus||!this.match||e>=1)return this.stopFollowing(),!1;const s=performance.now();let r=this.follow;if(!r||!Number.isFinite(r.wheelX)||Math.hypot(t-r.wheelX,n-r.wheelY)>4){const a=this.pickEntity(t,n);if(a!==null&&a!==r?.id){if(!this.match.scene.byId.has(a))return a!==this.selected&&this.select(a),!1;this.startFollowing(a,t,n),r=this.follow}}return r?(r.wheelX=t,r.wheelY=n,r.zoomStart=s,r.fromSpan=this.stage.span,r.toSpan=Math.max(this.stage.minSpan,Math.min(this.stage.maxSpan,r.toSpan*e)),this.stage.invalidate(),!0):!1}startFollowing(e,t=NaN,n=NaN){const s=this.match?.scene.byId.get(e),r=this.units.anchor(e);if(!s||!r||s.death!==null&&this.t>=s.death)return this.stopFollowing(),!1;const a=performance.now();return this.follow={id:e,offset:this.stage.focus.clone().sub(r),start:a,wheelX:t,wheelY:n,zoomStart:a,fromSpan:this.stage.span,toSpan:this.stage.span},this.units.selected=e,this.updateFollowReadout(),this.stage.invalidate(),this.onChange?.(),!0}updateFollowReadout(){const e=this.follow&&this.match?.scene.byId.get(this.follow.id);this.el.follow.hidden=!e,e&&(this.el.followName.textContent=`${e.name} · #${e.id}`,this.el.followName.title=this.el.followName.textContent,this.el.follow.style.setProperty("--rv-tag",this.styles.get(e.player)?.color??this.theme.players.neutral))}stopFollowing(){this.follow&&(this.follow=null,this.updateFollowReadout(),this.stage.invalidate())}centerOnUnit(e){const t=this.follow;if(!t)return;const n=this.match?.scene.byId.get(t.id),s=this.units.anchor(t.id);if(!n||!s||n.death!==null&&this.t>=n.death){this.stopFollowing();return}const r=pf(e-t.start,Uw);this.stage.focus.copy(s).addScaledVector(t.offset,r),this.stage.updateCamera(),(r>0||this.stage.span!==t.toSpan)&&this.stage.invalidate()}frame(e){if(this.trailContainer)return;const t=this.match;if(this.playing&&this.lastTick&&t){const s=this.t;this.t+=(e-this.lastTick)/1e3*this.speed,!this.skipAudioTick&&e-this.lastTick<900&&this.audio.tick(s,Math.min(this.t,t.scene.duration),this.stage,this.layers.shots,this.layers.bullets,this.selected),this.t>=t.scene.duration&&(this.t=t.scene.duration,this.setPlaying(!1))}if(this.lastTick=this.playing?e:0,this.skipAudioTick=!1,this.terrain){const s=this.follow;if(s){const r=pf(e-s.zoomStart,Dw);this.stage.span=s.toSpan+(s.fromSpan-s.toSpan)*r}if(this.drawAt(this.t,e/1e3),this.centerOnUnit(e),this.pointer){const r=this.pickEntity(this.pointer.x,this.pointer.y);r!==this.units.hovered&&(this.units.hovered=r,this.stage.invalidate())}}this.placeLabels(e/1e3),this.keepFlickering()}drawAt(e,t){const n=this.stage.worldPerPixel;this.units.showPads=this.layers.pads,this.units.begin(n,t),this.trails.begin(this.stage.camera,this.theme.trail.corePx/this.theme.trail.glowPx),this.projectiles.begin(n),this.effects.begin(n),this.terrain?.frame(n),this.supplies.draw(e,this.layers.supplies,this.effects),this.match?.draw(e,n,this.theme,this.layers),this.units.end(),this.trails.end(),this.projectiles.end(),this.effects.end()}openExport(){const e=this.match;if(!e||this.closeExport)return;const t=this.playing,n={width:this.stage.width,height:this.stage.height},s=this.stage.renderer.domElement;this.setPlaying(!1),this.closeExport=Lw({host:this.root,match:e.scene.match,time:this.t,duration:e.scene.duration,speed:this.speed,speeds:Fl,canvasSize:{width:s.width,height:s.height},captions:this.layers.captions,capture:r=>this.captureVideo(n,r),onClose:()=>{this.closeExport=null,e===this.match&&this.setPlaying(t)}})}productionAppearance(){return{themeId:this.theme.id,observer:this.observerId,selected:this.selected,teams:{alpha:this.theme.objective.alpha,bravo:this.theme.objective.bravo},neutral:this.theme.objective.neutral,projectile:{...this.theme.projectile},styles:Array.from(this.styles,([e,t])=>({id:e,...t})),labelOpacity:this.badges.opacityFraction,captionSize:this.feed.sizePercent,captionOpacity:this.feed.opacityPercent,followId:this.follow?.id??null}}setCaptureLabels(e,t,n){this.badges.setOpacity(e),this.feed.sizePercent=t,this.feed.opacityPercent=n}prepareCaptureLabels(){return this.badges.ready()}captureVideo(e,t){const n=document.createElement("canvas"),s=this.stage,r=s.focus.clone(),a=this.follow&&this.match?.scene.byId.get(this.follow.id),o=this.units.hovered,l=()=>{s.focus.copy(r),this.units.hovered=o,s.endCapture()};try{s.beginCapture(e,t),s.updateCamera(),this.units.hovered=null}catch(_){throw l(),_}const c=s.renderer.domElement,{width:u,height:h}=e,d=s.pixelRatio.value,p=(t.width-u*d)/2,f=(t.height-h*d)/2;return{end:l,subjectPixel:_=>{const m=this.units.anchor(_),g=m&&s.toScreen(new D(m.x,m.y,m.z));return g?{x:p+d*g.x,y:f+d*g.y}:null},draw:(_,m,g,b)=>{if(this.drawAt(m,m),a&&(a.death===null||m<a.death)){const x=this.units.anchor(a.id);x&&(s.focus.copy(x),s.updateCamera())}s.renderScene(),_.save(),_.setTransform(d,0,0,d,p,f),_.beginPath(),_.rect(0,0,u,h),_.clip(),_.drawImage(c,0,0,u,h),_.shadowColor="#101720",_.shadowBlur=4,_.textAlign="center",_.font="600 12px sans-serif";for(const x of this.zones.entries()){const S=s.toScreen(x.anchor);S&&(_.fillStyle=this.theme.objective[x.owner],_.fillText(x.name,S.x,S.y))}const y=this.labelFrame(m,b);if(y&&this.badges.drawVideo(_,y),_.textAlign="left",_.fillStyle="#f1f4f5",_.font="600 15px sans-serif",_.fillText(this.el.title.textContent+"  ·  "+hn(m),16,25,u-32),g&&this.match){const x=this.feed.layout(this.match.scene,m,u,h);x.rows.length&&(this.feed.render(n,x,m,d,this.styles,this.theme,this.hud,this.reducedMotion.matches),_.shadowColor="transparent",_.globalAlpha*=this.feed.opacityPercent/100,_.drawImage(n,u-18-x.width,h-16-x.height,x.width,x.height))}_.restore()}}}keepFlickering(){this.playing||this.flickerTimer||!this.units.flickering&&!this.badges.pulsing||(this.flickerTimer=window.setTimeout(()=>{this.flickerTimer=0,this.stage.invalidate()},66))}lastUnitChange=0;updateTransport(){const{play:e,clock:t,seek:n,radar:s}=this.el,r=this.selected===null?void 0:this.match?.scene.byId.get(this.selected),a=r&&qu(r,this.t),o=a&&r?`${r.name} · ${a}`:"";s.textContent!==o&&(s.textContent=o,s.hidden=!o),t.textContent=hn(this.t),document.activeElement!==n&&(n.value=String(this.t));const l=this.match?.scene.duration??0;if(n.style.setProperty("--pct",`${l?this.t/l*100:0}%`),bo(e,this.playing),e.setAttribute("aria-label",le(this.playing?"暂停":"播放")),e.disabled=!this.match,n.disabled=!this.match,this.units.selected!==null){const c=performance.now();(!this.playing||c-this.lastUnitChange>1e3)&&(this.lastUnitChange=c,this.onChange?.())}}buildZoneLabels(){for(const e of this.zoneTags)e.remove();this.zoneTags=this.zones.entries().map(e=>{const t=Ge("span","rv-zone-label",e.name);return this.el.labels.prepend(t),t})}reservedRects(){const e=this.el.labels.getBoundingClientRect(),t=[".rv-title",".rv-menu",".rv-camera-tools",".rv-team-controls",".rv-follow:not([hidden])",".rv-caption:not([hidden])",".rv-transport"].map(o=>this.root.querySelector(o)).filter(o=>o!==null),n=document.querySelector(".bar");n&&!document.body.classList.contains("hud-hidden")&&t.push(n);const s=document.getElementById("left-dock");s&&!s.hidden&&s.dataset.collapsed!=="true"&&t.push(s);const r=document.getElementById("right-intel");r&&!r.hidden&&t.push(r);const a=document.getElementById("sat-window");return a&&!document.body.classList.contains("hud-hidden")&&t.push(a),t.flatMap(o=>{const l=o.getBoundingClientRect();return!l.width||!l.height?[]:[{left:l.left-e.left-6,right:l.right-e.left+6,top:l.top-e.top-6,bottom:l.bottom-e.top+6}]})}labelFrame(e,t){const n=this.match?.scene;return!n||!this.layers.unitLabels?null:{stage:this.stage,units:this.units,supplies:this.supplies,scene:n,time:e,animationTime:t,styles:this.styles}}placeLabels(e){if(this.root.classList.contains("rv-ui-hidden")){this.badges.hide();return}this.drawKillFeed();const t={x:0,y:0},n=this.reservedRects(),s=[...n],r=this.labelFrame(this.t,e);this.zones.entries().forEach((h,d)=>{const p=this.zoneTags[d];if(!p)return;const f=this.stage.toScreen(h.anchor,t),_=p.offsetWidth/2+2,m=8;p.hidden=!f||n.some(g=>f.x+_>g.left&&f.x-_<g.right&&f.y+m>g.top&&f.y-m<g.bottom),!(p.hidden||!f)&&(p.style.transform=`translate(${f.x.toFixed(1)}px, ${f.y.toFixed(1)}px) translate(-50%, -50%)`,p.style.color=this.theme.objective[h.owner],r&&s.push({left:f.x-_,right:f.x+_,top:f.y-m,bottom:f.y+m}))}),r?this.badges.show(r,s):this.badges.hide();const a=this.el.hover;a.hidden=!0;const o=this.units.hovered;if(!this.pointer||o===null)return;const l=this.unitCard(o);if(l){if(o===this.selected)return;a.replaceChildren(Object.assign(Ge("b"),{textContent:l.name}),` ${l.owner?.label??""} · ${l.playerName} · ${l.status}${l.radar?` · ${l.radar}`:""}`),a.style.setProperty("--rv-tag",l.owner?.color??this.theme.players.neutral)}else{if(this.badges.showsSupplyTitle(o))return;const h=this.supplyText(o);if(!h)return;a.textContent=h,a.style.setProperty("--rv-tag",this.theme.players.neutral)}a.hidden=!1;const c=Math.min(this.pointer.x+14,this.stage.width-a.offsetWidth-4),u=Math.max(4,this.pointer.y-a.offsetHeight-12);a.style.transform=`translate(${c}px, ${u}px)`}drawKillFeed(){const e=this.el.caption,t=this.match?.scene;if(!this.layers.captions||!t){e.hidden=!0;return}const n=this.feed.layout(t,this.t,this.stage.width,this.stage.height),{rows:s,width:r,height:a}=n;if(e.hidden=!s.length,!s.length)return;e.style.width=r+"px",e.style.height=a+"px",e.style.opacity=String(this.feed.opacityPercent/100),this.feed.render(e,n,this.t,this.stage.pixelRatio.value,this.styles,this.theme,this.hud,this.reducedMotion.matches);const o=s.map(({at:l,killer:c,victim:u})=>le("{0} {1}（{2} Pts）击毁 {3}（{4} Pts）",hn(l),c?.name??le("未知单位"),c?.cost??"—",u.name,u.cost??"—")).join(`
`);e.getAttribute("aria-label")!==o&&e.setAttribute("aria-label",o)}get selected(){return this.units.selected}get hovered(){return this.units.hovered}supplyText(e){if(e===null||!this.layers.supplies)return null;const t=this.match?.scene.supplies.find(n=>n.id===e);return t?wf(t,this.t):null}get selectedSupplyText(){return this.supplyText(this.selected)}select(e){if(this.layers.focus){if(e!==null&&this.startFollowing(e))return;this.stopFollowing()}this.units.selected=e,this.stage.invalidate(),this.onChange?.()}unitCard(e){const t=this.match,n=e===null?void 0:t?.scene.byId.get(e);return!t||!n?null:{id:n.id,name:n.name,kind:Vn(Cp[Sf(n.kind,n.type,n.role)].label),player:n.player,playerName:this.playerName(n.player),owner:this.styles.get(n.player),status:t.status(n.id,this.t),radar:qu(n,this.t),readings:n.status&&this.t>=n.born&&this.t<(n.death??1/0)&&this.t<(n.end??1/0)?Mf(n.status,n.foot,this.t):void 0}}dispose(){this.closeTrailMap(!1),this.closeExport?.(),this.audio.dispose(),this.loadToken++,window.clearTimeout(this.flickerTimer);for(const e of this.disposers)e();this.stage.onFrame=this.stage.afterFrame=null,this.cartography?.group.removeFromParent(),this.cartography?.dispose(),this.cartography=null,this.terrain?.dispose(),this.zones.clear(),this.supplies.dispose(),this.stage.scene.traverse(e=>{if(e instanceof wt){e.geometry.dispose();for(const t of[].concat(e.material))t.dispose()}}),this.stage.dispose(),this.root.remove()}}function Ow(i,e,t){let n=1/0,s=-1/0,r=1/0,a=-1/0;for(const c of t.units)for(let u=0;u<c.track.length;u+=4){const h=c.track[u+1],d=c.track[u+3];h<n&&(n=h),h>s&&(s=h),d<r&&(r=d),d>a&&(a=d)}Number.isFinite(n)||(n=r=0,s=a=6e3);const o=500,l=new ea(new Uint8Array([96,104,100,255]),1,1,xn);return l.colorSpace=Ht,l.needsUpdate=!0,jp(i,e,{bounds:{xmin:n-o,xmax:s+o,zmin:r-o,zmax:a+o},segments:1,heightAt:()=>0,map:l,buildings:[]})}const Qe=i=>document.getElementById(i);ym(Qe("language"));const im=`把游戏的回放文件（ru_fight_<比赛编号>.replay.zip）拖进页面，或在左侧选择。
文件只在浏览器里解析，不会上传。`,Je=new Nw(Qe("viewer"),{maps:"./maps/",theme:_i,palette:zc(_i),optionsHost:Qe("replay-options"),projectionHost:Qe("projection-slot"),trailFilePrefix:"BA-Briefing",emptyText:im,globalKeys:!0}),Xc=document.modelContext,Oi=window.isSecureContext&&Xc?.registerTool?Ys(async()=>{const{mountProduction:i}=await import("./session-BzZel5MV.js");return{mountProduction:i}},[],import.meta.url).then(({mountProduction:i})=>i(Xc,Je,"./maps/",Qe("production-panel"))).catch(i=>{console.error("WebMCP initialization",i)}):void 0;Oi&&(Xc?.waitForToolsUntil?.(Oi),window.addEventListener("pagehide",i=>{i.persisted||Oi.then(e=>e?.dispose())}));const Jn=new URLSearchParams(location.search),vr=Jn.has("radar-preview"),Fw=Jn.has("unit-labels"),sm=Jn.has("audio-preview")?Ys(()=>import("./audio-preview-BYjrNjkm.js"),[],import.meta.url).then(i=>i.mountAudioPreview(Je)):null;function rm(){const i=document.querySelector(".showcase"),e=new URLSearchParams({showcase:"10007718"});sm&&e.set("audio-preview",""),new URLSearchParams(location.search).has("lang")&&e.set("lang",ui()),i.search=e.toString()}rm();Ni(rm);const Bw=BS(Je,_i,Do,Qe("palette-slot")),am=GM(Je,Qe("ac7-range-labels")),Ns=OS(Je,()=>am.refresh()),to=Ym(Je,()=>{Ns.refresh(),Je.stage.invalidate()});Ni(()=>{Ns.syncLabels(),to.syncLabels(),am.refresh()});Qe("view-overview").onclick=()=>Je.frameObjectives();Qe("unit-close").onclick=()=>Je.select(null);const Kc=Qe("models-open");let Ga=null,Ls=!1,kl=!1;function kw(i){const e=new URLSearchParams(location.search);i?e.set("models",""):e.delete("models");const t=e.toString().replace(/(^|&)models=(?=&|$)/,"$1models");history.replaceState(null,"",`${location.pathname}${t?`?${t}`:""}${location.hash}`)}async function $s(i){if(i!==Ls){if(Ls=i,Kc.setAttribute("aria-pressed",String(i)),document.body.classList.toggle("models-open",i),kw(i),i)kl=Je.isPlaying,kl&&Je.setPlaying(!1),window.scrollTo({top:0});else if(kl&&Je.setPlaying(!0),document.activeElement?.closest("#unit-gallery")&&Kc.focus(),!Ga)return;try{Ga??=Ys(()=>import("./unit-gallery-U0OniisW.js"),__vite__mapDeps([2,3]),import.meta.url).then(e=>e.mountUnitGallery(document.body,_i,()=>{$s(!1)})),(await Ga).show(Ls)}catch{Ga=null,Ls&&$s(!1),Fs(()=>le("单位模型加载失败，请重试。"),!0)}}}Kc.onclick=()=>{$s(!Ls)};window.addEventListener("keydown",i=>{if(!(!Ls||mi.open)){if(i.key==="Escape"){i.preventDefault(),$s(!1);return}(i.code==="Space"||i.key==="ArrowLeft"||i.key==="ArrowRight"||i.key==="F1")&&(i.stopPropagation(),i.key==="F1"&&i.preventDefault())}},!0);const mi=Qe("map-preview"),om=Qe("maps-open");let yo=null,Nr=null,Mo=Jn.has("map-preview")&&!Jn.has("showcase");function qc(i){const e=new URL(location.href);i===null?e.searchParams.delete("map-preview"):e.searchParams.set("map-preview",i),history.replaceState(null,"",e)}async function lm(){if(yo)return;const i=new AbortController;yo=i,Nr=Je.isPlaying?Je.scene:null,Je.isPlaying&&Je.setPlaying(!1);const e=new URLSearchParams(location.search).get("map-preview")||Je.scene?.map||null,t=Qe("map-choice");t.disabled=!0,t.replaceChildren(),Pt(Qe("map-status"),()=>le("正在打开地图预览…")),Qe("map-retry").hidden=!0,mi.showModal(),qc(e??"");try{const{mountMapPreview:n}=await Ys(async()=>{const{mountMapPreview:s}=await import("./map-preview-DZchb8ES.js");return{mountMapPreview:s}},[],import.meta.url);mi.open&&!i.signal.aborted&&n(mi,_i,e,i.signal,qc)}catch{i.signal.aborted||Pt(Qe("map-status"),()=>le("地图预览初始化失败，请关闭后重试。"))}}om.onclick=()=>{lm()};Qe("map-close").onclick=()=>mi.close();mi.addEventListener("keydown",i=>{i.stopPropagation(),i.key==="F1"&&i.preventDefault()});mi.addEventListener("close",()=>{yo?.abort(),yo=null,qc(null),Nr&&Je.scene===Nr&&Je.setPlaying(!0),Nr=null,om.focus({preventScroll:!0}),Mo&&(Mo=!1,hm())});const Os=Qe("file"),$c=Qe("quick-import"),cm=Qe("trail-open"),zl=Qe("import-status"),xr=Qe("dock-toast"),zw=Qe("fold-operation");let Or=!1,Gl=!1;$c.onclick=()=>{Or||Os.click()};function Fs(i,e=!1,t=!1){Pt(zl,i),zl.classList.toggle("error",e),zl.setAttribute("role",e?"alert":"status"),e&&(zw.open=!0),t||e?(Pt(xr,i),xr.classList.toggle("error",e),xr.setAttribute("role",e?"alert":"status"),xr.hidden=!1):xr.hidden=!0}const um=()=>le("Central Village 展示对局"),Tr=new AbortController;async function hm(){const{signal:i}=Tr,e=Oi?.then(t=>t?.begin());Fs(()=>le("正在载入 {0}…",um()),!1,!0);try{const t=await fetch("./showcase/10007718.json",{signal:i});if(!t.ok)throw new Error(`HTTP ${t.status}`);const n=await t.json();i.aborted||await Cu(n)}catch(t){if(!i.aborted){Fs(()=>le("载入展示对局失败：{0}",t.message),!0);const n=await e;n!==void 0&&(await Oi)?.error(n,t.message)}}}async function Cu(i){if(Or)return;const e=i instanceof File;e?(mi.open&&(Mo=!1,Nr=null,mi.close()),$s(!1),Tr.abort(),Gl&&Je.clear(im),Or=!0,Qe("drop").classList.add("busy"),Os.disabled=!0,$c.disabled=!0):Gl=!0;const t=Oi?.then(r=>r?.begin()),n=e?i.name:null,s=n===null?um:()=>n;Fs(()=>le("正在载入 {0}…",s()),!1,!0);try{const{scene:r,ms:a}=e?await FS(i):{scene:i,ms:void 0};if(await Je.load(r,null),Bw(_i),!e){const l=await sm;if(Tr.signal.aborted)return;if(l)l.cueShowcase();else if(Jn.has("supply-preview")&&r.supplies?.length){const c=Jn.get("supply-preview")==="explosion"?r.supplyExplosions?.[0]:void 0,u=c??r.supplies.find(h=>h.id===187535);u&&(Je.seek(c?c.t-1:237),Je.setSpeed(1),Je.stage.focus.set(u.x,Je.surfaceSnapshot().height(u.x,u.z),u.z),Je.stage.span=450,Je.stage.invalidate())}else if(Fw||vr){const c=Je.scene?.byId.get(vr?187215:187571);Je.seek(vr?592:1397),vr&&Je.setSpeed(1),Je.setLayer("unitLabels",!0),c&&Ft(c.track,Je.time,Je.stage.focus)&&(Je.stage.span=vr?385:850,Je.select(c.id))}else Jn.has("terrain-preview")&&r.buildingDestructions?.length?(Je.seek(r.buildingDestructions[0][0]-2),Je.setSpeed(1),Je.stage.focus.set(4400,104,-4355),Je.stage.span=240,Je.stage.invalidate()):Je.seek(1830)}Hw(r,s,a);const o=await t;if(o!==void 0&&(e||!Tr.signal.aborted)){const l=await Oi;l?.ready(o,r).catch(c=>l.error(o,String(c)))}Fs(()=>le("已载入 {0}",s())),Ns.refresh()}catch(r){const a=await t;a!==void 0&&(await Oi)?.error(a,r.message),(e||!Tr.signal.aborted)&&Fs(()=>le("{0}：{1}",s(),r.message),!0)}finally{e?(Or=!1,Qe("drop").classList.remove("busy"),Os.disabled=!1,$c.disabled=!1,Os.value=""):Gl=!1}}Os.onchange=()=>{const i=Os.files?.[0];i&&Cu(i)};const Lu=Qe("drop-overlay");let So=0;const Uo=i=>i.dataTransfer?.types.includes("Files")??!1;window.addEventListener("dragenter",i=>{Uo(i)&&(So++,Lu.hidden=!1)});window.addEventListener("dragleave",i=>{Uo(i)&&--So<=0&&(So=0,Lu.hidden=!0)});window.addEventListener("dragover",i=>{Uo(i)&&(i.preventDefault(),i.dataTransfer.dropEffect="copy")});window.addEventListener("drop",i=>{if(!Uo(i))return;i.preventDefault(),So=0,Lu.hidden=!0;const e=i.dataTransfer?.files[0];e&&Cu(e)});const Gw=i=>i==="alpha"?"Alpha":i==="bravo"?"Bravo":"—";function Hw(i,e,t){const n=[["地图",i.mapName||i.map||""],["比赛编号",String(i.match)],["时长",hn(i.duration)],["胜方",Gw(i.winner)],["单位",String(i.units.length)],["客户端",i.client||"—"]];t!==void 0&&n.push(["解析",`${t} ms`]);const s=Qe("match-info");s.replaceChildren(...n.flatMap(([r,a])=>{const o=document.createElement("dt"),l=document.createElement("dd");return Pt(o,()=>le(r)),a?l.textContent=a:Pt(l,()=>le("未知")),[o,l]})),Rs(s,"title",e),Qe("match-card").hidden=!1,cm.disabled=!1,Do()}function Do(){const i=Je.unitCard(Je.selected),e=i?null:Je.selectedSupplyText,t=Qe("right-intel"),n=!!i||e!==null;t.hidden=!n;const s=Qe("supply-wrap"),r=Qe("supply-weight");if(s.hidden=e===null,r.textContent=e??"",Qe("unit-body").hidden=!i,!n){to.sync(),Ns.refresh();return}const a=Qe("unit-team-pill"),o=Qe("unit-cost"),l=Qe("unit-reticle-tag");if(!i){a.textContent="SUPPLY",delete a.dataset.role,Qe("unit-id").textContent=`#${Je.selected}`,o.textContent="",l.textContent="SUPPLY LOCKED",to.sync(),Ns.refresh();return}const c=Je.scene?.byId.get(i.id);a.textContent=(i.owner?.label||"CONTACT").toUpperCase(),i.owner?.role?a.dataset.role=i.owner.role:delete a.dataset.role,Qe("unit-id").textContent=`#${i.id}`,o.textContent=c?.cost!=null?`${c.cost} PTS`:"",l.textContent=c?.air?"AIR LOCKED":"TGT LOCKED",Qe("unit-name").textContent=i.name;const u=Qe("unit-owner");u.textContent=`${i.playerName} · ${i.owner?.label??""}`,u.style.color=i.owner?.color??"",Qe("unit-kind").textContent=i.kind,Qe("unit-life").textContent=[i.status,i.radar].filter(Boolean).join(" · ");const h=i.readings,d=h?.health==null?"—":`${Number(h.health.toFixed(1))} / ${h.maxHealth??"?"}`;Qe("unit-hp").textContent=d;const p=h?.health!=null&&h.maxHealth?Math.max(0,Math.min(1,h.health/h.maxHealth)):0;Qe("unit-hp-bar").style.width=`${(p*100).toFixed(1)}%`,Qe("unit-stress").textContent=h?.stressLevel==null?h?.stressImmune?le("不受压制"):"—":`${le(yf[h.stressLevel])} · ${Math.round(h.stressRatio*100)}%`;const f=h?.stressRatio!=null?Math.max(0,Math.min(1,h.stressRatio))*100:0;Qe("unit-stress-bar").style.width=`${f.toFixed(1)}%`;const _=Qe("unit-components");_.replaceChildren();const m=h?.components;m?(Cm.forEach((g,b)=>{const y=m[b+1];if(y===0)return;const x=document.createElement("span");x.dataset.level=String(y),x.textContent=`${le(g)} ${le(Lm[y])}`,_.append(x)}),_.childElementCount||(_.textContent=le("全部正常"))):_.textContent="—",to.sync(),Ns.refresh()}Je.onChange=Do;Ni(Do);cm.onclick=()=>{!Or&&Je.scene&&Je.openTrailMap()};Jn.has("map-preview")?lm():Jn.has("models")&&$s(!0);Mo||hm();export{Ht as $,Xw as A,_u as B,Ce as C,Vw as D,On as E,_t as F,ti as G,wt as H,Vc as I,Ct as J,Ye as K,Kw as L,$n as M,Jg as N,er as O,wS as P,cn as Q,Nw as R,h0 as S,Dn as T,W1 as U,D as V,FM as W,Di as X,Va as Y,mp as Z,Ys as _,Rs as a,Ar as a0,zc as a1,Ni as a2,em as a3,Pt as b,Ft as c,uS as d,jr as e,G1 as f,ui as g,B1 as h,gS as i,L1 as j,P1 as k,Vn as l,km as m,U1 as n,qM as o,_o as p,bt as q,qw as r,Tf as s,le as t,Bs as u,Xn as v,$r as w,be as x,Ue as y,Ww as z};
