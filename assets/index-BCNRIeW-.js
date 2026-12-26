(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Bd="Crawlspace",kd=3,Hd="An invented 3 lb horizontal midcutter: not a real robot (its name matches no NHRL robot) and it has no CAD. It is modelled in code, tools/crawlspace.ts, and every value marked 'model' is computed from that model's parts (tools/model2mesh.ts prints them; src/robots/crawlspace.test.ts checks this file against them). 'designed' values are the model's own choices. The layout is the common 3 lb midcutter's (Caldera's, on the NHRL wiki, gave the idea): a short, flat (50 mm) D-shaped chassis of two identical carbon plates on an orange TPU rim (the plates cut in a U round the weapon motor, the rim wrapped round it), 2WD on 50 mm urethane wheels in open notches at its sides, and on each plate a broad pocketed V of 7075 arms bolted flat to it, holding the weapon's fixed shaft 157 mm ahead. The robot is the same top and bottom, so it drives either way up. An 8 in two-tooth AR500 bar with hooked teeth spins 21 mm off the floor, its pulley on its clamp, belt-driven by one BadAss 2315 inside the chassis; the shaft's steel caps are the front skids. Frame: origin on the drive axle's line in plan, x forward, y left, z up from the floor.",Gd={v:1.3476,src:"model",note:"the model's parts: densities times volumes (TPU rim, 9 mm walls printed at 55 % fill, 112 g; two 2 mm carbon plates cut in a U round the weapon motor 42 g each; two pocketed 5 mm 7075 arm Vs 106 g each; 8 in AR500 bar 370 g) and catalogue masses (two Repeat Compact gearmotors 42 g each, BadAss 2315 75.2 g, CNHL 6S 650 mAh pack 125 g). 13 g under 3 lb; no wiring or glue beyond the listed items"},Vd=[{v:.07223,src:"model",note:"72 mm ahead of the axle: 46 % of the weight on the skid cap, 54 % on the wheels"},{v:23e-6,src:"model"},{v:.02424,src:"model",note:"the chassis is symmetric about 25 mm, the axle's height; the bar sits a little below it"}],Wd={xx:{v:.0014475,src:"model",note:"roll, about the COG, the bar and wheels counted as solid bodies"},yy:{v:.0097346,src:"model",note:"pitch"},zz:{v:.010809,src:"model",note:"yaw"},xy:{v:-202e-7,src:"model"},xz:{v:-274e-7,src:"model"},yz:{v:604e-8,src:"model"}},Xd={cells:{v:6,src:"catalogue",note:"CNHL MiniStar 6S 650 mAh 70C (chinahobbyline.com, read 2026-12-18): 125 g, 61 x 40 x 31 mm"},vCell:{v:4,src:"assumed",note:"a charged LiPo under light load, as the other robots"},R:null,capacity:{v:.65,src:"catalogue",note:"R from the class's pack law (PHYSICS.md 12.34)"}},qd={motor:{kv:{v:2300,src:"catalogue",note:"Repeat Robotics Compact 1806 Mk2 gearmotor (palmbeachbots.com listing, read 2026-12-18)"},R:{v:.15,src:"catalogue",note:"an 1806 2300 KV motor's resistance as FingerTech lists it for its FT1806 2300KV (robotshop.com, read 2026-12-18); Repeat lists none"},I0:{v:.5,src:"assumed",note:"no-load current; not listed (as flapjack.json)"},rotorJ:{v:89e-8,src:"computed",note:"the bell as a thin ring: about 8 g of the 26 g motor between 9.5 and 11.5 mm, m (ro^2 + ri^2) / 2 (8 g assumed)"}},gear:{v:22.6,src:"catalogue",note:"Repeat Compact 1806 Mk2, 22.6:1"},eta:{v:.85,src:"assumed",note:"two-stage planetary"},esc:{mode:"brake",Imax:null},wheelJ:{v:1092e-8,src:"model",note:"one wheel: a cast 30A urethane tyre, 50 x 34 x 18 mm, on a printed TPU hub at half fill"},wheels:[{side:"left",center:[0,{v:.071,src:"designed",note:"wheel centres 142 mm apart, in open notches at the chassis's sides (their outer faces 2 mm proud of it)"},{v:.025,src:"designed"}],radius:{v:.025,src:"designed",note:"50 mm cast urethane wheels, level with the arms' outer faces plus the 2 mm caps: it drives either way up"},width:{v:.018,src:"designed"},tire:"urethane-30A",crr:{v:.03,src:"assumed"}},{side:"right",center:[0,{v:-.071,src:"designed"},{v:.025,src:"designed"}],radius:{v:.025,src:"designed"},width:{v:.018,src:"designed"},tire:"urethane-30A",crr:{v:.03,src:"assumed"}}]},Yd=[{point:[{v:.157,src:"designed",note:"the 19 mm hardened steel cap on the weapon shaft's bottom end, under the bottom arms' nose, 157 mm ahead of the axle (its twin on top is the skid upside down)"},0,0],material:"steel"}],$d=[{shape:{prism:{axis:"z",poly:[[-.06142,-.05385],[-.05694,-.06467],[-.04348,-.07572],[-.03161,-.07796],[-.03161,.07796],[-.04348,.07572],[-.05321,.06921],[-.05972,.05948]],lo:.007,hi:.043}},material:"tpu",paint:"#262629",note:"plates and rim behind the wheels: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.1 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[-.03,-.06],[.03,-.06],[.03,.06],[-.03,.06]],lo:.007,hi:.043}},material:"tpu",paint:"#262629",note:"plates and rim between the wheels: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.0 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.03089,-.07766],[.04195,-.07781],[.04831,-.07356],[.04981,-.06995],[.04981,.06995],[.04831,.07356],[.04195,.07781],[.03089,.07766]],lo:.007,hi:.043}},material:"tpu",paint:"#262629",note:"plates and rim ahead of the wheels: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.9 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.03082,.04329],[.03343,.03882],[.09613,0],[.181,0],[.17984,.00738],[.17119,.01935],[.04327,.06198],[.03111,.05347]],lo:.002,hi:.007}},material:"aluminium",paint:"#cccfd4",note:"bottom arms, left leg and half the nose: z 2 to 7 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 1.9 mm at most, reaches 3.8 mm past it"},{shape:{prism:{axis:"z",poly:[[.03001,-.04841],[.03399,-.05779],[.04327,-.06198],[.17119,-.01935],[.17984,-.00738],[.181,0],[.09613,0],[.03343,-.03882]],lo:.002,hi:.007}},material:"aluminium",paint:"#cccfd4",note:"bottom arms, right leg and half the nose: z 2 to 7 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 1.2 mm at most, reaches 3.8 mm past it"},{shape:{prism:{axis:"z",poly:[[.03082,.04329],[.03343,.03882],[.09613,0],[.181,0],[.17984,.00738],[.17119,.01935],[.04327,.06198],[.03111,.05347]],lo:.043,hi:.048}},material:"aluminium",paint:"#cccfd4",note:"top arms, left leg and half the nose: z 43 to 48 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 1.9 mm at most, reaches 3.8 mm past it"},{shape:{prism:{axis:"z",poly:[[.03001,-.04841],[.03399,-.05779],[.04327,-.06198],[.17119,-.01935],[.17984,-.00738],[.181,0],[.09613,0],[.03343,-.03882]],lo:.043,hi:.048}},material:"aluminium",paint:"#cccfd4",note:"top arms, right leg and half the nose: z 43 to 48 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 1.2 mm at most, reaches 3.8 mm past it"},{shape:{prism:{axis:"z",poly:[[.14822,-.00364],[.15336,-.00878],[.16064,-.00878],[.16578,-.00364],[.16578,.00364],[.16064,.00878],[.15336,.00878],[.14822,.00364]],lo:.048,hi:.05}},material:"steel",paint:"#b3b5ba",note:"the top shaft cap (the skid upside down): z 48 to 50 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.7 mm at most, reaches 0.0 mm past it"}],Kd={axis:[0,0,{v:1,src:"designed",note:"spins counter-clockwise seen from above: at the front of its sweep the bar moves left"}],center:[{v:.157,src:"designed",note:"the arms' noses: the bar's sweep clears the chassis's front (50 mm) by 5.4 mm"},0,{v:.024175,src:"designed",note:"the bar's mid-thickness, 21 mm up from its underside"}],J:{v:.001245,src:"model",note:"about the axle: the 1/4 in AR500 bar (370 g), the 7075 lower hub, clamp plate and pulley, six M4 screws, the two 608 bearings' outer races counted whole"},motor:{kv:{v:1110,src:"wiki",note:"BadAss 2315 1110 KV: the weapon motor the NHRL wiki lists for Pinevictus on 6S (FACTS 5)"},R:{v:.071,src:"computed",note:"from the 1800 KV's catalogue 0.027 ohm (whopper.json) by the winding law for one frame, R in proportion to 1/kV^2; datasheet value wanted"},I0:{v:1.22,src:"computed",note:"from the 1800 KV's catalogue 1.98 A at 10 V, in proportion to kV (the same loss torque); datasheet value wanted"},rotorJ:{v:59e-7,src:"computed",note:"rotor about 35 g of the 75.2 g at about 13 mm (whopper.json's estimate for the same frame)"}},gear:{v:2.2857,src:"designed",note:"32T on the hub over a 14T motor pulley, HTD 3M, on a 330-3M-9 belt (centres 130.2 mm)"},motors:{v:1,src:"designed"},eta:{v:.95,src:"assumed",note:"belt"},esc:{mode:"coast",Imax:null},drag:{c0:{v:.004,src:"assumed",note:"two sealed 608 bearings and the belt, N m"},c1:{v:1e-5,src:"assumed"},ka:{v:1815e-10,src:"computed",note:"air on the bar: each arm's section, 6.35 mm thick, moves edge-first, so the torque is rho Cd t omega^2 (R^4 - r0^4) / 4 with rho 1.2 kg/m^3, t 6.35 mm, R 101.6 mm, r0 29 mm (the clamp's edge); Cd 0.9 assumed for a blunt rectangle about 5 times as long along the flow as it is thick. 0.18 N m at 1000 rad/s"}},teeth:2,tipRadius:{v:.1016,src:"designed",note:"an 8 in (203 mm) bar (owner)"},thickness:{v:.00635,src:"designed",note:"1/4 in AR500"},kind:"horizontal",phase:{v:.2121,src:"model",note:"each tooth's tip, the bar's farthest point at 101.6 mm, stands 21.4 mm ahead of the bar's centreline"},hulls:[{shape:{prism:{axis:"z",poly:[[.05768,-.02139],[.18837,-.02566],[.24949,-.01522],[.25695,-.0034],[.25632,.02139],[.12492,.02561],[.06451,.01522],[.05705,.0034]],lo:{v:.021,src:"designed",note:"the bar's underside, 21 mm off the floor"},hi:.02735}},material:"steel",paint:"#45474d",note:"the bar at rotor angle 0: its outline's convex hull thinned to 8 corners (tools/crawlspace.ts barHull): both tooth tips kept, the bites behind them and the lightening holes filled"},{shape:{disc:{axis:"z",center:[.157,0,.019],radius:.0275,thickness:.004,sides:8}},material:"aluminium",paint:"#cccfd4",note:"the lower hub's flange under the bar (26.5 mm radius) as an octagon reaching 27.5 mm at its corners"},{shape:{disc:{axis:"z",center:[.157,0,.0286],radius:.03,thickness:.0025,sides:8}},material:"aluminium",paint:"#cccfd4",note:"the clamp plate over the bar (29 mm radius) as an octagon"},{shape:{disc:{axis:"z",center:[.157,0,.0356],radius:.0207,thickness:.0115,sides:8}},material:"aluminium",paint:"#cccfd4",note:"the pulley on the clamp (20 mm flanges), 29.85 to 41.35 mm, as an octagon"}]},Zd={name:Bd,weightClass:kd,description:Hd,mass:Gd,cog:Vd,inertia:Wd,battery:Xd,drive:qd,skids:Yd,hulls:$d,weapon:Kd},Jd="Flapjack",Qd=3,jd="The owner's 3 lb horizontal undercutter (FACTS 5). 2WD at the back, the front on the blade's bolt as a steel skid.",t0={v:1.361,src:"owner",note:"FACTS 5"},e0=[{v:.0637,src:"CAD",note:"63.7 mm ahead of the wheel axle (owner, Dec 2026)"},0,{v:.023,src:"owner",note:"23 mm, marked confirm in FACTS 5"}],n0={xx:{v:.0034,src:"CAD",note:"roll, from a 3D model"},yy:{v:.00415,src:"CAD",note:"pitch, from a 3D model"},zz:{v:.005288,src:"owner",note:"yaw, component build-up"}},i0={cells:{v:6,src:"owner",note:"6S, marked confirm in FACTS 5"},vCell:{v:4,src:"assumed",note:"a charged LiPo under light load"},R:null,capacity:{v:.65,src:"owner",note:"6S 650 mAh, marked confirm in FACTS 5; R from the class's pack law (PHYSICS.md 12.34)"}},s0={motor:{kv:{v:2300,src:"owner",note:"Repeat Compact 1806 Mk2 (V2)"},R:{v:.15,src:"assumed",note:"1806-size outrunner, phase to phase; datasheet value wanted"},I0:{v:.5,src:"assumed",note:"no-load current; datasheet value wanted"},rotorJ:{v:5e-7,src:"assumed",note:"a ~5 g bell at ~10.5 mm radius. Through 22.6:1 this is about 0.5 kg of equivalent mass per side at the wheel: worth measuring"}},gear:{v:22.6,src:"owner",note:"Repeat Compact gearbox"},eta:{v:.85,src:"assumed",note:"two-stage planetary"},esc:{mode:"brake",Imax:null},wheelJ:{v:38e-7,src:"assumed",note:"15 g wheel and hub as a disc, r 22.5 mm"},wheels:[{side:"left",center:[0,{v:.104,src:"owner",note:"wheel centres about 208 mm apart"},.0225],radius:{v:.0225,src:"owner",note:"45 mm wheels"},width:{v:.01,src:"assumed"},tire:"urethane-cleated",crr:{v:.03,src:"assumed"}},{side:"right",center:[0,{v:-.104,src:"owner"},.0225],radius:{v:.0225,src:"owner"},width:{v:.01,src:"assumed"},tire:"urethane-cleated",crr:{v:.03,src:"assumed"}}]},r0=[{point:[{v:.1063,src:"owner",note:"the blade's bolt, 106.3 mm ahead of the axle"},0,0],material:"steel"}],a0=[{shape:{prism:{axis:"z",poly:[[-.008,-.089],[.099,-.089],[.147,0],[.099,.089],[-.008,.089]],lo:{v:.012,src:"assumed",note:"chassis bottom above the blade"},hi:{v:.04,src:"assumed",note:"chassis top"}}},material:"aluminium",note:"CAD bottom view (FACTS 5): rails 178 mm apart, V nose from 99 mm at the rails to its point at 147 mm, its flat back stops 8 mm behind the axle, where the rounded back plate (next hull) takes over. Heights and material assumed."},{shape:{prism:{axis:"y",poly:[[-.008,.04],[-.01336,.03893],[-.0179,.0359],[-.02093,.03136],[-.022,.026],[-.02093,.02064],[-.0179,.0161],[-.01336,.01307],[-.008,.012]],lo:-.089,hi:.089}},material:"aluminium",note:"the back plate, rounded top to bottom (FACTS 5): a half-round over the chassis's 28 mm height (12 to 40 mm, assumed), reaching 22 mm behind the axle"}],o0={axis:[0,0,1],center:[.1063,0,.006],J:{v:76e-5,src:"owner",note:"marked confirm in FACTS 5"},motor:{kv:{v:1350,src:"owner",note:"2807 1350 KV"},R:{v:.05,src:"assumed"},I0:{v:1.2,src:"assumed"},rotorJ:{v:3e-6,src:"assumed",note:"2807 bell"}},gear:{v:2.4,src:"owner",note:"marked confirm in FACTS 5"},motors:{v:2,src:"owner",note:"two 2807 motors"},eta:{v:.95,src:"assumed",note:"belt"},esc:{mode:"coast",Imax:null},drag:{c0:{v:.005,src:"assumed"},c1:{v:1e-5,src:"assumed"},ka:{v:2e-8,src:"assumed",note:"about 0.03 N m at 12,000 rpm; to be fitted to coast-downs"}},teeth:2,tipRadius:{v:.095,src:"owner",note:"the 190 mm two-tooth bar (FACTS 5)"},thickness:{v:.00635,src:"owner"},kind:"undercutter",hulls:[{shape:{box:{center:[.1063,0,.006175],half:[.095,.015,.003175]}},material:"steel",note:"two-tooth bar, 190 x 30 x 6.35 mm, underside about 3 mm off the floor (FACTS 5)"}]},l0={name:Jd,weightClass:Qd,description:jd,mass:t0,cog:e0,inertia:n0,battery:i0,drive:s0,skids:r0,hulls:a0,weapon:o0},c0="Whopper",h0=3,u0="3 lb vertical spinner, 4WD on belted treads, TPU chassis with two forks. Test bed by the owner's permission. Values from RoborDriveSim's whopper-part-values.md (2026-12-16), each with that note's source tag; 'v1-tuned' values were tuned in RoborDriveSim to the owner's driving feedback and are not part values. Frame: origin at the chassis centre in plan, z up from the floor.",f0={v:1.36078,src:"owner",note:"exactly 3 lb (owner, 2026-12-16: 'so it's exactly 3 pounds, including the plate, everything'; the CAD leaves out electronics and other small parts). Built up from: the CAD parts at the owner's materials (1341 g, from RoborDriveSim's note, which counted the forks as aluminium, 63.9 g each, and set the chassis TPU fill to 32 % for that total); the forks as TPU instead (owner, 2026-12-16; 23.7 cm^3 each from the CAD at 1.21 g/cm^3 and the same 32 % fill: 127.9 g out, 18.3 g in); and the TPU bottom plate (39.1 g at the same fill; not in the CAD, see PHYSICS.md). That makes 1270.6 g; mass and inertia are scaled together by 1.07098 to 3 lb, so the parts keep their shares (scaling leaves the COG where it is)"},d0=[{v:.01045,src:"CAD",note:"CAD parts, TPU forks and the bottom plate together (17.7 mm with aluminium forks and no plate)"},{v:.00795,src:"CAD",note:"left of centre: weapon motor and pulley on the left (was 8.3 mm)"},{v:.03543,src:"CAD",note:"the forks were low and heavy; the plate is low and light (was 34.4 mm)"}],p0={xx:{v:.005631,src:"CAD",note:"roll; CAD parts, TPU forks (from the CAD's fork shapes) and plate about the combined COG, scaled to 3 lb; products of inertia not kept"},yy:{v:.003071,src:"CAD",note:"pitch; as above"},zz:{v:.007514,src:"CAD",note:"yaw; as above"}},m0={cells:{v:4,src:"owner",note:"GAONENG 4S 850 mAh (owner)"},vCell:{v:4,src:"owner",note:"nearer 4.0 V than 3.7 V per cell under weapon load (2026-12-16)"},R:{v:.035,src:"assumed",note:"whole pack (RoborDriveSim)"}},g0={motor:{kv:{v:2300,src:"catalogue",note:"Repeat Compact 1806 Mk2"},R:{v:.15,src:"estimated",note:"about 2x either way (RoborDriveSim)"},I0:{v:.5,src:"assumed",note:"not known; RoborDriveSim did not model it"},rotorJ:{v:8e-7,src:"estimated",note:"motor side (RoborDriveSim)"}},gear:{v:22.6,src:"catalogue",note:"gearbox 22.6:1; belts to both wheels 17T:17T (CAD)"},eta:{v:.82,src:"estimated"},esc:{mode:"brake",Imax:null},wheelJ:{v:11e-6,src:"assumed",note:"19 g tread ring at about 21 mm plus a 34 mm hub and pulley"},wheels:[{side:"left",center:[{v:.0232,src:"CAD"},{v:.1037,src:"CAD"},{v:.024,src:"CAD",note:"axles 24 mm up: 48 mm treads"}],radius:{v:.024,src:"owner",note:"48 mm 40A treads"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"left",center:[{v:-.0653,src:"CAD"},{v:.1037,src:"CAD"},.024],radius:{v:.024,src:"owner"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"right",center:[{v:.0232,src:"CAD"},{v:-.1037,src:"CAD"},.024],radius:{v:.024,src:"owner"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"right",center:[{v:-.0653,src:"CAD"},{v:-.1037,src:"CAD"},.024],radius:{v:.024,src:"owner"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}}]},_0=JSON.parse('[{"shape":{"points":[[-0.08496,0.12638,0.00433],[-0.08496,0.11939,0.00433],[-0.0525,0.1195,0.0375],[0.02684,0.11939,0.00433],[0.02699,0.12638,0.00438],[0.02692,0.11939,0.02613],[-0.0045,0.1155,0.0065],[-0.0065,0.1155,0.0345],[-0.0525,0.1225,0.0375],[0.0265,0.1265,0.0215],[-0.0405,0.1155,0.0345],[0.00575,0.12328,0.03498],[-0.0525,0.1235,0.0365],[-0.07016,0.12638,0.01906],[0.0058,0.11939,0.03492],[0.0265,0.1255,0.0265]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 5.7 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[-0.08496,-0.12638,0.00433],[-0.08496,-0.11939,0.00433],[-0.04902,-0.12635,0.00433],[-0.04902,-0.11939,0.00433],[-0.04901,-0.12637,0.01908],[-0.0495,-0.1195,0.0405],[-0.0495,-0.1225,0.0405],[-0.07016,-0.12638,0.01906]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 0.0 mm of open air, cuts at most 0.49 mm into the part"},{"shape":{"points":[[-0.049,-0.08798,0.04192],[-0.0655,-0.0955,0.0245],[-0.04956,-0.08743,0.00433],[-0.0492,-0.05017,0.00433],[-0.04904,-0.05031,0.03748],[-0.08496,-0.08743,0.00433],[-0.0609,-0.05003,0.03603],[-0.0707,-0.05003,0.00433],[-0.07699,-0.07686,0.03407],[-0.08496,-0.07473,0.00433],[-0.0767,-0.08743,0.03515]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate, DrivePlateRight; covers at most 5.1 mm of open air, cuts at most 0.49 mm into the part"},{"shape":{"points":[[-0.08496,0.08743,0.00433],[-0.0655,0.0955,0.0245],[-0.05205,0.08743,0.00433],[-0.06814,0.004,0.00433],[-0.0522,0.00433,0.00433],[-0.05209,0.00406,0.03711],[-0.05201,0.08743,0.04142],[-0.05993,0.00409,0.03615],[-0.08496,0.07473,0.00433],[-0.07699,0.07686,0.03407],[-0.0767,0.08743,0.03515],[-0.0685,0.0045,0.0055]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate, DrivePlateLeft; covers at most 8.6 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[-0.0605,-0.0495,0.0365],[-0.0595,0.0035,0.0365],[-0.07064,-0.04992,0.00433],[-0.0489,-0.08743,0.02998],[-0.03405,-0.08743,0.02974],[-0.06845,0.00397,0.00433],[-0.05199,0.08735,0.00433],[-0.0195,0.0045,0.0195],[-0.01901,0.08743,0.01957],[-0.04911,0.00397,0.03747],[-0.04886,-0.08743,0.00524],[-0.0262,-0.08217,0.00433],[-0.05178,0.08743,0.01999],[-0.01901,0.08743,0.0053],[-0.0192,0.00433,0.00433],[-0.02609,-0.08425,0.01695]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of bottom plate, Chassis; covers at most 5.1 mm of open air, cuts at most 2.91 mm into the part"},{"shape":{"points":[[-0.04718,0.10104,0.04192],[-0.00123,0.10104,0.04192],[-0.04718,0.12193,0.04192],[-0.00109,0.12196,0.04178],[-0.05196,0.11953,0.03717],[-0.05199,0.11939,0.03502],[-0.04185,0.10104,0.03557],[0.00571,0.11939,0.03501],[-0.05166,0.12326,0.03508],[-0.00656,0.10104,0.03557],[-0.0515,0.1235,0.0365],[-0.05196,0.12286,0.03717],[0.00561,0.12326,0.03512]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 5.4 mm of open air, cuts at most 0.31 mm into the part"},{"shape":{"points":[[-0.0295,0.0045,0.0355],[-0.05155,0.08743,0.03513],[0.02683,0.08743,0.03515],[-0.05199,0.00425,0.03712],[-0.03532,0.00411,0.04142],[-0.00656,0.10095,0.03557],[-0.05194,0.08735,0.04155],[-0.04718,0.10099,0.04192],[-0.0245,0.0325,0.0445],[0.0265,0.0285,0.0375],[0.02684,0.08743,0.04192],[0.0265,0.0505,0.0425],[-0.04185,0.10095,0.03557],[0.0065,0.0315,0.0435],[-0.00123,0.10099,0.04192],[0.0265,0.0295,0.0355]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 9.0 mm of open air, cuts at most 1.57 mm into the part"},{"shape":{"points":[[-0.04177,-0.09692,0.03557],[-0.00664,-0.09692,0.03557],[-0.04718,-0.09688,0.04192],[-0.04895,-0.08743,0.03012],[-0.05189,0.08743,0.03489],[-0.0515,0.0045,0.0205],[-0.0245,-0.0145,0.0445],[0.00391,-0.08743,0.04192],[0.0035,-0.0095,0.0415],[0.00388,-0.08743,0.03003],[-0.05177,0.08743,0.02025],[-0.03101,0.10764,0.02115],[-0.0195,0.0915,0.0345],[-0.00123,-0.09688,0.04192],[-0.019,0.08743,0.02017],[0.0035,-0.0105,0.0305]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, Repeat Compact 1806, DrivePlateLeft; covers at most 9.0 mm of open air, cuts at most 3.19 mm into the part"},{"shape":{"points":[[0.00393,-0.12422,0.03016],[-0.04899,-0.12423,0.03011],[0.004,-0.11939,0.03004],[-0.04718,-0.12193,0.04192],[-0.00109,-0.12196,0.04178],[-0.00123,-0.09713,0.04192],[-0.04718,-0.09713,0.04192],[0.00392,-0.11939,0.03654],[-0.04847,-0.11939,0.03006],[-0.04185,-0.09701,0.03557],[-0.00656,-0.09701,0.03557],[-0.0485,-0.1245,0.0315],[-0.04899,-0.12228,0.04012],[0.0035,-0.1235,0.0365]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 7.1 mm of open air, cuts at most 0.46 mm into the part"},{"shape":{"points":[[-0.04891,-0.11939,0.00451],[-0.04894,-0.11939,0.02985],[0.03199,-0.11939,0.0296],[-0.04899,-0.12638,0.00433],[0.03183,-0.11939,0.00433],[-0.04899,-0.12636,0.01915],[0.0315,-0.1265,0.0215],[-0.0485,-0.1255,0.0265],[-0.04875,-0.12428,0.02987],[0.03199,-0.12638,0.00438],[0.03197,-0.12428,0.02984]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 6.4 mm of open air, cuts at most 0.37 mm into the part"},{"shape":{"points":[[-0.0265,-0.0195,0.0175],[-0.0335,-0.0195,0.0175],[-0.0285,-0.0155,0.0295],[-0.0335,-0.0175,0.0295],[-0.03387,-0.08294,0.01711],[-0.02615,-0.08425,0.01718],[-0.02875,-0.10764,0.02297],[-0.02619,-0.08743,0.02992],[-0.0265,-0.0185,0.0295],[-0.034,-0.08743,0.02993],[-0.03274,-0.10764,0.023],[-0.0309,-0.10764,0.02512],[-0.03,-0.10764,0.02128],[-0.03,-0.10764,0.02498]]},"material":"tpu","paint":"#ef3e00","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Repeat Compact 1806, DrivePlateRight; covers at most 4.1 mm of open air, cuts at most 0.44 mm into the part"},{"shape":{"points":[[-0.02584,-0.08743,0.02999],[-0.0257,0.00383,0.00433],[-0.02594,-0.08217,0.00433],[0.03195,-0.08743,0.00433],[0.03183,-0.01102,0.00433],[0.03191,-0.01102,0.02985],[0.0258,0.00383,0.00433],[-0.00512,0.00389,0.02062],[-0.0255,0.0035,0.0205],[-0.01827,-0.08743,0.00433],[0.0235,-0.0905,0.0265],[0.03188,-0.08743,0.02999],[0.0258,0.00383,0.00943],[-0.0255,-0.0195,0.0295],[-0.0255,-0.0885,0.0225],[0.0035,-0.0095,0.0295]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of bottom plate, Chassis, DrivePlateRight; covers at most 9.0 mm of open air, cuts at most 0.81 mm into the part"},{"shape":{"points":[[0.0259,0.00419,0.00433],[0.02698,0.08743,0.00433],[0.0265,0.0295,0.0345],[0.02658,0.08743,0.03498],[0.0175,0.0075,0.0245],[-0.0175,0.0055,0.0275],[-0.0046,0.00406,0.02177],[-0.0085,0.0905,0.0075],[-0.01827,0.08743,0.00433],[-0.0185,0.0915,0.0345],[-0.0187,0.00433,0.00433],[-0.0185,0.0335,0.0345],[0.0255,0.0905,0.0245],[-0.00095,0.02921,0.035],[0.0259,0.00419,0.00943],[-0.0185,0.0055,0.0265]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of bottom plate, Chassis, DrivePlateLeft; covers at most 8.2 mm of open air, cuts at most 0.84 mm into the part"},{"shape":{"points":[[0.0565,-0.0125,0.0415],[0.07564,-0.01102,0.00433],[0.0045,-0.0095,0.0415],[0.00401,-0.08743,0.03021],[0.0322,-0.08743,0.00438],[0.0754,-0.09096,0.00433],[0.05394,-0.09098,0.04192],[0.00416,-0.08743,0.04192],[0.03232,-0.01102,0.00433],[0.0515,-0.0255,0.0455],[0.0835,-0.0565,0.0125],[0.08,-0.04324,0.00409],[0.0045,-0.0095,0.0305],[0.0045,-0.0135,0.0435],[0.0835,-0.0475,0.0125],[0.07996,-0.06143,0.0041]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate; covers at most 5.8 mm of open air, cuts at most 1.31 mm into the part"},{"shape":{"points":[[0.01073,-0.11939,0.03002],[0.01073,-0.12425,0.03002],[0.00407,-0.12425,0.03002],[0.00411,-0.11939,0.03018],[0.00404,-0.11939,0.03668],[0.0045,-0.1235,0.0365]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 0.0 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[0.02709,0.11939,0.00445],[0.04481,0.11939,0.00433],[0.045,0.11222,0.04192],[0.02708,0.11939,0.02628],[0.02704,0.12638,0.00443],[0.0275,0.1255,0.0265],[0.0275,0.1265,0.0215],[0.04498,0.12638,0.00438],[0.045,0.12631,0.0194],[0.04221,0.12193,0.04192],[0.04497,0.12229,0.04007],[0.04221,0.11499,0.04192],[0.04426,0.12193,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 4.6 mm of open air, cuts at most 0.49 mm into the part"},{"shape":{"points":[[0.04482,0.02921,0.03793],[0.0448,0.02933,0.00433],[0.045,0.09072,0.04192],[0.02738,0.02921,0.00433],[0.0275,0.0275,0.0065],[0.04488,0.08743,0.00433],[0.02723,0.08743,0.00438],[0.0272,0.08743,0.04192],[0.0405,0.0285,0.0375],[0.0275,0.0885,0.0275],[0.0445,0.0505,0.0425],[0.0275,0.0285,0.0375],[0.0365,0.0505,0.0435],[0.0275,0.0515,0.0435]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate; covers at most 2.0 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[0.0315,-0.1245,0.0305],[0.03113,-0.11939,0.03007],[0.03204,-0.12638,0.00443],[0.03208,-0.11939,0.00445],[0.04295,-0.11435,0.04192],[0.04282,-0.11939,0.00433],[0.04298,-0.12638,0.00438],[0.04221,-0.11499,0.04192],[0.04289,-0.12193,0.04192],[0.04295,-0.12638,0.01906],[0.0325,-0.1265,0.0215]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 3.0 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.06391,-0.12638,0.00433],[0.04303,-0.12638,0.00443],[0.06612,-0.113,0.00433],[0.04306,-0.11939,0.00445],[0.04442,-0.113,0.04192],[0.0554,-0.12638,0.01906],[0.0705,-0.1135,0.0045],[0.04426,-0.12193,0.04192],[0.04304,-0.11427,0.04192],[0.04301,-0.12638,0.01879],[0.04838,-0.11302,0.04192],[0.04303,-0.12193,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 3.0 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.0445,-0.1125,0.0405],[0.0655,-0.1125,0.0045],[0.04442,-0.11299,0.04192],[0.04516,-0.091,0.04192],[0.0701,-0.11297,0.00433],[0.06687,-0.091,0.00433],[0.07564,-0.10098,0.00433],[0.0655,-0.0915,0.0055],[0.07564,-0.09102,0.00433],[0.0555,-0.0915,0.0405],[0.05394,-0.10098,0.04192],[0.05391,-0.09107,0.04192],[0.04847,-0.11282,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 1.4 mm of open air, cuts at most 0.45 mm into the part"},{"shape":{"points":[[0.04517,0.02921,0.00433],[0.04501,0.05044,0.04192],[0.04513,0.08743,0.00438],[0.07564,0.09999,0.00433],[0.07564,0.02921,0.00433],[0.04593,0.09989,0.04192],[0.06789,0.09996,0.00433],[0.04532,0.02921,0.03793],[0.05126,0.02928,0.04098],[0.05394,0.09998,0.04192],[0.0715,0.0765,0.0205],[0.0765,0.0885,0.0065],[0.0605,0.0295,0.0365],[0.0505,0.0435,0.0455],[0.0565,0.0295,0.0405],[0.0545,0.0405,0.0435]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate; covers at most 7.0 mm of open air, cuts at most 0.91 mm into the part"},{"shape":{"points":[[0.06391,0.12638,0.00433],[0.06763,0.10006,0.00433],[0.04503,0.12638,0.00443],[0.04506,0.11939,0.00445],[0.04593,0.10006,0.04192],[0.05544,0.12638,0.01901],[0.0455,0.1225,0.0405],[0.0555,0.1005,0.0405],[0.04503,0.12637,0.01909],[0.07564,0.10032,0.00433],[0.04508,0.12015,0.04192],[0.05384,0.1,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 7.7 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.0345,0.0285,0.0965],[0.0315,0.0395,0.0955],[0.0395,0.0395,0.0945],[0.03596,0.04521,0.09919],[0.0325,0.0285,0.0985],[0.03424,0.02701,0.10095],[0.03021,0.04004,0.1006],[0.03235,0.04003,0.1052],[0.037,0.04521,0.1018],[0.03909,0.04003,0.10585],[0.0425,0.0395,0.0985],[0.0385,0.0285,0.1045],[0.0405,0.0285,0.0985],[0.0345,0.0285,0.1045],[0.0385,0.0285,0.0965],[0.0325,0.0285,0.1025]]},"material":"steel","paint":"#6b6e73","note":"ear bolts: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Revolve1[1], Boss-Extrude1, Cut-Extrude4, Revolve-Thin1; covers at most 0.0 mm of open air, cuts at most 1.13 mm into the part"},{"shape":{"points":[[0.0367,-0.02702,0.10196],[0.03621,-0.02702,0.09916],[0.0415,-0.0215,0.0955],[0.0417,-0.02185,0.10297],[0.0355,-0.0215,0.0935],[0.0315,-0.0215,0.0955],[0.03801,-0.02185,0.10631],[0.0385,-0.0105,0.1045],[0.03504,-0.02185,0.10648],[0.0405,-0.0105,0.1015],[0.0369,-0.00882,0.09872],[0.03102,-0.02185,0.1036],[0.0325,-0.0105,0.0985],[0.0325,-0.0105,0.1025],[0.0345,-0.0105,0.1045],[0.0375,-0.0105,0.0965]]},"material":"steel","paint":"#6b6e73","note":"ear bolts: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Revolve1[1], Boss-Extrude1, Cut-Extrude4; covers at most 0.0 mm of open air, cuts at most 1.10 mm into the part"},{"shape":{"points":[[0.0705,0.0265,0.0725],[0.06185,0.03874,0.0638],[0.0425,0.0395,0.0975],[0.0265,0.0285,0.0545],[0.06559,0.02609,0.03568],[0.04806,0.02921,0.04116],[0.0525,0.0385,0.0395],[0.02603,0.0389,0.05404],[0.0315,0.0355,0.1035],[0.06273,0.03874,0.05094],[0.0395,0.0355,0.1055],[0.03651,0.02921,0.10559],[0.03267,0.02921,0.10414],[0.0325,0.0395,0.0945],[0.0715,0.0265,0.0415],[0.0755,0.0265,0.0535]]},"material":"aluminium","paint":"#0e1113","note":"left ear: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left Ear; covers at most 5.4 mm of open air, cuts at most 1.89 mm into the part"},{"shape":{"points":[[0.0735,0.0255,0.0675],[0.06903,0.01016,0.07365],[0.07525,0.01016,0.05651],[0.0755,0.0255,0.0535],[0.06551,0.02591,0.03577],[0.05231,0.02599,0.08312],[0.05782,0.01016,0.08168],[0.0535,0.0085,0.0755],[0.0645,0.0075,0.0445],[0.06917,0.01016,0.03931],[0.0485,0.0145,0.0765],[0.0645,0.0255,0.0785],[0.0715,0.0255,0.0415],[0.06559,0.01524,0.03568],[0.0605,0.0115,0.0405],[0.0529,0.01524,0.08304]]},"material":"aluminium","paint":"#0e1113","note":"left ear: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left Ear; covers at most 6.3 mm of open air, cuts at most 1.99 mm into the part"},{"shape":{"points":[[0.0635,0.0545,0.0155],[0.08795,0.05461,0.00366],[0.05312,0.05503,0.04192],[0.08795,0.08636,0.00366],[0.08793,0.08259,0.01545],[0.088,0.06505,0.01895],[0.07506,0.05447,0.00433],[0.0645,0.0865,0.0135],[0.0525,0.0555,0.0385],[0.05301,0.08177,0.04192],[0.06001,0.07987,0.0403],[0.06001,0.05779,0.04029],[0.0625,0.0875,0.0295],[0.07527,0.08683,0.00433],[0.08793,0.05838,0.01545],[0.0525,0.0855,0.0335]]},"material":"tpu","paint":"#cacaca","note":"left fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of left pfork, Chassis; covers at most 2.2 mm of open air, cuts at most 1.62 mm into the part"},{"shape":{"points":[[0.15002,0.06149,0.00029],[0.0881,0.08636,0.00365],[0.15176,0.07798,0.00019],[0.11502,0.08636,0.00219],[0.0885,0.0595,0.0165],[0.14882,0.06501,0.00309],[0.15175,0.06299,0.00019],[0.14882,0.07596,0.00309],[0.088,0.07593,0.01895],[0.0885,0.0815,0.0165],[0.08804,0.08636,0.00913],[0.0881,0.05461,0.00365],[0.15099,0.07906,0.00024],[0.11502,0.05461,0.00219],[0.088,0.06505,0.01895],[0.08804,0.05461,0.00913]]},"material":"tpu","paint":"#cacaca","note":"left fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of left pfork; covers at most 1.0 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.0314,-0.01102,0.10197],[0.03621,-0.01102,0.10559],[0.0265,-0.0095,0.0545],[0.0275,-0.0205,0.0485],[0.0525,-0.0205,0.0395],[0.0325,-0.0215,0.0945],[0.04806,-0.01102,0.04116],[0.05431,-0.01102,0.04101],[0.06204,-0.01102,0.04937],[0.0315,-0.0175,0.1035],[0.06204,-0.02055,0.04937],[0.06349,-0.02055,0.0591],[0.06286,-0.01102,0.06151],[0.0435,-0.0205,0.0985],[0.03957,-0.01102,0.10431],[0.0395,-0.0175,0.1055]]},"material":"aluminium","paint":"#0e1113","note":"right ear: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Right Ear; covers at most 4.1 mm of open air, cuts at most 1.98 mm into the part"},{"shape":{"points":[[0.07614,-0.06817,0.0043],[0.0825,-0.0365,0.0035],[0.0825,-0.0685,0.0035],[0.07614,-0.03642,0.0043],[0.08298,-0.03966,0.01892],[0.06001,-0.0396,0.04029],[0.08298,-0.06493,0.01892],[0.06001,-0.06169,0.04029],[0.05511,-0.06318,0.04161],[0.0635,-0.0695,0.0285],[0.05806,-0.0665,0.03513],[0.0825,-0.0685,0.0125],[0.0775,-0.0695,0.0055],[0.0555,-0.0375,0.0415],[0.0675,-0.0345,0.0225],[0.08295,-0.03642,0.01146]]},"material":"tpu","paint":"#d2d2d2","note":"right fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of right pfork; covers at most 1.0 mm of open air, cuts at most 1.03 mm into the part"},{"shape":{"points":[[0.0835,-0.0365,0.0035],[0.0835,-0.0685,0.0035],[0.08308,-0.03642,0.01153],[0.1518,-0.045,0.00019],[0.14815,-0.04711,0.00347],[0.0835,-0.0405,0.0195],[0.0835,-0.0595,0.0205],[0.11502,-0.03642,0.00219],[0.14886,-0.05783,0.00306],[0.11502,-0.06817,0.00219],[0.0835,-0.0685,0.0125],[0.15078,-0.06101,0.00025],[0.08309,-0.06492,0.01883],[0.15002,-0.04331,0.00029],[0.0835,-0.0385,0.0175],[0.15169,-0.06001,0.0002]]},"material":"tpu","paint":"#d2d2d2","note":"right fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of right pfork; covers at most 2.2 mm of open air, cuts at most 0.58 mm into the part"},{"shape":{"points":[[-0.0095,0.0385,0.0195],[-0.0335,0.0385,0.0415],[-0.0005,0.0375,0.0575],[-0.0005,0.0295,0.0075],[-0.0005,-0.0115,0.0075],[-0.0005,-0.0205,0.0435],[-0.0135,-0.0245,0.0235],[-0.0345,-0.0115,0.0075],[-0.0005,-0.0185,0.0585],[-0.0335,-0.0185,0.0425],[-0.0345,0.0295,0.0075],[-0.0445,0.0265,0.0215],[-0.0395,0.0295,0.0395],[-0.0345,-0.0225,0.0225],[-0.0445,-0.0115,0.0215],[-0.0395,-0.0115,0.0395]]},"material":"aluminium","paint":"#c8d2d8","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Part 15, 2315, Left W Plate, Right W Plate; covers at most 8.5 mm of open air, cuts at most 2.53 mm into the part"},{"shape":{"points":[[0.00033,-0.00137,0.015],[0.0005,-0.0095,0.0585],[0.0155,-0.0075,0.0555],[0.0155,-0.0265,0.0355],[0.0035,-0.0115,0.0075],[0.01597,-0.00785,0.02892],[0.0155,-0.0305,0.0415],[0.0035,-0.0075,0.0075],[0,-0.01844,0.05822],[0.0155,-0.0255,0.0475],[0.0135,-0.0305,0.0395],[0.0005,-0.0205,0.0435],[0.0005,-0.0115,0.0075],[0.01596,-0.01102,0.05512],[0.00255,-0.00137,0.015],[0.0005,-0.0075,0.0075]]},"material":"aluminium","paint":"#f47700","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Right W Plate, Part 15, WeaponSupportRight; covers at most 5.9 mm of open air, cuts at most 1.16 mm into the part"},{"shape":{"points":[[0.0205,0.0075,0.0655],[0.0005,0.0075,0.0565],[0.01564,0.02603,0.04805],[0.0225,0.0105,0.0665],[0.00645,0.03721,0.04806],[0.00001,0.03721,0.04803],[0.0005,0.0375,0.0575],[0.00006,0.02604,0.04822],[0.0225,0.0165,0.0665],[0.00015,0.00889,0.05895],[0.003,0.03555,0.06026],[0.0155,0.0325,0.0485],[0.01948,0.02099,0.06806],[0.01718,0.00889,0.06698],[0.00001,0.0354,0.05887],[0.01948,0.01143,0.06806]]},"material":"aluminium","paint":"#13110e","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Part 15, Left W Plate; covers at most 5.5 mm of open air, cuts at most 0.70 mm into the part"},{"shape":{"points":[[0.00006,0.02603,0.04781],[0.0005,0.0345,0.0475],[0.0005,0.0385,0.0445],[0.0155,0.0435,0.0475],[0.01595,0.02603,0.04783],[0.0005,0.0325,0.0145],[0.0145,0.0515,0.0395],[0.0135,0.0495,0.0435],[0.0035,0.0295,0.0075],[0.01597,0.02603,0.02892],[0.00033,0.02006,0.015],[0.0155,0.0495,0.0435],[0.0035,0.0265,0.0075],[0.0005,0.0265,0.0075],[0.0005,0.0295,0.0075],[0.00255,0.02006,0.015]]},"material":"aluminium","paint":"#f47700","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left W Plate, WeaponSupportLeft, Part 12; covers at most 5.0 mm of open air, cuts at most 0.89 mm into the part"},{"shape":{"points":[[0.01603,-0.00785,0.0549],[0.0165,-0.0075,0.0285],[0.0165,-0.0265,0.0355],[0.0165,-0.0305,0.0415],[0.0245,-0.0325,0.0435],[0.0445,-0.0305,0.0395],[0.0477,-0.02351,0.0659],[0.0585,-0.0215,0.0595],[0.0495,-0.0095,0.0745],[0.0345,-0.0105,0.0715],[0.0545,-0.0055,0.0545],[0.0585,-0.0095,0.0525],[0.04793,-0.01294,0.03904],[0.0585,-0.0215,0.0525],[0.0425,-0.0245,0.0355],[0.0585,-0.0095,0.0605]]},"material":"aluminium","paint":"#cacaca","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Right W Plate, WeaponSupportRight; covers at most 3.3 mm of open air, cuts at most 2.14 mm into the part"},{"shape":{"points":[[0.0165,0.0495,0.0385],[0.0165,0.0275,0.0275],[0.0165,0.0255,0.0565],[0.0165,0.0495,0.0435],[0.0515,0.0245,0.0505],[0.0505,0.0275,0.0735],[0.0505,0.0365,0.0345],[0.0515,0.0455,0.0375],[0.0445,0.0515,0.0395],[0.04605,0.0417,0.06566],[0.0565,0.0405,0.0635],[0.0345,0.0285,0.0715],[0.05736,0.02603,0.05898],[0.0575,0.0275,0.0505],[0.04777,0.02921,0.03802],[0.0585,0.0405,0.0525]]},"material":"aluminium","paint":"#cacaca","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left W Plate, WeaponSupportLeft; covers at most 4.1 mm of open air, cuts at most 2.20 mm into the part"},{"shape":{"points":[[0.0565,-0.0245,0.0575],[0.0515,-0.0265,0.0465],[0.0545,0.0285,0.0575],[0.0395,-0.0295,0.0545],[0.0365,-0.0185,0.0535],[0.0425,-0.0295,0.0465],[0.04592,-0.03661,0.05723],[0.04439,-0.02974,0.0628],[0.0445,0.0285,0.0515],[0.05058,-0.03661,0.05598],[0.0515,0.0285,0.0515],[0.0425,0.0285,0.0595],[0.05549,-0.02979,0.05603],[0.052,-0.02973,0.06281],[0.04904,-0.03531,0.06002],[0.0505,0.0285,0.0625]]},"material":"steel","paint":"#6b6e73","note":"weapon axle: CAD fit (tools/cad2hulls.ts, 2026-12-19) of 92981A308, 94645A210; covers at most 4.0 mm of open air, cuts at most 1.44 mm into the part"},{"shape":{"points":[[0.04201,0.04228,0.05134],[0.0455,0.0435,0.0465],[0.0465,0.0375,0.0555],[0.0405,0.0435,0.0595],[0.0455,0.0455,0.0465],[0.0465,0.0375,0.0575],[0.0425,0.0425,0.0635],[0.0545,0.0425,0.0505],[0.05578,0.04362,0.05614],[0.0565,0.0425,0.0545],[0.0405,0.0445,0.0545],[0.0495,0.0375,0.0585],[0.0525,0.0425,0.0645],[0.052,0.04362,0.06298],[0.0495,0.0375,0.0545],[0.0565,0.0425,0.0595]]},"material":"steel","paint":"#6b6e73","note":"weapon axle: CAD fit (tools/cad2hulls.ts, 2026-12-19) of 92981A308; covers at most 1.4 mm of open air, cuts at most 0.71 mm into the part"}]'),v0={axis:[0,{v:-1,src:"owner",note:"spins so it hits opponents up: the tooth rises at the front. Axis -y makes a positive command do that"},0],center:[{v:.0482,src:"CAD"},0,{v:.0564,src:"CAD"}],J:{v:1578e-7,src:"CAD",note:"about the axle, from the CAD's solids (2026-12-16): blade 139.9 g steel 1.424e-4, pulley 36.8 g aluminium 1.03e-5, the bearings' outer races 18.5 g steel 2.7e-6, the three pulley bolts 4.2 g steel 2.2e-6, spacers 4.1 g aluminium 1.7e-7 (materials by the owner's rule: steel weapon and screws, everything else aluminium). Was 1.56e-4 from RoborDriveSim's note. Motor rotor not included"},motor:{kv:{v:1800,src:"owner",note:"BadAss 2315 1800 KV (owner, 2026-12-16)"},R:{v:.027,src:"catalogue",note:"BadAss 2315 1800 KV, phase to phase (0.041 per phase, delta), badasspower.com 2026-12-16"},I0:{v:1.98,src:"catalogue",note:"no-load current at 10 V; the model holds it constant at all speeds"},rotorJ:{v:6e-6,src:"assumed",note:"29.1 mm can (catalogue), rotor about 35 g of the motor's 75.2 g at about 13 mm"}},gear:{v:1.144,src:"CAD",note:"belt runs on the motor's can (owner): weapon pulley 33.3 mm (CAD wrap fit) over the 29.1 mm can (catalogue). Between 1.14 and 1.2 (the CAD's rough small-wrap fit gave 1.2)"},eta:{v:.85,src:"v1-tuned"},esc:{mode:"coast",Imax:{v:50,src:"v1-tuned",note:"an earlier 60 A was assumed"},dragBrake:{v:9,src:"v1-tuned",note:"the owner said v1's weapon coasted too long"},maxDuty:{v:.853,src:"owner",note:"'They limit the RPM a little bit' (owner, 2026-12-16), and the owner thinks it is an endpoint (2026-12-16). 0.853 is the duty that holds the weapon at about 21,000 rpm (250 mph at the 50.8 mm tooth) in this sim: 20,994 rpm, 90 % of 21,000 in 1.40 s"}},drag:{c0:{v:.003,src:"v1-tuned",note:"belt friction, N m"},c1:0,ka:{v:3e-9,src:"v1-tuned",note:"air, N m per (rad/s)^2"}},teeth:1,tipRadius:{v:.0508,src:"CAD",note:"one tooth; the rest of the rim at 44 mm"},thickness:{v:.0076,src:"CAD"},kind:"vertical",hulls:[{shape:{prism:{axis:"y",poly:[[.0482,.0564],[.08237,.05677],[.06512,.06921]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"scallop ahead of the tooth's face, first part. The blade's outline from the CAD (Weapon part, sectioned at mid-thickness; owner 2026-12-16: the disc shape was far from the real blade), turned so the tooth's leading corner is the physics tooth at rotor angle 0, split into five convex pieces that overfill the outline by at most 1 mm and are trimmed by at most 0.2 mm; the 13 mm bore is filled (the axle)"},{shape:{prism:{axis:"y",poly:[[.0482,.0564],[.06512,.06921],[.05137,.08717]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"scallop ahead of the tooth's face, second part"},{shape:{prism:{axis:"y",poly:[[.00475,.05403],[.00548,.04703],[.00716,.04054],[.00979,.03434],[.01213,.03032],[.02968,.03343],[.0482,.0564],[.05137,.08717],[.04539,.10068],[.03857,.09939],[.03437,.09804],[.03016,.09621],[.02427,.09272],[.02054,.08981],[.01752,.08695],[.01443,.08338],[.01182,.07969],[.00863,.07371],[.00636,.06732],[.00542,.06308],[.00486,.05858]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"counterweight: the 44 mm rim and the hub"},{shape:{prism:{axis:"y",poly:[[.02968,.03343],[.04975,.03196],[.06756,.03302],[.0482,.0564]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"cut-out behind the counterweight"},{shape:{prism:{axis:"y",poly:[[.0482,.0564],[.06756,.03302],[.07287,.03183],[.07603,.0321],[.09592,.04101],[.09691,.04209],[.09813,.04703],[.0988,.05186],[.099,.05651]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"the tooth: its 16.3 degree land at 50.8 mm and its back"}]},x0={name:c0,weightClass:h0,description:u0,mass:f0,cog:d0,inertia:p0,battery:m0,drive:g0,hulls:_0,weapon:v0};const gc="187",_s={ROTATE:0,DOLLY:1,PAN:2},ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},M0=0,ih=1,S0=2,ma=1,y0=2,ar=3,gi=0,ln=1,an=2,vs=0,di=1,mr=2,sh=3,rh=4,b0=5,ds=100,E0=101,w0=102,A0=103,T0=104,R0=200,C0=201,P0=202,D0=203,Qu=204,ju=205,L0=206,I0=207,N0=208,U0=209,F0=210,O0=211,z0=212,B0=213,k0=214,fl=0,dl=1,pl=2,gr=3,ml=4,gl=5,_l=6,vl=7,tf=0,H0=1,G0=2,Qn=0,ef=1,nf=2,sf=3,rf=4,af=5,of=6,lf=7,cf=300,Ts=301,_r=302,ho=303,uo=304,Fa=1e3,On=1001,xl=1002,ue=1003,V0=1004,Dr=1005,De=1006,fo=1007,Zn=1008,on=1009,hf=1010,uf=1011,vr=1012,_c=1013,Hn=1014,zn=1015,Ln=1016,vc=1017,xc=1018,Rs=1020,ff=35902,df=35899,pf=1021,mf=1022,vn=1023,_i=1026,ui=1027,gf=1028,Mc=1029,Hi=1030,Sc=1031,yc=1033,ga=33776,_a=33777,va=33778,xa=33779,Ml=35840,Sl=35841,yl=35842,bl=35843,El=36196,wl=37492,Al=37496,Tl=37488,Rl=37489,Oa=37490,Cl=37491,Pl=37808,Dl=37809,Ll=37810,Il=37811,Nl=37812,Ul=37813,Fl=37814,Ol=37815,zl=37816,Bl=37817,kl=37818,Hl=37819,Gl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,$l=36284,za=36285,Kl=36286,W0=3200,ah=0,X0=1,Cn="",mn="srgb",Ba="srgb-linear",ka="linear",ge="srgb",po=7680,q0=519,Y0=512,$0=513,K0=514,_f=515,Z0=516,J0=517,vf=518,xf=519,Mf=35044,mo=35048,oh="300 es",Dn=2e3,Ha=2001;function Q0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function j0(){const i=xr("canvas");return i.style.display="block",i}const lh={};function Ga(...i){const t="THREE."+i.shift();console.log(t,...i)}function Sf(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xt(...i){i=Sf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Sf(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ma(...i){const t=i.join(" ");t in lh||(lh[t]=!0,Xt(...i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ep={[fl]:fl,[pl]:_l,[ml]:ml,[gr]:gl,[dl]:dl,[_l]:pl,[vl]:vl,[gl]:gr};class Mi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sa=Math.PI/180,Zl=180/Math.PI;function Vi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function np(i,t){return(i%t+t)%t}function go(i,t,e){return(1-e)*i+e*t}function ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function to(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(i,t){if(t.constructor===Float32Array)return i;const e=to(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bf(i,t){if(t.constructor===Float32Array)return i;const e=to(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const sp={DEG2RAD:Sa},Gc=class Gc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gc.prototype.isVector2=!0;let Ft=Gc;class un{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*x;p<0&&(d=-d,u=-u,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const _=Math.acos(p),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+x*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+x*o;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vc=class Vc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _o.copy(this).projectOnVector(t),this.sub(_o)}reflect(t){return this.sub(_o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vc.prototype.isVector3=!0;let H=Vc;const _o=new H,ch=new un,Wc=class Wc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],S=s[4],M=s[7],b=s[2],E=s[5],v=s[8];return r[0]=a*x+o*_+l*b,r[3]=a*p+o*S+l*E,r[6]=a*g+o*M+l*v,r[1]=c*x+h*_+f*b,r[4]=c*p+h*S+f*E,r[7]=c*g+h*M+f*v,r[2]=d*x+u*_+m*b,r[5]=d*p+u*S+m*E,r[8]=d*g+u*M+m*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vo.makeScale(t,e)),this}rotate(t){return Ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vo.makeRotation(-t)),this}translate(t,e){return Ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wc.prototype.isMatrix3=!0;let Yt=Wc;const vo=new Yt,hh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){const i={enabled:!0,workingColorSpace:Ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ba]:{primaries:t,whitePoint:n,transfer:ka,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:hh,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const ae=rp();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Xi;class ap{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xi===void 0&&(Xi=xr("canvas")),Xi.width=t.width,Xi.height=t.height;const s=Xi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let op=0;class bc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ap.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}let lp=0;const Mo=new H;class qe extends Mi{constructor(t=qe.DEFAULT_IMAGE,e=qe.DEFAULT_MAPPING,n=On,s=On,r=De,a=Zn,o=vn,l=on,c=qe.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Vi(),this.name="",this.source=new bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mo).x}get height(){return this.source.getSize(Mo).y}get depth(){return this.source.getSize(Mo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=cf;qe.DEFAULT_ANISOTROPY=1;const Xc=class Xc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(u+1)/2,b=(g+1)/2,E=(h+d)/4,v=(f+x)/4,y=(m+p)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=v/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=y/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xc.prototype.isVector4=!0;let Re=Xc;class cp extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends cp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ef extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hp extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ue,this.minFilter=ue,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const ja=class ja{constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ja().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=a*h,u=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d+x*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,m=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,u=a*f,m=o*h,x=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-x*f}else if(t.order==="XZY"){const d=a*l,u=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,fp)}lookAt(t,e,n){const s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),si.crossVectors(n,cn),si.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),si.crossVectors(n,cn)),si.normalize(),Lr.crossVectors(cn,si),s[0]=si.x,s[4]=Lr.x,s[8]=cn.x,s[1]=si.y,s[5]=Lr.y,s[9]=cn.y,s[2]=si.z,s[6]=Lr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],S=n[7],M=n[11],b=n[15],E=s[0],v=s[4],y=s[8],P=s[12],T=s[1],D=s[5],L=s[9],F=s[13],C=s[2],O=s[6],k=s[10],B=s[14],Z=s[3],z=s[7],q=s[11],Q=s[15];return r[0]=a*E+o*T+l*C+c*Z,r[4]=a*v+o*D+l*O+c*z,r[8]=a*y+o*L+l*k+c*q,r[12]=a*P+o*F+l*B+c*Q,r[1]=h*E+f*T+d*C+u*Z,r[5]=h*v+f*D+d*O+u*z,r[9]=h*y+f*L+d*k+u*q,r[13]=h*P+f*F+d*B+u*Q,r[2]=m*E+x*T+p*C+g*Z,r[6]=m*v+x*D+p*O+g*z,r[10]=m*y+x*L+p*k+g*q,r[14]=m*P+x*F+p*B+g*Q,r[3]=_*E+S*T+M*C+b*Z,r[7]=_*v+S*D+M*O+b*z,r[11]=_*y+S*L+M*k+b*q,r[15]=_*P+S*F+M*B+b*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=l*u-c*d,S=o*u-c*f,M=o*d-l*f,b=a*u-c*h,E=a*d-l*h,v=a*f-o*h;return e*(x*_-p*S+g*M)-n*(m*_-p*b+g*E)+s*(m*S-x*b+g*v)-r*(m*M-x*E+p*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*o-n*a,S=e*l-s*a,M=e*c-r*a,b=n*l-s*o,E=n*c-r*o,v=s*c-r*l,y=h*x-f*m,P=h*p-d*m,T=h*g-u*m,D=f*p-d*x,L=f*g-u*x,F=d*g-u*p,C=_*F-S*L+M*D+b*T-E*P+v*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/C;return t[0]=(o*F-l*L+c*D)*O,t[1]=(s*L-n*F-r*D)*O,t[2]=(x*v-p*E+g*b)*O,t[3]=(d*E-f*v-u*b)*O,t[4]=(l*T-a*F-c*P)*O,t[5]=(e*F-s*T+r*P)*O,t[6]=(p*M-m*v-g*S)*O,t[7]=(h*v-d*M+u*S)*O,t[8]=(a*L-o*T+c*y)*O,t[9]=(n*T-e*L-r*y)*O,t[10]=(m*E-x*M+g*_)*O,t[11]=(f*M-h*E-u*_)*O,t[12]=(o*P-a*D-l*y)*O,t[13]=(e*D-n*P+s*y)*O,t[14]=(x*S-m*b-p*_)*O,t[15]=(h*b-f*S+d*_)*O,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,x=a*h,p=a*f,g=o*f,_=l*c,S=l*h,M=l*f,b=n.x,E=n.y,v=n.z;return s[0]=(1-(x+g))*b,s[1]=(u+M)*b,s[2]=(m-S)*b,s[3]=0,s[4]=(u-M)*E,s[5]=(1-(d+g))*E,s[6]=(p+_)*E,s[7]=0,s[8]=(m+S)*v,s[9]=(p-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=qi.set(s[0],s[1],s[2]).length();const o=qi.set(s[4],s[5],s[6]).length(),l=qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Sn.copy(this);const c=1/a,h=1/o,f=1/l;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=f,Sn.elements[9]*=f,Sn.elements[10]*=f,e.setFromRotationMatrix(Sn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Dn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Dn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ha)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s);let m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Dn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ha)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ja.prototype.isMatrix4=!0;let Ae=ja;const qi=new H,Sn=new Ae,up=new H(0,0,0),fp=new H(1,1,1),si=new H,Lr=new H,cn=new H,fh=new Ae,dh=new un;class Gi{constructor(t=0,e=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class wf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dp=0;const ph=new H,Yi=new un,Vn=new Ae,Ir=new H,Hs=new H,pp=new H,mp=new un,mh=new H(1,0,0),gh=new H(0,1,0),_h=new H(0,0,1),vh={type:"added"},gp={type:"removed"},$i={type:"childadded",child:null},So={type:"childremoved",child:null};class He extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new H,e=new Gi,n=new un,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Yt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Hs,Ir,this.up):Vn.lookAt(Ir,Hs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),$i.child=t,this.dispatchEvent($i),$i.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}He.DEFAULT_UP=new H(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xn extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _p={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=np(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=Af[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ae.workingToColorSpace(Ze.copy(this),t),Math.round(ee(Ze.r*255,0,255))*65536+Math.round(ee(Ze.g*255,0,255))*256+Math.round(ee(Ze.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ze.copy(this),e);const n=Ze.r,s=Ze.g,r=Ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=mn){ae.workingToColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,s=Ze.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Nr);const n=go(ri.h,Nr.h,e),s=go(ri.s,Nr.s,e),r=go(ri.l,Nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new qt;qt.NAMES=Af;class Ec extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const yn=new H,Wn=new H,Eo=new H,Xn=new H,Ki=new H,Zi=new H,xh=new H,wo=new H,Ao=new H,To=new H,Ro=new Re,Co=new Re,Po=new Re;class gn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Wn.subVectors(n,e),Eo.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(Wn),l=yn.dot(Eo),c=Wn.dot(Wn),h=Wn.dot(Eo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(a,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ro.setScalar(0),Co.setScalar(0),Po.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Po.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Po,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Wn.subVectors(t,e),yn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),yn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Ki.subVectors(s,n),Zi.subVectors(r,n),wo.subVectors(t,n);const l=Ki.dot(wo),c=Zi.dot(wo);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);const h=Ki.dot(Ao),f=Zi.dot(Ao);if(h>=0&&f<=h)return e.copy(s);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ki,a);To.subVectors(t,r);const u=Ki.dot(To),m=Zi.dot(To);if(m>=0&&u<=m)return e.copy(r);const x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Zi,o);const p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return xh.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(xh,o);const g=1/(p+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Ki,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Er{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Fr.subVectors(this.max,Gs),Ji.subVectors(t.a,Gs),Qi.subVectors(t.b,Gs),ji.subVectors(t.c,Gs),ai.subVectors(Qi,Ji),oi.subVectors(ji,Qi),wi.subVectors(Ji,ji);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-wi.z,wi.y,ai.z,0,-ai.x,oi.z,0,-oi.x,wi.z,0,-wi.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-wi.y,wi.x,0];return!Do(e,Ji,Qi,ji,Fr)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,Ji,Qi,ji,Fr))?!1:(Or.crossVectors(ai,oi),e=[Or.x,Or.y,Or.z],Do(e,Ji,Qi,ji,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,Ur=new Er,Ji=new H,Qi=new H,ji=new H,ai=new H,oi=new H,wi=new H,Gs=new H,Fr=new H,Or=new H,Ai=new H;function Do(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);const o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=t.dot(Ai),c=e.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Pe=new H,zr=new Ft;let vp=0;class Ne extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?to(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.array)}}class Tf extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Rf extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ue extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}const xp=new Er,Vs=new H,Lo=new H;class wr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Lo)),this.expandByPoint(Vs.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Mp=0;const pn=new Ae,Io=new He,ts=new H,hn=new Er,Ws=new Er,ke=new H;class tn extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Q0(t)?Rf:Tf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Io.lookAt(t),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(hn.min,Ws.min),hn.expandByPoint(ke),ke.addVectors(hn.max,Ws.max),hn.expandByPoint(ke)):(hn.expandByPoint(Ws.min),hn.expandByPoint(Ws.max))}hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),ke.add(ts)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new H,l[P]=new H;const h=new H,f=new H,d=new H,u=new Ft,m=new Ft,x=new Ft,p=new H,g=new H;function _(P,T,D){c[P]=c[T]=c[D]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,T),d.fromBufferAttribute(n,D),u.fromBufferAttribute(r,P),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,D),f.sub(h),d.sub(h),m.sub(u),x.sub(u);const L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(L),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(L),o[P].add(p),o[T].add(p),o[D].add(p),l[P].add(g),l[T].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,T=S.length;P<T;++P){const D=S[P],L=D.start,F=D.count;for(let C=L,O=L+F;C<O;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new H,b=new H,E=new H,v=new H;function y(P){E.fromBufferAttribute(s,P),v.copy(E);const T=o[P];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(v,T);const L=b.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,T=n.count;P<T;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,f=new H;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,m=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new Ne(d,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new tn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mf,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Mh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Vi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const nn=new H;class Cs{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?to(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Cs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.data.array)}}const No=new H,Sp=new H,yp=new Yt;class Kn{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=No.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(No),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yp.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let bp=0;class Us extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=di,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qu,this.blendDst=ju,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=q0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=po,this.stencilZFail=po,this.stencilZPass=po,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Jl extends Us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Xs=new H,ns=new H,is=new H,ss=new Ft,qs=new Ft,Pf=new Ae,Br=new H,Ys=new H,kr=new H,Sh=new Ft,Uo=new Ft,yh=new Ft;class bh extends He{constructor(t=new Jl){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new tn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cf(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new Cs(n,3,0,!1)),es.setAttribute("uv",new Cs(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Pf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Hr(Br.set(-.5,-.5,0),is,a,ns,s,r),Hr(Ys.set(.5,-.5,0),is,a,ns,s,r),Hr(kr.set(.5,.5,0),is,a,ns,s,r),Sh.set(0,0),Uo.set(1,0),yh.set(1,1);let o=t.ray.intersectTriangle(Br,Ys,kr,!1,Xs);if(o===null&&(Hr(Ys.set(-.5,.5,0),is,a,ns,s,r),Uo.set(0,1),o=t.ray.intersectTriangle(Br,kr,Ys,!1,Xs),o===null))return;const l=t.ray.origin.distanceTo(Xs);l<t.near||l>t.far||e.push({distance:l,point:Xs.clone(),uv:gn.getInterpolation(Xs,Br,Ys,kr,Sh,Uo,yh,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Hr(i,t,e,n,s,r){ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*ss.x-s*ss.y,qs.y=s*ss.x+r*ss.y):qs.copy(ss),i.copy(t),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(Pf)}const Yn=new H,Fo=new H,Gr=new H,Vr=new H;class wc{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fo.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Fo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=Vr.dot(this.direction),l=-Vr.dot(Gr),c=Vr.lengthSq(),h=Math.abs(1-a*a);let f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){const x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fo).addScaledVector(Gr,d),u}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=e.x-a.x,x=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,S=n.z-a.z,M=Math.abs(l),b=Math.abs(c),E=Math.abs(h);let v,y,P,T,D,L,F,C,O,k,B,Z;if(M>=b&&M>=E?(P=l,L=f,O=m,Z=g,l>=0?(v=c,y=h,T=d,D=u,F=x,C=p,k=_,B=S):(v=h,y=c,T=u,D=d,F=p,C=x,k=S,B=_)):b>=E?(P=c,L=d,O=x,Z=_,c>=0?(v=h,y=l,T=u,D=f,F=p,C=m,k=S,B=g):(v=l,y=h,T=f,D=u,F=m,C=p,k=g,B=S)):(P=h,L=u,O=p,Z=S,h>=0?(v=l,y=c,T=f,D=d,F=m,C=x,k=g,B=_):(v=c,y=l,T=d,D=f,F=x,C=m,k=_,B=g)),P===0)return null;const z=v/P,q=y/P,Q=1/P,at=T-z*L,ft=D-q*L,$=F-z*O,rt=C-q*O,lt=k-z*Z,G=B-q*Z,V=lt*rt-G*$,K=at*G-ft*lt,ht=$*ft-rt*at;if(s){if(V<0||K<0||ht<0)return null}else if((V<0||K<0||ht<0)&&(V>0||K>0||ht>0))return null;const j=V+K+ht;if(j===0)return null;const ot=Q*(V*L+K*O+ht*Z);return(j>0?ot<0:ot>0)?null:this.at(ot/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Df extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=tf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Eh=new Ae,Ti=new wc,Wr=new wr,wh=new H,Xr=new H,qr=new H,Yr=new H,Oo=new H,$r=new H,Ah=new H,Kr=new H;class xe extends He{constructor(t=new tn,e=new Df){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(Oo.fromBufferAttribute(f,t),a?$r.addScaledVector(Oo,h):$r.addScaledVector(Oo.sub(e),h))}e.add($r)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(Wr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Wr,wh)===null||Ti.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(Eh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=a[p.materialIndex],_=Math.max(p.start,u.start),S=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let M=_,b=S;M<b;M+=3){const E=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);s=Zr(this,g,t,n,c,h,f,E,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const _=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);s=Zr(this,a,t,n,c,h,f,_,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=a[p.materialIndex],_=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let M=_,b=S;M<b;M+=3){const E=M,v=M+1,y=M+2;s=Zr(this,g,t,n,c,h,f,E,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){const _=p,S=p+1,M=p+2;s=Zr(this,a,t,n,c,h,f,_,S,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Ep(i,t,e,n,s,r,a,o){let l;if(t.side===ln?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Kr);return c<e.near||c>e.far?null:{distance:c,point:Kr.clone(),object:i}}function Zr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Xr),i.getVertexPosition(l,qr),i.getVertexPosition(c,Yr);const h=Ep(i,t,e,n,Xr,qr,Yr,Ah);if(h){const f=new H;gn.getBarycoord(Ah,Xr,qr,Yr,f),s&&(h.uv=gn.getInterpolatedAttribute(s,o,l,c,f,new Ft)),r&&(h.uv1=gn.getInterpolatedAttribute(r,o,l,c,f,new Ft)),a&&(h.normal=gn.getInterpolatedAttribute(a,o,l,c,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new H,materialIndex:0};gn.getNormal(Xr,qr,Yr,d.normal),h.face=d,h.barycoord=f}return h}class Ql extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ue,h=ue,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jr extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ri=new wr,wp=new Ft(.5,.5),Qr=new H;class Va{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,u-h,g-m,b-_).normalize(),s[1].setComponents(c+a,u+h,g+m,b+_).normalize(),s[2].setComponents(c+o,u+f,g+x,b+S).normalize(),s[3].setComponents(c-o,u-f,g-x,b-S).normalize(),n)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,u-d,g-p,b-M).normalize();else if(s[4].setComponents(c-l,u-d,g-p,b-M).normalize(),e===Dn)s[5].setComponents(c+l,u+d,g+p,b+M).normalize();else if(e===Ha)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){Ri.center.set(0,0,0);const e=wp.distanceTo(t.center);return Ri.radius=.7071067811865476+e,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Qr.x=s.normal.x>0?t.max.x:t.min.x,Qr.y=s.normal.y>0?t.max.y:t.min.y,Qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Th=new Ae;class Ac{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Va),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Va),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Ac().copy(this)}}class Ap extends Us{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wa=new H,Xa=new H,Rh=new Ae,$s=new wc,jr=new wr,zo=new H,Ch=new H;class Tp extends He{constructor(t=new tn,e=new Ap){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wa.fromBufferAttribute(e,s-1),Xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);t.setAttribute("lineDistance",new Ue(n,1))}else Xt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;Rh.copy(s).invert(),$s.copy(t.ray).applyMatrix4(Rh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=u,p=m-1;x<p;x+=c){const g=h.getX(x),_=h.getX(x+1),S=ta(this,t,$s,l,g,_,x);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(m-1),p=h.getX(u),g=ta(this,t,$s,l,x,p,m-1);g&&e.push(g)}}else{const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=u,p=m-1;x<p;x+=c){const g=ta(this,t,$s,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=ta(this,t,$s,l,m-1,u,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ta(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Wa.fromBufferAttribute(o,s),Xa.fromBufferAttribute(o,r),e.distanceSqToSegment(Wa,Xa,zo,Ch)>n)return;zo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zo);if(!(c<t.near||c>t.far))return{distance:c,point:Ch.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ph=new H,Dh=new H;class Rp extends Tp{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ph.fromBufferAttribute(e,s),Dh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ph.distanceTo(Dh);t.setAttribute("lineDistance",new Ue(n,1))}else Xt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lf extends qe{constructor(t=[],e=Ts,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tc extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ps extends qe{constructor(t,e,n=Hn,s,r,a,o=ue,l=ue,c,h=_i,f=1){if(h!==_i&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class If extends Ps{constructor(t,e=Hn,n=Ts,s,r,a=ue,o=ue,l,c=_i){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Nf extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Bn extends tn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(f,2));function m(x,p,g,_,S,M,b,E,v,y,P){const T=M/v,D=b/y,L=M/2,F=b/2,C=E/2,O=v+1,k=y+1;let B=0,Z=0;const z=new H;for(let q=0;q<k;q++){const Q=q*D-F;for(let at=0;at<O;at++){const ft=at*T-L;z[x]=ft*_,z[p]=Q*S,z[g]=C,c.push(z.x,z.y,z.z),z[x]=0,z[p]=0,z[g]=E>0?1:-1,h.push(z.x,z.y,z.z),f.push(at/v),f.push(1-q/y),B+=1}}for(let q=0;q<y;q++)for(let Q=0;Q<v;Q++){const at=d+Q+O*q,ft=d+Q+O*(q+1),$=d+(Q+1)+O*(q+1),rt=d+(Q+1)+O*q;l.push(at,ft,rt),l.push(ft,$,rt),Z+=6}o.addGroup(u,Z,P),u+=Z,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Rc extends tn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],d=[],u=[];let m=0;const x=[],p=n/2;let g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(u,2));function _(){const M=new H,b=new H;let E=0;const v=(e-t)/n;for(let y=0;y<=r;y++){const P=[],T=y/r,D=T*(e-t)+t;for(let L=0;L<=s;L++){const F=L/s,C=F*l+o,O=Math.sin(C),k=Math.cos(C);b.x=D*O,b.y=-T*n+p,b.z=D*k,f.push(b.x,b.y,b.z),M.set(O,v,k).normalize(),d.push(M.x,M.y,M.z),u.push(F,1-T),P.push(m++)}x.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){const T=x[P][y],D=x[P+1][y],L=x[P+1][y+1],F=x[P][y+1];(t>0||P!==0)&&(h.push(T,D,F),E+=3),(e>0||P!==r-1)&&(h.push(D,L,F),E+=3)}c.addGroup(g,E,0),g+=E}function S(M){const b=m,E=new Ft,v=new H;let y=0;const P=M===!0?t:e,T=M===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,p*T,0),d.push(0,T,0),u.push(.5,.5),m++;const D=m;for(let L=0;L<=s;L++){const C=L/s*l+o,O=Math.cos(C),k=Math.sin(C);v.x=P*k,v.y=p*T,v.z=P*O,f.push(v.x,v.y,v.z),d.push(0,T,0),E.x=O*.5+.5,E.y=k*.5*T+.5,u.push(E.x,E.y),m++}for(let L=0;L<s;L++){const F=b+L,C=D+L;M===!0?h.push(C,C+1,F):h.push(C+1,C,F),y+=3}c.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn extends tn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const _=g*d-a;for(let S=0;S<c;S++){const M=S*f-r;m.push(M,-_,0),x.push(0,0,1),p.push(S/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const S=_+c*g,M=_+c*(g+1),b=_+1+c*(g+1),E=_+1+c*g;u.push(S,M,E),u.push(M,b,E)}this.setIndex(u),this.setAttribute("position",new Ue(m,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.width,t.height,t.widthSegments,t.heightSegments)}}function Ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Lh(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Lh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=Ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Pp={clone:Ds,merge:sn};var Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Ip extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Np extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=W0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Up extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Bo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ih(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ih(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ih(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Fp{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){const u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Op=new Fp;class Cc{constructor(t){this.manager=t!==void 0?t:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";const rs=new WeakMap;class zp extends Cc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Bo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=rs.get(a);f===void 0&&(f=[],rs.set(a,f)),f.push({onLoad:e,onError:s})}return a}const o=xr("img");function l(){h(),e&&e(this);const f=rs.get(this)||[];for(let d=0;d<f.length;d++){const u=f[d];u.onLoad&&u.onLoad(this)}rs.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Bo.remove(`image:${t}`);const d=rs.get(this)||[];for(let u=0;u<d.length;u++){const m=d[u];m.onError&&m.onError(f)}rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}}class Bp extends Cc{constructor(t){super(t)}load(t,e,n,s){const r=new qe,a=new zp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}const ea=new H,na=new un,In=new H;class Ff extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ea,na,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ea,na,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,na,In.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new H,Nh=new Ft,Uh=new Ft;class Rn extends Ff{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Uh),e.subVectors(Uh,Nh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Pc extends Ff{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class kp extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const as=-90,os=1;class jl extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(as,os,t,e);s.layers=this.layers,this.add(s);const r=new Rn(as,os,t,e);r.layers=this.layers,this.add(r);const a=new Rn(as,os,t,e);a.layers=this.layers,this.add(a);const o=new Rn(as,os,t,e);o.layers=this.layers,this.add(o);const l=new Rn(as,os,t,e);l.layers=this.layers,this.add(l);const c=new Rn(as,os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Hp extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Fh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Gp extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Oh(i,t,e,n){const s=Vp(n);switch(e){case pf:return i*t;case gf:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case mf:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case va:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case bl:return Math.max(i,16)*Math.max(t,8)/4;case Ml:case yl:return Math.max(i,8)*Math.max(t,8)/2;case El:case wl:case Tl:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:case Oa:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case on:case hf:return{byteLength:1,components:1};case vr:case uf:case Ln:return{byteLength:2,components:1};case vc:case xc:return{byteLength:2,components:4};case Hn:case _c:case zn:return{byteLength:4,components:1};case ff:case df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);function Of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wp(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,Vm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#define LAMBERT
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
}`,o_=`#define LAMBERT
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
}`,l_=`#define MATCAP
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
}`,c_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,__=`#define TOON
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
}`,v_=`uniform float size;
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
}`,x_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,S_=`uniform vec3 color;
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
}`,y_=`uniform float rotation;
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
}`,b_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:$p,alphatest_fragment:Kp,alphatest_pars_fragment:Zp,aomap_fragment:Jp,aomap_pars_fragment:Qp,batching_pars_vertex:jp,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:fm,color_vertex:dm,common:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:_m,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:Mm,colorspace_pars_fragment:Sm,envmap_fragment:ym,envmap_common_pars_fragment:bm,envmap_pars_fragment:Em,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Am,fog_vertex:Tm,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:zm,lights_phong_fragment:Bm,lights_phong_pars_fragment:km,lights_physical_fragment:Hm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Vm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:Zm,map_fragment:Jm,map_pars_fragment:Qm,map_particle_fragment:jm,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:ag,morphtarget_vertex:og,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:fg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:_g,opaque_fragment:vg,packing:xg,premultiplied_alpha_fragment:Mg,project_vertex:Sg,dithering_fragment:yg,dithering_pars_fragment:bg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Tg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Dg,skinning_vertex:Lg,skinnormal_vertex:Ig,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:zg,transmission_pars_fragment:Bg,uv_pars_fragment:kg,uv_pars_vertex:Hg,uv_vertex:Gg,worldpos_vertex:Vg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:$g,cube_frag:Kg,depth_vert:Zg,depth_frag:Jg,distance_vert:Qg,distance_frag:jg,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:a_,meshlambert_frag:o_,meshmatcap_vert:l_,meshmatcap_frag:c_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:f_,meshphong_frag:d_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:__,points_vert:v_,points_frag:x_,shadow_vert:M_,shadow_frag:S_,sprite_vert:y_,sprite_frag:b_},wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Un={basic:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:sn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:sn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:sn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:sn([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:sn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:sn([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:sn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:sn([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:sn([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:sn([wt.lights,wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Un.physical={uniforms:sn([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const ia={r:0,b:0,g:0},E_=new Ae,zf=new Yt;zf.set(-1,0,0,0,1,0,0,0,1);function w_(i,t,e,n,s,r){const a=new qt(0);let o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const M=_.backgroundBlurriness>0;S=t.get(S,M)}return S}function m(_){let S=!1;const M=u(_);M===null?p(a,o):M&&M.isColor&&(p(M,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,S){const M=u(S);M&&M.isCubeTexture?(c===void 0&&(c=new xe(new Bn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:Ds(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=ae.getTransfer(M.colorSpace)!==ge,(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xe(new Pn(2,2),new dn({name:"BackgroundMaterial",uniforms:Ds(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ae.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(ia,Uf(i)),e.buffers.color.setClear(ia.r,ia.g,ia.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:x,dispose:g}}function A_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(D,L,F,C,O){let k=!1;const B=f(D,C,F,L);r!==B&&(r=B,c(r.object)),k=u(D,C,F,O),k&&m(D,C,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(D,L,F,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,L,F,C){const O=C.wireframe===!0;let k=n[L.id];k===void 0&&(k={},n[L.id]=k);const B=D.isInstancedMesh===!0?D.id:0;let Z=k[B];Z===void 0&&(Z={},k[B]=Z);let z=Z[F.id];z===void 0&&(z={},Z[F.id]=z);let q=z[O];return q===void 0&&(q=d(l()),z[O]=q),q}function d(D){const L=[],F=[],C=[];for(let O=0;O<e;O++)L[O]=0,F[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:C,object:D,attributes:{},index:null}}function u(D,L,F,C){const O=r.attributes,k=L.attributes;let B=0;const Z=F.getAttributes();for(const z in Z)if(Z[z].location>=0){const Q=O[z];let at=k[z];if(at===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(at=D.instanceColor)),Q===void 0||Q.attribute!==at||at&&Q.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==C}function m(D,L,F,C){const O={},k=L.attributes;let B=0;const Z=F.getAttributes();for(const z in Z)if(Z[z].location>=0){let Q=k[z];Q===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));const at={};at.attribute=Q,Q&&Q.data&&(at.data=Q.data),O[z]=at,B++}r.attributes=O,r.attributesNum=B,r.index=C}function x(){const D=r.newAttributes;for(let L=0,F=D.length;L<F;L++)D[L]=0}function p(D){g(D,0)}function g(D,L){const F=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;F[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),O[D]!==L&&(i.vertexAttribDivisor(D,L),O[D]=L)}function _(){const D=r.newAttributes,L=r.enabledAttributes;for(let F=0,C=L.length;F<C;F++)L[F]!==D[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function S(D,L,F,C,O,k,B){B===!0?i.vertexAttribIPointer(D,L,F,O,k):i.vertexAttribPointer(D,L,F,C,O,k)}function M(D,L,F,C){x();const O=C.attributes,k=F.getAttributes(),B=L.defaultAttributeValues;for(const Z in k){const z=k[Z];if(z.location>=0){let q=O[Z];if(q===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){const Q=q.normalized,at=q.itemSize,ft=t.get(q);if(ft===void 0)continue;const $=ft.buffer,rt=ft.type,lt=ft.bytesPerElement,G=rt===i.INT||rt===i.UNSIGNED_INT||q.gpuType===_c;if(q.isInterleavedBufferAttribute){const V=q.data,K=V.isInterleavedBuffer===!0?V.stride:V.itemSize,ht=q.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)g(z.location+j,V.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<z.locationSize;j++)p(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,$);for(let j=0;j<z.locationSize;j++)S(z.location+j,at/z.locationSize,rt,Q,K*lt,(ht+at/z.locationSize*j)*lt,G)}else{if(q.isInstancedBufferAttribute){for(let V=0;V<z.locationSize;V++)g(z.location+V,q.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let V=0;V<z.locationSize;V++)p(z.location+V);i.bindBuffer(i.ARRAY_BUFFER,$);for(let V=0;V<z.locationSize;V++)S(z.location+V,at/z.locationSize,rt,Q,at*lt,at/z.locationSize*V*lt,G)}}else if(B!==void 0){const Q=B[Z];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(z.location,Q);break;case 3:i.vertexAttrib3fv(z.location,Q);break;case 4:i.vertexAttrib4fv(z.location,Q);break;default:i.vertexAttrib1fv(z.location,Q)}}}}_()}function b(){P();for(const D in n){const L=n[D];for(const F in L){const C=L[F];for(const O in C){const k=C[O];for(const B in k)h(k[B].object),delete k[B];delete C[O]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const L=n[D.id];for(const F in L){const C=L[F];for(const O in C){const k=C[O];for(const B in k)h(k[B].object),delete k[B];delete C[O]}}delete n[D.id]}function v(D){for(const L in n){const F=n[L];for(const C in F){const O=F[C];if(O[D.id]===void 0)continue;const k=O[D.id];for(const B in k)h(k[B].object),delete k[B];delete O[D.id]}}}function y(D){for(const L in n){const F=n[L],C=D.isInstancedMesh===!0?D.id:0,O=F[C];if(O!==void 0){for(const k in O){const B=O[k];for(const Z in B)h(B[Z].object),delete B[Z];delete O[k]}delete F[C],Object.keys(F).length===0&&delete n[L]}}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function T_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==vn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const y=v===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==on&&v!==zn&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:E}}function C_(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Kn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,S=_*4;let M=g.clippingState||null;l.value=M,M=h(m,d,S,u);for(let b=0;b!==S;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=u+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let S=0,M=u;S!==x;++S,M+=4)a.copy(f[S]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}class Dc extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:vs});r.uniforms.tEquirect.value=e;const a=new xe(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=De),new jl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const zh=256,P_=3,D_=20,Bf=256,kf=16,L_=3,I_=new H,N_=new qt;class qa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jl(1,10,null),this._boxMesh=new xe(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=I_}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(N_));const p=new jl(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zh,ip(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===_r?this._setSize(t.image.length===0?zh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Bh(t,!1,!1),n=Math.log2(t)-P_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bh(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U_(),this._integrationMaterial=F_());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=n;a++){const o=qa.lodToRoughness(a,n);if(a>n-L_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function Bh(i,t,e){return new Dc(i,{minFilter:Zn,generateMipmaps:t,type:Ln,colorSpace:Ba,depthBuffer:e})}function Ar(i,t,e){return new dn({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:ln,blending:vs,depthTest:!1,depthWrite:!1})}function U_(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function F_(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function O_(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D_}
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
	`)}function kh(){return Ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hh(){return Ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===ho||u===uo)if(t.has(d)){const m=t.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new Dc(m.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const u=d.mapping,m=u===ho||u===uo,x=u===Ts||u===_r;if(m||x){let p=e.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new qa(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new qa(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===ho?d.mapping=Ts:u===uo&&(d.mapping=_r),d}function l(d){let u=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function c(d){const u=d.target;u.removeEventListener("dispose",c);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){const u=d.target;u.removeEventListener("dispose",h);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function B_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ma("WebGLRenderer: "+n+" extension not supported."),s}}}function k_(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)t.update(x[p],i.ARRAY_BUFFER)}function f(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const _=x!==null?x.array.length:p.array.length/3-1,S=p.count>=65535?Rf:Tf,M=new S(Math.ceil(_/3)*6,1),b=M.array;if(x!==null){const v=x.array;g=x.version;for(let y=0,P=0;y<_;y+=3){const T=v[y+0],D=v[y+1],L=v[y+2];b[P++]=T,b[P++]=D,b[P++]=D,b[P++]=L,b[P++]=L,b[P++]=T}}else{g=p.version;for(let v=0,y=0;v<_;v+=3){const P=v+0,T=v+1,D=v+2;b[y++]=P,b[y++]=T,b[y++]=T,b[y++]=D,b[y++]=D,b[y++]=P}}M.version=g;const E=r.get(m);E&&t.remove(E),r.set(m,M)}function d(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(const m in s){const x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function H_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let p=0;p<u;p++)x+=d[p];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function V_(i,t,e){const n=new WeakMap,s=new Re;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let S=0;u===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*b*4*f),v=new Ef(E,M,b,f);v.type=zn,v.needsUpdate=!0;const y=S*4;for(let T=0;T<f;T++){const D=p[T],L=g[T],F=_[T],C=M*b*4*T;for(let O=0;O<D.count;O++){const k=O*y;u===!0&&(s.fromBufferAttribute(D,O),E[C+k+0]=s.x,E[C+k+1]=s.y,E[C+k+2]=s.z,E[C+k+3]=0),m===!0&&(s.fromBufferAttribute(L,O),E[C+k+4]=s.x,E[C+k+5]=s.y,E[C+k+6]=s.z,E[C+k+7]=0),x===!0&&(s.fromBufferAttribute(F,O),E[C+k+8]=s.x,E[C+k+9]=s.y,E[C+k+10]=s.z,E[C+k+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new Ft(M,b)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function W_(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const X_={[ef]:"LINEAR_TONE_MAPPING",[nf]:"REINHARD_TONE_MAPPING",[sf]:"CINEON_TONE_MAPPING",[rf]:"ACES_FILMIC_TONE_MAPPING",[of]:"AGX_TONE_MAPPING",[lf]:"NEUTRAL_TONE_MAPPING",[af]:"CUSTOM_TONE_MAPPING"};function q_(i,t,e,n,s,r){const a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new tn;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));const f=new Ip({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xe(h,f),u=new Pc(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,_=null,S=[],M=!1;this.setSize=function(b,E){a.setSize(b,E),o!==null&&o.setSize(b,E),l!==null&&l.setSize(b,E);for(let v=0;v<S.length;v++){const y=S[v];y.setSize&&y.setSize(b,E)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;const E=a.width,v=a.height;S.length>0&&o===null&&(o=new fn(E,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new fn(E,v,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&S.some(P=>P.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ps(E,v),r===!0&&(c.format=ui,c.type=Rs)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let P=0;P<S.length;P++){const T=S[P];T.setSize&&T.setSize(E,v),y&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===Qn&&S.length===0)return!1;if(_=E,E!==null){const v=E.width,y=E.height;(a.width!==v||a.height!==y)&&this.setSize(v,y)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(b,E){b.toneMapping=g,p=!0;let v=a,y=o;for(let P=0;P<S.length;P++){const T=S[P];T.enabled!==!1&&(T.render(b,y,v,E),T.needsSwap!==!1&&(v=y,y=y===o?l:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,f.defines={},ae.getTransfer(m)===ge&&(f.defines.SRGB_TRANSFER="");const P=X_[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(_),b.render(d,u),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}const Hf=new qe,Gf=new Ps(1,1),Vf=new If(1),Wf=new Ef,Xf=new hp,qf=new Lf,Gh=[],Vh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function Fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function eo(i,t){let e=Vh[t];e===void 0&&(e=new Int32Array(t),Vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function K_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Z_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function J_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;qh.set(n),i.uniformMatrix2fv(this.addr,!1,qh),Oe(e,n)}}function Q_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Xh.set(n),i.uniformMatrix3fv(this.addr,!1,Xh),Oe(e,n)}}function j_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Wh.set(n),i.uniformMatrix4fv(this.addr,!1,Wh),Oe(e,n)}}function tv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ev(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function sv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function no(i){return i.version===0&&(i.compareFunction=xf,i.needsUpdate=!0),i}function lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=no(Gf):r=Hf,e.setTexture2D(t||r,s)}function cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xf,s)}function hv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=no(Vf):r=qf,e.setTextureCube(t||r,s)}function uv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wf,s)}function fv(i){switch(i){case 5126:return Y_;case 35664:return $_;case 35665:return K_;case 35666:return Z_;case 35674:return J_;case 35675:return Q_;case 35676:return j_;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return av;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}function dv(i,t){i.uniform1fv(this.addr,t)}function pv(i,t){const e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function mv(i,t){const e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function gv(i,t){const e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function _v(i,t){const e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vv(i,t){const e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xv(i,t){const e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mv(i,t){i.uniform1iv(this.addr,t)}function Sv(i,t){i.uniform2iv(this.addr,t)}function yv(i,t){i.uniform3iv(this.addr,t)}function bv(i,t){i.uniform4iv(this.addr,t)}function Ev(i,t){i.uniform1uiv(this.addr,t)}function wv(i,t){i.uniform2uiv(this.addr,t)}function Av(i,t){i.uniform3uiv(this.addr,t)}function Tv(i,t){i.uniform4uiv(this.addr,t)}function Rv(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=no(Gf):a=Hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Cv(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xf,r[a])}function Pv(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=no(Vf):a=qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dv(i,t,e){const n=this.cache,s=t.length,r=eo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wf,r[a])}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return _v;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return yv;case 35669:case 35673:return bv;case 5125:return Ev;case 36294:return wv;case 36295:return Av;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Dv}}class Iv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}}class Nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lv(e.type)}}class Uv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ko=/(\w+)(\])?(\[|\.)?/g;function Yh(i,t){i.seq.push(t),i.map[t.id]=t}function Fv(i,t,e){const n=i.name,s=n.length;for(ko.lastIndex=0;;){const r=ko.exec(n),a=ko.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yh(e,c===void 0?new Iv(o,i,t):new Nv(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Uv(o),Yh(e,f)),e=f}}}class ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Fv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function $h(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ov=37297;let zv=0;function Bv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Kh=new Yt;function kv(i){ae._getMatrix(Kh,ae.workingColorSpace,i);const t=`mat3( ${Kh.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case ka:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bv(i.getShaderSource(t),o)}else return r}function Hv(i,t){const e=kv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Gv={[ef]:"Linear",[nf]:"Reinhard",[sf]:"Cineon",[rf]:"ACESFilmic",[of]:"AgX",[lf]:"Neutral",[af]:"Custom"};function Vv(i,t){const e=Gv[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sa=new H;function Wv(){ae.getLuminanceCoefficients(sa);const i=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function qv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function or(i){return i!==""}function Jh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace($v,Kv)}function Kv(i,t){const e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tc(e)}const Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(Zv,Jv)}function Jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Qv={[ma]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function jv(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tx={[_r]:"ENVMAP_MODE_REFRACTION"};function ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const nx={[tf]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[G0]:"ENVMAP_BLENDING_ADD"};function ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":nx[i.combine]||"ENVMAP_BLENDING_NONE"}function sx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(e),f=ix(e),d=Xv(e),u=qv(r),m=s.createProgram();let x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(or).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(or).join(`
`),p.length>0&&(p+=`
`)):(x=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Qn?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=tc(a),a=Jh(a,e),a=Qh(a,e),o=tc(o),o=Jh(o,e),o=Qh(o,e),a=jh(a),o=jh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=g+x+a,S=g+p+o,M=$h(s,s.VERTEX_SHADER,_),b=$h(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(T){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(b)||"",C=D.trim(),O=L.trim(),k=F.trim();let B=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{const z=Zh(s,M,"vertex"),q=Zh(s,b,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+z+`
`+q)}else C!==""?Xt("WebGLProgram: Program Info Log:",C):(O===""||k==="")&&(Z=!1);Z&&(T.diagnostics={runnable:B,programLog:C,vertexShader:{log:O,prefix:x},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(b),v=new ya(s,m),y=Yv(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Ov)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}let rx=0;class ax{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ox(t),e.set(t,n)),n}}class ox{constructor(t){this.id=rx++,this.code=t,this.usedTimes=0}}function lx(i){return i===Hi||i===Oa||i===za}function cx(i,t,e,n,s,r){const a=new wf,o=new ax,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,P,T,D,L){const F=T.fog,C=D.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||O,k),Z=d[v.type];let z=n.precision;v.precision!==null&&(z=n.getMaxPrecision(v.precision),z!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));const q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=q!==void 0?q.length:0;let at=0;C.morphAttributes.position!==void 0&&(at=1),C.morphAttributes.normal!==void 0&&(at=2),C.morphAttributes.color!==void 0&&(at=3);let ft,$,rt,lt;if(Z){const Et=Un[Z];ft=Et.vertexShader,$=Et.fragmentShader}else{ft=v.vertexShader,$=v.fragmentShader;const Et=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,Et,me),rt=Et.id,lt=me.id}const G=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),K=D.isInstancedMesh===!0,ht=D.isBatchedMesh===!0,j=!!v.map,ot=!!v.matcap,Mt=!!B,Tt=Mt&&B.isPMREMTexture===!0,Ot=!!v.aoMap,Dt=!!v.lightMap,Vt=!!v.bumpMap&&v.wireframe===!1,Ct=!!v.normalMap,oe=!!v.displacementMap,Wt=!!v.emissiveMap,jt=!!v.metalnessMap,ce=!!v.roughnessMap,re=v.anisotropy>0,N=v.clearcoat>0,Qt=v.diffuseRoughness>0,Nt=v.dispersion>0,te=v.retroreflectivity>0,mt=v.iridescence>0,be=v.sheen>0,zt=v.transmission>0,kt=re&&!!v.anisotropyMap,R=N&&!!v.clearcoatMap,w=N&&!!v.clearcoatNormalMap,W=N&&!!v.clearcoatRoughnessMap,ct=Qt&&!!v.diffuseRoughnessMap,st=mt&&!!v.iridescenceMap,gt=mt&&!!v.iridescenceThicknessMap,yt=be&&!!v.sheenColorMap,et=be&&!!v.sheenRoughnessMap,nt=!!v.specularMap,vt=!!v.specularColorMap,I=!!v.specularIntensityMap,it=zt&&!!v.transmissionMap,tt=zt&&!!v.thicknessMap,xt=!!v.gradientMap,dt=!!v.alphaMap,_t=v.alphaTest>0,Bt=!!v.alphaHash,Zt=!!v.extensions;let ut=Qn;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ut=i.toneMapping);const Gt=Tt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Kt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:ft,fragmentShader:$,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ht,batchingColor:ht&&D._colorsTexture!==null,instancing:K,instancingColor:K&&D.instanceColor!==null,instancingMorph:K&&D.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:ot,envMap:Mt,envMapMode:Mt&&B.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Gt.length-1:null,envMapSize:Tt?Gt[0].width:null,aoMap:Ot,lightMap:Dt,bumpMap:Vt,normalMap:Ct,displacementMap:oe,emissiveMap:Wt,normalMapObjectSpace:Ct&&v.normalMapType===X0,normalMapTangentSpace:Ct&&v.normalMapType===ah,packedNormalMap:Ct&&v.normalMapType===ah&&lx(v.normalMap.format),metalnessMap:jt,roughnessMap:ce,anisotropy:re,anisotropyMap:kt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Qt,diffuseRoughnessMap:ct,dispersion:Nt,retroreflection:te,iridescence:mt,iridescenceMap:st,iridescenceThicknessMap:gt,sheen:be,sheenColorMap:yt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:vt,specularIntensityMap:I,transmission:zt,transmissionMap:it,thicknessMap:tt,gradientMap:xt,opaque:v.transparent===!1&&v.blending===di&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Bt,combine:v.combine,mapUv:j&&u(v.map.channel),aoMapUv:Ot&&u(v.aoMap.channel),lightMapUv:Dt&&u(v.lightMap.channel),bumpMapUv:Vt&&u(v.bumpMap.channel),normalMapUv:Ct&&u(v.normalMap.channel),displacementMapUv:oe&&u(v.displacementMap.channel),emissiveMapUv:Wt&&u(v.emissiveMap.channel),metalnessMapUv:jt&&u(v.metalnessMap.channel),roughnessMapUv:ce&&u(v.roughnessMap.channel),anisotropyMapUv:kt&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(v.sheenRoughnessMap.channel),specularMapUv:nt&&u(v.specularMap.channel),specularColorMapUv:vt&&u(v.specularColorMap.channel),specularIntensityMapUv:I&&u(v.specularIntensityMap.channel),transmissionMapUv:it&&u(v.transmissionMap.channel),thicknessMapUv:tt&&u(v.thicknessMap.channel),alphaMapUv:dt&&u(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ct||re),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(j||dt),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Ct===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:Wt&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===an,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)y.push(P),y.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(y,v),g(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function p(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const y=d[v.type];let P;if(y){const T=Un[y];P=Pp.clone(T.uniforms)}else P=v.uniforms;return P}function S(v,y){let P=h.get(y);return P!==void 0?++P.usedTimes:(P=new sx(i,y,v,s),c.push(P),h.set(y,P)),P}function M(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:E}}function hx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function eu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,x,p,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=m,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=p,_.group=g),t++,_}function l(d,u,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);const S=o(d,u,m,x,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(d,u,m,x,p,g){const _=o(d,u,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,u){e.length>1&&e.sort(d||ux),n.length>1&&n.sort(u||eu),s.length>1&&s.sort(u||eu)}function f(){for(let d=t,u=i.length;d<u;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function fx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new nu,i.set(n,[a])):s>=r.length?(a=new nu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new qt};break;case"SpotLight":e={position:new H,direction:new H,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function px(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mx=0;function gx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _x(i){const t=new dx,e=px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new Ae,a=new Ae;function o(c){let h=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,_=0,S=0,M=0,b=0,E=0,v=0,y=0,P=0,T=0;c.sort(gx);for(let L=0,F=c.length;L<F;L++){const C=c[L],O=C.color,k=C.intensity,B=C.distance;let Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Hi?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*k,f+=O.g*k,d+=O.b*k;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],k);T++}else if(C.isSunLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,Q=e.get(C);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=Z;const at=q.getViewportCount();for(let ft=0;ft<at;ft++)n.sunShadowMatrix[x+ft]=q.getMatrix(ft),n.sunShadowCascade[x+ft]=q._cascadeData[ft];x+=at,m++}n.sun[u]=z,u++}else if(C.isDirectionalLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const q=C.shadow,Q=e.get(C);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=z,p++}else if(C.isSpotLight){const z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(O).multiplyScalar(k),z.distance=B,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;const q=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,q.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[_]=q.matrix,C.castShadow){const Q=e.get(C);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=Z,v++}_++}else if(C.isRectAreaLight){const z=t.get(C);z.color.copy(O).multiplyScalar(k),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=z,S++}else if(C.isPointLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const q=C.shadow,Q=e.get(C);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=z,g++}else if(C.isHemisphereLight){const z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(k),z.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[M]=z,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const D=n.hash;(D.sunLength!==u||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==S||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==b||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==y||D.numLightProbes!==T)&&(n.sun.length=u,n.directional.length=p,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=T,D.sunLength=u,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=S,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=b,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=y,D.numLightProbes=T,n.version=mx++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const M=c[_];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),f++}else if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(M.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(M.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function iu(i){const t=new _x(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new iu(i),t.set(s,[o])):r>=a.length?(o=new iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`,Sx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],yx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],su=new Ae,Ks=new H,Ho=new H;function bx(i,t,e){let n=new Va;const s=new Ft,r=new Ft,a=new Re,o=new Np,l=new Up,c={},h=e.maxTextureSize,f={[gi]:ln,[ln]:gi,[an]:an},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:xx,fragmentShader:Mx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new tn;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new xe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let g=this.type;this.render=function(E,v,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===y0&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);const P=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(vs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const F=g!==this.type;F&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=E.length;C<O;C++){const k=E[C],B=k.shadow;if(B===void 0){Xt("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));const z=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=z,B.map===null||F===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ar){if(k.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new fn(s.x,s.y,{format:Hi,type:Ln,minFilter:De,magFilter:De,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new Ps(s.x,s.y,zn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=_i,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ue,B.map.depthTexture.magFilter=ue}else k.isPointLight?(B.map=new Dc(s.x),B.map.depthTexture=new If(s.x,Hn)):(B.map=new fn(s.x,s.y),B.map.depthTexture=new Ps(s.x,s.y,Hn)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=_i,this.type===ma?(B.map.depthTexture.compareFunction=z?vf:_f,B.map.depthTexture.minFilter=De,B.map.depthTexture.magFilter=De):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ue,B.map.depthTexture.magFilter=ue);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);const q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,y);const Q=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let at=0;at<q;at++){const ft=B.getCamera(at);if(k.isPointLight){const $=B.camera,rt=B.matrix,lt=k.distance||$.far;lt!==$.far&&($.far=lt,$.updateProjectionMatrix()),Ks.setFromMatrixPosition(k.matrixWorld),$.position.copy(Ks),Ho.copy($.position),Ho.add(Sx[at]),$.up.copy(yx[at]),$.lookAt(Ho),$.updateMatrixWorld(),rt.makeTranslation(-Ks.x,-Ks.y,-Ks.z),su.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(su,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,at),i.clear();else{at===0&&(i.setRenderTarget(B.map),i.clear());const $=B.getViewport(at);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}n=B.getFrustum(at),M(v,y,ft,k,Q,this.type)}B.isPointLightShadow!==!0&&this.type===ar&&_(B,y),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,T,D)};function _(E,v){const y=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new fn(s.x,s.y,{format:Hi,type:Ln}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,y,u,x,null)}function S(E,v,y,P){let T=null;const D=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)T=D;else if(T=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=T.uuid,F=v.uuid;let C=c[L];C===void 0&&(C={},c[L]=C);let O=C[F];O===void 0&&(O=T.clone(),C[F]=O,v.addEventListener("dispose",b)),T=O}if(T.visible=v.visible,T.wireframe=v.wireframe,P===ar?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:f[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=i.properties.get(T);L.light=y}return T}function M(E,v,y,P,T,D){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const C=t.update(E),O=E.material;if(Array.isArray(O)){const k=C.groups;for(let B=0,Z=k.length;B<Z;B++){const z=k[B],q=O[z.materialIndex];if(q&&q.visible){const Q=S(E,q,P,D);E.onBeforeShadow(i,E,v,y,C,Q,z),i.renderBufferDirect(y,null,C,Q,E,z),E.onAfterShadow(i,E,v,y,C,Q,z)}}}else if(O.visible){const k=S(E,O,P,D);E.onBeforeShadow(i,E,v,y,C,k,null),i.renderBufferDirect(y,null,C,k,E,null),E.onAfterShadow(i,E,v,y,C,k,null)}}const F=E.children;for(let C=0,O=F.length;C<O;C++)M(F[C],v,y,P,T,D)}function b(E){E.target.removeEventListener("dispose",b);for(const y in c){const P=c[y],T=E.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Ex(i,t){function e(){let I=!1;const it=new Re;let tt=null;const xt=new Re(0,0,0,0);return{setMask:function(dt){tt!==dt&&!I&&(i.colorMask(dt,dt,dt,dt),tt=dt)},setLocked:function(dt){I=dt},setClear:function(dt,_t,Bt,Zt,ut){ut===!0&&(dt*=Zt,_t*=Zt,Bt*=Zt),it.set(dt,_t,Bt,Zt),xt.equals(it)===!1&&(i.clearColor(dt,_t,Bt,Zt),xt.copy(it))},reset:function(){I=!1,tt=null,xt.set(-1,0,0,0)}}}function n(){let I=!1,it=!1,tt=null,xt=null,dt=null;return{setReversed:function(_t){if(it!==_t){const Bt=t.get("EXT_clip_control");_t?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),it=_t;const Zt=dt;dt=null,this.setClear(Zt)}},getReversed:function(){return it},setTest:function(_t){_t?V(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(_t){tt!==_t&&!I&&(i.depthMask(_t),tt=_t)},setFunc:function(_t){if(it&&(_t=ep[_t]),xt!==_t){switch(_t){case fl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case pl:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case ml:i.depthFunc(i.EQUAL);break;case gl:i.depthFunc(i.GEQUAL);break;case _l:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=_t}},setLocked:function(_t){I=_t},setClear:function(_t){dt!==_t&&(dt=_t,it&&(_t=1-_t),i.clearDepth(_t))},reset:function(){I=!1,tt=null,xt=null,dt=null,it=!1}}}function s(){let I=!1,it=null,tt=null,xt=null,dt=null,_t=null,Bt=null,Zt=null,ut=null;return{setTest:function(Gt){I||(Gt?V(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Gt){it!==Gt&&!I&&(i.stencilMask(Gt),it=Gt)},setFunc:function(Gt,Kt,Et){(tt!==Gt||xt!==Kt||dt!==Et)&&(i.stencilFunc(Gt,Kt,Et),tt=Gt,xt=Kt,dt=Et)},setOp:function(Gt,Kt,Et){(_t!==Gt||Bt!==Kt||Zt!==Et)&&(i.stencilOp(Gt,Kt,Et),_t=Gt,Bt=Kt,Zt=Et)},setLocked:function(Gt){I=Gt},setClear:function(Gt){ut!==Gt&&(i.clearStencil(Gt),ut=Gt)},reset:function(){I=!1,it=null,tt=null,xt=null,dt=null,_t=null,Bt=null,Zt=null,ut=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},f={},d={},u=new WeakMap,m=[],x=null,p=!1,g=null,_=null,S=null,M=null,b=null,E=null,v=null,y=new qt(0,0,0),P=0,T=!1,D=null,L=null,F=null,C=null,O=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Z=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=Z>=1):z.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=Z>=2);let q=null,Q={};const at=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),$=new Re().fromArray(at),rt=new Re().fromArray(ft);function lt(I,it,tt,xt){const dt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(I,_t),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<tt;Bt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(it+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return _t}const G={};G[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),V(i.DEPTH_TEST),a.setFunc(gr),Vt(!1),Ct(ih),V(i.CULL_FACE),Ot(vs);function V(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function K(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ht(I,it){return d[I]!==it?(i.bindFramebuffer(I,it),d[I]=it,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function j(I,it){let tt=m,xt=!1;if(I){tt=u.get(it),tt===void 0&&(tt=[],u.set(it,tt));const dt=I.textures;if(tt.length!==dt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Bt=dt.length;_t<Bt;_t++)tt[_t]=i.COLOR_ATTACHMENT0+_t;tt.length=dt.length,xt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(tt)}function ot(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const Mt={[ds]:i.FUNC_ADD,[E0]:i.FUNC_SUBTRACT,[w0]:i.FUNC_REVERSE_SUBTRACT};Mt[A0]=i.MIN,Mt[T0]=i.MAX;const Tt={[R0]:i.ZERO,[C0]:i.ONE,[P0]:i.SRC_COLOR,[Qu]:i.SRC_ALPHA,[F0]:i.SRC_ALPHA_SATURATE,[N0]:i.DST_COLOR,[L0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[ju]:i.ONE_MINUS_SRC_ALPHA,[U0]:i.ONE_MINUS_DST_COLOR,[I0]:i.ONE_MINUS_DST_ALPHA,[O0]:i.CONSTANT_COLOR,[z0]:i.ONE_MINUS_CONSTANT_COLOR,[B0]:i.CONSTANT_ALPHA,[k0]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(I,it,tt,xt,dt,_t,Bt,Zt,ut,Gt){if(I===vs){p===!0&&(K(i.BLEND),p=!1);return}if(p===!1&&(V(i.BLEND),p=!0),I!==b0){if(I!==g||Gt!==T){if((_!==ds||b!==ds)&&(i.blendEquation(i.FUNC_ADD),_=ds,b=ds),Gt)switch(I){case di:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",I);break}else switch(I){case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",I);break}S=null,M=null,E=null,v=null,y.set(0,0,0),P=0,g=I,T=Gt}return}dt=dt||it,_t=_t||tt,Bt=Bt||xt,(it!==_||dt!==b)&&(i.blendEquationSeparate(Mt[it],Mt[dt]),_=it,b=dt),(tt!==S||xt!==M||_t!==E||Bt!==v)&&(i.blendFuncSeparate(Tt[tt],Tt[xt],Tt[_t],Tt[Bt]),S=tt,M=xt,E=_t,v=Bt),(Zt.equals(y)===!1||ut!==P)&&(i.blendColor(Zt.r,Zt.g,Zt.b,ut),y.copy(Zt),P=ut),g=I,T=!1}function Dt(I,it){I.side===an?K(i.CULL_FACE):V(i.CULL_FACE);let tt=I.side===ln;it&&(tt=!tt),Vt(tt),I.blending===di&&I.transparent===!1?Ot(vs):Ot(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const xt=I.stencilWrite;o.setTest(xt),xt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function Ct(I){I!==M0?(V(i.CULL_FACE),I!==L&&(I===ih?i.cullFace(i.BACK):I===S0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),L=I}function oe(I){I!==F&&(B&&i.lineWidth(I),F=I)}function Wt(I,it,tt){I?(V(i.POLYGON_OFFSET_FILL),(C!==it||O!==tt)&&(C=it,O=tt,a.getReversed()&&(it=-it,tt=-tt),i.polygonOffset(it,tt))):K(i.POLYGON_OFFSET_FILL)}function jt(I){I?V(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function ce(I){I===void 0&&(I=i.TEXTURE0+k-1),q!==I&&(i.activeTexture(I),q=I)}function re(I,it,tt){tt===void 0&&(q===null?tt=i.TEXTURE0+k-1:tt=q);let xt=Q[tt];xt===void 0&&(xt={type:void 0,texture:void 0},Q[tt]=xt),(xt.type!==I||xt.texture!==it)&&(q!==tt&&(i.activeTexture(tt),q=tt),i.bindTexture(I,it||G[I]),xt.type=I,xt.texture=it)}function N(){const I=Q[q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function te(){try{i.texSubImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function mt(){try{i.texSubImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function kt(){try{i.texStorage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function w(){try{i.texImage2D(...arguments)}catch(I){fe("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){fe("WebGLState:",I)}}function ct(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function st(I,it){f[I]!==it&&(i.pixelStorei(I,it),f[I]=it)}function gt(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function yt(I){rt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),rt.copy(I))}function et(I,it){let tt=c.get(it);tt===void 0&&(tt=new WeakMap,c.set(it,tt));let xt=tt.get(I);xt===void 0&&(xt=i.getUniformBlockIndex(it,I.name),i.uniformBlockBinding(it,xt,xt),tt.set(I,xt))}function nt(I,it,tt){const dt=c.get(it).get(I);l[dt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,tt),l[dt]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,Q={},d={},l={},u=new WeakMap,m=[],x=null,p=!1,g=null,_=null,S=null,M=null,b=null,E=null,v=null,y=new qt(0,0,0),P=0,T=!1,D=null,L=null,F=null,C=null,O=null,$.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:V,disable:K,bindFramebuffer:ht,drawBuffers:j,useProgram:ot,setBlending:Ot,setMaterial:Dt,setFlipSided:Vt,setCullFace:Ct,setLineWidth:oe,setPolygonOffset:Wt,setScissorTest:jt,activeTexture:ce,bindTexture:re,unbindTexture:N,compressedTexImage2D:Qt,compressedTexImage3D:Nt,texImage2D:w,texImage3D:W,pixelStorei:st,getParameter:ct,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:kt,texStorage3D:R,texSubImage2D:te,texSubImage3D:mt,compressedTexSubImage2D:be,compressedTexSubImage3D:zt,scissor:gt,viewport:yt,reset:vt}}function wx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,f=new Set;let d;const u=new WeakMap,m=new Set,x=new FinalizationRegistry(R=>m.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return p?new OffscreenCanvas(R,w):xr("canvas")}function _(R,w,W){let ct=1;const st=kt(R);if((st.width>W||st.height>W)&&(ct=W/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const gt=Math.floor(ct*st.width),yt=Math.floor(ct*st.height);d===void 0&&(d=g(gt,yt));const et=w?g(gt,yt):d;return et.width=gt,et.height=yt,et.getContext("2d").drawImage(R,0,0,gt,yt),Xt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+gt+"x"+yt+")."),et}else return"data"in R&&Xt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function S(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,w,W,ct,st,gt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8),W===i.UNSIGNED_SHORT&&yt&&(et=yt.R16_EXT),W===i.SHORT&&yt&&(et=yt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),w===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8),W===i.UNSIGNED_SHORT&&yt&&(et=yt.RG16_EXT),W===i.SHORT&&yt&&(et=yt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&yt&&(et=yt.RGB16_EXT),W===i.SHORT&&yt&&(et=yt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){const nt=gt?ka:ae.getTransfer(st);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=nt===ge?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&yt&&(et=yt.RGBA16_EXT),W===i.SHORT&&yt&&(et=yt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(R,w){let W;return R?w===null||w===Hn||w===Rs?W=i.DEPTH24_STENCIL8:w===zn?W=i.DEPTH32F_STENCIL8:w===vr&&(W=i.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Hn||w===Rs?W=i.DEPTH_COMPONENT24:w===zn?W=i.DEPTH_COMPONENT32F:w===vr&&(W=i.DEPTH_COMPONENT16),W}function y(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==ue&&R.minFilter!==De?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){const w=new WeakRef(R);n.get(R).__ref=w,m.add(w),x.register(R,w,w)}function T(R){const w=n.get(R).__ref;w!==void 0&&(m.delete(w),x.unregister(w))}function D(R){F(R.target)}function L(R){C(R.target)}function F(R){R.removeEventListener("dispose",D),T(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function C(R){R.removeEventListener("dispose",L),T(R),Z(R)}function O(){for(const R of m){const w=R.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):F(w))}m.clear(),f.clear()}function k(R){const w=n.get(R);if(w.__webglInit===void 0)return;const W=R.source,ct=u.get(W);if(ct){const st=ct[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(R),Object.keys(ct).length===0&&u.delete(W)}n.remove(R)}function B(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const W=R.source,ct=u.get(W);delete ct[w.__cacheKey],a.memory.textures--}function Z(R){const w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&F(W),R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let gt=0;gt<w.__webglFramebuffer[st].length;gt++)i.deleteFramebuffer(w.__webglFramebuffer[st][gt]);else i.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)i.deleteFramebuffer(w.__webglFramebuffer[st]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ct=R.textures;for(let st=0,gt=ct.length;st<gt;st++){const yt=n.get(ct[st]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(ct[st])}n.remove(R)}let z=0;function q(){z=0}function Q(){return z}function at(R){z=R}function ft(){const R=z;return R>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function $(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function rt(R,w){const W=n.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const ct=R.image;if(ct===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function lt(R,w){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Dt(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function G(R,w){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Dt(W,R,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function V(R,w){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Vt(W,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}const K={[Fa]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},ht={[ue]:i.NEAREST,[V0]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[fo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},j={[Y0]:i.NEVER,[xf]:i.ALWAYS,[$0]:i.LESS,[_f]:i.LEQUAL,[K0]:i.EQUAL,[vf]:i.GEQUAL,[Z0]:i.GREATER,[J0]:i.NOTEQUAL};function ot(R,w){if(w.type===zn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===De||w.magFilter===fo||w.magFilter===Dr||w.magFilter===Zn||w.minFilter===De||w.minFilter===fo||w.minFilter===Dr||w.minFilter===Zn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,K[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ue||w.minFilter!==Dr&&w.minFilter!==Zn||w.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Mt(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),P(w));const ct=w.source;let st=u.get(ct);st===void 0&&(st={},u.set(ct,st));const gt=$(w);if(gt!==R.__cacheKey){st[gt]===void 0&&(st[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),st[gt].usedTimes++;const yt=st[R.__cacheKey];yt!==void 0&&(st[R.__cacheKey].usedTimes--,yt.usedTimes===0&&B(w)),R.__cacheKey=gt,R.__webglTexture=st[gt].texture}return W}function Tt(R,w,W){return Math.floor(Math.floor(R/W)/w)}function Ot(R,w,W,ct){const gt=R.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,ct,w.data);else{gt.sort((I,it)=>I.start-it.start);let yt=0;for(let I=1;I<gt.length;I++){const it=gt[yt],tt=gt[I],xt=it.start+it.count,dt=Tt(tt.start,w.width,4),_t=Tt(it.start,w.width,4);tt.start<=xt+1&&dt===_t&&Tt(tt.start+tt.count-1,w.width,4)===dt?it.count=Math.max(it.count,tt.start+tt.count-it.start):(++yt,gt[yt]=tt)}gt.length=yt+1;const et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let I=0,it=gt.length;I<it;I++){const tt=gt[I],xt=Math.floor(tt.start/4),dt=Math.ceil(tt.count/4),_t=xt%w.width,Bt=Math.floor(xt/w.width),Zt=dt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Bt,Zt,ut,W,ct,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Dt(R,w,W){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);const st=Mt(R,w),gt=w.source;e.bindTexture(ct,R.__webglTexture,i.TEXTURE0+W);const yt=n.get(gt);if(gt.version!==yt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ut=ae.getPrimaries(ae.workingColorSpace),Gt=w.colorSpace===Cn?null:ae.getPrimaries(w.colorSpace),Kt=w.colorSpace===Cn||ut===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=_(w.image,!1,s.maxTextureSize);nt=zt(w,nt);const vt=r.convert(w.format,w.colorSpace),I=r.convert(w.type);let it=E(w.internalFormat,vt,I,w.normalized,w.colorSpace,w.isVideoTexture);ot(ct,w);let tt;const xt=w.mipmaps,dt=w.isVideoTexture!==!0,_t=yt.__version===void 0||st===!0,Bt=gt.dataReady,Zt=y(w,nt);if(w.isDepthTexture)it=v(w.format===ui,w.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,it,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,vt,I,null));else if(w.isDataTexture)if(xt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,Zt,it,xt[0].width,xt[0].height);for(let ut=0,Gt=xt.length;ut<Gt;ut++)tt=xt[ut],dt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,vt,I,tt.data):e.texImage2D(i.TEXTURE_2D,ut,it,tt.width,tt.height,0,vt,I,tt.data);w.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,Zt,it,nt.width,nt.height),Bt&&Ot(w,nt,vt,I)):e.texImage2D(i.TEXTURE_2D,0,it,nt.width,nt.height,0,vt,I,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,it,xt[0].width,xt[0].height,nt.depth);for(let ut=0,Gt=xt.length;ut<Gt;ut++)if(tt=xt[ut],w.format!==vn)if(vt!==null)if(dt){if(Bt)if(w.layerUpdates.size>0){const Kt=Oh(tt.width,tt.height,w.format,w.type);for(const Et of w.layerUpdates){const me=tt.data.subarray(Et*Kt/tt.data.BYTES_PER_ELEMENT,(Et+1)*Kt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Et,tt.width,tt.height,1,vt,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,nt.depth,vt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,it,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,nt.depth,vt,I,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,it,tt.width,tt.height,nt.depth,0,vt,I,tt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,Zt,it,xt[0].width,xt[0].height);for(let ut=0,Gt=xt.length;ut<Gt;ut++)tt=xt[ut],w.format!==vn?vt!==null?dt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,it,tt.width,tt.height,0,tt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,vt,I,tt.data):e.texImage2D(i.TEXTURE_2D,ut,it,tt.width,tt.height,0,vt,I,tt.data)}else if(w.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,it,nt.width,nt.height,nt.depth),Bt)if(w.layerUpdates.size>0){const ut=Oh(nt.width,nt.height,w.format,w.type);for(const Gt of w.layerUpdates){const Kt=nt.data.subarray(Gt*ut/nt.data.BYTES_PER_ELEMENT,(Gt+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,nt.width,nt.height,1,vt,I,Kt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,I,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,nt.width,nt.height,nt.depth,0,vt,I,nt.data);else if(w.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,Zt,it,nt.width,nt.height,nt.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,I,nt.data)):e.texImage3D(i.TEXTURE_3D,0,it,nt.width,nt.height,nt.depth,0,vt,I,nt.data);else if(w.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,Zt,it,nt.width,nt.height);else{let ut=nt.width,Gt=nt.height;for(let Kt=0;Kt<Zt;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,it,ut,Gt,0,vt,I,null),ut>>=1,Gt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ut=i.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),nt.parentNode!==ut){ut.appendChild(nt),f.add(w),ut.onpaint=Gt=>{const Kt=Gt.changedElements;for(const Et of f)Kt.includes(Et.image)&&(Et.needsUpdate=!0)},ut.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{const Kt=i.RGBA,Et=i.RGBA,me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Kt,Et,me,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(dt&&_t){const ut=kt(xt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,it,ut.width,ut.height)}for(let ut=0,Gt=xt.length;ut<Gt;ut++)tt=xt[ut],dt?Bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,vt,I,tt):e.texImage2D(i.TEXTURE_2D,ut,it,vt,I,tt);w.generateMipmaps=!1}else if(dt){if(_t){const ut=kt(nt);e.texStorage2D(i.TEXTURE_2D,Zt,it,ut.width,ut.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,I,nt)}else e.texImage2D(i.TEXTURE_2D,0,it,vt,I,nt);S(w)&&w.mipmapsAutoUpdate===!0&&M(ct),yt.__version=gt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Vt(R,w,W){if(w.image.length!==6)return;const ct=Mt(R,w),st=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);const gt=n.get(st);if(st.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+W);const yt=ae.getPrimaries(ae.workingColorSpace),et=w.colorSpace===Cn?null:ae.getPrimaries(w.colorSpace),nt=w.colorSpace===Cn||yt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const vt=w.isCompressedTexture||w.image[0].isCompressedTexture,I=w.image[0]&&w.image[0].isDataTexture,it=[];for(let Et=0;Et<6;Et++)!vt&&!I?it[Et]=_(w.image[Et],!0,s.maxCubemapSize):it[Et]=I?w.image[Et].image:w.image[Et],it[Et]=zt(w,it[Et]);const tt=it[0],xt=r.convert(w.format,w.colorSpace),dt=r.convert(w.type);let _t=E(w.internalFormat,xt,dt,w.normalized,w.colorSpace);const Bt=w.isVideoTexture!==!0,Zt=gt.__version===void 0||ct===!0,ut=st.dataReady;let Gt=y(w,tt);ot(i.TEXTURE_CUBE_MAP,w);let Kt;if(w.isDepthTexture){if(_t=v(w.format===ui,w.type),Zt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,tt.width,tt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,tt.width,tt.height,0,xt,dt,null)}else if(vt){Bt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,_t,tt.width,tt.height);for(let Et=0;Et<6;Et++){Kt=it[Et].mipmaps;for(let me=0;me<Kt.length;me++){const ze=Kt[me];w.format!==vn?xt!==null?Bt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,0,0,ze.width,ze.height,xt,ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,_t,ze.width,ze.height,0,ze.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,0,0,ze.width,ze.height,xt,dt,ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me,_t,ze.width,ze.height,0,xt,dt,ze.data)}}}else{if(Kt=w.mipmaps,Bt&&Zt){Kt.length>0&&Gt++;const Et=kt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,_t,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(I){Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,it[Et].width,it[Et].height,xt,dt,it[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,it[Et].width,it[Et].height,0,xt,dt,it[Et].data);for(let me=0;me<Kt.length;me++){const ni=Kt[me].image[Et].image;Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,0,0,ni.width,ni.height,xt,dt,ni.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,_t,ni.width,ni.height,0,xt,dt,ni.data)}}else{Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,xt,dt,it[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,_t,xt,dt,it[Et]);for(let me=0;me<Kt.length;me++){const ze=Kt[me];Bt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,0,0,xt,dt,ze.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,me+1,_t,xt,dt,ze.image[Et])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=st.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ct(R,w,W,ct,st,gt){const yt=r.convert(W.format,W.colorSpace),et=r.convert(W.type),nt=E(W.internalFormat,yt,et,W.normalized,W.colorSpace),vt=n.get(w),I=n.get(W);if(I.__renderTarget=w,!vt.__hasExternalTextures){const it=Math.max(1,w.width>>gt),tt=Math.max(1,w.height>>gt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,gt,nt,it,tt,w.depth,0,yt,et,null):e.texImage2D(st,gt,nt,it,tt,0,yt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,st,I.__webglTexture,0,te(w)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,st,I.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(R,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const ct=w.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,gt=v(w.stencilBuffer,st),yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(w),gt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(w),gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{const ct=w.textures;for(let st=0;st<ct.length;st++){const gt=ct[st],yt=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),nt=E(gt.internalFormat,yt,et,gt.normalized,gt.colorSpace);mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te(w),nt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,te(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(R,w,W){const ct=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const st=n.get(w.depthTexture);st.__renderTarget=w;const gt=ct?w.depthTexture.image[0]:w.depthTexture.image;(!st.__webglTexture||gt.width!==w.width||gt.height!==w.height)&&(gt.width=w.width,gt.height=w.height,w.depthTexture.needsUpdate=!0),ct?V(w.depthTexture,0):rt(w.depthTexture,0);const yt=st.__webglTexture,et=te(w),nt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=w.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_i)mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,nt,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,nt,yt,0);else if(w.depthTexture.format===ui)mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,nt,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,nt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(R){const w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const ct=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){const st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=ct}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)Wt(w.__webglFramebuffer[ct],R,ct);else R.texture.mipmaps.length>0?Wt(w.__webglFramebuffer[0],R,0):Wt(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),oe(w.__webglDepthbuffer[ct],R,!1);else{const st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),oe(w.__webglDepthbuffer,R,!1);else{const st=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(R,w,W){const ct=n.get(R);w!==void 0&&Ct(ct.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&jt(R)}function re(R){const w=R.texture,W=n.get(R),ct=n.get(w);R.addEventListener("dispose",L),P(R);const st=R.textures,gt=R.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),gt){W.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){W.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)W.__webglFramebuffer[et][nt]=i.createFramebuffer()}else W.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)W.__webglFramebuffer[et]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(yt)for(let et=0,nt=st.length;et<nt;et++){const vt=n.get(st[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){const nt=st[et];W.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[et]);const vt=r.convert(nt.format,nt.colorSpace),I=r.convert(nt.type),it=E(nt.internalFormat,vt,I,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),tt=te(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,it,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,W.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),ot(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Ct(W.__webglFramebuffer[et][nt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Ct(W.__webglFramebuffer[et],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let et=0,nt=st.length;et<nt;et++){const vt=st[et],I=n.get(vt);let it=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(it=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,I.__webglTexture),ot(it,vt),Ct(W.__webglFramebuffer,R,vt,i.COLOR_ATTACHMENT0+et,it,0),S(vt)&&M(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ct.__webglTexture),ot(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)Ct(W.__webglFramebuffer[nt],R,w,i.COLOR_ATTACHMENT0,et,nt);else Ct(W.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,et,0);S(w)?M(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&jt(R)}function N(R){const w=R.textures;for(let W=0,ct=w.length;W<ct;W++){const st=w[W];if(S(st)&&st.mipmapsAutoUpdate===!0){const gt=b(R),yt=n.get(st).__webglTexture;e.bindTexture(gt,yt),M(gt),e.unbindTexture()}}}const Qt=[];function Nt(R){if(R.samples>0){if(mt(R)===!1){const w=R.textures,W=R.width,ct=R.height;let st=i.COLOR_BUFFER_BIT;const gt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),et=w.length>1;if(et)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const I=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,W,ct,0,0,W,ct,st,i.NEAREST),l===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Qt.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);const I=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,I,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function te(R){return Math.min(s.maxSamples,R.samples)}function mt(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(R){const w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function zt(R,w){const W=R.colorSpace,ct=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Ba&&W!==Cn&&(ae.getTransfer(W)===ge?(ct!==vn||st!==on)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",W)),w}function kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ft,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=at,this.setTexture2D=rt,this.setTexture2DArray=lt,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=ce,this.setupRenderTarget=re,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=mt,this.dispose=O}function Ax(i,t){function e(n,s=Cn){let r;const a=ae.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hf)return i.BYTE;if(n===uf)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===pf)return i.ALPHA;if(n===mf)return i.RGB;if(n===vn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===gf)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===ga||n===_a||n===va||n===xa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===yl||n===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===wl||n===Al||n===Tl||n===Rl||n===Oa||n===Cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===El||n===wl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Dl||n===Ll||n===Il||n===Nl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===kl||n===Hl||n===Gl||n===Vl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===$l||n===za||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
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

}`;class Cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Nf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new dn({vertexShader:Tx,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xe(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Px extends Mi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null;const x=typeof XRWebGLBinding<"u",p=new Cx,g={},_=e.getContextAttributes();let S=null,M=null;const b=[],E=[],v=new Ft;let y=null,P=null;const T=new Rn;T.viewport=new Re;const D=new Rn;D.viewport=new Re;const L=[T,D],F=new Hp;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=b[$];return rt===void 0&&(rt=new yo,b[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=b[$];return rt===void 0&&(rt=new yo,b[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=b[$];return rt===void 0&&(rt=new yo,b[$]=rt),rt.getHandSpace()};function k($){const rt=E.indexOf($.inputSource);if(rt===-1)return;const lt=b[rt];lt!==void 0&&(lt.update($.inputSource,$.frame,c||a),lt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<b.length;$++){const rt=E[$];rt!==null&&(E[$]=null,b[$].disconnect(rt))}C=null,O=null,p.reset();for(const $ in g)delete g[$];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,M=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,G=null,V=null;_.depth&&(V=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=_.stencil?ui:_i,G=_.stencil?Rs:Hn);const K={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(K),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new fn(d.textureWidth,d.textureHeight,{format:vn,type:on,depthTexture:new Ps(d.textureWidth,d.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new fn(u.framebufferWidth,u.framebufferHeight,{format:vn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z($){for(let rt=0;rt<$.removed.length;rt++){const lt=$.removed[rt],G=E.indexOf(lt);G>=0&&(E[G]=null,b[G].disconnect(lt))}for(let rt=0;rt<$.added.length;rt++){const lt=$.added[rt];let G=E.indexOf(lt);if(G===-1){for(let K=0;K<b.length;K++)if(K>=E.length){E.push(lt),G=K;break}else if(E[K]===null){E[K]=lt,G=K;break}if(G===-1)break}const V=b[G];V&&V.connect(lt)}}function z($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,lt=$.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),F.near=D.near=T.near=rt,F.far=D.far=T.far=lt,(C!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,O=F.far),F.layers.mask=$.layers.mask|6,T.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;const G=$.parent,V=F.cameras;z(F,G);for(let K=0;K<V.length;K++)z(V[K],G);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),q($,F,G)};function q($,rt,lt){lt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function($){return g[$]};let Q=null;function at($,rt){if(h=rt.getViewerPose(c||a),m=rt,h!==null){const lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let G=!1;lt.length!==F.cameras.length&&(F.cameras.length=0,G=!0);for(let j=0;j<lt.length;j++){const ot=lt[j];let Mt=null;if(u!==null)Mt=u.getViewport(ot);else{const Ot=f.getViewSubImage(d,ot);Mt=Ot.viewport,j===0&&(t.setRenderTargetTextures(M,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(M))}let Tt=L[j];Tt===void 0&&(Tt=new Rn,Tt.layers.enable(j),Tt.viewport=new Re,L[j]=Tt),Tt.matrix.fromArray(ot.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(ot.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),j===0&&(F.matrix.copy(Tt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),G===!0&&F.cameras.push(Tt)}const V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const j=f.getDepthInformation(lt[0]);j&&j.isValid&&j.texture&&p.init(j,s.renderState)}if(V&&V.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let j=0;j<lt.length;j++){const ot=lt[j].camera;if(ot){let Mt=g[ot];Mt||(Mt=new Nf,g[ot]=Mt);const Tt=f.getCameraImage(ot);Mt.sourceTexture=Tt}}}}for(let lt=0;lt<b.length;lt++){const G=E[lt],V=b[lt];G!==null&&V!==void 0&&V.update(G,rt,c||a)}Q&&Q($,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),m=null}const ft=new Of;ft.setAnimationLoop(at),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}}const Dx=new Ae,Yf=new Yt;Yf.set(-1,0,0,0,1,0,0,0,1);function Lx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Uf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,S):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ln&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ln&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=t.get(g),S=_.envMap,M=_.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Yf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,S){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=S*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,t,e,n){let s={},r={};function a(_,S){const M=S.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,S){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));const b=S.program;n.updateUBOMapping(_,b);const E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){const S=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(_){const S=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,v=M.length;E<v;E++){const y=M[E];if(Array.isArray(y))for(let P=0,T=y.length;P<T;P++)h(y[P],E,P,b);else h(y,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,S,M,b){if(d(_,S,M,b)===!0){const E=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let P=0;P<v.length;P++){const T=v[P],D=x(T,!0);f(T,_.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function f(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function d(_,S,M,b){const E=_.value,v=S+"_"+M;if(Array.isArray(E)){b[v]===void 0&&(b[v]=[]);const y=b[v];let P=!1;for(let T=0;T<E.length;T++)u(E[T],y,T)===!0&&(P=!0);return P}return u(E,b,v)}function u(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{const b=S[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){const S=_.uniforms;let M=0;const b=16;for(let v=0,y=S.length;v<y;v++){const P=Array.isArray(S[v])?S[v]:[S[v]];for(let T=0,D=P.length;T<D;T++){const L=P[T],F=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(S[v])||Array.isArray(L.value);let O=M;for(let B=0,Z=F.length;B<Z;B++){const z=F[B],q=x(z,C),Q=M%b,at=Q%q.boundary,ft=Q+at;M+=at,ft!==0&&b-ft<q.storage&&(M+=b-ft),B===0&&(O=M),M+=q.storage}const k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((M-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}const E=M%b;return E>0&&(M+=b-E),_.__size=M,_.__cache={},this}function x(_,S){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){const S=_.target;S.removeEventListener("dispose",p),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}const Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Ux(){return Nn===null&&(Nn=new Ql(Nx,16,16,Hi,Ln),Nn.name="DFG_LUT",Nn.minFilter=De,Nn.magFilter=De,Nn.wrapS=On,Nn.wrapT=On,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Fx{constructor(t={}){const{canvas:e=j0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=on}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=u,p=new Set([yc,Sc,Mc]),g=new Set([on,Hn,vr,Rs,vc,xc]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,E=null;const v=[],y=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let D=!1,L=null,F=null,C=null,O=null;this._outputColorSpace=mn;let k=0,B=0,Z=null,z=-1,q=null;const Q=new Re,at=new Re;let ft=null;const $=new qt(0);let rt=0,lt=e.width,G=e.height,V=1,K=null,ht=null;const j=new Re(0,0,lt,G),ot=new Re(0,0,lt,G);let Mt=!1;const Tt=new Va,Ot=new Ac;let Dt=!1,Vt=!1;const Ct=new Ae,oe=new H,Wt=new Re,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function re(){return Z===null?V:1}let N=n;function Qt(A,U){return e.getContext(A,U)}let Nt,te,mt,be,zt,kt,R,w,W,ct,st,gt,yt,et,nt,vt,I,it,tt,xt,dt,_t,Bt;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gc}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),N===null){const U="webgl2";if(N=Qt(U,A),N===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(A){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),fe("WebGLRenderer: "+A.message),A}function Zt(){Nt=new B_(N),Nt.init(),dt=new Ax(N,Nt),te=new R_(N,Nt,t,dt),mt=new Ex(N,Nt),te.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),F=N.createFramebuffer(),C=N.createFramebuffer(),O=N.createFramebuffer(),be=new G_(N),zt=new hx,kt=new wx(N,Nt,mt,zt,te,dt,be),R=new z_(T),w=new Wp(N),_t=new A_(N,w),W=new k_(N,w,be,_t),ct=new W_(N,W,w,_t,be),it=new V_(N,te,kt),nt=new C_(zt),st=new cx(T,R,Nt,te,_t,nt),gt=new Lx(T,zt),yt=new fx,et=new vx(Nt),I=new w_(T,R,mt,ct,m,l),vt=new bx(T,ct,te),Bt=new Ix(N,be,te,mt),tt=new T_(N,Nt,be),xt=new H_(N,Nt,be),be.programs=st.programs,T.capabilities=te,T.extensions=Nt,T.properties=zt,T.renderLists=yt,T.shadowMap=vt,T.state=mt,T.info=be}x!==on&&(P=new q_(x,e.width,e.height,o,s,r));const ut=new Px(T,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=Nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(lt,G,!1))},this.getSize=function(A){return A.set(lt,G)},this.setSize=function(A,U,J=!0){if(ut.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=A,G=U,e.width=Math.floor(A*V),e.height=Math.floor(U*V),J===!0&&(e.style.width=A+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(lt*V,G*V).floor()},this.setDrawingBufferSize=function(A,U,J){lt=A,G=U,V=J,e.width=Math.floor(A*J),e.height=Math.floor(U*J),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===on){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Q)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,U,J,X){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,U,J,X),mt.viewport(Q.copy(j).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,U,J,X){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,U,J,X),mt.scissor(at.copy(ot).multiplyScalar(re()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(A){mt.setScissorTest(Mt=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){ht=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,J=!0){let X=0;if(A){let Y=!1;if(Z!==null){const bt=Z.texture.format;Y=p.has(bt)}if(Y){const bt=Z.texture.type,Pt=g.has(bt),St=I.getClearColor(),At=I.getClearAlpha(),Ut=St.r,$t=St.g,ie=St.b;Pt?(_[0]=Ut,_[1]=$t,_[2]=ie,_[3]=At,N.clearBufferuiv(N.COLOR,0,_)):(S[0]=Ut,S[1]=$t,S[2]=ie,S[3]=At,N.clearBufferiv(N.COLOR,0,S))}else X|=N.COLOR_BUFFER_BIT}U&&(X|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),I.dispose(),yt.dispose(),et.dispose(),kt.dispose(),zt.dispose(),R.dispose(),ct.dispose(),W.dispose(),_t.dispose(),Bt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Yc),ut.removeEventListener("sessionend",$c),yi.stop()};function Gt(A){A.preventDefault(),Ga("WebGLRenderer: Context Lost."),D=!0}function Kt(){Ga("WebGLRenderer: Context Restored."),D=!1;const A=be.autoReset,U=vt.enabled,J=vt.autoUpdate,X=vt.needsUpdate,Y=vt.type;Zt(),be.autoReset=A,vt.enabled=U,vt.autoUpdate=J,vt.needsUpdate=X,vt.type=Y}function Et(A){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){const U=A.target;U.removeEventListener("dispose",me),ze(U)}function ze(A){ni(A),zt.remove(A)}function ni(A){const U=zt.get(A).programs;U!==void 0&&(U.forEach(function(J){st.releaseProgram(J)}),A.isShaderMaterial&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,J,X,Y,bt){U===null&&(U=jt);const Pt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,St=Fd(A,U,J,X,Y);mt.setMaterial(X,Pt);let At=J.index,Ut=1;if(X.wireframe===!0){if(At=W.getWireframeAttribute(J),At===void 0)return;Ut=2}const $t=J.drawRange,ie=J.attributes.position;let Lt=$t.start*Ut,se=($t.start+$t.count)*Ut;bt!==null&&(Lt=Math.max(Lt,bt.start*Ut),se=Math.min(se,(bt.start+bt.count)*Ut)),At!==null?(Lt=Math.max(Lt,0),se=Math.min(se,At.count)):ie!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,ie.count));const Ce=se-Lt;if(Ce<0||Ce===1/0)return;_t.setup(Y,X,St,J,At);let ye,Me=tt;if(At!==null&&(ye=w.get(At),Me=xt,Me.setIndex(ye)),Y.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*re()),Me.setMode(N.LINES)):Me.setMode(N.TRIANGLES);else if(Y.isLine){let Ye=X.linewidth;Ye===void 0&&(Ye=1),mt.setLineWidth(Ye*re()),Y.isLineSegments?Me.setMode(N.LINES):Y.isLineLoop?Me.setMode(N.LINE_LOOP):Me.setMode(N.LINE_STRIP)}else Y.isPoints?Me.setMode(N.POINTS):Y.isSprite&&Me.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ye=Y._multiDrawStarts,It=Y._multiDrawCounts,en=Y._multiDrawCount,de=At?w.get(At).bytesPerElement:1,bi=zt.get(X).currentProgram.getUniforms();for(let $e=0;$e<en;$e++)bi.setValue(N,"_gl_DrawID",$e),Me.render(Ye[$e]/de,It[$e])}else if(Y.isInstancedMesh)Me.renderInstances(Lt,Ce,Y.count);else if(J.isInstancedBufferGeometry){const Ye=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,It=Math.min(J.instanceCount,Ye);Me.renderInstances(Lt,Ce,It)}else Me.render(Lt,Ce)};function qc(A,U,J,X){L!==null&&A.isNodeMaterial&&L.setObject(X,A),Dt===!0&&nt.setState(A,J,!1),A.transparent===!0&&A.side===an&&A.forceSinglePass===!1?(A.side=ln,A.needsUpdate=!0,ks(A,U,X),A.side=gi,A.needsUpdate=!0,ks(A,U,X),A.side=an):ks(A,U,X)}this.compile=function(A,U,J=null){J===null&&(J=A),L!==null&&L.renderStart(A,U,J),E=et.get(J),E.init(U),y.push(E),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Vt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Vt),Dt===!0&&nt.setGlobalState(this.clippingPlanes,U),L!==null&&vt.render(E.state.shadowsArray,J,U);const X=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const bt=Y.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){const St=bt[Pt];qc(St,J,U,Y),X.add(St)}else qc(bt,J,U,Y),X.add(bt)}),E=y.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(A,U,J=null){const X=this.compile(A,U,J);return new Promise(Y=>{function bt(){if(X.forEach(function(Pt){const At=zt.get(Pt).currentProgram;(At===void 0||At.isReady())&&X.delete(Pt)}),X.size===0){Y(A);return}setTimeout(bt,10)}Nt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let lo=null;function Nd(A){lo&&lo(A)}function Yc(){yi.stop()}function $c(){yi.start()}const yi=new Of;yi.setAnimationLoop(Nd),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(A){lo=A,ut.setAnimationLoop(A),A===null?yi.stop():yi.start()},ut.addEventListener("sessionstart",Yc),ut.addEventListener("sessionend",$c),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(A,U);const J=ut.enabled===!0&&ut.isPresenting===!0,X=P!==null&&(Z===null||J)&&P.begin(T,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(U),U=ut.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,U,Z),E=et.get(A,y.length),E.init(U),E.state.textureUnits=kt.getTextureUnits(),y.push(E),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ot.setFromArrayCamera(U):Tt.setFromProjectionMatrix(Ct,Dn,U.reversedDepth),Vt=this.localClippingEnabled,Dt=nt.init(this.clippingPlanes,Vt),b=yt.get(A,v.length),b.init(),v.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){const Pt=T.xr.getDepthSensingMesh();Pt!==null&&co(Pt,U,-1/0,T.sortObjects)}co(A,U,0,T.sortObjects),b.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(K,ht),ce=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ce&&I.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&nt.beginShadows();const Y=E.state.shadowsArray;if(vt.render(Y,A,U),Dt===!0&&nt.endShadows(),(X&&P.hasRenderPass())===!1){const Pt=b.opaque,St=b.transmissive;if(E.setupLights(),U.isArrayCamera){const At=U.cameras;if(St.length>0)for(let Ut=0,$t=At.length;Ut<$t;Ut++){const ie=At[Ut];Zc(Pt,St,A,ie)}ce&&I.render(A);for(let Ut=0,$t=At.length;Ut<$t;Ut++){const ie=At[Ut];Kc(b,A,ie,ie.viewport)}}else St.length>0&&Zc(Pt,St,A,U),ce&&I.render(A),Kc(b,A,U)}Z!==null&&B===0&&(kt.updateMultisampleRenderTarget(Z),kt.updateRenderTargetMipmap(Z)),X&&P.end(T),A.isScene===!0&&A.onAfterRender(T,A,U),_t.resetDefaultState(),z=-1,q=null,y.pop(),y.length>0?(E=y[y.length-1],kt.setTextureUnits(E.state.textureUnits),Dt===!0&&nt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,L!==null&&L.renderEnd()};function co(A,U,J,X){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Pt=U.isArrayCamera?Ot:Tt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){X&&Wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);const St=ct.update(A),At=A.material;At.visible&&b.push(A,St,At,J,Wt.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){const Pt=U.isArrayCamera?Ot:Tt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){const St=ct.update(A),At=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Wt.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Wt.copy(St.boundingSphere.center)),Wt.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(At)){const Ut=St.groups;for(let $t=0,ie=Ut.length;$t<ie;$t++){const Lt=Ut[$t],se=At[Lt.materialIndex];se&&se.visible&&b.push(A,St,se,J,Wt.z,Lt,U)}}else At.visible&&b.push(A,St,At,J,Wt.z,null,U)}}}const bt=A.children;for(let Pt=0,St=bt.length;Pt<St;Pt++)co(bt[Pt],U,J,X)}function Kc(A,U,J,X){const{opaque:Y,transmissive:bt,transparent:Pt}=A;E.setupLightsView(J),Dt===!0&&nt.setGlobalState(T.clippingPlanes,J),X&&mt.viewport(Q.copy(X)),Y.length>0&&Cr(Y,U,J),bt.length>0&&Cr(bt,U,J),Pt.length>0&&Cr(Pt,U,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Zc(A,U,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){const Lt=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new fn(1,1,{generateMipmaps:!0,type:Lt?Ln:on,minFilter:Zn,samples:Math.max(4,te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}const bt=E.state.transmissionRenderTarget[X.id],Pt=X.viewport||Q;bt.setSize(Pt.z*T.transmissionResolutionScale,Pt.w*T.transmissionResolutionScale);const St=T.getRenderTarget(),At=T.getActiveCubeFace(),Ut=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor($),rt=T.getClearAlpha(),rt<1&&T.setClearColor(16777215,.5),T.clear(),ce&&I.render(J);const $t=T.toneMapping;T.toneMapping=Qn;const ie=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Dt===!0&&nt.setGlobalState(T.clippingPlanes,X),Cr(A,J,X),kt.updateMultisampleRenderTarget(bt),kt.updateRenderTargetMipmap(bt),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Ce=U.length;se<Ce;se++){const ye=U[se],{object:Me,geometry:Ye,material:It,group:en}=ye;if(It.side===an&&Me.layers.test(X.layers)){const de=It.side;It.side=ln,It.needsUpdate=!0,Jc(Me,J,X,Ye,It,en),It.side=de,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(kt.updateMultisampleRenderTarget(bt),kt.updateRenderTargetMipmap(bt))}T.setRenderTarget(St,At,Ut),T.setClearColor($,rt),ie!==void 0&&(X.viewport=ie),T.toneMapping=$t}function Cr(A,U,J){const X=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,bt=A.length;Y<bt;Y++){const Pt=A[Y],{object:St,geometry:At,group:Ut}=Pt;let $t=Pt.material;$t.allowOverride===!0&&X!==null&&($t=X),St.layers.test(J.layers)&&Jc(St,U,J,At,$t,Ut)}}function Jc(A,U,J,X,Y,bt){L!==null&&Y.isNodeMaterial&&L.setObject(A,Y),A.onBeforeRender(T,U,J,X,Y,bt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(T,U,J,X,A,bt),Y.transparent===!0&&Y.side===an&&Y.forceSinglePass===!1?(Y.side=ln,Y.needsUpdate=!0,T.renderBufferDirect(J,U,X,Y,A,bt),Y.side=gi,Y.needsUpdate=!0,T.renderBufferDirect(J,U,X,Y,A,bt),Y.side=an):T.renderBufferDirect(J,U,X,Y,A,bt),A.onAfterRender(T,U,J,X,Y,bt)}function Qc(A){let U=0;for(const J of A)J.texture!==null&&U++;return U}function ks(A,U,J){U.isScene!==!0&&(U=jt);const X=zt.get(A),Y=E.state.lights,bt=E.state.shadowsArray,Pt=Y.state.version,St=st.getParameters(A,Y.state,bt,U,J,E.state.lightProbeGridArray),At=st.getProgramCacheKey(St);let Ut=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const $t=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;X.envMap=R.get(A.envMap||X.environment,$t),X.envMapRotation=X.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Ut===void 0&&(A.addEventListener("dispose",me),Ut=new Map,X.programs=Ut,X.programVariants=new Map);let ie=Ut.get(At);if(ie!==void 0){if(X.currentProgram===ie&&X.lightsStateVersion===Pt)return th(A,St),ie}else St.uniforms=st.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,J,St),A.onBeforeCompile(St,T),ie=st.acquireProgram(St,At),Ut.set(At,ie),X.uniforms=St.uniforms;const Lt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=nt.uniform),th(A,St),X.needsLights=zd(A),X.lightsStateVersion=Pt,X.needsLights&&(Lt.ambientLightColor.value=Y.state.ambient,Lt.lightProbe.value=Y.state.probe,Lt.sunLights.value=Y.state.sun,Lt.sunLightShadows.value=Y.state.sunShadow,Lt.directionalLights.value=Y.state.directional,Lt.directionalLightShadows.value=Y.state.directionalShadow,Lt.spotLights.value=Y.state.spot,Lt.spotLightShadows.value=Y.state.spotShadow,Lt.rectAreaLights.value=Y.state.rectArea,Lt.ltc_1.value=Y.state.rectAreaLTC1,Lt.ltc_2.value=Y.state.rectAreaLTC2,Lt.pointLights.value=Y.state.point,Lt.pointLightShadows.value=Y.state.pointShadow,Lt.hemisphereLights.value=Y.state.hemi,Lt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Lt.sunShadowCascade.value=Y.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Y.state.spotLightMatrix,Lt.spotLightMap.value=Y.state.spotLightMap,Lt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Qc(E.state.lightProbeGridArray),X.currentProgram=ie,X.uniformsList=null,ie}function Ud(A,U,J,X,Y){const bt=zt.get(A),Pt=bt.currentProgram.id+","+X+","+Y;let St=bt.programVariants.get(Pt);return St===void 0?(St=ks(A,U,J),bt.programVariants.set(Pt,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=X,bt.toneMapping=Y),St}function jc(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=ya.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function th(A,U){const J=zt.get(A);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function Fd(A,U,J,X,Y){U.isScene!==!0&&(U=jt),kt.resetTextureUnits();const bt=U.fog,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,St=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ae.workingColorSpace,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ut=R.get(X.envMap||Pt,At),$t=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ie=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Lt=!!J.morphAttributes.position,se=!!J.morphAttributes.normal,Ce=!!J.morphAttributes.color;let ye=Qn;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ye=T.toneMapping);const Me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ye=Me!==void 0?Me.length:0,It=zt.get(X),en=E.state.lights;if(Dt===!0&&(Vt===!0||A!==q)){const Te=A===q&&X.id===z;nt.setState(X,A,Te)}let de=!1,bi=!1;X.version===It.__version?It.needsLights&&It.lightsStateVersion!==en.state.version||Y.isBatchedMesh&&It.batching===!1||!Y.isBatchedMesh&&It.batching===!0||Y.isBatchedMesh&&It.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&It.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&It.instancing===!1||!Y.isInstancedMesh&&It.instancing===!0||Y.isSkinnedMesh&&It.skinning===!1||!Y.isSkinnedMesh&&It.skinning===!0||Y.isInstancedMesh&&It.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&It.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&It.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&It.instancingMorph===!1&&Y.morphTexture!==null||It.envMap!==Ut||X.fog===!0&&It.fog!==bt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==nt.numPlanes||It.numIntersection!==nt.numIntersection)||It.vertexAlphas!==$t||It.vertexTangents!==ie||It.morphTargets!==Lt||It.morphNormals!==se||It.morphColors!==Ce||It.morphTargetsCount!==Ye||It.numLightProbeGrids!==Qc(E.state.lightProbeGridArray)?de=!0:(It.outputColorSpace!==St||It.toneMapping!==ye)&&(bi=!0):(de=!0,It.__version=X.version);let $e=It.currentProgram;(de===!0||bi===!0)&&($e=bi===!0?Ud(X,U,Y,St,ye):ks(X,U,Y),L&&X.isNodeMaterial&&L.onUpdateProgram(X,$e,It));let Pr=!1,ii=!1,Ei=!1;const he=$e.getUniforms(),Ge=It.uniforms;if(mt.useProgram($e.program)&&(Pr=!0,ii=!0,Ei=!0),X.id!==z&&(z=X.id,ii=!0),Pr||q!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),he.setValue(N,"projectionMatrix",A.projectionMatrix),he.setValue(N,"viewMatrix",A.matrixWorldInverse);const Be=he.map.cameraPosition;Be!==void 0&&Be.setValue(N,oe.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&he.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,ii=!0,Ei=!0)}if(It.needsLights&&(en.state.sunShadowMap.length>0&&he.setValue(N,"sunShadowMap",en.state.sunShadowMap,kt),en.state.directionalShadowMap.length>0&&he.setValue(N,"directionalShadowMap",en.state.directionalShadowMap,kt),en.state.spotShadowMap.length>0&&he.setValue(N,"spotShadowMap",en.state.spotShadowMap,kt),en.state.pointShadowMap.length>0&&he.setValue(N,"pointShadowMap",en.state.pointShadowMap,kt)),Y.isSkinnedMesh){he.setOptional(N,Y,"bindMatrix"),he.setOptional(N,Y,"bindMatrixInverse");const Te=Y.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),he.setValue(N,"boneTexture",Te.boneTexture,kt))}Y.isBatchedMesh&&(he.setOptional(N,Y,"batchingTexture"),he.setValue(N,"batchingTexture",Y._matricesTexture,kt),he.setOptional(N,Y,"batchingIdTexture"),he.setValue(N,"batchingIdTexture",Y._indirectTexture,kt),he.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&he.setValue(N,"batchingColorTexture",Y._colorsTexture,kt));const Mn=J.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&it.update(Y,J,$e),(ii||It.receiveShadow!==Y.receiveShadow)&&(It.receiveShadow=Y.receiveShadow,he.setValue(N,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Ge.envMapIntensity.value=U.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Ux()),ii){if(he.setValue(N,"toneMappingExposure",T.toneMappingExposure),It.needsLights&&Od(Ge,Ei),bt&&X.fog===!0&&gt.refreshFogUniforms(Ge,bt),gt.refreshMaterialUniforms(Ge,X,V,G,E.state.transmissionRenderTarget[A.id]),It.needsLights&&It.numLightProbeGrids>0){const Te=M;let Be=0;for(const Gn of E.state.lightProbeGridArray)Gn.texture!==null&&(Te.textures[Be]=Gn.texture,Te.min[Be]=Gn.boundingBox.min,Te.max[Be]=Gn.boundingBox.max,Te.resolution[Be]=Gn.resolution,Be++);for(const Gn in Te)Te[Gn].length=Be;Ge.probesSH.value=Te.textures,Ge.probesMin.value=Te.min,Ge.probesMax.value=Te.max,Ge.probesResolution.value=Te.resolution}ya.upload(N,jc(It),Ge,kt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ya.upload(N,jc(It),Ge,kt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(N,"center",Y.center),he.setValue(N,"modelViewMatrix",Y.modelViewMatrix),he.setValue(N,"normalMatrix",Y.normalMatrix),he.setValue(N,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const Te=X.uniformsGroups;for(let Be=0,Gn=Te.length;Be<Gn;Be++){const nh=Te[Be];Bt.update(nh,$e),Bt.bind(nh,$e)}}return $e}function Od(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function zd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,U,J){const X=zt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=U,zt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const J=zt.get(A);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,J=0){Z=A,k=U,B=J;let X=null,Y=!1,bt=!1;if(A){const St=zt.get(A);if(St.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(N.FRAMEBUFFER,St.__webglFramebuffer),Q.copy(A.viewport),at.copy(A.scissor),ft=A.scissorTest,mt.viewport(Q),mt.scissor(at),mt.setScissorTest(ft),z=-1;return}else if(St.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(St.__hasExternalTextures)kt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $t=A.depthTexture;if(St.__boundDepthTexture!==$t){if($t!==null&&zt.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}const At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(bt=!0);const Ut=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?X=Ut[U][J]:X=Ut[U],Y=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?X=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?X=Ut[J]:X=Ut,Q.copy(A.viewport),at.copy(A.scissor),ft=A.scissorTest}else Q.copy(j).multiplyScalar(V).floor(),at.copy(ot).multiplyScalar(V).floor(),ft=Mt;if(J!==0&&(X=F),mt.bindFramebuffer(N.FRAMEBUFFER,X)&&mt.drawBuffers(A,X),mt.viewport(Q),mt.scissor(at),mt.setScissorTest(ft),Y){const St=zt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,St.__webglTexture,J)}else if(bt){const St=U;for(let At=0;At<A.textures.length;At++){const Ut=zt.get(A.textures[At]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+At,Ut.__webglTexture,J,St)}}else if(A!==null&&J!==0){const St=zt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,St.__webglTexture,J)}z=-1};function eh(A){const U=zt.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=te.textureFormatReadable(A.format),U.__typeReadable=te.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,J,X,Y,bt,Pt,St=0){if(!(A&&A.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt],Array.isArray(At)&&(At=At[0])),At){mt.bindFramebuffer(N.FRAMEBUFFER,At);try{const Ut=A.textures[St],$t=Ut.format,ie=Ut.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+St);const Lt=eh(Ut);if(Lt.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-X&&J>=0&&J<=A.height-Y&&N.readPixels(U,J,X,Y,dt.convert($t),dt.convert(ie),bt)}finally{const Ut=Z!==null?zt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(A,U,J,X,Y,bt,Pt,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt],Array.isArray(At)&&(At=At[0])),At)if(U>=0&&U<=A.width-X&&J>=0&&J<=A.height-Y){mt.bindFramebuffer(N.FRAMEBUFFER,At);const Ut=A.textures[St],$t=Ut.format,ie=Ut.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+St);const Lt=eh(Ut);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,se),N.bufferData(N.PIXEL_PACK_BUFFER,bt.byteLength,N.STREAM_READ),N.readPixels(U,J,X,Y,dt.convert($t),dt.convert(ie),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Ce=Z!==null?zt.get(Z).__webglFramebuffer:null;mt.bindFramebuffer(N.FRAMEBUFFER,Ce);const ye=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tp(N,ye,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,se),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,bt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(se),N.deleteSync(ye),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,J=0){const X=Math.pow(2,-J),Y=Math.floor(A.image.width*X),bt=Math.floor(A.image.height*X),Pt=U!==null?U.x:0,St=U!==null?U.y:0;kt.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Pt,St,Y,bt),mt.unbindTexture()},this.copyTextureToTexture=function(A,U,J=null,X=null,Y=0,bt=0){let Pt,St,At,Ut,$t,ie,Lt,se,Ce;const ye=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(J!==null)Pt=J.max.x-J.min.x,St=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Ut=J.min.x,$t=J.min.y,ie=J.isBox3?J.min.z:0;else{const he=Math.pow(2,-Y);Pt=Math.floor(ye.width*he),St=Math.floor(ye.height*he),A.isDataArrayTexture?At=ye.depth:A.isData3DTexture?At=Math.floor(ye.depth*he):At=1,Ut=0,$t=0,ie=0}X!==null?(Lt=X.x,se=X.y,Ce=X.z):(Lt=0,se=0,Ce=0);const Me=dt.convert(U.format),Ye=dt.convert(U.type);let It;U.isData3DTexture?(kt.setTexture3D(U,0),It=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(kt.setTexture2DArray(U,0),It=N.TEXTURE_2D_ARRAY):(kt.setTexture2D(U,0),It=N.TEXTURE_2D),mt.activeTexture(N.TEXTURE0),mt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),mt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),mt.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const en=mt.getParameter(N.UNPACK_ROW_LENGTH),de=mt.getParameter(N.UNPACK_IMAGE_HEIGHT),bi=mt.getParameter(N.UNPACK_SKIP_PIXELS),$e=mt.getParameter(N.UNPACK_SKIP_ROWS),Pr=mt.getParameter(N.UNPACK_SKIP_IMAGES);mt.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),mt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),mt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ut),mt.pixelStorei(N.UNPACK_SKIP_ROWS,$t),mt.pixelStorei(N.UNPACK_SKIP_IMAGES,ie);const ii=A.isDataArrayTexture||A.isData3DTexture,Ei=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const he=zt.get(A),Ge=zt.get(U),Mn=zt.get(he.__renderTarget),Te=zt.get(Ge.__renderTarget);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Mn.__webglFramebuffer),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Be=0;Be<At;Be++)ii&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,Y,ie+Be),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.get(U).__webglTexture,bt,Ce+Be)),N.blitFramebuffer(Ut,$t,Ut+Pt,$t+St,Lt,se,Lt+Pt,se+St,N.DEPTH_BUFFER_BIT,N.NEAREST);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||zt.has(A)){const he=zt.get(A),Ge=zt.get(U);mt.bindFramebuffer(N.READ_FRAMEBUFFER,C),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,O);for(let Mn=0;Mn<At;Mn++)ii?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,he.__webglTexture,Y,ie+Mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,Y),Ei?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ge.__webglTexture,bt,Ce+Mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ge.__webglTexture,bt),Y!==0?N.blitFramebuffer(Ut,$t,Ut+Pt,$t+St,Lt,se,Lt+Pt,se+St,N.COLOR_BUFFER_BIT,N.NEAREST):Ei?N.copyTexSubImage3D(It,bt,Lt,se,Ce+Mn,Ut,$t,Pt,St):N.copyTexSubImage2D(It,bt,Lt,se,Ut,$t,Pt,St);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ei?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(It,bt,Lt,se,Ce,Pt,St,At,Me,Ye,ye.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(It,bt,Lt,se,Ce,Pt,St,At,Me,ye.data):N.texSubImage3D(It,bt,Lt,se,Ce,Pt,St,At,Me,Ye,ye):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,bt,Lt,se,Pt,St,Me,Ye,ye.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,bt,Lt,se,ye.width,ye.height,Me,ye.data):N.texSubImage2D(N.TEXTURE_2D,bt,Lt,se,Pt,St,Me,Ye,ye);mt.pixelStorei(N.UNPACK_ROW_LENGTH,en),mt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,de),mt.pixelStorei(N.UNPACK_SKIP_PIXELS,bi),mt.pixelStorei(N.UNPACK_SKIP_ROWS,$e),mt.pixelStorei(N.UNPACK_SKIP_IMAGES,Pr),bt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(It),mt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){k=0,B=0,Z=null,mt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const ru={type:"change"},Lc={type:"start"},$f={type:"end"},ra=new wc,au=new Kn,Ox=Math.cos(70*sp.DEG2RAD),Le=new H,rn=2*Math.PI,pe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Go=1e-6;class zx extends Gp{constructor(t,e=null){super(t,e),this.state=pe.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:ps.ROTATE,TWO:ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new un,this._lastTargetPosition=new H,this._quat=new un().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fh,this._sphericalDelta=new Fh,this._scale=1,this._panOffset=new H,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new H,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kx.bind(this),this._onPointerDown=Bx.bind(this),this._onPointerUp=Hx.bind(this),this._onContextMenu=$x.bind(this),this._onMouseWheel=Wx.bind(this),this._onKeyDown=Xx.bind(this),this._onTouchStart=qx.bind(this),this._onTouchMove=Yx.bind(this),this._onMouseDown=Gx.bind(this),this._onMouseMove=Vx.bind(this),this._interceptControlDown=Kx.bind(this),this._interceptControlUp=Zx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=pe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ru),this.update(),this.state=pe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===pe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Le.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ra.origin.copy(this.object.position),ra.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ra.direction))<Ox?this.object.lookAt(this.target):(au.setFromNormalAndCoplanarPoint(this.object.up,this.target),ra.intersectPlane(au,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Go||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Go||this._lastTargetPosition.distanceToSquared(this.target)>Go?(this.dispatchEvent(ru),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Le.copy(s).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Bx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function kx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($f),this.state=pe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=pe.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=pe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=pe.PAN}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Lc)}function Vx(i){switch(this.state){case pe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case pe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case pe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wx(i){this.enabled===!1||this.enableZoom===!1||this.state!==pe.NONE||(i.preventDefault(),this.dispatchEvent(Lc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($f))}function Xx(i){this.enabled!==!1&&this._handleKeyDown(i)}function qx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ps.ROTATE:if(this.enableRotate===!1){this.state=pe.NONE;break}this._handleTouchStartRotate(i),this.state=pe.TOUCH_ROTATE;break;case ps.PAN:if(this.enablePan===!1){this.state=pe.NONE;break}this._handleTouchStartPan(i),this.state=pe.TOUCH_PAN;break;default:this.state=pe.NONE}break;case 2:switch(this.touches.TWO){case ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=pe.TOUCH_DOLLY_PAN;break;case ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=pe.TOUCH_DOLLY_ROTATE;break;default:this.state=pe.NONE}break;default:this.state=pe.NONE}this.state!==pe.NONE&&this.dispatchEvent(Lc)}function Yx(i){switch(this._trackPointer(i),this.state){case pe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case pe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case pe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case pe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=pe.NONE}}function $x(i){this.enabled!==!1&&i.preventDefault()}function Kx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Rt=(i=0,t=0,e=0)=>({x:i,y:t,z:e}),we=(i,t)=>Rt(i.x+t.x,i.y+t.y,i.z+t.z),Se=(i,t)=>Rt(i.x-t.x,i.y-t.y,i.z-t.z),ve=(i,t)=>Rt(i.x*t,i.y*t,i.z*t),ba=(i,t,e)=>Rt(i.x+t.x*e,i.y+t.y*e,i.z+t.z*e),_e=(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,We=(i,t)=>Rt(i.y*t.z-i.z*t.y,i.z*t.x-i.x*t.z,i.x*t.y-i.y*t.x),Qe=i=>Math.sqrt(_e(i,i)),ti=i=>{const t=Qe(i);if(t===0)throw new Error("normalize: zero vector");return ve(i,1/t)},Os=(...i)=>{if(i.length!==9)throw new Error("m3 needs 9 numbers");return Object.freeze(i)},ec=(i,t)=>Rt(i[0]*t.x+i[1]*t.y+i[2]*t.z,i[3]*t.x+i[4]*t.y+i[5]*t.z,i[6]*t.x+i[7]*t.y+i[8]*t.z),Jx=(i,t)=>Os(...i.map((e,n)=>e+t[n])),Qx=(i,t)=>Os(...i.map(e=>e*t)),jx=(i,t)=>Os(i.x*t.x,i.x*t.y,i.x*t.z,i.y*t.x,i.y*t.y,i.y*t.z,i.z*t.x,i.z*t.y,i.z*t.z),Kf=i=>i[0]*(i[4]*i[8]-i[5]*i[7])-i[1]*(i[3]*i[8]-i[5]*i[6])+i[2]*(i[3]*i[7]-i[4]*i[6]),Zf=i=>{const t=Kf(i);if(Math.abs(t)<1e-300)throw new Error("inverse: singular matrix");const e=1/t;return Os((i[4]*i[8]-i[5]*i[7])*e,(i[2]*i[7]-i[1]*i[8])*e,(i[1]*i[5]-i[2]*i[4])*e,(i[5]*i[6]-i[3]*i[8])*e,(i[0]*i[8]-i[2]*i[6])*e,(i[2]*i[3]-i[0]*i[5])*e,(i[3]*i[7]-i[4]*i[6])*e,(i[1]*i[6]-i[0]*i[7])*e,(i[0]*i[4]-i[1]*i[3])*e)},Ls=(i=1,t=0,e=0,n=0)=>({w:i,x:t,y:e,z:n}),io=(i,t)=>Ls(i.w*t.w-i.x*t.x-i.y*t.y-i.z*t.z,i.w*t.x+i.x*t.w+i.y*t.z-i.z*t.y,i.w*t.y-i.x*t.z+i.y*t.w+i.z*t.x,i.w*t.z+i.x*t.y-i.y*t.x+i.z*t.w),t1=i=>Ls(i.w,-i.x,-i.y,-i.z),ou=i=>{const t=Math.hypot(i.w,i.x,i.y,i.z);return Ls(i.w/t,i.x/t,i.y/t,i.z/t)},nc=(i,t)=>{const e=Math.sin(t/2);return Ls(Math.cos(t/2),i.x*e,i.y*e,i.z*e)},_n=(i,t)=>Jf(i.w,i.x,i.y,i.z,t),e1=(i,t)=>Jf(i.w,-i.x,-i.y,-i.z,t),Jf=(i,t,e,n,s)=>{const r=(e*s.z-n*s.y)*2,a=(n*s.x-t*s.z)*2,o=(t*s.y-e*s.x)*2;return Rt(s.x+r*i+(e*o-n*a),s.y+a*i+(n*r-t*o),s.z+o*i+(t*a-e*r))},n1=(i,t=i)=>Array.from({length:i},()=>new Array(t).fill(0));function i1(i,t){const e=t.length,n=i.map((r,a)=>[...r,t[a]]);for(let r=0;r<e;r++){let a=r;for(let o=r+1;o<e;o++)Math.abs(n[o][r])>Math.abs(n[a][r])&&(a=o);if(Math.abs(n[a][r])<1e-300)throw new Error("solve: singular matrix");[n[r],n[a]]=[n[a],n[r]];for(let o=r+1;o<e;o++){const l=n[o][r]/n[r][r];if(l!==0)for(let c=r;c<=e;c++)n[o][c]-=l*n[r][c]}}const s=new Array(e).fill(0);for(let r=e-1;r>=0;r--){let a=n[r][e];for(let o=r+1;o<e;o++)a-=n[r][o]*s[o];s[r]=a/n[r][r]}return s}function s1(i,t,e){for(let n=0;n<e;n++){let s=n;for(let a=n+1;a<e;a++)Math.abs(i[a*e+n])>Math.abs(i[s*e+n])&&(s=a);if(Math.abs(i[s*e+n])<1e-300)throw new Error("solve: singular matrix");if(s!==n){for(let o=n;o<e;o++){const l=i[n*e+o];i[n*e+o]=i[s*e+o],i[s*e+o]=l}const a=t[n];t[n]=t[s],t[s]=a}const r=i[n*e+n];for(let a=n+1;a<e;a++){const o=i[a*e+n]/r;if(o!==0){for(let l=n;l<e;l++)i[a*e+l]-=o*i[n*e+l];t[a]-=o*t[n]}}}for(let n=e-1;n>=0;n--){let s=t[n];for(let r=n+1;r<e;r++)s-=i[n*e+r]*t[r];t[n]=s/i[n*e+n]}return t}function r1(i){const t=i.length,e=Array.from({length:t},(n,s)=>i1(i,Array.from({length:t},(r,a)=>a===s?1:0)));return Array.from({length:t},(n,s)=>e.map(r=>r[s]))}function a1(i){const t=[.5];t.pop();for(let e=0;e<i;e++)t.push(0);return t}const o1=1e-14,l1=50;let c1=1;class h1{id=c1++;mass;inertia;rotors;inertiaFreeInv;rotMassInv;rmi;scratchRow;pv=new Float64Array(3);sp0;sp1;spm;dsp;dw3=new Float64Array(3);x=Rt();v=Rt();q=Ls();w=Rt();force=Rt();torque=Rt();constructor(t){if(!(t.mass>0))throw new Error("mass must be positive");this.mass=t.mass,this.inertia=t.inertia,this.rotors=(t.rotors??[]).map(r=>{const a=r.motorJ??0,o=r.gear??1;if(!(r.J+o*o*a>0))throw new Error("rotor inertia must be positive");if(Math.abs(Qe(r.axis)-1)>1e-12)throw new Error("rotor axis must be a unit vector");return{axis:r.axis,center:r.center??Rt(),J:r.J,motorJ:a,gear:o,Jeff:r.J+o*o*a,Jc:r.J+o*a,spin:0,angle:0,Q:0}});let e=this.inertia;for(const r of this.rotors)e=Jx(e,Qx(jx(r.axis,r.axis),-(r.Jc*r.Jc)/r.Jeff));this.inertiaFreeInv=Zf(e);const n=this.rotors.length,s=n1(3+n);for(let r=0;r<3;r++)for(let a=0;a<3;a++)s[r][a]=this.inertia[3*r+a];this.rotors.forEach((r,a)=>{const o=[r.axis.x,r.axis.y,r.axis.z];for(let l=0;l<3;l++)s[l][3+a]=r.Jc*o[l],s[3+a][l]=r.Jc*o[l];s[3+a][3+a]=r.Jeff}),this.rotMassInv=r1(s),this.rmi=this.rotMassInv.map(r=>Float64Array.from(r)),this.scratchRow=new Float64Array(6+n),this.sp0=new Float64Array(n),this.sp1=new Float64Array(n),this.spm=new Float64Array(n),this.dsp=new Float64Array(n)}get wWorld(){return _n(this.q,this.w)}toWorld(t){const e=this.q,n=e.w,s=e.x,r=e.y,a=e.z,o=this.x,l=t,c=(r*l.z-a*l.y)*2,h=(a*l.x-s*l.z)*2,f=(s*l.y-r*l.x)*2;return Rt(o.x+(l.x+c*n+(r*f-a*h)),o.y+(l.y+h*n+(a*c-s*f)),o.z+(l.z+f*n+(s*h-r*c)))}rotorAxisWorld(t){return _n(this.q,this.rotors[t].axis)}pointVelocity(t,e=-1,n){const s=this.pointVelocityInto(t,e,n);return Rt(s[0],s[1],s[2])}pointVelocityInto(t,e=-1,n){const s=this.q,r=s.w,a=s.x,o=s.y,l=s.z,c=this.x,h=t.x-c.x,f=t.y-c.y,d=t.z-c.z,u=-a,m=-o,x=-l;let p=(m*d-x*f)*2,g=(x*h-u*d)*2,_=(u*f-m*h)*2;const S=h+p*r+(m*_-x*g),M=f+g*r+(x*p-u*_),b=d+_*r+(u*g-m*p),E=this.w;let v=E.y*b-E.z*M,y=E.z*S-E.x*b,P=E.x*M-E.y*S;if(e>=0){const L=this.rotors[e],F=L.axis,C=n??L.center,O=L.spin,k=S-C.x,B=M-C.y,Z=b-C.z;v=v+(F.y*Z-F.z*B)*O,y=y+(F.z*k-F.x*Z)*O,P=P+(F.x*B-F.y*k)*O}p=(o*P-l*y)*2,g=(l*v-a*P)*2,_=(a*y-o*v)*2;const T=this.v,D=this.pv;return D[0]=T.x+(v+p*r+(o*_-l*g)),D[1]=T.y+(y+g*r+(l*p-a*_)),D[2]=T.z+(P+_*r+(a*g-o*p)),D}applyForceAt(t,e,n=-1,s){this.forceAtXYZ(t.x,t.y,t.z,e,n,s)}forceAtXYZ(t,e,n,s,r=-1,a){const o=this.scratchRow;this.jacobianXYZ(o,t,e,n,s,r,a),this.applyRow(o,1)}applyForce(t){this.force=we(this.force,t)}applyTorqueWorld(t){this.torque=we(this.torque,e1(this.q,t))}driveRotor(t,e){this.rotors[t].Q+=e}applyRotorExternalTorque(t,e){const n=this.rotors[t],s=this.torque,r=n.axis;s.x=s.x+r.x*e,s.y=s.y+r.y*e,s.z=s.z+r.z*e,n.Q+=e}jacobian(t,e,n=-1,s){const r=a1(6+this.rotors.length);return this.jacobianInto(r,t,e,n,s),r}jacobianInto(t,e,n,s=-1,r){this.jacobianXYZ(t,e.x,e.y,e.z,n,s,r)}jacobianXYZ(t,e,n,s,r,a=-1,o){const l=this.q,c=l.w,h=-l.x,f=-l.y,d=-l.z,u=r.x-this.x.x,m=r.y-this.x.y,x=r.z-this.x.z;let p=(f*x-d*m)*2,g=(d*u-h*x)*2,_=(h*m-f*u)*2;const S=u+p*c+(f*_-d*g),M=m+g*c+(d*p-h*_),b=x+_*c+(h*g-f*p);p=(f*s-d*n)*2,g=(d*e-h*s)*2,_=(h*n-f*e)*2;const E=e+p*c+(f*_-d*g),v=n+g*c+(d*p-h*_),y=s+_*c+(h*g-f*p);t[0]=e,t[1]=n,t[2]=s,t[3]=M*y-b*v,t[4]=b*E-S*y,t[5]=S*v-M*E;const P=this.rotors.length;for(let T=0;T<P;T++)t[6+T]=0;if(a>=0){const T=this.rotors[a],D=T.axis,L=o??T.center,F=S-L.x,C=M-L.y,O=b-L.z;t[6+a]=(D.y*O-D.z*C)*E+(D.z*F-D.x*O)*v+(D.x*C-D.y*F)*y}}selfMobility(t,e,n=-1,s){const r=this.scratchRow;return this.jacobianInto(r,t,e,n,s),this.mobility(r,r)}saveLoads(){const t=this.force,e=this.torque;return{force:Rt(t.x,t.y,t.z),torque:Rt(e.x,e.y,e.z),Q:this.rotors.map(n=>n.Q)}}restoreLoads(t){this.force=Rt(t.force.x,t.force.y,t.force.z),this.torque=Rt(t.torque.x,t.torque.y,t.torque.z),this.rotors.forEach((e,n)=>{e.Q=t.Q[n]})}applyRow(t,e){const n=this.force,s=this.torque;n.x=n.x+t[0]*e,n.y=n.y+t[1]*e,n.z=n.z+t[2]*e,s.x=s.x+t[3]*e,s.y=s.y+t[4]*e,s.z=s.z+t[5]*e;for(let r=0;r<this.rotors.length;r++)this.rotors[r].Q+=t[6+r]*e}applyGeneralised(t,e){const n=this.force,s=this.torque;n.x=n.x+t[e],n.y=n.y+t[e+1],n.z=n.z+t[e+2],s.x=s.x+t[e+3],s.y=s.y+t[e+4],s.z=s.z+t[e+5];for(let r=0;r<this.rotors.length;r++)this.rotors[r].Q+=t[e+6+r]}applyMassInv(t){const e=[t[0]/this.mass,t[1]/this.mass,t[2]/this.mass],n=this.rmi,s=t.length-3;for(let r=0;r<s;r++){let a=0;const o=n[r];for(let l=0;l<s;l++)a+=o[l]*t[3+l];e.push(a)}return e}massInvInto(t,e,n){const s=this.rmi,r=3+this.rotors.length;e[n]=t[n]/this.mass,e[n+1]=t[n+1]/this.mass,e[n+2]=t[n+2]/this.mass;for(let a=0;a<r;a++){let o=0;const l=s[a];for(let c=0;c<r;c++)o+=l[c]*t[n+3+c];e[n+3+a]=o}}mobility(t,e){const n=(t[0]*e[0]+t[1]*e[1]+t[2]*e[2])/this.mass,s=this.rmi,r=s.length;let a=0;for(let o=0;o<r;o++){const l=s[o];let c=0;for(let h=0;h<r;h++)c+=l[h]*e[3+h];a+=t[3+o]*c}return n+a}rotorMobility(t){return this.rotMassInv[3+t][3+t]}velocities(){return[this.v.x,this.v.y,this.v.z,this.w.x,this.w.y,this.w.z,...this.rotors.map(t=>t.spin)]}hBody(t=this.w,e=this.rotors.map(n=>n.spin)){let n=ec(this.inertia,t);return this.rotors.forEach((s,r)=>{n=ba(n,s.axis,s.Jc*e[r])}),n}hWorld(){return _n(this.q,this.hBody())}kineticEnergy(){let t=.5*this.mass*_e(this.v,this.v)+.5*_e(this.w,ec(this.inertia,this.w));for(const e of this.rotors)t+=e.Jc*e.spin*_e(e.axis,this.w)+.5*e.Jeff*e.spin*e.spin;return t}ratesInto(t,e,n,s,r,a){const o=this.inertia,l=this.rotors;let c=o[0]*t+o[1]*e+o[2]*n,h=o[3]*t+o[4]*e+o[5]*n,f=o[6]*t+o[7]*e+o[8]*n;for(let M=0;M<l.length;M++){const b=l[M],E=b.Jc*s[M];c=c+b.axis.x*E,h=h+b.axis.y*E,f=f+b.axis.z*E}const d=this.torque;let u=d.x-(e*f-n*h),m=d.y-(n*c-t*f),x=d.z-(t*h-e*c);for(let M=0;M<l.length;M++){const b=l[M],E=-(b.Jc/b.Jeff)*b.Q;u=u+b.axis.x*E,m=m+b.axis.y*E,x=x+b.axis.z*E}const p=this.inertiaFreeInv,g=p[0]*u+p[1]*m+p[2]*x,_=p[3]*u+p[4]*m+p[5]*x,S=p[6]*u+p[7]*m+p[8]*x;r[0]=g,r[1]=_,r[2]=S;for(let M=0;M<l.length;M++){const b=l[M];a[M]=(b.Q-b.Jc*(b.axis.x*g+b.axis.y*_+b.axis.z*S))/b.Jeff}}velocitiesAfter(t,e,n,s){const r=1/this.mass,a=this.force,o=this.v,l=this.w;t[e]=o.x+n*(a.x*r+s.x),t[e+1]=o.y+n*(a.y*r+s.y),t[e+2]=o.z+n*(a.z*r+s.z);const c=this.rotors.length,h=this.sp0,f=this.dw3,d=this.dsp;for(let u=0;u<c;u++)h[u]=this.rotors[u].spin;this.ratesInto(l.x,l.y,l.z,h,f,d),t[e+3]=l.x+n*f[0],t[e+4]=l.y+n*f[1],t[e+5]=l.z+n*f[2];for(let u=0;u<c;u++)t[e+6+u]=this.rotors[u].spin+n*d[u]}accelerations(t){const e=we(ve(this.force,1/this.mass),t),n=this.rotors.length,s=this.sp0,r=this.dw3,a=this.dsp;for(let l=0;l<n;l++)s[l]=this.rotors[l].spin;this.ratesInto(this.w.x,this.w.y,this.w.z,s,r,a);const o=[e.x,e.y,e.z,r[0],r[1],r[2]];for(let l=0;l<n;l++)o.push(a[l]);return o}step(t,e){this.v=ba(this.v,we(ve(this.force,1/this.mass),e),t),this.x=ba(this.x,this.v,t);const n=this.rotors.length,s=this.sp0,r=this.sp1,a=this.spm,o=this.dsp,l=this.dw3,c=this.w;for(let x=0;x<n;x++)s[x]=r[x]=this.rotors[x].spin;let h=c.x,f=c.y,d=c.z;for(let x=0;x<l1;x++){for(let y=0;y<n;y++)a[y]=.5*(s[y]+r[y]);this.ratesInto((c.x+h)*.5,(c.y+f)*.5,(c.z+d)*.5,a,l,o);const p=c.x+l[0]*t,g=c.y+l[1]*t,_=c.z+l[2]*t,S=p-h,M=g-f,b=_-d;let E=Math.sqrt(S*S+M*M+b*b),v=Math.sqrt(p*p+g*g+_*_)+1;for(let y=0;y<n;y++){const P=s[y]+t*o[y];E+=Math.abs(P-r[y]),v+=Math.abs(P),r[y]=P}if(h=p,f=g,d=_,E<=o1*v)break}const u=Rt((c.x+h)*.5,(c.y+f)*.5,(c.z+d)*.5),m=ou(Ls(1,u.x*t/2,u.y*t/2,u.z*t/2));this.q=ou(io(this.q,m)),this.w=Rt(h,f,d);for(let x=0;x<n;x++){const p=this.rotors[x];p.angle+=.5*t*(s[x]+r[x]),p.spin=r[x],p.Q=0}this.force=Rt(),this.torque=Rt()}}const Qf=(i,t)=>i.muInf+(i.mu0-i.muInf)*Math.exp(-t/i.vc),u1=(i,t)=>-(i.mu0-i.muInf)/i.vc*Math.exp(-t/i.vc);function Zs(i,t,e,n=1/0,s=i.k){if(t<=0)return 0;let r=s*Math.pow(t,i.p),a=i.tauV*i.p*s*Math.pow(t,i.p-1);const o=i.bottom;return o&&t>o.at&&(r+=o.kRatio*s*(t-o.at),a+=o.kRatio*s*o.tauV),Math.max(0,r+Math.min(a,n)*e)}function f1(i,t,e,n,s,r,a,o){const l=i.ky??1,c=Math.hypot(s,r);if(c<=e){const m=n*t/e;a[0]=-m*s,a[1]=-m*l*r,o&&(o[0]=-m,o[1]=0,o[2]=0,o[3]=-m*l);return}const h=Qf(i,c),f=s/c,d=r/c;if(a[0]=-h*t*f,a[1]=-h*t*l*d,!o)return;const u=u1(i,c);o[0]=-t*1*(u*f*f+h*(1-f*f)/c),o[1]=-t*1*(u*f*d+h*(0-f*d)/c),o[2]=-t*l*(u*d*f+h*(0-d*f)/c),o[3]=-t*l*(u*d*d+h*(1-d*d)/c)}const d1=40,lu=1e-12;class Ii{static MAX_ROWS=4;gen=0;rd=new Ya(64);wr=new Ya(64);clear(){this.gen+=2}begin(){const t=this.rd;this.rd=this.wr,this.wr=t,this.gen++}get(t,e,n,s,r){return this.rd.get(t,e,n,s,r,this.gen-1)}put(t,e,n,s,r){n>Ii.MAX_ROWS||(2*(this.wr.used(this.gen)+1)>this.wr.cap&&(this.wr=this.wr.grown(this.gen)),this.wr.put(t,e,n,s,r,this.gen))}}class Ya{cap;k1;k2;stamp;m;F;n=0;nGen=-1;constructor(t){this.cap=t,this.k1=new Float64Array(t),this.k2=new Float64Array(t),this.stamp=new Float64Array(t).fill(-1),this.m=new Int8Array(t),this.F=new Float64Array(t*Ii.MAX_ROWS)}used(t){return this.nGen===t?this.n:0}slot(t,e){const n=t>>>0,s=t/4294967296>>>0,r=e>>>0,a=e/4294967296>>>0;let o=Math.imul(n^Math.imul(s,668265261),2654435761)^Math.imul(r^Math.imul(a,374761393),2246822519);return o^=o>>>15,o=Math.imul(o,739982445),o^=o>>>12,o&this.cap-1}get(t,e,n,s,r,a){for(let o=this.slot(t,e),l=0;l<this.cap;l++,o=o+1&this.cap-1){if(this.stamp[o]!==a)return!1;if(this.k1[o]!==t||this.k2[o]!==e)continue;if(this.m[o]!==n)return!1;const c=o*Ii.MAX_ROWS;for(let h=0;h<n;h++)s[r+h]=this.F[c+h];return!0}return!1}put(t,e,n,s,r,a){this.nGen!==a&&(this.nGen=a,this.n=0);for(let o=this.slot(t,e),l=0;l<this.cap;l++,o=o+1&this.cap-1){const c=this.stamp[o]!==a;if(!c&&(this.k1[o]!==t||this.k2[o]!==e))continue;c&&(this.n++,this.stamp[o]=a,this.k1[o]=t,this.k2[o]=e),this.m[o]=n;const h=o*Ii.MAX_ROWS;for(let f=0;f<n;f++)this.F[h+f]=s[r+f];return}}grown(t){const e=new Ya(2*this.cap);for(let n=0;n<this.cap;n++)this.stamp[n]===t&&e.put(this.k1[n],this.k2[n],this.m[n],this.F,n*Ii.MAX_ROWS,t);return e}}function p1(i){je.length=0,kn.length=0;const t=i.rows,e=i.F;let n=0,s=0;for(let o=0;o<t.length;o++)s+=t[o].length;aa.length<s&&(aa=new Int32Array(Math.max(s,2*aa.length)));const r=aa;s=0;for(let o=0;o<t.length;o++){const l=t[o];for(let c=0;c<l.length;c++){const h=l[c].body;let f=Mr(je,h);f<0&&(f=je.length,je.push(h),kn.push(n),n+=6+h.rotors.length),r[s++]=f}}Ss=Ve(Ss,n);const a=Ss;a.fill(0,0,n),s=0;for(let o=0;o<t.length;o++){const l=e[o],c=t[o];if(l===0){s+=c.length;continue}for(let h=0;h<c.length;h++){const f=c[h],d=kn[r[s++]],u=f.row,m=6+f.body.rotors.length;for(let x=0;x<m;x++)a[d+x]+=u[x]*l}}for(let o=0;o<je.length;o++)je[o].applyGeneralised(a,kn[o])}let aa=new Int32Array(64);class m1{rows=[[],[]];scale=0;key1=-1;key2=0;keyed(t,e){return this.key1=t,this.key2=e,this}fl={mu0:0,muInf:0,vc:1};N=0;vEps=0;spare=[];set(t,e,n,s,r,a,o,l,c,h,f,d,u){this.fl=h,this.N=f,this.vEps=d,this.scale=u,this.key1=-1;let m=0;for(let x=0;x<2;x++){const p=this.rows[x],g=x===0?o:l;let _=0;if(t&&(p[_++]=this.seg(m,t,this.into(m,t,g,c,e,n)),m++),s){const S=this.into(m,s,g,c,r,a);for(let M=0;M<S.length;M++)S[M]=-S[M];p[_++]=this.seg(m,s,S),m++}p.length=_}return this}seg(t,e,n){let s=this.segs[t];return s?(s.body=e,s.row=n):(s={body:e,row:n},this.segs[t]=s),s}segs=[];into(t,e,n,s,r,a){const o=6+e.rotors.length;let l=this.spare[t];return(!l||l.length!==o)&&(l=new Float64Array(o),this.spare[t]=l),e.jacobianInto(l,n,s,r,a),l}muLaw=null;muV=NaN;muEps=0;lawInto(t,e,n){const s=this.fl,r=this.vEps;(s!==this.muLaw||r!==this.muV||s.mu0!==this.muMu0||s.muInf!==this.muMuInf||s.vc!==this.muVc)&&(this.muLaw=s,this.muV=r,this.muMu0=s.mu0,this.muMuInf=s.muInf,this.muVc=s.vc,this.muEps=Qf(s,r)),f1(s,this.N,r,this.muEps,t[0],t[1],e,n)}muMu0=NaN;muMuInf=NaN;muVc=NaN}class g1{all=[];used=0;reset(){this.used=0}take(){return this.used===this.all.length&&this.all.push(new m1),this.all[this.used++]}}function _1(i,t,e,n){n&&n.begin(),oa.length=0,Ni.length=0,ls.length=0;for(let o=0;o<i.length;o++){const l=i[o].rows;let c=-1,h=null;for(let f=0;f<l.length;f++){const d=l[f];for(let u=0;u<d.length;u++){const m=d[u].body;if(m===h)continue;h=m;let x=Mr(oa,m);if(x<0&&(x=oa.length,oa.push(m),Ni.push(x)),c<0)c=Vo(x);else{const p=Vo(x);p!==c&&(Ni[p]=c)}}}ls.push(c)}Js.length=0;for(let o=0;o<i.length;o++){const l=ls[o]<0?-1:Vo(ls[o]);let c=Mr(Js,l);c<0&&(c=Js.length,Js.push(l)),ls[o]=c}const s=[],r=[],a=Js.length;if(a<=1)return cu(i,t,e,n,s,r),{rows:s,F:r};for(let o=0;o<a;o++)o===cs.length&&cs.push([]),cs[o].length=0;for(let o=0;o<i.length;o++)cs[ls[o]].push(i[o]);for(let o=0;o<a;o++)cu(cs[o],t,e,n,s,r),cs[o].length=0;return{rows:s,F:r}}const oa=[],Ni=[],ls=[],Js=[],cs=[];function Vo(i){for(;Ni[i]!==i;)i=Ni[i]=Ni[Ni[i]];return i}function Mr(i,t){for(let e=0;e<i.length;e++)if(i[e]===t)return e;return-1}let Ea=new Float64Array(64),Ms=new Float64Array(64),Wo=new Float64Array(64),ic=new Float64Array(64),wa=new Float64Array(64),Aa=new Float64Array(64),Ta=new Float64Array(64),sc=new Float64Array(64),Ss=new Float64Array(32),ys=new Float64Array(32),$a=new Float64Array(32),Ka=new Float64Array(1024),Sr=new Float64Array(256),la=new Int32Array(32),rc=new Float64Array(4),ac=new Float64Array(4),oc=new Float64Array(16);const Ve=(i,t)=>i.length>=t?i:new Float64Array(Math.max(t,2*i.length));let Jn=new Int32Array(64),Fn=new Int32Array(64),Is=new Int32Array(64);const Tr=[],je=[],kn=[],ci=[],hi=[],Ns=[];let hs=new Uint8Array(64);function cu(i,t,e,n,s,r){const a=s.length;for(let T=0;T<i.length;T++){const D=i[T].rows;for(let L=0;L<D.length;L++)s.push(D[L])}const o=s.length-a;if(o===0)return;je.length=0,kn.length=0;let l=0,c=0;for(let T=0;T<o;T++){const D=s[a+T];c+=D.length;for(let L=0;L<D.length;L++){const F=D[L].body;Mr(je,F)<0&&(je.push(F),kn.push(l),l+=6+F.rotors.length)}}Ea=Ve(Ea,o),Ms=Ve(Ms,o),Wo=Ve(Wo,o),ic=Ve(ic,o),wa=Ve(wa,o),Aa=Ve(Aa,o),Ta=Ve(Ta,o),sc=Ve(sc,o),Ss=Ve(Ss,l),ys=Ve(ys,l),$a=Ve($a,l),Ka=Ve(Ka,l*l),Jn.length<o+1&&(Jn=new Int32Array(Math.max(o+1,2*Jn.length))),Fn.length<c&&(Fn=new Int32Array(Math.max(c,2*Fn.length)),Is=new Int32Array(Fn.length));const h=ys;for(let T=0;T<je.length;T++)je[T].velocitiesAfter(h,kn[T],t,e);const f=Jn,d=Tr,u=Fn,m=Is,x=Ta;let p=0;for(let T=0;T<o;T++){f[T]=p;const D=s[a+T];let L=0;for(let F=0;F<D.length;F++){const C=D[F],O=C.body,k=kn[Mr(je,O)],B=6+O.rotors.length,Z=C.row;d[p]=Z,u[p]=k,m[p]=B,p++;let z=0;for(let q=0;q<B;q++)z+=Z[q]*h[k+q];L+=z}x[T]=L}f[o]=p,d.length=p,ci.length=0,hi.length=0,Ns.length=0;let g=0,_=0;{const T=Aa;let D=0;for(let L=0;L<i.length;L++){const F=i[L],C=F.rows.length;ci.push(D),hi.push(C),Ns.push(_);for(let O=0;O<C;O++)T[D+O]=F.scale+1e-300;D+=C,_+=C*C,g=Math.max(g,C)}}Sr=Ve(Sr,_),rc=Ve(rc,g),ac=Ve(ac,g),oc=Ve(oc,g*g);const S=Ea,M=Ms,b=Wo,E=wa;S.fill(0,0,o);let v=0;if(n){hs.length<i.length&&(hs=new Uint8Array(Math.max(i.length,2*hs.length)));for(let T=0;T<i.length;T++){const D=i[T];hs[T]=0,D.key1!==void 0&&D.key1>=0&&n.get(D.key1,D.key2??0,hi[T],S,ci[T])&&(hs[T]=1,v++)}}if(v===0){ca(i,S,o,l,t,!1);for(let T=0;T<o;T++)S[T]=M[T]}else if(v<i.length){ca(i,S,o,l,t,!1);for(let T=0;T<i.length;T++)if(!hs[T])for(let D=0,L=ci[T];D<hi[T];D++)S[L+D]=M[L+D]}ca(i,S,o,l,t,!0);let y=!1,P=hu(S,o);for(let T=0;T<d1;T++){if(P<=lu){y=!0;break}M1(i.length,o,l,t);let D=1;for(let L=0;L<30;L++){for(let C=0;C<o;C++)b[C]=S[C]+D*E[C];ca(i,b,o,l,t,!0);const F=hu(b,o);if(F<P||L===29){for(let C=0;C<o;C++)S[C]=b[C];P=F;break}D/=2}}for(let T=0;T<o;T++)r.push(S[T]);if(n&&(y||P<=lu))for(let T=0;T<i.length;T++){const D=i[T];D.key1!==void 0&&D.key1>=0&&n.put(D.key1,D.key2??0,hi[T],S,ci[T])}}function hu(i,t){const e=Ms,n=Aa;let s=0;for(let r=0;r<t;r++){const a=(i[r]-e[r])/n[r];s+=a*a}return Math.sqrt(s)}function ca(i,t,e,n,s,r){jf(t,e,n);const a=Jn,o=Tr,l=Fn,c=Is,h=ys,f=Ta,d=rc,u=ac,m=oc,x=Ms,p=Sr;for(let g=0;g<i.length;g++){const _=i[g],S=ci[g],M=hi[g];for(let b=0;b<M;b++){let E=0;for(let v=a[S+b],y=a[S+b+1];v<y;v++){const P=o[v],T=l[v],D=c[v];let L=0;for(let F=0;F<D;F++)L+=P[F]*h[T+F];E+=L}d[b]=f[S+b]+s*E}if(_.lawInto){_.lawInto(d,u,r?m:null);for(let b=0;b<M;b++)x[S+b]=u[b];if(r)for(let b=0,E=Ns[g];b<M*M;b++)p[E+b]=m[b]}else{const b=[];for(let v=0;v<M;v++)b.push(d[v]);const E=_.law(b);for(let v=0;v<M;v++)if(x[S+v]=E.f[v],r)for(let y=0;y<M;y++)p[Ns[g]+v*M+y]=E.D[v][y]}}}function jf(i,t,e){const n=Ss,s=Jn,r=Tr,a=Fn,o=Is;n.fill(0,0,e);for(let c=0;c<t;c++){const h=i[c];if(h!==0)for(let f=s[c],d=s[c+1];f<d;f++){const u=r[f],m=a[f],x=o[f];for(let p=0;p<x;p++)n[m+p]+=u[p]*h}}const l=ys;for(let c=0;c<je.length;c++)je[c].massInvInto(n,l,kn[c])}function v1(i,t){const e=Jn,n=Fn,s=n[e[i]];for(let r=0;r<t;r++)if(e[i+r+1]-e[i+r]!==1||n[e[i+r]]!==s)return!1;return!0}function x1(i,t,e,n){const s=Jn,r=Tr,a=Ka,o=Sr,l=s[i],c=Fn[l],h=Is[l];Qs.length<t*h&&(Qs=new Float64Array(Math.max(t*h,2*Qs.length)),uu=new Int32Array(Qs.length)),ha.length<t&&(ha=new Int32Array(Math.max(t,2*ha.length)));const f=Qs,d=uu,u=ha,m=$a;for(let x=0;x<t;x++){for(let _=0;_<h;_++)m[c+_]=0;let p=!1;for(let _=0;_<t;_++){const S=o[e+x*t+_];if(S===0)continue;p=!0;const M=r[s[i+_]];for(let b=0;b<h;b++)m[c+b]+=S*M[b]}let g=0;if(p)for(let _=0,S=x*h;_<h;_++){const M=m[c+_];M!==0&&(f[S+g]=M,d[S+g]=c+_,g++)}u[x]=g}for(let x=0;x<h;x++){const p=(c+x)*n;for(let g=0;g<t;g++){const _=u[g];if(_===0)continue;const S=r[s[i+g]][x];if(S!==0)for(let M=0,b=g*h;M<_;M++)a[p+d[b+M]]+=S*f[b+M]}}}let Qs=new Float64Array(32),uu=new Int32Array(32),ha=new Int32Array(4);function M1(i,t,e,n){const s=ic,r=Ms,a=Ea,o=Ka,l=$a,c=Sr,h=Jn,f=Tr,d=Fn,u=Is;for(let _=0;_<t;_++)s[_]=r[_]-a[_];la.length<e&&(la=new Int32Array(Math.max(e,2*la.length)));const m=la;o.fill(0,0,e*e);for(let _=0;_<i;_++){const S=ci[_],M=hi[_],b=Ns[_];if(v1(S,M)){x1(S,M,b,e);continue}for(let E=0;E<M;E++){l.fill(0,0,e);let v=!1;for(let P=0;P<M;P++){const T=c[b+E*M+P];if(T!==0){v=!0;for(let D=h[S+P],L=h[S+P+1];D<L;D++){const F=f[D],C=d[D],O=u[D];for(let k=0;k<O;k++)l[C+k]+=T*F[k]}}}if(!v)continue;let y=0;for(let P=0;P<e;P++)l[P]!==0&&(m[y++]=P);for(let P=h[S+E],T=h[S+E+1];P<T;P++){const D=f[P],L=d[P],F=u[P];for(let C=0;C<F;C++){const O=D[C];if(O===0)continue;const k=(L+C)*e;for(let B=0;B<y;B++){const Z=m[B];o[k+Z]+=O*l[Z]}}}}}for(let _=0;_<je.length;_++){const S=je[_],M=kn[_],b=S.rmi,E=3+S.rotors.length,v=S.mass;for(let y=0;y<e;y++){l[M]=o[M*e+y]/v,l[M+1]=o[(M+1)*e+y]/v,l[M+2]=o[(M+2)*e+y]/v;for(let P=0;P<E;P++){let T=0;const D=b[P];for(let L=0;L<E;L++)T+=D[L]*o[(M+3+L)*e+y];l[M+3+P]=T}for(let P=M;P<M+3+E;P++)o[P*e+y]=(P===y?1:0)-n*l[P]}}jf(s,t,e);const x=ys,p=sc,g=wa;s1(o,x,e);for(let _=0;_<t;_++){let S=0;for(let M=h[_],b=h[_+1];M<b;M++){const E=f[M],v=d[M],y=u[M];let P=0;for(let T=0;T<y;T++)P+=E[T]*x[v+T];S+=P}p[_]=S}for(let _=0;_<i;_++){const S=ci[_],M=hi[_],b=Ns[_];for(let E=0;E<M;E++){let v=0;for(let y=0;y<M;y++)v+=c[b+E*M+y]*p[S+y];g[S+E]=s[S+E]+n*v}}}const S1=10,y1=1,Ic=i=>i.kv*2*Math.PI/60,td=i=>1/Ic(i),Za={I:0,dEff:0};function ed(i,t,e,n,s,r){const a=s/Ic(i);e=P1(i,t,e,n,a);let o,l=!1;if(t.mode==="brake")o=(e*n-a)/i.R;else{const h=(e*n-a)/i.R;if(e!==0&&Math.sign(h)===Math.sign(e)?o=h:Math.abs(a)>n?(o=-(a-Math.sign(a)*n)/i.R,l=!0):o=0,e===0&&t.dragBrake){const f=-Math.sign(a)*Math.min(Math.abs(a)/i.R,t.dragBrake);Math.abs(f)>Math.abs(o)&&(o=f)}}if(t.Ibrake!==void 0&&o*s<0&&Math.abs(o)>t.Ibrake&&(o=Math.sign(o)*t.Ibrake,l=!0),Math.abs(o)>t.Imax&&(o=Math.sign(o)*t.Imax,l=!0),r.I=o,!l){r.dEff=e;return}const c=a+o*i.R;r.dEff=n>0?Math.max(-1,Math.min(1,c/n)):Math.sign(c)}function nd(i,t,e,n,s){return ed(i,t,e,n,s,Za),Za.I}function b1(i,t,e){return i.mode==="coast"&&t===0?e.I===0||i.dragBrake?0:-Math.abs(e.I):e.dEff*e.I}function fu(i,t,e,n,s){const r=t*s,a=td(i.motor),o=nd(i.motor,i.esc,e,n,r),l=a*i.motor.I0*Math.max(-1,Math.min(1,r/y1));return a*o-l}function ua(i,t,e,n,s){const r=n-s;return(r*e>=0?t*i.eta*r:t*r/i.eta)+t*s}function E1(i,t){const e=i.cells*i.vCell,n=c=>{let h=0;for(let f=0;f<t.length;f++){const d=t[f];ed(d.motor,d.esc,d.d,c,d.wm,Za),h=h+b1(d.esc,d.d,Za)}return c-e+i.R*h};let s=0,r=3*e,a=n(s);if(a>=0)return s;let o=n(r);const l=5e-10;for(let c=0;c<200&&r-s>2*l;c++){let h=c%3===2||!(o>a)?.5*(s+r):s-a*(r-s)/(o-a);h=Math.min(r-l,Math.max(s+l,h));const f=n(h-l);if(f>0){r=h-l,o=f;continue}const d=n(h+l);if(d<=0){s=h+l,a=d;continue}return h}return .5*(s+r)}function w1(i,t,e,n,s){const r=T1(i,t),a=r.out;a.length=0;for(let o=0;o<t.length;o++){const l=t[o],c=i.rotors[l.rotor],h=r.loads[o];let f=0;for(let u=0;u<t.length;u++)t[u].rotor===l.rotor&&f++;h.G=c.gear,h.d=e[o],h.V=n,h.dt=s,h.Jm=c.motorJ/f,h.spin0=c.spin,h.turn0=c.axis.x*i.w.x+c.axis.y*i.w.y+c.axis.z*i.w.z;const d=td(l.motor);h.scale=c.gear*d*(Math.min(l.esc.Imax,n/l.motor.R)+l.motor.I0)/l.eta,a.push(h)}return a}class A1{scale=0;G=0;d=0;V=0;Jm=0;spin0=0;turn0=0;dt=1;s;rows;key1;key2;constructor(t,e,n,s){this.s=t,this.rows=e,this.key1=n,this.key2=s}inertia(t,e){return this.Jm*(this.G*(t-this.spin0)+(e-this.turn0))/this.dt}q(t,e){const n=this.G;return ua(this.s,n,n*t,fu(this.s,n,this.d,this.V,t),this.inertia(t,e))}lawInto(t,e,n){const s=this.s,r=this.G,a=t[0],o=t[1],l=r*a,c=fu(s,r,this.d,this.V,a);if(e[0]=ua(s,r,l,c,this.inertia(a,o)),e[1]=0,!n)return;const h=1e-6*(1+Math.abs(a)),f=1e-6*(1+Math.abs(o));n[0]=(this.q(a+h,o)-this.q(a-h,o))/(2*h),n[1]=(ua(s,r,l,c,this.inertia(a,o+f))-ua(s,r,l,c,this.inertia(a,o-f)))/(2*f),n[2]=0,n[3]=0}}const du=new WeakMap;function T1(i,t){const e=du.get(i);if(e&&e.drives===t)return e;const n=t.map((r,a)=>{const o=i.rotors[r.rotor],l=new Float64Array(6+i.rotors.length);l[6+r.rotor]=1;const c=new Float64Array(6+i.rotors.length);return c[3]=o.axis.x,c[4]=o.axis.y,c[5]=o.axis.z,new A1(r,[[{body:i,row:l}],[{body:i,row:c}]],8*i.id,a)}),s={drives:t,loads:n,out:[]};return du.set(i,s),s}function R1(i,t,e,n){const s=C1;for(;s.length<t.length;)s.push({esc:t[0].esc,motor:t[0].motor,d:0,wm:0});s.length=t.length;for(let r=0;r<t.length;r++){const a=t[r],o=s[r];o.esc=a.esc,o.motor=a.motor,o.d=e[r],o.wm=i.rotors[a.rotor].gear*i.rotors[a.rotor].spin}return E1(n,s)}const C1=[];function P1(i,t,e,n,s){let r=Math.abs(e);if(t.maxDuty!==void 0&&(r=Math.min(r,t.maxDuty)),t.rpmLimit!==void 0&&n>0){const a=t.rpmLimit*2*Math.PI/60/Ic(i);r=Math.min(r,Math.max(0,(a+S1*(a-Math.abs(s)))/n))}return Math.sign(e)*r}function Nc(i,t){return id(i,t,1e-7)}function id(i,t,e){const n=t.map(o=>{let l=Rt();for(let c=0;c<o.length;c++)l=we(l,We(i[o[c]],i[o[(c+1)%o.length]]));return ti(l)});t.forEach((o,l)=>{const c=_e(n[l],i[o[0]]);for(const h of i)if(_e(n[l],h)>c+e)throw new Error("hull is not convex (or a face is wound clockwise)")});const s=new Map,r=[],a=[];return t.forEach((o,l)=>{for(let c=0;c<o.length;c++){const h=o[c],f=o[(c+1)%o.length],d=h<f?`${h},${f}`:`${f},${h}`,u=s.get(d);if(u===void 0)s.set(d,r.length),r.push([h,f]),a.push([l,-1]);else if(a[u][1]===-1&&a[u][0]!==l)a[u][1]=l;else throw new Error(`hull is not closed at edge ${d}`)}}),a.forEach(([,o],l)=>{if(o===-1)throw new Error(`hull is not closed at edge ${r[l].join(",")}`)}),{verts:i,faces:t,normals:n,edges:r,edgeFaces:a}}function yr(i,t,e,n){const s=(u,m,x)=>t==="z"?Rt(u,m,x):t==="y"?Rt(u,x,m):Rt(x,u,m);let r=0;for(let u=0;u<i.length;u++){const[m,x]=i[u],[p,g]=i[(u+1)%i.length];r+=m*g-p*x}const o=(t==="y"?r<0:r>0)?i:[...i].reverse(),l=o.length,c=[...o.map(([u,m])=>s(u,m,e)),...o.map(([u,m])=>s(u,m,n))],h=o.map((u,m)=>l+m),f=o.map((u,m)=>l-1-m),d=o.map((u,m)=>[m,(m+1)%l,l+(m+1)%l,l+m]);return Nc(c,[h,f,...d])}function D1(i){const t=i,e=t.length,n=1e-9,s=[];for(let c=0;c<e;c++)for(let h=c+1;h<e;h++)for(let f=h+1;f<e;f++){const d=We(Se(t[h],t[c]),Se(t[f],t[c])),u=Qe(d);if(u<1e-12)continue;const m=ve(d,1/u),x=_e(m,t[c]);let p=!1,g=!1;for(const S of t){const M=_e(m,S)-x;if(M>n?p=!0:M<-n&&(g=!0),p&&g)break}if(p&&g)continue;const _=p?{n:ve(m,-1),d:-x}:{n:m,d:x};s.some(S=>_e(S.n,_.n)>1-1e-9&&Math.abs(S.d-_.d)<n)||s.push(_)}if(s.length<4)throw new Error("points are flat: no volume to hull");const r=new Map,a=[],o=[],l=[];for(const c of s){const h=Math.abs(c.n.x)<.9?Rt(1,0,0):Rt(0,1,0),f=ti(We(c.n,h)),d=We(c.n,f),u=[...Array(e).keys()].filter(_=>Math.abs(_e(c.n,t[_])-c.d)<=n).map(_=>({i:_,u:_e(t[_],f),v:_e(t[_],d)})).sort((_,S)=>_.u-S.u||_.v-S.v),m=(_,S,M)=>(S.u-_.u)*(M.v-_.v)-(S.v-_.v)*(M.u-_.u),x=[],p=[];for(const _ of u){for(;x.length>=2&&m(x[x.length-2],x[x.length-1],_)<=1e-18;)x.pop();x.push(_)}for(const _ of[...u].reverse()){for(;p.length>=2&&m(p[p.length-2],p[p.length-1],_)<=1e-18;)p.pop();p.push(_)}const g=x.slice(0,-1).concat(p.slice(0,-1));g.length<3||l.push(g.map(({i:_})=>_))}for(const c of I1(t,l))o.push(c.map(h=>(r.has(h)||(r.set(h,a.length),a.push(t[h])),r.get(h))));return id(a,o,L1)}const ms=5e-6,L1=4*Math.sqrt(3)*ms;function I1(i,t){const e=t.map(l=>[...l]),n=t.map(l=>[...l]),s=t.map(l=>[[...l]]),r=e.map(()=>!0),a=e.map(()=>0),o=new Map;for(;;){const l=new Map;e.forEach((d,u)=>{r[u]&&d.forEach((m,x)=>l.set(`${m},${d[(x+1)%d.length]}`,u))});let c=null;const h=new Set;if(e.forEach((d,u)=>{r[u]&&d.forEach((m,x)=>{const p=l.get(`${d[(x+1)%d.length]},${m}`);if(p===void 0||p===u)return;const[g,_]=u<p?[u,p]:[p,u];if(h.has(`${g},${_}`))return;h.add(`${g},${_}`);const S=`${g}.${a[g]},${_}.${a[_]}`;let M=o.get(S);const b=M===-1?null:F1(e[u],e[p]);if(M===void 0){const E=[...new Set([...n[u],...n[p]])];M=b&&N1(i,E)?O1(i,b,E):-1,o.set(S,M)}b&&M>=0&&(!c||M<c.dev)&&(c={f:u,g:p,ring:b,dev:M})})}),!c)return e.flatMap((d,u)=>r[u]?s[u].length>1&&U1(i,d)?s[u]:[d]:[]);const f=c;e[f.f]=f.ring,n[f.f]=[...new Set([...n[f.f],...n[f.g]])],s[f.f]=s[f.f].concat(s[f.g]),r[f.g]=!1,a[f.f]++}}function N1(i,t){const e=t.length;if(e<=3)return!0;const n=t.map(c=>i[c].x),s=t.map(c=>i[c].y),r=t.map(c=>i[c].z),a=[],o=[],l=[];for(const[c,h]of[[1,1],[1,-1],[-1,1],[-1,-1]]){a.length=o.length=l.length=0;for(let d=0;d<e;d++)for(let u=0;u<e;u++)d!==u&&(a.push(n[d]-n[u]-2*ms),o.push(s[d]-s[u]-2*ms*c),l.push(r[d]-r[u]-2*ms*h));const f=a.length;for(let d=0;d<f;d++)for(let u=d+1;u<f;u++){let m=o[d]*l[u]-l[d]*o[u],x=l[d]*a[u]-a[d]*l[u],p=a[d]*o[u]-o[d]*a[u];const g=Math.hypot(m,x,p);if(g!==0){m/=g,x/=g,p/=g;for(const _ of[1,-1]){const S=_*2*ms*(m+c*x+h*p)+1e-12;if(S<0)continue;let M=1/0,b=-1/0,E=!0;for(let v=0;v<e;v++){const y=m*n[v]+x*s[v]+p*r[v];if(y<M&&(M=y),y>b&&(b=y),b-M>S){E=!1;break}}if(E)return!0}}}}return!1}function U1(i,t){let e=0,n=0,s=0;for(let l=0;l<t.length;l++){const c=i[t[l]],h=i[t[(l+1)%t.length]];e+=(c.y-h.y)*(c.z+h.z),n+=(c.z-h.z)*(c.x+h.x),s+=(c.x-h.x)*(c.y+h.y)}const r=Math.hypot(e,n,s);if(r===0)return!0;const a=Rt(e/r,n/r,s/r),o=t.length;for(let l=0;l<o;l++){const c=i[t[(l+o-1)%o]],h=i[t[l]],f=i[t[(l+1)%o]],d=_e(We(Se(h,c),Se(f,h)),a),u=Qe(Se(f,c));if(u>0&&-d/u>2*Math.sqrt(3)*ms)return!0}return!1}function F1(i,t){const e=new Map,n=new Map;i.forEach((f,d)=>e.set(f,i[(d+1)%i.length])),t.forEach((f,d)=>n.set(f,t[(d+1)%t.length]));const s=f=>n.get(e.get(f))===f,r=f=>e.get(n.get(f))===f,a=i.find(f=>!s(f)&&s([...e].find(([,d])=>d===f)[0]));if(a===void 0)return null;const o=[];let l=a,c=!0;for(let f=0;f<=i.length+t.length&&(o.push(l),c&&s(l)?c=!1:!c&&r(l)&&(c=!0),l=(c?e:n).get(l),l!==a);f++);if(l!==a)return null;const h=i.filter(f=>!s(f)).length+t.filter(f=>!r(f)).length;return o.length===h&&new Set(o).size===o.length?o:null}function O1(i,t,e){let n=0,s=0,r=0,a=0,o=0,l=0;for(let d=0;d<t.length;d++){const u=i[t[d]],m=i[t[(d+1)%t.length]];n+=(u.y-m.y)*(u.z+m.z),s+=(u.z-m.z)*(u.x+m.x),r+=(u.x-m.x)*(u.y+m.y)}for(const d of e)a+=i[d].x,o+=i[d].y,l+=i[d].z;const c=Math.hypot(n,s,r),h=e.length;if(c===0)return 1/0;let f=0;for(const d of e)f=Math.max(f,Math.abs((n*(i[d].x-a/h)+s*(i[d].y-o/h)+r*(i[d].z-l/h))/c));return f}function z1(i,t,e,n=Rt()){const s=yr([[-i,-t],[i,-t],[i,t],[-i,t]],"z",-e,e);return Nc(s.verts.map(r=>we(r,n)),s.faces)}function B1(i,t,e){const n=i.verts.length,s=new Array(n);let r=0,a=0,o=0;const l=Rt(1/0,1/0,1/0),c=Rt(-1/0,-1/0,-1/0);for(let u=0;u<n;u++){const m=pu(t,i.verts[u],e);s[u]=m,r=r+m.x,a=a+m.y,o=o+m.z,l.x=Math.min(l.x,m.x),l.y=Math.min(l.y,m.y),l.z=Math.min(l.z,m.z),c.x=Math.max(c.x,m.x),c.y=Math.max(c.y,m.y),c.z=Math.max(c.z,m.z)}const h=1/n,f=Rt(r*h,a*h,o*h),d=new Array(i.normals.length);for(let u=0;u<d.length;u++)d[u]=pu(t,i.normals[u],null);return{hull:i,verts:s,normals:d,center:f,lo:l,hi:c}}function pu(i,t,e){const n=i.x,s=i.y,r=i.z,a=i.w,o=(s*t.z-r*t.y)*2,l=(r*t.x-n*t.z)*2,c=(n*t.y-s*t.x)*2,h=t.x+o*a+(s*c-r*l),f=t.y+l*a+(r*o-n*c),d=t.z+c*a+(n*l-s*o);return e?Rt(e.x+h,e.y+f,e.z+d):Rt(h,f,d)}const sd="floor",k1=100,js=16,us={dPhi:.02,cut:!0,H:35e6,rate:2.4,minSpin:k1},fa=Object.freeze({key:"floor",o:Rt(),m:Rt(0,0,1),material:sd,H:0,keep:[]}),gs=Rt(1,0,0),lr=Rt(0,1,0),rd=1e-5,H1=1e-9,G1=1e-9,V1=1,Xo=Rt(0,0,1);class W1{spec;body;hulls;spheres;sweeps;teeth=new Map;reach=new Map;toothHulls=new Map;vertFaces=new Map;aheadSlack=new Map;grooves=new Map;grooveKeys=new Map;friction=new g1;teethRotors=[];teethLists=[];toothHullK=[];toothHullOwn=[];toothHull;hullBox;toothBound=[];floorLaws=[];floorLawTable=null;grooveSlots=[];floorSlots={W:fa,g:[]};treadShare=0;wheelPts=[];wheelE1=[];wheelE2=[];wheelAxis=Rt();cands=[];rows=[];nRows=0;woodPlanes=[];woodHits=[];swept;commands;last={V:0,I:[],wheelN:[],skidN:[],hullN:[]};constructor(t){this.spec=t,this.body=new h1(t.body),this.commands=t.drives.map(()=>0);for(const n of t.wheels){const s=this.body.rotors[n.rotor];if(n.axis&&Qe(We(n.axis,s.axis))>1e-9)throw new Error("a wheel's axle must be parallel to its rotor's axis")}this.hulls=[...t.hulls??[]],t.wheels.forEach((n,s)=>{n.material!==void 0&&this.hulls.push({hull:J1(n.center,this.body.rotors[n.rotor].axis,n.radius,n.width),rotor:n.rotor,axle:n.center,round:!0,wheel:s,material:n.material})}),this.spheres=this.hulls.map(n=>Z1(n,n.rotor!==void 0&&n.rotor>=0?n.axle??this.body.rotors[n.rotor].center:null)),this.sweeps=this.hulls.map(n=>{if(!n.weapon||n.rotor===void 0||n.rotor<0||n.round)return null;const s=this.body.rotors[n.rotor],r=n.axle??s.center,a=s.axis,o=Math.abs(a.x)<.9?Rt(1,0,0):Rt(0,1,0),l=ti(Se(o,ve(a,_e(o,a)))),c=We(a,l),h=[];for(const f of n.hull.verts){const d=Se(f,r),u=_e(d,a),m=Qe(Se(d,ve(a,u))),x=we(r,ve(a,u));for(let p=0;p<js;p++){const g=2*Math.PI*(p+.5)/js;h.push(we(x,we(ve(l,m*Math.cos(g)),ve(c,m*Math.sin(g)))))}}return h}),this.hulls.forEach((n,s)=>{if(!n.weapon||n.rotor===void 0||n.rotor<0||n.round)return;const r=this.body.rotors[n.rotor],a=n.axle??r.center,o=r.axis,l=this.teeth.get(n.rotor)??[],c=[];n.hull.verts.forEach((h,f)=>{const d=we(a,ve(o,_e(Se(h,a),o))),u=Se(h,d);c.push({k:s,vi:f,mid:d,e:u,f:We(o,u),axle:n.axle}),this.reach.set(n.rotor,Math.max(this.reach.get(n.rotor)??0,Qe(Se(h,r.center))))}),this.vertFaces.set(s,n.hull.verts.map((h,f)=>n.hull.faces.flatMap((d,u)=>d.includes(f)?[u]:[]))),this.aheadSlack.set(s,$1(n.hull,this.vertFaces.get(s))),l.push(...c),this.teeth.set(n.rotor,l),this.toothHulls.set(s,c)});for(const[n,s]of this.teeth)this.teethRotors.push(n),this.teethLists.push(s);for(const[n,s]of this.toothHulls)this.toothHullK.push(n),this.toothHullOwn.push(s);for(let n=0;n<this.teethRotors.length;n++){const s=this.body.rotors[this.teethRotors[n]],r=this.teethLists[n];if(r.some(h=>h.axle!==void 0))continue;let a=0,o=0;for(const h of r)a=Math.max(a,Math.abs(_e(s.axis,Se(h.mid,s.center)))),o=Math.max(o,Qe(h.e));const l=s.center,c=s.axis;this.toothBound[this.teethRotors[n]]=Float64Array.of(l.x,l.y,l.z,c.x,c.y,c.z,a,o)}const e=t.hulls??[];this.toothHull=e.map(n=>!!n.weapon&&n.rotor!==void 0&&n.rotor>=0&&this.teeth.has(n.rotor)),this.hullBox=new Float64Array(6*e.length),e.forEach((n,s)=>{let r=1/0,a=1/0,o=1/0,l=-1/0,c=-1/0,h=-1/0;for(const f of n.hull.verts)r=Math.min(r,f.x),a=Math.min(a,f.y),o=Math.min(o,f.z),l=Math.max(l,f.x),c=Math.max(c,f.y),h=Math.max(h,f.z);this.hullBox.set([(r+l)/2,(a+c)/2,(o+h)/2,(l-r)/2,(c-a)/2,(h-o)/2],6*s)}),this.swept=this.hulls.map((n,s)=>{if(!this.sweeps[s])return null;const a=this.body.rotors[n.rotor].axis,o=Math.abs(a.x)>1-1e-9?"x":Math.abs(a.y)>1-1e-9?"y":Math.abs(a.z)>1-1e-9?"z":null;if(!o)return null;const l=n.axle??this.body.rotors[n.rotor].center,c=g=>o==="x"?g.x:o==="y"?g.y:g.z,h=g=>o==="x"?[g.y,g.z]:o==="y"?[g.x,g.z]:[g.x,g.y];let f=0,d=1/0,u=-1/0;for(const g of n.hull.verts){const[_,S]=h(Se(g,l));f=Math.max(f,Math.hypot(_,S)),d=Math.min(d,c(g)),u=Math.max(u,c(g))}const[m,x]=h(l),p=Array.from({length:js},(g,_)=>{const S=2*Math.PI*_/js,M=f/Math.cos(Math.PI/js);return[m+M*Math.cos(S),x+M*Math.sin(S)]});return yr(p,o,d,u)})}sphereCenter(t){return this.body.toWorld(this.spheres[t].c)}treadPoints(t){const e=[],n=this.treadInto(t,this.body.rotorAxisWorld(t.rotor),e),s=[];for(let r=0;r<n;r++)s.push({p:e[r],share:this.treadShare});return s}treadInto(t,e,n){const s=this.body,r=s.q,a=r.w,o=r.x,l=r.y,c=r.z,h=s.x,f=t.center,d=(l*f.z-c*f.y)*2,u=(c*f.x-o*f.z)*2,m=(o*f.y-l*f.x)*2,x=h.x+(f.x+d*a+(l*m-c*u)),p=h.y+(f.y+u*a+(c*d-o*m)),g=h.z+(f.z+m*a+(o*u-l*d)),_=e.x,S=e.y,M=e.z,b=0*_+0*S+1*M,E=0-_*b,v=0-S*b,y=1-M*b,P=Math.sqrt(E*E+v*v+y*y);let T,D,L;if(P>1e-9){const at=1/P;T=E*at*-1,D=v*at*-1,L=y*at*-1}else{const at=ti(We(e,Rt(1,0,0)));T=at.x,D=at.y,L=at.z}const F=t.radius,C=t.width/2,O=-(g+M*-C+L*F),k=-(g+M*C+L*F);if(O<=0&&k<=0)return 0;let B=-C,Z=C;O<=0&&(B=-C+2*C*-O/(k-O)),k<=0&&(Z=C-2*C*-k/(O-k));const z=t.treadPoints??2,q=(B+Z)/2,Q=(Z-B)/2;this.treadShare=(Z-B)/t.width/z;for(let at=0;at<z;at++){const ft=z===2?at===0?-1/Math.sqrt(3):1/Math.sqrt(3):2*(at+.5)/z-1,$=q+ft*Q,rt=n[at]??=Rt();rt.x=x+_*$+T*F,rt.y=p+S*$+D*F,rt.z=g+M*$+L*F}return z}faceLoads(t,e,n,s,r,a,o,l,c,h){const f=this.body,d=f.rotors[t],u=io(f.q,nc(d.axis,e)),m=l.friction.muInf,x=us.rate*(h.H||us.H),p=[{n:h.m,c:_e(h.m,h.o)-r},...h.keep],g=[],_=[];for(let Z=0;Z<this.toothHullK.length;Z++){const z=this.toothHullK[Z];if(this.hulls[z].rotor!==t)continue;const q=this.toothHullOwn[Z],Q=new Array(q.length);for(let at=0;at<q.length;at++){const ft=q[at];Q[at]=f.toWorld(Rt(ft.mid.x+(ft.e.x*n+ft.f.x*s),ft.mid.y+(ft.e.y*n+ft.f.y*s),ft.mid.z+(ft.e.z*n+ft.f.z*s)))}_.push({k:z,W:Q,planes:null,slack:this.aheadSlack.get(z)})}const S=[],M=[],b=_n(f.q,d.axis),E=Math.sign(d.spin),v=Math.min(1,Math.PI/(this.spec.weapon?.teeth??1)),y=[],P=[],T=(Z,z,q)=>{const Q=Se(Z,z),at=Qe(Q);let ft=M[q];if(!ft){ft=[];for(let V=0;V<_.length;V++){const K=_[V].W;let ht=0;for(let j=0;j<K.length;j++)ht=Math.max(ht,Qe(Se(K[j],z)));ft.push(ht)}M[q]=ft}P.length=0;for(let V=0;V<_.length;V++)ft[V]+_[V].slack>=at&&P.push(_[V]);if(!P.length)return!1;const $=Q.x,rt=Q.y,lt=Q.z;let G=0;for(let V=.02;V<=v;V+=.02,G++){const K=y[G]??=nc(b,E*V),ht=K.w,j=K.x,ot=K.y,Mt=K.z,Tt=(ot*lt-Mt*rt)*2,Ot=(Mt*$-j*lt)*2,Dt=(j*rt-ot*$)*2,Vt=z.x+($+Tt*ht+(ot*Dt-Mt*Ot)),Ct=z.y+(rt+Ot*ht+(Mt*Tt-j*Dt)),oe=z.z+(lt+Dt*ht+(j*Ot-ot*Tt));for(let Wt=0;Wt<P.length;Wt++){const jt=this.planesOf(P[Wt],u);let ce=!0;for(let re=0;re<jt.length;re+=4)if(!(jt[re]*Vt+jt[re+1]*Ct+jt[re+2]*oe<=jt[re+3])){ce=!1;break}if(ce)return!0}}return!1},D=p[0],L=h.m;for(let Z=0;Z<_.length;Z++){const z=_[Z].k,q=_[Z].W,Q=this.hulls[z];let at=1/0;for(let rt=0;rt<q.length;rt++)at=Math.min(at,_e(L,q[rt]));if(at>=D.c)continue;const ft=new Array(q.length);for(let rt=0;rt<q.length;rt++)ft[rt]=_e(D.n,q[rt])-D.c>0;const $=Q.hull.faces;for(let rt=0;rt<$.length;rt++){const lt=$[rt];let G=!1;for(let Nt=0;Nt<lt.length;Nt++)if(!ft[lt[Nt]]){G=!0;break}if(!G)continue;let V=new Array(lt.length);for(let Nt=0;Nt<lt.length;Nt++)V[Nt]=q[lt[Nt]];for(let Nt=0;Nt<p.length&&!(V.length<3);Nt++)V=Q1(V,p[Nt].n,p[Nt].c);if(V.length<3)continue;const K=tM(V),ht=K.area,j=K.c;if(ht<1e-10)continue;const ot=_n(u,Q.hull.normals[rt]);let Mt=f.pointVelocityInto(j,t,Q.axle);const Tt=Mt[0],Ot=Mt[1],Dt=Mt[2];Mt=f.pointVelocityInto(j);const Vt=Mt[0],Ct=Mt[1],oe=Mt[2];let Wt=ot.x*Tt+ot.y*Ot+ot.z*Dt;if(Wt<=0)continue;if(ot.x*(Tt-Vt)+ot.y*(Ot-Ct)+ot.z*(Dt-oe)>0){let Nt=S[z];if(Nt||(Nt=f.toWorld(Q.axle??d.center),S[z]=Nt),T(j,Nt,z)&&(Wt=ot.x*Vt+ot.y*Ct+ot.z*oe,Wt<=0))continue}const jt=Math.min(x*ht,Wt/(f.selfMobility(ot,j,t,Q.axle)*o.dt));this.faceItem(g,t,z,ve(ot,-1),jt,j,Q.axle);const ce=Tt-ot.x*Wt,re=Ot-ot.y*Wt,N=Dt-ot.z*Wt,Qt=Math.sqrt(ce*ce+re*re+N*N);if(m>0&&jt>0&&Qt>1e-9){const Nt=-1/Qt,te=Rt(ce*Nt,re*Nt,N*Nt);this.faceItem(g,t,z,te,Math.min(m*jt,Qt/(f.selfMobility(te,j,t,Q.axle)*o.dt)),j,Q.axle)}}}if(!g.length)return;let F=0,C=0;const O=f.mass;for(let Z=0;Z<g.length;Z++){F+=g[Z].mag*g[Z].vd;for(let z=0;z<g.length;z++)C+=g[Z].mag*g[z].mag*q1(g[Z].row,g[z].row,g[z].minv,O)}const k=C>0?Math.min(1,Math.max(0,-2*F/(C*o.dt))):1,B=h.m;for(let Z=0;Z<g.length;Z++){const z=g[Z],q=k*z.mag/a,Q=z.dir,at=Q.x*q,ft=Q.y*q,$=Q.z*q;f.forceAtXYZ(at,ft,$,z.at,t,z.axle),c[z.k]+=Math.max(0,at*B.x+ft*B.y+$*B.z)}}faceItem(t,e,n,s,r,a,o){if(!(r>0))return;const l=this.body,c=l.jacobian(s,a,e,o),h=l.pointVelocityInto(a,e,o);t.push({k:n,dir:s,mag:r,at:a,axle:o,row:c,minv:l.applyMassInv(c),vd:s.x*h[0]+s.y*h[1]+s.z*h[2]})}planesOf(t,e){if(t.planes)return t.planes;const n=this.hulls[t.k].hull,s=t.W,r=new Float64Array(4*n.faces.length);for(let a=0;a<n.faces.length;a++){const o=_n(e,n.normals[a]);r[4*a]=o.x,r[4*a+1]=o.y,r[4*a+2]=o.z,r[4*a+3]=_e(o,s[n.faces[a][0]])+rd}return t.planes=r}grooveOf(t,e,n){const s=this.slotRow(t,e);let r=s.g[n];return r===void 0&&(r=this.grooves.get(this.grooveKey(t,n))??null,s.g[n]=r),r??void 0}slotRow(t,e){if(e<0)return this.floorSlots.W!==t&&(this.floorSlots={W:t,g:[]}),this.floorSlots;let n=this.grooveSlots[e];return(!n||n.W!==t)&&(n={W:t,g:[]},this.grooveSlots[e]=n),n}grooveKey(t,e){let n=this.grooveKeys.get(t);return n||(n=[],this.grooveKeys.set(t,n)),n[e]??=`${e}|${t.key}`}cornerAt(t,e,n){return this.body.toWorld(Rt(t.mid.x+(t.e.x*e+t.f.x*n),t.mid.y+(t.e.y*e+t.f.y*n),t.mid.z+(t.e.z*e+t.f.z*n)))}toothFloor(t,e,n,s,r,a,o,l,c=fa,h=-1){const f=this.body,d=f.rotors[t],u=c.m,m=c===fa,x=this.grooveOf(c,h,t);if(!m&&!x?.pass){const lt=c.o,G=o;if(u.x*(G.x-lt.x)+u.y*(G.y-lt.y)+u.z*(G.z-lt.z)>l)return;const V=c.keep;for(let K=0;K<V.length;K++){const ht=V[K].n;if(ht.x*G.x+ht.y*G.y+ht.z*G.z-V[K].c>l*Math.sqrt(ht.x*ht.x+ht.y*ht.y+ht.z*ht.z))return}}const p=f.q,g=p.w,_=-p.x,S=-p.y,M=-p.z,b=(S*u.z-M*u.y)*2,E=(M*u.x-_*u.z)*2,v=(_*u.y-S*u.x)*2,y=u.x+b*g+(S*v-M*E),P=u.y+E*g+(M*b-_*v),T=u.z+v*g+(_*E-S*b),D=f.x,L=c.o,F=u.x*(D.x-L.x)+u.y*(D.y-L.y)+u.z*(D.z-L.z),C=[],O=this.toothBound[t];let k=!1;if(O){const lt=y*O[3]+P*O[4]+T*O[5],G=Math.sqrt(Math.max(0,y*y+P*P+T*T-lt*lt));k=F+(y*O[0]+P*O[1]+T*O[2])-(Math.abs(lt)*O[6]+O[7]*G)>G1}if(!k)for(let lt=0;lt<e.length;lt++){const G=e[lt],V=G.mid,K=G.e,ht=G.f,j=F+(y*V.x+P*V.y+T*V.z),ot=y*K.x+P*K.y+T*K.z,Mt=y*ht.x+P*ht.y+T*ht.z;j>1.000001*(Math.abs(ot)+Math.abs(Mt))||j-Math.hypot(ot,Mt)<0&&C.push({t:G,z0:j,A:ot,B:Mt})}if(!C.length&&!x)return;let B=x;B||(B={last:null,pass:null},this.grooves.set(this.grooveKey(c,t),B),this.grooveSlots=[],this.floorSlots={W:fa,g:[]});const Z=d.spin*n.dt,z=m?r:r.map(()=>0),q=m?null:j1(u),Q=q?q[0]:gs,at=q?q[1]:lr,ft=Math.max(1,Math.ceil(Math.abs(Z)/us.dPhi)),$=this.spec.weapon?.thickness??0;let rt=!1;for(let lt=0;lt<ft&&C.length;lt++){const G=d.angle+Z*(lt+.5)/ft,V=Math.cos(G),K=Math.sin(G);let ht=0,j=null;for(let N=0;N<C.length;N++){const Qt=C[N],Nt=Qt.z0+Qt.A*V+Qt.B*K;Nt<ht&&(m||Y1(c.keep,this.cornerAt(Qt.t,V,K)))&&(ht=Nt,j=Qt)}if(!j)continue;rt=!0;const ot=j.t,Mt=-ht,Tt=s.get(this.hulls[ot.k].material,c.material),Ot=this.cornerAt(ot,V,K);let Dt=Mt,Vt=0;const Ct=B.last;if(Ct&&us.cut){const N=Se(Ot,Ct.c),Qt=Math.atan2(_e(N,Ct.w),_e(N,Ct.u)),Nt=we(Ct.c,we(ve(Ct.u,Ct.r*Math.cos(Qt)),ve(Ct.w,Ct.r*Math.sin(Qt))));Vt=Math.max(0,1-Qe(Se(Ot,Nt))/$),Dt=Mt-Vt*Math.min(Mt,Math.max(0,-_e(u,Se(Nt,c.o))))}const oe=1/(f.selfMobility(u,Ot)*n.dt),Wt=Zs(Tt.normal,Dt,0),jt=f.pointVelocityInto(Ot),ce=Zs(Tt.normal,Dt,-(u.x*jt[0]+u.y*jt[1]+u.z*jt[2]),oe)-Wt;if(ce!==0){const N=ce/ft;f.forceAtXYZ(u.x*N,u.y*N,u.z*N,Ot)}if(!B.pass||Mt>B.pass.d){const N=Qe(ot.e);B.pass={g:{c:f.toWorld(ot.mid),u:ve(_n(f.q,ot.e),1/N),w:ve(_n(f.q,ot.f),1/N),r:N},d:Mt,turn:B.pass?.turn??0}}if(Dt>0&&this.faceLoads(t,G,V,K,Mt-Dt,ft,n,Tt,z,c),Wt>0){const N=Wt/ft;f.forceAtXYZ(u.x*N,u.y*N,u.z*N,Ot)}const re=(Wt+ce)/ft;if(z[ot.k]+=re,re>0&&a.push({p:Ot,rotor:t,axle:ot.axle,N:re,law:Tt.friction,e1:Q,e2:at,key:X1(m?0:1+h,t,lt,ot.k)}),!m){let N=0;for(let Qt=0;Qt<z.length;Qt++)N=N+z[Qt];N>0&&this.woodHits.push({key:c.key,p:Ot,n:ve(u,-1),N}),z.fill(0)}}if(B.pass){B.pass.turn+=Math.abs(Z);const lt=this.spec.weapon?.teeth??1;(!rt||B.pass.turn>=2*Math.PI/lt)&&(B.last=B.pass.g,B.pass=null)}}prepare(t,e,n){const s=this.body,r=[];this.friction.reset(),this.nRows=0;const a=this.cands;let o=0;const l=this.spec.wheels,c=[];for(let _=0;_<l.length;_++)c.push(0);for(let _=0;_<l.length;_++){const S=l[_],M=this.wheelFrame(_,S),b=this.wheelE1[_],E=this.wheelE2[_],v=this.wheelPts[_],y=this.treadInto(S,M,v),P=this.treadShare;for(let T=0;T<y;T++){const D=v[T];D.z>=0||(Yo(a[o]??=qo(),D,S.normal,S.normal.k*P,S.rotor,S.center,!1,0,_,T,S.friction,b,E),o++)}}const h=this.spec.rotorDrag;if(h)for(let _=0;_<h.length;_++){const S=h[_],M=s.rotors[S.rotor],b=M.spin,E=_e(M.axis,s.w)+M.spin;s.driveRotor(S.rotor,-(S.c0*Math.max(-1,Math.min(1,b/V1))+S.c1*b)),s.applyRotorExternalTorque(S.rotor,-S.ka*E*Math.abs(E))}const f=this.spec.skids,d=[];for(let _=0;_<f.length;_++)d.push(0);for(let _=0;_<f.length;_++){const S=f[_],M=s.toWorld(S.point);M.z>=0||(Yo(a[o]??=qo(),M,S.normal,S.normal.k,-1,void 0,!1,1,_,0,S.friction,gs,lr),o++)}const u=this.spec.hulls??[],m=[];for(let _=0;_<u.length;_++)m.push(0);if(this.teeth.size&&!e)throw new Error("a robot with hulls needs a material table");this.woodHits=[];for(let _=0;_<this.teethRotors.length;_++){const S=this.teethRotors[_],M=this.teethLists[_];if(Math.abs(s.rotors[S].spin)<=us.minSpin)continue;const b=s.toWorld(s.rotors[S].center),E=this.reach.get(S);this.toothFloor(S,M,t,e,m,r,b,E);const v=this.woodPlanes;for(let y=0;y<v.length;y++)this.toothFloor(S,M,t,e,m,r,b,E,v[y],y)}for(let _=0;_<r.length;_++){const S=r[_];this.floorRow(S.p,S.rotor,S.axle,S.N,S.law,S.e1,S.e2,S.key,t)}if(u.length){if(!e)throw new Error("a robot with hulls needs a material table");const _=s.q,S=_.w,M=_.x,b=_.y,E=_.z,v=$o(_,gs),y=$o(_,lr),P=$o(_,Xo),T=Math.abs(v),D=Math.abs(y),L=Math.abs(P),F=this.hullBox;this.floorLawTable!==e&&(this.floorLaws=[],this.floorLawTable=e);const C=this.floorLaws;for(let O=0;O<u.length;O++){const k=u[O],B=this.spheres[O].c;if(s.x.z+(v*B.x+y*B.y+P*B.z)>this.spheres[O].r)continue;const Z=C[O]??(C[O]=e.get(k.material,sd));if(this.toothHull[O]&&Math.abs(s.rotors[k.rotor].spin)>us.minSpin)continue;if(k.rotor===void 0||k.rotor<0||k.round){const q=6*O;if(s.x.z+(v*F[q]+y*F[q+1]+P*F[q+2]-(T*F[q+3]+D*F[q+4]+L*F[q+5]))>H1)continue;let Q=!1;const at=k.hull.verts;for(let ft=0;ft<at.length;ft++){const $=at[ft],rt=(b*$.z-E*$.y)*2,lt=(E*$.x-M*$.z)*2,G=(M*$.y-b*$.x)*2;if(s.x.z+($.z+G*S+(M*lt-b*rt))<0){Q=!0;break}}if(!Q)continue}const z=(n?n(O):K1(s,k,O)).verts;for(let q=0;q<z.length;q++){const Q=z[q];Q.z>=0||(Yo(a[o]??=qo(),Q,Z.normal,Z.normal.k,k.rotor??-1,k.axle,!0,2,O,q,Z.friction,gs,lr),o++)}}}for(let _=0;_<o;_++){const S=a[_];if(S.corner&&S.rotor>=0){const E=1/(s.selfMobility(Xo,S.p)*t.dt*o),v=Zs(S.law,-S.p.z,0,1/0,S.k),y=Zs(S.law,-S.p.z,-s.pointVelocityInto(S.p)[2],E,S.k)-v;v>0&&s.forceAtXYZ(0,0,v,S.p,S.rotor,S.axle),y!==0&&s.forceAtXYZ(0,0,y,S.p),v+y>0&&this.floorContact(S,v+y,c,d,m,t);continue}const M=1/(s.selfMobility(Xo,S.p,S.rotor,S.axle)*t.dt*o),b=Zs(S.law,-S.p.z,-s.pointVelocityInto(S.p,S.rotor,S.axle)[2],M,S.k);b<=0||(s.forceAtXYZ(0,0,b,S.p,S.rotor,S.axle),this.floorContact(S,b,c,d,m,t))}for(let _=0;_<l.length;_++){const S=l[_],M=c[_];if(M>0&&S.crr>0){const b=s.rotors[S.rotor],E=_e(b.axis,s.w)+b.spin,v=Math.max(-1,Math.min(1,E*S.radius/t.vEps));s.applyRotorExternalTorque(S.rotor,-S.crr*M*S.radius*v)}}const x=R1(s,this.spec.drives,this.commands,this.spec.battery);this.last={V:x,I:[],wheelN:c,skidN:d,hullN:m};const p=w1(s,this.spec.drives,this.commands,x,t.dt),g=this.rows;for(let _=0;_<this.nRows;_++)p.push(g[_]);return p}wheelFrame(t,e){const n=this.body.q,s=n.w,r=n.x,a=n.y,o=n.z,l=this.body.rotors[e.rotor].axis,c=this.wheelAxis,h=(a*l.z-o*l.y)*2,f=(o*l.x-r*l.z)*2,d=(r*l.y-a*l.x)*2;c.x=l.x+h*s+(a*d-o*f),c.y=l.y+f*s+(o*h-r*d),c.z=l.z+d*s+(r*f-a*h);const u=c.y*1-c.z*0,m=c.z*0-c.x*1,x=c.x*0-c.y*0,p=this.wheelE1[t]??=Rt(),g=this.wheelE2[t]??=Rt();if(this.wheelPts[t]??=[],Math.sqrt(u*u+m*m+x*x)>1e-9){const _=1/Math.sqrt(u*u+m*m+x*x);p.x=u*_,p.y=m*_,p.z=x*_}else p.x=1,p.y=0,p.z=0;return g.x=0*p.z-1*p.y,g.y=1*p.x-0*p.z,g.z=0*p.y-0*p.x,c}floorContact(t,e,n,s,r,a){const o=ad(t.kind+1,t.i,t.j);t.kind===0?(this.floorRow(t.p,t.rotor,t.axle,e,t.fric,t.e1,t.e2,o,a),n[t.i]+=e):t.kind===1?(s[t.i]=e,this.floorRow(t.p,-1,void 0,e,t.fric,t.e1,t.e2,o,a)):(r[t.i]+=e,this.floorRow(t.p,t.rotor,t.axle,e,t.fric,t.e1,t.e2,o,a))}floorRow(t,e,n,s,r,a,o,l,c){const h=this.body;this.rows[this.nRows++]=this.friction.take().set(h,e,n,null,-1,void 0,a,o,t,r,s,c.vEps,s*Math.max(r.mu0,r.muInf)*(r.ky??1)).keyed(l===void 0?-1:8*h.id+1,l??0)}finish(t,e){const n=this.body,s=this.last.V;this.last.I=this.spec.drives.map((r,a)=>nd(r.motor,r.esc,this.commands[a],s,n.rotors[r.rotor].gear*n.rotors[r.rotor].spin)),n.step(t.dt,e)}warm=new Ii;step(t,e,n){const s=this.prepare(t,n);p1(_1(s,t.dt,e,this.warm)),this.finish(t,e)}}function ad(i,t,e){if(t>=0&&t<2**20&&e>=0&&e<2**20)return i*2**40+t*2**20+e}function X1(i,t,e,n){if(t>=0&&t<64&&n>=0&&n<4096&&e>=0&&e<256&&i>=0&&i<16384)return ad(4,64*i+t,4096*e+n)}function qo(){return{p:gs,law:{k:0,p:1,tauV:0},k:0,rotor:-1,axle:void 0,corner:!1,kind:0,i:0,j:0,fric:{mu0:0,muInf:0,vc:1},e1:gs,e2:lr}}function Yo(i,t,e,n,s,r,a,o,l,c,h,f,d){i.p=t,i.law=e,i.k=n,i.rotor=s,i.axle=r,i.corner=a,i.kind=o,i.i=l,i.j=c,i.fric=h,i.e1=f,i.e2=d}function q1(i,t,e,n){const s=(i[0]*t[0]+i[1]*t[1]+i[2]*t[2])/n;let r=0;for(let a=3;a<i.length;a++)r+=i[a]*e[a];return s+r}function Y1(i,t){for(let e=0;e<i.length;e++)if(!(_e(i[e].n,t)<=i[e].c))return!1;return!0}function $o(i,t){const e=(i.y*t.z-i.z*t.y)*2,n=(i.z*t.x-i.x*t.z)*2,s=(i.x*t.y-i.y*t.x)*2;return t.z+s*i.w+(i.x*n-i.y*e)}function $1(i,t){let e=0;for(const n of t)for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let a=r+1;a<n.length;a++){const[o,l,c]=[i.normals[n[s]],i.normals[n[r]],i.normals[n[a]]],h=Os(o.x,o.y,o.z,l.x,l.y,l.z,c.x,c.y,c.z);Math.abs(Kf(h))<1e-6||(e=Math.max(e,Qe(ec(Zf(h),Rt(1,1,1)))))}return Math.max(.001,2*rd*e)}function K1(i,t,e=0){if(t.rotor===void 0||t.rotor<0||t.round)return B1(t.hull,i.q,i.x);const n=i.rotors[t.rotor],s=nc(n.axis,n.angle),r=t.axle??n.center,a=t.hull.verts,o=a.length,l=new Array(o),c=r.x,h=r.y,f=r.z,d=s.w,u=s.x,m=s.y,x=s.z,p=i.q,g=i.x,_=p.w,S=p.x,M=p.y,b=p.z;let E=0,v=0,y=0;const P=Rt(1/0,1/0,1/0),T=Rt(-1/0,-1/0,-1/0);for(let k=0;k<o;k++){const B=a[k],Z=B.x-c,z=B.y-h,q=B.z-f;let Q=(m*q-x*z)*2,at=(x*Z-u*q)*2,ft=(u*z-m*Z)*2;const $=c+(Z+Q*d+(m*ft-x*at)),rt=h+(z+at*d+(x*Q-u*ft)),lt=f+(q+ft*d+(u*at-m*Q));Q=(M*lt-b*rt)*2,at=(b*$-S*lt)*2,ft=(S*rt-M*$)*2;const G=Rt(g.x+($+Q*_+(M*ft-b*at)),g.y+(rt+at*_+(b*Q-S*ft)),g.z+(lt+ft*_+(S*at-M*Q)));l[k]=G,E=E+G.x,v=v+G.y,y=y+G.z,P.x=Math.min(P.x,G.x),P.y=Math.min(P.y,G.y),P.z=Math.min(P.z,G.z),T.x=Math.max(T.x,G.x),T.y=Math.max(T.y,G.y),T.z=Math.max(T.z,G.z)}const D=1/o,L=Rt(E*D,v*D,y*D),F=io(p,s),C=t.hull.normals,O=new Array(C.length);for(let k=0;k<C.length;k++)O[k]=_n(F,C[k]);return{hull:t.hull,verts:l,normals:O,center:L,lo:P,hi:T}}function Z1(i,t){let e=t;if(!e){const s=Rt(1/0,1/0,1/0),r=Rt(-1/0,-1/0,-1/0);for(const a of i.hull.verts)s.x=Math.min(s.x,a.x),s.y=Math.min(s.y,a.y),s.z=Math.min(s.z,a.z),r.x=Math.max(r.x,a.x),r.y=Math.max(r.y,a.y),r.z=Math.max(r.z,a.z);e=ve(we(s,r),.5)}let n=0;for(const s of i.hull.verts)n=Math.max(n,Qe(Se(s,e)));return{c:e,r:n*(1+1e-9)+1e-12}}const mu=16;function J1(i,t,e,n){const s=ti(t),r=ti(We(s,Math.abs(s.z)<.9?Rt(0,0,1):Rt(1,0,0))),a=We(s,r),o=[];for(let h=0;h<mu;h++){const f=2*Math.PI*h/mu;o.push([e*Math.cos(f),e*Math.sin(f)])}const l=yr(o,"z",-n/2,n/2),c=l.verts.map(h=>we(i,we(we(ve(r,h.x),ve(a,h.y)),ve(s,h.z))));return Nc(c,l.faces)}function Q1(i,t,e){const n=[];for(let s=0;s<i.length;s++){const r=i[s],a=i[(s+1)%i.length],o=_e(t,r)-e,l=_e(t,a)-e;o<=0&&n.push(r),o<=0!=l<=0&&n.push(we(r,ve(Se(a,r),o/(o-l))))}return n}function j1(i){const t=ti(We(i,Math.abs(i.z)<.9?Rt(0,0,1):Rt(1,0,0)));return[t,We(i,t)]}function tM(i){let t=0,e=Rt();for(let n=1;n+1<i.length;n++){const s=.5*Qe(We(Se(i[n],i[0]),Se(i[n+1],i[0])));t+=s,e=we(e,ve(we(i[0],we(i[n],i[n+1])),s/3))}return{area:t,c:t>0?ve(e,1/t):i[0]}}const so=Object.freeze({size:2.4384,wallThickness:.00635,wallHeight:1.2,skirtHeight:.038,skirtThickness:.0127,skirtMaterial:"ipe"}),Ht=i=>typeof i=="number"?i:i.v,bs=i=>Rt(Ht(i[0]),Ht(i[1]),Ht(i[2]));function gu(i,t){let e;if("box"in i.shape){const n=i.shape.box;e=z1(Ht(n.half[0]),Ht(n.half[1]),Ht(n.half[2]),bs(n.center))}else if("disc"in i.shape){const n=i.shape.disc,s=bs(n.center),r=Ht(n.radius),a=Ht(n.thickness)/2,o=[];for(let d=0;d<n.sides;d++){const u=2*Math.PI*(d+.5)/n.sides;o.push([r*Math.cos(u),r*Math.sin(u)])}n.tooth!==void 0&&o.push([Ht(n.tooth),0]);const[l,c,h]=n.axis==="z"?[s.x,s.y,s.z]:n.axis==="y"?[s.x,s.z,s.y]:[s.y,s.z,s.x],f=lM(o).map(([d,u])=>[d+l,u+c]);e=yr(f,n.axis,h-a,h+a)}else if("points"in i.shape)e=D1(i.shape.points.map(bs));else{const n=i.shape.prism;e=yr(n.poly.map(([s,r])=>[Ht(s),Ht(r)]),n.axis,Ht(n.lo),Ht(n.hi))}return{...e,verts:e.verts.map(n=>Se(n,t))}}const eM={3:40,12:1/0},nM={3:4,12:1/0},iM={3:2,12:1/0},sM=.008,rM=.01;function aM(i,t){const e=bs(i.cog),n=M=>Se(bs(M),e),s=i.drive,r=M=>({kv:Ht(M.kv),R:Ht(M.R),I0:Ht(M.I0)}),a=(M,b,E=1/0)=>({mode:M.mode,Imax:M.Imax===null?b:Ht(M.Imax),Ibrake:M.Ibrake===void 0||M.Ibrake===null?E===1/0?void 0:E:Ht(M.Ibrake),dragBrake:M.dragBrake===void 0?0:Ht(M.dragBrake),maxDuty:M.maxDuty===void 0?void 0:Ht(M.maxDuty),rpmLimit:M.rpmLimit===void 0?void 0:Ht(M.rpmLimit)}),o=["left","right"],l=o.map(M=>{const b=s.wheels.filter(E=>E.side===M);if(!b.length)throw new Error(`${i.name}: no ${M} wheel`);return{axis:Rt(0,1,0),J:b.length*Ht(s.wheelJ),motorJ:Ht(s.motor.rotorJ),gear:Ht(s.gear),center:n(b[0].center)}});if(i.weapon){const M=i.weapon,b=Ht(M.motors??1);l.push({axis:ti(bs(M.axis)),J:Ht(M.J),motorJ:b*Ht(M.motor.rotorJ),gear:Ht(M.gear),center:n(M.center)})}const c=s.wheels.map(M=>({rotor:M.side==="left"?0:1,center:n(M.center),radius:Ht(M.radius),width:Ht(M.width),normal:t.tireNormal(M.tire),friction:t.tire(M.tire),crr:Ht(M.crr),material:M.tire})),h=(i.skids??[]).map(M=>({point:n(M.point),...t.skid(M.material)})),f=M=>M.paint?{paint:parseInt(M.paint.slice(1),16)}:{},d=i.hulls.map(M=>({hull:gu(M,e),material:M.material,...f(M)}));if(i.weapon)for(const M of i.weapon.hulls)d.push({hull:gu(M,e),material:M.material,rotor:2,weapon:!0,...f(M)});const u=i.inertia,m=Ht(u.xy??0),x=Ht(u.xz??0),p=Ht(u.yz??0),g=o.map((M,b)=>({motor:r(s.motor),esc:a(s.esc,nM[i.weightClass],iM[i.weightClass]),rotor:b,eta:Ht(s.eta)})),_=[];if(i.weapon){const M=i.weapon,b=Ht(M.motors??1),E=r(M.motor),v=a(M.esc,eM[i.weightClass]);g.push({motor:{kv:E.kv,R:E.R/b,I0:E.I0*b},esc:{...v,Imax:v.Imax*b,dragBrake:v.dragBrake*b},rotor:2,eta:Ht(M.eta)}),_.push({rotor:2,c0:Ht(M.drag.c0),c1:Ht(M.drag.c1),ka:Ht(M.drag.ka)})}const S=i.weapon?{rotor:2,teeth:i.weapon.teeth,tipRadius:Ht(i.weapon.tipRadius),thickness:Ht(i.weapon.thickness),kind:i.weapon.kind,material:i.weapon.material,phase:i.weapon.phase===void 0?0:Ht(i.weapon.phase)}:void 0;return{weightClass:i.weightClass,weapon:S,body:{mass:Ht(i.mass),inertia:Os(Ht(u.xx),m,x,m,Ht(u.yy),p,x,p,Ht(u.zz)),rotors:l},hulls:d,wheels:c,skids:h,drives:g,rotorDrag:_,battery:{cells:Ht(i.battery.cells),vCell:Ht(i.battery.vCell),R:oM(i)}}}function oM(i){const t=i.battery;if(t.R!==null)return Ht(t.R);if(t.capacity===void 0)throw new Error(`${i.name}: battery R is null and its capacity is not given`);return Ht(t.cells)*sM/Ht(t.capacity)+rM}function lM(i){const t=[...i].sort((r,a)=>r[0]-a[0]||r[1]-a[1]),e=(r,a,o)=>(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]),n=[],s=[];for(const r of t){for(;n.length>=2&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}for(const r of[...t].reverse()){for(;s.length>=2&&e(s[s.length-2],s[s.length-1],r)<=0;)s.pop();s.push(r)}return[...n.slice(0,-1),...s.slice(0,-1)]}const cM={"urethane-20A":{law:{mu0:2,muInf:1.67,vc:.3},src:"mu: owner bench (static 2.0, kinetic 1.67); vc assumed"},"urethane-30A":{law:{mu0:1.8,muInf:1.5,vc:.3},src:"assumed: between 20A (owner bench) and 40A"},"urethane-40A":{law:{mu0:1.6,muInf:1.35,vc:.3},src:"assumed: harder urethane grips less than 20A"},"urethane-cleated":{law:{mu0:2,muInf:1.67,vc:.3,ky:1.3},src:"assumed: 20A grip, cleats 1.3x sideways (owner: more sideways; ratio not known)"},foam:{law:{mu0:1.4,muInf:1.1,vc:.3},src:"assumed"}},hM={law:{k:3e4,p:1,tauV:.004,bottom:{at:.003,kRatio:2e5/3e4,tauV:.002}}},uM={steel:{law:{normal:{k:1e5,p:1,tauV:.004},friction:{mu0:.25,muInf:.203,vc:.3}},src:"mu: owner bench steel on painted wood (static 0.25, kinetic 0.203); stiffness and damping assumed"},titanium:{law:{normal:{k:1e5,p:1,tauV:.004},friction:{mu0:.3,muInf:.25,vc:.3}},src:"assumed"},aluminium:{law:{normal:{k:1e5,p:1,tauV:.004},friction:{mu0:.3,muInf:.25,vc:.3}},src:"assumed"},uhmw:{law:{normal:{k:5e4,p:1,tauV:.004},friction:{mu0:.2,muInf:.15,vc:.3}},src:"assumed"},tpu:{law:{normal:{k:3e4,p:1,tauV:.004},friction:{mu0:.8,muInf:.6,vc:.3}},src:"assumed"}},fM={tire(i){const t=cM[i];if(!t)throw new Error(`no tire law for "${i}"`);return t.law},tireNormal(){return hM.law},skid(i){const t=uM[i];if(!t)throw new Error(`no skid law for "${i}"`);return t.law}},Es=["good","max"],lc={good:"Good driver",max:"Max"},pt=(i,t,e,n)=>e===void 0?{v:i,src:t}:{v:i,src:t,lo:e,hi:n},Ci="PLACEHOLDER (assumed): nothing measured",Uc="horizontal driving-style study 2026-12-19 (styles-report.md, corrected by styles-check.md; CV tracks of 3 lb horizontals, 19 robots with 5 or more fights)",tr=`${Uc}: pooled over the 19 robots, because it does not differ between drivers`,Je={delay:pt(.15,"owner 2026-12-19: Good driver has a 150 ms reaction time"),rateHz:pt(50,"assumed: a 20 ms radio frame (PWM, PPM and SBUS run 7 to 22 ms)"),headingGain:pt(4,"assumed: stable with a 150 ms delay (0.6 rad of loop lag at crossover)"),turnCapUp:pt(3.1,"the CV's gyro log: real 3 lb horizontal-axis robots, per-fight p90 turn rate with the weapon at speed (real-driving-numbers-3lb note, 2026-12-17)"),turnCapOff:pt(5.3,"the CV's gyro log: the same with the weapon not heard"),accelCap:pt(2.46,"the CV's free driving: per-fight p90 speed gain over 0.2 s, median over robot-fights (the style study counts acceleration as drivetrain, not style)"),cruise:pt(NaN,"set by the tempo dial: moveSpeed x v90"),strike:pt(NaN,"set by the tempo dial: the run-in speed's p90 x v90"),standoff:pt(.805,`${tr}: standoff p50 (177 fights); the hover band's centre`),commitTime:pt(1.5,Ci),backoffTime:pt(.5,Ci),backoffDist:pt(.5,Ci),recoverTime:pt(.5,Ci),readySpin:pt(.8,`${Uc}: 75 % of re-contacts after a hit wait for the weapon back at 0.8 of its plateau (18 robot-fights, all horizontals)`),holdMargin:pt(.8,"assumed: a driver keeps a fifth of the grip in hand"),tiltOn:pt(6,"assumed: a lifted wheel shows as a few degrees of tilt"),tiltOff:pt(3,"assumed"),gyroSettle:pt(.15,"assumed"),gyroCutAfter:pt(.4,"assumed: about two reaction times"),gyroTurn:pt(3.1,"assumed: the turn cap with the weapon up"),vStill:pt(.1,"assumed"),tStill:pt(.4,"assumed"),exploitWindow:pt(.6,Ci),tStuck:pt(.5,"assumed"),unstickTime:pt(.4,"assumed"),arcHorizontal:pt(80,"assumed: a bar sweeps the whole front; the chassis shields the back"),arcVertical:pt(35,"assumed: a disc or drum hits only what is in front of it"),arcOther:pt(45,"assumed"),evadeRange:pt(.8,Ci),selfPredict:pt(1,"assumed: a driver knows what their own sticks are doing"),predict:pt(0,"owner 2026-12-19: predicting movement is Max mode's"),pressAfterHit:pt(0,Ci),tiltMargin:pt(4,"assumed"),gyroMargin:pt(.8,"owner approved 2026-12-19 (Whopper's rules): the Good driver keeps a fifth in hand"),tempo:pt(NaN,"set by the dial"),v90:pt(NaN,"set by the dial"),moveTime:pt(NaN,"set by the dial"),stillTime:pt(NaN,"set by the dial"),moveSpeed:pt(NaN,"set by the dial"),straightShare:pt(NaN,"set by the dial"),curvature:pt(NaN,"set by the dial"),engageGap:pt(NaN,"set by the dial"),initiate:pt(NaN,"set by the dial"),patience:pt(NaN,"set by the dial"),runinStart:pt(NaN,"set by the dial"),runinSpeed:pt(NaN,"set by the dial"),counterGood:pt(NaN,"set by the dial"),retreatGood:pt(NaN,"set by the dial"),counterBad:pt(NaN,"set by the dial"),retreatBad:pt(NaN,"set by the dial"),counterAway:pt(NaN,"set by the dial"),retreatAway:pt(NaN,"set by the dial"),counterWall:pt(NaN,"set by the dial"),retreatWall:pt(NaN,"set by the dial"),spinupToward:pt(NaN,"set by the dial"),hoverIn:pt(.578,`${tr}: standoff p25 (177 fights)`),approachOffset:pt(24,`${tr}: approach offset p50 (149 fights): it arcs in, it does not drive straight`),chargeAspect:pt(45,`${tr}: angle off the opponent's front when the charge starts, p50 (122 fights); the report's rule: work round to 45 deg, then go`),holdAfterHit:pt(.839,`${tr}: pause at peak separation before the closing run, p50 (146 fights)`,.355,2.127),runinMax:pt(2,"assumed: a run-in lasts 0.46 s (p50) and 0.67 s (p90); after 2 s it was not one")},_u={v90:{patient:[1.11],active:[1.44],throngler:1.47,src:"the fight's p90 floor speed, p50 over fights"},moveTime:{patient:[.885,.73,1.174],active:[.992,.794,1.289],throngler:.928,src:"length of a bout of motion (above 0.5 m/s for 0.4 s and 0.3 m): moving time over bouts, per fight"},stillTime:{patient:[3.232,1.573,11.218],active:[1.278,.609,3.38],throngler:1.496,src:"time not moving per bout: (drive time - moving time) over bouts, per fight"},moveSpeed:{patient:[.539],active:[.624],throngler:.517,src:"mean speed while moving over v90: path per minute / 60 / moving share / v90, per fight (the checker's correction of 0.41)"},straightShare:{patient:[.738],active:[.307],throngler:.492,src:"share of the path driven in straight bouts (chord over path 0.9 or more)"},curvature:{patient:[1.09],active:[1.99],throngler:1.4,src:"path curvature while moving, p50 (1/m)"},engageGap:{patient:[6.02,3.477,20.103],active:[5.438,3.529,12.945],throngler:5.49,src:"gap between engagements, per-fight p50 (the checker: about one every 5.4 s, not the 28 charges a minute)"},initiate:{patient:[.288],active:[.552],throngler:.69,src:"share of exchanges it starts, robot-weighted (the checker's correction of 0.65)"},patience:{patient:[18.47],active:[16.88],throngler:12.42,src:"the per-fight p90 gap between engagements, p50 over fights: a longer spell with no exchange is rare in a real fight"},runinStart:{patient:[.872],active:[.968],throngler:.896,src:"range where the run-in starts (m)"},runinSpeed:{patient:[.296,.047,.666],active:[.457,.268,.746],throngler:.461,src:"own speed in the run-in over v90"},counterGood:{patient:[.17],active:[.308],throngler:.266,src:"counter-charge share of threats from a good spot (partly win-state, the checker says)"},retreatGood:{patient:[.11],active:[.162],throngler:.241,src:"retreat share of threats from a good spot"},counterBad:{patient:[.062],active:[.118],throngler:.182,src:"counter-charge share of threats in a bad spot (27 to 32 fights)"},retreatBad:{patient:[.174],active:[.378],throngler:.218,src:"retreat share of threats in a bad spot (robot medians 0.17 to 0.45, the checker)"},counterAway:{patient:[.018],active:[.045],src:"counter-charge share of threats while turned away (13 to 19 fights)"},retreatAway:{patient:[.211],active:[.517],src:"retreat share of threats while turned away (13 to 19 fights)"},counterWall:{patient:[.042],active:[.035],src:"counter-charge share of threats at the wall (5 to 10 fights)"},retreatWall:{patient:[.194],active:[.248],src:"retreat share of threats at the wall (5 to 10 fights)"},spinupToward:{patient:[.009],active:[.385],throngler:.247,src:"speed toward the opponent while its weapon spins up (m/s; thin: 11 and 6 robot-fights)"}},Fc=1,Ko=[0,.25,.5,.75,1],vu=i=>i<=0?"Patient striker":i>=1?"Active orbiter":`tempo ${i.toFixed(2)}`,dM="owner 2026-12-19: the Active orbiter (the checker's corrected Active numbers: a run-in about every 5.4 s, cruise 0.62 v90 while moving, starts 0.55 of exchanges). Crawlspace's own v90 is not measured, so it is the Active drivers' 1.44 m/s and moving is over 0.35 v90 = 0.50 m/s";function od(i,t=Je){const e=Math.min(1,Math.max(0,i)),n=(r,a)=>r+(a-r)*e,s={...t,tempo:pt(e,dM)};for(const r of Object.keys(_u)){const a=_u[r],[o,l,c]=a.patient,[h,f,d]=a.active,u=`${Uc}: ${a.src}. Patient ${o}, Active ${h}${a.throngler!==void 0?`, The Throngler ${a.throngler}`:""}; at tempo ${e.toFixed(2)}`;s[r]=l!==void 0&&f!==void 0?pt(n(o,h),u,n(l,f),n(c,d)):pt(n(o,h),u)}return s.cruise=pt(s.moveSpeed.v*s.v90.v,"the dial: moveSpeed x v90"),s.strike=pt((s.runinSpeed.hi??s.runinSpeed.v)*s.v90.v,"the dial: the run-in speed's p90 x v90 (a counter-charge, or a pounce on a stuck opponent: the report's suggestion)"),s}od(Fc);const pM={...Je,standoff:pt(.45,"assumed (Max): it circles just outside the opponent's reach"),readySpin:pt(.85,"assumed: it waits for nearly full energy, which it can compute"),delay:pt(0,"owner 2026-12-19: Max has zero reaction time"),rateHz:pt(500,"assumed: a 2 ms radio frame (ExpressLRS runs up to 500 Hz and more)"),headingGain:pt(10,"assumed: with no delay the loop takes a stiffer gain"),turnCapUp:pt(1/0,"Max: the gyro physics limits turns against the spin (rule 2), grip the rest"),turnCapOff:pt(1/0,"Max: grip limits it"),accelCap:pt(1/0,"Max: the stick goes straight where it wants; the ESC and grip limit the rest"),cruise:pt(3,"assumed: fast, still under the drive's grip-limited acceleration over the cage"),strike:pt(1/0,"Max: full speed into the hit"),commitTime:pt(.6,"assumed"),backoffTime:pt(.35,"assumed"),recoverTime:pt(.25,"assumed"),holdMargin:pt(.95,"assumed: it knows its grip to 5 %"),gyroMargin:pt(.95,"owner approved 2026-12-19 (Whopper's rules)"),gyroSettle:pt(.05,"assumed"),gyroCutAfter:pt(.15,"assumed"),gyroTurn:pt(NaN,"Max: twice the weight's hold over the gyro's torque per rad/s, m g l / (H sin theta)"),tStill:pt(.15,"assumed"),exploitWindow:pt(.8,"assumed"),tStuck:pt(.25,"assumed"),predict:pt(1,"owner 2026-12-19: Max predicts movement"),pressAfterHit:pt(1,"owner 2026-12-19: Max capitalises on everything")};Je.delay,Je.rateHz,Je.headingGain,Je.turnCapUp,Je.turnCapOff,Je.accelCap,Je.holdMargin,Je.gyroMargin,Je.gyroSettle,Je.gyroCutAfter,Je.gyroTurn,Je.tStill,Je.tStuck,Je.predict;function mM(i){const t=od(i),e=["delay","rateHz","headingGain","predict","turnCapUp","turnCapOff","accelCap","holdMargin","gyroMargin","gyroSettle","gyroCutAfter","gyroTurn","tStill","tStuck","pressAfterHit"],n={...t};for(const s of e)n[s]=pM[s];return n}mM(Fc);const er=(i,t=!1)=>({axis:i,min:-1,center:0,max:1,reverse:!1,oneWay:t}),ld=2,cd=.01,gM=.03;function cc(){return{version:ld,pad:0,mode:"channels",deadband:cd,axes:{left:er(0),right:er(1),weapon:er(2,!0),throttle:er(1),steering:er(0)}}}const hd="roborsim2.calibration";function _M(){try{const i=localStorage.getItem(hd);if(i){const t=JSON.parse(i);if(t.version===ld){const e={...cc(),...t};return e.deadband===gM&&(e.deadband=cd),e}}}catch{}return cc()}function Ra(i){localStorage.setItem(hd,JSON.stringify(i))}const Ui=i=>Math.max(-1,Math.min(1,i)),xu=(i,t)=>t>=1||i<=t?0:Math.min(1,(i-t)/(1-t));function ud(i,t,e){if(t.oneWay){const o=Math.abs(t.max-t.min)||1;let l=(i-t.min)/(t.max-t.min||1);return t.reverse&&(l=1-l),l=Math.max(0,Math.min(1,l)),xu(l,t.noise!==void 0?t.noise/o:e/2)}const n=Math.sign((i-t.center)*(t.max-t.min)),s=(n>=0?Math.abs(t.max-t.center):Math.abs(t.center-t.min))||1,r=Math.abs(i-t.center)/s;let a=n*xu(r,t.noise!==void 0?t.noise/s:e);return t.reverse&&(a=-a),Ui(a)+0}const Zo=(i,t)=>[Ui(i+t),Ui(i-t)],vM=/1209\W{1,3}(?:product:?\s*)?4f54/i,cr=i=>!!i&&i.connected!==!1,hc=i=>vM.test(i.id);function xM(i,t){const e=i[t.pad];return t.padId!==void 0?cr(e)&&e.id===t.padId?e:i.find(n=>cr(n)&&n.id===t.padId)??null:cr(e)&&hc(e)?e:i.find(n=>cr(n)&&hc(n))??null}const Mu=()=>typeof navigator<"u"&&navigator.getGamepads?.()||[];class MM{cal=_M();keys=new Set;weaponOn=!1;status="keyboard";padSeen=!1;padPresent=!1;spaceIsWeapon=!0;opponentOn=!1;opponentMode="good";opponentTempo=Fc;resetRequested=!1;calToggle=!1;swapRequested=!1;cycleRequested=!1;hullToggle=!1;infoToggle=!1;keysToggle=!1;videoToggle=!1;muteToggle=!1;menuOpen=!1;setMenuOpen(t){this.menuOpen=t,t&&(this.weaponOn=!1,this.keys.clear())}get opponentDrives(){return this.opponentOn&&!this.menuOpen}constructor(){addEventListener("keydown",t=>this.keyDown(t)),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear())}keyDown(t){if(t.target?.tagName!=="SELECT"){if(this.menuOpen||this.keys.add(t.code),t.code==="Space"&&!this.menuOpen&&(this.spaceIsWeapon&&(this.weaponOn=!this.weaponOn),t.preventDefault()),t.code==="KeyR"&&(this.resetRequested=!0),t.code==="KeyC"&&(this.calToggle=!0),t.code==="KeyO"&&(this.opponentOn=!this.opponentOn),t.code==="KeyG"&&(this.opponentMode=Es[(Es.indexOf(this.opponentMode)+1)%Es.length]),t.code==="KeyT"){const e=Ko.findIndex(n=>n>this.opponentTempo+1e-9);this.opponentTempo=e<0?Ko[0]:Ko[e]}t.code==="KeyP"&&(this.swapRequested=!0),t.code==="KeyN"&&(this.cycleRequested=!0),t.code==="KeyH"&&(this.hullToggle=!0),t.code==="KeyI"&&(this.infoToggle=!0),t.code==="KeyK"&&(this.keysToggle=!0),t.code==="KeyV"&&(this.videoToggle=!0),t.code==="KeyM"&&(this.muteToggle=!0)}}pad(t=Mu()){return xM(t,this.cal)}commands(t=Mu()){const e=h=>this.keys.has(h)?1:0,n=e("KeyW")+e("ArrowUp")-e("KeyS")-e("ArrowDown"),s=e("KeyD")+e("ArrowRight")-e("KeyA")-e("ArrowLeft"),r=n!==0||s!==0,a=this.cal,o=this.pad(t);if(o&&a.padId===void 0&&hc(o)){a.padId=o.id,a.pad=o.index;try{Ra(a)}catch{}}!!o!==this.padPresent&&(this.padPresent=!!o,this.weaponOn=!1),o&&(this.padSeen=!0);const l=a.axes.weapon.axis>=0;let c;if(o){const h=d=>{const u=a.axes[d];return u.axis>=0&&u.axis<o.axes.length?ud(o.axes[u.axis],u,a.deadband):0},f=l?h("weapon"):this.weaponOn?1:0;if(r){const[d,u]=Zo(Ui(n),Ui(s)*.6);c={cmd:[d,u,f],source:"keyboard drive, transmitter weapon",status:"keyboard"}}else{const[d,u]=a.mode==="arcade"?Zo(h("throttle"),h("steering")):[h("left"),h("right")];c={cmd:[d,u,f],source:`transmitter (${a.mode})`,status:"transmitter"}}this.spaceIsWeapon=!l}else if(this.padSeen&&!r)c={cmd:[0,0,0],source:"Transmitter lost: failsafe",status:"lost: failsafe"},this.weaponOn=!1,this.spaceIsWeapon=!1;else{const[h,f]=Zo(Ui(n),Ui(s)*.6),d=a.padId===void 0&&t.some(cr);c={cmd:[h,f,this.weaponOn?1:0],source:d?"keyboard (gamepad not chosen as the transmitter: press C)":"keyboard",status:"keyboard"},this.spaceIsWeapon=!0}return this.menuOpen&&(c={cmd:[0,0,0],source:`${c.source}, held at 0 by the menu`,status:c.status}),this.status=c.status,c}}const SM=500,Jo=.2;function yM(i){const t=[];return i.oneWay?(Math.abs(i.max-i.min)<Jo&&t.push(`the ends are only ${Math.abs(i.max-i.min).toFixed(3)} apart: set them again at the stick's stops`),t):(i.min<i.center&&i.center<i.max||i.max<i.center&&i.center<i.min||t.push("the centre is not between the two ends: set the ends and the centre again"),Math.abs(i.max-i.center)<Jo&&t.push(`the high end is only ${Math.abs(i.max-i.center).toFixed(3)} from the centre`),Math.abs(i.center-i.min)<Jo&&t.push(`the low end is only ${Math.abs(i.center-i.min).toFixed(3)} from the centre`),t)}function bM(i){const t=i.reduce((e,n)=>e+n,0)/i.length;return{mean:t,noise:i.reduce((e,n)=>Math.max(e,Math.abs(n-t)),0)}}const EM={left:"Left drive (channel 1)",right:"Right drive (channel 2)",weapon:"Weapon (channel 3)",throttle:"Throttle (arcade)",steering:"Steering (arcade)"};class wM{el;input;built="";capture=null;visible=!1;constructor(t,e){this.el=t,this.input=e}toggle(){this.visible=!this.visible,this.el.style.display=this.visible?"block":"none",this.visible||(this.capture=null),this.built=""}update(){if(!this.visible)return;const t=(navigator.getGamepads?.()??[]).filter(r=>!!r),e=this.input.cal,n=t.map(r=>`${r.index}:${r.id}:${r.axes.length}`).join(",")+e.mode+e.pad+e.padId+this.input.status;n!==this.built&&(this.build(t),this.built=n);const s=this.input.pad();if(s){this.sample(s),s.axes.forEach((r,a)=>{const o=this.el.querySelector(`[data-axis="${a}"]`);if(o){const c=Math.max(-1,Math.min(1,r));o.style.left=`${50+Math.min(0,c)*50}%`,o.style.width=`${Math.abs(c)*50}%`}const l=this.el.querySelector(`[data-axisval="${a}"]`);l&&(l.textContent=r.toFixed(3))});for(const r of this.roles()){const a=e.axes[r],o=this.el.querySelector(`[data-out="${r}"]`);o&&(o.textContent=a.axis>=0&&a.axis<s.axes.length?ud(s.axes[a.axis],a,e.deadband).toFixed(2):"none")}}}roles(){return this.input.cal.mode==="arcade"?["throttle","steering","weapon"]:["left","right","weapon"]}sample(t){const e=this.capture;if(!e||(e.axis<t.axes.length&&e.samples.push(t.axes[e.axis]),performance.now()<e.until)||(this.capture=null,!e.samples.length))return;const n=this.input.cal.axes[e.role];if(n.axis!==e.axis)return;const{mean:s,noise:r}=bM(e.samples);n[e.which]=s,e.which===(n.oneWay?n.reverse?"max":"min":"center")&&(n.noise=r),Ra(this.input.cal),this.built=""}build(t){const e=this.input.cal,n=this.input.pad(),s=["<h2>Transmitter setup</h2>"];if(!t.length)s.push("<p>No transmitter seen yet. Plug it in (USB joystick mode) and move a stick; browsers only show a gamepad after an input.</p>");else{const a=n?"":'<option value="" selected>choose the transmitter</option>';s.push(`<label>Gamepad <select data-k="pad">${a}${t.map(o=>`<option value="${o.index}" ${o===n?"selected":""}>${o.index}: ${Qo(o.id)}</option>`).join("")}</select></label>`),!n&&e.padId===void 0&&s.push("<p>Only an EdgeTX or OpenTX radio (USB 1209:4F54) is used without being chosen. Choose the transmitter above; until then the keyboard drives.</p>")}const r=this.input.status;if(s.push(`<p>Input: ${r==="lost: failsafe"?"<b>Transmitter lost: failsafe (all channels 0)</b>":r}${e.padId?` · saved transmitter ${Qo(e.padId)}`:""}</p>`),s.push(`<p><label>Mixing <select data-k="mode">
      <option value="channels" ${e.mode==="channels"?"selected":""}>Transmitter mixes: axes are ESC channels</option>
      <option value="arcade" ${e.mode==="arcade"?"selected":""}>Throttle and steering, mixed here</option></select></label></p>`),n){s.push("<fieldset><legend>Axes (live)</legend><table>"),n.axes.forEach((a,o)=>s.push(`<tr><td>Axis ${o}</td><td><div class="bar"><div data-axis="${o}"></div><span></span></div></td><td data-axisval="${o}" class="out"></td></tr>`)),s.push("</table></fieldset>");for(const a of this.roles()){const o=e.axes[a];s.push(`<fieldset><legend>${EM[a]}</legend>
          <label>Axis <select data-role="${a}" data-f="axis"><option value="-1">none${a==="weapon"?" (Space toggles)":""}</option>
          ${n.axes.map((l,c)=>`<option value="${c}" ${o.axis===c?"selected":""}>${c}</option>`).join("")}</select></label>
          <label><input type="checkbox" data-role="${a}" data-f="reverse" ${o.reverse?"checked":""}> reverse</label>
          <label><input type="checkbox" data-role="${a}" data-f="oneWay" ${o.oneWay?"checked":""}> one-way</label><br>
          <button data-role="${a}" data-set="min">Set low end</button>
          <button data-role="${a}" data-set="center">Set centre</button>
          <button data-role="${a}" data-set="max">Set high end</button>
          <div>ends ${o.min.toFixed(3)} / ${o.center.toFixed(3)} / ${o.max.toFixed(3)} · noise ${o.noise!==void 0?o.noise.toFixed(4):`not measured (deadband ${e.deadband})`} · output <span class="out" data-out="${a}"></span></div>
          ${yM(o).map(l=>`<div class="warn">Check: ${Qo(l)}</div>`).join("")}
          </fieldset>`)}}s.push('<p><button data-k="defaults">Reset to defaults</button> <button data-k="close">Close (C)</button></p>'),this.el.innerHTML=s.join(""),this.el.querySelectorAll("select, input").forEach(a=>a.addEventListener("change",()=>this.onChange(a))),this.el.querySelectorAll("button").forEach(a=>a.addEventListener("click",()=>this.onButton(a)))}onChange(t){const e=this.input.cal;if(t.dataset.k==="pad"){if(t.value==="")return;const n=(navigator.getGamepads?.()??[])[Number(t.value)];if(!n)return;e.pad=n.index,e.padId=n.id}else if(t.dataset.k==="mode")e.mode=t.value;else if(t.dataset.role){const n=e.axes[t.dataset.role],s=t.dataset.f;s==="axis"?(n.axis=Number(t.value),delete n.noise):(s==="reverse"||s==="oneWay")&&(n[s]=t.checked)}Ra(e),this.built=""}onButton(t){const e=this.input.cal;if(t.dataset.k==="close"){this.toggle();return}if(t.dataset.k==="defaults"){this.input.cal=cc(),Ra(this.input.cal),this.built="";return}const n=this.input.pad(),s=t.dataset.role;if(!n||!s)return;const r=e.axes[s];r.axis<0||r.axis>=n.axes.length||(this.capture={role:s,which:t.dataset.set,axis:r.axis,until:performance.now()+SM,samples:[]})}}const Qo=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),nr=48,AM=.001,Su=[24,64],TM=3e-4,RM=64,yu=.001,CM=.99,ir=.05,PM={gamma:1.5};function DM(i,t,e=PM){const n=t.clone().normalize(),s=new H(1,0,0).cross(n).lengthSq()>1e-6?new H(1,0,0):new H(0,1,0);s.sub(n.clone().multiplyScalar(s.dot(n))).normalize();const r=n.clone().cross(s),a=[],o=[],l=[];let c=0;const h=new H;if(i.forEach((G,V)=>{const K=G.geometry,ht=K.getAttribute("position"),j=K.getAttribute("color"),ot=K.getIndex(),Mt=G.material.uniforms?.uColor?.value??new qt(1,1,1),Tt=ot?ot.count:ht.count;for(let Ot=0;Ot+2<Tt;Ot+=3){let Dt=0,Vt=0,Ct=0;for(let oe=0;oe<3;oe++){const Wt=ot?ot.getX(Ot+oe):Ot+oe;h.fromBufferAttribute(ht,Wt);const jt=h.dot(s),ce=h.dot(r);a.push(jt,ce,h.dot(n)),c=Math.max(c,Math.hypot(jt,ce)),j?(Dt+=j.getX(Wt)/3,Vt+=j.getY(Wt)/3,Ct+=j.getZ(Wt)/3):(Dt+=1/3,Vt+=1/3,Ct+=1/3)}o.push(Dt*Mt.r,Vt*Mt.g,Ct*Mt.b),l.push(V)}}),!a.length||c<=0)return null;const f=Math.min(Su[1],Math.max(Su[0],Math.round(c/AM))),d=[],u=[],m=[],x=[];for(let G=0;G<f;G++){const V=(G+.5)/f*c,K=Math.max(16,Math.round(2*Math.PI*V/(c/f)));for(let ht=0;ht<K;ht++){const j=(ht+.5+1234e-7*(G+1))/K*2*Math.PI;d.push(V*Math.cos(j)),u.push(V*Math.sin(j)),m.push(G)}x.push(K)}const p=64,g=2*c/p,_=G=>Math.min(p-1,Math.max(0,Math.floor((G+c)/g))),S=Array.from({length:p*p},()=>[]);d.forEach((G,V)=>S[_(u[V])*p+_(G)].push(V));const M=new Array(d.length);for(let G=0;G<a.length/9;G++){const V=9*G,[K,ht,j,ot,Mt,Tt,Ot,Dt,Vt]=a.slice(V,V+9),Ct=(ot-K)*(Dt-ht)-(Mt-ht)*(Ot-K);if(Math.abs(Ct)<1e-12)continue;const oe=Ct>0?-1:1,Wt=_(Math.min(K,ot,Ot)),jt=_(Math.max(K,ot,Ot)),ce=_(Math.min(ht,Mt,Dt)),re=_(Math.max(ht,Mt,Dt));for(let N=ce;N<=re;N++)for(let Qt=Wt;Qt<=jt;Qt++)for(const Nt of S[N*p+Qt]){const te=d[Nt],mt=u[Nt],be=((ot-te)*(Dt-mt)-(Mt-mt)*(Ot-te))/Ct,zt=((Ot-te)*(ht-mt)-(Dt-mt)*(K-te))/Ct,kt=1-be-zt;be<0||zt<0||kt<0||(M[Nt]??=[]).push(be*j+zt*Tt+kt*Vt,oe,G)}}const b=G=>{const V=new Map;for(let j=0;j<G.length;j+=3){const ot=l[G[j+2]],Mt=V.get(ot);Mt?Mt.push(j):V.set(ot,[j])}const K=[];for(const j of V.values()){j.sort((Vt,Ct)=>G[Vt]-G[Ct]);const ot=[];let Mt=0,Tt=0,Ot=0;for(const Vt of j){const Ct=Mt;Mt+=G[Vt+1],Ct===0&&Mt!==0?(Tt=G[Vt],Ot=G[Vt+2]):Ct!==0&&Mt===0&&ot.push([Tt,G[Vt],Ot])}if(Mt===0){K.push(...ot);continue}let Dt=0;for(;Dt+1<j.length;Dt+=2)K.push([G[j[Dt]],G[j[Dt+1]],G[j[Dt]+2]]);if(Dt<j.length){const Vt=G[j[Dt]];K.push([Vt-yu/2,Vt+yu/2,G[j[Dt]+2]])}}K.sort((j,ot)=>j[0]-ot[0]);const ht=[];for(const j of K){const ot=ht[ht.length-1];ot&&j[0]<=ot[1]?ot[1]=Math.max(ot[1],j[1]):ht.push([...j])}return ht},E=Array.from(M,G=>G?b(G):[]),v=E.flatMap(G=>G.flatMap(([V,K])=>[V,K])).sort((G,V)=>G-V);if(v.length<2)return null;let y=[];const P=G=>{let V=0,K=y.length-1;for(;V<K;){const ht=V+K+1>>1;y[ht].lo<=G?V=ht:K=ht-1}return V};for(let G=TM;;G*=1.5){y=[];for(const V of v){const K=y[y.length-1];K&&V-K.lo<=G?(K.hi=V,K.sum+=V,K.n++):y.push({lo:V,hi:V,sum:V,n:1,split:!1})}for(const V of E)for(const[K,ht]of V){const j=P(K);j===P(ht)&&(y[j].split=!0)}if(y.reduce((V,K)=>V+(K.split?2:1),0)<=RM+1)break}const T=[],D=[],L=[];for(const G of y)D.push(T.length),G.split?T.push(G.lo,G.hi):T.push(G.sum/G.n),L.push(T.length-1);const F=T.length-1;if(F<1)return null;const C=new Float64Array(f*F),O=new Float64Array(3*f*F);E.forEach((G,V)=>{const K=m[V];for(const[ht,j,ot]of G)for(let Mt=D[P(ht)];Mt<L[P(j)];Mt++){const Tt=K*F+Mt;C[Tt]++,O[3*Tt]+=o[3*ot],O[3*Tt+1]+=o[3*ot+1],O[3*Tt+2]+=o[3*ot+2]}});const k=(G,V)=>{if(G<0||G>=f||V<0||V>=F)return 0;const K=Math.min(1,C[G*F+V]/x[G]);if(K>=CM)return 1;if(K<ir/2)return 0;const ht=1-Math.pow(1-K,e.gamma);return Math.min(1-ir/2,Math.max(ir,Math.round(ht/ir)*ir))},B=(G,V)=>{const K=G*F+V,ht=C[K]||1;return[O[3*K]/ht,O[3*K+1]/ht,O[3*K+2]/ht]},Z=(G,V)=>1-Math.sqrt((1-G)/(1-V)),z=[],q=[],Q=(G,V,K,ht,j,ot,Mt,Tt,Ot,Dt)=>{const Vt=k(G,V),Ct=k(K,ht);if(Vt===Ct)return null;const oe=Vt>Ct,[Wt,jt]=oe?[G,V]:[K,ht],ce=Math.max(Vt,Ct),re=Math.min(Vt,Ct),N=oe?Ot:-Ot,Qt=oe?Dt:-Dt;if(ce<1)return{blur:[j,ot,Mt,Tt,N,Qt,Z(ce,re),...B(Wt,jt)]};const Nt=[j,ot,Mt,Tt,N,Qt,1,...B(Wt,jt)];if(re===0)return{solid:Nt};const[te,mt]=oe?[K,ht]:[G,V];return{solid:Nt,blur:[j,ot,Mt,Tt,N,Qt,Z(re,0),...B(te,mt)]}},at=(G,V)=>{let K=null,ht=0;for(const j of G){if(K&&j&&K[4]===j[4]&&K[5]===j[5]&&K[6]===j[6]&&K[2]===j[0]&&K[3]===j[1]&&Math.max(Math.abs(K[7]-j[7]),Math.abs(K[8]-j[8]),Math.abs(K[9]-j[9]))<.03){for(let ot=7;ot<10;ot++)K[ot]=(K[ot]*ht+j[ot])/(ht+1);K[2]=j[2],K[3]=j[3],ht++;continue}K&&V.push(K),K=j?[...j]:null,ht=1}K&&V.push(K)},ft=G=>{at(G.map(V=>V?.solid),z),at(G.map(V=>V?.blur),q)},$=G=>G/f*c,rt=G=>T[G];for(let G=0;G<f;G++)ft(Array.from({length:F},(V,K)=>Q(G,K,G+1,K,$(G+1),rt(K),$(G+1),rt(K+1),1,0)));for(let G=-1;G<F;G++)ft(Array.from({length:f},(V,K)=>Q(K,G,K,G+1,$(K),rt(G+1),$(K+1),rt(G+1),0,1)));const lt=(G,V)=>{if(!G.length)return null;const K=[],ht=[],j=[],ot=[],Mt=[],Tt=(Dt,Vt,Ct)=>s.clone().multiplyScalar(Dt*Math.cos(Ct)).addScaledVector(r,Dt*Math.sin(Ct)).addScaledVector(n,Vt);for(const[Dt,Vt,Ct,oe,Wt,jt,ce,re,N,Qt]of G){if(Math.abs(Dt-Ct)+Math.abs(Vt-oe)<1e-9||Dt<1e-9&&Ct<1e-9)continue;const Nt=K.length/3;for(let kt=0;kt<=nr;kt++){const R=kt/nr*2*Math.PI,w=Tt(Wt,jt,R);for(const[W,ct]of[[Dt,Vt],[Ct,oe]]){const st=Tt(W,ct,R);K.push(st.x,st.y,st.z),ht.push(w.x,w.y,w.z),j.push(re,N,Qt),ot.push(ce)}}const te=Tt(Dt,Vt,0),mt=Tt(Ct,oe,0),be=Tt(Ct,oe,2*Math.PI/nr),zt=mt.clone().sub(te).cross(be.clone().sub(te)).dot(Tt(Wt,jt,Math.PI/nr))<0;for(let kt=0;kt<nr;kt++){const R=Nt+2*kt,w=R+1,W=R+3,ct=R+2;zt?Mt.push(R,W,w,R,ct,W):Mt.push(R,w,W,R,W,ct)}}if(!Mt.length)return null;const Ot=new tn;return Ot.setAttribute("position",new Ue(K,3)),Ot.setAttribute("normal",new Ue(ht,3)),Ot.setAttribute("color",new Ue(j,3)),V&&Ot.setAttribute("aAlpha",new Ue(ot,1)),Ot.setIndex(Mt),Ot};return{solid:lt(z,!1),blur:lt(q,!0)}}function LM(i){let t=Se(Rt(1,0,0),ve(i,i.x));return Qe(t)<1e-6&&(t=Se(Rt(0,1,0),ve(i,i.y))),t=ti(t),[t,We(i,t)]}const Ee={uSky:{value:new qt(.32,.33,.38)},uGround:{value:new qt(.12,.11,.12)},uDirDir:{value:[new H(0,0,-1),new H(0,0,-1)]},uDirCol:{value:[new qt(0,0,0),new qt(0,0,0)]},uPtPos:{value:[0,1,2,3].map(()=>new H)},uPtCol:{value:[0,1,2,3].map(()=>new qt(0,0,0))},uPtRange:{value:[1,1,1,1]},uFogCol:{value:new qt(.05,.04,.07)},uFogNear:{value:4},uFogFar:{value:14},uEnv:{value:null},uPaintMap:{value:null},uBands:{value:0},uAoAmt:{value:1},uAoTint:{value:new qt(.55,.5,.68)}},IM=`
uniform vec2 uUvScale;
#ifdef PS2_AO
attribute float aAo;
#endif
#ifdef PS2_VALPHA
attribute float aAlpha;
varying float vAlpha;
#endif
varying vec3 vWorld, vWorldN, vObj, vCol;
varying vec2 vUv;
varying float vAo, vDepth;
void main() {
#ifdef PS2_VALPHA
  vAlpha = aAlpha;
#endif
  vObj = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vWorldN = mat3(modelMatrix) * normal;
#ifdef USE_COLOR
  vCol = color;
#else
  vCol = vec3(1.0);
#endif
#ifdef PS2_AO
  vAo = aAo;
#else
  vAo = 1.0;
#endif
  vUv = uv * uUvScale;
  vec4 mv = viewMatrix * wp;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`,NM=`
#define NPT 4
uniform vec3 uSky, uGround;
uniform vec3 uDirDir[2];
uniform vec3 uDirCol[2];
uniform vec3 uPtPos[NPT];
uniform vec3 uPtCol[NPT];
uniform float uPtRange[NPT];
uniform vec3 uFogCol, uAoTint;
uniform float uFogNear, uFogFar, uBands, uAoAmt;
uniform vec3 uColor, uEmissive;
uniform float uOpacity, uEnvAmt, uEnvTint, uFog, uLit, uSpec, uShin, uTexel, uPaint;
uniform vec2 uMapSize;
uniform sampler2D uMap, uEnv, uPaintMap;
varying vec3 vWorld, vWorldN, vObj, vCol;
varying vec2 vUv;
varying float vAo, vDepth;
#ifdef PS2_VALPHA
varying float vAlpha;
#endif

#ifdef PS2_CUTAWAY
uniform vec2 uCutAxis;
#endif

void main() {
#ifdef PS2_CUTAWAY
  // seen from behind (the camera further out along the axis than this point): not drawn
  if (dot(cameraPosition.xy - vWorld.xy, uCutAxis) > 0.0) discard;
#endif
  vec3 P = vWorld, N = vWorldN;
  float ao = vAo, texels = 0.0;
  vec2 cell = vec2(0.0);
#ifdef PS2_TEXEL
  // where this pixel is, counted in texels
#ifdef PS2_TEXEL_MAP
  vec2 tuv = vUv * uMapSize;
#else
  // no texture coordinates: squares on the side of the part's own frame this face looks along most
  vec3 fa = abs(cross(dFdx(vObj), dFdy(vObj)));
  vec2 tuv = (fa.x >= fa.y && fa.x >= fa.z ? vObj.yz : (fa.y >= fa.z ? vObj.xz : vObj.xy)) / uTexel;
#endif
  vec2 jx = dFdx(tuv), jy = dFdy(tuv);
  float det = jx.x * jy.y - jx.y * jy.x;
  // pixels across a texel's narrow side; under about one the texels would shimmer, so they fade out
  float across = 1.0 / max(max(length(jx), length(jy)), 1e-6);
  texels = clamp((across - 1.0) / 1.5, 0.0, 1.0);
  cell = floor(tuv);
  // from this pixel to the middle of its texel, as a step on the screen; everything below is taken there
  vec2 d = (cell + 0.5 - tuv) * texels;
  vec2 s = abs(det) > 1e-10 ? vec2(jy.y * d.x - jy.x * d.y, jx.x * d.y - jx.y * d.x) / det : vec2(0.0);
  float far = dot(s, s);
  if (far > 4096.0) s *= 64.0 / sqrt(far);
  // The position moves exactly: it stays on this triangle's plane however far it goes. The normal is extrapolated from
  // this triangle's own gradient, which on a sliver or a small fillet (narrower than a texel) runs far past the
  // triangle and flips the light; so it may turn at most about 17 degrees. The baked occlusion is not moved at all:
  // extrapolated across a thin ledge it crashed to black in texel-sized arches. It stays smooth (Gouraud), as the
  // PS2's baked vertex colours were, under the chunky light.
  P += dFdx(vWorld) * s.x + dFdy(vWorld) * s.y;
  vec3 dN = dFdx(vWorldN) * s.x + dFdy(vWorldN) * s.y;
  float turn = length(dN);
  if (turn > 0.3) dN *= 0.3 / turn;
  N += dN;
#endif
  N = normalize(N);
  if (!gl_FrontFacing) N = -N;

  vec4 base = vec4(uColor * vCol, uOpacity);
#ifdef PS2_VALPHA
  base.a *= vAlpha;
#endif
#ifdef PS2_MAP
  base *= texture2D(uMap, vUv);
#endif
#ifdef PS2_TEXEL
  // paint: every texel a touch lighter or darker over broad soft patches, so no colour is perfectly flat
  base.rgb *= mix(1.0, mix(0.95, texture2D(uPaintMap, (cell + 0.5) / 64.0).r, texels), uPaint);
#endif

  vec3 V = normalize(cameraPosition - P);
  vec3 amb = mix(uGround, uSky, 0.5 + 0.5 * N.z);
  vec3 dif = vec3(0.0), spc = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec3 l = -uDirDir[i];
    dif += uDirCol[i] * max(dot(N, l), 0.0);
    spc += uDirCol[i] * pow(max(dot(N, normalize(l + V)), 0.0), uShin);
  }
  for (int i = 0; i < NPT; i++) {
    vec3 dl = uPtPos[i] - P;
    float r = max(length(dl), 1e-4);
    float a = clamp(1.0 - r / uPtRange[i], 0.0, 1.0);
    a *= a;
    vec3 l = dl / r;
    dif += uPtCol[i] * a * max(dot(N, l), 0.0);
    spc += uPtCol[i] * a * pow(max(dot(N, normalize(l + V)), 0.0), uShin);
  }
  // shut-in places: little ambient light, less of the lamps, and a cool tint in the deepest corners
  float open = mix(1.0, ao, uAoAmt);
  vec3 L = amb * open * mix(uAoTint, vec3(1.0), open) + dif * mix(1.0, open, 0.6);
  if (uBands > 0.0) {
    float l = max(L.r, max(L.g, L.b));
    L *= ((floor(l * uBands) + 0.5) / uBands) / max(l, 1e-4);
  }
  vec3 c = base.rgb * mix(vec3(1.0), L, uLit) + spc * (uSpec * uLit * open) + uEmissive;
#ifdef PS2_ENV
  // sphere map: the reflection of the view ray, looked up in a painted ball
  vec3 r = reflect(normalize((viewMatrix * vec4(P, 1.0)).xyz), normalize(mat3(viewMatrix) * N));
  float m = 2.0 * sqrt(r.x * r.x + r.y * r.y + (r.z + 1.0) * (r.z + 1.0));
  c += texture2D(uEnv, r.xy / m + 0.5).rgb * (uEnvAmt * open) * mix(vec3(1.0), base.rgb, uEnvTint);
#endif
  c = mix(c, uFogCol, clamp((vDepth - uFogNear) / (uFogFar - uFogNear), 0.0, 1.0) * uFog);
  gl_FragColor = vec4(c, base.a);
}`,bu=(i,t)=>Array.isArray(i)?new qt(...i):new qt(i??t);function Ie(i={}){const t={};if(i.map&&(t.PS2_MAP=""),i.env&&(t.PS2_ENV=""),i.ao&&(t.PS2_AO=""),i.vertexAlpha&&(t.PS2_VALPHA=""),i.cutaway&&(t.PS2_CUTAWAY=""),i.texel!==void 0&&(t.PS2_TEXEL=""),i.texel==="map"){if(!i.map)throw new Error('texel: "map" needs a map');t.PS2_TEXEL_MAP=""}const e=i.blending??di,n=i.opacity??1,s=i.map?.image;return new dn({vertexShader:IM,fragmentShader:NM,defines:t,vertexColors:i.vertexColors??!1,transparent:n<1||e!==di||!!i.vertexAlpha,blending:e,side:i.side??gi,depthWrite:i.depthWrite??(n>=1&&e===di&&!i.vertexAlpha),uniforms:{...Ee,uColor:{value:bu(i.color,16777215)},uEmissive:{value:bu(i.emissive,0)},uMap:{value:i.map??null},uMapSize:{value:new Ft(s?.width??1,s?.height??1)},uUvScale:{value:new Ft(...i.uvScale??[1,1])},uTexel:{value:typeof i.texel=="number"?i.texel:1},uPaint:{value:i.paint??0},uEnvAmt:{value:i.env??0},uEnvTint:{value:i.envTint??1},uSpec:{value:i.spec??0},uShin:{value:i.shininess??16},uLit:{value:i.lit===!1?0:1},uFog:{value:i.fog===!1?0:1},uOpacity:{value:n},uCutAxis:{value:new Ft(...i.cutaway??[0,0])}}})}const Ca=1,uc=2;function UM(i,t){i.traverse(e=>e.layers.enable(t))}const FM="varying float vInv; void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); vInv = 1.0 / max(-v.z, 1e-4); gl_Position = projectionMatrix * v; }",Eu=i=>new dn({vertexShader:FM,fragmentShader:"uniform float uRobot; varying float vInv; void main() { gl_FragColor = vec4(vInv, uRobot, 0.0, 1.0); }",uniforms:{uRobot:{value:i}},side:an,userData:{outlineRobot:i>0}}),OM=.35;function zM(i,t){const e=(n,s)=>{if(!n.userData.outlineRobot)return;const r=n.uniforms.uRobot,a=s>=OM;n.colorWrite=a,n.depthWrite=a,r.value!==s&&(r.value=s,n.uniformsNeedUpdate=!0)};i.onBeforeRender=(n,s,r,a,o)=>e(o,t()),i.onAfterRender=(n,s,r,a,o)=>e(o,1)}class BM{width=1.5;target=new fn(1,1,{type:Ln,depthBuffer:!0,minFilter:ue,magFilter:ue,generateMipmaps:!1});robot=Eu(1);occluder=Eu(0);clear=new qt(0,0,0);keepClear=new qt;setSize(t,e){this.target.setSize(t,e)}render(t,e,n){const s=e.background,r=e.overrideMaterial,a=n.layers.mask,o=t.autoClear,l=t.getClearAlpha();t.getClearColor(this.keepClear),e.background=null,t.setRenderTarget(this.target),t.setClearColor(this.clear,1),t.clear(),t.autoClear=!1,e.overrideMaterial=this.occluder,n.layers.set(uc),t.render(e,n),e.overrideMaterial=this.robot,n.layers.set(Ca),t.render(e,n),t.autoClear=o,n.layers.mask=a,e.overrideMaterial=r,e.background=s,t.setClearColor(this.keepClear,l)}}const kM=`
  float outlineAt(sampler2D d, vec2 uv, vec2 px, float width) {
    float here = texture2D(d, uv).r;
    float dHere = here > 0.0 ? 1.0 / here : 1e4;
    float hit = 0.0, g = 0.0;
    for (int i = 0; i < 12; i++) {
      float a = float(i) * 0.5235988;
      for (int k = 1; k <= 2; k++) {
        vec4 n = texture2D(d, uv + vec2(cos(a), sin(a)) * px * max(1.0, width * float(k) * 0.5));
        float dn = n.r > 0.0 ? 1.0 / n.r : 1e4;
        // a robot beside this pixel, clearly nearer: 1.5 cm, more far off
        if (n.g > 0.0 && dn < dHere - (0.015 + 0.01 * dn)) { hit += k == 1 ? 1.0 : 0.6; g = max(g, n.g); }
      }
    }
    // as strong as the strongest line beside it (a fading part's is faint)
    return clamp(hit / 2.0, 0.0, 1.0) * g;
  }`;function zs(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ei(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]}function Wi(i,t){const e=i.getContext("2d"),n=e.getImageData(0,0,i.width,i.height),s=n.data,r=new Map;for(let c=0;c<s.length;c+=4){const h=s[c]>>3<<10|s[c+1]>>3<<5|s[c+2]>>3;r.set(h,(r.get(h)??0)+1)}const a=[...r.entries()].sort((c,h)=>h[1]-c[1]).map(([c])=>[c>>10<<3|4,(c>>5&31)<<3|4,(c&31)<<3|4]),o=[];for(const c of[24,12,0])for(const h of a){if(o.length>=t)break;o.every(f=>Math.abs(f[0]-h[0])+Math.abs(f[1]-h[1])+Math.abs(f[2]-h[2])>c)&&o.push(h)}const l=new Map;for(let c=0;c<s.length;c+=4){const h=s[c]>>3<<10|s[c+1]>>3<<5|s[c+2]>>3;let f=l.get(h);if(!f){let d=1/0;for(const u of o){const m=(u[0]-s[c])**2*3+(u[1]-s[c+1])**2*4+(u[2]-s[c+2])**2*2;m<d&&(d=m,f=u)}l.set(h,f)}s[c]=f[0],s[c+1]=f[1],s[c+2]=f[2]}e.putImageData(n,0,0)}function Rr(i,t,e){const[n,s]=ei(t,e);return s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(i,0,0,t,e),n}function Si(i,t=!1,e=!0){const n=new Tc(i);return n.colorSpace=Cn,n.wrapS=n.wrapT=t?Fa:On,n.magFilter=ue,n.minFilter=e?Zn:ue,n.generateMipmaps=e,n.anisotropy=1,n}function HM(){const t=zs(31),[e,n]=ei(256,256);n.fillStyle="#7c7c80",n.fillRect(0,0,256,256);for(let r=0;r<700;r++){const a=t()*256,o=t()*256,l=4+t()*18;n.fillStyle=t()<.5?`rgba(255,255,255,${.012+t()*.02})`:`rgba(0,0,0,${.015+t()*.03})`;for(const[c,h]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]])n.beginPath(),n.ellipse(a+c,o+h,l,l*(.5+t()*.5),t()*Math.PI,0,Math.PI*2),n.fill()}for(let r=0;r<2500;r++)n.fillStyle=t()<.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.08)",n.fillRect(Math.floor(t()*256),Math.floor(t()*256),1,1);n.fillStyle="rgba(0,0,0,0.35)",n.fillRect(0,0,256,2),n.fillRect(0,0,2,256);const s=Rr(e,128,128);return Wi(s,16),Si(s,!0)}function GM(i){const e=512/i,n=zs(7),[s,r]=ei(512,512);r.fillStyle="#7c7f88",r.fillRect(0,0,512,512);for(let c=0;c<1400;c++){const h=n()*512,f=n()*512,d=2+n()*9;r.fillStyle=n()<.5?`rgba(255,255,255,${.015+n()*.02})`:`rgba(20,20,30,${.015+n()*.025})`,r.beginPath(),r.ellipse(h,f,d,d*(.4+n()*.6),n()*Math.PI,0,Math.PI*2),r.fill()}const a=(c,h,f,d,u)=>{const m=.75*e;r.fillStyle=u,r.beginPath(),r.moveTo(c,h),r.lineTo(c+f*m,h),r.lineTo(c,h+d*m),r.closePath(),r.fill()};a(0,512,1,-1,"#2aa6c4"),a(512,0,-1,1,"#cf3a5c");for(let c=0;c<2500;c++)r.fillStyle=`rgba(124,127,136,${.15+n()*.3})`,r.fillRect(n()*512,n()*512,1+n()*3,1+n()*2);r.lineCap="round";for(let c=0;c<70;c++){r.strokeStyle=`rgba(25,25,30,${.04+n()*.07})`,r.lineWidth=1+n()*2;const h=512*(.1+.8*n()),f=512*(.1+.8*n()),d=8+n()*50,u=n()*Math.PI*2;r.beginPath(),r.arc(h,f,d,u,u+.3+n()*1.5),r.stroke()}for(let c=0;c<70;c++){const h=n()<.7?.3:.46,f=512/2+(n()*2-1)*h*512,d=512/2+(n()*2-1)*h*512,u=2+n()*7,m=n()*Math.PI,x=.8+n()*1.2;r.save(),r.translate(f,d),r.rotate(m);const p=(g,_)=>{r.beginPath(),r.moveTo(-g/2,0),r.lineTo(-g/6,-_/2),r.lineTo(g/2,0),r.lineTo(-g/6,_/2),r.closePath(),r.fill()};r.fillStyle="rgba(40,32,28,0.45)",p(u+1.5,x+1.2),r.fillStyle=n()<.5?"rgba(190,162,120,0.8)":"rgba(160,134,98,0.75)",p(u,x),r.restore()}for(let c=0;c<150;c++)r.fillStyle=n()<.5?"rgba(205,176,132,0.6)":"rgba(156,158,166,0.6)",r.fillRect(n()*512,n()*512,1,1);r.fillStyle="rgba(30,30,36,0.7)",r.fillRect(512/2-1,0,1.5,512);const o=.07*e;for(const[c,h,f,d]of[[0,0,o,0],[512,0,512-o,0],[0,0,0,o],[0,512,0,512-o]]){const u=r.createLinearGradient(c,h,f,d);u.addColorStop(0,"rgba(20,18,22,0.55)"),u.addColorStop(1,"rgba(20,18,22,0)"),r.fillStyle=u,r.fillRect(0,0,512,512)}const l=Rr(s,160,160);return Wi(l,256),Si(l)}function VM(){const e=zs(11),[n,s]=ei(256,32);s.fillStyle="#5c3a26",s.fillRect(0,0,256,32);for(let a=0;a<60;a++){s.strokeStyle=e()<.5?`rgba(90,58,38,${.3+e()*.4})`:`rgba(28,18,14,${.3+e()*.4})`,s.lineWidth=.5+e()*1.5;const o=e()*32;s.beginPath(),s.moveTo(0,o);for(let l=0;l<=256;l+=16)s.lineTo(l,o+Math.sin(l*.05+a)*1.5+(e()-.5));s.stroke()}for(let a=0;a<40;a++)s.fillStyle=e()<.5?"#a07850":"#2e2018",s.fillRect(e()*256,e()*32,2+e()*8,1+e()*2);const r=Rr(n,64,8);return Wi(r,16),Si(r,!0)}function WM(){const[i,t]=ei(64,16);t.fillStyle="#26272b",t.fillRect(0,0,64,16);for(let e=0;e<64;e+=8)t.fillStyle="#16171a",t.fillRect(e,0,3,16),t.fillStyle="#3a3b40",t.fillRect(e+3,0,1,16);return Wi(i,16),Si(i,!0,!1)}function XM(i){const[n,s]=ei(64,64);s.fillStyle="#222327",s.fillRect(0,0,64,64);const r=i*32,a=s.createRadialGradient(32-r*.3,32-r*.3,1,32,32,r);a.addColorStop(0,"#e6e9ee"),a.addColorStop(1,"#8a9099"),s.fillStyle=a,s.beginPath(),s.arc(32,32,r,0,Math.PI*2),s.fill(),s.fillStyle="#3a3e45";for(let l=0;l<5;l++){const c=l/5*Math.PI*2;s.beginPath(),s.arc(32+Math.cos(c)*r*.55,32+Math.sin(c)*r*.55,r*.2,0,Math.PI*2),s.fill()}s.fillStyle="#f2c230",s.beginPath(),s.arc(32,32,r*.22,0,Math.PI*2),s.fill(),s.fillStyle="#2a2a2a",s.beginPath(),s.arc(32,32,r*.1,0,Math.PI*2),s.fill();const o=Rr(n,24,24);return Wi(o,16),Si(o,!1,!1)}function qM(){const e=zs(3),[n,s]=ei(128,128),r=s.createLinearGradient(0,0,0,128);r.addColorStop(0,"#c8ccd8"),r.addColorStop(.35,"#3a3448"),r.addColorStop(.55,"#1a1622"),r.addColorStop(.62,"#5a5c66"),r.addColorStop(1,"#3a3c44"),s.fillStyle=r,s.fillRect(0,0,128,128);const a=(l,c,h,f)=>{const d=s.createRadialGradient(l,c,0,l,c,h);d.addColorStop(0,f),d.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=d,s.fillRect(0,0,128,128)};a(18,66,34,"rgba(230,60,170,0.7)"),a(110,62,34,"rgba(40,200,230,0.7)");for(let l=0;l<5;l++){const c=8+l*9+e()*3,h=14+e()*20,f=114-e()*20;s.fillStyle="rgba(255,255,255,0.95)",s.fillRect(h,c,f-h,2),s.fillStyle="rgba(255,255,255,0.25)",s.fillRect(h-2,c-1,f-h+4,4)}const o=s.createRadialGradient(64,64,64*.8,64,64,64);return o.addColorStop(0,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,0.6)"),s.fillStyle=o,s.fillRect(0,0,128,128),Wi(n,256),Si(n,!1,!1)}function YM(){const t=zs(23),[e,n]=ei(256,256);n.fillStyle="#f2f2f2",n.fillRect(0,0,256,256);for(let o=0;o<26;o++){const l=t()*256,c=t()*256,h=20+t()*45,f=t()<.6;for(const[d,u]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){const m=n.createRadialGradient(l+d,c+u,0,l+d,c+u,h);m.addColorStop(0,f?"rgba(200,200,200,0.5)":"rgba(255,255,255,0.6)"),m.addColorStop(1,"rgba(242,242,242,0)"),n.fillStyle=m,n.fillRect(l+d-h,c+u-h,2*h,2*h)}}const s=Rr(e,64,64),r=s.getContext("2d"),a=r.getImageData(0,0,64,64);for(let o=0;o<4096;o++){const l=Math.max(0,Math.min(255,a.data[o*4]+(t()-.5)*8));a.data.set([l,l,l,255],o*4)}return r.putImageData(a,0,0),Si(s,!0,!1)}function $M(){const t=zs(5),[e,n]=ei(128,128);n.fillStyle="#000",n.fillRect(0,0,128,128);for(let s=0;s<25;s++){n.strokeStyle=`rgba(255,255,255,${.08+t()*.15})`,n.lineWidth=.6;const r=t()*128,a=t()*128,o=t()*Math.PI,l=4+t()*30;n.beginPath(),n.moveTo(r,a),n.lineTo(r+Math.cos(o)*l,a+Math.sin(o)*l),n.stroke()}return Wi(e,16),Si(e,!0)}var KM=["whopper","crawlspace"];function wu(i,t={x:0,y:0,z:0}){const e=[];for(const s of i.faces)for(let r=1;r+1<s.length;r++)for(const a of[s[0],s[r],s[r+1]]){const o=i.verts[a];e.push(o.x-t.x,o.y-t.y,o.z-t.z)}const n=new tn;return n.setAttribute("position",new Ue(e,3)),n.computeVertexNormals(),n}const ZM={steel:10134445,titanium:12103840,aluminium:13225169,tpu:3355448,uhmw:15658734},JM=.003;function jo(i,t={}){const e={...t,texel:JM,paint:1};switch(i){case"steel":return Ie({...e,env:.6,envTint:.5,spec:.9,shininess:40});case"aluminium":case"titanium":return Ie({...e,env:.45,envTint:1,spec:.6,shininess:28});default:return Ie({...e,color:t.vertexColors?12369092:t.color,spec:.12,shininess:10})}}let Au=null;const tl=new Map;function Tu(i,t,e,n){Au??=WM();const s=Math.round(Math.min(1,e/i)*20)/20;tl.has(s)||tl.set(s,XM(s));const r=Ie({map:Au,uvScale:[3,1],texel:"map",spec:.15,shininess:12}),a=Ie({map:tl.get(s),texel:"map",spec:.4,shininess:20,env:.25,envTint:1}),o=new xe(new Rc(i,i,t,16,1),[r,a,a]);o.quaternion.setFromUnitVectors(new H(0,1,0),n);const l=new He;return l.add(o),l}const En=i=>new H(i.x,i.y,i.z),QM=0,jM=2,tS=3;class eS{group=new xn;hullView=new xn;cadView=null;pivots=[];sweeps=[];robot;showHulls=!1;constructor(t,e,n="",s){this.robot=t;const r=t.spec;this.group.add(this.hullView),(r.hulls??[]).forEach(a=>{const o=a.paint??(a.weapon?14212579:a.material==="tpu"||a.material==="aluminium"?e:ZM[a.material]??8947848),l=jo(a.weapon?"steel":a.material,{color:o});if(a.rotor===void 0||a.rotor<0){this.hullView.add(new xe(wu(a.hull),l));return}const c=t.body.rotors[a.rotor],h=new He;h.position.copy(En(c.center)),h.add(new xe(wu(a.hull,c.center),l)),this.hullView.add(h),this.pivots.push({obj:h,rotor:a.rotor,axis:En(c.axis).normalize(),base:new un})});for(const a of r.wheels){const o=t.body.rotors[a.rotor],l=En(o.axis).normalize(),c=Tu(a.radius,a.width,.7*a.radius,l);c.position.copy(En(a.center)),this.hullView.add(c),this.pivots.push({obj:c,rotor:a.rotor,axis:l,base:new un})}this.addSweep(this.hullView,this.pivots),this.onRobotLayer(),n&&s&&KM.includes(n)&&this.loadCad(n,s,"look"),this.sync()}setShowHulls(t){this.showHulls=t,this.hullView.visible=t||!this.cadView,this.cadView&&(this.cadView.visible=!t)}async loadCad(t,e,n){const s=await fetch(`/RoborSim2-play/${n}/${t}.bin`);if(!s.ok||!(s.headers.get("content-type")??"").includes("octet"))return;const r=await s.arrayBuffer(),a=new DataView(r).getUint32(0,!0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,a))),l=4+a,c=this.robot.spec,h=this.robot.body,f=new xn,d=this.pivots.length,u=(o.version??1)>=2,m=new Map,x=p=>(m.has(p)||m.set(p,jo(p,{vertexColors:!0,ao:u})),m.get(p));for(const p of o.groups){const g=new tn,_=new Float32Array(r,l+p.position,3*p.vertices).slice();for(let P=0;P<_.length;P+=3)_[P]-=e.x,_[P+1]-=e.y,_[P+2]-=e.z;if(g.setAttribute("position",new Ne(_,3)),g.setAttribute("normal",new Ne(new Int8Array(r,l+p.normal,3*p.vertices),3,!0)),u){const P=new Cf(new Uint8Array(r,l+p.color,4*p.vertices),4);g.setAttribute("color",new Cs(P,3,0,!0)),g.setAttribute("aAo",new Cs(P,1,3,!0))}else g.setAttribute("color",new Ne(new Uint8Array(r,l+p.color,3*p.vertices),3,!0));g.setIndex(new Ne(new Uint32Array(r,l+p.index,3*p.triangles),1));const S=p.name==="weapon"&&!!c.weapon,M=new xe(g,S?jo(p.material??"aluminium",{vertexColors:!0,ao:u}):x(p.material??"aluminium"));if(p.name==="chassis"){f.add(M);continue}let b,E,v=new un;if(S&&c.weapon){E=c.weapon.rotor,b=h.rotors[E].center;const P=En(h.rotors[E].axis).normalize(),T=new H(o.toothTip[0]-e.x-b.x,o.toothTip[1]-e.y-b.y,o.toothTip[2]-e.z-b.z),D=nS(this.robot,E);if(D){const L=k=>k.clone().sub(P.clone().multiplyScalar(k.dot(P))).normalize(),F=L(T),C=L(D),O=Math.atan2(F.clone().cross(C).dot(P),F.dot(C));v=new un().setFromAxisAngle(P,O)}}else{f.add(M);continue}g.translate(-b.x,-b.y,-b.z);const y=new He;y.position.copy(En(b)),y.add(M),f.add(y),this.pivots.push({obj:y,rotor:E,axis:En(h.rotors[E].axis).normalize(),base:v})}for(const p of c.wheels){const g=En(h.rotors[p.rotor].axis).normalize(),_=Tu(p.radius,p.width,o.hubRadius??.7*p.radius,g);_.position.copy(En(p.center)),f.add(_),this.pivots.push({obj:_,rotor:p.rotor,axis:g,base:new un})}this.addSweep(f,this.pivots.slice(d)),this.cadView=f,this.group.add(f),this.onRobotLayer(),this.setShowHulls(this.showHulls),this.sync()}onRobotLayer(){UM(this.group,Ca);for(const t of this.sweeps){t.mesh?.layers.disable(Ca);for(const e of t.depth)e.layers.disable(Ca)}}addSweep(t,e){const n=this.robot.spec.weapon;if(!n)return;const s=e.filter(u=>u.rotor===n.rotor).map(u=>u.obj),r=[];for(const u of s)u.traverse(m=>{m.isMesh&&r.push(m)});const a=this.robot.body.rotors[n.rotor],o=DM(r,En(a.axis));if(!o||!o.solid&&!o.blur)return;let l=null,c=null,h=null;if(o.blur&&(h=Ie({vertexColors:!0,vertexAlpha:!0,side:an,spec:.45,shininess:12,env:.3,envTint:.6}),h.polygonOffset=!0,h.polygonOffsetFactor=-1,h.polygonOffsetUnits=-4,l=new xe(o.blur,h),l.renderOrder=QM,l.userData.noShadow=!0),o.solid){const u=Ie({vertexColors:!0,spec:.45,shininess:12,env:.3,envTint:.6});u.polygonOffset=!0,u.polygonOffsetFactor=1,u.polygonOffsetUnits=2,c=new xe(o.solid,u)}for(const u of[l,c])u&&(u.position.copy(En(a.center)),u.visible=!1,t.add(u));const f=r.map(u=>{const m=u.material.clone();m.colorWrite=!1,m.depthWrite=!0,m.transparent=!0;const x=new xe(u.geometry,m);return x.renderOrder=jM,x.visible=!1,x.userData.noShadow=!0,u.add(x),u.renderOrder=tS,x}),d={mesh:l,solid:c,mat:h,rotor:n.rotor,blades:s,parts:r,depth:f,fade:1};for(const u of r)zM(u,()=>d.fade);this.sweeps.push(d)}sync(t=0){const e=this.robot.body;this.group.position.set(e.x.x,e.x.y,e.x.z),this.group.quaternion.set(e.q.x,e.q.y,e.q.z,e.q.w);for(const n of this.pivots)n.obj.quaternion.setFromAxisAngle(n.axis,e.rotors[n.rotor].angle).multiply(n.base);for(const n of this.sweeps){const s=Math.min(1,Math.max(0,Math.abs(e.rotors[n.rotor].spin)*t/(Math.PI/2)-1)),r=s*s*(3-2*s);n.mat&&(n.mat.uniforms.uOpacity.value=r),n.mesh&&(n.mesh.visible=r>0),n.solid&&(n.solid.visible=r>0);for(const o of n.blades)o.visible=r<1;n.fade=1-r;const a=r>0&&r<1;for(const o of n.parts){const l=o.material;l.uniforms.uOpacity.value=1-r,l.transparent=a,l.depthWrite=!a}for(const o of n.depth)o.visible=a}}}function nS(i,t){const e=i.spec.weapon;if(!e||e.rotor!==t)return null;const[n,s]=LM(i.body.rotors[t].axis),r=e.phase??0;return new H(n.x,n.y,n.z).multiplyScalar(Math.cos(r)).add(new H(s.x,s.y,s.z).multiplyScalar(Math.sin(r)))}const fd=new qt(.045,.035,.07),Di=-.9;function iS(i){Ee.uSky.value.setRGB(.3,.36,.52),Ee.uGround.value.setRGB(.17,.12,.1),Ee.uDirDir.value[0].set(.25,.35,-1).normalize(),Ee.uDirCol.value[0].setRGB(.78,.66,.5),Ee.uDirDir.value[1].set(-1,-.4,-.45).normalize(),Ee.uDirCol.value[1].setRGB(.08,.36,.48);const t=i.wallHeight+.55;[[-.6,0,t,[.3,.3,.32],3],[.6,0,t,[.3,.3,.32],3],[-3,-2.5,1.1,[.95,.2,.62],5.5],[3,2.5,1.1,[.12,.62,.8],5.5]].forEach(([n,s,r,a,o],l)=>{Ee.uPtPos.value[l].set(n,s,r),Ee.uPtCol.value[l].setRGB(...a),Ee.uPtRange.value[l]=o}),Ee.uFogCol.value.copy(fd),Ee.uFogNear.value=4,Ee.uFogFar.value=13,Ee.uEnv.value=qM(),Ee.uPaintMap.value=YM(),Ee.uBands.value=14}const dd=.0254,pd=.0508,md=i=>i.size/2+i.wallThickness+dd+i.wallThickness+pd/2;function sS(i){const t=new xn,e=i.size/2,n=i.wallThickness,s=i.wallHeight,r=dd,a=pd,o=md(i),l=new xe(new Pn(i.size,i.size),Ie({map:GM(i.size),texel:"map",color:13684944,spec:.02,shininess:6}));t.add(l);const c=Ie({map:VM(),texel:"map",color:16765104,uvScale:[2*e/.4,1],spec:.08,shininess:8});for(let b=0;b<4;b++){const E=new xe(new Bn(2*e,i.skirtThickness,i.skirtHeight),c);E.position.set(0,e-i.skirtThickness/2,i.skirtHeight/2),E.layers.enable(uc);const v=new xn;v.rotation.z=b*Math.PI/2,v.add(E),t.add(v)}const h=Ie({map:$M(),uvScale:[2,1],color:[.08,.09,.1],lit:!1,env:.05,envTint:0,blending:mr,side:an,depthWrite:!1,fog:!1});for(let b=0;b<4;b++){const E=new xn;E.rotation.z=b*Math.PI/2;for(const v of[e+n/2,e+n+r+n/2]){const y=new xe(new Pn(2*v,s),h);y.rotation.x=Math.PI/2,y.position.set(0,v,s/2),E.add(y)}t.add(E)}const f=new xe(new Pn(2*(e+n),2*(e+n)),h);f.position.z=s+n,t.add(f);const d=Ie({color:1842466,texel:a/4,paint:1,spec:.35,shininess:22,env:.12,envTint:0}),u=(b,E,v,y,P)=>{const T=P==="x"?[b,a,a]:P==="y"?[a,b,a]:[a,a,b],D=new xe(new Bn(...T),d);D.position.set(E,v,y),D.layers.enable(uc),t.add(D)},m=2*o+a;for(const b of[-1,1])for(const E of[-1,1])u(s+a,b*o,E*o,(s+a)/2,"z");for(const b of[-1,1])for(const E of[a/2,s+a/2])u(m,0,b*o,E,"x"),u(m,b*o,0,E,"y");const x=new xe(new Bn(m+.3,m+.3,-Di),Ie({color:1579036,texel:.025,paint:1,spec:.1}));x.position.z=Di/2-.001,t.add(x);const p=new xe(new Pn(40,40),Ie({map:HM(),uvScale:[20,20],color:6052966,texel:.05,spec:.12,shininess:12}));p.position.z=Di,t.add(p);const g=Ie({color:[.8,.76,.68],lit:!1,fog:!1}),_=Ie({color:2368554}),S=(b,E,v,y,P,T)=>{const D=new xe(new Pn(b,E),v);D.rotation.x=Math.PI,D.position.set(y,P,T),t.add(D)};for(const b of[-.75,-.25,.25,.75])for(const E of[-.6,.6])S(1.03,.045,_,E,b,s-.002),S(1,.03,g,E,b,s-.006);const M=[Ie({color:[1,.25,.75],lit:!1}),Ie({color:[.2,.85,1],lit:!1})];for(let b=0;b<14;b++){const E=b/14*Math.PI*2,v=9.5,y=new xe(new Bn(.06,.06,3-Di),M[b%2]);y.position.set(Math.cos(E)*v,Math.sin(E)*v,(3+Di)/2),t.add(y)}return t}const fi=[{name:"Crisp",lines:1440,dither:!1,deflicker:0,composite:0,glow:.35,trails:0,nearest:!1,msaa:4,saturation:1.3,contrast:1.12},{name:"Chunky pixels",lines:400,dither:!1,deflicker:0,composite:0,glow:.35,trails:0,nearest:!0,msaa:0,saturation:1.3,contrast:1.12},{name:"PS2 on a TV",lines:448,dither:!0,deflicker:1,composite:1,glow:.6,trails:.35,nearest:!1,msaa:0,saturation:1,contrast:1}],rS="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",sr=(i,t)=>new dn({vertexShader:rS,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1});function Pi(i,t,e,n=!1,s=0){const r=new fn(i,t,{depthBuffer:n,samples:s,minFilter:e,magFilter:e,generateMipmaps:!1});return r.texture.colorSpace=Cn,r}class aS{mode=fi[0];w=1;h=1;scene=Pi(1,1,ue,!0);glowA=Pi(1,1,De);glowB=Pi(1,1,De);trail=[Pi(1,1,ue),Pi(1,1,ue)];final=Pi(1,1,De);cur=0;fresh=!0;quad=new xe(new Pn(2,2));qScene=new Ec;qCam=new Pc(-1,1,1,-1,0,1);texel=new Ft;bright=sr(`
    uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main() {
      vec3 c = (texture2D(t, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(t, vUv + px * vec2(1.0, -1.0)).rgb
              + texture2D(t, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(t, vUv + px * vec2(1.0, 1.0)).rgb) * 0.25;
      gl_FragColor = vec4(max(c - 0.78, 0.0) * 3.0, 1.0);
    }`,{t:{value:null},px:{value:this.texel}});blur=sr(`
    uniform sampler2D t; uniform vec2 step; varying vec2 vUv;
    void main() {
      vec3 c = texture2D(t, vUv).rgb * 0.3;
      c += (texture2D(t, vUv + step).rgb + texture2D(t, vUv - step).rgb) * 0.235;
      c += (texture2D(t, vUv + 2.0 * step).rgb + texture2D(t, vUv - 2.0 * step).rgb) * 0.115;
      gl_FragColor = vec4(c, 1.0);
    }`,{t:{value:null},step:{value:new Ft}});outlines=new BM;combine=sr(`
    uniform sampler2D scene, glow, prev, depth; uniform float uGlow, uTrail, uLine; uniform vec2 px; varying vec2 vUv;
    ${kM}
    void main() {
      vec3 c = texture2D(scene, vUv).rgb;
      c = mix(c, vec3(0.03, 0.025, 0.05), outlineAt(depth, vUv, px, uLine));
      c += texture2D(glow, vUv).rgb * uGlow;
      c = mix(c, texture2D(prev, vUv).rgb, uTrail);
      gl_FragColor = vec4(c, 1.0);
    }`,{scene:{value:null},glow:{value:null},prev:{value:null},depth:{value:null},uGlow:{value:0},uTrail:{value:0},uLine:{value:1},px:{value:this.texel}});frame=sr(`
    uniform sampler2D t, hud; uniform float uDither, uHud, uSat, uCon; varying vec2 vUv;
    float bayer(vec2 p) {
      int x = int(mod(p.x, 4.0)), y = int(mod(p.y, 4.0)), i = x + 4 * y;
      // the 4x4 ordered-dither matrix
      float m[16];
      m[0] = 0.0; m[1] = 8.0; m[2] = 2.0; m[3] = 10.0; m[4] = 12.0; m[5] = 4.0; m[6] = 14.0; m[7] = 6.0;
      m[8] = 3.0; m[9] = 11.0; m[10] = 1.0; m[11] = 9.0; m[12] = 15.0; m[13] = 7.0; m[14] = 13.0; m[15] = 5.0;
      for (int k = 0; k < 16; k++) if (k == i) return (m[k] + 0.5) / 16.0;
      return 0.5;
    }
    void main() {
      vec3 c = texture2D(t, vUv).rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = clamp((mix(vec3(l), c, uSat) - 0.5) * uCon + 0.5, 0.0, 1.0);
      vec4 h = texture2D(hud, vUv);
      c = mix(c, h.rgb, h.a * uHud);
      if (uDither > 0.5) c = floor(c * 31.0 + bayer(gl_FragCoord.xy)) / 31.0;
      gl_FragColor = vec4(c, 1.0);
    }`,{t:{value:null},hud:{value:null},uDither:{value:0},uHud:{value:0},uSat:{value:1},uCon:{value:1}});out=sr(`
    uniform sampler2D t; uniform vec2 px; uniform float uFlicker, uComposite; varying vec2 vUv;
    void main() {
      vec2 dy = vec2(0.0, px.y), dx = vec2(px.x, 0.0);
      vec3 mid = texture2D(t, vUv).rgb;
      vec3 c = mix(mid, (texture2D(t, vUv - dy).rgb + 2.0 * mid + texture2D(t, vUv + dy).rgb) * 0.25, uFlicker);
      vec3 soft = (texture2D(t, vUv - dx).rgb + 2.0 * c + texture2D(t, vUv + dx).rgb) * 0.25;
      c = mix(c, soft, 0.6 * uComposite);
      // composite colour bleed: red trails a little to the right, blue to the left
      c.r = mix(c.r, texture2D(t, vUv - dx * 1.5).r, 0.35 * uComposite);
      c.b = mix(c.b, texture2D(t, vUv + dx * 1.5).b, 0.35 * uComposite);
      gl_FragColor = vec4(c, 1.0);
    }`,{t:{value:null},px:{value:new Ft},uFlicker:{value:0},uComposite:{value:0}});renderer;constructor(t){this.renderer=t,this.quad.frustumCulled=!1,this.qScene.add(this.quad)}setMode(t){this.mode=t,this.scene.dispose(),this.scene=Pi(this.w,this.h,ue,!0,t.msaa);const e=t.nearest?ue:De;this.final.texture.minFilter=this.final.texture.magFilter=e,this.final.texture.needsUpdate=!0,this.fresh=!0}setSize(t,e){this.h=Math.min(this.mode.lines,e),this.w=Math.max(1,Math.round(this.h*t/e));const{w:n,h:s}=this;this.scene.setSize(n,s),this.glowA.setSize(Math.ceil(n/4),Math.ceil(s/4)),this.glowB.setSize(Math.ceil(n/4),Math.ceil(s/4));for(const r of this.trail)r.setSize(n,s);this.final.setSize(n,s),this.outlines.setSize(n,s),this.outlines.width=Math.max(1.5,2.6*s/1e3),this.fresh=!0}run(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.qScene,this.qCam)}render(t,e,n,s){const r=this.renderer,a=this.mode;this.outlines.render(r,t,e),r.setRenderTarget(this.scene),r.render(t,e),this.texel.set(1/this.w,1/this.h),this.bright.uniforms.t.value=this.scene.texture,this.run(this.bright,this.glowA);const o=this.glowA.width,l=this.glowA.height,c=this.blur.uniforms.step.value;for(const x of[1,2])this.blur.uniforms.t.value=this.glowA.texture,c.set(x/o,0),this.run(this.blur,this.glowB),this.blur.uniforms.t.value=this.glowB.texture,c.set(0,x/l),this.run(this.blur,this.glowA);const h=this.trail[this.cur],f=this.trail[1-this.cur],d=this.combine.uniforms;if(d.scene.value=this.scene.texture,d.glow.value=this.glowA.texture,d.prev.value=h.texture,d.depth.value=this.outlines.target.texture,d.uLine.value=this.outlines.width,d.uGlow.value=a.glow,d.uTrail.value=this.fresh?0:a.trails,this.run(this.combine,f),s&&s.children.length){const x=r.autoClear;r.autoClear=!1,r.setRenderTarget(f),r.render(s,e),r.autoClear=x}this.cur=1-this.cur,this.fresh=!1;const u=this.frame.uniforms;u.t.value=f.texture,u.hud.value=n,u.uHud.value=n?1:0,u.uDither.value=a.dither?1:0,u.uSat.value=a.saturation,u.uCon.value=a.contrast,this.run(this.frame,this.final);const m=this.out.uniforms;m.t.value=this.final.texture,m.px.value.set(1/this.w,1/this.h),m.uFlicker.value=a.deflicker,m.uComposite.value=a.composite,this.run(this.out,null)}}const fs=.7;class oS{casters=[];cam=new Pc(-fs/2,fs/2,fs/2,-fs/2,.1,10);black=new Df({color:0,side:an});white=new qt(1,1,1);renderer;scene;constructor(t,e){this.renderer=t,this.scene=e,this.cam.up.set(0,1,0)}setLight(t){const e=t.x/-t.z,n=t.y/-t.z,s=5,r=new Ae().set(1,0,e,e*s,0,1,n,n*s,0,0,1,0,0,0,0,1);this.cam.updateProjectionMatrix(),this.cam.projectionMatrix.multiply(r),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}add(t){const e=new fn(64,64,{depthBuffer:!0,minFilter:De,magFilter:De,generateMipmaps:!1}),n=new dn({uniforms:{t:{value:e.texture},k:{value:.6}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 vUv;
        void main() { vec2 e = min(vUv, 1.0 - vUv); float edge = smoothstep(0.0, 0.08, min(e.x, e.y));
          // the silhouette spread by a 5x5 blur: the tube lights are long, so the shadow is soft
          float s = 0.0;
          for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) s += texture2D(t, vUv + vec2(float(i), float(j)) * 0.022).r;
          float a = max(1.0 - texture2D(t, vUv).r, min(1.0, 1.8 * (1.0 - s / 25.0)));
          gl_FragColor = vec4(0.0, 0.0, 0.0, a * k * edge); }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s=new xe(new Pn(fs,fs),n);s.renderOrder=1,this.scene.add(s),this.casters.push({obj:t,rt:e,quad:s,mat:n})}clear(){for(const t of this.casters)this.scene.remove(t.quad),t.rt.dispose(),t.mat.dispose(),t.quad.geometry.dispose();this.casters=[]}update(){const t=this.renderer,e=this.scene,n=e.children.map(r=>r.visible),s=e.background;e.background=this.white,e.overrideMaterial=this.black;for(const r of this.casters){const a=r.obj.position;e.children.forEach(l=>{l.visible=l===r.obj});const o=[];r.obj.traverse(l=>{l.userData.noShadow&&l.visible&&o.push(l)});for(const l of o)l.visible=!1;this.cam.position.set(a.x,a.y,5),this.cam.lookAt(a.x,a.y,0),t.setRenderTarget(r.rt),t.render(e,this.cam);for(const l of o)l.visible=!0;r.quad.position.set(a.x,a.y,.003),r.mat.uniforms.k.value=.72*Math.max(0,Math.min(1,1-(a.z-.04)/.6))}e.overrideMaterial=null,e.background=s,e.children.forEach((r,a)=>{r.visible=n[a]}),t.setRenderTarget(null)}}const wn=1500,lS=9.81,cS=1/60,hS=.12,uS=7,fS=.5,dS=new Set(["steel","titanium","aluminium","aluminum"]),el=1.4,pS=3,mS=`
attribute float aLife, aHeat, aEnd;
varying vec3 vCol;
void main() {
  if (aLife <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  float t = clamp(aLife * (0.55 + 0.45 * aHeat), 0.0, 1.0);
  vCol = mix(vec3(0.75, 0.08, 0.01), mix(vec3(1.0, 0.45, 0.05), vec3(1.0, 0.88, 0.45), smoothstep(0.55, 1.0, t)), smoothstep(0.0, 0.5, t));
  vCol *= 1.0 - 0.7 * aEnd;   // the tail end dimmer
}`,gS=`
varying vec3 vCol;
void main() { gl_FragColor = vec4(vCol, 1.0); }`,Pa=120,Da=44;function _S(){const i=document.createElement("canvas");i.width=Pa,i.height=Da;const t=i.getContext("2d");t.translate(Pa/2,Da/2+1),t.transform(1,0,-.22,1,0,0),t.rotate(-.06),t.font='italic 900 17px "Comic Sans MS", "Chalkboard SE", "Comic Neue", "Bangers", cursive',t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",["WHOA,","BIG HIT!"].forEach((r,a)=>{const o=(a-.5)*17;t.lineWidth=4,t.strokeStyle="#1a0b22",t.strokeText(r,0,o);const l=t.createLinearGradient(0,o-8,0,o+8);l.addColorStop(0,"#fff36a"),l.addColorStop(.55,"#ffc21a"),l.addColorStop(1,"#ff6a12"),t.fillStyle=l,t.fillText(r,0,o)});const e=t.getImageData(0,0,Pa,Da),n=e.data;for(let r=0;r<n.length;r+=4){const a=n[r+3]>=110;for(let o=0;o<3;o++)n[r+o]=a?Math.min(255,Math.round(n[r+o]/64)*64):0;n[r+3]=a?255:0}t.setTransform(1,0,0,1,0,0),t.putImageData(e,0,0);const s=new Tc(i);return s.magFilter=ue,s.minFilter=ue,s.generateMipmaps=!1,s}function vS(){const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);e.addColorStop(0,"rgba(255,255,235,1)"),e.addColorStop(.35,"rgba(255,200,90,0.8)"),e.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);const n=new Tc(i);return n.magFilter=ue,n.minFilter=ue,n.generateMipmaps=!1,n}class xS{group=new xn;overlay=new Ec;pos=new Float32Array(3*wn);vel=new Float32Array(3*wn);life=new Float32Array(wn);span=new Float32Array(wn);heat=new Float32Array(wn);next=0;vPos=new Float32Array(6*wn);vLife=new Float32Array(2*wn);vHeat=new Float32Array(2*wn);geo=new tn;sparkMat;flashes=[];card=null;cardMat;sinceCard=1/0;half;constructor(t){this.half=t,this.geo.setAttribute("position",new Ne(this.vPos,3).setUsage(mo)),this.geo.setAttribute("aLife",new Ne(this.vLife,1).setUsage(mo)),this.geo.setAttribute("aHeat",new Ne(this.vHeat,1).setUsage(mo)),this.geo.setAttribute("aEnd",new Ne(Float32Array.from({length:2*wn},(s,r)=>r%2),1)),this.geo.boundingSphere=new wr(new H,100),this.sparkMat=new dn({vertexShader:mS,fragmentShader:gS,blending:mr,depthWrite:!1,transparent:!0});const e=new Rp(this.geo,this.sparkMat);e.frustumCulled=!1,this.group.add(e);const n=new Jl({map:vS(),blending:mr,depthWrite:!1,transparent:!0});for(let s=0;s<8;s++){const r=new bh(n.clone());r.visible=!1,this.group.add(r),this.flashes.push({s:r,t:0,life:0,size:0})}this.cardMat=new Jl({map:_S(),transparent:!0,depthTest:!1,depthWrite:!1})}clear(){this.life.fill(0);for(const t of this.flashes)t.s.visible=!1,t.t=t.life;this.card&&(this.overlay.remove(this.card.s),this.card=null)}hit(t){t.E<fS||((t.part==="blade"||t.mat!==void 0&&dS.has(t.mat))&&this.spark(t),t.dv>=uS&&this.sinceCard>=pS&&!this.card&&this.showCard(t))}spark(t){const e=t.part==="blade",n=Math.sqrt(Math.max(t.E,.5)),s=Math.min(160,Math.round((5+9*n)*(e?1.5:1))),r=Math.min(16,2.5+1.1*n),[a,o,l]=t.n;for(let h=0;h<s;h++){const f=this.next;this.next=(this.next+1)%wn;let d=a+1.1*(Math.random()-.5)*2,u=o+1.1*(Math.random()-.5)*2,m=l+.35+.9*(Math.random()-.3);const x=Math.hypot(d,u,m)||1,p=r*(.35+.85*Math.random());d/=x,u/=x,m/=x,this.pos[3*f]=t.p[0],this.pos[3*f+1]=t.p[1],this.pos[3*f+2]=t.p[2],this.vel[3*f]=d*p,this.vel[3*f+1]=u*p,this.vel[3*f+2]=m*p,this.span[f]=.18+.5*Math.random()*(.6+.1*Math.min(n,6)),this.life[f]=1,this.heat[f]=e?1:.55+.45*Math.random()}const c=this.flashes.find(h=>h.t>=h.life)??this.flashes[0];c.t=0,c.life=.07+.01*Math.min(n,6),c.size=.05+.025*Math.min(n,10),c.s.position.set(t.p[0],t.p[1],t.p[2]),c.s.visible=!0}showCard(t){const e=new bh(this.cardMat);e.renderOrder=999;const n=new H(t.p[0],t.p[1],Math.max(t.p[2],.02)+.16);e.position.copy(n),this.overlay.add(e),this.card={s:e,t:0,base:n},this.sinceCard=0}update(t){const e=this.half-.01,n=this.pos,s=this.vel;for(let a=0;a<wn;a++){if(this.life[a]>0){this.life[a]=Math.max(0,this.life[a]-t/this.span[a]);const o=3*a;s[o+2]-=lS*t;const l=1-1.2*t;s[o]*=l,s[o+1]*=l,s[o+2]*=l,n[o]+=s[o]*t,n[o+1]+=s[o+1]*t,n[o+2]+=s[o+2]*t,n[o+2]<.002&&s[o+2]<0&&(n[o+2]=.002,s[o+2]*=-.35,s[o]*=.6,s[o+1]*=.6),Math.abs(n[o])>e&&(n[o]=Math.sign(n[o])*e,s[o]*=-.4),Math.abs(n[o+1])>e&&(n[o+1]=Math.sign(n[o+1])*e,s[o+1]*=-.4);const c=Math.hypot(s[o],s[o+1],s[o+2]),h=Math.min(cS,hS/Math.max(c,1e-6)),f=6*a;this.vPos[f]=n[o],this.vPos[f+1]=n[o+1],this.vPos[f+2]=n[o+2],this.vPos[f+3]=n[o]-s[o]*h,this.vPos[f+4]=n[o+1]-s[o+1]*h,this.vPos[f+5]=Math.max(.001,n[o+2]-s[o+2]*h)}this.vLife[2*a]=this.vLife[2*a+1]=this.life[a],this.vHeat[2*a]=this.vHeat[2*a+1]=this.heat[a]}for(const a of["position","aLife","aHeat"])this.geo.getAttribute(a).needsUpdate=!0;for(const a of this.flashes){if(!a.s.visible)continue;if(a.t+=t,a.t>=a.life){a.s.visible=!1;continue}const o=a.t/a.life;a.s.scale.setScalar(a.size*(.6+.8*o)),a.s.material.opacity=1-o}this.sinceCard+=t;const r=this.card;if(r){r.t+=t;const a=r.t;if(a>=el){this.overlay.remove(r.s),this.card=null;return}const o=a<.14?a/.14*1.25:1+.25*Math.exp(-(a-.14)*14)*Math.cos((a-.14)*30);r.s.scale.set(.5*o,.5*Da/Pa*o,1),this.cardMat.rotation=-.06+.14*Math.sin(a*17)*Math.exp(-a*3.5),r.s.position.set(r.base.x,r.base.y,r.base.z+.05*a),this.cardMat.opacity=a>el-.35?(el-a)/.35:1}}}function MS(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new tn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const f=i[h];let d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0;const f=[];for(let d=0;d<i.length;++d){const u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Ru(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);const m=Ru(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Ru(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Ne(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){const x=h.getComponent(d,m);o.setComponent(d+f,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const SS=.6,Cu=7,rr=.5,yS=.25,bS=.55,Pu=.5,ES=7,wS=2.2,AS=20*Math.PI/180,TS=.28,RS=.02,Du=[[1,0],[0,1],[-1,0],[0,-1]],CS=`
attribute vec3 aAt;       // feet, world
attribute vec4 aWho;      // person, loop phase (0 to 1), speed, mirror (+1 or -1)
attribute vec4 aLook;     // shade, scale, cell base (m), cell height (m)
attribute vec2 aOut;      // its stand's direction out from the cage
uniform float uTime, uFps, uFrames, uPerRow, uTurn;
uniform vec2 uCell, uSize;   // cell and atlas size (texels)
varying vec2 vUv, vOut;
varying vec3 vWorld;
varying float vDepth, vShade;
void main() {
  vOut = aOut;
  // facing the cage, turned toward the camera by at most uTurn about the vertical: from the stand's own right (as a
  // camera looking out at it sees it) toward the camera's
  vec2 own = vec2(aOut.y, -aOut.x);
  vec2 cam = normalize(vec2(viewMatrix[0][0], viewMatrix[1][0]) + vec2(1e-6, 0.0));
  float turn = clamp(atan(own.x * cam.y - own.y * cam.x, dot(own, cam)), -uTurn, uTurn);
  vec3 right = vec3(own.x * cos(turn) - own.y * sin(turn), own.x * sin(turn) + own.y * cos(turn), 0.0);
  float h = aLook.w * aLook.y, w = h * uCell.x / uCell.y;
  vec3 p = aAt + right * (position.x - 0.5) * w + vec3(0.0, 0.0, aLook.z * aLook.y + position.y * h);
  vWorld = p;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
  float frame = floor(mod(uTime * uFps * aWho.z + aWho.y * uFrames, uFrames));
  float col = mod(aWho.x, uPerRow), row = floor(aWho.x / uPerRow);
  float u = aWho.w > 0.0 ? position.x : 1.0 - position.x;
  vUv = vec2(((col * uFrames + frame) + u) * uCell.x / uSize.x, (row + 1.0 - position.y) * uCell.y / uSize.y);
  vShade = aLook.x;
}`,PS=`
#define NPT 4
uniform sampler2D uMap;
uniform vec3 uSky, uFogCol;
uniform float uFogNear, uFogFar;
uniform vec3 uPtPos[NPT];
uniform vec3 uPtCol[NPT];
uniform float uPtRange[NPT];
varying vec2 vUv, vOut;
varying vec3 vWorld;
varying float vDepth, vShade;
void main() {
  // seen from behind (the camera further out from the cage on this stand's side than this point): not drawn
  if (dot(cameraPosition.xy - vWorld.xy, vOut) > 0.0) discard;
  vec4 t = texture2D(uMap, vUv);
  if (t.a < 0.5) discard;
  // the hall's ambient, and the coloured lamps around it (not the tubes over the cage: they light the cage only)
  vec3 light = uSky * 1.15 * vShade;
  for (int i = 2; i < NPT; i++) {
    float f = clamp(1.0 - length(uPtPos[i] - vWorld) / (uPtRange[i] * 1.6), 0.0, 1.0);
    light += uPtCol[i] * f * f * 1.4;
  }
  vec3 c = t.rgb * light;
  // pushed back into the hall (owner: "fade them into the background, just a tiny bit"): some colour taken out,
  // and at least a quarter of the way into the hall's haze before the fog's own share
  c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))), 0.3);
  c = mix(c, uFogCol, 0.25 + 0.75 * clamp((vDepth - uFogNear) / (uFogFar - uFogNear), 0.0, 1.0));
  gl_FragColor = vec4(c, 1.0);
}`;function DS(i){let t=i>>>0;return()=>(t=Math.imul(t^t>>>15,739982445)+2654435769>>>0)/4294967296}const Lu=i=>Di+i*yS;class LS{group=new xn;mat=null;constructor(t){const e=md(t)+wS;for(const[n,s]of Du){const r=Ie({color:2894644,texel:.05,paint:1,spec:.08,shininess:8,cutaway:[n,s]}),a=Ie({color:1907748,texel:.05,paint:1,spec:.12,shininess:10,cutaway:[n,s]}),o=[],l=[],c=(h,f,d,u,m)=>{const x=(h+f)/2;return new Bn(n?f-h:2*d,n?2*d:f-h,m-u).translate(n*x,s*x,(u+m)/2)};for(let h=0;h<Cu;h++){const f=e+h*rr,d=Lu(h);h>0&&o.push(c(f,f+rr,n?f+rr:f,Di,d)),l.push(c(f,f+.05,n?f+.05:f,d,d+bS))}for(const[h,f]of[[o,r],[l,a]]){h.length&&this.group.add(new xe(MS([...h]),f));for(const d of h)d.dispose()}}this.load(e)}async load(t){const e=await(await fetch("/RoborSim2-play/crowd/atlas.json")).json(),n=await new Bp().loadAsync("/RoborSim2-play/crowd/atlas.png");n.flipY=!1,n.magFilter=ue,n.minFilter=ue,n.generateMipmaps=!1,n.needsUpdate=!0;const s=DS(1987),r=[],a=[],o=[],l=[],c=e.fps??ES,h=m=>(e.rates?.[m]??c)/c,f=(m,x)=>.5*e.body[m][1]*x*(e.cellW/e.cellH);for(const[m,x]of Du)for(let p=0;p<Cu;p++){const g=t+p*rr,_=g+TS,S=Lu(p),M=m?g+rr-.03:g+.05;for(let b=-M+Pu*(.5+.5*(p%2));b<M;b+=Pu){if(s()<.1)continue;const E=b+(s()-.5)*.1,v=_+(s()-.5)*2*RS;let y=-1,P=0;for(let C=0;C<4&&y<0;C++){const O=Math.floor(s()*e.people),k=SS*(.92+.14*s());Math.abs(E)+f(O,k)<=M&&(y=O,P=k)}if(y<0)continue;const T=m*v-x*E,D=x*v+m*E,[L,F]=e.body[y];r.push(T,D,S),a.push(y,s(),(.75+.55*s())*h(y),s()<.5?1:-1),o.push(.75+.35*s(),P,L,F),l.push(m,x)}}const d=new kp;d.setAttribute("position",new Ne(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),d.setIndex([0,1,2,0,2,3]),d.setAttribute("aAt",new Jr(new Float32Array(r),3)),d.setAttribute("aWho",new Jr(new Float32Array(a),4)),d.setAttribute("aLook",new Jr(new Float32Array(o),4)),d.setAttribute("aOut",new Jr(new Float32Array(l),2)),d.instanceCount=l.length/2,this.mat=new dn({vertexShader:CS,fragmentShader:PS,side:an,uniforms:{uMap:{value:n},uTime:{value:0},uFps:{value:c},uTurn:{value:AS},uFrames:{value:e.frames},uPerRow:{value:e.perRow},uCell:{value:new Ft(e.cellW,e.cellH)},uSize:{value:new Ft(e.width,e.height)},uSky:Ee.uSky,uFogCol:Ee.uFogCol,uFogNear:Ee.uFogNear,uFogFar:Ee.uFogFar,uPtPos:Ee.uPtPos,uPtCol:Ee.uPtCol,uPtRange:Ee.uPtRange}});const u=new xe(d,this.mat);u.frustumCulled=!1,this.group.add(u)}update(t,e){this.mat&&(this.mat.uniforms.uTime.value=t)}}const IS='"Arial Black", "Segoe UI Black", Impact, sans-serif';function Iu(i,t,e,n,s,r,a,o){const l=[];for(let c=0;c<o;c++){const h=((n-1-(r+c))*e+s)*4;t.set(i.subarray(c*a*4,(c+1)*a*4),h),l.push({start:h,count:a*4})}return l}class NS{canvas=document.createElement("canvas");texture=this.newTexture(1,1);g;s=1;shown=["","",""];boxes=[null,null,null];renderer;scratch=new Uint8Array(0);box=new Ql(null,1,1,vn,on);to=new Ft;constructor(t){this.renderer=t,this.g=this.canvas.getContext("2d",{willReadFrequently:!0})}newTexture(t,e){const n=new Ql(new Uint8Array(t*e*4),t,e,vn,on);return n.colorSpace=Cn,n.minFilter=n.magFilter=ue,n.generateMipmaps=!1,n.needsUpdate=!0,n}resize(t,e){this.canvas.width=t,this.canvas.height=e,this.s=e/448,this.texture.dispose(),this.texture=this.newTexture(t,e),this.shown=["","",""],this.boxes=[null,null,null]}text(t,e,n,s,r,a){const o=this.g,l=s*this.s;o.font=`italic 900 ${l}px ${IS}`,o.textAlign=r,o.textBaseline="middle",o.lineJoin="round",o.lineWidth=Math.max(2,l*.24),o.strokeStyle="#05060c",o.strokeText(t,e,n),o.fillStyle=a,o.fillText(t,e,n);const c=o.measureText(t).width,h=o.lineWidth+l*.25+2;return[(r==="right"?e-c:r==="center"?e-c/2:e)-h,n-l-h,c+2*h,2*(l+h)]}union(t,e){const n=this.canvas.width,s=this.canvas.height,r=Math.max(0,Math.floor(Math.min(t[0],e[0]))),a=Math.max(0,Math.floor(Math.min(t[1],e[1]))),o=Math.min(n,Math.ceil(Math.max(t[0]+t[2],e[0]+e[2]))),l=Math.min(s,Math.ceil(Math.max(t[1]+t[3],e[1]+e[3])));return[r,a,Math.max(0,o-r),Math.max(0,l-a)]}item(t,e,n){const s=this.g,r=this.s,a=this.canvas.width,o=this.canvas.height;if(t===0){s.globalAlpha=n,s.fillStyle="rgba(5,8,24,0.75)";const c=[0,o*.62-14*r,a,28*r];s.fillRect(...c);const h=this.text(e.banner.toUpperCase(),a/2,o*.62,14,"center","#ffffff");return s.globalAlpha=1,this.union(c,h)}if(t===1){s.fillStyle="rgba(40,0,0,0.7)";const c=[0,o*.3-15*r,a,30*r];return s.fillRect(...c),this.union(c,this.text(e.warning.toUpperCase(),a/2,o*.3,16,"center","#ff4a3a"))}const l=this.text(`SLOW MOTION ${e.slow}%`,a-10*r,14*r,10,"right","#ffc83a");return this.union(l,l)}copy([t,e,n,s]){if(n<=0||s<=0)return;const r=this.texture,a=r.image.width,o=r.image.height,l=this.g.getImageData(t,e,n,s).data;Iu(l,r.image.data,a,o,t,e,n,s),this.scratch.length<n*s*4&&(this.scratch=new Uint8Array(n*s*4));const c=this.scratch.subarray(0,n*s*4);Iu(l,c,n,s,0,0,n,s),this.box.image={data:c,width:n,height:s},this.renderer.copyTextureToTexture(this.box,r,null,this.to.set(t,o-e-s))}draw(t){const e=Math.round(t.bannerAlpha*32)/32,n=[e>0?`${t.banner}|${e}`:"",t.warning,t.slow!==null?String(t.slow):""];for(let s=0;s<3;s++){if(n[s]===this.shown[s])continue;this.shown[s]=n[s];const r=this.boxes[s];r&&this.g.clearRect(...r);const a=n[s]?this.item(s,t,e):null;this.boxes[s]=a,r?this.copy(a?this.union(r,a):r):a&&this.copy(a)}}}const ne=22050,Xe=2*Math.PI;function Bs(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function US(i,t,e=!1){const n=i.length;for(let s=1,r=0;s<n;s++){let a=n>>1;for(;r&a;a>>=1)r^=a;if(r^=a,s<r){let o=i[s];i[s]=i[r],i[r]=o,o=t[s],t[s]=t[r],t[r]=o}}for(let s=2;s<=n;s<<=1){const r=(e?Xe:-Xe)/s,a=Math.cos(r),o=Math.sin(r),l=s>>1;for(let c=0;c<n;c+=s){let h=1,f=0;for(let d=0;d<l;d++){const u=c+d,m=u+l,x=i[m]*h-t[m]*f,p=i[m]*f+t[m]*h;i[m]=i[u]-x,t[m]=t[u]-p,i[u]+=x,t[u]+=p;const g=h*a-f*o;f=h*o+f*a,h=g}}}}const br=i=>{let t=0;for(let e=0;e<i.length;e++)t+=i[e]*i[e];return Math.sqrt(t/Math.max(1,i.length))};function ro(i,t){let e=0;for(let n=0;n<i.length;n++)e=Math.max(e,Math.abs(i[n]));if(e>0)for(let n=0;n<i.length;n++)i[n]*=t/e}function Fi(i,t){const e=1-Math.exp(-Xe*t/ne);let n=0;for(let s=0;s<i.length;s++)n+=e*(i[s]-n),i[s]=n}function Ja(i,t){const e=1-Math.exp(-Xe*t/ne);let n=0;for(let s=0;s<i.length;s++)n+=e*(i[s]-n),i[s]-=n}function Oi(i,t){const e=new Float64Array(i);for(let n=0;n<i;n++)e[n]=2*t()-1;return e}function Oc(i,t,e,n){const s=new Float64Array(i),r=new Float64Array(i);for(let o=1;o<i/2;o++){const l=o*ne/i;if(l<t||l>e)continue;const c=Math.sqrt(-2*Math.log(1-n()*.999999)),h=n()*Xe;s[o]=c*Math.cos(h),r[o]=c*Math.sin(h),s[i-o]=s[o],r[i-o]=-r[o]}US(s,r,!0);const a=br(s)||1;for(let o=0;o<i;o++)s[o]/=a;return s}const Nu=[0,60,115,98,122],Uu=[0,0,-52,-55,-60];function FS(i){const t=new Float32Array(i.length),e=l=>Math.max(-32768,Math.min(32767,l));let n=0,s=0;const r=new Float64Array(28),a=new Float64Array(28),o=new Float64Array(28);for(let l=0;l<i.length;l+=28){const c=Math.min(28,i.length-l);for(let u=0;u<c;u++)r[u]=e(Math.round(i[l+u]*32767));let h=1/0,f=0,d=0;for(let u=0;u<5;u++){let m=n,x=s,p=0;for(let _=0;_<c;_++)p=Math.max(p,Math.abs(r[_]-(m*Nu[u]+x*Uu[u])/64)),x=m,m=r[_];const g=Math.max(0,Math.min(12,12-Math.max(0,Math.ceil(Math.log2(Math.max(p,1)/7)))));for(const _ of[g,Math.max(0,g-1)]){const S=2**(12-_);let M=n,b=s,E=0;for(let v=0;v<c;v++){const y=Math.floor((M*Nu[u]+b*Uu[u]+32)/64),P=Math.max(-8,Math.min(7,Math.round((r[v]-y)/S))),T=e(P*S+y);E+=(r[v]-T)**2,a[v]=T,b=M,M=T}E<h&&(h=E,o.set(a),f=M,d=b)}}for(let u=0;u<c;u++)t[l+u]=o[u]/32768;n=f,s=d}return t}function OS(i,t){const e=2**(t-1);for(let n=0;n<i.length;n++)i[n]=Math.round(i[n]*e)/e;return i}function ao(i,t){return OS(FS(i),t)}const zS=[0,-2,-15,-12,-18,-17,-20,-21,-26,-26,-28,-28,-29,-30,-31,-32],gd=16384,_d=224,BS=_d*ne/gd,kS=2.2,HS=.28;function GS(i={}){const t=gd,e=_d,n=Bs(i.seed??7),s=new Float64Array(t),r=(f,d)=>{const u=10**(d/20),m=n()*Xe,x=Xe*f*e/t;for(let p=0;p<t;p++)s[p]+=u*Math.sin(x*p+m)};zS.forEach((f,d)=>r(d+1,f)),r(.5,-24),r(1.5,-27);const a=br(s),o=Oc(t,400,4200,n),l=n()*Xe,c=new Float64Array(t);for(let f=0;f<t;f++)c[f]=.3+.7*((1+Math.cos(Xe*e*f/t+l))/2)**2;const h=br(c);for(let f=0;f<t;f++)s[f]+=HS*a*o[f]*c[f]/h;return ro(s,.85),i.crush===!1?Float32Array.from(s):ao(s,11)}const VS=32768,WS=[1,1,.8,.5,.3,.18],XS=40,qS=.7;function YS(i={}){const t=VS,e=Bs(i.seed??11),n=new Float64Array(t);WS.forEach((o,l)=>{const c=40*2**l,h=Oc(t,c,2*c,e);for(let f=0;f<t;f++)n[f]+=o*h[f]});const s=br(n),r=new Float64Array(t);for(let o=0;o<XS;o++){const l=Math.floor(e()*t),c=90+150*e(),h=.004+.006*e(),f=.4+e(),d=Math.round(5*h*ne),u=e()*Xe;for(let m=0;m<d;m++)r[(l+m)%t]+=f*Math.exp(-m/(h*ne))*Math.sin(Xe*c*m/ne+u)}const a=br(r)||1;for(let o=0;o<t;o++)n[o]+=qS*s*r[o]/a;return ro(n,.85),i.crush===!1?Float32Array.from(n):ao(n,11)}const Fu=Array.from({length:16},(i,t)=>(t+1===7?3:t+1===14?2:1)/(t+1)),$S=16384;function KS(i=5){return Float32Array.from(Oc($S,30,400,Bs(i)))}const ZS=["clash","steel","aluminium","plastic"],JS={clash:.6,steel:.45,aluminium:.35,plastic:.3},QS={clash:1,steel:2,aluminium:3,plastic:4},jS={clash:{lo:2e3,hi:9e3,modes:80,tau:.05,tauMax:.06,ringEdge:.8,crack:1.2,crackHp:1500,grit:1.2,gritHp:2500,gritLen:.08,gritTau:.03,thunk:1.1,heavy:!0,bounces:2,drive:6},steel:{lo:500,hi:6e3,modes:32,tau:.055,tauMax:.12,ringEdge:0,crack:.9,crackHp:800,grit:.7,gritHp:1500,gritLen:.06,gritTau:.02,thunk:.5,heavy:!1,bounces:1,drive:2.6},aluminium:{lo:300,hi:3800,modes:28,tau:.04,tauMax:.12,ringEdge:0,crack:.8,crackHp:800,grit:.5,gritHp:1500,gritLen:.06,gritTau:.02,thunk:.8,heavy:!1,bounces:0,drive:2.2}};function Ou(i,t,e,n,s,r){const a=Xe*n/ne,o=Math.exp(-1/(s*ne)),l=Math.cos(a)*o,c=Math.sin(a)*o;let h=e*Math.cos(r),f=e*Math.sin(r);const d=Math.min(i.length,t+Math.ceil(6.9*s*ne));for(let u=t;u<d;u++){i[u]+=f;const m=h*l-f*c;f=h*c+f*l,h=m}}function zu(i,t,e,n,s,r,a){const o=s.ringEdge>0?new Float64Array(i.length):i;for(let u=0;u<s.modes;u++){const m=s.lo*(s.hi/s.lo)**r(),x=Math.max(.012,Math.min(s.tauMax,s.tau*(.4+1.2*r())*Math.sqrt(1200/m)));Ou(o,e,n*.35*(.3+.7*r())*(s.lo/m)**.3,m,x,r()*Xe)}if(o!==i)for(let u=e;u<i.length;u++){const m=s.ringEdge*Math.exp(-(u-e)/ne/.04);t[u]+=4*m*o[u],i[u]+=(1-m)*o[u]}const l=Math.min(t.length-e,Math.floor(.03*ne));if(l<=0)return;const c=Oi(l,r);Ja(c,s.crackHp);for(let u=0;u<l;u++){const m=u/ne;t[e+u]+=3*n*s.crack*c[u]*(Math.exp(-m/.006)+.3*Math.exp(-m/.025))}const h=Math.min(t.length-e,Math.floor(s.gritLen*ne)),f=Oi(h,r);Ja(f,s.gritHp);let d=0;for(let u=0;u<h;u++)u%Math.floor(.001*ne)===0&&(d=r()**3),t[e+u]+=2.5*n*s.grit*d*f[u]*Math.exp(-u/ne/s.gritTau);if(a){const u=s.heavy?t:i,m=s.heavy?3:1;Ou(u,e,m*.8*n*s.thunk,180+140*r(),.03,0);const x=Math.min(i.length-e,Math.floor(.1*ne)),p=Oi(x,r);Fi(p,800),Fi(p,800);for(let g=0;g<x;g++)u[e+g]+=m*4*n*s.thunk*p[g]*Math.exp(-g/ne/.015)}}function ty(i,t,e={}){const n=Bs(1e3*QS[i]+7919*t+13),s=Math.round(JS[i]*ne),r=new Float64Array(s),a=l=>1+l*(2*n()-1);if(i==="plastic"){const l=Oi(s,n),c=1500*a(.2);Fi(l,c),Fi(l,c*1.3);for(let u=0;u<s;u++){const m=u/ne;r[u]+=3.2*l[u]*Math.min(1,m/8e-4)*Math.exp(-m/.022)}const h=190*a(.15),f=h*(2.3+.4*n());for(let u=0;u<s;u++){const m=u/ne;r[u]+=.55*Math.sin(Xe*h*m)*Math.exp(-m/.035)+.22*Math.sin(Xe*f*m)*Math.exp(-m/.018)}const d=5+Math.floor(9*n());for(let u=0;u<d;u++){const m=Math.floor((.002+.038*n()**1.5)*ne),x=Math.floor((.001+.0015*n())*ne),p=Oi(x,n);Ja(p,900),Fi(p,3e3);const g=.5+.8*n();for(let _=0;_<x&&m+_<s;_++)r[m+_]+=g*p[_]*Math.sin(Math.PI*_/x)}}else{const l=jS[i],c=new Float64Array(s);zu(r,c,0,1,l,n,!0);for(let f=0;f<l.bounces;f++)zu(r,c,Math.floor((.025+.05*f+.04*n())*ne),(.4-.15*f)*(.7+.6*n()),l,n,!1);if(i==="clash")for(let f=0;f<6;f++){const d=Math.floor((.02+.13*n())*ne),u=Math.floor(.001*ne),m=Oi(u,n);Ja(m,3e3);const x=.4+.4*n();for(let p=0;p<u&&d+p<s;p++)c[d+p]+=x*m[p]*Math.sin(Math.PI*p/u)}let h=0;for(const f of c)h=Math.max(h,Math.abs(f));if(h>0)for(let f=0;f<s;f++)r[f]+=1.6*Math.tanh(l.drive*c[f]/h)/Math.tanh(l.drive)}const o=Math.floor(.01*ne);for(let l=0;l<o;l++)r[s-1-l]*=l/o;return ro(r,.9),e.crush===!1?Float32Array.from(r):ao(r,10)}function ey(i,t={}){const e=Bs(5e3+7919*i),n=Math.round(.4*ne),s=new Float64Array(n),r=48*(.9+.2*e()),a=70*(.8+.4*e());let o=0;const l=Oi(n,e);Fi(l,300),Fi(l,300);for(let c=0;c<n;c++){const h=c/ne;o+=Xe*(r+a*Math.exp(-h/.03))/ne,s[c]=Math.min(1,h/.001)*(Math.sin(o)*Math.exp(-h/.08)+5*l[c]*Math.exp(-h/.025))}return ro(s,.9),t.crush===!1?Float32Array.from(s):ao(s,10)}function ny(i=3){const t=Math.round(.8*ne),e=.65/6.91;return[0,1].map(n=>{const s=Bs(i*31+n),r=new Float64Array(t);for(const[o,l]of[[3.5,.5],[5.1,.42],[7.8,.35],[11.2,.3],[14.9,.24],[19.6,.2]])r[Math.round(o*(1+.1*(2*s()-1))*.001*ne)]+=l*(s()<.5?-1:1);let a=0;for(let o=Math.round(.006*ne);o<t;o++){const l=o/ne,c=1-Math.exp(-Xe*(1500+4500*Math.exp(-l/.15))/ne);a+=c*(2*s()-1-a),r[o]+=.35*a*Math.exp(-l/e)*Math.min(1,(l-.006)/.01)}return Float32Array.from(r)})}const nl=2*Math.PI,Bu="roborsim2.muted",vd="roborsim2.volume",iy=.8,sy=.2,ry=.015,ku=.9,ay=.2,Hu=1e3,Gu=[-5.3329,2.3226],Vu=-3.0103,il=7,Wu=6e3,oy=110,ly=1500,cy=.015,hy=.06,uy=1200,fy=.5,sl=4,dy=.15,py=2,my=8,gy=.006,Xu=400,_y=1e3,fc=.5,vy=700,xy=10,My=.03,Sy={clash:1,steel:.9,aluminium:.9,plastic:1.1},yy={clash:.08,steel:.25,aluminium:.25,plastic:.25},by={clash:1.2,steel:1,aluminium:1,plastic:1};function Ey(i,t){return i==="blade"?"clash":i==="wheel"?"plastic":t==="steel"||t==="titanium"?"steel":t===void 0||t==="aluminium"?"aluminium":"plastic"}function wy(i){return Math.max(0,Math.min(1,Math.log10(Math.max(i,1e-9)/fc)/Math.log10(vy/fc)))}const $n=i=>Math.max(0,Math.min(1,i)),rl=(i,t,e)=>{const n=$n((i-t)/(e-t));return n*n*(3-2*n)},al=()=>new Promise(i=>setTimeout(i,0));function Ay(){const i=Number.parseFloat(localStorage.getItem(vd)??"");return Number.isFinite(i)?$n(i):1}class Ty{muted=localStorage.getItem(Bu)==="1";volume=Ay();ctx=null;starting=!1;out;bus;hits=new Map;thumps=[];voices=[];drives=[];playing=0;last={at:-1,L:0};lastVariant=new Map;constructor(){const t=()=>this.unlock();addEventListener("keydown",t),addEventListener("pointerdown",t),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.muted||this.ctx.resume())})}get status(){return this.ctx?this.muted?"muted (M)":`on, ${this.ctx.sampleRate} Hz, volume ${Math.round(100*this.volume)} % (M mutes)`:this.starting?"starting":"starts on the first key or click"}get level(){return iy*this.volume**2}setVolume(t){this.volume=$n(t),localStorage.setItem(vd,this.volume.toFixed(3)),this.ctx&&!this.muted&&this.out.gain.setTargetAtTime(this.level,this.ctx.currentTime,.02)}toggleMute(){this.muted=!this.muted,localStorage.setItem(Bu,this.muted?"1":"0");const t=this.ctx;t&&(this.muted?(this.out.gain.setTargetAtTime(0,t.currentTime,.01),setTimeout(()=>{this.muted&&t.suspend()},80)):(t.resume(),this.out.gain.setTargetAtTime(this.level,t.currentTime,.01)))}unlock(){this.ctx?!this.muted&&!document.hidden&&this.ctx.state!=="running"&&this.ctx.resume():this.starting||this.start()}async start(){this.starting=!0;let t;try{t=new AudioContext({sampleRate:ne,latencyHint:"interactive"})}catch{t=new AudioContext({latencyHint:"interactive"})}const e=u=>{const m=t.createBuffer(u.length,u[0].length,ne);return u.forEach((x,p)=>m.getChannelData(p).set(x)),m},n=t.createGain(),s=t.createConvolver();s.buffer=e(ny());const r=new GainNode(t,{gain:ay}),a=new BiquadFilterNode(t,{type:"lowpass",frequency:8e3,Q:.5}),o=new DynamicsCompressorNode(t,{threshold:-10,knee:6,ratio:8,attack:.002,release:.12}),l=new GainNode(t,{gain:this.muted?0:this.level});n.connect(a),n.connect(s).connect(r).connect(a),a.connect(o).connect(l).connect(t.destination);const c=e([GS()]);await al();for(const u of ZS)this.hits.set(u,[0,1,2,3].map(m=>e([ty(u,m)]))),await al();this.thumps=[0,1].map(u=>e([ey(u)]));const h=e([YS()]),f=e([KS()]),d=t.createPeriodicWave(new Float32Array(Fu.length+1),Float32Array.from([0,...Fu]));await al();for(let u=0;u<2;u++){const m=this.panner(t);m.connect(n);const x=new AudioBufferSourceNode(t,{buffer:c,loop:!0,playbackRate:.01}),p=new BiquadFilterNode(t,{type:"lowpass",frequency:Hu,Q:Gu[0]});p.connect(new BiquadFilterNode(t,{type:"lowpass",frequency:Hu,Q:Gu[1]})).connect(m);const g=new GainNode(t,{gain:0});x.connect(g).connect(p),x.start(0,u*.37*c.duration%c.duration);const _=new OscillatorNode(t,{type:"sine",frequency:100}),S=new GainNode(t,{gain:0});_.connect(S).connect(p),_.start(),this.voices.push({src:x,tone:g,whine:_,whineGain:S,pan:m,spin:0,t:-1,acc:0})}for(let u=0;u<2;u++){const m=this.panner(t);m.connect(n);const x=new BiquadFilterNode(t,{type:"lowpass",frequency:uy,Q:Vu});x.connect(m);const p=[0,1].map(M=>{const b=new OscillatorNode(t,{periodicWave:d,frequency:10}),E=new GainNode(t,{gain:1}),v=new GainNode(t,{gain:0}),y=new AudioBufferSourceNode(t,{buffer:f,loop:!0});return y.connect(new GainNode(t,{gain:fy})).connect(E.gain),b.connect(E).connect(v).connect(x),b.start(),y.start(0,(2*u+M)*.29*f.duration%f.duration),{osc:b,grit:y,gain:v,speed:0,acc:0}}),g=new AudioBufferSourceNode(t,{buffer:h,loop:!0}),_=new BiquadFilterNode(t,{type:"lowpass",frequency:Xu,Q:Vu}),S=new GainNode(t,{gain:0});g.connect(_).connect(S).connect(m),g.start(0,u*.53*h.duration%h.duration),this.drives.push({motors:p,src:g,lp:_,gain:S,pan:m,t:-1,q:null,w:Rt()})}this.out=l,this.bus=n,this.ctx=t,this.starting=!1,this.muted||document.hidden?await t.suspend():await t.resume()}panner(t){return new PannerNode(t,{panningModel:"equalpower",distanceModel:"inverse",refDistance:1,rolloffFactor:.8,maxDistance:30})}update(t,e,n){const s=this.ctx;if(!s||s.state!=="running")return;const r=s.currentTime,a=.03,o=t.matrixWorld.elements,l=s.listener;l.positionX?(l.positionX.setTargetAtTime(o[12],r,.02),l.positionY.setTargetAtTime(o[13],r,.02),l.positionZ.setTargetAtTime(o[14],r,.02),l.forwardX.setTargetAtTime(-o[8],r,.02),l.forwardY.setTargetAtTime(-o[9],r,.02),l.forwardZ.setTargetAtTime(-o[10],r,.02),l.upX.setTargetAtTime(o[4],r,.02),l.upY.setTargetAtTime(o[5],r,.02),l.upZ.setTargetAtTime(o[6],r,.02)):(l.setPosition(o[12],o[13],o[14]),l.setOrientation(-o[8],-o[9],-o[10],o[4],o[5],o[6])),e.forEach((c,h)=>{this.drives[h]&&this.driveSound(c,this.drives[h],n,r);const f=this.voices[h],d=c.spec.weapon;if(!f)return;if(!d){f.tone.gain.setTargetAtTime(0,r,a),f.whineGain.gain.setTargetAtTime(0,r,a);return}const u=c.body.rotors[d.rotor],m=Math.abs(u.spin);if(n!==f.t){const S=n-f.t;f.t>=0&&S>0&&S<.2?f.acc+=((m-f.spin)/S-f.acc)*Math.min(1,S/.08):f.acc=0,f.t=n,f.spin=m}const x=m*d.teeth/nl,p=Math.min(1.2,m*d.tipRadius/oy)**1.6*rl(x,15,40);f.src.playbackRate.setTargetAtTime(Math.max(.01,Math.min(kS,x/BS)),r,a),f.tone.gain.setTargetAtTime(sy*p,r,a);const g=m*u.gear*il/nl;f.whine.frequency.setTargetAtTime(Math.max(20,Math.min(Wu,g)),r,a);const _=$n(f.acc/ly);f.whineGain.gain.setTargetAtTime(ry*(.2*p+_)*rl(g,60,200),r,a),this.place(f.pan,we(c.body.x,_n(c.body.q,u.center)),r)})}driveSound(t,e,n,s){const r=t.body,a=.03,o=n-e.t,l=e.t>=0&&o>0&&o<.2,c=t.spec.drives.filter(p=>t.spec.wheels.some(g=>g.rotor===p.rotor)),h=p=>Math.abs(r.rotors[p].spin)*(t.spec.wheels.find(g=>g.rotor===p)?.radius??.025);if(n!==e.t){if(l&&e.q){let p=io(r.q,t1(e.q));p.w<0&&(p={w:-p.w,x:-p.x,y:-p.y,z:-p.z});const g=Math.hypot(p.x,p.y,p.z),_=g>1e-9?ve(Rt(p.x,p.y,p.z),2*Math.atan2(g,p.w)/g/o):Rt();e.w=ba(e.w,Se(_,e.w),Math.min(1,o/.04))}else e.w=Rt();e.q={...r.q},e.motors.forEach((p,g)=>{const _=c[g],S=_?h(_.rotor):0;l?p.acc+=((S-p.speed)/o-p.acc)*Math.min(1,o/.08):p.acc=0,p.speed=S}),e.t=n}let f=0,d=0;for(const p of t.spec.wheels){const g=r.rotors[p.rotor],_=_n(r.q,g.axis),S=_n(r.q,p.center),M=we(r.x,S),b=Math.sqrt(Math.max(0,1-_.z*_.z));if(M.z-p.radius*b>gy)continue;const E=Rt(0,0,-p.radius),v=we(r.v,We(e.w,we(S,E))),y=ve(We(_,E),g.spin);f+=b*Math.hypot(v.x,v.y),d+=b*Math.hypot(v.x+y.x,v.y+y.y)}const u=Math.max(1,t.spec.wheels.length),m=$n(f/u/sl),x=$n((d/u-dy)/py);e.gain.gain.setTargetAtTime(hy*Math.min(1.2,m**.7+.6*x),s,a),e.src.playbackRate.setTargetAtTime(.6+.6*m+.3*x,s,a),e.lp.frequency.setTargetAtTime(Xu+_y*x,s,a),e.motors.forEach((p,g)=>{const _=c[g];if(!_){p.gain.gain.setTargetAtTime(0,s,a);return}const S=r.rotors[_.rotor],M=Math.abs(S.spin)*S.gear/nl,b=M*il;p.osc.frequency.setTargetAtTime(Math.max(1,Math.min(Wu/il,M)),s,a),p.grit.playbackRate.setTargetAtTime(.5+1.5*$n(p.speed/sl),s,a);const E=$n(Math.abs(p.acc)/my);p.gain.gain.setTargetAtTime(cy*(.25*$n(p.speed/sl)+E)*rl(b,60,200),s,a)}),this.place(e.pan,r.x,s)}place(t,e,n){t.positionX.setTargetAtTime(e.x,n,.02),t.positionY.setTargetAtTime(e.y,n,.02),t.positionZ.setTargetAtTime(e.z,n,.02)}hit(t){const e=this.ctx;if(!e||e.state!=="running"||t.E<fc)return;const n=e.currentTime,s=wy(t.E);if(n-this.last.at<My&&s<=this.last.L||this.playing>=xy&&s<.5)return;this.last={at:n,L:s};const r=Ey(t.part,t.mat),a=this.hits.get(r);let o=Math.floor(Math.random()*a.length);o===this.lastVariant.get(r)&&(o=(o+1)%a.length),this.lastVariant.set(r,o);const l=this.panner(e);l.positionX.value=t.p[0],l.positionY.value=t.p[1],l.positionZ.value=t.p[2],l.connect(this.bus);const c=(1.1-yy[r]*s)*(.95+.1*Math.random()),h=[[a[o],ku*Sy[r]*(.12+.88*s**1.2),c]];s>.35&&h.push([this.thumps[o%this.thumps.length],ku*.9*by[r]*((s-.35)/.65)**1.5,.95]);let f=h.length;this.playing++;for(const[d,u,m]of h){const x=new AudioBufferSourceNode(e,{buffer:d,playbackRate:m}),p=new GainNode(e,{gain:u});x.connect(p).connect(l),x.onended=()=>{p.disconnect(),--f===0&&(l.disconnect(),this.playing--)},x.start(n)}}}function Ry(i,t){const e=document.getElementById("sound-ctl"),n=document.getElementById("mute"),s=document.getElementById("vol"),r=s.querySelector(".track"),a=s.querySelector(".fill"),o=s.querySelector(".knob"),l=()=>{const d=`${(100*i.volume).toFixed(1)}%`;n.setAttribute("aria-pressed",String(i.muted)),e.classList.toggle("muted",i.muted),e.classList.toggle("silent",i.volume===0),a.style.height=d,o.style.bottom=d,s.setAttribute("aria-valuenow",String(Math.round(100*i.volume)))};n.addEventListener("mousedown",d=>d.preventDefault()),n.addEventListener("click",t);const c=d=>{const u=r.getBoundingClientRect();i.setVolume((u.bottom-d)/u.height),i.muted&&i.volume>0&&t(),l()};let h=null;s.addEventListener("pointerdown",d=>{d.preventDefault(),h=d.pointerId,s.setPointerCapture(d.pointerId),e.classList.add("dragging"),c(d.clientY)}),s.addEventListener("pointermove",d=>{d.pointerId===h&&c(d.clientY)});const f=d=>{d.pointerId===h&&(h=null,e.classList.remove("dragging"))};return s.addEventListener("pointerup",f),s.addEventListener("pointercancel",f),s.addEventListener("lostpointercapture",f),l(),l}function Cy(i){if(!i)return"";const t=i.search(/[.:;](\s|$)/),e=(t<0?i:i.slice(0,t)).replace(/\s*\([^)]*\)/g,"").trim();return e?`${e}.`:""}function Py(i){return Object.entries(i).map(([t,e])=>({id:t.split("/").pop().replace(/\.json$/,""),name:e.name,blurb:Cy(e.description)})).sort((t,e)=>t.id<e.id?-1:t.id>e.id?1:0)}const xd=100,Md=2e3,ol=50,Sd="roborsim2.failsafeMs";function Dy(){const i=Number.parseFloat(localStorage.getItem(Sd)??"");return Number.isFinite(i)&&i>=xd&&i<=Md?i:null}const ll=.1,ur=["resume","player","opponent","driver","restart","hulls","volume","mute","failsafe","calibrate","controls"],Ly={resume:"Resume",player:"Your robot",opponent:"Opponent",driver:"Opponent driver",restart:"Restart",hulls:"Collision shapes",volume:"Volume",mute:"Sound",failsafe:"Receiver failsafe",calibrate:"Transmitter setup",controls:"Controls"},Iy={driver:"O",restart:"R",hulls:"H",mute:"M",calibrate:"C",controls:"K"},qu=new Set(["player","opponent","driver","hulls","volume","mute","failsafe"]),da=(i,t)=>(i%t+t)%t,Ny={good:"The AI drives as real drivers do, reacting 150 ms late. T sets how patient it is.",max:"The AI reacts at once, leads your motion and takes every opening."};class Uy{open=!1;page="main";sel=0;onOpenChange=()=>{};host;constructor(t){this.host=t}get row(){return ur[this.sel]}setOpen(t){t!==this.open&&(this.open=t,this.page="main",this.onOpenChange(t))}toggle(){this.setOpen(!this.open)}move(t){this.page==="main"&&(this.sel=da(this.sel+t,ur.length))}select(t){const e=ur.indexOf(t);e>=0&&(this.sel=e)}key(t){if(t==="Escape")return this.open?this.page==="controls"?this.page="main":this.setOpen(!1):this.setOpen(!0),!0;if(!this.open)return!1;if(this.page==="controls")return t==="Enter"||t==="NumpadEnter"||t==="Space"||t==="Backspace"||t==="ArrowLeft"?(this.page="main",!0):!1;switch(t){case"ArrowUp":return this.move(-1),!0;case"ArrowDown":return this.move(1),!0;case"ArrowLeft":return this.change(this.row,-1),!0;case"ArrowRight":return this.change(this.row,1),!0;case"Enter":case"NumpadEnter":case"Space":return this.activate(this.row),!0}return!1}valued(t){return qu.has(t)}change(t,e){const n=this.host,[s,r]=n.names(),a=n.robots.map(o=>o.id);switch(t){case"player":{const o=a[da(a.indexOf(s)+e,a.length)];if(o===void 0||o===s)return;n.restart([o,r]);return}case"opponent":{const o=a[da(a.indexOf(r)+e,a.length)];o!==void 0&&o!==r&&n.restart([s,o]);return}case"driver":{const o=n.opponentOn()?Es.indexOf(n.opponentMode())+1:0,l=da(o+e,Es.length+1);if(l===0){n.setOpponentOn(!1);return}n.setOpponentMode(Es[l-1]),n.setOpponentOn(!0);return}case"hulls":n.toggleHulls();return;case"mute":n.toggleMute();return;case"volume":{const o=Math.max(0,Math.min(1,Math.round((n.volume()+e*ll)/ll)*ll));n.setVolume(o),n.muted()&&o>0&&e>0&&n.toggleMute();return}case"failsafe":{const o=Math.max(xd,Math.min(Md,Math.round((n.failsafeMs()+e*ol)/ol)*ol));o!==n.failsafeMs()&&n.setFailsafeMs(o);return}}}activate(t){switch(t){case"resume":this.setOpen(!1);return;case"restart":this.host.restart(null),this.setOpen(!1);return;case"calibrate":this.host.calibrate(),this.setOpen(!1);return;case"controls":this.page="controls";return;case"volume":return;default:qu.has(t)&&this.change(t,1)}}label(t){return Ly[t]}shortcut(t){return Iy[t]??""}value(t){const e=this.host,n=s=>e.robots.find(r=>r.id===s)?.name??s;switch(t){case"player":return n(e.names()[0]);case"opponent":return n(e.names()[1]);case"driver":return e.opponentOn()?lc[e.opponentMode()]:"off";case"hulls":return e.hulls()?"on":"off";case"volume":return`${Math.round(100*e.volume())} %`;case"mute":return e.muted()?"muted":"on";case"failsafe":return`${Math.round(e.failsafeMs())} ms`;default:return""}}note(t){const e=this.host,n=s=>e.robots.find(r=>r.id===s)?.blurb??"";switch(t){case"player":return n(e.names()[0]);case"opponent":return n(e.names()[1]);case"driver":return`${e.opponentOn()?Ny[e.opponentMode()]:"The opponent sits still."} It is held while this menu is open.`;case"restart":return"Start the match again with the same robots.";case"hulls":return"Draw the physics' collision shapes instead of the CAD.";case"failsafe":return"Set it to your receiver's failsafe time: with no input for this long, your channels go to 0.";case"calibrate":return"Choose and calibrate the transmitter.";default:return""}}}const Fy=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Oy(i,t,e){const n=e==="INPUT"||e==="SELECT"||e==="TEXTAREA";if(!i.open&&t!=="Escape"&&n)return{used:!1,prevent:!1};const s=i.key(t),r=t==="Space"||t==="Enter"||t==="NumpadEnter"||t.startsWith("Arrow");return{used:s,prevent:s||i.open&&r}}function zy(i){const{input:t,sound:e}=i;let n=Dy();n!==null&&i.send({type:"failsafe",ms:n});const s=new Uy({robots:Py(i.files),names:i.names,restart:i.restart,opponentOn:()=>t.opponentOn,setOpponentOn:d=>{t.opponentOn=d},opponentMode:()=>t.opponentMode,setOpponentMode:d=>{t.opponentMode=d},hulls:i.hulls,toggleHulls:()=>{t.hullToggle=!0},volume:()=>e.volume,setVolume:d=>{e.setVolume(d),i.showSound()},muted:()=>e.muted,toggleMute:()=>{t.muteToggle=!0},failsafeMs:()=>n??i.defaultFailsafeMs,setFailsafeMs:d=>{n=d,localStorage.setItem(Sd,String(d)),i.send({type:"failsafe",ms:d})},calibrate:()=>{i.cal.visible||i.cal.toggle()}}),r=document.getElementById("menu"),a=document.querySelector("#keys table")?.outerHTML??"";let o="",l="";const c=()=>{s.page==="controls"?r.innerHTML=`<div class="box panel"><h1>Controls</h1><div class="keylist">${a}</div><div class="row sel" data-act="back"><span class="label">Back</span></div></div>`:r.innerHTML='<div class="box panel"><h1>RoborSim2</h1>'+ur.map(d=>`<div class="row" data-row="${d}"><span class="label">${Fy(s.label(d))}</span>`+(s.valued(d)?'<span class="value"><b data-d="-1">&#9664;</b><span></span><b data-d="1">&#9654;</b></span>':"")+(s.shortcut(d)?`<kbd>${s.shortcut(d)}</kbd>`:"")+"</div>").join("")+'<div class="note"></div><div class="hint">&#8593; &#8595; choose &#183; &#9664; &#9654; change &#183; Enter select &#183; Esc close</div></div>',o=s.page,l=""},h=()=>{if(!s.open||(o!==s.page&&c(),s.page!=="main"))return;const d=ur.map(u=>s.value(u)).join("|")+`|${s.sel}|${s.note(s.row)}`;if(d!==l){l=d;for(const u of r.querySelectorAll(".row")){const m=u.dataset.row;u.classList.toggle("sel",m===s.row);const x=u.querySelector(".value > span");x&&(x.textContent=s.value(m))}r.querySelector(".note").textContent=s.note(s.row)}},f=()=>{s.open&&(h(),requestAnimationFrame(f))};return s.onOpenChange=d=>{d&&document.activeElement?.blur?.(),t.setMenuOpen(d),r.hidden=!d,o="",d&&(h(),requestAnimationFrame(f))},addEventListener("keydown",d=>{if(d.code==="Escape"&&d.repeat){d.preventDefault();return}const u=Oy(s,d.code,d.target?.tagName);u.prevent&&d.preventDefault(),u.used&&h()}),r.addEventListener("mousedown",d=>d.preventDefault()),r.addEventListener("mousemove",d=>{const u=d.target.closest("[data-row]");u&&s.row!==u.dataset.row&&(s.select(u.dataset.row),h())}),r.addEventListener("click",d=>{const u=d.target;if(u===r){s.setOpen(!1);return}if(u.closest("[data-act=back]")){s.page="main",h();return}const m=u.closest("[data-row]");if(!m)return;const x=m.dataset.row;s.select(x);const p=u.closest("[data-d]");p?s.change(x,Number(p.dataset.d)):s.activate(x),h()}),s}const By=500;function ky(i,t,e=0){if(!i.length)return null;let n=i.length-1;for(;n>0&&i[n].wall>t;)n--;const s=Math.min(n+1,i.length-1),r=i[n],a=i[s],o=a.wall>r.wall?Math.min(1,Math.max(0,(t-r.wall)/(a.wall-r.wall))):0,l=n===s?Math.min(e,Math.max(0,t-r.wall)):0;return{i:n,j:s,k:o,ahead:l}}const Hy=.5,Gy=.1,Vy=.2,Wy=40,Xy=.02,qy=50,Yy=4,Yu=i=>{const t=[...i].sort((n,s)=>n-s),e=t.length>>1;return t.length%2?t[e]:(t[e-1]+t[e])/2};class $y{level=NaN;spread=0;late=0;delay=0;lastStamp=NaN;lastFrame=NaN;seed=[];waited=!1;margin;constructor(t=Hy){this.margin=t}heard(t,e){if(this.late=this.late?.9*this.late+.1*(e-t):e-t,Number.isFinite(this.lastStamp)&&this.waited){this.waited=!1;const n=e-this.lastStamp;if(Number.isFinite(this.level)){const s=3*Math.max(this.spread,.5),r=Math.max(-s,Math.min(s,n-this.level));this.level+=.1*r,this.spread+=.1*(Math.abs(r)-this.spread)}else if(this.seed.push(n)===Yy){const s=Yu(this.seed);this.spread=Yu(this.seed.map(r=>Math.abs(r-s))),this.level=s,this.seed=[]}}this.lastStamp=t}get target(){return this.level+this.margin*this.spread}at(t,e){this.waited=!0;const n=this.target;let s=t-e;if(Number.isFinite(n)&&Number.isFinite(this.lastFrame)){const a=Math.min(50,Math.max(0,t-this.lastFrame)),o=Math.min(Vy,Math.max(Xy,(this.delay-n)/Wy))*a;s=Math.min(this.delay+Gy*a,Math.max(this.delay-o,n)),s>n+qy&&(s=Math.max(n,t-e))}this.lastFrame=t;const r=Math.min(t-s,e);return this.delay=t-r,r}restart(){this.level=NaN,this.spread=0,this.late=0,this.delay=0,this.seed=[],this.lastStamp=NaN,this.lastFrame=NaN,this.waited=!1}}function Ky(i,t,e){let[n,s,r,a]=t,o=i[0]*n+i[1]*s+i[2]*r+i[3]*a;o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e,c=e;if(o<.9995){const d=Math.acos(o),u=Math.sin(d);l=Math.sin((1-e)*d)/u,c=Math.sin(e*d)/u}const h=[l*i[0]+c*n,l*i[1]+c*s,l*i[2]+c*r,l*i[3]+c*a],f=Math.hypot(...h);return[h[0]/f,h[1]/f,h[2]/f,h[3]/f]}function Zy(i,t,e,n,s=0){const r=(o,l)=>o+(l-o)*e,a=[r(i.v[0],t.v[0]),r(i.v[1],t.v[1]),r(i.v[2],t.v[2])];return{x:[r(i.x[0],t.x[0])+a[0]*s,r(i.x[1],t.x[1])+a[1]*s,r(i.x[2],t.x[2])+a[2]*s],q:Ky(i.q,t.q,e),v:a,angles:i.angles.map((o,l)=>o+.5*(i.spins[l]+t.spins[l])*e*n+r(i.spins[l],t.spins[l])*s),spins:i.spins.map((o,l)=>r(o,t.spins[l])),V:r(i.V,t.V)}}var Jy=["whopper","crawlspace"];const yd=Object.assign({"../../robots/crawlspace.json":Zd,"../../robots/flapjack.json":l0,"../../robots/whopper.json":x0}),Qy=i=>Object.entries(yd).find(([t])=>t.endsWith(`/${i}.json`))[1],bd=Object.fromEntries(Object.entries(yd).filter(([i])=>Jy.includes(i.split("/").pop().replace(/\.json$/,"")))),vi=new Fx({antialias:!1});vi.setPixelRatio(Math.min(2,devicePixelRatio));document.getElementById("view").appendChild(vi.domElement);const xi=new Ec;xi.background=fd;const pi=new Rn(45,1,.01,50);pi.up.set(0,0,1);pi.position.set(2.75,-1.05,1.55);const zc=new zx(pi,vi.domElement);zc.target.set(0,.05,0);zc.update();iS(so);xi.add(sS(so));const Ed=new LS(so);xi.add(Ed.group);const fr=new xS(so.size/2);xi.add(fr.group);const mi=new aS(vi),Qa=new oS(vi,xi);Qa.setLight(Ee.uDirDir.value[0]);const Bc=new NS(vi),wd="roborsim2.video";let Li=Math.max(0,fi.findIndex(i=>i.name===localStorage.getItem(wd)));mi.setMode(fi[Li]);const Ad=new Worker(new URL("/RoborSim2-play/assets/simworker-Cxg-qHG_.js",import.meta.url),{type:"module"}),kc=i=>Ad.postMessage(i);let zi=null;const Bi=new Ty;let Td=0;const An=[],ws=new $y;let $u=0,dr=0;const hr=new Map;let oo=null;const ki=[];Ad.onmessage=i=>{if(i.data.epoch!==Td)return;if(i.data.type==="error"){oo=i.data,console.error(`physics stopped: ${i.data.message} (hit seed ${i.data.seed})`);return}ws.heard(i.data.wall,performance.timeOrigin+performance.now()),An.push(i.data),An.length>256&&An.shift();const t=hr.get(i.data.inputSeq);t!==void 0&&(dr=dr?.95*dr+.05*(performance.now()-t):performance.now()-t),zi=i.data;for(const e of i.data.fx)ki.push(e),ki.length>64&&ki.shift(),Bi.hit(e)};let Tn=["whopper","crawlspace"],As=[],pr=!1;function Rd(){for(const i of As)xi.remove(i.view.group),i.view.group.traverse(t=>{t instanceof xe&&t.geometry.dispose()});Qa.clear(),As=Tn.map((i,t)=>{const e=Qy(i),n=new W1(aM(e,fM)),s={x:Ht(e.cog[0]),y:Ht(e.cog[1]),z:Ht(e.cog[2])},r=new eS(n,t===0?4161471:12540479,i,s);return r.setShowHulls(pr),xi.add(r.group),Qa.add(r.group),{robot:n,view:r,file:e}})}Rd();function La(i){i&&Rd(),zi=null,oo=null,An.length=0,ws.restart(),fr.clear(),ki.length=0,kc({type:"reset",names:Tn,epoch:++Td})}let pa=0;function jy(i,t){const e=i.body;e.x={x:t.x[0],y:t.x[1],z:t.x[2]},e.q={x:t.q[0],y:t.q[1],z:t.q[2],w:t.q[3]},e.v={x:t.v[0],y:t.v[1],z:t.v[2]},e.rotors.forEach((n,s)=>{n.angle=t.angles[s],n.spin=t.spins[s]}),i.last.V=t.V}const le=new MM,dc=new wM(document.getElementById("cal"),le),Ia=document.getElementById("debug"),Ku=document.getElementById("keys"),Cd=Ry(Bi,()=>{le.muteToggle=!0});zy({files:bd,input:le,sound:Bi,showSound:Cd,send:kc,cal:dc,defaultFailsafeMs:By,names:()=>Tn,hulls:()=>pr,restart:i=>{i&&(Tn=i),La(!!i)}});function Hc(){const i=innerWidth,t=innerHeight;vi.setSize(i,t),pi.aspect=i/t,pi.updateProjectionMatrix();const e=vi.getDrawingBufferSize(new Ft);mi.setSize(e.x,e.y),Bc.resize(mi.w,mi.h)}addEventListener("resize",Hc);Hc();let pc=[0,0,0],Pd="keyboard",Dd="keyboard",Zu="";function Ld(i){const t=le.commands(),e=`${t.cmd.join()},${le.opponentDrives},${le.opponentMode},${le.opponentTempo}`;Dd=t.status,!(!i&&e===Zu)&&(pc=t.cmd,Pd=t.source,Zu=e,hr.set(++$u,performance.now()),hr.size>512&&hr.delete(hr.keys().next().value),kc({type:"input",cmd:pc,opponentOn:le.opponentDrives,opponentMode:le.opponentMode,opponentTempo:le.opponentTempo,seq:$u}))}setInterval(()=>Ld(!1),4);let mc=60,cl=performance.now(),Na=0,Ua="",Ju=0,hl=1,ul=null;function Id(i){mc=.95*mc+.05*(1e3/Math.max(1,i-cl));const t=Math.min(.05,Math.max(0,i-cl)/1e3);if(cl=i,fr.update(t),Ed.update(i/1e3,pi),le.swapRequested&&(le.swapRequested=!1,Tn=[Tn[1],Tn[0]],La(!0)),le.cycleRequested){le.cycleRequested=!1;const s=Object.keys(bd).map(a=>a.split("/").pop().replace(/\.json$/,"")).sort(),r=s[(s.indexOf(Tn[1])+1)%s.length];r&&r!==Tn[1]&&(Tn=[Tn[0],r],La(!0))}if(le.resetRequested&&(le.resetRequested=!1,La(!1)),le.calToggle&&(le.calToggle=!1,dc.toggle()),le.hullToggle){le.hullToggle=!1,pr=!pr;for(const s of As)s.view.setShowHulls(pr)}le.infoToggle&&(le.infoToggle=!1,Ia.hidden=!Ia.hidden),le.keysToggle&&(le.keysToggle=!1,Ku.hidden=!Ku.hidden),le.videoToggle&&(le.videoToggle=!1,Li=(Li+1)%fi.length,localStorage.setItem(wd,fi[Li].name),mi.setMode(fi[Li]),Hc(),Ua=`Video: ${fi[Li].name}`,Na=i+2500),le.muteToggle&&(le.muteToggle=!1,Bi.toggleMute(),Cd(),Ua=Bi.muted?"Sound: off":"Sound: on",Na=i+2500),Ld(!0);const e=le.pad()?"transmitter":"keyboard";ul&&e!==ul&&(Ua=e==="transmitter"?"Transmitter":"Keyboard",Na=i+2500),ul=e;const n=An.length?ky(An,ws.at(performance.timeOrigin+i,An[An.length-1].wall)):null;if(n){const s=An[n.i],r=An[n.j],a=zi?.ratio??1,o=t*a;pa=s.time+n.k*(r.time-s.time)+n.ahead/1e3*a,As.forEach((l,c)=>{jy(l.robot,Zy(s.robots[c],r.robots[c],n.k,r.time-s.time,n.ahead/1e3*a)),l.view.sync(o)}),n.i>1&&An.splice(0,n.i-1);for(let l=0;l<ki.length;){const c=ki[l];if(c.t>pa){l++;continue}ki.splice(l,1),c.t>pa-.1&&fr.hit(c)}}zc.update(),Qa.update(),tb(i),mi.render(xi,pi,Bc.texture,fr.overlay),Bi.update(pi,As.map(s=>s.robot),pa),dc.update(),Ia.hidden||eb(),requestAnimationFrame(Id)}function tb(i){zi?.slow&&(Ju=i+1500),hl+=((zi?.ratio??1)-hl)*.05;const t=Dd==="lost: failsafe"||!!zi?.failsafe;Bc.draw({banner:Ua,bannerAlpha:Math.max(0,Math.min(1,(Na-i)/500)),warning:oo?"Physics stopped: press R":t&&i%1e3<700?"Transmitter lost: failsafe":"",slow:i<Ju?Math.round(hl*100):null})}function eb(){const i=(o,l)=>`<div class="row"><span>${o}</span><span>${l}</span></div>`,[t,e]=As,n=o=>{const l=o.spec.weapon?.rotor;return l===void 0?"none":`${(o.body.rotors[l].spin*60/(2*Math.PI)).toFixed(0)} rpm`},s=o=>Math.hypot(o.body.v.x,o.body.v.y).toFixed(2),r=zi,a=e.file.weapon?.kind!=="vertical";Ia.innerHTML="<h1>RoborSim2 · info</h1>"+i("You",`${t.file.name} (P swaps)`)+i("Input",Pd)+i("Channels L / R / W",pc.map(o=>o.toFixed(2)).join(" / "))+i("Speed",`${s(t.robot)} m/s`)+i("Weapon",n(t.robot))+i("Battery",`${t.robot.last.V.toFixed(1)} V`)+i("Opponent",`${e.file.name} (${le.opponentOn?`AI, ${lc[le.opponentMode]}${a?`, ${vu(le.opponentTempo)}`:""}: ${r?.opponentState??""}`:`still; AI on O, ${lc[le.opponentMode]} (G)${a?`, ${vu(le.opponentTempo)} (T)`:""}`}), ${s(e.robot)} m/s`)+i("Weapon hits found",String(r?.hits??0))+i("Hits applied",r?.reference?String(r.applied):"none (no reference set)")+i("Sim speed",`${((r?.ratio??0)*100).toFixed(0)} % of real time`)+i("Physics step",`${(r?.stepUs??0).toFixed(0)} us`)+i("Input lag",`${dr.toFixed(1)} ms to the physics, ${(dr+Math.max(0,(oo?ws.target:ws.delay)-ws.late)).toFixed(1)} ms to the picture's state`)+i("Frame rate",`${mc.toFixed(0)} fps`)+i("Video",`${fi[Li].name}, ${mi.w} x ${mi.h}`)+i("Sound",Bi.status)+(r?.reference?`<div class="note">Hits on bodies and wheels draw on ${r.reference.toLocaleString()} real NHRL hits (PHYSICS.md section 8); blade on blade is pure physics.</div>`:'<div class="note">Blade-on-blade hits are applied (pure physics). Hits on bodies and wheels are found but not applied in this web version.</div>')}requestAnimationFrame(Id);
