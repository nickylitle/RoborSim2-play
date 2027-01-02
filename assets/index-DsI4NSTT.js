(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const T0="Crawlspace",A0=3,R0="An invented 3 lb horizontal midcutter: not a real robot (its name matches no NHRL robot) and it has no CAD. It is modelled in code, tools/crawlspace.ts, and every value marked 'model' is computed from that model's parts (tools/model2mesh.ts prints them; src/robots/crawlspace.test.ts checks this file against them). 'designed' values are the model's own choices. The style is that of the NHRL's 3 lb horizontals, Caldera and Spartan above all (owner, 2026-12-26): a wide, flat (50 mm), faceted chassis of two identical carbon plates on a black printed core, its front edge an arc round the blade's sweep with a U back from it round the weapon motor, lime green TPU guards round the wheels and bumpers on the nose; 2WD on 50 mm urethane wheels in notches behind the guards; and top and bottom a machined V of 7075 arms, its round roots nested in the plates, holding the weapon's fixed shaft 157 mm ahead. The robot is the same top and bottom, so it drives either way up. An 8 in two-tooth AR500 bar, swept and windowed, spins on a 7075 hub with its pulley on the clamp, driven by a level belt from one BadAss 2315; 6S. Its skids are the nuts on the weapon shaft's two ends.",C0={v:1.3529,src:"model",note:"the model's parts: densities times volumes (printed TPU core 89 g at 50 % solid; two 2 mm carbon plates 40 g each; wheel guards 17 g and nose bumpers 8 g each at 55 % solid; two milled 5 mm 7075 arm Vs 80 g each; 8 in AR500 bar 365 g) and catalogue masses (two Repeat Compact gearmotors 42 g each, BadAss 2315 75.2 g, CNHL 6S 650 mAh pack 125 g). 8 g under 3 lb; no glue beyond the listed items"},P0=[{v:.07262,src:"model",note:"73 mm ahead of the axle: 46 % of the weight on the skid nut, 54 % on the wheels"},{v:28e-6,src:"model"},{v:.02441,src:"model",note:"the chassis is symmetric about 25 mm, the axle's height; the motor and its mount sit a little below it"}],L0={xx:{v:.0016817,src:"model",note:"roll, about the COG, the bar and wheels counted as solid bodies"},yy:{v:.0097458,src:"model",note:"pitch"},zz:{v:.011101,src:"model",note:"yaw"},xy:{v:-3391e-9,src:"model"},xz:{v:-8347e-8,src:"model"},yz:{v:1563e-9,src:"model"}},D0={cells:{v:6,src:"catalogue",note:"CNHL MiniStar 6S 650 mAh 70C (chinahobbyline.com, read 2026-12-18): 125 g, 61 x 40 x 31 mm"},vCell:{v:4,src:"assumed",note:"a charged LiPo under light load, as the other robots"},R:null,capacity:{v:.65,src:"catalogue",note:"R from the class's pack law (PHYSICS.md 12.34)"}},I0={motor:{kv:{v:2300,src:"catalogue",note:"Repeat Robotics Compact 1806 Mk2 gearmotor (palmbeachbots.com listing, read 2026-12-18)"},R:{v:.15,src:"catalogue",note:"an 1806 2300 KV motor's resistance as FingerTech lists it for its FT1806 2300KV (robotshop.com, read 2026-12-18); Repeat lists none"},I0:{v:.5,src:"assumed",note:"no-load current; not listed (as flapjack.json)"},rotorJ:{v:89e-8,src:"computed",note:"the bell as a thin ring: about 8 g of the 26 g motor between 9.5 and 11.5 mm, m (ro^2 + ri^2) / 2 (8 g assumed)"}},gear:{v:22.6,src:"catalogue",note:"Repeat Compact 1806 Mk2, 22.6:1"},eta:{v:.85,src:"assumed",note:"two-stage planetary"},esc:{mode:"brake",Imax:null},wheelJ:{v:1092e-8,src:"model",note:"one wheel: a cast 30A urethane tyre, 50 x 34 x 18 mm, on a printed TPU hub at half fill"},wheels:[{side:"left",center:[0,{v:.071,src:"designed",note:"wheel centres 142 mm apart, in notches at the chassis's sides, each behind a guard 4 mm outside it"},{v:.025,src:"designed"}],radius:{v:.025,src:"designed",note:"50 mm cast urethane wheels, 7 mm proud of the plates, level with the nuts on the weapon shaft's ends: it drives either way up"},width:{v:.018,src:"designed"},tire:"urethane-30A",crr:{v:.03,src:"assumed"}},{side:"right",center:[0,{v:-.071,src:"designed"},{v:.025,src:"designed"}],radius:{v:.025,src:"designed"},width:{v:.018,src:"designed"},tire:"urethane-30A",crr:{v:.03,src:"assumed"}}]},N0=[{point:[{v:.157,src:"designed",note:"the hardened M8 nut on the weapon shaft's bottom end, under the bottom arms' nose, 157 mm ahead of the axle (its twin on top is the skid upside down)"},0,0],material:"steel"}],F0=[{shape:{prism:{axis:"z",poly:[[-.0619,-.03534],[-.05287,-.0665],[-.04038,-.08786],[-.0295,-.0895],[-.0295,.0895],[-.04038,.08786],[-.05287,.0665],[-.0619,.03534]],lo:.007,hi:.043}},material:"tpu",paint:"#26262a",note:"the body behind the wheels, with the guards' rear ends: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 1.3 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[-.0295,-.057],[.0295,-.057],[.0295,.057],[-.0295,.057]],lo:.007,hi:.043}},material:"tpu",paint:"#26262a",note:"the body between the wheels: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.0 mm at most, reaches 13.7 mm past it"},{shape:{prism:{axis:"z",poly:[[.0295,0],[.05045,.0185],[.0642,.05604],[.06116,.07024],[.04893,.08638],[.04617,.08834],[.04294,.08937],[.0295,.0895]],lo:.007,hi:.043}},material:"tpu",paint:"#26262a",note:"the left shoulder ahead of the wheel, with the guard's front end: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.4 mm at most, reaches 14.8 mm past it"},{shape:{prism:{axis:"z",poly:[[-.0295,.084],[.0295,.084],[.0295,.0895],[-.0295,.0895]],lo:.007,hi:.043}},material:"tpu",paint:"#96ff14",note:"the left wheel guard past the wheel: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.0 mm at most, reaches 0.2 mm past it"},{shape:{prism:{axis:"z",poly:[[.0295,-.0895],[.04294,-.08937],[.04617,-.08834],[.04893,-.08638],[.06116,-.07024],[.0642,-.05604],[.05045,-.0185],[.0295,0]],lo:.007,hi:.043}},material:"tpu",paint:"#26262a",note:"the right shoulder ahead of the wheel, with the guard's front end: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.4 mm at most, reaches 14.8 mm past it"},{shape:{prism:{axis:"z",poly:[[-.0295,-.0895],[.0295,-.0895],[.0295,-.084],[-.0295,-.084]],lo:.007,hi:.043}},material:"tpu",paint:"#96ff14",note:"the right wheel guard past the wheel: z 7 to 43 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.0 mm at most, reaches 0.2 mm past it"},{shape:{prism:{axis:"z",poly:[[.0355,.0465],[.04225,.03481],[.15444,-.01121],[.16275,-.00996],[.16799,.00339],[.16275,.00996],[.052,.05966],[.04225,.05819]],lo:.004,hi:.009}},material:"aluminium",paint:"#63676e",note:"the bottom arms' left leg: z 4 to 9 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.5 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.0355,-.0465],[.04225,-.05819],[.052,-.05966],[.16275,-.00996],[.16799,.00339],[.16275,.00996],[.15444,.01121],[.04225,-.03481]],lo:.004,hi:.009}},material:"aluminium",paint:"#63676e",note:"the bottom arms' right leg: z 4 to 9 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.5 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.15186,-.03413],[.17163,-.03235],[.18443,-.02253],[.19157,-.00807],[.18994,.01323],[.17638,.02974],[.16653,.0342],[.15186,.03413]],lo:.0022,hi:.015}},material:"tpu",paint:"#96ff14",note:"the bottom nose bumper, the arms' nose inside it filled: z 2.2 to 15 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.0 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.0355,.0465],[.04225,.03481],[.15444,-.01121],[.16275,-.00996],[.16799,.00339],[.16275,.00996],[.052,.05966],[.04225,.05819]],lo:.041,hi:.046}},material:"aluminium",paint:"#63676e",note:"the top arms' left leg: z 41 to 46 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.5 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.0355,-.0465],[.04225,-.05819],[.052,-.05966],[.16275,-.00996],[.16799,.00339],[.16275,.00996],[.15444,.01121],[.04225,-.03481]],lo:.041,hi:.046}},material:"aluminium",paint:"#63676e",note:"the top arms' right leg: z 41 to 46 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.5 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.15186,-.03413],[.17163,-.03235],[.18443,-.02253],[.19157,-.00807],[.18994,.01323],[.17638,.02974],[.16653,.0342],[.15186,.03413]],lo:.035,hi:.0478}},material:"tpu",paint:"#96ff14",note:"the top nose bumper, the arms' nose inside it filled: z 35 to 47.8 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 2.0 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"z",poly:[[.1505,-.00375],[.157,-.00751],[.1635,-.00375],[.1635,.00375],[.157,.00751],[.1505,.00375]],lo:.046,hi:.05}},material:"steel",paint:"#adb0b8",note:"the top shaft nut (the skid upside down): z 46 to 50 mm (tools/crawlspace.ts crawlspaceHulls); cuts into the part 0.0 mm at most, reaches 0.0 mm past it"}],U0={axis:[0,0,{v:1,src:"designed",note:"spins counter-clockwise seen from above: at the front of its sweep the bar moves left"}],center:[{v:.157,src:"designed",note:"the arms' noses: the bar's sweep clears the chassis's front, an arc round it, by 6 mm"},0,{v:.025675,src:"designed",note:"the bar's mid-thickness, its underside 22.5 mm up"}],J:{v:.001248,src:"model",note:"about the axle: the 1/4 in AR500 bar (365 g), the 7075 lower hub, clamp plate and pulley, six M4 screws, the two 608 bearings' outer races counted whole"},motor:{kv:{v:1110,src:"wiki",note:"BadAss 2315 1110 KV: the weapon motor the NHRL wiki lists for Pinevictus on 6S (FACTS 5)"},R:{v:.071,src:"computed",note:"from the 1800 KV's catalogue 0.027 ohm (whopper.json) by the winding law for one frame, R in proportion to 1/kV^2; datasheet value wanted"},I0:{v:1.22,src:"computed",note:"from the 1800 KV's catalogue 1.98 A at 10 V, in proportion to kV (the same loss torque); datasheet value wanted"},rotorJ:{v:59e-7,src:"computed",note:"rotor about 35 g of the 75.2 g at about 13 mm (whopper.json's estimate for the same frame)"}},gear:{v:2.2857,src:"designed",note:"32T on the hub over a 14T motor pulley, HTD 3M, on a 318-3M-6 belt (centres 124.2 mm)"},motors:{v:1,src:"designed"},eta:{v:.95,src:"assumed",note:"belt"},esc:{mode:"coast",Imax:null},drag:{c0:{v:.004,src:"assumed",note:"two sealed 608 bearings and the belt, N m"},c1:{v:1e-5,src:"assumed"},ka:{v:1813e-10,src:"computed",note:"air on the bar: each arm's section, 6.35 mm thick, moves edge-first, so the torque is rho Cd t omega^2 (R^4 - r0^4) / 4 with rho 1.2 kg/m^3, t 6.35 mm, R 101.6 mm, r0 30 mm (the clamp's edge); Cd 0.9 assumed for a blunt rectangle about 5 times as long along the flow as it is thick. 0.18 N m at 1000 rad/s"}},teeth:2,tipRadius:{v:.1016,src:"designed",note:"an 8 in (203 mm) bar (owner)"},thickness:{v:.00635,src:"designed",note:"1/4 in AR500"},kind:"horizontal",phase:{v:.267,src:"model",note:"each tooth's tip, the bar's farthest point at 101.6 mm, stands 26.8 mm ahead of the bar's centreline"},hulls:[{shape:{prism:{axis:"z",poly:[[.05726,-.0089],[.059,-.02681],[.157,-.033],[.25112,-.02445],[.25674,.0089],[.255,.02681],[.157,.033],[.06288,.02445]],lo:{v:.0225,src:"designed",note:"the bar's underside, 22.5 mm off the floor"},hi:.02885}},material:"steel",paint:"#337d0a",note:"the bar at rotor angle 0: its outline's convex hull thinned to 8 corners (tools/crawlspace.ts barHull): both tooth tips kept, the hollows of its flanks and the windows filled"},{shape:{disc:{axis:"z",center:[.157,0,.021],radius:.03108,thickness:.003,sides:8}},material:"aluminium",paint:"#63676e",note:"the lower hub's flange (30 mm radius), 19.5 to 22.5 mm, as an octagon reaching 31.1 mm at its corners"},{shape:{disc:{axis:"z",center:[.157,0,.0301],radius:.03108,thickness:.0025,sides:8}},material:"aluminium",paint:"#63676e",note:"the clamp plate (30 mm radius), 28.85 to 31.35 mm, as an octagon reaching 31.1 mm at its corners"},{shape:{disc:{axis:"z",center:[.157,0,.03543],radius:.01968,thickness:.00815,sides:8}},material:"aluminium",paint:"#63676e",note:"the pulley (19 mm radius), 31.35 to 39.5 mm, as an octagon reaching 19.7 mm at its corners"}]},O0={name:T0,weightClass:A0,description:R0,mass:C0,cog:P0,inertia:L0,battery:D0,drive:I0,skids:N0,hulls:F0,weapon:U0},z0="Flapjack",k0=3,B0="The owner's 3 lb horizontal undercutter (FACTS 5). 2WD at the back, the front on the blade's bolt as a steel skid.",H0={v:1.361,src:"owner",note:"FACTS 5"},G0=[{v:.0637,src:"CAD",note:"63.7 mm ahead of the wheel axle (owner, Dec 2026)"},0,{v:.023,src:"owner",note:"23 mm, marked confirm in FACTS 5"}],V0={xx:{v:.0034,src:"CAD",note:"roll, from a 3D model"},yy:{v:.00415,src:"CAD",note:"pitch, from a 3D model"},zz:{v:.005288,src:"owner",note:"yaw, component build-up"}},W0={cells:{v:6,src:"owner",note:"6S, marked confirm in FACTS 5"},vCell:{v:4,src:"assumed",note:"a charged LiPo under light load"},R:null,capacity:{v:.65,src:"owner",note:"6S 650 mAh, marked confirm in FACTS 5; R from the class's pack law (PHYSICS.md 12.34)"}},X0={motor:{kv:{v:2300,src:"owner",note:"Repeat Compact 1806 Mk2 (V2)"},R:{v:.15,src:"assumed",note:"1806-size outrunner, phase to phase; datasheet value wanted"},I0:{v:.5,src:"assumed",note:"no-load current; datasheet value wanted"},rotorJ:{v:5e-7,src:"assumed",note:"a ~5 g bell at ~10.5 mm radius. Through 22.6:1 this is about 0.5 kg of equivalent mass per side at the wheel: worth measuring"}},gear:{v:22.6,src:"owner",note:"Repeat Compact gearbox"},eta:{v:.85,src:"assumed",note:"two-stage planetary"},esc:{mode:"brake",Imax:null},wheelJ:{v:38e-7,src:"assumed",note:"15 g wheel and hub as a disc, r 22.5 mm"},wheels:[{side:"left",center:[0,{v:.104,src:"owner",note:"wheel centres about 208 mm apart"},.0225],radius:{v:.0225,src:"owner",note:"45 mm wheels"},width:{v:.01,src:"assumed"},tire:"urethane-cleated",crr:{v:.03,src:"assumed"}},{side:"right",center:[0,{v:-.104,src:"owner"},.0225],radius:{v:.0225,src:"owner"},width:{v:.01,src:"assumed"},tire:"urethane-cleated",crr:{v:.03,src:"assumed"}}]},q0=[{point:[{v:.1063,src:"owner",note:"the blade's bolt, 106.3 mm ahead of the axle"},0,0],material:"steel"}],$0=[{shape:{prism:{axis:"z",poly:[[-.008,-.089],[.099,-.089],[.147,0],[.099,.089],[-.008,.089]],lo:{v:.012,src:"assumed",note:"chassis bottom above the blade"},hi:{v:.04,src:"assumed",note:"chassis top"}}},material:"aluminium",note:"CAD bottom view (FACTS 5): rails 178 mm apart, V nose from 99 mm at the rails to its point at 147 mm, its flat back stops 8 mm behind the axle, where the rounded back plate (next hull) takes over. Heights and material assumed."},{shape:{prism:{axis:"y",poly:[[-.008,.04],[-.01336,.03893],[-.0179,.0359],[-.02093,.03136],[-.022,.026],[-.02093,.02064],[-.0179,.0161],[-.01336,.01307],[-.008,.012]],lo:-.089,hi:.089}},material:"aluminium",note:"the back plate, rounded top to bottom (FACTS 5): a half-round over the chassis's 28 mm height (12 to 40 mm, assumed), reaching 22 mm behind the axle"}],Y0={axis:[0,0,1],center:[.1063,0,.006],J:{v:76e-5,src:"owner",note:"marked confirm in FACTS 5"},motor:{kv:{v:1350,src:"owner",note:"2807 1350 KV"},R:{v:.05,src:"assumed"},I0:{v:1.2,src:"assumed"},rotorJ:{v:3e-6,src:"assumed",note:"2807 bell"}},gear:{v:2.4,src:"owner",note:"marked confirm in FACTS 5"},motors:{v:2,src:"owner",note:"two 2807 motors"},eta:{v:.95,src:"assumed",note:"belt"},esc:{mode:"coast",Imax:null},drag:{c0:{v:.005,src:"assumed"},c1:{v:1e-5,src:"assumed"},ka:{v:2e-8,src:"assumed",note:"about 0.03 N m at 12,000 rpm; to be fitted to coast-downs"}},teeth:2,tipRadius:{v:.095,src:"owner",note:"the 190 mm two-tooth bar (FACTS 5)"},thickness:{v:.00635,src:"owner"},kind:"undercutter",hulls:[{shape:{box:{center:[.1063,0,.006175],half:[.095,.015,.003175]}},material:"steel",note:"two-tooth bar, 190 x 30 x 6.35 mm, underside about 3 mm off the floor (FACTS 5)"}]},K0={name:z0,weightClass:k0,description:B0,mass:H0,cog:G0,inertia:V0,battery:W0,drive:X0,skids:q0,hulls:$0,weapon:Y0},Z0="Trapdoor",J0=3,Q0="An invented 3 lb beater bar bot: not a real robot (its name matches no NHRL robot) and it has no CAD. It is modelled in code, tools/trapdoor.ts, and every value marked 'model' is computed from that model's parts (tools/model2mesh.ts prints them; src/robots/trapdoor.test.ts checks this file against them). 'designed' values are the model's own choices. The style is that of the NHRL's 3 lb eggbeaters Lynx, Pinevictus and Eruption (owner, 2026-12-26): a one-piece steel loop 74 mm wide on an exposed fixed shaft, its belt pulley at one end; two white UHMW frames that rise into uprights with an open ear just under the beater's sweep; four belted wheels between the frames and blue printed side rails; a carbon top plate notched round the wheels; and a blue printed block at each front corner holding a steel fork. Upside down it lies on the ears and its rear wheels, and the spinning beater reaches 1.5 mm past that line, so it strikes the floor and throws the robot back over. One BadAss 2315 drives the beater; 6S.",j0={v:1.2748,src:"model",note:"the model's parts: densities times volumes (the 4140 loop 254 g, two 10 mm UHMW frames 111 g, two 2 mm carbon plates 103 g, rails and corner blocks 90 g at 55 and 60 % solid, forks 45 g) and catalogue masses (two Repeat Compact gearmotors 42 g each, BadAss 2315 75.2 g, CNHL 6S 650 mAh pack 125 g). 86 g under 3 lb"},tp=[{v:.02747,src:"model",note:"27 mm ahead of the midpoint between the axles: 77 % of the weight on the front wheels"},{v:-76e-5,src:"model",note:"the weapon motor and pulley on the left, the beater a little to the right"},{v:.02837,src:"model"}],ep={xx:{v:.0032324,src:"model",note:"roll, about the COG, the beater and wheels counted as solid bodies"},yy:{v:.0039224,src:"model",note:"pitch"},zz:{v:.0064442,src:"model",note:"yaw"},xy:{v:7379e-8,src:"model"},xz:{v:-3079e-7,src:"model"},yz:{v:1829e-8,src:"model"}},np={cells:{v:6,src:"catalogue",note:"CNHL MiniStar 6S 650 mAh 70C (chinahobbyline.com, read 2026-12-18): 125 g, 61 x 40 x 31 mm"},vCell:{v:4,src:"assumed",note:"a charged LiPo under light load, as the other robots"},R:null,capacity:{v:.65,src:"catalogue",note:"R from the class's pack law (PHYSICS.md 12.34)"}},ip={motor:{kv:{v:2300,src:"catalogue",note:"Repeat Robotics Compact 1806 Mk2 gearmotor (palmbeachbots.com listing, read 2026-12-18)"},R:{v:.15,src:"catalogue",note:"an 1806 2300 KV motor's resistance as FingerTech lists it for its FT1806 2300KV (robotshop.com, read 2026-12-18); Repeat lists none"},I0:{v:.5,src:"assumed",note:"no-load current; not listed (as flapjack.json)"},rotorJ:{v:89e-8,src:"computed",note:"the bell as a thin ring, as crawlspace.json"}},gear:{v:22.6,src:"catalogue",note:"Repeat Compact 1806 Mk2, 22.6:1, on the rear axle; 1:1 belts to the front wheels"},eta:{v:.82,src:"estimated",note:"two-stage planetary and a belt, as whopper.json"},esc:{mode:"brake",Imax:null},wheelJ:{v:70286e-10,src:"model",note:"one wheel: a cast 40A urethane tyre, 48 x 33 x 13 mm, on a printed hub at 70 % fill"},wheels:[{side:"left",center:[{v:.05,src:"designed",note:"axles 100 mm apart, the frame's origin midway between them"},{v:.0705,src:"designed",note:"between the frame and the outer rail, 7 and 2 mm clear of them"},{v:.024,src:"designed"}],radius:{v:.024,src:"designed",note:"48 mm cast urethane wheels, 7 mm proud of the top plate, 4 of the rails"},width:{v:.013,src:"designed"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"left",center:[{v:-.05,src:"designed"},{v:.0705,src:"designed"},{v:.024,src:"designed"}],radius:{v:.024,src:"designed"},width:{v:.013,src:"designed"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"right",center:[{v:.05,src:"designed"},{v:-.0705,src:"designed"},{v:.024,src:"designed"}],radius:{v:.024,src:"designed"},width:{v:.013,src:"designed"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"right",center:[{v:-.05,src:"designed"},{v:-.0705,src:"designed"},{v:.024,src:"designed"}],radius:{v:.024,src:"designed"},width:{v:.013,src:"designed"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}}]},sp=[{shape:{prism:{axis:"z",poly:[[-.07,-.057],[.0365,-.057],[.0365,.057],[-.07,.057]],lo:.005,hi:.041}},material:"uhmw",paint:"#26262a",note:"the body behind the uprights: z 5 to 41 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 1.7 mm past it"},{shape:{prism:{axis:"y",poly:[[.0365,.005],[.061,.005],[.0648,.007],[.04852,.022],[.0365,.032]],lo:-.047,hi:.047}},material:"tpu",paint:"#26262a",note:"the floor and the scoop's foot under the beater's back: y -47 to 47 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 10.5 mm past it"},{shape:{prism:{axis:"z",poly:[[-.022,-.089],[.022,-.089],[.022,.089],[-.022,.089]],lo:.005,hi:.041}},material:"tpu",paint:"#26262a",note:"the body and rails between the wheels: z 5 to 41 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 0.8 mm past it"},{shape:{prism:{axis:"y",poly:[[.0365,.007],[.06764,.00846],[.09441,.03039],[.09861,.03837],[.09813,.04738],[.09554,.053],[.05632,.053],[.0365,.039]],lo:.047,hi:.057}},material:"uhmw",paint:"#ffffff",note:"the left upright round the weapon shaft: y 47 to 57 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 1.2 mm at most, reaches 3.2 mm past it"},{shape:{prism:{axis:"y",poly:[[.05368,.05],[.09701,.05],[.0847,.07501],[.08368,.07599],[.08235,.07647],[.07806,.07647],[.07671,.07597],[.07633,.07568]],lo:.047,hi:.057}},material:"uhmw",paint:"#ffffff",note:"the left upright's ear, its window filled: y 47 to 57 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.1 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"y",poly:[[-.0736,.00934],[-.06298,.00422],[-.022,.007],[-.022,.03906],[-.03044,.04393],[-.06298,.04378],[-.07564,.03647],[-.07994,.02549]],lo:.079,hi:.089}},material:"tpu",paint:"#0d5cff",note:"the left rail by the rear wheel: y 79 to 89 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 2.4 mm at most, reaches 0.4 mm past it"},{shape:{prism:{axis:"y",poly:[[.022,.007],[.02978,.00405],[.0767,.004],[.0767,.03658],[.07018,.04208],[.06539,.04388],[.03044,.04393],[.022,.03906]],lo:.079,hi:.089}},material:"tpu",paint:"#0d5cff",note:"the left rail by the front wheel: y 79 to 89 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.4 mm at most, reaches 0.4 mm past it"},{shape:{prism:{axis:"y",poly:[[.077,.0045],[.09597,.00455],[.09769,.00526],[.10106,.00862],[.10184,.01078],[.10155,.01375],[.10052,.01578],[.077,.03632]],lo:.0776,hi:.089}},material:"tpu",paint:"#0d5cff",note:"the left corner block's outer slab: y 77.6 to 89 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.2 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"y",poly:[[.077,.0045],[.09597,.00455],[.09769,.00526],[.10156,.00993],[.10031,.0147],[.07971,.02645],[.07775,.02614],[.07702,.02488]],lo:.059,hi:.0776}},material:"tpu",paint:"#0d5cff",note:"the left corner block's inner slab, with the slot behind the fork: y 59 to 77.6 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.5 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"y",poly:[[.098,.00585],[.109,.00417],[.109,.01598],[.10246,.02131],[.10171,.02183],[.10089,.02223],[.10002,.0225],[.098,.02272]],lo:.07083,hi:.07717}},material:"steel",paint:"#4d4e53",note:"the left fork's middle: y 70.83 to 77.17 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 0.3 mm past it"},{shape:{prism:{axis:"y",poly:[[.109,.00417],[.1265,6e-4],[.128,.0014],[.109,.01598]],lo:.07083,hi:.07717}},material:"steel",paint:"#4d4e53",note:"the left fork's tip: y 70.83 to 77.17 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 0.2 mm past it"},{shape:{prism:{axis:"y",poly:[[.0365,.007],[.06764,.00846],[.09441,.03039],[.09861,.03837],[.09813,.04738],[.09554,.053],[.05632,.053],[.0365,.039]],lo:-.057,hi:-.047}},material:"uhmw",paint:"#ffffff",note:"the right upright round the weapon shaft: y -57 to -47 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 1.2 mm at most, reaches 3.2 mm past it"},{shape:{prism:{axis:"y",poly:[[.05368,.05],[.09701,.05],[.0847,.07501],[.08368,.07599],[.08235,.07647],[.07806,.07647],[.07671,.07597],[.07633,.07568]],lo:-.057,hi:-.047}},material:"uhmw",paint:"#ffffff",note:"the right upright's ear, its window filled: y -57 to -47 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.1 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"y",poly:[[-.0736,.00934],[-.06298,.00422],[-.022,.007],[-.022,.03906],[-.03044,.04393],[-.06298,.04378],[-.07564,.03647],[-.07994,.02549]],lo:-.089,hi:-.079}},material:"tpu",paint:"#0d5cff",note:"the right rail by the rear wheel: y -89 to -79 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 2.4 mm at most, reaches 0.4 mm past it"},{shape:{prism:{axis:"y",poly:[[.022,.007],[.02978,.00405],[.0767,.004],[.0767,.03658],[.07018,.04208],[.06539,.04388],[.03044,.04393],[.022,.03906]],lo:-.089,hi:-.079}},material:"tpu",paint:"#0d5cff",note:"the right rail by the front wheel: y -89 to -79 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.4 mm at most, reaches 0.4 mm past it"},{shape:{prism:{axis:"y",poly:[[.077,.0045],[.09597,.00455],[.09769,.00526],[.10106,.00862],[.10184,.01078],[.10155,.01375],[.10052,.01578],[.077,.03632]],lo:-.089,hi:-.0776}},material:"tpu",paint:"#0d5cff",note:"the right corner block's outer slab: y -89 to -77.6 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.2 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"y",poly:[[.077,.0045],[.09597,.00455],[.09769,.00526],[.10156,.00993],[.10031,.0147],[.07971,.02645],[.07775,.02614],[.07702,.02488]],lo:-.0776,hi:-.059}},material:"tpu",paint:"#0d5cff",note:"the right corner block's inner slab, with the slot behind the fork: y -77.6 to -59 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.5 mm at most, reaches 0.0 mm past it"},{shape:{prism:{axis:"y",poly:[[.098,.00585],[.109,.00417],[.109,.01598],[.10246,.02131],[.10171,.02183],[.10089,.02223],[.10002,.0225],[.098,.02272]],lo:-.07717,hi:-.07082}},material:"steel",paint:"#4d4e53",note:"the right fork's middle: y -77.17 to -70.83 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 0.3 mm past it"},{shape:{prism:{axis:"y",poly:[[.109,.00417],[.1265,6e-4],[.128,.0014],[.109,.01598]],lo:-.07717,hi:-.07082}},material:"steel",paint:"#4d4e53",note:"the right fork's tip: y -77.17 to -70.83 mm (tools/trapdoor.ts trapdoorHulls); cuts into the part 0.0 mm at most, reaches 0.2 mm past it"}],rp={axis:[0,{v:-1,src:"designed",note:"spins so the teeth rise at the front, as whopper.json"},0],center:[{v:.082,src:"designed"},{v:-.006,src:"designed",note:"the middle of the loop's width: it sits 6 mm to the right, its pulley inside the left upright"},{v:.042,src:"designed",note:"the sweep clears the floor by 6 mm"}],J:{v:16515e-8,src:"model",note:"about the axle: the 4140 loop (254 g), its 7075 hubs and pulley, twelve M2.5 screws, the four 6700 bearings counted whole"},motor:{kv:{v:1110,src:"wiki",note:"BadAss 2315 1110 KV: the weapon motor the NHRL wiki lists for Pinevictus on 6S (FACTS 5)"},R:{v:.071,src:"computed",note:"from the 1800 KV's catalogue 0.027 ohm (whopper.json) by the winding law for one frame, R in proportion to 1/kV^2; datasheet value wanted"},I0:{v:1.22,src:"computed",note:"from the 1800 KV's catalogue 1.98 A at 10 V, in proportion to kV (the same loss torque); datasheet value wanted"},rotorJ:{v:59e-7,src:"computed",note:"rotor about 35 g of the 75.2 g at about 13 mm (whopper.json's estimate for the same frame)"}},gear:{v:1.7143,src:"designed",note:"24T on the beater's hub over a 14T motor pulley, HTD 3M, on a 177-3M-9 belt (centres 59.8 mm)"},motors:{v:1,src:"designed"},eta:{v:.95,src:"assumed",note:"belt"},esc:{mode:"coast",Imax:null},drag:{c0:{v:.004,src:"assumed",note:"four small sealed bearings and the belt, N m (as crawlspace.json)"},c1:{v:1e-5,src:"assumed"},ka:{v:28e-9,src:"computed",note:"air on the loop, rho 1.2 kg/m^3 and Cd 1.0 (assumed: a blunt bar 5 to 8 times as long as it is deep, turning in its own wake). The two bars, 74 mm long and 9.5 mm deep at 31 mm: rho Cd b h r^3 = 2.5e-8; the end plates' four arms, 10 mm thick from 15 to 26 mm: 2.4e-9. 0.07 N m at 1600 rad/s"}},teeth:2,tipRadius:{v:.036,src:"designed",note:"a 72 mm beater"},thickness:{v:.074,src:"designed",note:"the loop's width: both teeth run its full length"},kind:"vertical",phase:{v:2.1118,src:"model",note:"the first tooth's leading corner, 17 degrees ahead of the loop's own line, with the loop leaning 14 degrees back from upright at rotor angle 0"},hulls:[{shape:{prism:{axis:"y",poly:[[.10054,.01114],[.09655,.04563],[.09499,.0495],[.07841,.07465],[.06346,.07286],[.06745,.03837],[.06901,.0345],[.0864,.00903]],lo:-.043,hi:.031}},material:"steel",paint:"#03218c",note:"the loop at rotor angle 0: its side view's convex hull thinned to 8 corners (tools/trapdoor.ts beaterHull), both teeth's corners kept, the hollows of its flanks and the window between its bars filled"}]},op={name:Z0,weightClass:J0,description:Q0,mass:j0,cog:tp,inertia:ep,battery:np,drive:ip,hulls:sp,weapon:rp},ap="Whopper",lp=3,cp="3 lb vertical spinner, 4WD on belted treads, TPU chassis with two forks. Test bed by the owner's permission. Values from RoborDriveSim's whopper-part-values.md (2026-12-16), each with that note's source tag; 'v1-tuned' values were tuned in RoborDriveSim to the owner's driving feedback and are not part values. Frame: origin at the chassis centre in plan, z up from the floor.",hp={v:1.36078,src:"owner",note:"exactly 3 lb (owner, 2026-12-16: 'so it's exactly 3 pounds, including the plate, everything'; the CAD leaves out electronics and other small parts). Built up from: the CAD parts at the owner's materials (1341 g, from RoborDriveSim's note, which counted the forks as aluminium, 63.9 g each, and set the chassis TPU fill to 32 % for that total); the forks as TPU instead (owner, 2026-12-16; 23.7 cm^3 each from the CAD at 1.21 g/cm^3 and the same 32 % fill: 127.9 g out, 18.3 g in); and the TPU bottom plate (39.1 g at the same fill; not in the CAD, see PHYSICS.md). That makes 1270.6 g; mass and inertia are scaled together by 1.07098 to 3 lb, so the parts keep their shares (scaling leaves the COG where it is)"},up=[{v:.01045,src:"CAD",note:"CAD parts, TPU forks and the bottom plate together (17.7 mm with aluminium forks and no plate)"},{v:.00795,src:"CAD",note:"left of centre: weapon motor and pulley on the left (was 8.3 mm)"},{v:.03543,src:"CAD",note:"the forks were low and heavy; the plate is low and light (was 34.4 mm)"}],dp={xx:{v:.005631,src:"CAD",note:"roll; CAD parts, TPU forks (from the CAD's fork shapes) and plate about the combined COG, scaled to 3 lb; products of inertia not kept"},yy:{v:.003071,src:"CAD",note:"pitch; as above"},zz:{v:.007514,src:"CAD",note:"yaw; as above"}},fp={cells:{v:4,src:"owner",note:"GAONENG 4S 850 mAh (owner)"},vCell:{v:4,src:"owner",note:"nearer 4.0 V than 3.7 V per cell under weapon load (2026-12-16)"},R:{v:.035,src:"assumed",note:"whole pack (RoborDriveSim)"}},pp={motor:{kv:{v:2300,src:"catalogue",note:"Repeat Compact 1806 Mk2"},R:{v:.15,src:"estimated",note:"about 2x either way (RoborDriveSim)"},I0:{v:.5,src:"assumed",note:"not known; RoborDriveSim did not model it"},rotorJ:{v:8e-7,src:"estimated",note:"motor side (RoborDriveSim)"}},gear:{v:22.6,src:"catalogue",note:"gearbox 22.6:1; belts to both wheels 17T:17T (CAD)"},eta:{v:.82,src:"estimated"},esc:{mode:"brake",Imax:null},wheelJ:{v:11e-6,src:"assumed",note:"19 g tread ring at about 21 mm plus a 34 mm hub and pulley"},wheels:[{side:"left",center:[{v:.0232,src:"CAD"},{v:.1037,src:"CAD"},{v:.024,src:"CAD",note:"axles 24 mm up: 48 mm treads"}],radius:{v:.024,src:"owner",note:"48 mm 40A treads"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"left",center:[{v:-.0653,src:"CAD"},{v:.1037,src:"CAD"},.024],radius:{v:.024,src:"owner"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"right",center:[{v:.0232,src:"CAD"},{v:-.1037,src:"CAD"},.024],radius:{v:.024,src:"owner"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}},{side:"right",center:[{v:-.0653,src:"CAD"},{v:-.1037,src:"CAD"},.024],radius:{v:.024,src:"owner"},width:{v:.02,src:"CAD"},tire:"urethane-40A",crr:{v:.03,src:"assumed"}}]},mp=JSON.parse('[{"shape":{"points":[[-0.08496,0.12638,0.00433],[-0.08496,0.11939,0.00433],[-0.0525,0.1195,0.0375],[0.02684,0.11939,0.00433],[0.02699,0.12638,0.00438],[0.02692,0.11939,0.02613],[-0.0045,0.1155,0.0065],[-0.0065,0.1155,0.0345],[-0.0525,0.1225,0.0375],[0.0265,0.1265,0.0215],[-0.0405,0.1155,0.0345],[0.00575,0.12328,0.03498],[-0.0525,0.1235,0.0365],[-0.07016,0.12638,0.01906],[0.0058,0.11939,0.03492],[0.0265,0.1255,0.0265]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 5.7 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[-0.08496,-0.12638,0.00433],[-0.08496,-0.11939,0.00433],[-0.04902,-0.12635,0.00433],[-0.04902,-0.11939,0.00433],[-0.04901,-0.12637,0.01908],[-0.0495,-0.1195,0.0405],[-0.0495,-0.1225,0.0405],[-0.07016,-0.12638,0.01906]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 0.0 mm of open air, cuts at most 0.49 mm into the part"},{"shape":{"points":[[-0.049,-0.08798,0.04192],[-0.0655,-0.0955,0.0245],[-0.04956,-0.08743,0.00433],[-0.0492,-0.05017,0.00433],[-0.04904,-0.05031,0.03748],[-0.08496,-0.08743,0.00433],[-0.0609,-0.05003,0.03603],[-0.0707,-0.05003,0.00433],[-0.07699,-0.07686,0.03407],[-0.08496,-0.07473,0.00433],[-0.0767,-0.08743,0.03515]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate, DrivePlateRight; covers at most 5.1 mm of open air, cuts at most 0.49 mm into the part"},{"shape":{"points":[[-0.08496,0.08743,0.00433],[-0.0655,0.0955,0.0245],[-0.05205,0.08743,0.00433],[-0.06814,0.004,0.00433],[-0.0522,0.00433,0.00433],[-0.05209,0.00406,0.03711],[-0.05201,0.08743,0.04142],[-0.05993,0.00409,0.03615],[-0.08496,0.07473,0.00433],[-0.07699,0.07686,0.03407],[-0.0767,0.08743,0.03515],[-0.0685,0.0045,0.0055]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate, DrivePlateLeft; covers at most 8.6 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[-0.0605,-0.0495,0.0365],[-0.0595,0.0035,0.0365],[-0.07064,-0.04992,0.00433],[-0.0489,-0.08743,0.02998],[-0.03405,-0.08743,0.02974],[-0.06845,0.00397,0.00433],[-0.05199,0.08735,0.00433],[-0.0195,0.0045,0.0195],[-0.01901,0.08743,0.01957],[-0.04911,0.00397,0.03747],[-0.04886,-0.08743,0.00524],[-0.0262,-0.08217,0.00433],[-0.05178,0.08743,0.01999],[-0.01901,0.08743,0.0053],[-0.0192,0.00433,0.00433],[-0.02609,-0.08425,0.01695]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of bottom plate, Chassis; covers at most 5.1 mm of open air, cuts at most 2.91 mm into the part"},{"shape":{"points":[[-0.04718,0.10104,0.04192],[-0.00123,0.10104,0.04192],[-0.04718,0.12193,0.04192],[-0.00109,0.12196,0.04178],[-0.05196,0.11953,0.03717],[-0.05199,0.11939,0.03502],[-0.04185,0.10104,0.03557],[0.00571,0.11939,0.03501],[-0.05166,0.12326,0.03508],[-0.00656,0.10104,0.03557],[-0.0515,0.1235,0.0365],[-0.05196,0.12286,0.03717],[0.00561,0.12326,0.03512]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 5.4 mm of open air, cuts at most 0.31 mm into the part"},{"shape":{"points":[[-0.0295,0.0045,0.0355],[-0.05155,0.08743,0.03513],[0.02683,0.08743,0.03515],[-0.05199,0.00425,0.03712],[-0.03532,0.00411,0.04142],[-0.00656,0.10095,0.03557],[-0.05194,0.08735,0.04155],[-0.04718,0.10099,0.04192],[-0.0245,0.0325,0.0445],[0.0265,0.0285,0.0375],[0.02684,0.08743,0.04192],[0.0265,0.0505,0.0425],[-0.04185,0.10095,0.03557],[0.0065,0.0315,0.0435],[-0.00123,0.10099,0.04192],[0.0265,0.0295,0.0355]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 9.0 mm of open air, cuts at most 1.57 mm into the part"},{"shape":{"points":[[-0.04177,-0.09692,0.03557],[-0.00664,-0.09692,0.03557],[-0.04718,-0.09688,0.04192],[-0.04895,-0.08743,0.03012],[-0.05189,0.08743,0.03489],[-0.0515,0.0045,0.0205],[-0.0245,-0.0145,0.0445],[0.00391,-0.08743,0.04192],[0.0035,-0.0095,0.0415],[0.00388,-0.08743,0.03003],[-0.05177,0.08743,0.02025],[-0.03101,0.10764,0.02115],[-0.0195,0.0915,0.0345],[-0.00123,-0.09688,0.04192],[-0.019,0.08743,0.02017],[0.0035,-0.0105,0.0305]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, Repeat Compact 1806, DrivePlateLeft; covers at most 9.0 mm of open air, cuts at most 3.19 mm into the part"},{"shape":{"points":[[0.00393,-0.12422,0.03016],[-0.04899,-0.12423,0.03011],[0.004,-0.11939,0.03004],[-0.04718,-0.12193,0.04192],[-0.00109,-0.12196,0.04178],[-0.00123,-0.09713,0.04192],[-0.04718,-0.09713,0.04192],[0.00392,-0.11939,0.03654],[-0.04847,-0.11939,0.03006],[-0.04185,-0.09701,0.03557],[-0.00656,-0.09701,0.03557],[-0.0485,-0.1245,0.0315],[-0.04899,-0.12228,0.04012],[0.0035,-0.1235,0.0365]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 7.1 mm of open air, cuts at most 0.46 mm into the part"},{"shape":{"points":[[-0.04891,-0.11939,0.00451],[-0.04894,-0.11939,0.02985],[0.03199,-0.11939,0.0296],[-0.04899,-0.12638,0.00433],[0.03183,-0.11939,0.00433],[-0.04899,-0.12636,0.01915],[0.0315,-0.1265,0.0215],[-0.0485,-0.1255,0.0265],[-0.04875,-0.12428,0.02987],[0.03199,-0.12638,0.00438],[0.03197,-0.12428,0.02984]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 6.4 mm of open air, cuts at most 0.37 mm into the part"},{"shape":{"points":[[-0.0265,-0.0195,0.0175],[-0.0335,-0.0195,0.0175],[-0.0285,-0.0155,0.0295],[-0.0335,-0.0175,0.0295],[-0.03387,-0.08294,0.01711],[-0.02615,-0.08425,0.01718],[-0.02875,-0.10764,0.02297],[-0.02619,-0.08743,0.02992],[-0.0265,-0.0185,0.0295],[-0.034,-0.08743,0.02993],[-0.03274,-0.10764,0.023],[-0.0309,-0.10764,0.02512],[-0.03,-0.10764,0.02128],[-0.03,-0.10764,0.02498]]},"material":"tpu","paint":"#ef3e00","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Repeat Compact 1806, DrivePlateRight; covers at most 4.1 mm of open air, cuts at most 0.44 mm into the part"},{"shape":{"points":[[-0.02584,-0.08743,0.02999],[-0.0257,0.00383,0.00433],[-0.02594,-0.08217,0.00433],[0.03195,-0.08743,0.00433],[0.03183,-0.01102,0.00433],[0.03191,-0.01102,0.02985],[0.0258,0.00383,0.00433],[-0.00512,0.00389,0.02062],[-0.0255,0.0035,0.0205],[-0.01827,-0.08743,0.00433],[0.0235,-0.0905,0.0265],[0.03188,-0.08743,0.02999],[0.0258,0.00383,0.00943],[-0.0255,-0.0195,0.0295],[-0.0255,-0.0885,0.0225],[0.0035,-0.0095,0.0295]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of bottom plate, Chassis, DrivePlateRight; covers at most 9.0 mm of open air, cuts at most 0.81 mm into the part"},{"shape":{"points":[[0.0259,0.00419,0.00433],[0.02698,0.08743,0.00433],[0.0265,0.0295,0.0345],[0.02658,0.08743,0.03498],[0.0175,0.0075,0.0245],[-0.0175,0.0055,0.0275],[-0.0046,0.00406,0.02177],[-0.0085,0.0905,0.0075],[-0.01827,0.08743,0.00433],[-0.0185,0.0915,0.0345],[-0.0187,0.00433,0.00433],[-0.0185,0.0335,0.0345],[0.0255,0.0905,0.0245],[-0.00095,0.02921,0.035],[0.0259,0.00419,0.00943],[-0.0185,0.0055,0.0265]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of bottom plate, Chassis, DrivePlateLeft; covers at most 8.2 mm of open air, cuts at most 0.84 mm into the part"},{"shape":{"points":[[0.0565,-0.0125,0.0415],[0.07564,-0.01102,0.00433],[0.0045,-0.0095,0.0415],[0.00401,-0.08743,0.03021],[0.0322,-0.08743,0.00438],[0.0754,-0.09096,0.00433],[0.05394,-0.09098,0.04192],[0.00416,-0.08743,0.04192],[0.03232,-0.01102,0.00433],[0.0515,-0.0255,0.0455],[0.0835,-0.0565,0.0125],[0.08,-0.04324,0.00409],[0.0045,-0.0095,0.0305],[0.0045,-0.0135,0.0435],[0.0835,-0.0475,0.0125],[0.07996,-0.06143,0.0041]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate; covers at most 5.8 mm of open air, cuts at most 1.31 mm into the part"},{"shape":{"points":[[0.01073,-0.11939,0.03002],[0.01073,-0.12425,0.03002],[0.00407,-0.12425,0.03002],[0.00411,-0.11939,0.03018],[0.00404,-0.11939,0.03668],[0.0045,-0.1235,0.0365]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 0.0 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[0.02709,0.11939,0.00445],[0.04481,0.11939,0.00433],[0.045,0.11222,0.04192],[0.02708,0.11939,0.02628],[0.02704,0.12638,0.00443],[0.0275,0.1255,0.0265],[0.0275,0.1265,0.0215],[0.04498,0.12638,0.00438],[0.045,0.12631,0.0194],[0.04221,0.12193,0.04192],[0.04497,0.12229,0.04007],[0.04221,0.11499,0.04192],[0.04426,0.12193,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 4.6 mm of open air, cuts at most 0.49 mm into the part"},{"shape":{"points":[[0.04482,0.02921,0.03793],[0.0448,0.02933,0.00433],[0.045,0.09072,0.04192],[0.02738,0.02921,0.00433],[0.0275,0.0275,0.0065],[0.04488,0.08743,0.00433],[0.02723,0.08743,0.00438],[0.0272,0.08743,0.04192],[0.0405,0.0285,0.0375],[0.0275,0.0885,0.0275],[0.0445,0.0505,0.0425],[0.0275,0.0285,0.0375],[0.0365,0.0505,0.0435],[0.0275,0.0515,0.0435]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate; covers at most 2.0 mm of open air, cuts at most 0.42 mm into the part"},{"shape":{"points":[[0.0315,-0.1245,0.0305],[0.03113,-0.11939,0.03007],[0.03204,-0.12638,0.00443],[0.03208,-0.11939,0.00445],[0.04295,-0.11435,0.04192],[0.04282,-0.11939,0.00433],[0.04298,-0.12638,0.00438],[0.04221,-0.11499,0.04192],[0.04289,-0.12193,0.04192],[0.04295,-0.12638,0.01906],[0.0325,-0.1265,0.0215]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 3.0 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.06391,-0.12638,0.00433],[0.04303,-0.12638,0.00443],[0.06612,-0.113,0.00433],[0.04306,-0.11939,0.00445],[0.04442,-0.113,0.04192],[0.0554,-0.12638,0.01906],[0.0705,-0.1135,0.0045],[0.04426,-0.12193,0.04192],[0.04304,-0.11427,0.04192],[0.04301,-0.12638,0.01879],[0.04838,-0.11302,0.04192],[0.04303,-0.12193,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 3.0 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.0445,-0.1125,0.0405],[0.0655,-0.1125,0.0045],[0.04442,-0.11299,0.04192],[0.04516,-0.091,0.04192],[0.0701,-0.11297,0.00433],[0.06687,-0.091,0.00433],[0.07564,-0.10098,0.00433],[0.0655,-0.0915,0.0055],[0.07564,-0.09102,0.00433],[0.0555,-0.0915,0.0405],[0.05394,-0.10098,0.04192],[0.05391,-0.09107,0.04192],[0.04847,-0.11282,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 1.4 mm of open air, cuts at most 0.45 mm into the part"},{"shape":{"points":[[0.04517,0.02921,0.00433],[0.04501,0.05044,0.04192],[0.04513,0.08743,0.00438],[0.07564,0.09999,0.00433],[0.07564,0.02921,0.00433],[0.04593,0.09989,0.04192],[0.06789,0.09996,0.00433],[0.04532,0.02921,0.03793],[0.05126,0.02928,0.04098],[0.05394,0.09998,0.04192],[0.0715,0.0765,0.0205],[0.0765,0.0885,0.0065],[0.0605,0.0295,0.0365],[0.0505,0.0435,0.0455],[0.0565,0.0295,0.0405],[0.0545,0.0405,0.0435]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis, bottom plate; covers at most 7.0 mm of open air, cuts at most 0.91 mm into the part"},{"shape":{"points":[[0.06391,0.12638,0.00433],[0.06763,0.10006,0.00433],[0.04503,0.12638,0.00443],[0.04506,0.11939,0.00445],[0.04593,0.10006,0.04192],[0.05544,0.12638,0.01901],[0.0455,0.1225,0.0405],[0.0555,0.1005,0.0405],[0.04503,0.12637,0.01909],[0.07564,0.10032,0.00433],[0.04508,0.12015,0.04192],[0.05384,0.1,0.04192]]},"material":"tpu","paint":"#e7e7e7","note":"chassis: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Chassis; covers at most 7.7 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.0345,0.0285,0.0965],[0.0315,0.0395,0.0955],[0.0395,0.0395,0.0945],[0.03596,0.04521,0.09919],[0.0325,0.0285,0.0985],[0.03424,0.02701,0.10095],[0.03021,0.04004,0.1006],[0.03235,0.04003,0.1052],[0.037,0.04521,0.1018],[0.03909,0.04003,0.10585],[0.0425,0.0395,0.0985],[0.0385,0.0285,0.1045],[0.0405,0.0285,0.0985],[0.0345,0.0285,0.1045],[0.0385,0.0285,0.0965],[0.0325,0.0285,0.1025]]},"material":"steel","paint":"#6b6e73","note":"ear bolts: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Revolve1[1], Boss-Extrude1, Cut-Extrude4, Revolve-Thin1; covers at most 0.0 mm of open air, cuts at most 1.13 mm into the part"},{"shape":{"points":[[0.0367,-0.02702,0.10196],[0.03621,-0.02702,0.09916],[0.0415,-0.0215,0.0955],[0.0417,-0.02185,0.10297],[0.0355,-0.0215,0.0935],[0.0315,-0.0215,0.0955],[0.03801,-0.02185,0.10631],[0.0385,-0.0105,0.1045],[0.03504,-0.02185,0.10648],[0.0405,-0.0105,0.1015],[0.0369,-0.00882,0.09872],[0.03102,-0.02185,0.1036],[0.0325,-0.0105,0.0985],[0.0325,-0.0105,0.1025],[0.0345,-0.0105,0.1045],[0.0375,-0.0105,0.0965]]},"material":"steel","paint":"#6b6e73","note":"ear bolts: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Revolve1[1], Boss-Extrude1, Cut-Extrude4; covers at most 0.0 mm of open air, cuts at most 1.10 mm into the part"},{"shape":{"points":[[0.0705,0.0265,0.0725],[0.06185,0.03874,0.0638],[0.0425,0.0395,0.0975],[0.0265,0.0285,0.0545],[0.06559,0.02609,0.03568],[0.04806,0.02921,0.04116],[0.0525,0.0385,0.0395],[0.02603,0.0389,0.05404],[0.0315,0.0355,0.1035],[0.06273,0.03874,0.05094],[0.0395,0.0355,0.1055],[0.03651,0.02921,0.10559],[0.03267,0.02921,0.10414],[0.0325,0.0395,0.0945],[0.0715,0.0265,0.0415],[0.0755,0.0265,0.0535]]},"material":"aluminium","paint":"#0e1113","note":"left ear: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left Ear; covers at most 5.4 mm of open air, cuts at most 1.89 mm into the part"},{"shape":{"points":[[0.0735,0.0255,0.0675],[0.06903,0.01016,0.07365],[0.07525,0.01016,0.05651],[0.0755,0.0255,0.0535],[0.06551,0.02591,0.03577],[0.05231,0.02599,0.08312],[0.05782,0.01016,0.08168],[0.0535,0.0085,0.0755],[0.0645,0.0075,0.0445],[0.06917,0.01016,0.03931],[0.0485,0.0145,0.0765],[0.0645,0.0255,0.0785],[0.0715,0.0255,0.0415],[0.06559,0.01524,0.03568],[0.0605,0.0115,0.0405],[0.0529,0.01524,0.08304]]},"material":"aluminium","paint":"#0e1113","note":"left ear: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left Ear; covers at most 6.3 mm of open air, cuts at most 1.99 mm into the part"},{"shape":{"points":[[0.0635,0.0545,0.0155],[0.08795,0.05461,0.00366],[0.05312,0.05503,0.04192],[0.08795,0.08636,0.00366],[0.08793,0.08259,0.01545],[0.088,0.06505,0.01895],[0.07506,0.05447,0.00433],[0.0645,0.0865,0.0135],[0.0525,0.0555,0.0385],[0.05301,0.08177,0.04192],[0.06001,0.07987,0.0403],[0.06001,0.05779,0.04029],[0.0625,0.0875,0.0295],[0.07527,0.08683,0.00433],[0.08793,0.05838,0.01545],[0.0525,0.0855,0.0335]]},"material":"tpu","paint":"#cacaca","note":"left fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of left pfork, Chassis; covers at most 2.2 mm of open air, cuts at most 1.62 mm into the part"},{"shape":{"points":[[0.15002,0.06149,0.00029],[0.0881,0.08636,0.00365],[0.15176,0.07798,0.00019],[0.11502,0.08636,0.00219],[0.0885,0.0595,0.0165],[0.14882,0.06501,0.00309],[0.15175,0.06299,0.00019],[0.14882,0.07596,0.00309],[0.088,0.07593,0.01895],[0.0885,0.0815,0.0165],[0.08804,0.08636,0.00913],[0.0881,0.05461,0.00365],[0.15099,0.07906,0.00024],[0.11502,0.05461,0.00219],[0.088,0.06505,0.01895],[0.08804,0.05461,0.00913]]},"material":"tpu","paint":"#cacaca","note":"left fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of left pfork; covers at most 1.0 mm of open air, cuts at most 0.48 mm into the part"},{"shape":{"points":[[0.0314,-0.01102,0.10197],[0.03621,-0.01102,0.10559],[0.0265,-0.0095,0.0545],[0.0275,-0.0205,0.0485],[0.0525,-0.0205,0.0395],[0.0325,-0.0215,0.0945],[0.04806,-0.01102,0.04116],[0.05431,-0.01102,0.04101],[0.06204,-0.01102,0.04937],[0.0315,-0.0175,0.1035],[0.06204,-0.02055,0.04937],[0.06349,-0.02055,0.0591],[0.06286,-0.01102,0.06151],[0.0435,-0.0205,0.0985],[0.03957,-0.01102,0.10431],[0.0395,-0.0175,0.1055]]},"material":"aluminium","paint":"#0e1113","note":"right ear: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Right Ear; covers at most 4.1 mm of open air, cuts at most 1.98 mm into the part"},{"shape":{"points":[[0.07614,-0.06817,0.0043],[0.0825,-0.0365,0.0035],[0.0825,-0.0685,0.0035],[0.07614,-0.03642,0.0043],[0.08298,-0.03966,0.01892],[0.06001,-0.0396,0.04029],[0.08298,-0.06493,0.01892],[0.06001,-0.06169,0.04029],[0.05511,-0.06318,0.04161],[0.0635,-0.0695,0.0285],[0.05806,-0.0665,0.03513],[0.0825,-0.0685,0.0125],[0.0775,-0.0695,0.0055],[0.0555,-0.0375,0.0415],[0.0675,-0.0345,0.0225],[0.08295,-0.03642,0.01146]]},"material":"tpu","paint":"#d2d2d2","note":"right fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of right pfork; covers at most 1.0 mm of open air, cuts at most 1.03 mm into the part"},{"shape":{"points":[[0.0835,-0.0365,0.0035],[0.0835,-0.0685,0.0035],[0.08308,-0.03642,0.01153],[0.1518,-0.045,0.00019],[0.14815,-0.04711,0.00347],[0.0835,-0.0405,0.0195],[0.0835,-0.0595,0.0205],[0.11502,-0.03642,0.00219],[0.14886,-0.05783,0.00306],[0.11502,-0.06817,0.00219],[0.0835,-0.0685,0.0125],[0.15078,-0.06101,0.00025],[0.08309,-0.06492,0.01883],[0.15002,-0.04331,0.00029],[0.0835,-0.0385,0.0175],[0.15169,-0.06001,0.0002]]},"material":"tpu","paint":"#d2d2d2","note":"right fork: CAD fit (tools/cad2hulls.ts, 2026-12-19) of right pfork; covers at most 2.2 mm of open air, cuts at most 0.58 mm into the part"},{"shape":{"points":[[-0.0095,0.0385,0.0195],[-0.0335,0.0385,0.0415],[-0.0005,0.0375,0.0575],[-0.0005,0.0295,0.0075],[-0.0005,-0.0115,0.0075],[-0.0005,-0.0205,0.0435],[-0.0135,-0.0245,0.0235],[-0.0345,-0.0115,0.0075],[-0.0005,-0.0185,0.0585],[-0.0335,-0.0185,0.0425],[-0.0345,0.0295,0.0075],[-0.0445,0.0265,0.0215],[-0.0395,0.0295,0.0395],[-0.0345,-0.0225,0.0225],[-0.0445,-0.0115,0.0215],[-0.0395,-0.0115,0.0395]]},"material":"aluminium","paint":"#c8d2d8","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Part 15, 2315, Left W Plate, Right W Plate; covers at most 8.5 mm of open air, cuts at most 2.53 mm into the part"},{"shape":{"points":[[0.00033,-0.00137,0.015],[0.0005,-0.0095,0.0585],[0.0155,-0.0075,0.0555],[0.0155,-0.0265,0.0355],[0.0035,-0.0115,0.0075],[0.01597,-0.00785,0.02892],[0.0155,-0.0305,0.0415],[0.0035,-0.0075,0.0075],[0,-0.01844,0.05822],[0.0155,-0.0255,0.0475],[0.0135,-0.0305,0.0395],[0.0005,-0.0205,0.0435],[0.0005,-0.0115,0.0075],[0.01596,-0.01102,0.05512],[0.00255,-0.00137,0.015],[0.0005,-0.0075,0.0075]]},"material":"aluminium","paint":"#f47700","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Right W Plate, Part 15, WeaponSupportRight; covers at most 5.9 mm of open air, cuts at most 1.16 mm into the part"},{"shape":{"points":[[0.0205,0.0075,0.0655],[0.0005,0.0075,0.0565],[0.01564,0.02603,0.04805],[0.0225,0.0105,0.0665],[0.00645,0.03721,0.04806],[0.00001,0.03721,0.04803],[0.0005,0.0375,0.0575],[0.00006,0.02604,0.04822],[0.0225,0.0165,0.0665],[0.00015,0.00889,0.05895],[0.003,0.03555,0.06026],[0.0155,0.0325,0.0485],[0.01948,0.02099,0.06806],[0.01718,0.00889,0.06698],[0.00001,0.0354,0.05887],[0.01948,0.01143,0.06806]]},"material":"aluminium","paint":"#13110e","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Part 15, Left W Plate; covers at most 5.5 mm of open air, cuts at most 0.70 mm into the part"},{"shape":{"points":[[0.00006,0.02603,0.04781],[0.0005,0.0345,0.0475],[0.0005,0.0385,0.0445],[0.0155,0.0435,0.0475],[0.01595,0.02603,0.04783],[0.0005,0.0325,0.0145],[0.0145,0.0515,0.0395],[0.0135,0.0495,0.0435],[0.0035,0.0295,0.0075],[0.01597,0.02603,0.02892],[0.00033,0.02006,0.015],[0.0155,0.0495,0.0435],[0.0035,0.0265,0.0075],[0.0005,0.0265,0.0075],[0.0005,0.0295,0.0075],[0.00255,0.02006,0.015]]},"material":"aluminium","paint":"#f47700","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left W Plate, WeaponSupportLeft, Part 12; covers at most 5.0 mm of open air, cuts at most 0.89 mm into the part"},{"shape":{"points":[[0.01603,-0.00785,0.0549],[0.0165,-0.0075,0.0285],[0.0165,-0.0265,0.0355],[0.0165,-0.0305,0.0415],[0.0245,-0.0325,0.0435],[0.0445,-0.0305,0.0395],[0.0477,-0.02351,0.0659],[0.0585,-0.0215,0.0595],[0.0495,-0.0095,0.0745],[0.0345,-0.0105,0.0715],[0.0545,-0.0055,0.0545],[0.0585,-0.0095,0.0525],[0.04793,-0.01294,0.03904],[0.0585,-0.0215,0.0525],[0.0425,-0.0245,0.0355],[0.0585,-0.0095,0.0605]]},"material":"aluminium","paint":"#cacaca","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Right W Plate, WeaponSupportRight; covers at most 3.3 mm of open air, cuts at most 2.14 mm into the part"},{"shape":{"points":[[0.0165,0.0495,0.0385],[0.0165,0.0275,0.0275],[0.0165,0.0255,0.0565],[0.0165,0.0495,0.0435],[0.0515,0.0245,0.0505],[0.0505,0.0275,0.0735],[0.0505,0.0365,0.0345],[0.0515,0.0455,0.0375],[0.0445,0.0515,0.0395],[0.04605,0.0417,0.06566],[0.0565,0.0405,0.0635],[0.0345,0.0285,0.0715],[0.05736,0.02603,0.05898],[0.0575,0.0275,0.0505],[0.04777,0.02921,0.03802],[0.0585,0.0405,0.0525]]},"material":"aluminium","paint":"#cacaca","note":"uprights: CAD fit (tools/cad2hulls.ts, 2026-12-19) of Left W Plate, WeaponSupportLeft; covers at most 4.1 mm of open air, cuts at most 2.20 mm into the part"},{"shape":{"points":[[0.0565,-0.0245,0.0575],[0.0515,-0.0265,0.0465],[0.0545,0.0285,0.0575],[0.0395,-0.0295,0.0545],[0.0365,-0.0185,0.0535],[0.0425,-0.0295,0.0465],[0.04592,-0.03661,0.05723],[0.04439,-0.02974,0.0628],[0.0445,0.0285,0.0515],[0.05058,-0.03661,0.05598],[0.0515,0.0285,0.0515],[0.0425,0.0285,0.0595],[0.05549,-0.02979,0.05603],[0.052,-0.02973,0.06281],[0.04904,-0.03531,0.06002],[0.0505,0.0285,0.0625]]},"material":"steel","paint":"#6b6e73","note":"weapon axle: CAD fit (tools/cad2hulls.ts, 2026-12-19) of 92981A308, 94645A210; covers at most 4.0 mm of open air, cuts at most 1.44 mm into the part"},{"shape":{"points":[[0.04201,0.04228,0.05134],[0.0455,0.0435,0.0465],[0.0465,0.0375,0.0555],[0.0405,0.0435,0.0595],[0.0455,0.0455,0.0465],[0.0465,0.0375,0.0575],[0.0425,0.0425,0.0635],[0.0545,0.0425,0.0505],[0.05578,0.04362,0.05614],[0.0565,0.0425,0.0545],[0.0405,0.0445,0.0545],[0.0495,0.0375,0.0585],[0.0525,0.0425,0.0645],[0.052,0.04362,0.06298],[0.0495,0.0375,0.0545],[0.0565,0.0425,0.0595]]},"material":"steel","paint":"#6b6e73","note":"weapon axle: CAD fit (tools/cad2hulls.ts, 2026-12-19) of 92981A308; covers at most 1.4 mm of open air, cuts at most 0.71 mm into the part"}]'),gp={axis:[0,{v:-1,src:"owner",note:"spins so it hits opponents up: the tooth rises at the front. Axis -y makes a positive command do that"},0],center:[{v:.0482,src:"CAD"},0,{v:.0564,src:"CAD"}],J:{v:1578e-7,src:"CAD",note:"about the axle, from the CAD's solids (2026-12-16): blade 139.9 g steel 1.424e-4, pulley 36.8 g aluminium 1.03e-5, the bearings' outer races 18.5 g steel 2.7e-6, the three pulley bolts 4.2 g steel 2.2e-6, spacers 4.1 g aluminium 1.7e-7 (materials by the owner's rule: steel weapon and screws, everything else aluminium). Was 1.56e-4 from RoborDriveSim's note. Motor rotor not included"},motor:{kv:{v:1800,src:"owner",note:"BadAss 2315 1800 KV (owner, 2026-12-16)"},R:{v:.027,src:"catalogue",note:"BadAss 2315 1800 KV, phase to phase (0.041 per phase, delta), badasspower.com 2026-12-16"},I0:{v:1.98,src:"catalogue",note:"no-load current at 10 V; the model holds it constant at all speeds"},rotorJ:{v:6e-6,src:"assumed",note:"29.1 mm can (catalogue), rotor about 35 g of the motor's 75.2 g at about 13 mm"}},gear:{v:1.144,src:"CAD",note:"belt runs on the motor's can (owner): weapon pulley 33.3 mm (CAD wrap fit) over the 29.1 mm can (catalogue). Between 1.14 and 1.2 (the CAD's rough small-wrap fit gave 1.2)"},eta:{v:.85,src:"v1-tuned"},esc:{mode:"coast",Imax:{v:50,src:"v1-tuned",note:"an earlier 60 A was assumed"},dragBrake:{v:9,src:"v1-tuned",note:"the owner said v1's weapon coasted too long"},maxDuty:{v:.853,src:"owner",note:"'They limit the RPM a little bit' (owner, 2026-12-16), and the owner thinks it is an endpoint (2026-12-16). 0.853 is the duty that holds the weapon at about 21,000 rpm (250 mph at the 50.8 mm tooth) in this sim: 20,994 rpm, 90 % of 21,000 in 1.40 s"}},drag:{c0:{v:.003,src:"v1-tuned",note:"belt friction, N m"},c1:0,ka:{v:3e-9,src:"v1-tuned",note:"air, N m per (rad/s)^2"}},teeth:1,tipRadius:{v:.0508,src:"CAD",note:"one tooth; the rest of the rim at 44 mm"},thickness:{v:.0076,src:"CAD"},kind:"vertical",hulls:[{shape:{prism:{axis:"y",poly:[[.0482,.0564],[.08237,.05677],[.06512,.06921]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"scallop ahead of the tooth's face, first part. The blade's outline from the CAD (Weapon part, sectioned at mid-thickness; owner 2026-12-16: the disc shape was far from the real blade), turned so the tooth's leading corner is the physics tooth at rotor angle 0, split into five convex pieces that overfill the outline by at most 1 mm and are trimmed by at most 0.2 mm; the 13 mm bore is filled (the axle)"},{shape:{prism:{axis:"y",poly:[[.0482,.0564],[.06512,.06921],[.05137,.08717]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"scallop ahead of the tooth's face, second part"},{shape:{prism:{axis:"y",poly:[[.00475,.05403],[.00548,.04703],[.00716,.04054],[.00979,.03434],[.01213,.03032],[.02968,.03343],[.0482,.0564],[.05137,.08717],[.04539,.10068],[.03857,.09939],[.03437,.09804],[.03016,.09621],[.02427,.09272],[.02054,.08981],[.01752,.08695],[.01443,.08338],[.01182,.07969],[.00863,.07371],[.00636,.06732],[.00542,.06308],[.00486,.05858]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"counterweight: the 44 mm rim and the hub"},{shape:{prism:{axis:"y",poly:[[.02968,.03343],[.04975,.03196],[.06756,.03302],[.0482,.0564]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"cut-out behind the counterweight"},{shape:{prism:{axis:"y",poly:[[.0482,.0564],[.06756,.03302],[.07287,.03183],[.07603,.0321],[.09592,.04101],[.09691,.04209],[.09813,.04703],[.0988,.05186],[.099,.05651]],lo:-.00381,hi:.00381}},material:"steel",paint:"#222019",note:"the tooth: its 16.3 degree land at 50.8 mm and its back"}]},vp={name:ap,weightClass:lp,description:cp,mass:hp,cog:up,inertia:dp,battery:fp,drive:pp,hulls:mp,weapon:gp};const Hc="187",Gs={ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_p=0,Dh=1,xp=2,Xo=1,Sp=2,Cr=3,ki=0,wn=1,Sn=2,Vs=0,Oi=1,Hr=2,Ih=3,Nh=4,Mp=5,Os=100,yp=101,wp=102,bp=103,Ep=104,Tp=200,Ap=201,Rp=202,Cp=203,Pd=204,Ld=205,Pp=206,Lp=207,Dp=208,Ip=209,Np=210,Fp=211,Up=212,Op=213,zp=214,Ul=0,Ol=1,zl=2,Gr=3,kl=4,Bl=5,Hl=6,Gl=7,Dd=0,kp=1,Bp=2,yi=0,Id=1,Nd=2,Fd=3,Ud=4,Od=5,zd=6,kd=7,Bd=300,Js=301,Vr=302,Oa=303,za=304,ha=1e3,ii=1001,Vl=1002,_e=1003,Hp=1004,ro=1005,Be=1006,ka=1007,Mi=1008,Mn=1009,Hd=1010,Gd=1011,Wr=1012,Gc=1013,li=1014,si=1015,Qn=1016,Vc=1017,Wc=1018,Qs=1020,Vd=35902,Wd=35899,Xd=1021,qd=1022,In=1023,Bi=1026,Fi=1027,$d=1028,Xc=1029,fs=1030,qc=1031,$c=1033,qo=33776,$o=33777,Yo=33778,Ko=33779,Wl=35840,Xl=35841,ql=35842,$l=35843,Yl=36196,Kl=37492,Zl=37496,Jl=37488,Ql=37489,ua=37490,jl=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,vc=36283,_c=36284,da=36285,xc=36286,Gp=3200,Fh=0,Vp=1,qn="",Pn="srgb",fa="srgb-linear",pa="linear",Ee="srgb",Ba=7680,Wp=519,Xp=512,qp=513,$p=514,Yd=515,Yp=516,Kp=517,Kd=518,Zd=519,Jd=35044,Ha=35048,Uh="300 es",Kn=2e3,ma=2001;function Zp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){const i=Xr("canvas");return i.style.display="block",i}const Oh={};function ga(...i){const t="THREE."+i.shift();console.log(t,...i)}function Qd(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=Qd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Se(...i){i=Qd(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zo(...i){const t=i.join(" ");t in Oh||(Oh[t]=!0,Kt(...i))}function Qp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const jp={[Ul]:Ul,[zl]:Hl,[kl]:kl,[Gr]:Bl,[Ol]:Ol,[Hl]:zl,[Gl]:Gl,[Bl]:Gr};class Hi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jo=Math.PI/180,Sc=180/Math.PI;function vs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function tm(i,t){return(i%t+t)%t}function Ga(i,t,e){return(1-e)*i+e*t}function em(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jd(i,t){if(t.constructor===Float32Array)return i;const e=Pa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tf(i,t){if(t.constructor===Float32Array)return i;const e=Pa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const nm={DEG2RAD:Jo},vh=class vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;let zt=vh;class Tn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||l!==h||c!==f||d!==m){let p=l*h+c*f+d*m+u*x;p<0&&(h=-h,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){const S=Math.acos(p),E=Math.sin(S);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E,l=l*g+h*a,c=c*g+f*a,d=d*g+m*a,u=u*g+x*a}else{l=l*g+h*a,c=c*g+f*a,d=d*g+m*a,u=u*g+x*a;const S=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=S,c*=S,d*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],h=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+d*u+l*f-c*h,t[e+1]=l*m+d*h+c*u-a*f,t[e+2]=c*m+d*f+a*h-l*u,t[e+3]=d*m-a*u-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=h*d*u+c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u-h*f*m;break;case"YXZ":this._x=h*d*u+c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u+h*f*m;break;case"ZXY":this._x=h*d*u-c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u-h*f*m;break;case"ZYX":this._x=h*d*u-c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u+h*f*m;break;case"YZX":this._x=h*d*u+c*f*m,this._y=c*f*u+h*d*m,this._z=c*d*m-h*f*u,this._w=c*d*u-h*f*m;break;case"XZY":this._x=h*d*u-c*f*m,this._y=c*f*u-h*d*m,this._z=c*d*m+h*f*u,this._w=c*d*u+h*f*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _h=class _h{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_h.prototype.isVector3=!0;let H=_h;const Va=new H,zh=new Tn,xh=class xh{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],S=s[1],E=s[4],_=s[7],M=s[2],w=s[5],v=s[8];return r[0]=o*x+a*S+l*M,r[3]=o*p+a*E+l*w,r[6]=o*g+a*_+l*v,r[1]=c*x+d*S+u*M,r[4]=c*p+d*E+u*w,r[7]=c*g+d*_+u*v,r[2]=h*x+f*S+m*M,r[5]=h*p+f*E+m*w,r[8]=h*g+f*_+m*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=d*o-a*c,h=a*l-d*r,f=c*r-o*l,m=e*u+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(s*c-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=h*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return Zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return Zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;let Qt=xh;const Wa=new Qt,kh=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){const i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:kh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:kh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}const fe=im();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xs;class sm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=Xr("canvas")),xs.width=t.width,xs.height=t.height;const s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Xr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rm=0;class Yc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xa(s[o].image)):r.push(Xa(s[o]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let om=0;const qa=new H;class rn extends Hi{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=ii,s=ii,r=Be,o=Mi,a=In,l=Mn,c=rn.DEFAULT_ANISOTROPY,d=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=vs(),this.name="",this.source=new Yc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qa).x}get height(){return this.source.getSize(qa).y}get depth(){return this.source.getSize(qa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ha:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ha:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Bd;rn.DEFAULT_ANISOTROPY=1;const Sh=class Sh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,_=(f+1)/2,M=(g+1)/2,w=(d+h)/4,v=(u+x)/4,y=(m+p)/4;return E>_&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=w/n,r=v/n):_>M?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=v/r,s=y/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(u-x)/S,this.z=(h-d)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;let Oe=Sh;class am extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yc(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends am{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ef extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lm extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Ca=class Ca{constructor(t,e,n,s,r,o,a,l,c,d,u,h,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,u,h,f,m,x,p)}set(t,e,n,s,r,o,a,l,c,d,u,h,f,m,x,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=d,g[10]=u,g[14]=h,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=o*d,f=o*u,m=a*d,x=a*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*d,f=l*u,m=c*d,x=c*u;e[0]=h+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=f*a-m,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*d,f=l*u,m=c*d,x=c*u;e[0]=h-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*d,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*d,f=o*u,m=a*d,x=a*u;e[0]=l*d,e[4]=m*c-f,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*d,e[4]=x-h*u,e[8]=m*u+f,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*u+m,e[10]=h-x*u}else if(t.order==="XZY"){const h=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=h*u+x,e[5]=o*d,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*d,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),oo.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=oo.x,s[8]=bn.x,s[1]=Ci.y,s[5]=oo.y,s[9]=bn.y,s[2]=Ci.z,s[6]=oo.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],S=n[3],E=n[7],_=n[11],M=n[15],w=s[0],v=s[4],y=s[8],R=s[12],A=s[1],D=s[5],L=s[9],I=s[13],C=s[2],z=s[6],U=s[10],k=s[14],Z=s[3],B=s[7],W=s[11],et=s[15];return r[0]=o*w+a*A+l*C+c*Z,r[4]=o*v+a*D+l*z+c*B,r[8]=o*y+a*L+l*U+c*W,r[12]=o*R+a*I+l*k+c*et,r[1]=d*w+u*A+h*C+f*Z,r[5]=d*v+u*D+h*z+f*B,r[9]=d*y+u*L+h*U+f*W,r[13]=d*R+u*I+h*k+f*et,r[2]=m*w+x*A+p*C+g*Z,r[6]=m*v+x*D+p*z+g*B,r[10]=m*y+x*L+p*U+g*W,r[14]=m*R+x*I+p*k+g*et,r[3]=S*w+E*A+_*C+M*Z,r[7]=S*v+E*D+_*z+M*B,r[11]=S*y+E*L+_*U+M*W,r[15]=S*R+E*I+_*k+M*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],u=t[6],h=t[10],f=t[14],m=t[3],x=t[7],p=t[11],g=t[15],S=l*f-c*h,E=a*f-c*u,_=a*h-l*u,M=o*f-c*d,w=o*h-l*d,v=o*u-a*d;return e*(x*S-p*E+g*_)-n*(m*S-p*M+g*w)+s*(m*E-x*M+g*v)-r*(m*_-x*w+p*v)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=t[9],h=t[10],f=t[11],m=t[12],x=t[13],p=t[14],g=t[15],S=e*a-n*o,E=e*l-s*o,_=e*c-r*o,M=n*l-s*a,w=n*c-r*a,v=s*c-r*l,y=d*x-u*m,R=d*p-h*m,A=d*g-f*m,D=u*p-h*x,L=u*g-f*x,I=h*g-f*p,C=S*I-E*L+_*D+M*A-w*R+v*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/C;return t[0]=(a*I-l*L+c*D)*z,t[1]=(s*L-n*I-r*D)*z,t[2]=(x*v-p*w+g*M)*z,t[3]=(h*w-u*v-f*M)*z,t[4]=(l*A-o*I-c*R)*z,t[5]=(e*I-s*A+r*R)*z,t[6]=(p*_-m*v-g*E)*z,t[7]=(d*v-h*_+f*E)*z,t[8]=(o*L-a*A+c*y)*z,t[9]=(n*A-e*L-r*y)*z,t[10]=(m*w-x*_+g*S)*z,t[11]=(u*_-d*w-f*S)*z,t[12]=(a*R-o*D-l*y)*z,t[13]=(e*D-n*R+s*y)*z,t[14]=(x*E-m*M-p*S)*z,t[15]=(d*M-u*E+h*S)*z,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,u=a+a,h=r*c,f=r*d,m=r*u,x=o*d,p=o*u,g=a*u,S=l*c,E=l*d,_=l*u,M=n.x,w=n.y,v=n.z;return s[0]=(1-(x+g))*M,s[1]=(f+_)*M,s[2]=(m-E)*M,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(h+g))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(m+E)*v,s[9]=(p-S)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ss.set(s[0],s[1],s[2]).length();const a=Ss.set(s[4],s[5],s[6]).length(),l=Ss.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Un.copy(this);const c=1/o,d=1/a,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=d,Un.elements[5]*=d,Un.elements[6]*=d,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Kn,l=!1){const c=this.elements,d=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Kn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ma)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn,l=!1){const c=this.elements,d=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s);let m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Kn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ma)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ca.prototype.isMatrix4=!0;let Ie=Ca;const Ss=new H,Un=new Ie,cm=new H(0,0,0),hm=new H(1,1,1),Ci=new H,oo=new H,bn=new H,Hh=new Ie,Gh=new Tn;class ps{constructor(t=0,e=0,n=0,s=ps.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ps.DEFAULT_ORDER="XYZ";class nf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let um=0;const Vh=new H,Ms=new Tn,di=new Ie,ao=new H,hr=new H,dm=new H,fm=new Tn,Wh=new H(1,0,0),Xh=new H(0,1,0),qh=new H(0,0,1),$h={type:"added"},pm={type:"removed"},ys={type:"childadded",child:null},$a={type:"childremoved",child:null};class Ze extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new H,e=new ps,n=new Tn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Qt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Vh.copy(t).applyQuaternion(this.quaternion),this.position.add(Vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(hr,ao,this.up):di.lookAt(ao,hr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(di),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),ys.child=t,this.dispatchEvent(ys),ys.child=null):Se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),$a.child=t,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),ys.child=t,this.dispatchEvent(ys),ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ze.DEFAULT_UP=new H(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Nn extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mm={type:"move"};class Ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=tm(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ka(o,r,t+1/3),this.g=Ka(o,r,t),this.b=Ka(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){const n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return fe.workingToColorSpace(cn.copy(this),t),Math.round(le(cn.r*255,0,255))*65536+Math.round(le(cn.g*255,0,255))*256+Math.round(le(cn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(cn.copy(this),e);const n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Pn){fe.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,s=cn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(lo);const n=Ga(Pi.h,lo.h,e),s=Ga(Pi.s,lo.s,e),r=Ga(Pi.l,lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Jt;Jt.NAMES=sf;class Kc extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const On=new H,fi=new H,Za=new H,pi=new H,ws=new H,bs=new H,Yh=new H,Ja=new H,Qa=new H,ja=new H,tl=new Oe,el=new Oe,nl=new Oe;class Ln{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),fi.subVectors(n,e),Za.subVectors(t,e);const o=On.dot(On),a=On.dot(fi),l=On.dot(Za),c=fi.dot(fi),d=fi.dot(Za),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(c*l-a*d)*h,m=(o*d-a*l)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return tl.setScalar(0),el.setScalar(0),nl.setScalar(0),tl.fromBufferAttribute(t,e),el.fromBufferAttribute(t,n),nl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(tl,r.x),o.addScaledVector(el,r.y),o.addScaledVector(nl,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),fi.subVectors(t,e),On.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ws.subVectors(s,n),bs.subVectors(r,n),Ja.subVectors(t,n);const l=ws.dot(Ja),c=bs.dot(Ja);if(l<=0&&c<=0)return e.copy(n);Qa.subVectors(t,s);const d=ws.dot(Qa),u=bs.dot(Qa);if(d>=0&&u<=d)return e.copy(s);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),e.copy(n).addScaledVector(ws,o);ja.subVectors(t,r);const f=ws.dot(ja),m=bs.dot(ja);if(m>=0&&f<=m)return e.copy(r);const x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(bs,a);const p=d*m-f*u;if(p<=0&&u-d>=0&&f-m>=0)return Yh.subVectors(r,s),a=(u-d)/(u-d+(f-m)),e.copy(s).addScaledVector(Yh,a);const g=1/(p+x+h);return o=x*g,a=h*g,e.copy(n).addScaledVector(ws,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Zr{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zn):zn.fromBufferAttribute(r,o),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),ho.subVectors(this.max,ur),Es.subVectors(t.a,ur),Ts.subVectors(t.b,ur),As.subVectors(t.c,ur),Li.subVectors(Ts,Es),Di.subVectors(As,Ts),qi.subVectors(Es,As);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-qi.z,qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,qi.z,0,-qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-qi.y,qi.x,0];return!il(e,Es,Ts,As,ho)||(e=[1,0,0,0,1,0,0,0,1],!il(e,Es,Ts,As,ho))?!1:(uo.crossVectors(Li,Di),e=[uo.x,uo.y,uo.z],il(e,Es,Ts,As,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const mi=[new H,new H,new H,new H,new H,new H,new H,new H],zn=new H,co=new Zr,Es=new H,Ts=new H,As=new H,Li=new H,Di=new H,qi=new H,ur=new H,ho=new H,uo=new H,$i=new H;function il(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$i.fromArray(i,r);const a=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),d=n.dot($i);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const ke=new H,fo=new zt;let gm=0;class Ve extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jd,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?Pa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.array)}}class rf extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class of extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}const vm=new Zr,dr=new H,sl=new H;class Jr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);const e=dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(sl)),this.expandByPoint(dr.copy(t.center).sub(sl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let _m=0;const Cn=new Ie,rl=new Ze,Rs=new H,En=new Zr,fr=new Zr,Ke=new H;class fn extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zp(t)?of:rf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(En.min,fr.min),En.expandByPoint(Ke),Ke.addVectors(En.max,fr.max),En.expandByPoint(Ke)):(En.expandByPoint(fr.min),En.expandByPoint(fr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Ke.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(t,c),Ke.add(Rs)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new H,l[R]=new H;const d=new H,u=new H,h=new H,f=new zt,m=new zt,x=new zt,p=new H,g=new H;function S(R,A,D){c[R]=c[A]=c[D]=1,d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,D),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,A),x.fromBufferAttribute(r,D),u.sub(d),h.sub(d),m.sub(f),x.sub(f);const L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(L),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(L),a[R].add(p),a[A].add(p),a[D].add(p),l[R].add(g),l[A].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,A=E.length;R<A;++R){const D=E[R],L=D.start,I=D.count;for(let C=L,z=L+I;C<z;C+=3)S(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const _=new H,M=new H,w=new H,v=new H;function y(R){w.fromBufferAttribute(s,R),v.copy(w);const A=a[R];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),M.crossVectors(v,A);const L=M.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,A=n.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,d=new H,u=new H;if(t)for(let h=0,f=t.count;h<f;h+=3){const m=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(d),l.add(d),c.add(d),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d);let f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let g=0;g<d;g++)h[m++]=c[f++]}return new Ve(h,d,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class af{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jd,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Kh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Kh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const mn=new H;class js{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Pa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new js(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jd(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):tf(t,this.data.array)}}const ol=new H,xm=new H,Sm=new Qt;class xi{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ol.subVectors(n,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sm.getNormalMatrix(t),s=this.coplanarPoint(ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Mm=0;class ir extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Oi,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pd,this.blendDst=Ld,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Mc extends ir{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cs;const pr=new H,Ps=new H,Ls=new H,Ds=new zt,mr=new zt,lf=new Ie,po=new H,gr=new H,mo=new H,Zh=new zt,al=new zt,Jh=new zt;class Qh extends Ze{constructor(t=new Mc){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new fn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new af(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new js(n,3,0,!1)),Cs.setAttribute("uv",new js(n,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new zt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Se('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;go(po.set(-.5,-.5,0),Ls,o,Ps,s,r),go(gr.set(.5,-.5,0),Ls,o,Ps,s,r),go(mo.set(.5,.5,0),Ls,o,Ps,s,r),Zh.set(0,0),al.set(1,0),Jh.set(1,1);let a=t.ray.intersectTriangle(po,gr,mo,!1,pr);if(a===null&&(go(gr.set(-.5,.5,0),Ls,o,Ps,s,r),al.set(0,1),a=t.ray.intersectTriangle(po,mo,gr,!1,pr),a===null))return;const l=t.ray.origin.distanceTo(pr);l<t.near||l>t.far||e.push({distance:l,point:pr.clone(),uv:Ln.getInterpolation(pr,po,gr,mo,Zh,al,Jh,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function go(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mr.x=r*Ds.x-s*Ds.y,mr.y=s*Ds.x+r*Ds.y):mr.copy(Ds),i.copy(t),i.x+=mr.x,i.y+=mr.y,i.applyMatrix4(lf)}const gi=new H,ll=new H,vo=new H,_o=new H;class Zc{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ll.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),_o.copy(this.origin).sub(ll);const r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=_o.dot(this.direction),l=-_o.dot(vo),c=_o.lengthSq(),d=Math.abs(1-o*o);let u,h,f,m;if(d>0)if(u=o*l-a,h=o*a-l,m=r*d,u>=0)if(h>=-m)if(h<=m){const x=1/d;u*=x,h*=x,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ll).addScaledVector(vo,h),f}intersectSphere(t,e){if(t.radius<0)return null;gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,u=t.x-o.x,h=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,S=n.y-o.y,E=n.z-o.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(d);let v,y,R,A,D,L,I,C,z,U,k,Z;if(_>=M&&_>=w?(R=l,L=u,z=m,Z=g,l>=0?(v=c,y=d,A=h,D=f,I=x,C=p,U=S,k=E):(v=d,y=c,A=f,D=h,I=p,C=x,U=E,k=S)):M>=w?(R=c,L=h,z=x,Z=S,c>=0?(v=d,y=l,A=f,D=u,I=p,C=m,U=E,k=g):(v=l,y=d,A=u,D=f,I=m,C=p,U=g,k=E)):(R=d,L=f,z=p,Z=E,d>=0?(v=l,y=c,A=u,D=h,I=m,C=x,U=g,k=S):(v=c,y=l,A=h,D=u,I=x,C=m,U=S,k=g)),R===0)return null;const B=v/R,W=y/R,et=1/R,at=A-B*L,At=D-W*L,$=I-B*z,ht=C-W*z,lt=U-B*Z,G=k-W*Z,Y=lt*ht-G*$,K=at*G-At*lt,pt=$*At-ht*at;if(s){if(Y<0||K<0||pt<0)return null}else if((Y<0||K<0||pt<0)&&(Y>0||K>0||pt>0))return null;const j=Y+K+pt;if(j===0)return null;const _t=et*(Y*L+K*z+pt*Z);return(j>0?_t<0:_t>0)?null:this.at(_t/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cf extends ir{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const jh=new Ie,Yi=new Zc,xo=new Jr,tu=new H,So=new H,Mo=new H,yo=new H,cl=new H,wo=new H,eu=new H,bo=new H;class Ce extends Ze{constructor(t=new fn,e=new cf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],u=r[l];d!==0&&(cl.fromBufferAttribute(u,t),o?wo.addScaledVector(cl,d):wo.addScaledVector(cl.sub(e),d))}e.add(wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(xo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(xo,tu)===null||Yi.origin.distanceToSquared(tu)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=o[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=S,M=E;_<M;_+=3){const w=a.getX(_),v=a.getX(_+1),y=a.getX(_+2);s=Eo(this,g,t,n,c,d,u,w,v,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const S=a.getX(p),E=a.getX(p+1),_=a.getX(p+2);s=Eo(this,o,t,n,c,d,u,S,E,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){const p=h[m],g=o[p.materialIndex],S=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=S,M=E;_<M;_+=3){const w=_,v=_+1,y=_+2;s=Eo(this,g,t,n,c,d,u,w,v,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const S=p,E=p+1,_=p+2;s=Eo(this,o,t,n,c,d,u,S,E,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function ym(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ki,a),l===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,So),i.getVertexPosition(l,Mo),i.getVertexPosition(c,yo);const d=ym(i,t,e,n,So,Mo,yo,eu);if(d){const u=new H;Ln.getBarycoord(eu,So,Mo,yo,u),s&&(d.uv=Ln.getInterpolatedAttribute(s,a,l,c,u,new zt)),r&&(d.uv1=Ln.getInterpolatedAttribute(r,a,l,c,u,new zt)),o&&(d.normal=Ln.getInterpolatedAttribute(o,a,l,c,u,new H),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new H,materialIndex:0};Ln.getNormal(So,Mo,yo,h.normal),d.face=h,d.barycoord=u}return d}class yc extends rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_e,d=_e,u,h){super(null,o,a,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class To extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ki=new Jr,wm=new zt(.5,.5),Ao=new H;class va{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],S=r[12],E=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,f-d,g-m,M-S).normalize(),s[1].setComponents(c+o,f+d,g+m,M+S).normalize(),s[2].setComponents(c+a,f+u,g+x,M+E).normalize(),s[3].setComponents(c-a,f-u,g-x,M-E).normalize(),n)s[4].setComponents(l,h,p,_).normalize(),s[5].setComponents(c-l,f-h,g-p,M-_).normalize();else if(s[4].setComponents(c-l,f-h,g-p,M-_).normalize(),e===Kn)s[5].setComponents(c+l,f+h,g+p,M+_).normalize();else if(e===ma)s[5].setComponents(l,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);const e=wm.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const nu=new Ie;class Jc{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new va),n[s].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new va),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Jc().copy(this)}}class bm extends ir{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _a=new H,xa=new H,iu=new Ie,vr=new Zc,Ro=new Jr,hl=new H,su=new H;class Em extends Ze{constructor(t=new fn,e=new bm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_a.fromBufferAttribute(e,s-1),xa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_a.distanceTo(xa);t.setAttribute("lineDistance",new We(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;iu.copy(s).invert(),vr.copy(t.ray).applyMatrix4(iu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){const g=d.getX(x),S=d.getX(x+1),E=Co(this,t,vr,l,g,S,x);E&&e.push(E)}if(this.isLineLoop){const x=d.getX(m-1),p=d.getX(f),g=Co(this,t,vr,l,x,p,m-1);g&&e.push(g)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=c){const g=Co(this,t,vr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){const x=Co(this,t,vr,l,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Co(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(_a.fromBufferAttribute(a,s),xa.fromBufferAttribute(a,r),e.distanceSqToSegment(_a,xa,hl,su)>n)return;hl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(hl);if(!(c<t.near||c>t.far))return{distance:c,point:su.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ru=new H,ou=new H;class Tm extends Em{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ru.fromBufferAttribute(e,s),ou.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ru.distanceTo(ou);t.setAttribute("lineDistance",new We(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hf extends rn{constructor(t=[],e=Js,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qc extends rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tr extends rn{constructor(t,e,n=li,s,r,o,a=_e,l=_e,c,d=Bi,u=1){if(d!==Bi&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:u};super(h,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class uf extends tr{constructor(t,e=li,n=Js,s,r,o=_e,a=_e,l,c=Bi){const d={width:t,height:t,depth:1},u=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class df extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ri extends fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],u=[];let h=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(u,2));function m(x,p,g,S,E,_,M,w,v,y,R){const A=_/v,D=M/y,L=_/2,I=M/2,C=w/2,z=v+1,U=y+1;let k=0,Z=0;const B=new H;for(let W=0;W<U;W++){const et=W*D-I;for(let at=0;at<z;at++){const At=at*A-L;B[x]=At*S,B[p]=et*E,B[g]=C,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[g]=w>0?1:-1,d.push(B.x,B.y,B.z),u.push(at/v),u.push(1-W/y),k+=1}}for(let W=0;W<y;W++)for(let et=0;et<v;et++){const at=h+et+z*W,At=h+et+z*(W+1),$=h+(et+1)+z*(W+1),ht=h+(et+1)+z*W;l.push(at,At,ht),l.push(At,$,ht),Z+=6}a.addGroup(f,Z,R),f+=Z,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class jc extends fn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],f=[];let m=0;const x=[],p=n/2;let g=0;S(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function S(){const _=new H,M=new H;let w=0;const v=(e-t)/n;for(let y=0;y<=r;y++){const R=[],A=y/r,D=A*(e-t)+t;for(let L=0;L<=s;L++){const I=L/s,C=I*l+a,z=Math.sin(C),U=Math.cos(C);M.x=D*z,M.y=-A*n+p,M.z=D*U,u.push(M.x,M.y,M.z),_.set(z,v,U).normalize(),h.push(_.x,_.y,_.z),f.push(I,1-A),R.push(m++)}x.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){const A=x[R][y],D=x[R+1][y],L=x[R+1][y+1],I=x[R][y+1];(t>0||R!==0)&&(d.push(A,D,I),w+=3),(e>0||R!==r-1)&&(d.push(D,L,I),w+=3)}c.addGroup(g,w,0),g+=w}function E(_){const M=m,w=new zt,v=new H;let y=0;const R=_===!0?t:e,A=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*A,0),h.push(0,A,0),f.push(.5,.5),m++;const D=m;for(let L=0;L<=s;L++){const C=L/s*l+a,z=Math.cos(C),U=Math.sin(C);v.x=R*U,v.y=p*A,v.z=R*z,u.push(v.x,v.y,v.z),h.push(0,A,0),w.x=z*.5+.5,w.y=U*.5*A+.5,f.push(w.x,w.y),m++}for(let L=0;L<s;L++){const I=M+L,C=D+L;_===!0?d.push(C,C+1,I):d.push(C+1,C,I),y+=3}c.addGroup(g,y,_===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $n extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=t/a,h=e/l,f=[],m=[],x=[],p=[];for(let g=0;g<d;g++){const S=g*h-o;for(let E=0;E<c;E++){const _=E*u-r;m.push(_,-S,0),x.push(0,0,1),p.push(E/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){const E=S+c*g,_=S+c*(g+1),M=S+1+c*(g+1),w=S+1+c*g;f.push(E,_,w),f.push(_,M,w)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}function er(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(au(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(au(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){const t={};for(let e=0;e<i.length;e++){const n=er(i[e]);for(const s in n)t[s]=n[s]}return t}function au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Am(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ff(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const Rm={clone:er,merge:gn};var Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends ir{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Lm extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Dm extends ir{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Im extends ir{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const ul={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(lu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!lu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function lu(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class Nm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Fm=new Nm;class th{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}th.DEFAULT_MATERIAL_NAME="__DEFAULT";const Is=new WeakMap;class Um extends th{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ul.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Is.get(o);u===void 0&&(u=[],Is.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Xr("img");function l(){d(),e&&e(this);const u=Is.get(this)||[];for(let h=0;h<u.length;h++){const f=u[h];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function c(u){d(),s&&s(u),ul.remove(`image:${t}`);const h=Is.get(this)||[];for(let f=0;f<h.length;f++){const m=h[f];m.onError&&m.onError(u)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ul.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class Om extends th{constructor(t){super(t)}load(t,e,n,s){const r=new rn,o=new Um(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}const Po=new H,Lo=new Tn,jn=new H;class pf extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Po,Lo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Lo,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Po,Lo,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Lo,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new H,cu=new zt,hu=new zt;class Vn extends pf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class eh extends pf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zm extends fn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ns=-90,Fs=1;class wc extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(Ns,Fs,t,e);s.layers=this.layers,this.add(s);const r=new Vn(Ns,Fs,t,e);r.layers=this.layers,this.add(r);const o=new Vn(Ns,Fs,t,e);o.layers=this.layers,this.add(o);const a=new Vn(Ns,Fs,t,e);a.layers=this.layers,this.add(a);const l=new Vn(Ns,Fs,t,e);l.layers=this.layers,this.add(l);const c=new Vn(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class km extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class uu{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Bm extends Hi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function du(i,t,e,n){const s=Hm(n);switch(e){case Xd:return i*t;case $d:return i*t/s.components*s.byteLength;case Xc:return i*t/s.components*s.byteLength;case fs:return i*t*2/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case qd:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case qo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case $l:return Math.max(i,16)*Math.max(t,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case Yl:case Kl:case Jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zl:case ua:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case vc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hm(i){switch(i){case Mn:case Hd:return{byteLength:1,components:1};case Wr:case Gd:case Qn:return{byteLength:2,components:1};case Vc:case Wc:return{byteLength:2,components:4};case li:case Gc:case si:return{byteLength:4,components:1};case Vd:case Wd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hc}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hc);function mf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gm(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<u.length;f++){const m=u[h],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,u[h]=x)}u.length=h+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wm=`#ifdef USE_ALPHAHASH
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
#endif`,Xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Km=`#ifdef USE_AOMAP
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
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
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
#endif`,Qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ng=`#ifdef USE_IRIDESCENCE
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
#endif`,ig=`#ifdef USE_BUMPMAP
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
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dg=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_g="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,Hg=`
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
#endif`,Gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ev=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nv=`#if defined( USE_MORPHCOLORS )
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
#endif`,iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`#ifdef USE_MORPHTARGETS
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
#endif`,rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,av=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uv=`#ifdef USE_NORMALMAP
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
#endif`,dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Av=`float getShadowMask() {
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
}`,Rv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Dv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vv=`uniform sampler2D t2D;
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`uniform float backgroundBlurriness;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yv=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,Zv=`#define DISTANCE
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
}`,Jv=`#define DISTANCE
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`uniform float scale;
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
}`,e_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#define LAMBERT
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
}`,r_=`#define LAMBERT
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
}`,o_=`#define MATCAP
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
}`,a_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,h_=`#define PHONG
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
}`,u_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,v_=`uniform vec3 diffuse;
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
}`,__=`#include <common>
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
}`,x_=`uniform vec3 color;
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
}`,S_=`uniform float rotation;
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
}`,M_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Vm,alphahash_pars_fragment:Wm,alphamap_fragment:Xm,alphamap_pars_fragment:qm,alphatest_fragment:$m,alphatest_pars_fragment:Ym,aomap_fragment:Km,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:Qm,begin_vertex:jm,beginnormal_vertex:tg,bsdfs:eg,iridescence_fragment:ng,bumpmap_pars_fragment:ig,clipping_planes_fragment:sg,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:og,clipping_planes_vertex:ag,color_fragment:lg,color_pars_fragment:cg,color_pars_vertex:hg,color_vertex:ug,common:dg,defaultnormal_vertex:fg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:vg,colorspace_fragment:_g,colorspace_pars_fragment:xg,envmap_fragment:Sg,envmap_common_pars_fragment:Mg,envmap_pars_fragment:yg,envmap_pars_vertex:wg,envmap_physical_pars_fragment:Ng,envmap_vertex:bg,fog_vertex:Eg,fog_pars_vertex:Tg,fog_fragment:Ag,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Pg,lights_lambert_fragment:Lg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Ig,lights_toon_fragment:Fg,lights_toon_pars_fragment:Ug,lights_phong_fragment:Og,lights_phong_pars_fragment:zg,lights_physical_fragment:kg,lights_physical_pars_fragment:Bg,lights_fragment_begin:Hg,lights_fragment_maps:Gg,lights_fragment_end:Vg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Yg,map_fragment:Kg,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:tv,morphinstance_vertex:ev,morphcolor_vertex:nv,morphnormal_vertex:iv,morphtarget_pars_vertex:sv,morphtarget_vertex:rv,normal_fragment_begin:ov,normal_fragment_maps:av,normal_pars_fragment:lv,normal_pars_vertex:cv,normal_vertex:hv,normalmap_pars_fragment:uv,clearcoat_normal_fragment_begin:dv,clearcoat_normal_fragment_maps:fv,clearcoat_pars_fragment:pv,iridescence_pars_fragment:mv,opaque_fragment:gv,packing:vv,premultiplied_alpha_fragment:_v,project_vertex:xv,dithering_fragment:Sv,dithering_pars_fragment:Mv,roughnessmap_fragment:yv,roughnessmap_pars_fragment:wv,shadowmap_pars_fragment:bv,shadowmap_pars_vertex:Ev,shadowmap_vertex:Tv,shadowmask_pars_fragment:Av,skinbase_vertex:Rv,skinning_pars_vertex:Cv,skinning_vertex:Pv,skinnormal_vertex:Lv,specularmap_fragment:Dv,specularmap_pars_fragment:Iv,tonemapping_fragment:Nv,tonemapping_pars_fragment:Fv,transmission_fragment:Uv,transmission_pars_fragment:Ov,uv_pars_fragment:zv,uv_pars_vertex:kv,uv_vertex:Bv,worldpos_vertex:Hv,background_vert:Gv,background_frag:Vv,backgroundCube_vert:Wv,backgroundCube_frag:Xv,cube_vert:qv,cube_frag:$v,depth_vert:Yv,depth_frag:Kv,distance_vert:Zv,distance_frag:Jv,equirect_vert:Qv,equirect_frag:jv,linedashed_vert:t_,linedashed_frag:e_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:s_,meshlambert_frag:r_,meshmatcap_vert:o_,meshmatcap_frag:a_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:h_,meshphong_frag:u_,meshphysical_vert:d_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:v_,shadow_vert:__,shadow_frag:x_,sprite_vert:S_,sprite_frag:M_},Pt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ni={basic:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:gn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:gn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:gn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:gn([Pt.points,Pt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:gn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:gn([Pt.common,Pt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:gn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:gn([Pt.sprite,Pt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:gn([Pt.common,Pt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:gn([Pt.lights,Pt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ni.physical={uniforms:gn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Do={r:0,b:0,g:0},y_=new Ie,gf=new Qt;gf.set(-1,0,0,0,1,0,0,0,1);function w_(i,t,e,n,s,r){const o=new Jt(0);let a=s===!0?0:1,l,c,d=null,u=0,h=null;function f(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){const _=S.backgroundBlurriness>0;E=t.get(E,_)}return E}function m(S){let E=!1;const _=f(S);_===null?p(o,a):_&&_.isColor&&(p(_,1),E=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,E){const _=f(E);_&&_.isCubeTexture?(c===void 0&&(c=new Ce(new ri(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:er(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(E.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=fe.getTransfer(_.colorSpace)!==Ee,(d!==_||u!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ce(new $n(2,2),new Rn({name:"BackgroundMaterial",uniforms:er(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=fe.getTransfer(_.colorSpace)!==Ee,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,E){S.getRGB(Do,ff(i)),e.buffers.color.setClear(Do.r,Do.g,Do.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,p(o,a)},render:m,addToRenderList:x,dispose:g}}function b_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(D,L,I,C,z){let U=!1;const k=u(D,C,I,L);r!==k&&(r=k,c(r.object)),U=f(D,C,I,z),U&&m(D,C,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(D,L,I,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function u(D,L,I,C){const z=C.wireframe===!0;let U=n[L.id];U===void 0&&(U={},n[L.id]=U);const k=D.isInstancedMesh===!0?D.id:0;let Z=U[k];Z===void 0&&(Z={},U[k]=Z);let B=Z[I.id];B===void 0&&(B={},Z[I.id]=B);let W=B[z];return W===void 0&&(W=h(l()),B[z]=W),W}function h(D){const L=[],I=[],C=[];for(let z=0;z<e;z++)L[z]=0,I[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,L,I,C){const z=r.attributes,U=L.attributes;let k=0;const Z=I.getAttributes();for(const B in Z)if(Z[B].location>=0){const et=z[B];let at=U[B];if(at===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(at=D.instanceColor)),et===void 0||et.attribute!==at||at&&et.data!==at.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function m(D,L,I,C){const z={},U=L.attributes;let k=0;const Z=I.getAttributes();for(const B in Z)if(Z[B].location>=0){let et=U[B];et===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));const at={};at.attribute=et,et&&et.data&&(at.data=et.data),z[B]=at,k++}r.attributes=z,r.attributesNum=k,r.index=C}function x(){const D=r.newAttributes;for(let L=0,I=D.length;L<I;L++)D[L]=0}function p(D){g(D,0)}function g(D,L){const I=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;I[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),z[D]!==L&&(i.vertexAttribDivisor(D,L),z[D]=L)}function S(){const D=r.newAttributes,L=r.enabledAttributes;for(let I=0,C=L.length;I<C;I++)L[I]!==D[I]&&(i.disableVertexAttribArray(I),L[I]=0)}function E(D,L,I,C,z,U,k){k===!0?i.vertexAttribIPointer(D,L,I,z,U):i.vertexAttribPointer(D,L,I,C,z,U)}function _(D,L,I,C){x();const z=C.attributes,U=I.getAttributes(),k=L.defaultAttributeValues;for(const Z in U){const B=U[Z];if(B.location>=0){let W=z[Z];if(W===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){const et=W.normalized,at=W.itemSize,At=t.get(W);if(At===void 0)continue;const $=At.buffer,ht=At.type,lt=At.bytesPerElement,G=ht===i.INT||ht===i.UNSIGNED_INT||W.gpuType===Gc;if(W.isInterleavedBufferAttribute){const Y=W.data,K=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,pt=W.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let j=0;j<B.locationSize;j++)g(B.location+j,Y.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let j=0;j<B.locationSize;j++)p(B.location+j);i.bindBuffer(i.ARRAY_BUFFER,$);for(let j=0;j<B.locationSize;j++)E(B.location+j,at/B.locationSize,ht,et,K*lt,(pt+at/B.locationSize*j)*lt,G)}else{if(W.isInstancedBufferAttribute){for(let Y=0;Y<B.locationSize;Y++)g(B.location+Y,W.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Y=0;Y<B.locationSize;Y++)p(B.location+Y);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Y=0;Y<B.locationSize;Y++)E(B.location+Y,at/B.locationSize,ht,et,at*lt,at/B.locationSize*Y*lt,G)}}else if(k!==void 0){const et=k[Z];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(B.location,et);break;case 3:i.vertexAttrib3fv(B.location,et);break;case 4:i.vertexAttrib4fv(B.location,et);break;default:i.vertexAttrib1fv(B.location,et)}}}}S()}function M(){R();for(const D in n){const L=n[D];for(const I in L){const C=L[I];for(const z in C){const U=C[z];for(const k in U)d(U[k].object),delete U[k];delete C[z]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;const L=n[D.id];for(const I in L){const C=L[I];for(const z in C){const U=C[z];for(const k in U)d(U[k].object),delete U[k];delete C[z]}}delete n[D.id]}function v(D){for(const L in n){const I=n[L];for(const C in I){const z=I[C];if(z[D.id]===void 0)continue;const U=z[D.id];for(const k in U)d(U[k].object),delete U[k];delete z[D.id]}}}function y(D){for(const L in n){const I=n[L],C=D.isInstancedMesh===!0?D.id:0,z=I[C];if(z!==void 0){for(const U in z){const k=z[U];for(const Z in k)d(k[Z].object),delete k[Z];delete z[U]}delete I[C],Object.keys(I).length===0&&delete n[L]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function E_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let f=0;f<d;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function T_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==In&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const y=v===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Mn&&v!==si&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(Kt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:_,maxSamples:M,samples:w}}function A_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new xi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?d(null):c();else{const S=r?0:n,E=S*4;let _=g.clippingState||null;l.value=_,_=d(m,h,E,f);for(let M=0;M!==E;++M)_[M]=e[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,m){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=l.value,m!==!0||p===null){const g=f+x*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,_=f;E!==x;++E,_+=4)o.copy(u[E]).applyMatrix4(S,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}class nh extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Vs});r.uniforms.tEquirect.value=e;const o=new Ce(s,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Be),new wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const fu=256,R_=3,C_=20,vf=256,_f=16,P_=3,L_=new H,D_=new Jt;class Sa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wc(1,10,null),this._boxMesh=new Ce(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=L_}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(D_));const p=new wc(n,s,d);return p.position.copy(a),p.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(fu,em(t))}_fromTexture(t,e){t.mapping===Js||t.mapping===Vr?this._setSize(t.image.length===0?fu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=pu(t,!1,!1),n=Math.log2(t)-R_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Js||t.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I_(),this._integrationMaterial=N_());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/_f);for(let o=0;o<=n;o++){const a=Sa.lodToRoughness(o,n);if(o>n-P_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(vf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F_());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function pu(i,t,e){return new nh(i,{minFilter:Mi,generateMipmaps:t,type:Qn,colorSpace:fa,depthBuffer:e})}function Qr(i,t,e){return new Rn({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:wn,blending:Vs,depthTest:!1,depthWrite:!1})}function I_(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function N_(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function F_(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C_}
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
	`)}function mu(){return Qr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gu(){return Qr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){const f=h.mapping;if(f===Oa||f===za)if(t.has(h)){const m=t.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const x=new nh(m.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,m=f===Oa||f===za,x=f===Js||f===Vr;if(m||x){let p=e.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Sa(i)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return m&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new Sa(i)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function a(h,f){return f===Oa?h.mapping=Js:f===za&&(h.mapping=Vr),h}function l(h){let f=0;const m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function c(h){const f=h.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(h){const f=h.target;f.removeEventListener("dispose",d);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function O_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Zo("WebGLRenderer: "+n+" extension not supported."),s}}}function z_(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);const x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function d(m){const x=m.attributes;for(const p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const S=x!==null?x.array.length:p.array.length/3-1,E=p.count>=65535?of:rf,_=new E(Math.ceil(S/3)*6,1),M=_.array;if(x!==null){const v=x.array;g=x.version;for(let y=0,R=0;y<S;y+=3){const A=v[y+0],D=v[y+1],L=v[y+2];M[R++]=A,M[R++]=D,M[R++]=D,M[R++]=L,M[R++]=L,M[R++]=A}}else{g=p.version;for(let v=0,y=0;v<S;v+=3){const R=v+0,A=v+1,D=v+2;M[y++]=R,M[y++]=A,M[y++]=A,M[y++]=D,M[y++]=D,M[y++]=R}}_.version=g;const w=r.get(m);w&&t.remove(w),r.set(m,_)}function h(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:h,dispose:f}}function k_(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function c(u,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,u*o,f),e.update(h,n,f))}function d(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function B_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Se("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H_(i,t,e){const n=new WeakMap,s=new Oe;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let R=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let _=a.attributes.position.count*E,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*M*4*u),v=new ef(w,_,M,u);v.type=si,v.needsUpdate=!0;const y=E*4;for(let A=0;A<u;A++){const D=p[A],L=g[A],I=S[A],C=_*M*4*A;for(let z=0;z<D.count;z++){const U=z*y;f===!0&&(s.fromBufferAttribute(D,z),w[C+U+0]=s.x,w[C+U+1]=s.y,w[C+U+2]=s.z,w[C+U+3]=0),m===!0&&(s.fromBufferAttribute(L,z),w[C+U+4]=s.x,w[C+U+5]=s.y,w[C+U+6]=s.z,w[C+U+7]=0),x===!0&&(s.fromBufferAttribute(I,z),w[C+U+8]=s.x,w[C+U+9]=s.y,w[C+U+10]=s.z,w[C+U+11]=I.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new zt(_,M)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function G_(i,t,e,n,s){let r=new WeakMap;function o(c){const d=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}const V_={[Id]:"LINEAR_TONE_MAPPING",[Nd]:"REINHARD_TONE_MAPPING",[Fd]:"CINEON_TONE_MAPPING",[Ud]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Od]:"CUSTOM_TONE_MAPPING"};function W_(i,t,e,n,s,r){const o=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const d=new fn;d.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new We([0,2,0,0,2,0],2));const u=new Lm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ce(d,u),f=new eh(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,S=null,E=[],_=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let v=0;v<E.length;v++){const y=E[v];y.setSize&&y.setSize(M,w)}},this.setEffects=function(M){E=M,_=E.length>0&&E[0].isRenderPass===!0;const w=o.width,v=o.height;E.length>0&&a===null&&(a=new An(w,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new An(w,v,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&E.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new tr(w,v),r===!0&&(c.format=Fi,c.type=Qs)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<E.length;R++){const A=E[R];A.setSize&&A.setSize(w,v),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(M,w){if(p||M.toneMapping===yi&&E.length===0)return!1;if(S=w,w!==null){const v=w.width,y=w.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return _===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=yi,!0},this.hasRenderPass=function(){return _},this.end=function(M,w){M.toneMapping=g,p=!0;let v=o,y=a;for(let R=0;R<E.length;R++){const A=E[R];A.enabled!==!1&&(A.render(M,y,v,w),A.needsSwap!==!1&&(v=y,y=y===a?l:a))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,u.defines={},fe.getTransfer(m)===Ee&&(u.defines.SRGB_TRANSFER="");const R=V_[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(S),M.render(h,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),u.dispose()}}const xf=new rn,Sf=new tr(1,1),Mf=new uf(1),yf=new ef,wf=new lm,bf=new hf,vu=[],_u=[],xu=new Float32Array(16),Su=new Float32Array(9),Mu=new Float32Array(4);function sr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function La(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function $_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Y_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function K_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Mu.set(n),i.uniformMatrix2fv(this.addr,!1,Mu),qe(e,n)}}function Z_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),qe(e,n)}}function J_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),qe(e,n)}}function Q_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function tx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function ex(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function nx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function sx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Da(i){return i.version===0&&(i.compareFunction=Zd,i.needsUpdate=!0),i}function ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Da(Sf):r=xf,e.setTexture2D(t||r,s)}function ax(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wf,s)}function lx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Da(Mf):r=bf,e.setTextureCube(t||r,s)}function cx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yf,s)}function hx(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return $_;case 35666:return Y_;case 35674:return K_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return Q_;case 35667:case 35671:return j_;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(i,t){i.uniform1fv(this.addr,t)}function dx(i,t){const e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function fx(i,t){const e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function px(i,t){const e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function mx(i,t){const e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gx(i,t){const e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vx(i,t){const e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _x(i,t){i.uniform1iv(this.addr,t)}function xx(i,t){i.uniform2iv(this.addr,t)}function Sx(i,t){i.uniform3iv(this.addr,t)}function Mx(i,t){i.uniform4iv(this.addr,t)}function yx(i,t){i.uniform1uiv(this.addr,t)}function wx(i,t){i.uniform2uiv(this.addr,t)}function bx(i,t){i.uniform3uiv(this.addr,t)}function Ex(i,t){i.uniform4uiv(this.addr,t)}function Tx(i,t,e){const n=this.cache,s=t.length,r=La(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Da(Sf):o=xf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ax(i,t,e){const n=this.cache,s=t.length,r=La(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||wf,r[o])}function Rx(i,t,e){const n=this.cache,s=t.length,r=La(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Da(Mf):o=bf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Cx(i,t,e){const n=this.cache,s=t.length,r=La(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yf,r[o])}function Px(i){switch(i){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return xx;case 35668:case 35672:return Sx;case 35669:case 35673:return Mx;case 5125:return yx;case 36294:return wx;case 36295:return bx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}class Lx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hx(e.type)}}class Dx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}}class Ix{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const dl=/(\w+)(\])?(\[|\.)?/g;function yu(i,t){i.seq.push(t),i.map[t.id]=t}function Nx(i,t,e){const n=i.name,s=n.length;for(dl.lastIndex=0;;){const r=dl.exec(n),o=dl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yu(e,c===void 0?new Lx(a,i,t):new Dx(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ix(a),yu(e,u)),e=u}}}class Qo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Nx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function wu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fx=37297;let Ux=0;function Ox(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const bu=new Qt;function zx(i){fe._getMatrix(bu,fe.workingColorSpace,i);const t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ox(i.getShaderSource(t),a)}else return r}function kx(i,t){const e=zx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Bx={[Id]:"Linear",[Nd]:"Reinhard",[Fd]:"Cineon",[Ud]:"ACESFilmic",[zd]:"AgX",[kd]:"Neutral",[Od]:"Custom"};function Hx(i,t){const e=Bx[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Io=new H;function Gx(){fe.getLuminanceCoefficients(Io);const i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Wx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Pr(i){return i!==""}function Tu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(qx,$x)}function $x(i,t){const e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bc(e)}const Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(Yx,Kx)}function Kx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const Zx={[Xo]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function Jx(i){return Zx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Qx={[Vr]:"ENVMAP_MODE_REFRACTION"};function jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const t1={[Dd]:"ENVMAP_BLENDING_MULTIPLY",[kp]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function n1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Jx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=jx(e),u=e1(e),h=Vx(e),f=Wx(r),m=s.createProgram();let x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(x=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?se.tonemapping_pars_fragment:"",e.toneMapping!==yi?Hx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),Gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),o=bc(o),o=Tu(o,e),o=Au(o,e),a=bc(a),a=Tu(a,e),a=Au(a,e),o=Ru(o),a=Ru(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=g+x+o,E=g+p+a,_=wu(s,s.VERTEX_SHADER,S),M=wu(s,s.FRAGMENT_SHADER,E);s.attachShader(m,_),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",C=D.trim(),z=L.trim(),U=I.trim();let k=!0,Z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,M);else{const B=Eu(s,_,"vertex"),W=Eu(s,M,"fragment");Se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+B+`
`+W)}else C!==""?Kt("WebGLProgram: Program Info Log:",C):(z===""||U==="")&&(Z=!1);Z&&(A.diagnostics={runnable:k,programLog:C,vertexShader:{log:z,prefix:x},fragmentShader:{log:U,prefix:p}})}s.deleteShader(_),s.deleteShader(M),v=new Qo(s,m),y=Xx(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,Fx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ux++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}let i1=0;class s1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new r1(t),e.set(t,n)),n}}class r1{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}}function o1(i){return i===fs||i===ua||i===da}function a1(i,t,e,n,s,r){const o=new nf,a=new s1,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,R,A,D,L){const I=A.fog,C=D.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||z,U),Z=h[v.type];let B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));const W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=W!==void 0?W.length:0;let at=0;C.morphAttributes.position!==void 0&&(at=1),C.morphAttributes.normal!==void 0&&(at=2),C.morphAttributes.color!==void 0&&(at=3);let At,$,ht,lt;if(Z){const Ct=ni[Z];At=Ct.vertexShader,$=Ct.fragmentShader}else{At=v.vertexShader,$=v.fragmentShader;const Ct=a.getVertexShaderStage(v),be=a.getFragmentShaderStage(v);a.update(v,Ct,be),ht=Ct.id,lt=be.id}const G=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),K=D.isInstancedMesh===!0,pt=D.isBatchedMesh===!0,j=!!v.map,_t=!!v.matcap,Rt=!!k,xt=Rt&&k.isPMREMTexture===!0,Bt=!!v.aoMap,kt=!!v.lightMap,$t=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,xe=!!v.displacementMap,re=!!v.emissiveMap,we=!!v.metalnessMap,me=!!v.roughnessMap,Re=v.anisotropy>0,F=v.clearcoat>0,qt=v.diffuseRoughness>0,Yt=v.dispersion>0,ee=v.retroreflectivity>0,ct=v.iridescence>0,ae=v.sheen>0,Ht=v.transmission>0,Vt=Re&&!!v.anisotropyMap,P=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,V=F&&!!v.clearcoatRoughnessMap,ut=qt&&!!v.diffuseRoughnessMap,ot=ct&&!!v.iridescenceMap,St=ct&&!!v.iridescenceThicknessMap,Et=ae&&!!v.sheenColorMap,it=ae&&!!v.sheenRoughnessMap,st=!!v.specularMap,yt=!!v.specularColorMap,N=!!v.specularIntensityMap,rt=Ht&&!!v.transmissionMap,tt=Ht&&!!v.thicknessMap,wt=!!v.gradientMap,gt=!!v.alphaMap,Mt=v.alphaTest>0,Gt=!!v.alphaHash,ie=!!v.extensions;let dt=yi;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(dt=i.toneMapping);const Xt=xt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ne={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:$,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:pt,batchingColor:pt&&D._colorsTexture!==null,instancing:K,instancingColor:K&&D.instanceColor!==null,instancingMorph:K&&D.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:_t,envMap:Rt,envMapMode:Rt&&k.mapping,envMapPMREM:xt,envMapMaxLod:xt?Xt.length-1:null,envMapSize:xt?Xt[0].width:null,aoMap:Bt,lightMap:kt,bumpMap:$t,normalMap:It,displacementMap:xe,emissiveMap:re,normalMapObjectSpace:It&&v.normalMapType===Vp,normalMapTangentSpace:It&&v.normalMapType===Fh,packedNormalMap:It&&v.normalMapType===Fh&&o1(v.normalMap.format),metalnessMap:we,roughnessMap:me,anisotropy:Re,anisotropyMap:Vt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:qt,diffuseRoughnessMap:ut,dispersion:Yt,retroreflection:ee,iridescence:ct,iridescenceMap:ot,iridescenceThicknessMap:St,sheen:ae,sheenColorMap:Et,sheenRoughnessMap:it,specularMap:st,specularColorMap:yt,specularIntensityMap:N,transmission:Ht,transmissionMap:rt,thicknessMap:tt,gradientMap:wt,opaque:v.transparent===!1&&v.blending===Oi&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:Mt,alphaHash:Gt,combine:v.combine,mapUv:j&&f(v.map.channel),aoMapUv:Bt&&f(v.aoMap.channel),lightMapUv:kt&&f(v.lightMap.channel),bumpMapUv:$t&&f(v.bumpMap.channel),normalMapUv:It&&f(v.normalMap.channel),displacementMapUv:xe&&f(v.displacementMap.channel),emissiveMapUv:re&&f(v.emissiveMap.channel),metalnessMapUv:we&&f(v.metalnessMap.channel),roughnessMapUv:me&&f(v.roughnessMap.channel),anisotropyMapUv:Vt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:St&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(v.sheenRoughnessMap.channel),specularMapUv:st&&f(v.specularMap.channel),specularColorMapUv:yt&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:rt&&f(v.transmissionMap.channel),thicknessMapUv:tt&&f(v.thicknessMap.channel),alphaMapUv:gt&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(It||Re),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(j||gt),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:at,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:re&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function x(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(y,v),g(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function p(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function S(v){const y=h[v.type];let R;if(y){const A=ni[y];R=Rm.clone(A.uniforms)}else R=v.uniforms;return R}function E(v,y){let R=d.get(y);return R!==void 0?++R.usedTimes:(R=new n1(i,y,v,s),c.push(R),d.set(y,R)),R}function _(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:S,acquireProgram:E,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:w}}function l1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function c1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,x,p,g){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[t]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=m,S.materialVariant=o(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=p,S.group=g),t++,S}function l(h,f,m,x,p,g,S){S.reversedDepth===!0&&(p=-p);const E=a(h,f,m,x,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(h,f,m,x,p,g){const S=a(h,f,m,x,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function d(h,f){e.length>1&&e.sort(h||c1),n.length>1&&n.sort(f||Pu),s.length>1&&s.sort(f||Pu)}function u(){for(let h=t,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function h1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Lu,i.set(n,[o])):s>=r.length?(o=new Lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function u1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Jt};break;case"SpotLight":e={position:new H,direction:new H,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function d1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let f1=0;function p1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m1(i){const t=new u1,e=d1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new Ie,o=new Ie;function a(c){let d=0,u=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,S=0,E=0,_=0,M=0,w=0,v=0,y=0,R=0,A=0;c.sort(p1);for(let L=0,I=c.length;L<I;L++){const C=c[L],z=C.color,U=C.intensity,k=C.distance;let Z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===fs?Z=C.shadow.map.texture:Z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)d+=z.r*U,u+=z.g*U,h+=z.b*U;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],U);A++}else if(C.isSunLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=et,n.sunShadowMap[m]=Z;const at=W.getViewportCount();for(let At=0;At<at;At++)n.sunShadowMatrix[x+At]=W.getMatrix(At),n.sunShadowCascade[x+At]=W._cascadeData[At];x+=at,m++}n.sun[f]=B,f++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=C.shadow.matrix,M++}n.directional[p]=B,p++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(z).multiplyScalar(U),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[S]=B;const W=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,W.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[S]=W.matrix,C.castShadow){const et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,n.spotShadow[S]=et,n.spotShadowMap[S]=Z,v++}S++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(z).multiplyScalar(U),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=B,E++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const W=C.shadow,et=e.get(C);et.shadowIntensity=W.intensity,et.shadowBias=W.bias,et.shadowNormalBias=W.normalBias,et.shadowRadius=W.radius,et.shadowMapSize=W.mapSize,et.shadowCameraNear=W.camera.near,et.shadowCameraFar=W.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,w++}n.point[g]=B,g++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(U),B.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[_]=B,_++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==S||D.rectAreaLength!==E||D.hemiLength!==_||D.numSunShadows!==m||D.numDirectionalShadows!==M||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==y||D.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=E,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=S,D.rectAreaLength=E,D.hemiLength=_,D.numSunShadows=m,D.numDirectionalShadows=M,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=y,D.numLightProbes=A,n.version=f1++)}function l(c,d){let u=0,h=0,f=0,m=0,x=0,p=0;const g=d.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){const _=c[S];if(_.isSunLight){const M=n.sun[u];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),u++}else if(_.isDirectionalLight){const M=n.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(_.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const M=n.hemi[p];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Du(i){const t=new m1(i),e=[],n=[],s=[];function r(u){d.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}const d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function g1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Du(i),t.set(s,[a])):r>=o.length?(a=new Du(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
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
}`,x1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],S1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Iu=new Ie,_r=new H,fl=new H;function M1(i,t,e){let n=new va;const s=new zt,r=new zt,o=new Oe,a=new Dm,l=new Im,c={},d=e.maxTextureSize,u={[ki]:wn,[wn]:ki,[Sn]:Sn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:v1,fragmentShader:_1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new fn;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ce(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let g=this.type;this.render=function(w,v,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Sp&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Vs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=g!==this.type;I&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=w.length;C<z;C++){const U=w[C],k=U.shadow;if(k===void 0){Kt("WebGLShadowMap:",U,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));const B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Cr){if(U.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new An(s.x,s.y,{format:fs,type:Qn,minFilter:Be,magFilter:Be,generateMipmaps:!1}),k.map.texture.name=U.name+".shadowMap",k.map.depthTexture=new tr(s.x,s.y,si),k.map.depthTexture.name=U.name+".shadowMapDepth",k.map.depthTexture.format=Bi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_e,k.map.depthTexture.magFilter=_e}else U.isPointLight?(k.map=new nh(s.x),k.map.depthTexture=new uf(s.x,li)):(k.map=new An(s.x,s.y),k.map.depthTexture=new tr(s.x,s.y,li)),k.map.depthTexture.name=U.name+".shadowMap",k.map.depthTexture.format=Bi,this.type===Xo?(k.map.depthTexture.compareFunction=B?Kd:Yd,k.map.depthTexture.minFilter=Be,k.map.depthTexture.magFilter=Be):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=_e,k.map.depthTexture.magFilter=_e);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();U.isPointLight!==!0&&k.updateMatrices(U,y);const et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let at=0;at<W;at++){const At=k.getCamera(at);if(U.isPointLight){const $=k.camera,ht=k.matrix,lt=U.distance||$.far;lt!==$.far&&($.far=lt,$.updateProjectionMatrix()),_r.setFromMatrixPosition(U.matrixWorld),$.position.copy(_r),fl.copy($.position),fl.add(x1[at]),$.up.copy(S1[at]),$.lookAt(fl),$.updateMatrixWorld(),ht.makeTranslation(-_r.x,-_r.y,-_r.z),Iu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Iu,$.coordinateSystem,$.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,at),i.clear();else{at===0&&(i.setRenderTarget(k.map),i.clear());const $=k.getViewport(at);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(o)}n=k.getFrustum(at),_(v,y,At,U,et,this.type)}k.isPointLightShadow!==!0&&this.type===Cr&&S(k,y),k.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,D)};function S(w,v){const y=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new An(s.x,s.y,{format:fs,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,y,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,y,f,x,null)}function E(w,v,y,R){let A=null;const D=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)A=D;else if(A=y.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=A.uuid,I=v.uuid;let C=c[L];C===void 0&&(C={},c[L]=C);let z=C[I];z===void 0&&(z=A.clone(),C[I]=z,v.addEventListener("dispose",M)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Cr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const L=i.properties.get(A);L.light=y}return A}function _(w,v,y,R,A,D){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Cr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const C=t.update(w),z=w.material;if(Array.isArray(z)){const U=C.groups;for(let k=0,Z=U.length;k<Z;k++){const B=U[k],W=z[B.materialIndex];if(W&&W.visible){const et=E(w,W,R,D);w.onBeforeShadow(i,w,v,y,C,et,B),i.renderBufferDirect(y,null,C,et,w,B),w.onAfterShadow(i,w,v,y,C,et,B)}}}else if(z.visible){const U=E(w,z,R,D);w.onBeforeShadow(i,w,v,y,C,U,null),i.renderBufferDirect(y,null,C,U,w,null),w.onAfterShadow(i,w,v,y,C,U,null)}}const I=w.children;for(let C=0,z=I.length;C<z;C++)_(I[C],v,y,R,A,D)}function M(w){w.target.removeEventListener("dispose",M);for(const y in c){const R=c[y],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function y1(i,t){function e(){let N=!1;const rt=new Oe;let tt=null;const wt=new Oe(0,0,0,0);return{setMask:function(gt){tt!==gt&&!N&&(i.colorMask(gt,gt,gt,gt),tt=gt)},setLocked:function(gt){N=gt},setClear:function(gt,Mt,Gt,ie,dt){dt===!0&&(gt*=ie,Mt*=ie,Gt*=ie),rt.set(gt,Mt,Gt,ie),wt.equals(rt)===!1&&(i.clearColor(gt,Mt,Gt,ie),wt.copy(rt))},reset:function(){N=!1,tt=null,wt.set(-1,0,0,0)}}}function n(){let N=!1,rt=!1,tt=null,wt=null,gt=null;return{setReversed:function(Mt){if(rt!==Mt){const Gt=t.get("EXT_clip_control");Mt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),rt=Mt;const ie=gt;gt=null,this.setClear(ie)}},getReversed:function(){return rt},setTest:function(Mt){Mt?Y(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Mt){tt!==Mt&&!N&&(i.depthMask(Mt),tt=Mt)},setFunc:function(Mt){if(rt&&(Mt=jp[Mt]),wt!==Mt){switch(Mt){case Ul:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case zl:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case Hl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){gt!==Mt&&(gt=Mt,rt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){N=!1,tt=null,wt=null,gt=null,rt=!1}}}function s(){let N=!1,rt=null,tt=null,wt=null,gt=null,Mt=null,Gt=null,ie=null,dt=null;return{setTest:function(Xt){N||(Xt?Y(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Xt){rt!==Xt&&!N&&(i.stencilMask(Xt),rt=Xt)},setFunc:function(Xt,ne,Ct){(tt!==Xt||wt!==ne||gt!==Ct)&&(i.stencilFunc(Xt,ne,Ct),tt=Xt,wt=ne,gt=Ct)},setOp:function(Xt,ne,Ct){(Mt!==Xt||Gt!==ne||ie!==Ct)&&(i.stencilOp(Xt,ne,Ct),Mt=Xt,Gt=ne,ie=Ct)},setLocked:function(Xt){N=Xt},setClear:function(Xt){dt!==Xt&&(i.clearStencil(Xt),dt=Xt)},reset:function(){N=!1,rt=null,tt=null,wt=null,gt=null,Mt=null,Gt=null,ie=null,dt=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let d={},u={},h={},f=new WeakMap,m=[],x=null,p=!1,g=null,S=null,E=null,_=null,M=null,w=null,v=null,y=new Jt(0,0,0),R=0,A=!1,D=null,L=null,I=null,C=null,z=null;const U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=Z>=1):B.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=Z>=2);let W=null,et={};const at=i.getParameter(i.SCISSOR_BOX),At=i.getParameter(i.VIEWPORT),$=new Oe().fromArray(at),ht=new Oe().fromArray(At);function lt(N,rt,tt,wt){const gt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(N,Mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<tt;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(rt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Mt}const G={};G[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Gr),$t(!1),It(Dh),Y(i.CULL_FACE),Bt(Vs);function Y(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function K(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function pt(N,rt){return h[N]!==rt?(i.bindFramebuffer(N,rt),h[N]=rt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=rt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function j(N,rt){let tt=m,wt=!1;if(N){tt=f.get(rt),tt===void 0&&(tt=[],f.set(rt,tt));const gt=N.textures;if(tt.length!==gt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Gt=gt.length;Mt<Gt;Mt++)tt[Mt]=i.COLOR_ATTACHMENT0+Mt;tt.length=gt.length,wt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(tt)}function _t(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const Rt={[Os]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};Rt[bp]=i.MIN,Rt[Ep]=i.MAX;const xt={[Tp]:i.ZERO,[Ap]:i.ONE,[Rp]:i.SRC_COLOR,[Pd]:i.SRC_ALPHA,[Np]:i.SRC_ALPHA_SATURATE,[Dp]:i.DST_COLOR,[Pp]:i.DST_ALPHA,[Cp]:i.ONE_MINUS_SRC_COLOR,[Ld]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Lp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[Up]:i.ONE_MINUS_CONSTANT_COLOR,[Op]:i.CONSTANT_ALPHA,[zp]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(N,rt,tt,wt,gt,Mt,Gt,ie,dt,Xt){if(N===Vs){p===!0&&(K(i.BLEND),p=!1);return}if(p===!1&&(Y(i.BLEND),p=!0),N!==Mp){if(N!==g||Xt!==A){if((S!==Os||M!==Os)&&(i.blendEquation(i.FUNC_ADD),S=Os,M=Os),Xt)switch(N){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hr:i.blendFunc(i.ONE,i.ONE);break;case Ih:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Se("WebGLState: Invalid blending: ",N);break}else switch(N){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ih:Se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nh:Se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Se("WebGLState: Invalid blending: ",N);break}E=null,_=null,w=null,v=null,y.set(0,0,0),R=0,g=N,A=Xt}return}gt=gt||rt,Mt=Mt||tt,Gt=Gt||wt,(rt!==S||gt!==M)&&(i.blendEquationSeparate(Rt[rt],Rt[gt]),S=rt,M=gt),(tt!==E||wt!==_||Mt!==w||Gt!==v)&&(i.blendFuncSeparate(xt[tt],xt[wt],xt[Mt],xt[Gt]),E=tt,_=wt,w=Mt,v=Gt),(ie.equals(y)===!1||dt!==R)&&(i.blendColor(ie.r,ie.g,ie.b,dt),y.copy(ie),R=dt),g=N,A=!1}function kt(N,rt){N.side===Sn?K(i.CULL_FACE):Y(i.CULL_FACE);let tt=N.side===wn;rt&&(tt=!tt),$t(tt),N.blending===Oi&&N.transparent===!1?Bt(Vs):Bt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const wt=N.stencilWrite;a.setTest(wt),wt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function $t(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function It(N){N!==_p?(Y(i.CULL_FACE),N!==L&&(N===Dh?i.cullFace(i.BACK):N===xp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),L=N}function xe(N){N!==I&&(k&&i.lineWidth(N),I=N)}function re(N,rt,tt){N?(Y(i.POLYGON_OFFSET_FILL),(C!==rt||z!==tt)&&(C=rt,z=tt,o.getReversed()&&(rt=-rt,tt=-tt),i.polygonOffset(rt,tt))):K(i.POLYGON_OFFSET_FILL)}function we(N){N?Y(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function me(N){N===void 0&&(N=i.TEXTURE0+U-1),W!==N&&(i.activeTexture(N),W=N)}function Re(N,rt,tt){tt===void 0&&(W===null?tt=i.TEXTURE0+U-1:tt=W);let wt=et[tt];wt===void 0&&(wt={type:void 0,texture:void 0},et[tt]=wt),(wt.type!==N||wt.texture!==rt)&&(W!==tt&&(i.activeTexture(tt),W=tt),i.bindTexture(N,rt||G[N]),wt.type=N,wt.texture=rt)}function F(){const N=et[W];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(N){Se("WebGLState:",N)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(N){Se("WebGLState:",N)}}function ee(){try{i.texSubImage2D(...arguments)}catch(N){Se("WebGLState:",N)}}function ct(){try{i.texSubImage3D(...arguments)}catch(N){Se("WebGLState:",N)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Se("WebGLState:",N)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Se("WebGLState:",N)}}function Vt(){try{i.texStorage2D(...arguments)}catch(N){Se("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){Se("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){Se("WebGLState:",N)}}function V(){try{i.texImage3D(...arguments)}catch(N){Se("WebGLState:",N)}}function ut(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function ot(N,rt){u[N]!==rt&&(i.pixelStorei(N,rt),u[N]=rt)}function St(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function Et(N){ht.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ht.copy(N))}function it(N,rt){let tt=c.get(rt);tt===void 0&&(tt=new WeakMap,c.set(rt,tt));let wt=tt.get(N);wt===void 0&&(wt=i.getUniformBlockIndex(rt,N.name),i.uniformBlockBinding(rt,wt,wt),tt.set(N,wt))}function st(N,rt,tt){const gt=c.get(rt).get(N);l[gt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,tt),l[gt]=tt)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},W=null,et={},h={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,S=null,E=null,_=null,M=null,w=null,v=null,y=new Jt(0,0,0),R=0,A=!1,D=null,L=null,I=null,C=null,z=null,$.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:K,bindFramebuffer:pt,drawBuffers:j,useProgram:_t,setBlending:Bt,setMaterial:kt,setFlipSided:$t,setCullFace:It,setLineWidth:xe,setPolygonOffset:re,setScissorTest:we,activeTexture:me,bindTexture:Re,unbindTexture:F,compressedTexImage2D:qt,compressedTexImage3D:Yt,texImage2D:b,texImage3D:V,pixelStorei:ot,getParameter:ut,updateUBOMapping:it,uniformBlockBinding:st,texStorage2D:Vt,texStorage3D:P,texSubImage2D:ee,texSubImage3D:ct,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ht,scissor:St,viewport:Et,reset:yt}}function w1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,d=new WeakMap,u=new Set;let h;const f=new WeakMap,m=new Set,x=new FinalizationRegistry(P=>m.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return p?new OffscreenCanvas(P,b):Xr("canvas")}function S(P,b,V){let ut=1;const ot=Vt(P);if((ot.width>V||ot.height>V)&&(ut=V/Math.max(ot.width,ot.height)),ut<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const St=Math.floor(ut*ot.width),Et=Math.floor(ut*ot.height);h===void 0&&(h=g(St,Et));const it=b?g(St,Et):h;return it.width=St,it.height=Et,it.getContext("2d").drawImage(P,0,0,St,Et),Kt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+St+"x"+Et+")."),it}else return"data"in P&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),P;return P}function E(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,b,V,ut,ot,St=!1){if(P!==null){if(i[P]!==void 0)return i[P];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Et;ut&&(Et=t.get("EXT_texture_norm16"),Et||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=b;if(b===i.RED&&(V===i.FLOAT&&(it=i.R32F),V===i.HALF_FLOAT&&(it=i.R16F),V===i.UNSIGNED_BYTE&&(it=i.R8),V===i.UNSIGNED_SHORT&&Et&&(it=Et.R16_EXT),V===i.SHORT&&Et&&(it=Et.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.R8UI),V===i.UNSIGNED_SHORT&&(it=i.R16UI),V===i.UNSIGNED_INT&&(it=i.R32UI),V===i.BYTE&&(it=i.R8I),V===i.SHORT&&(it=i.R16I),V===i.INT&&(it=i.R32I)),b===i.RG&&(V===i.FLOAT&&(it=i.RG32F),V===i.HALF_FLOAT&&(it=i.RG16F),V===i.UNSIGNED_BYTE&&(it=i.RG8),V===i.UNSIGNED_SHORT&&Et&&(it=Et.RG16_EXT),V===i.SHORT&&Et&&(it=Et.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RG8UI),V===i.UNSIGNED_SHORT&&(it=i.RG16UI),V===i.UNSIGNED_INT&&(it=i.RG32UI),V===i.BYTE&&(it=i.RG8I),V===i.SHORT&&(it=i.RG16I),V===i.INT&&(it=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGB8UI),V===i.UNSIGNED_SHORT&&(it=i.RGB16UI),V===i.UNSIGNED_INT&&(it=i.RGB32UI),V===i.BYTE&&(it=i.RGB8I),V===i.SHORT&&(it=i.RGB16I),V===i.INT&&(it=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),V===i.UNSIGNED_INT&&(it=i.RGBA32UI),V===i.BYTE&&(it=i.RGBA8I),V===i.SHORT&&(it=i.RGBA16I),V===i.INT&&(it=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&Et&&(it=Et.RGB16_EXT),V===i.SHORT&&Et&&(it=Et.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),b===i.RGBA){const st=St?pa:fe.getTransfer(ot);V===i.FLOAT&&(it=i.RGBA32F),V===i.HALF_FLOAT&&(it=i.RGBA16F),V===i.UNSIGNED_BYTE&&(it=st===Ee?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Et&&(it=Et.RGBA16_EXT),V===i.SHORT&&Et&&(it=Et.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(P,b){let V;return P?b===null||b===li||b===Qs?V=i.DEPTH24_STENCIL8:b===si?V=i.DEPTH32F_STENCIL8:b===Wr&&(V=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===li||b===Qs?V=i.DEPTH_COMPONENT24:b===si?V=i.DEPTH_COMPONENT32F:b===Wr&&(V=i.DEPTH_COMPONENT16),V}function y(P,b){return E(P)===!0||P.isFramebufferTexture&&P.minFilter!==_e&&P.minFilter!==Be?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){const b=new WeakRef(P);n.get(P).__ref=b,m.add(b),x.register(P,b,b)}function A(P){const b=n.get(P).__ref;b!==void 0&&(m.delete(b),x.unregister(b))}function D(P){I(P.target)}function L(P){C(P.target)}function I(P){P.removeEventListener("dispose",D),A(P),U(P),P.isVideoTexture&&d.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",L),A(P),Z(P)}function z(){for(const P of m){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):I(b))}m.clear(),u.clear()}function U(P){const b=n.get(P);if(b.__webglInit===void 0)return;const V=P.source,ut=f.get(V);if(ut){const ot=ut[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&k(P),Object.keys(ut).length===0&&f.delete(V)}n.remove(P)}function k(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const V=P.source,ut=f.get(V);delete ut[b.__cacheKey],o.memory.textures--}function Z(P){const b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const V=P.depthTexture;if(V&&V.renderTarget===P&&I(V),P.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(b.__webglFramebuffer[ot]))for(let St=0;St<b.__webglFramebuffer[ot].length;St++)i.deleteFramebuffer(b.__webglFramebuffer[ot][St]);else i.deleteFramebuffer(b.__webglFramebuffer[ot]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ot])}else{if(Array.isArray(b.__webglFramebuffer))for(let ot=0;ot<b.__webglFramebuffer.length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[ot]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ot=0;ot<b.__webglColorRenderbuffer.length;ot++)b.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ot]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ut=P.textures;for(let ot=0,St=ut.length;ot<St;ot++){const Et=n.get(ut[ot]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(ut[ot])}n.remove(P)}let B=0;function W(){B=0}function et(){return B}function at(P){B=P}function At(){const P=B;return P>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,P}function $(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function ht(P,b){const V=n.get(P);if(P.isVideoTexture&&ae(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const ut=P.image;if(ut===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(V,P,b);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function lt(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){kt(V,P,b);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function G(P,b){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){kt(V,P,b);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function Y(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){$t(V,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}const K={[ha]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},pt={[_e]:i.NEAREST,[Hp]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},j={[Xp]:i.NEVER,[Zd]:i.ALWAYS,[qp]:i.LESS,[Yd]:i.LEQUAL,[$p]:i.EQUAL,[Kd]:i.GEQUAL,[Yp]:i.GREATER,[Kp]:i.NOTEQUAL};function _t(P,b){if(b.type===si&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Be||b.magFilter===ka||b.magFilter===ro||b.magFilter===Mi||b.minFilter===Be||b.minFilter===ka||b.minFilter===ro||b.minFilter===Mi)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pt[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,j[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_e||b.minFilter!==ro&&b.minFilter!==Mi||b.type===si&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Rt(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",D),R(b));const ut=b.source;let ot=f.get(ut);ot===void 0&&(ot={},f.set(ut,ot));const St=$(b);if(St!==P.__cacheKey){ot[St]===void 0&&(ot[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ot[St].usedTimes++;const Et=ot[P.__cacheKey];Et!==void 0&&(ot[P.__cacheKey].usedTimes--,Et.usedTimes===0&&k(b)),P.__cacheKey=St,P.__webglTexture=ot[St].texture}return V}function xt(P,b,V){return Math.floor(Math.floor(P/V)/b)}function Bt(P,b,V,ut){const St=P.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,ut,b.data);else{St.sort((N,rt)=>N.start-rt.start);let Et=0;for(let N=1;N<St.length;N++){const rt=St[Et],tt=St[N],wt=rt.start+rt.count,gt=xt(tt.start,b.width,4),Mt=xt(rt.start,b.width,4);tt.start<=wt+1&&gt===Mt&&xt(tt.start+tt.count-1,b.width,4)===gt?rt.count=Math.max(rt.count,tt.start+tt.count-rt.start):(++Et,St[Et]=tt)}St.length=Et+1;const it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,rt=St.length;N<rt;N++){const tt=St[N],wt=Math.floor(tt.start/4),gt=Math.ceil(tt.count/4),Mt=wt%b.width,Gt=Math.floor(wt/b.width),ie=gt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,Gt,ie,dt,V,ut,b.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function kt(P,b,V){let ut=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ut=i.TEXTURE_3D);const ot=Rt(P,b),St=b.source;e.bindTexture(ut,P.__webglTexture,i.TEXTURE0+V);const Et=n.get(St);if(St.version!==Et.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const dt=fe.getPrimaries(fe.workingColorSpace),Xt=b.colorSpace===qn?null:fe.getPrimaries(b.colorSpace),ne=b.colorSpace===qn||dt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let st=S(b.image,!1,s.maxTextureSize);st=Ht(b,st);const yt=r.convert(b.format,b.colorSpace),N=r.convert(b.type);let rt=w(b.internalFormat,yt,N,b.normalized,b.colorSpace,b.isVideoTexture);_t(ut,b);let tt;const wt=b.mipmaps,gt=b.isVideoTexture!==!0,Mt=Et.__version===void 0||ot===!0,Gt=St.dataReady,ie=y(b,st);if(b.isDepthTexture)rt=v(b.format===Fi,b.type),Mt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,rt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,yt,N,null));else if(b.isDataTexture)if(wt.length>0){gt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,wt[0].width,wt[0].height);for(let dt=0,Xt=wt.length;dt<Xt;dt++)tt=wt[dt],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,yt,N,tt.data):e.texImage2D(i.TEXTURE_2D,dt,rt,tt.width,tt.height,0,yt,N,tt.data);b.generateMipmaps=!1}else gt?(Mt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,st.width,st.height),Gt&&Bt(b,st,yt,N)):e.texImage2D(i.TEXTURE_2D,0,rt,st.width,st.height,0,yt,N,st.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){gt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,wt[0].width,wt[0].height,st.depth);for(let dt=0,Xt=wt.length;dt<Xt;dt++)if(tt=wt[dt],b.format!==In)if(yt!==null)if(gt){if(Gt)if(b.layerUpdates.size>0){const ne=du(tt.width,tt.height,b.format,b.type);for(const Ct of b.layerUpdates){const be=tt.data.subarray(Ct*ne/tt.data.BYTES_PER_ELEMENT,(Ct+1)*ne/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ct,tt.width,tt.height,1,yt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,st.depth,yt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,rt,tt.width,tt.height,st.depth,0,tt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,st.depth,yt,N,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,rt,tt.width,tt.height,st.depth,0,yt,N,tt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{gt&&Mt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,wt[0].width,wt[0].height);for(let dt=0,Xt=wt.length;dt<Xt;dt++)tt=wt[dt],b.format!==In?yt!==null?gt?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,yt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,rt,tt.width,tt.height,0,tt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,yt,N,tt.data):e.texImage2D(i.TEXTURE_2D,dt,rt,tt.width,tt.height,0,yt,N,tt.data)}else if(b.isDataArrayTexture)if(gt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,st.width,st.height,st.depth),Gt)if(b.layerUpdates.size>0){const dt=du(st.width,st.height,b.format,b.type);for(const Xt of b.layerUpdates){const ne=st.data.subarray(Xt*dt/st.data.BYTES_PER_ELEMENT,(Xt+1)*dt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,st.width,st.height,1,yt,N,ne)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,N,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,st.width,st.height,st.depth,0,yt,N,st.data);else if(b.isData3DTexture)gt?(Mt&&e.texStorage3D(i.TEXTURE_3D,ie,rt,st.width,st.height,st.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,N,st.data)):e.texImage3D(i.TEXTURE_3D,0,rt,st.width,st.height,st.depth,0,yt,N,st.data);else if(b.isFramebufferTexture){if(Mt)if(gt)e.texStorage2D(i.TEXTURE_2D,ie,rt,st.width,st.height);else{let dt=st.width,Xt=st.height;for(let ne=0;ne<ie;ne++)e.texImage2D(i.TEXTURE_2D,ne,rt,dt,Xt,0,yt,N,null),dt>>=1,Xt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),st.parentNode!==dt){dt.appendChild(st),u.add(b),dt.onpaint=Xt=>{const ne=Xt.changedElements;for(const Ct of u)ne.includes(Ct.image)&&(Ct.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,st);else{const ne=i.RGBA,Ct=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,Ct,be,st)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(gt&&Mt){const dt=Vt(wt[0]);e.texStorage2D(i.TEXTURE_2D,ie,rt,dt.width,dt.height)}for(let dt=0,Xt=wt.length;dt<Xt;dt++)tt=wt[dt],gt?Gt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,yt,N,tt):e.texImage2D(i.TEXTURE_2D,dt,rt,yt,N,tt);b.generateMipmaps=!1}else if(gt){if(Mt){const dt=Vt(st);e.texStorage2D(i.TEXTURE_2D,ie,rt,dt.width,dt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,N,st)}else e.texImage2D(i.TEXTURE_2D,0,rt,yt,N,st);E(b)&&b.mipmapsAutoUpdate===!0&&_(ut),Et.__version=St.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function $t(P,b,V){if(b.image.length!==6)return;const ut=Rt(P,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const St=n.get(ot);if(ot.version!==St.__version||ut===!0){e.activeTexture(i.TEXTURE0+V);const Et=fe.getPrimaries(fe.workingColorSpace),it=b.colorSpace===qn?null:fe.getPrimaries(b.colorSpace),st=b.colorSpace===qn||Et===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const yt=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,rt=[];for(let Ct=0;Ct<6;Ct++)!yt&&!N?rt[Ct]=S(b.image[Ct],!0,s.maxCubemapSize):rt[Ct]=N?b.image[Ct].image:b.image[Ct],rt[Ct]=Ht(b,rt[Ct]);const tt=rt[0],wt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type);let Mt=w(b.internalFormat,wt,gt,b.normalized,b.colorSpace);const Gt=b.isVideoTexture!==!0,ie=St.__version===void 0||ut===!0,dt=ot.dataReady;let Xt=y(b,tt);_t(i.TEXTURE_CUBE_MAP,b);let ne;if(b.isDepthTexture){if(Mt=v(b.format===Fi,b.type),ie)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,tt.width,tt.height,0,wt,gt,null)}else if(yt){Gt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Mt,tt.width,tt.height);for(let Ct=0;Ct<6;Ct++){ne=rt[Ct].mipmaps;for(let be=0;be<ne.length;be++){const $e=ne[be];b.format!==In?wt!==null?Gt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be,0,0,$e.width,$e.height,wt,$e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be,Mt,$e.width,$e.height,0,$e.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be,0,0,$e.width,$e.height,wt,gt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be,Mt,$e.width,$e.height,0,wt,gt,$e.data)}}}else{if(ne=b.mipmaps,Gt&&ie){ne.length>0&&Xt++;const Ct=Vt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Mt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(N){Gt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,rt[Ct].width,rt[Ct].height,wt,gt,rt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,rt[Ct].width,rt[Ct].height,0,wt,gt,rt[Ct].data);for(let be=0;be<ne.length;be++){const Ai=ne[be].image[Ct].image;Gt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be+1,0,0,Ai.width,Ai.height,wt,gt,Ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be+1,Mt,Ai.width,Ai.height,0,wt,gt,Ai.data)}}else{Gt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,wt,gt,rt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,Mt,wt,gt,rt[Ct]);for(let be=0;be<ne.length;be++){const $e=ne[be];Gt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be+1,0,0,wt,gt,$e.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,be+1,Mt,wt,gt,$e.image[Ct])}}}E(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),St.__version=ot.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function It(P,b,V,ut,ot,St){const Et=r.convert(V.format,V.colorSpace),it=r.convert(V.type),st=w(V.internalFormat,Et,it,V.normalized,V.colorSpace),yt=n.get(b),N=n.get(V);if(N.__renderTarget=b,!yt.__hasExternalTextures){const rt=Math.max(1,b.width>>St),tt=Math.max(1,b.height>>St);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,St,st,rt,tt,b.depth,0,Et,it,null):e.texImage2D(ot,St,st,rt,tt,0,Et,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ot,N.__webglTexture,0,ee(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ot,N.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(P,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const ut=b.depthTexture,ot=ut&&ut.isDepthTexture?ut.type:null,St=v(b.stencilBuffer,ot),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(b),St,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(b),St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,P)}else{const ut=b.textures;for(let ot=0;ot<ut.length;ot++){const St=ut[ot],Et=r.convert(St.format,St.colorSpace),it=r.convert(St.type),st=w(St.internalFormat,Et,it,St.normalized,St.colorSpace);ct(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(b),st,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(b),st,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,st,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(P,b,V){const ut=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ot=n.get(b.depthTexture);ot.__renderTarget=b;const St=ut?b.depthTexture.image[0]:b.depthTexture.image;(!ot.__webglTexture||St.width!==b.width||St.height!==b.height)&&(St.width=b.width,St.height=b.height,b.depthTexture.needsUpdate=!0),ut?Y(b.depthTexture,0):ht(b.depthTexture,0);const Et=ot.__webglTexture,it=ee(b),st=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,yt=b.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Bi)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,st,Et,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,st,Et,0);else if(b.depthTexture.format===Fi)ct(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,st,Et,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,yt,st,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function we(P){const b=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const ut=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ut){const ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ut.removeEventListener("dispose",ot)};ut.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=ut}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ut=0;ut<6;ut++)re(b.__webglFramebuffer[ut],P,ut);else P.texture.mipmaps.length>0?re(b.__webglFramebuffer[0],P,0):re(b.__webglFramebuffer,P,0);else if(V){b.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ut]),b.__webglDepthbuffer[ut]===void 0)b.__webglDepthbuffer[ut]=i.createRenderbuffer(),xe(b.__webglDepthbuffer[ut],P,!1);else{const ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,St)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xe(b.__webglDepthbuffer,P,!1);else{const ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function me(P,b,V){const ut=n.get(P);b!==void 0&&It(ut.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&we(P)}function Re(P){const b=P.texture,V=n.get(P),ut=n.get(b);P.addEventListener("dispose",L),R(P);const ot=P.textures,St=P.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=b.version,o.memory.textures++),St){V.__webglFramebuffer=[];for(let it=0;it<6;it++)if(b.mipmaps.length>0){V.__webglFramebuffer[it]=[];for(let st=0;st<b.mipmaps.length;st++)V.__webglFramebuffer[it][st]=i.createFramebuffer()}else V.__webglFramebuffer[it]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let it=0;it<b.mipmaps.length;it++)V.__webglFramebuffer[it]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let it=0,st=ot.length;it<st;it++){const yt=n.get(ot[it]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ct(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let it=0;it<ot.length;it++){const st=ot[it];V.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[it]);const yt=r.convert(st.format,st.colorSpace),N=r.convert(st.type),rt=w(st.internalFormat,yt,N,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),tt=ee(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,rt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,V.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),_t(i.TEXTURE_CUBE_MAP,b);for(let it=0;it<6;it++)if(b.mipmaps.length>0)for(let st=0;st<b.mipmaps.length;st++)It(V.__webglFramebuffer[it][st],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else It(V.__webglFramebuffer[it],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let it=0,st=ot.length;it<st;it++){const yt=ot[it],N=n.get(yt);let rt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,N.__webglTexture),_t(rt,yt),It(V.__webglFramebuffer,P,yt,i.COLOR_ATTACHMENT0+it,rt,0),E(yt)&&_(rt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ut.__webglTexture),_t(it,b),b.mipmaps.length>0)for(let st=0;st<b.mipmaps.length;st++)It(V.__webglFramebuffer[st],P,b,i.COLOR_ATTACHMENT0,it,st);else It(V.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,it,0);E(b)?_(it):b.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&we(P)}function F(P){const b=P.textures;for(let V=0,ut=b.length;V<ut;V++){const ot=b[V];if(E(ot)&&ot.mipmapsAutoUpdate===!0){const St=M(P),Et=n.get(ot).__webglTexture;e.bindTexture(St,Et),_(St),e.unbindTexture()}}}const qt=[];function Yt(P){if(P.samples>0){if(ct(P)===!1){const b=P.textures,V=P.width,ut=P.height;let ot=i.COLOR_BUFFER_BIT;const St=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(P),it=b.length>1;if(it)for(let yt=0;yt<b.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<b.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const N=n.get(b[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,V,ut,0,0,V,ut,ot,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&qt.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let yt=0;yt<b.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);const N=n.get(b[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ee(P){return Math.min(s.maxSamples,P.samples)}function ct(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ae(P){const b=o.render.frame;d.get(P)!==b&&(d.set(P,b),P.update())}function Ht(P,b){const V=P.colorSpace,ut=P.format,ot=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==fa&&V!==qn&&(fe.getTransfer(V)===Ee?(ut!==In||ot!==Mn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Se("WebGLTextures: Unsupported texture color space:",V)),b}function Vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=At,this.resetTextureUnits=W,this.getTextureUnits=et,this.setTextureUnits=at,this.setTexture2D=ht,this.setTexture2DArray=lt,this.setTexture3D=G,this.setTextureCube=Y,this.rebindTextures=me,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ct,this.dispose=z}function b1(i,t){function e(n,s=qn){let r;const o=fe.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===Gd)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Xd)return i.ALPHA;if(n===qd)return i.RGB;if(n===In)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===$d)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===qo||n===$o||n===Yo||n===Ko)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===Kl||n===Zl||n===Jl||n===Ql||n===ua||n===jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===Kl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vc||n===_c||n===da||n===xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const E1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T1=`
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

}`;class A1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new df(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:E1,fragmentShader:T1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R1 extends Hi{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new A1,g={},S=e.getContextAttributes();let E=null,_=null;const M=[],w=[],v=new zt;let y=null,R=null;const A=new Vn;A.viewport=new Oe;const D=new Vn;D.viewport=new Oe;const L=[A,D],I=new km;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=M[$];return ht===void 0&&(ht=new Ya,M[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=M[$];return ht===void 0&&(ht=new Ya,M[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=M[$];return ht===void 0&&(ht=new Ya,M[$]=ht),ht.getHandSpace()};function U($){const ht=w.indexOf($.inputSource);if(ht===-1)return;const lt=M[ht];lt!==void 0&&(lt.update($.inputSource,$.frame,c||o),lt.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<M.length;$++){const ht=w[$];ht!==null&&(w[$]=null,M[$].disconnect(ht))}C=null,z=null,p.reset();for(const $ in g)delete g[$];if(t.setRenderTarget(E),f=null,h=null,u=null,s=null,_=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),R!==null){const $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,G=null,Y=null;S.depth&&(Y=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=S.stencil?Fi:Bi,G=S.stencil?Qs:li);const K={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(K),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new An(h.textureWidth,h.textureHeight,{format:In,type:Mn,depthTexture:new tr(h.textureWidth,h.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const lt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new An(f.framebufferWidth,f.framebufferHeight,{format:In,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),At.setContext(s),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z($){for(let ht=0;ht<$.removed.length;ht++){const lt=$.removed[ht],G=w.indexOf(lt);G>=0&&(w[G]=null,M[G].disconnect(lt))}for(let ht=0;ht<$.added.length;ht++){const lt=$.added[ht];let G=w.indexOf(lt);if(G===-1){for(let K=0;K<M.length;K++)if(K>=w.length){w.push(lt),G=K;break}else if(w[K]===null){w[K]=lt,G=K;break}if(G===-1)break}const Y=M[G];Y&&Y.connect(lt)}}function B($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ht=$.near,lt=$.far;p.texture!==null&&(p.depthNear>0&&(ht=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),I.near=D.near=A.near=ht,I.far=D.far=A.far=lt,(C!==I.near||z!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,z=I.far),I.layers.mask=$.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;const G=$.parent,Y=I.cameras;B(I,G);for(let K=0;K<Y.length;K++)B(Y[K],G);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),W($,I,G)};function W($,ht,lt){lt===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(lt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function($){return g[$]};let et=null;function at($,ht){if(d=ht.getViewerPose(c||o),m=ht,d!==null){const lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let G=!1;lt.length!==I.cameras.length&&(I.cameras.length=0,G=!0);for(let j=0;j<lt.length;j++){const _t=lt[j];let Rt=null;if(f!==null)Rt=f.getViewport(_t);else{const Bt=u.getViewSubImage(h,_t);Rt=Bt.viewport,j===0&&(t.setRenderTargetTextures(_,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(_))}let xt=L[j];xt===void 0&&(xt=new Vn,xt.layers.enable(j),xt.viewport=new Oe,L[j]=xt),xt.matrix.fromArray(_t.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(_t.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),j===0&&(I.matrix.copy(xt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),G===!0&&I.cameras.push(xt)}const Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const j=u.getDepthInformation(lt[0]);j&&j.isValid&&j.texture&&p.init(j,s.renderState)}if(Y&&Y.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let j=0;j<lt.length;j++){const _t=lt[j].camera;if(_t){let Rt=g[_t];Rt||(Rt=new df,g[_t]=Rt);const xt=u.getCameraImage(_t);Rt.sourceTexture=xt}}}}for(let lt=0;lt<M.length;lt++){const G=w[lt],Y=M[lt];G!==null&&Y!==void 0&&Y.update(G,ht,c||o)}et&&et($,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}const At=new mf;At.setAnimationLoop(at),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}}const C1=new Ie,Ef=new Qt;Ef.set(-1,0,0,0,1,0,0,0,1);function P1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,ff(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,E,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,S,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===wn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===wn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const S=t.get(g),E=S.envMap,_=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(_)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ef),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,t,e,n){let s={},r={};function o(S,E){const _=E.program;n.uniformBlockBinding(S,_,s[S.id])}function a(S,E){let _=s[S.id];_===void 0&&(m(S),_=l(S),s[S.id]=_,S.addEventListener("dispose",p));const M=E.program;n.updateUBOMapping(S,M);const w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){const E=i.createBuffer(),_=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,_,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){const E=s[S.id],_=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let w=0,v=_.length;w<v;w++){const y=_[w];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)d(y[R],w,R,M);else d(y,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,E,_,M){if(h(S,E,_,M)===!0){const w=S.__offset,v=S.value;if(Array.isArray(v)){let y=0;for(let R=0;R<v.length;R++){const A=v[R],D=x(A,!0);u(A,S.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function u(S,E,_){typeof S=="number"||typeof S=="boolean"?E[_]=S:S.isMatrix3?(E[_]=S.elements[0],E[_+1]=S.elements[1],E[_+2]=S.elements[2],E[_+3]=0,E[_+4]=S.elements[3],E[_+5]=S.elements[4],E[_+6]=S.elements[5],E[_+7]=0,E[_+8]=S.elements[6],E[_+9]=S.elements[7],E[_+10]=S.elements[8],E[_+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-_),_):S.toArray(E,_)}function h(S,E,_,M){const w=S.value,v=E+"_"+_;if(Array.isArray(w)){M[v]===void 0&&(M[v]=[]);const y=M[v];let R=!1;for(let A=0;A<w.length;A++)f(w[A],y,A)===!0&&(R=!0);return R}return f(w,M,v)}function f(S,E,_){if(E[_]===void 0)return typeof S=="number"||typeof S=="boolean"?E[_]=S:ArrayBuffer.isView(S)?E[_]=S.slice():E[_]=S.clone(),!0;{const M=E[_];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return E[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function m(S){const E=S.uniforms;let _=0;const M=16;for(let v=0,y=E.length;v<y;v++){const R=Array.isArray(E[v])?E[v]:[E[v]];for(let A=0,D=R.length;A<D;A++){const L=R[A],I=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(E[v])||Array.isArray(L.value);let z=_;for(let k=0,Z=I.length;k<Z;k++){const B=I[k],W=x(B,C),et=_%M,at=et%W.boundary,At=et+at;_+=at,At!==0&&M-At<W.storage&&(_+=M-At),k===0&&(z=_),_+=W.storage}const U=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new U((_-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}const w=_%M;return w>0&&(_+=M-w),S.__size=_,S.__cache={},this}function x(S,E){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(S){const E=S.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}const D1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ti=null;function I1(){return ti===null&&(ti=new yc(D1,16,16,fs,Qn),ti.name="DFG_LUT",ti.minFilter=Be,ti.magFilter=Be,ti.wrapS=ii,ti.wrapT=ii,ti.generateMipmaps=!1,ti.needsUpdate=!0),ti}class N1{constructor(t={}){const{canvas:e=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=f,p=new Set([$c,qc,Xc]),g=new Set([Mn,li,Wr,Qs,Vc,Wc]),S=new Uint32Array(4),E=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const v=[],y=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,L=null,I=null,C=null,z=null;this._outputColorSpace=Pn;let U=0,k=0,Z=null,B=-1,W=null;const et=new Oe,at=new Oe;let At=null;const $=new Jt(0);let ht=0,lt=e.width,G=e.height,Y=1,K=null,pt=null;const j=new Oe(0,0,lt,G),_t=new Oe(0,0,lt,G);let Rt=!1;const xt=new va,Bt=new Jc;let kt=!1,$t=!1;const It=new Ie,xe=new H,re=new Oe,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Re(){return Z===null?Y:1}let F=n;function qt(T,O){return e.getContext(T,O)}let Yt,ee,ct,ae,Ht,Vt,P,b,V,ut,ot,St,Et,it,st,yt,N,rt,tt,wt,gt,Mt,Gt;try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Hc}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){const O="webgl2";if(F=qt(O,T),F===null)throw qt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Se("WebGLRenderer: "+T.message),T}function ie(){Yt=new O_(F),Yt.init(),gt=new b1(F,Yt),ee=new T_(F,Yt,t,gt),ct=new y1(F,Yt),ee.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),I=F.createFramebuffer(),C=F.createFramebuffer(),z=F.createFramebuffer(),ae=new B_(F),Ht=new l1,Vt=new w1(F,Yt,ct,Ht,ee,gt,ae),P=new U_(A),b=new Gm(F),Mt=new b_(F,b),V=new z_(F,b,ae,Mt),ut=new G_(F,V,b,Mt,ae),rt=new H_(F,ee,Vt),st=new A_(Ht),ot=new a1(A,P,Yt,ee,Mt,st),St=new P1(A,Ht),Et=new h1,it=new g1(Yt),N=new w_(A,P,ct,ut,m,l),yt=new M1(A,ut,ee),Gt=new L1(F,ae,ee,ct),tt=new E_(F,Yt,ae),wt=new k_(F,Yt,ae),ae.programs=ot.programs,A.capabilities=ee,A.extensions=Yt,A.properties=Ht,A.renderLists=Et,A.shadowMap=yt,A.state=ct,A.info=ae}x!==Mn&&(R=new W_(x,e.width,e.height,a,s,r));const dt=new R1(A,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=Yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(lt,G,!1))},this.getSize=function(T){return T.set(lt,G)},this.setSize=function(T,O,J=!0){if(dt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,G=O,e.width=Math.floor(T*Y),e.height=Math.floor(O*Y),J===!0&&(e.style.width=T+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(lt*Y,G*Y).floor()},this.setDrawingBufferSize=function(T,O,J){lt=T,G=O,Y=J,e.width=Math.floor(T*J),e.height=Math.floor(O*J),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(x===Mn){Se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(et)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,O,J,X){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,O,J,X),ct.viewport(et.copy(j).multiplyScalar(Re()).round())},this.getScissor=function(T){return T.copy(_t)},this.setScissor=function(T,O,J,X){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,O,J,X),ct.scissor(at.copy(_t).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(T){ct.setScissorTest(Rt=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){pt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let X=0;if(T){let q=!1;if(Z!==null){const Tt=Z.texture.format;q=p.has(Tt)}if(q){const Tt=Z.texture.type,Nt=g.has(Tt),bt=N.getClearColor(),Lt=N.getClearAlpha(),Ot=bt.r,jt=bt.g,he=bt.b;Nt?(S[0]=Ot,S[1]=jt,S[2]=he,S[3]=Lt,F.clearBufferuiv(F.COLOR,0,S)):(E[0]=Ot,E[1]=jt,E[2]=he,E[3]=Lt,F.clearBufferiv(F.COLOR,0,E))}else X|=F.COLOR_BUFFER_BIT}O&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),N.dispose(),Et.dispose(),it.dispose(),Vt.dispose(),Ht.dispose(),P.dispose(),ut.dispose(),V.dispose(),Mt.dispose(),Gt.dispose(),ot.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",yh),dt.removeEventListener("sessionend",wh),Vi.stop()};function Xt(T){T.preventDefault(),ga("WebGLRenderer: Context Lost."),D=!0}function ne(){ga("WebGLRenderer: Context Restored."),D=!1;const T=ae.autoReset,O=yt.enabled,J=yt.autoUpdate,X=yt.needsUpdate,q=yt.type;ie(),ae.autoReset=T,yt.enabled=O,yt.autoUpdate=J,yt.needsUpdate=X,yt.type=q}function Ct(T){Se("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){const O=T.target;O.removeEventListener("dispose",be),$e(O)}function $e(T){Ai(T),Ht.remove(T)}function Ai(T){const O=Ht.get(T).programs;O!==void 0&&(O.forEach(function(J){ot.releaseProgram(J)}),T.isShaderMaterial&&ot.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,X,q,Tt){O===null&&(O=we);const Nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=w0(T,O,J,X,q);ct.setMaterial(X,Nt);let Lt=J.index,Ot=1;if(X.wireframe===!0){if(Lt=V.getWireframeAttribute(J),Lt===void 0)return;Ot=2}const jt=J.drawRange,he=J.attributes.position;let Ft=jt.start*Ot,ue=(jt.start+jt.count)*Ot;Tt!==null&&(Ft=Math.max(Ft,Tt.start*Ot),ue=Math.min(ue,(Tt.start+Tt.count)*Ot)),Lt!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Lt.count)):he!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,he.count));const ze=ue-Ft;if(ze<0||ze===1/0)return;Mt.setup(q,X,bt,J,Lt);let Le,Pe=tt;if(Lt!==null&&(Le=b.get(Lt),Pe=wt,Pe.setIndex(Le)),q.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*Re()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(q.isLine){let on=X.linewidth;on===void 0&&(on=1),ct.setLineWidth(on*Re()),q.isLineSegments?Pe.setMode(F.LINES):q.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else q.isPoints?Pe.setMode(F.POINTS):q.isSprite&&Pe.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const on=q._multiDrawStarts,Ut=q._multiDrawCounts,pn=q._multiDrawCount,Me=Lt?b.get(Lt).bytesPerElement:1,Wi=Ht.get(X).currentProgram.getUniforms();for(let an=0;an<pn;an++)Wi.setValue(F,"_gl_DrawID",an),Pe.render(on[an]/Me,Ut[an])}else if(q.isInstancedMesh)Pe.renderInstances(Ft,ze,q.count);else if(J.isInstancedBufferGeometry){const on=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,on);Pe.renderInstances(Ft,ze,Ut)}else Pe.render(Ft,ze)};function Mh(T,O,J,X){L!==null&&T.isNodeMaterial&&L.setObject(X,T),kt===!0&&st.setState(T,J,!1),T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=wn,T.needsUpdate=!0,cr(T,O,X),T.side=ki,T.needsUpdate=!0,cr(T,O,X),T.side=Sn):cr(T,O,X)}this.compile=function(T,O,J=null){J===null&&(J=T),L!==null&&L.renderStart(T,O,J),w=it.get(J),w.init(O),y.push(w),J.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),T!==J&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),$t=this.localClippingEnabled,kt=st.init(this.clippingPlanes,$t),kt===!0&&st.setGlobalState(this.clippingPlanes,O),L!==null&&yt.render(w.state.shadowsArray,J,O);const X=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Tt=q.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){const bt=Tt[Nt];Mh(bt,J,O,q),X.add(bt)}else Mh(Tt,J,O,q),X.add(Tt)}),w=y.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(T,O,J=null){const X=this.compile(T,O,J);return new Promise(q=>{function Tt(){if(X.forEach(function(Nt){const Lt=Ht.get(Nt).currentProgram;(Lt===void 0||Lt.isReady())&&X.delete(Nt)}),X.size===0){q(T);return}setTimeout(Tt,10)}Yt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Fa=null;function M0(T){Fa&&Fa(T)}function yh(){Vi.stop()}function wh(){Vi.start()}const Vi=new mf;Vi.setAnimationLoop(M0),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(T){Fa=T,dt.setAnimationLoop(T),T===null?Vi.stop():Vi.start()},dt.addEventListener("sessionstart",yh),dt.addEventListener("sessionend",wh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(T,O);const J=dt.enabled===!0&&dt.isPresenting===!0,X=R!==null&&(Z===null||J)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(O),O=dt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,Z),w=it.get(T,y.length),w.init(O),w.state.textureUnits=Vt.getTextureUnits(),y.push(w),It.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Bt.setFromArrayCamera(O):xt.setFromProjectionMatrix(It,Kn,O.reversedDepth),$t=this.localClippingEnabled,kt=st.init(this.clippingPlanes,$t),M=Et.get(T,v.length),M.init(),v.push(M),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){const Nt=A.xr.getDepthSensingMesh();Nt!==null&&Ua(Nt,O,-1/0,A.sortObjects)}Ua(T,O,0,A.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(K,pt),me=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,me&&N.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),kt===!0&&st.beginShadows();const q=w.state.shadowsArray;if(yt.render(q,T,O),kt===!0&&st.endShadows(),(X&&R.hasRenderPass())===!1){const Nt=M.opaque,bt=M.transmissive;if(w.setupLights(),O.isArrayCamera){const Lt=O.cameras;if(bt.length>0)for(let Ot=0,jt=Lt.length;Ot<jt;Ot++){const he=Lt[Ot];Eh(Nt,bt,T,he)}me&&N.render(T);for(let Ot=0,jt=Lt.length;Ot<jt;Ot++){const he=Lt[Ot];bh(M,T,he,he.viewport)}}else bt.length>0&&Eh(Nt,bt,T,O),me&&N.render(T),bh(M,T,O)}Z!==null&&k===0&&(Vt.updateMultisampleRenderTarget(Z),Vt.updateRenderTargetMipmap(Z)),X&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),Mt.resetDefaultState(),B=-1,W=null,y.pop(),y.length>0?(w=y[y.length-1],Vt.setTextureUnits(w.state.textureUnits),kt===!0&&st.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,L!==null&&L.renderEnd()};function Ua(T,O,J,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const Nt=O.isArrayCamera?Bt:xt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){X&&re.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);const bt=ut.update(T),Lt=T.material;Lt.visible&&M.push(T,bt,Lt,J,re.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Nt=O.isArrayCamera?Bt:xt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){const bt=ut.update(T),Lt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),re.copy(T.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),re.copy(bt.boundingSphere.center)),re.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(Lt)){const Ot=bt.groups;for(let jt=0,he=Ot.length;jt<he;jt++){const Ft=Ot[jt],ue=Lt[Ft.materialIndex];ue&&ue.visible&&M.push(T,bt,ue,J,re.z,Ft,O)}}else Lt.visible&&M.push(T,bt,Lt,J,re.z,null,O)}}}const Tt=T.children;for(let Nt=0,bt=Tt.length;Nt<bt;Nt++)Ua(Tt[Nt],O,J,X)}function bh(T,O,J,X){const{opaque:q,transmissive:Tt,transparent:Nt}=T;w.setupLightsView(J),kt===!0&&st.setGlobalState(A.clippingPlanes,J),X&&ct.viewport(et.copy(X)),q.length>0&&io(q,O,J),Tt.length>0&&io(Tt,O,J),Nt.length>0&&io(Nt,O,J),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Eh(T,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){const Ft=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new An(1,1,{generateMipmaps:!0,type:Ft?Qn:Mn,minFilter:Mi,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Tt=w.state.transmissionRenderTarget[X.id],Nt=X.viewport||et;Tt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);const bt=A.getRenderTarget(),Lt=A.getActiveCubeFace(),Ot=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor($),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),me&&N.render(J);const jt=A.toneMapping;A.toneMapping=yi;const he=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),kt===!0&&st.setGlobalState(A.clippingPlanes,X),io(T,J,X),Vt.updateMultisampleRenderTarget(Tt),Vt.updateRenderTargetMipmap(Tt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,ze=O.length;ue<ze;ue++){const Le=O[ue],{object:Pe,geometry:on,material:Ut,group:pn}=Le;if(Ut.side===Sn&&Pe.layers.test(X.layers)){const Me=Ut.side;Ut.side=wn,Ut.needsUpdate=!0,Th(Pe,J,X,on,Ut,pn),Ut.side=Me,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Vt.updateMultisampleRenderTarget(Tt),Vt.updateRenderTargetMipmap(Tt))}A.setRenderTarget(bt,Lt,Ot),A.setClearColor($,ht),he!==void 0&&(X.viewport=he),A.toneMapping=jt}function io(T,O,J){const X=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Tt=T.length;q<Tt;q++){const Nt=T[q],{object:bt,geometry:Lt,group:Ot}=Nt;let jt=Nt.material;jt.allowOverride===!0&&X!==null&&(jt=X),bt.layers.test(J.layers)&&Th(bt,O,J,Lt,jt,Ot)}}function Th(T,O,J,X,q,Tt){L!==null&&q.isNodeMaterial&&L.setObject(T,q),T.onBeforeRender(A,O,J,X,q,Tt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,O,J,X,T,Tt),q.transparent===!0&&q.side===Sn&&q.forceSinglePass===!1?(q.side=wn,q.needsUpdate=!0,A.renderBufferDirect(J,O,X,q,T,Tt),q.side=ki,q.needsUpdate=!0,A.renderBufferDirect(J,O,X,q,T,Tt),q.side=Sn):A.renderBufferDirect(J,O,X,q,T,Tt),T.onAfterRender(A,O,J,X,q,Tt)}function Ah(T){let O=0;for(const J of T)J.texture!==null&&O++;return O}function cr(T,O,J){O.isScene!==!0&&(O=we);const X=Ht.get(T),q=w.state.lights,Tt=w.state.shadowsArray,Nt=q.state.version,bt=ot.getParameters(T,q.state,Tt,O,J,w.state.lightProbeGridArray),Lt=ot.getProgramCacheKey(bt);let Ot=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;const jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=P.get(T.envMap||X.environment,jt),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ot===void 0&&(T.addEventListener("dispose",be),Ot=new Map,X.programs=Ot,X.programVariants=new Map);let he=Ot.get(Lt);if(he!==void 0){if(X.currentProgram===he&&X.lightsStateVersion===Nt)return Ch(T,bt),he}else bt.uniforms=ot.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,J,bt),T.onBeforeCompile(bt,A),he=ot.acquireProgram(bt,Lt),Ot.set(Lt,he),X.uniforms=bt.uniforms;const Ft=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=st.uniform),Ch(T,bt),X.needsLights=E0(T),X.lightsStateVersion=Nt,X.needsLights&&(Ft.ambientLightColor.value=q.state.ambient,Ft.lightProbe.value=q.state.probe,Ft.sunLights.value=q.state.sun,Ft.sunLightShadows.value=q.state.sunShadow,Ft.directionalLights.value=q.state.directional,Ft.directionalLightShadows.value=q.state.directionalShadow,Ft.spotLights.value=q.state.spot,Ft.spotLightShadows.value=q.state.spotShadow,Ft.rectAreaLights.value=q.state.rectArea,Ft.ltc_1.value=q.state.rectAreaLTC1,Ft.ltc_2.value=q.state.rectAreaLTC2,Ft.pointLights.value=q.state.point,Ft.pointLightShadows.value=q.state.pointShadow,Ft.hemisphereLights.value=q.state.hemi,Ft.sunShadowMatrix.value=q.state.sunShadowMatrix,Ft.sunShadowCascade.value=q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=q.state.spotLightMatrix,Ft.spotLightMap.value=q.state.spotLightMap,Ft.pointShadowMatrix.value=q.state.pointShadowMatrix),X.numLightProbeGrids=Ah(w.state.lightProbeGridArray),X.currentProgram=he,X.uniformsList=null,he}function y0(T,O,J,X,q){const Tt=Ht.get(T),Nt=Tt.currentProgram.id+","+X+","+q;let bt=Tt.programVariants.get(Nt);return bt===void 0?(bt=cr(T,O,J),Tt.programVariants.set(Nt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=X,Tt.toneMapping=q),bt}function Rh(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=Qo.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Ch(T,O){const J=Ht.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function w0(T,O,J,X,q){O.isScene!==!0&&(O=we),Vt.resetTextureUnits();const Tt=O.fog,Nt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,bt=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:fe.workingColorSpace,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ot=P.get(X.envMap||Nt,Lt),jt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,he=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!J.morphAttributes.position,ue=!!J.morphAttributes.normal,ze=!!J.morphAttributes.color;let Le=yi;X.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Le=A.toneMapping);const Pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,on=Pe!==void 0?Pe.length:0,Ut=Ht.get(X),pn=w.state.lights;if(kt===!0&&($t===!0||T!==W)){const Ne=T===W&&X.id===B;st.setState(X,T,Ne)}let Me=!1,Wi=!1;X.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==pn.state.version||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==Ot||X.fog===!0&&Ut.fog!==Tt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==st.numPlanes||Ut.numIntersection!==st.numIntersection)||Ut.vertexAlphas!==jt||Ut.vertexTangents!==he||Ut.morphTargets!==Ft||Ut.morphNormals!==ue||Ut.morphColors!==ze||Ut.morphTargetsCount!==on||Ut.numLightProbeGrids!==Ah(w.state.lightProbeGridArray)?Me=!0:(Ut.outputColorSpace!==bt||Ut.toneMapping!==Le)&&(Wi=!0):(Me=!0,Ut.__version=X.version);let an=Ut.currentProgram;(Me===!0||Wi===!0)&&(an=Wi===!0?y0(X,O,q,bt,Le):cr(X,O,q),L&&X.isNodeMaterial&&L.onUpdateProgram(X,an,Ut));let so=!1,Ri=!1,Xi=!1;const ve=an.getUniforms(),Je=Ut.uniforms;if(ct.useProgram(an.program)&&(so=!0,Ri=!0,Xi=!0),X.id!==B&&(B=X.id,Ri=!0),so||W!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ve.setValue(F,"projectionMatrix",T.projectionMatrix),ve.setValue(F,"viewMatrix",T.matrixWorldInverse);const Ye=ve.map.cameraPosition;Ye!==void 0&&Ye.setValue(F,xe.setFromMatrixPosition(T.matrixWorld)),ee.logarithmicDepthBuffer&&ve.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,Ri=!0,Xi=!0)}if(Ut.needsLights&&(pn.state.sunShadowMap.length>0&&ve.setValue(F,"sunShadowMap",pn.state.sunShadowMap,Vt),pn.state.directionalShadowMap.length>0&&ve.setValue(F,"directionalShadowMap",pn.state.directionalShadowMap,Vt),pn.state.spotShadowMap.length>0&&ve.setValue(F,"spotShadowMap",pn.state.spotShadowMap,Vt),pn.state.pointShadowMap.length>0&&ve.setValue(F,"pointShadowMap",pn.state.pointShadowMap,Vt)),q.isSkinnedMesh){ve.setOptional(F,q,"bindMatrix"),ve.setOptional(F,q,"bindMatrixInverse");const Ne=q.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(F,"boneTexture",Ne.boneTexture,Vt))}q.isBatchedMesh&&(ve.setOptional(F,q,"batchingTexture"),ve.setValue(F,"batchingTexture",q._matricesTexture,Vt),ve.setOptional(F,q,"batchingIdTexture"),ve.setValue(F,"batchingIdTexture",q._indirectTexture,Vt),ve.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(F,"batchingColorTexture",q._colorsTexture,Vt));const Fn=J.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&rt.update(q,J,an),(Ri||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,ve.setValue(F,"receiveShadow",q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=I1()),Ri){if(ve.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights&&b0(Je,Xi),Tt&&X.fog===!0&&St.refreshFogUniforms(Je,Tt),St.refreshMaterialUniforms(Je,X,Y,G,w.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const Ne=_;let Ye=0;for(const ui of w.state.lightProbeGridArray)ui.texture!==null&&(Ne.textures[Ye]=ui.texture,Ne.min[Ye]=ui.boundingBox.min,Ne.max[Ye]=ui.boundingBox.max,Ne.resolution[Ye]=ui.resolution,Ye++);for(const ui in Ne)Ne[ui].length=Ye;Je.probesSH.value=Ne.textures,Je.probesMin.value=Ne.min,Je.probesMax.value=Ne.max,Je.probesResolution.value=Ne.resolution}Qo.upload(F,Rh(Ut),Je,Vt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Qo.upload(F,Rh(Ut),Je,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(F,"center",q.center),ve.setValue(F,"modelViewMatrix",q.modelViewMatrix),ve.setValue(F,"normalMatrix",q.normalMatrix),ve.setValue(F,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){const Ne=X.uniformsGroups;for(let Ye=0,ui=Ne.length;Ye<ui;Ye++){const Lh=Ne[Ye];Gt.update(Lh,an),Gt.bind(Lh,an)}}return an}function b0(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function E0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,O,J){const X=Ht.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=O,Ht.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const J=Ht.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){Z=T,U=O,k=J;let X=null,q=!1,Tt=!1;if(T){const bt=Ht.get(T);if(bt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),et.copy(T.viewport),at.copy(T.scissor),At=T.scissorTest,ct.viewport(et),ct.scissor(at),ct.setScissorTest(At),B=-1;return}else if(bt.__webglFramebuffer===void 0)Vt.setupRenderTarget(T);else if(bt.__hasExternalTextures)Vt.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const jt=T.depthTexture;if(bt.__boundDepthTexture!==jt){if(jt!==null&&Ht.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(T)}}const Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);const Ot=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[O])?X=Ot[O][J]:X=Ot[O],q=!0):T.samples>0&&Vt.useMultisampledRTT(T)===!1?X=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?X=Ot[J]:X=Ot,et.copy(T.viewport),at.copy(T.scissor),At=T.scissorTest}else et.copy(j).multiplyScalar(Y).floor(),at.copy(_t).multiplyScalar(Y).floor(),At=Rt;if(J!==0&&(X=I),ct.bindFramebuffer(F.FRAMEBUFFER,X)&&ct.drawBuffers(T,X),ct.viewport(et),ct.scissor(at),ct.setScissorTest(At),q){const bt=Ht.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,J)}else if(Tt){const bt=O;for(let Lt=0;Lt<T.textures.length;Lt++){const Ot=Ht.get(T.textures[Lt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Lt,Ot.__webglTexture,J,bt)}}else if(T!==null&&J!==0){const bt=Ht.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,J)}B=-1};function Ph(T){const O=Ht.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=ee.textureFormatReadable(T.format),O.__typeReadable=ee.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,X,q,Tt,Nt,bt=0){if(!(T&&T.isWebGLRenderTarget)){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){ct.bindFramebuffer(F.FRAMEBUFFER,Lt);try{const Ot=T.textures[bt],jt=Ot.format,he=Ot.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);const Ft=Ph(Ot);if(Ft.__formatReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&J>=0&&J<=T.height-q&&F.readPixels(O,J,X,q,gt.convert(jt),gt.convert(he),Tt)}finally{const Ot=Z!==null?Ht.get(Z).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,X,q,Tt,Nt,bt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Lt=Lt[Nt],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(O>=0&&O<=T.width-X&&J>=0&&J<=T.height-q){ct.bindFramebuffer(F.FRAMEBUFFER,Lt);const Ot=T.textures[bt],jt=Ot.format,he=Ot.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);const Ft=Ph(Ot);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ue=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(O,J,X,q,gt.convert(jt),gt.convert(he),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const ze=Z!==null?Ht.get(Z).__webglFramebuffer:null;ct.bindFramebuffer(F.FRAMEBUFFER,ze);const Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Qp(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ue),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ue),F.deleteSync(Le),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){const X=Math.pow(2,-J),q=Math.floor(T.image.width*X),Tt=Math.floor(T.image.height*X),Nt=O!==null?O.x:0,bt=O!==null?O.y:0;Vt.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Nt,bt,q,Tt),ct.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,X=null,q=0,Tt=0){let Nt,bt,Lt,Ot,jt,he,Ft,ue,ze;const Le=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if(J!==null)Nt=J.max.x-J.min.x,bt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Ot=J.min.x,jt=J.min.y,he=J.isBox3?J.min.z:0;else{const ve=Math.pow(2,-q);Nt=Math.floor(Le.width*ve),bt=Math.floor(Le.height*ve),T.isDataArrayTexture?Lt=Le.depth:T.isData3DTexture?Lt=Math.floor(Le.depth*ve):Lt=1,Ot=0,jt=0,he=0}X!==null?(Ft=X.x,ue=X.y,ze=X.z):(Ft=0,ue=0,ze=0);const Pe=gt.convert(O.format),on=gt.convert(O.type);let Ut;O.isData3DTexture?(Vt.setTexture3D(O,0),Ut=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Vt.setTexture2DArray(O,0),Ut=F.TEXTURE_2D_ARRAY):(Vt.setTexture2D(O,0),Ut=F.TEXTURE_2D),ct.activeTexture(F.TEXTURE0),ct.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),ct.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ct.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const pn=ct.getParameter(F.UNPACK_ROW_LENGTH),Me=ct.getParameter(F.UNPACK_IMAGE_HEIGHT),Wi=ct.getParameter(F.UNPACK_SKIP_PIXELS),an=ct.getParameter(F.UNPACK_SKIP_ROWS),so=ct.getParameter(F.UNPACK_SKIP_IMAGES);ct.pixelStorei(F.UNPACK_ROW_LENGTH,Le.width),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le.height),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Ot),ct.pixelStorei(F.UNPACK_SKIP_ROWS,jt),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,he);const Ri=T.isDataArrayTexture||T.isData3DTexture,Xi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const ve=Ht.get(T),Je=Ht.get(O),Fn=Ht.get(ve.__renderTarget),Ne=Ht.get(Je.__renderTarget);ct.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ye=0;Ye<Lt;Ye++)Ri&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,q,he+Ye),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ht.get(O).__webglTexture,Tt,ze+Ye)),F.blitFramebuffer(Ot,jt,Ot+Nt,jt+bt,Ft,ue,Ft+Nt,ue+bt,F.DEPTH_BUFFER_BIT,F.NEAREST);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Ht.has(T)){const ve=Ht.get(T),Je=Ht.get(O);ct.bindFramebuffer(F.READ_FRAMEBUFFER,C),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,z);for(let Fn=0;Fn<Lt;Fn++)Ri?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.__webglTexture,q,he+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,q),Xi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.__webglTexture,Tt,ze+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Je.__webglTexture,Tt),q!==0?F.blitFramebuffer(Ot,jt,Ot+Nt,jt+bt,Ft,ue,Ft+Nt,ue+bt,F.COLOR_BUFFER_BIT,F.NEAREST):Xi?F.copyTexSubImage3D(Ut,Tt,Ft,ue,ze+Fn,Ot,jt,Nt,bt):F.copyTexSubImage2D(Ut,Tt,Ft,ue,Ot,jt,Nt,bt);ct.bindFramebuffer(F.READ_FRAMEBUFFER,null),ct.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xi?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ut,Tt,Ft,ue,ze,Nt,bt,Lt,Pe,on,Le.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,Tt,Ft,ue,ze,Nt,bt,Lt,Pe,Le.data):F.texSubImage3D(Ut,Tt,Ft,ue,ze,Nt,bt,Lt,Pe,on,Le):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,Ft,ue,Nt,bt,Pe,on,Le.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,Ft,ue,Le.width,Le.height,Pe,Le.data):F.texSubImage2D(F.TEXTURE_2D,Tt,Ft,ue,Nt,bt,Pe,on,Le);ct.pixelStorei(F.UNPACK_ROW_LENGTH,pn),ct.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me),ct.pixelStorei(F.UNPACK_SKIP_PIXELS,Wi),ct.pixelStorei(F.UNPACK_SKIP_ROWS,an),ct.pixelStorei(F.UNPACK_SKIP_IMAGES,so),Tt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),ct.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&Vt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Vt.setTextureCube(T,0):T.isData3DTexture?Vt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Vt.setTexture2DArray(T,0):Vt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){U=0,k=0,Z=null,ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Nu={type:"change"},ih={type:"start"},Tf={type:"end"},No=new Zc,Fu=new xi,F1=Math.cos(70*nm.DEG2RAD),He=new H,_n=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pl=1e-6;class U1 extends Bm{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Tn,this._lastTargetPosition=new H,this._quat=new Tn().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new uu,this._sphericalDelta=new uu,this._scale=1,this._panOffset=new H,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new H,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z1.bind(this),this._onPointerDown=O1.bind(this),this._onPointerUp=k1.bind(this),this._onContextMenu=q1.bind(this),this._onMouseWheel=G1.bind(this),this._onKeyDown=V1.bind(this),this._onTouchStart=W1.bind(this),this._onTouchMove=X1.bind(this),this._onMouseDown=B1.bind(this),this._onMouseMove=H1.bind(this),this._interceptControlDown=$1.bind(this),this._interceptControlUp=Y1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ye.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nu),this.update(),this.state=ye.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=He.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(No.origin.copy(this.object.position),No.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(No.direction))<F1?this.object.lookAt(this.target):(Fu.setFromNormalAndCoplanarPoint(this.object.up,this.target),No.intersectPlane(Fu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pl||this._lastTargetPosition.distanceToSquared(this.target)>pl?(this.dispatchEvent(Nu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_n/60*this.autoRotateSpeed*t:_n/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function O1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function z1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function k1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tf),this.state=ye.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function B1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case Gs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case Gs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(ih)}function H1(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function G1(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(ih),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Tf))}function V1(i){this.enabled!==!1&&this._handleKeyDown(i)}function W1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zs.ROTATE:if(this.enableRotate===!1){this.state=ye.NONE;break}this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case zs.PAN:if(this.enablePan===!1){this.state=ye.NONE;break}this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(ih)}function X1(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function q1(i){this.enabled!==!1&&i.preventDefault()}function $1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Dt=(i=0,t=0,e=0)=>({x:i,y:t,z:e}),Fe=(i,t,e,n)=>(i.x=t,i.y=e,i.z=n,i),nn=(i,t)=>Dt(i.x+t.x,i.y+t.y,i.z+t.z),tn=(i,t)=>Dt(i.x-t.x,i.y-t.y,i.z-t.z),dn=(i,t)=>Dt(i.x*t,i.y*t,i.z*t),Af=(i,t,e)=>Dt(i.x+t.x*e,i.y+t.y*e,i.z+t.z*e),Te=(i,t)=>i.x*t.x+i.y*t.y+i.z*t.z,yn=(i,t)=>Dt(i.y*t.z-i.z*t.y,i.z*t.x-i.x*t.z,i.x*t.y-i.y*t.x),xn=i=>Math.sqrt(Te(i,i)),ms=i=>{const t=xn(i);if(t===0)throw new Error("normalize: zero vector");return dn(i,1/t)},rr=(...i)=>{if(i.length!==9)throw new Error("m3 needs 9 numbers");return Object.freeze(i)},Ec=(i,t)=>Dt(i[0]*t.x+i[1]*t.y+i[2]*t.z,i[3]*t.x+i[4]*t.y+i[5]*t.z,i[6]*t.x+i[7]*t.y+i[8]*t.z),K1=(i,t)=>rr(...i.map((e,n)=>e+t[n])),Z1=(i,t)=>rr(...i.map(e=>e*t)),J1=(i,t)=>rr(i.x*t.x,i.x*t.y,i.x*t.z,i.y*t.x,i.y*t.y,i.y*t.z,i.z*t.x,i.z*t.y,i.z*t.z),Rf=i=>i[0]*(i[4]*i[8]-i[5]*i[7])-i[1]*(i[3]*i[8]-i[5]*i[6])+i[2]*(i[3]*i[7]-i[4]*i[6]),Cf=i=>{const t=Rf(i);if(Math.abs(t)<1e-300)throw new Error("inverse: singular matrix");const e=1/t;return rr((i[4]*i[8]-i[5]*i[7])*e,(i[2]*i[7]-i[1]*i[8])*e,(i[1]*i[5]-i[2]*i[4])*e,(i[5]*i[6]-i[3]*i[8])*e,(i[0]*i[8]-i[2]*i[6])*e,(i[2]*i[3]-i[0]*i[5])*e,(i[3]*i[7]-i[4]*i[6])*e,(i[1]*i[6]-i[0]*i[7])*e,(i[0]*i[4]-i[1]*i[3])*e)},ci=(i=1,t=0,e=0,n=0)=>({w:i,x:t,y:e,z:n}),Q1=(i,t)=>ci(i.w*t.w-i.x*t.x-i.y*t.y-i.z*t.z,i.w*t.x+i.x*t.w+i.y*t.z-i.z*t.y,i.w*t.y-i.x*t.z+i.y*t.w+i.z*t.x,i.w*t.z+i.x*t.y-i.y*t.x+i.z*t.w),j1=i=>ci(i.w,-i.x,-i.y,-i.z),tS=(i,t)=>{const e=Math.sin(t/2);return ci(Math.cos(t/2),i.x*e,i.y*e,i.z*e)},Xs=(i,t)=>sh(i.w,i.x,i.y,i.z,t),eS=(i,t)=>sh(i.w,-i.x,-i.y,-i.z,t),sh=(i,t,e,n,s,r=Dt())=>{const o=(e*s.z-n*s.y)*2,a=(n*s.x-t*s.z)*2,l=(t*s.y-e*s.x)*2;return Fe(r,s.x+o*i+(e*l-n*a),s.y+a*i+(n*o-t*l),s.z+l*i+(t*a-e*o))},rh=(i,t,e)=>sh(t.w,t.x,t.y,t.z,e,i),jr=(i,t,e,n,s)=>(i.w=t,i.x=e,i.y=n,i.z=s,i),oh=(i,t,e)=>jr(i,t.w*e.w-t.x*e.x-t.y*e.y-t.z*e.z,t.w*e.x+t.x*e.w+t.y*e.z-t.z*e.y,t.w*e.y-t.x*e.z+t.y*e.w+t.z*e.x,t.w*e.z+t.x*e.y-t.y*e.x+t.z*e.w),Tc=(i,t,e)=>{const n=Math.sin(e/2);return jr(i,Math.cos(e/2),t.x*n,t.y*n,t.z*n)},Uu=(i,t)=>{const e=Math.hypot(t.w,t.x,t.y,t.z);return jr(i,t.w/e,t.x/e,t.y/e,t.z/e)};class Pf{all=[];n=0;reset(){this.n=0}v(t=0,e=0,n=0){return this.n===this.all.length&&this.all.push(Dt()),Fe(this.all[this.n++],t,e,n)}add(t,e){return this.v(t.x+e.x,t.y+e.y,t.z+e.z)}sub(t,e){return this.v(t.x-e.x,t.y-e.y,t.z-e.z)}scale(t,e){return this.v(t.x*e,t.y*e,t.z*e)}cross(t,e){return this.v(t.y*e.z-t.z*e.y,t.z*e.x-t.x*e.z,t.x*e.y-t.y*e.x)}rotate(t,e){return rh(this.v(),t,e)}normalize(t){const e=xn(t);if(e===0)throw new Error("normalize: zero vector");return this.scale(t,1/e)}}const qs=(i,t)=>{i.length>t&&(i.length=t)},nS=(i,t=i)=>Array.from({length:i},()=>new Array(t).fill(0));function iS(i,t){const e=t.length,n=i.map((r,o)=>[...r,t[o]]);for(let r=0;r<e;r++){let o=r;for(let a=r+1;a<e;a++)Math.abs(n[a][r])>Math.abs(n[o][r])&&(o=a);if(Math.abs(n[o][r])<1e-300)throw new Error("solve: singular matrix");[n[r],n[o]]=[n[o],n[r]];for(let a=r+1;a<e;a++){const l=n[a][r]/n[r][r];if(l!==0)for(let c=r;c<=e;c++)n[a][c]-=l*n[r][c]}}const s=new Array(e).fill(0);for(let r=e-1;r>=0;r--){let o=n[r][e];for(let a=r+1;a<e;a++)o-=n[r][a]*s[a];s[r]=o/n[r][r]}return s}function sS(i,t,e){for(let n=0;n<e;n++){let s=n;for(let o=n+1;o<e;o++)Math.abs(i[o*e+n])>Math.abs(i[s*e+n])&&(s=o);if(Math.abs(i[s*e+n])<1e-300)throw new Error("solve: singular matrix");if(s!==n){for(let a=n;a<e;a++){const l=i[n*e+a];i[n*e+a]=i[s*e+a],i[s*e+a]=l}const o=t[n];t[n]=t[s],t[s]=o}const r=i[n*e+n];for(let o=n+1;o<e;o++){const a=i[o*e+n]/r;if(a!==0){for(let l=n;l<e;l++)i[o*e+l]-=a*i[n*e+l];t[o]-=a*t[n]}}}for(let n=e-1;n>=0;n--){let s=t[n];for(let r=n+1;r<e;r++)s-=i[n*e+r]*t[r];t[n]=s/i[n*e+n]}return t}function rS(i){const t=i.length,e=Array.from({length:t},(n,s)=>iS(i,Array.from({length:t},(r,o)=>o===s?1:0)));return Array.from({length:t},(n,s)=>e.map(r=>r[s]))}function oS(i){const t=[.5];t.pop();for(let e=0;e<i;e++)t.push(0);return t}const aS=1e-14,lS=50;let cS=1;class hS{id=cS++;mass;inertia;rotors;inertiaFreeInv;rotMassInv;rmi;scratchRow;pv=new Float64Array(3);sp0;sp1;spm;dsp;dw3=new Float64Array(3);own={x:Dt(),v:Dt(),q:ci(),w:Dt(),force:Dt(),torque:Dt()};x=Dt();v=Dt();q=ci();w=Dt();force=Dt();torque=Dt();constructor(t){if(!(t.mass>0))throw new Error("mass must be positive");this.mass=t.mass,this.inertia=t.inertia,this.rotors=(t.rotors??[]).map(r=>{const o=r.motorJ??0,a=r.gear??1;if(!(r.J+a*a*o>0))throw new Error("rotor inertia must be positive");if(Math.abs(xn(r.axis)-1)>1e-12)throw new Error("rotor axis must be a unit vector");return{axis:r.axis,center:r.center??Dt(),J:r.J,motorJ:o,gear:a,Jeff:r.J+a*a*o,Jc:r.J+a*o,spin:0,angle:0,Q:0}});let e=this.inertia;for(const r of this.rotors)e=K1(e,Z1(J1(r.axis,r.axis),-(r.Jc*r.Jc)/r.Jeff));this.inertiaFreeInv=Cf(e);const n=this.rotors.length,s=nS(3+n);for(let r=0;r<3;r++)for(let o=0;o<3;o++)s[r][o]=this.inertia[3*r+o];this.rotors.forEach((r,o)=>{const a=[r.axis.x,r.axis.y,r.axis.z];for(let l=0;l<3;l++)s[l][3+o]=r.Jc*a[l],s[3+o][l]=r.Jc*a[l];s[3+o][3+o]=r.Jeff}),this.rotMassInv=rS(s),this.rmi=this.rotMassInv.map(r=>Float64Array.from(r)),this.scratchRow=new Float64Array(6+n),this.sp0=new Float64Array(n),this.sp1=new Float64Array(n),this.spm=new Float64Array(n),this.dsp=new Float64Array(n)}get wWorld(){return Xs(this.q,this.w)}toWorld(t,e=Dt()){const n=this.q,s=n.w,r=n.x,o=n.y,a=n.z,l=this.x,c=t,d=(o*c.z-a*c.y)*2,u=(a*c.x-r*c.z)*2,h=(r*c.y-o*c.x)*2;return Fe(e,l.x+(c.x+d*s+(o*h-a*u)),l.y+(c.y+u*s+(a*d-r*h)),l.z+(c.z+h*s+(r*u-o*d)))}rotorAxisWorld(t){return Xs(this.q,this.rotors[t].axis)}pointVelocity(t,e=-1,n){const s=this.pointVelocityInto(t,e,n);return Dt(s[0],s[1],s[2])}pointVelocityInto(t,e=-1,n){const s=this.q,r=s.w,o=s.x,a=s.y,l=s.z,c=this.x,d=t.x-c.x,u=t.y-c.y,h=t.z-c.z,f=-o,m=-a,x=-l;let p=(m*h-x*u)*2,g=(x*d-f*h)*2,S=(f*u-m*d)*2;const E=d+p*r+(m*S-x*g),_=u+g*r+(x*p-f*S),M=h+S*r+(f*g-m*p),w=this.w;let v=w.y*M-w.z*_,y=w.z*E-w.x*M,R=w.x*_-w.y*E;if(e>=0){const L=this.rotors[e],I=L.axis,C=n??L.center,z=L.spin,U=E-C.x,k=_-C.y,Z=M-C.z;v=v+(I.y*Z-I.z*k)*z,y=y+(I.z*U-I.x*Z)*z,R=R+(I.x*k-I.y*U)*z}p=(a*R-l*y)*2,g=(l*v-o*R)*2,S=(o*y-a*v)*2;const A=this.v,D=this.pv;return D[0]=A.x+(v+p*r+(a*S-l*g)),D[1]=A.y+(y+g*r+(l*p-o*S)),D[2]=A.z+(R+S*r+(o*g-a*p)),D}applyForceAt(t,e,n=-1,s){this.forceAtXYZ(t.x,t.y,t.z,e,n,s)}forceAtXYZ(t,e,n,s,r=-1,o){const a=this.scratchRow;this.jacobianXYZ(a,t,e,n,s,r,o),this.applyRow(a,1)}applyForce(t){this.force=nn(this.force,t)}applyTorqueWorld(t){this.torque=nn(this.torque,eS(this.q,t))}driveRotor(t,e){this.rotors[t].Q+=e}applyRotorExternalTorque(t,e){const n=this.rotors[t],s=this.torque,r=n.axis;s.x=s.x+r.x*e,s.y=s.y+r.y*e,s.z=s.z+r.z*e,n.Q+=e}jacobian(t,e,n=-1,s){const r=oS(6+this.rotors.length);return this.jacobianInto(r,t,e,n,s),r}jacobianInto(t,e,n,s=-1,r){this.jacobianXYZ(t,e.x,e.y,e.z,n,s,r)}jacobianXYZ(t,e,n,s,r,o=-1,a){const l=this.q,c=l.w,d=-l.x,u=-l.y,h=-l.z,f=r.x-this.x.x,m=r.y-this.x.y,x=r.z-this.x.z;let p=(u*x-h*m)*2,g=(h*f-d*x)*2,S=(d*m-u*f)*2;const E=f+p*c+(u*S-h*g),_=m+g*c+(h*p-d*S),M=x+S*c+(d*g-u*p);p=(u*s-h*n)*2,g=(h*e-d*s)*2,S=(d*n-u*e)*2;const w=e+p*c+(u*S-h*g),v=n+g*c+(h*p-d*S),y=s+S*c+(d*g-u*p);t[0]=e,t[1]=n,t[2]=s,t[3]=_*y-M*v,t[4]=M*w-E*y,t[5]=E*v-_*w;const R=this.rotors.length;for(let A=0;A<R;A++)t[6+A]=0;if(o>=0){const A=this.rotors[o],D=A.axis,L=a??A.center,I=E-L.x,C=_-L.y,z=M-L.z;t[6+o]=(D.y*z-D.z*C)*w+(D.z*I-D.x*z)*v+(D.x*C-D.y*I)*y}}selfMobility(t,e,n=-1,s){const r=this.scratchRow;return this.jacobianInto(r,t,e,n,s),this.mobility(r,r)}saveLoads(){const t=this.force,e=this.torque;return{force:Dt(t.x,t.y,t.z),torque:Dt(e.x,e.y,e.z),Q:this.rotors.map(n=>n.Q)}}restoreLoads(t){this.force=Dt(t.force.x,t.force.y,t.force.z),this.torque=Dt(t.torque.x,t.torque.y,t.torque.z),this.rotors.forEach((e,n)=>{e.Q=t.Q[n]})}applyRow(t,e){const n=this.force,s=this.torque;n.x=n.x+t[0]*e,n.y=n.y+t[1]*e,n.z=n.z+t[2]*e,s.x=s.x+t[3]*e,s.y=s.y+t[4]*e,s.z=s.z+t[5]*e;for(let r=0;r<this.rotors.length;r++)this.rotors[r].Q+=t[6+r]*e}applyGeneralised(t,e){const n=this.force,s=this.torque;n.x=n.x+t[e],n.y=n.y+t[e+1],n.z=n.z+t[e+2],s.x=s.x+t[e+3],s.y=s.y+t[e+4],s.z=s.z+t[e+5];for(let r=0;r<this.rotors.length;r++)this.rotors[r].Q+=t[e+6+r]}applyMassInv(t){const e=[t[0]/this.mass,t[1]/this.mass,t[2]/this.mass],n=this.rmi,s=t.length-3;for(let r=0;r<s;r++){let o=0;const a=n[r];for(let l=0;l<s;l++)o+=a[l]*t[3+l];e.push(o)}return e}massInvInto(t,e,n){const s=this.rmi,r=3+this.rotors.length;e[n]=t[n]/this.mass,e[n+1]=t[n+1]/this.mass,e[n+2]=t[n+2]/this.mass;for(let o=0;o<r;o++){let a=0;const l=s[o];for(let c=0;c<r;c++)a+=l[c]*t[n+3+c];e[n+3+o]=a}}mobility(t,e){const n=(t[0]*e[0]+t[1]*e[1]+t[2]*e[2])/this.mass,s=this.rmi,r=s.length;let o=0;for(let a=0;a<r;a++){const l=s[a];let c=0;for(let d=0;d<r;d++)c+=l[d]*e[3+d];o+=t[3+a]*c}return n+o}rotorMobility(t){return this.rotMassInv[3+t][3+t]}velocities(){return[this.v.x,this.v.y,this.v.z,this.w.x,this.w.y,this.w.z,...this.rotors.map(t=>t.spin)]}hBody(t=this.w,e=this.rotors.map(n=>n.spin)){let n=Ec(this.inertia,t);return this.rotors.forEach((s,r)=>{n=Af(n,s.axis,s.Jc*e[r])}),n}hWorld(){return Xs(this.q,this.hBody())}kineticEnergy(){let t=.5*this.mass*Te(this.v,this.v)+.5*Te(this.w,Ec(this.inertia,this.w));for(const e of this.rotors)t+=e.Jc*e.spin*Te(e.axis,this.w)+.5*e.Jeff*e.spin*e.spin;return t}ratesInto(t,e,n,s,r,o){const a=this.inertia,l=this.rotors;let c=a[0]*t+a[1]*e+a[2]*n,d=a[3]*t+a[4]*e+a[5]*n,u=a[6]*t+a[7]*e+a[8]*n;for(let _=0;_<l.length;_++){const M=l[_],w=M.Jc*s[_];c=c+M.axis.x*w,d=d+M.axis.y*w,u=u+M.axis.z*w}const h=this.torque;let f=h.x-(e*u-n*d),m=h.y-(n*c-t*u),x=h.z-(t*d-e*c);for(let _=0;_<l.length;_++){const M=l[_],w=-(M.Jc/M.Jeff)*M.Q;f=f+M.axis.x*w,m=m+M.axis.y*w,x=x+M.axis.z*w}const p=this.inertiaFreeInv,g=p[0]*f+p[1]*m+p[2]*x,S=p[3]*f+p[4]*m+p[5]*x,E=p[6]*f+p[7]*m+p[8]*x;r[0]=g,r[1]=S,r[2]=E;for(let _=0;_<l.length;_++){const M=l[_];o[_]=(M.Q-M.Jc*(M.axis.x*g+M.axis.y*S+M.axis.z*E))/M.Jeff}}velocitiesAfter(t,e,n,s){const r=1/this.mass,o=this.force,a=this.v,l=this.w;t[e]=a.x+n*(o.x*r+s.x),t[e+1]=a.y+n*(o.y*r+s.y),t[e+2]=a.z+n*(o.z*r+s.z);const c=this.rotors.length,d=this.sp0,u=this.dw3,h=this.dsp;for(let f=0;f<c;f++)d[f]=this.rotors[f].spin;this.ratesInto(l.x,l.y,l.z,d,u,h),t[e+3]=l.x+n*u[0],t[e+4]=l.y+n*u[1],t[e+5]=l.z+n*u[2];for(let f=0;f<c;f++)t[e+6+f]=this.rotors[f].spin+n*h[f]}accelerations(t){const e=nn(dn(this.force,1/this.mass),t),n=this.rotors.length,s=this.sp0,r=this.dw3,o=this.dsp;for(let l=0;l<n;l++)s[l]=this.rotors[l].spin;this.ratesInto(this.w.x,this.w.y,this.w.z,s,r,o);const a=[e.x,e.y,e.z,r[0],r[1],r[2]];for(let l=0;l<n;l++)a.push(o[l]);return a}step(t,e){const n=this.own,s=this.force,r=1/this.mass,o=this.v,a=this.x,l=this.v=Fe(n.v,o.x+(s.x*r+e.x)*t,o.y+(s.y*r+e.y)*t,o.z+(s.z*r+e.z)*t);this.x=Fe(n.x,a.x+l.x*t,a.y+l.y*t,a.z+l.z*t);const c=this.rotors.length,d=this.sp0,u=this.sp1,h=this.spm,f=this.dsp,m=this.dw3,x=this.w;for(let v=0;v<c;v++)d[v]=u[v]=this.rotors[v].spin;let p=x.x,g=x.y,S=x.z;for(let v=0;v<lS;v++){for(let U=0;U<c;U++)h[U]=.5*(d[U]+u[U]);this.ratesInto((x.x+p)*.5,(x.y+g)*.5,(x.z+S)*.5,h,m,f);const y=x.x+m[0]*t,R=x.y+m[1]*t,A=x.z+m[2]*t,D=y-p,L=R-g,I=A-S;let C=Math.sqrt(D*D+L*L+I*I),z=Math.sqrt(y*y+R*R+A*A)+1;for(let U=0;U<c;U++){const k=d[U]+t*f[U];C+=Math.abs(k-u[U]),z+=Math.abs(k),u[U]=k}if(p=y,g=R,S=A,C<=aS*z)break}const E=(x.x+p)*.5,_=(x.y+g)*.5,M=(x.z+S)*.5,w=Uu(Ou,jr(Ou,1,E*t/2,_*t/2,M*t/2));this.q=Uu(n.q,oh(n.q,this.q,w)),this.w=Fe(n.w,p,g,S);for(let v=0;v<c;v++){const y=this.rotors[v];y.angle+=.5*t*(d[v]+u[v]),y.spin=u[v],y.Q=0}this.force=Fe(n.force,0,0,0),this.torque=Fe(n.torque,0,0,0)}}const Ou=ci(),Lf=(i,t)=>i.muInf+(i.mu0-i.muInf)*Math.exp(-t/i.vc),uS=(i,t)=>-(i.mu0-i.muInf)/i.vc*Math.exp(-t/i.vc);function xr(i,t,e,n=1/0,s=i.k){if(t<=0)return 0;let r=s*Math.pow(t,i.p),o=i.tauV*i.p*s*Math.pow(t,i.p-1);const a=i.bottom;return a&&t>a.at&&(r+=a.kRatio*s*(t-a.at),o+=a.kRatio*s*a.tauV),Math.max(0,r+Math.min(o,n)*e)}function dS(i,t,e,n,s,r,o,a){const l=i.ky??1,c=Math.hypot(s,r);if(c<=e){const m=n*t/e;o[0]=-m*s,o[1]=-m*l*r,a&&(a[0]=-m,a[1]=0,a[2]=0,a[3]=-m*l);return}const d=Lf(i,c),u=s/c,h=r/c;if(o[0]=-d*t*u,o[1]=-d*t*l*h,!a)return;const f=uS(i,c);a[0]=-t*1*(f*u*u+d*(1-u*u)/c),a[1]=-t*1*(f*u*h+d*(0-u*h)/c),a[2]=-t*l*(f*h*u+d*(0-h*u)/c),a[3]=-t*l*(f*h*h+d*(1-h*h)/c)}const fS=40,zu=1e-12,Ac=1e-4,pS=1e-9,mS=10,gS=.1;class es{static MAX_ROWS=4;gen=0;rd=new ya(64);wr=new ya(64);heldRd=0;heldWr=0;clear(){this.gen+=2,this.heldRd=0,this.heldWr=0}begin(){const t=this.rd;this.rd=this.wr,this.wr=t,this.gen++,this.heldRd=this.heldWr,this.heldWr=0}get anyHeld(){return this.heldRd>0}get(t,e,n,s,r){return this.rd.get(t,e,n,s,r,this.gen-1,ku)>=0}getAny(t,e,n,s,r){return this.rd.get(t,e,n,s,r,this.gen-1,Ma)}put(t,e,n,s,r,o=ku){n>es.MAX_ROWS||(2*(this.wr.used(this.gen)+1)>this.wr.cap&&(this.wr=this.wr.grown(this.gen)),this.wr.put(t,e,n,s,r,this.gen,o),o===Ma&&this.heldWr++)}}const ku=0,vS=1,Ma=2;class ya{cap;k1;k2;stamp;m;how;F;n=0;nGen=-1;constructor(t){this.cap=t,this.k1=new Float64Array(t),this.k2=new Float64Array(t),this.stamp=new Float64Array(t).fill(-1),this.m=new Int8Array(t),this.how=new Int8Array(t),this.F=new Float64Array(t*es.MAX_ROWS)}used(t){return this.nGen===t?this.n:0}slot(t,e){const n=t>>>0,s=t/4294967296>>>0,r=e>>>0,o=e/4294967296>>>0;let a=Math.imul(n^Math.imul(s,668265261),2654435761)^Math.imul(r^Math.imul(o,374761393),2246822519);return a^=a>>>15,a=Math.imul(a,739982445),a^=a>>>12,a&this.cap-1}get(t,e,n,s,r,o,a){for(let l=this.slot(t,e),c=0;c<this.cap;c++,l=l+1&this.cap-1){if(this.stamp[l]!==o)return-1;if(this.k1[l]!==t||this.k2[l]!==e)continue;if(this.m[l]!==n||this.how[l]>a)return-1;const d=l*es.MAX_ROWS;for(let u=0;u<n;u++)s[r+u]=this.F[d+u];return this.how[l]}return-1}put(t,e,n,s,r,o,a){this.nGen!==o&&(this.nGen=o,this.n=0);for(let l=this.slot(t,e),c=0;c<this.cap;c++,l=l+1&this.cap-1){const d=this.stamp[l]!==o;if(!d&&(this.k1[l]!==t||this.k2[l]!==e))continue;d&&(this.n++,this.stamp[l]=o,this.k1[l]=t,this.k2[l]=e),this.m[l]=n,this.how[l]=a;const u=l*es.MAX_ROWS;for(let h=0;h<n;h++)this.F[u+h]=s[r+h];return}}grown(t){const e=new ya(2*this.cap);for(let n=0;n<this.cap;n++)this.stamp[n]===t&&e.put(this.k1[n],this.k2[n],this.m[n],this.F,n*es.MAX_ROWS,t,this.how[n]);return e}}const _S=()=>({rows:[],F:[],n:0});function xS(i){const t=i.rows,e=i.F,n=i.n;let s=0,r=0,o=0;for(let c=0;c<n;c++)r+=t[c].length;Fo.length<r&&(Fo=new Int32Array(Math.max(r,2*Fo.length)));const a=Fo;r=0;for(let c=0;c<n;c++){const d=t[c];for(let u=0;u<d.length;u++){const h=d[u].body;let f=qr(vn,h,o);f<0&&(f=o++,vn[f]=h,zi[f]=s,s+=6+h.rotors.length),a[r++]=f}}qs(vn,o),$s=Qe($s,s);const l=$s;l.fill(0,0,s),r=0;for(let c=0;c<n;c++){const d=e[c],u=t[c];if(d===0){r+=u.length;continue}for(let h=0;h<u.length;h++){const f=u[h],m=zi[a[r++]],x=f.row,p=6+f.body.rotors.length;for(let g=0;g<p;g++)l[m+g]+=x[g]*d}}for(let c=0;c<vn.length;c++)vn[c].applyGeneralised(l,zi[c])}let Fo=new Int32Array(64);class SS{rows=[[],[]];scale=0;key1=-1;key2=0;keyed(t,e){return this.key1=t,this.key2=e,this}fl={mu0:0,muInf:0,vc:1};N=0;vEps=0;spare=[];set(t,e,n,s,r,o,a,l,c,d,u,h,f){this.fl=d,this.N=u,this.vEps=h,this.scale=f,this.key1=-1;let m=0;for(let x=0;x<2;x++){const p=this.rows[x],g=x===0?a:l;let S=0;if(t&&(p[S++]=this.seg(m,t,this.into(m,t,g,c,e,n)),m++),s){const E=this.into(m,s,g,c,r,o);for(let _=0;_<E.length;_++)E[_]=-E[_];p[S++]=this.seg(m,s,E),m++}p.length=S}return this}seg(t,e,n){let s=this.segs[t];return s?(s.body=e,s.row=n):(s={body:e,row:n},this.segs[t]=s),s}segs=[];into(t,e,n,s,r,o){const a=6+e.rotors.length;let l=this.spare[t];return(!l||l.length!==a)&&(l=new Float64Array(a),this.spare[t]=l),e.jacobianInto(l,n,s,r,o),l}muLaw=null;muV=NaN;muEps=0;lawInto(t,e,n){const s=this.fl,r=this.vEps;(s!==this.muLaw||r!==this.muV||s.mu0!==this.muMu0||s.muInf!==this.muMuInf||s.vc!==this.muVc)&&(this.muLaw=s,this.muV=r,this.muMu0=s.mu0,this.muMuInf=s.muInf,this.muVc=s.vc,this.muEps=Lf(s,r)),dS(s,this.N,r,this.muEps,t[0],t[1],e,n)}muMu0=NaN;muMuInf=NaN;muVc=NaN}class MS{all=[];used=0;reset(){this.used=0}take(){return this.used===this.all.length&&this.all.push(new SS),this.all[this.used++]}}function yS(i,t,e,n,s=_S()){n&&n.begin(),s.n=0;let r=0;Ni.length<i.length&&(Ni=new Int32Array(Math.max(i.length,2*Ni.length)));for(let a=0;a<i.length;a++){const l=i[a].rows;let c=-1,d=null;for(let u=0;u<l.length;u++){const h=l[u];for(let f=0;f<h.length;f++){const m=h[f].body;if(m===d)continue;d=m;let x=qr(Bu,m,r);if(x<0&&(x=r++,Bu[x]=m,ks[x]=x),c<0)c=ml(x);else{const p=ml(x);p!==c&&(ks[p]=c)}}}Ni[a]=c}let o=0;for(let a=0;a<i.length;a++){const l=Ni[a]<0?-1:ml(Ni[a]);let c=qr(Hu,l,o);c<0&&(c=o++,Hu[c]=l),Ni[a]=c}if(o<=1)return Gu(i,t,e,n,s),s;for(let a=0;a<o;a++){const l=wS[a]??=[];let c=0;for(let d=0;d<i.length;d++)Ni[d]===a&&(l[c++]=i[d]);qs(l,c),Gu(l,t,e,n,s)}return s}const Bu=[],ks=[],Hu=[];let Ni=new Int32Array(64);const wS=[];function ml(i){for(;ks[i]!==i;)i=ks[i]=ks[ks[i]];return i}function qr(i,t,e=i.length){for(let n=0;n<e;n++)if(i[n]===t)return n;return-1}let bi=new Float64Array(64),rs=new Float64Array(64),jo=new Float64Array(64),Rc=new Float64Array(64),Nr=new Float64Array(64),ta=new Float64Array(64),Fr=new Float64Array(64),Cc=new Float64Array(64),$s=new Float64Array(32),os=new Float64Array(32),wa=new Float64Array(32),ba=new Float64Array(1024),$r=new Float64Array(256),Uo=new Int32Array(32),Ei=new Float64Array(4),Pc=new Float64Array(4),Lc=new Float64Array(16);const Qe=(i,t)=>i.length>=t?i:new Float64Array(Math.max(t,2*i.length));let Zn=new Int32Array(64),Yn=new Int32Array(64),gs=new Int32Array(64);const or=[],vn=[],zi=[];let en=new Int32Array(64),Dn=new Int32Array(64),nr=new Int32Array(64),Wn=new Uint8Array(64);function Gu(i,t,e,n,s){const r=s.rows,o=s.F,a=s.n;for(let L=0;L<i.length;L++){const I=i[L].rows;for(let C=0;C<I.length;C++)r[s.n++]=I[C]}const l=s.n-a;if(l===0)return;let c=0,d=0,u=0;for(let L=0;L<l;L++){const I=r[a+L];d+=I.length;for(let C=0;C<I.length;C++){const z=I[C].body;qr(vn,z,u)<0&&(vn[u]=z,zi[u++]=c,c+=6+z.rotors.length)}}qs(vn,u),bi=Qe(bi,l),rs=Qe(rs,l),jo=Qe(jo,l),Rc=Qe(Rc,l),Nr=Qe(Nr,l),ta=Qe(ta,l),Fr=Qe(Fr,l),Cc=Qe(Cc,l),$s=Qe($s,c),os=Qe(os,c),wa=Qe(wa,c),ba=Qe(ba,c*c),Zn.length<l+1&&(Zn=new Int32Array(Math.max(l+1,2*Zn.length))),Yn.length<d&&(Yn=new Int32Array(Math.max(d,2*Yn.length)),gs=new Int32Array(Yn.length));const h=os;for(let L=0;L<vn.length;L++)vn[L].velocitiesAfter(h,zi[L],t,e);const f=Zn,m=or,x=Yn,p=gs,g=Fr;let S=0;for(let L=0;L<l;L++){f[L]=S;const I=r[a+L];let C=0;for(let z=0;z<I.length;z++){const U=I[z],k=U.body,Z=zi[qr(vn,k)],B=6+k.rotors.length,W=U.row;m[S]=W,x[S]=Z,p[S]=B,S++;let et=0;for(let at=0;at<B;at++)et+=W[at]*h[Z+at];C+=et}g[L]=C}if(f[l]=S,en.length<i.length){const L=Math.max(i.length,2*en.length);en=new Int32Array(L),Dn=new Int32Array(L),nr=new Int32Array(L)}let E=0,_=0;{const L=ta;let I=0;for(let C=0;C<i.length;C++){const z=i[C],U=z.rows.length;en[C]=I,Dn[C]=U,nr[C]=_;for(let k=0;k<U;k++)L[I+k]=z.scale+1e-300;I+=U,_+=U*U,E=Math.max(E,U)}}$r=Qe($r,_),Ei=Qe(Ei,E),Pc=Qe(Pc,E),Lc=Qe(Lc,E*E);const M=bi,w=rs,v=jo,y=Nr;if(n&&n.anyHeld&&TS(i,l,c,t,n)){for(let L=0;L<l;L++)o[a+L]=M[L];return}M.fill(0,0,l);let R=0;if(n){Wn.length<i.length&&(Wn=new Uint8Array(Math.max(i.length,2*Wn.length)));for(let L=0;L<i.length;L++){const I=i[L];Wn[L]=0,I.key1!==void 0&&I.key1>=0&&n.get(I.key1,I.key2??0,Dn[L],M,en[L])&&(Wn[L]=1,R++)}}if(R===0){ns(i,M,l,c,t,!1);for(let L=0;L<l;L++)M[L]=w[L]}else if(R<i.length){ns(i,M,l,c,t,!1);for(let L=0;L<i.length;L++)if(!Wn[L])for(let I=0,C=en[L];I<Dn[L];I++)M[C+I]=w[C+I]}ns(i,M,l,c,t,!0);let A=!1,D=Ea(M,l);for(let L=0;L<fS;L++){if(D<=zu){A=!0;break}Uf(i.length,l,c,t);let I=1;for(let C=0;C<30;C++){for(let U=0;U<l;U++)v[U]=M[U]+I*y[U];ns(i,v,l,c,t,!0);const z=Ea(v,l);if(z<D||C===29){for(let U=0;U<l;U++)M[U]=v[U];D=z;break}I/=2}}for(let L=0;L<l;L++)o[a+L]=M[L];if(n)if(A||D<=zu)for(let L=0;L<i.length;L++){const I=i[L];I.key1!==void 0&&I.key1>=0&&n.put(I.key1,I.key2??0,Dn[L],M,en[L])}else ES(i,t)&&Ff(i,n)}function Df(i){const t=or,e=Yn,n=gs,s=os;let r=0;for(let o=Zn[i],a=Zn[i+1];o<a;o++){const l=t[o],c=e[o],d=n[o];let u=0;for(let h=0;h<d;h++)u+=l[h]*s[c+h];r+=u}return r}function If(i,t){for(let e=0,n=en[i];e<Dn[i];e++)Ei[e]=Fr[n+e]+t*Df(n+e)}function Nf(i,t,e,n){if(!i.atZero)return!1;If(t,e);const s=bi[en[t]],r=Math.abs(Ei[0]),o=n*i.scale*r/Ac;return r<=Ac&&s<i.atZero(-1,Ei)-o&&s>i.atZero(1,Ei)+o}function bS(i,t,e,n,s){if(!i.atZero)return!1;If(t,s);const r=en[t],o=Ei[0],a=i.atZero(o>0?-1:1,Ei)-bi[r],l=jo;if(a*o>=0)return!1;l.fill(0,0,e),l[r]=1,Ta(l,e,n);const c=Df(r);return Ta(bi,e,n),Math.abs(o)<s*c*Math.abs(a)}function ES(i,t){Xn.length<i.length&&(Xn=new Uint8Array(Math.max(i.length,2*Xn.length)));let e=!1;for(let n=0;n<i.length;n++){const s=i[n],r=s.key1!==void 0&&s.key1>=0&&Nf(s,n,t,0);Xn[n]=r?1:0,r&&(e=!0)}return e}function Ff(i,t){for(let e=0;e<i.length;e++){const n=i[e];n.key1!==void 0&&n.key1>=0&&t.put(n.key1,n.key2??0,Dn[e],bi,en[e],Xn[e]?Ma:vS)}}function TS(i,t,e,n,s){const r=bi,o=rs,a=Nr,l=RS;Xn.length<i.length&&(Xn=new Uint8Array(Math.max(i.length,2*Xn.length))),Wn.length<i.length&&(Wn=new Uint8Array(Math.max(i.length,2*Wn.length))),r.fill(0,0,t);let c=0,d=0;for(let u=0;u<i.length;u++){const h=i[u],f=h.key1!==void 0&&h.key1>=0?s.getAny(h.key1,h.key2??0,Dn[u],r,en[u]):-1;Wn[u]=f>=0?1:0,f>=0&&d++,f===Ma?(c===gl.length&&gl.push(new AS),Xn[u]=1,l[u]=gl[c++].set(h,r,en[u])):(Xn[u]=0,l[u]=h)}if(l.length=i.length,c===0)return!1;if(d<l.length){ns(l,r,t,e,n,!1);for(let u=0;u<l.length;u++)if(!Wn[u])for(let h=0,f=en[u];h<Dn[u];h++)r[f+h]=o[f+h]}ns(l,r,t,e,n,!0);for(let u=0,h=Ea(r,t);!(h<=pS);u++){if(u===mS)return!1;Uf(l.length,t,e,n);for(let f=0;f<t;f++)r[f]+=a[f];ns(l,r,t,e,n,!0),h=Ea(r,t)}for(let u=0;u<i.length;u++)if(Xn[u]?!Nf(i[u],u,n,gS):bS(i[u],u,t,e,n))return!1;return Ff(i,s),!0}class AS{rows=[];scale=0;F0=0;set(t,e,n){return this.rows=t.rows,this.scale=t.scale,this.F0=e[n],this}lawInto(t,e,n){const s=this.rows.length,r=this.scale/Ac;e[0]=this.F0-r*t[0];for(let o=1;o<s;o++)e[o]=0;n&&(n.fill(0,0,s*s),n[0]=-r)}}const gl=[],RS=[];let Xn=new Uint8Array(64);function Ea(i,t){const e=rs,n=ta;let s=0;for(let r=0;r<t;r++){const o=(i[r]-e[r])/n[r];s+=o*o}return Math.sqrt(s)}function ns(i,t,e,n,s,r){Ta(t,e,n);const o=Zn,a=or,l=Yn,c=gs,d=os,u=Fr,h=Ei,f=Pc,m=Lc,x=rs,p=$r;for(let g=0;g<i.length;g++){const S=i[g],E=en[g],_=Dn[g];for(let M=0;M<_;M++){let w=0;for(let v=o[E+M],y=o[E+M+1];v<y;v++){const R=a[v],A=l[v],D=c[v];let L=0;for(let I=0;I<D;I++)L+=R[I]*d[A+I];w+=L}h[M]=u[E+M]+s*w}if(S.lawInto){S.lawInto(h,f,r?m:null);for(let M=0;M<_;M++)x[E+M]=f[M];if(r)for(let M=0,w=nr[g];M<_*_;M++)p[w+M]=m[M]}else{const M=[];for(let v=0;v<_;v++)M.push(h[v]);const w=S.law(M);for(let v=0;v<_;v++)if(x[E+v]=w.f[v],r)for(let y=0;y<_;y++)p[nr[g]+v*_+y]=w.D[v][y]}}}function Ta(i,t,e){const n=$s,s=Zn,r=or,o=Yn,a=gs;n.fill(0,0,e);for(let c=0;c<t;c++){const d=i[c];if(d!==0)for(let u=s[c],h=s[c+1];u<h;u++){const f=r[u],m=o[u],x=a[u];for(let p=0;p<x;p++)n[m+p]+=f[p]*d}}const l=os;for(let c=0;c<vn.length;c++)vn[c].massInvInto(n,l,zi[c])}function CS(i,t){const e=Zn,n=Yn,s=n[e[i]];for(let r=0;r<t;r++)if(e[i+r+1]-e[i+r]!==1||n[e[i+r]]!==s)return!1;return!0}function PS(i,t,e,n){const s=Zn,r=or,o=ba,a=$r,l=s[i],c=Yn[l],d=gs[l];Sr.length<t*d&&(Sr=new Float64Array(Math.max(t*d,2*Sr.length)),Vu=new Int32Array(Sr.length)),Oo.length<t&&(Oo=new Int32Array(Math.max(t,2*Oo.length)));const u=Sr,h=Vu,f=Oo,m=wa;for(let x=0;x<t;x++){for(let S=0;S<d;S++)m[c+S]=0;let p=!1;for(let S=0;S<t;S++){const E=a[e+x*t+S];if(E===0)continue;p=!0;const _=r[s[i+S]];for(let M=0;M<d;M++)m[c+M]+=E*_[M]}let g=0;if(p)for(let S=0,E=x*d;S<d;S++){const _=m[c+S];_!==0&&(u[E+g]=_,h[E+g]=c+S,g++)}f[x]=g}for(let x=0;x<d;x++){const p=(c+x)*n;for(let g=0;g<t;g++){const S=f[g];if(S===0)continue;const E=r[s[i+g]][x];if(E!==0)for(let _=0,M=g*d;_<S;_++)o[p+h[M+_]]+=E*u[M+_]}}}let Sr=new Float64Array(32),Vu=new Int32Array(32),Oo=new Int32Array(4);function Uf(i,t,e,n){const s=Rc,r=rs,o=bi,a=ba,l=wa,c=$r,d=Zn,u=or,h=Yn,f=gs;for(let S=0;S<t;S++)s[S]=r[S]-o[S];Uo.length<e&&(Uo=new Int32Array(Math.max(e,2*Uo.length)));const m=Uo;a.fill(0,0,e*e);for(let S=0;S<i;S++){const E=en[S],_=Dn[S],M=nr[S];if(CS(E,_)){PS(E,_,M,e);continue}for(let w=0;w<_;w++){l.fill(0,0,e);let v=!1;for(let R=0;R<_;R++){const A=c[M+w*_+R];if(A!==0){v=!0;for(let D=d[E+R],L=d[E+R+1];D<L;D++){const I=u[D],C=h[D],z=f[D];for(let U=0;U<z;U++)l[C+U]+=A*I[U]}}}if(!v)continue;let y=0;for(let R=0;R<e;R++)l[R]!==0&&(m[y++]=R);for(let R=d[E+w],A=d[E+w+1];R<A;R++){const D=u[R],L=h[R],I=f[R];for(let C=0;C<I;C++){const z=D[C];if(z===0)continue;const U=(L+C)*e;for(let k=0;k<y;k++){const Z=m[k];a[U+Z]+=z*l[Z]}}}}}for(let S=0;S<vn.length;S++){const E=vn[S],_=zi[S],M=E.rmi,w=3+E.rotors.length,v=E.mass;for(let y=0;y<e;y++){l[_]=a[_*e+y]/v,l[_+1]=a[(_+1)*e+y]/v,l[_+2]=a[(_+2)*e+y]/v;for(let R=0;R<w;R++){let A=0;const D=M[R];for(let L=0;L<w;L++)A+=D[L]*a[(_+3+L)*e+y];l[_+3+R]=A}for(let R=_;R<_+3+w;R++)a[R*e+y]=(R===y?1:0)-n*l[R]}}Ta(s,t,e);const x=os,p=Cc,g=Nr;sS(a,x,e);for(let S=0;S<t;S++){let E=0;for(let _=d[S],M=d[S+1];_<M;_++){const w=u[_],v=h[_],y=f[_];let R=0;for(let A=0;A<y;A++)R+=w[A]*x[v+A];E+=R}p[S]=E}for(let S=0;S<i;S++){const E=en[S],_=Dn[S],M=nr[S];for(let w=0;w<_;w++){let v=0;for(let y=0;y<_;y++)v+=c[M+w*_+y]*p[E+y];g[E+w]=s[E+w]+n*v}}}const LS=10,DS=1,IS=1e-12,ah=i=>i.kv*2*Math.PI/60,Of=i=>1/ah(i),Aa={I:0,dEff:0};function zf(i,t,e,n,s,r){const o=s/ah(i);e=HS(i,t,e,n,o);let a,l=!1;if(t.mode==="brake")a=(e*n-o)/i.R;else{const d=(e*n-o)/i.R;if(e!==0&&Math.sign(d)===Math.sign(e)?a=d:Math.abs(o)>n?(a=-(o-Math.sign(o)*n)/i.R,l=!0):a=0,e===0&&t.dragBrake){const u=-Math.sign(o)*Math.min(Math.abs(o)/i.R,t.dragBrake);Math.abs(u)>Math.abs(a)&&(a=u)}}if(t.Ibrake!==void 0&&a*s<0&&Math.abs(a)>t.Ibrake&&(a=Math.sign(a)*t.Ibrake,l=!0),Math.abs(a)>t.Imax&&(a=Math.sign(a)*t.Imax,l=!0),r.I=a,!l){r.dEff=e;return}const c=o+a*i.R;r.dEff=n>0?Math.max(-1,Math.min(1,c/n)):Math.sign(c)}function kf(i,t,e,n,s){return zf(i,t,e,n,s,Aa),Aa.I}function NS(i,t,e){return i.mode==="coast"&&t===0?e.I===0||i.dragBrake?0:-Math.abs(e.I):e.dEff*e.I}function Wu(i,t,e,n,s){const r=t*s,o=Of(i.motor),a=kf(i.motor,i.esc,e,n,r),l=o*i.motor.I0*Math.max(-1,Math.min(1,r/DS));return o*a-l}function zo(i,t,e,n,s){const r=n-s;return(r*e>=0?t*i.eta*r:t*r/i.eta)+t*s}function FS(i,t){const e=i.cells*i.vCell;let n=0,s=3*e,r=ko(i,t,e,n);if(r>=0)return n;let o=ko(i,t,e,s);const a=5e-10;for(let l=0;l<200&&s-n>2*a;l++){let c=l%3===2||!(o>r)?.5*(n+s):n-r*(s-n)/(o-r);c=Math.min(s-a,Math.max(n+a,c));const d=ko(i,t,e,c-a);if(d>0){s=c-a,o=d;continue}const u=ko(i,t,e,c+a);if(u<=0){n=c+a,r=u;continue}return c}return .5*(n+s)}function US(i,t,e,n,s){const r=zS(i,t).loads;for(let o=0;o<t.length;o++){const a=t[o],l=i.rotors[a.rotor],c=r[o];let d=0;for(let h=0;h<t.length;h++)t[h].rotor===a.rotor&&d++;c.G=l.gear,c.d=e[o],c.V=n,c.dt=s,c.Jm=l.motorJ/d,c.spin0=l.spin,c.turn0=l.axis.x*i.w.x+l.axis.y*i.w.y+l.axis.z*i.w.z;const u=Of(a.motor);c.scale=l.gear*u*(Math.min(a.esc.Imax,n/a.motor.R)+a.motor.I0)/a.eta}return r}class OS{scale=0;G=0;d=0;V=0;Jm=0;spin0=0;turn0=0;dt=1;s;rows;key1;key2;constructor(t,e,n,s){this.s=t,this.rows=e,this.key1=n,this.key2=s}inertia(t,e){return this.Jm*(this.G*(t-this.spin0)+(e-this.turn0))/this.dt}q(t,e){const n=this.G;return zo(this.s,n,n*t,Wu(this.s,n,this.d,this.V,t),this.inertia(t,e))}atZero(t,e){return this.q(t*IS,e[1])}lawInto(t,e,n){const s=this.s,r=this.G,o=t[0],a=t[1],l=r*o,c=Wu(s,r,this.d,this.V,o);if(e[0]=zo(s,r,l,c,this.inertia(o,a)),e[1]=0,!n)return;const d=1e-6*(1+Math.abs(o)),u=1e-6*(1+Math.abs(a));n[0]=(this.q(o+d,a)-this.q(o-d,a))/(2*d),n[1]=(zo(s,r,l,c,this.inertia(o,a+u))-zo(s,r,l,c,this.inertia(o,a-u)))/(2*u),n[2]=0,n[3]=0}}const Xu=new WeakMap;function zS(i,t){const e=Xu.get(i);if(e&&e.drives===t)return e;const n=t.map((r,o)=>{const a=i.rotors[r.rotor],l=new Float64Array(6+i.rotors.length);l[6+r.rotor]=1;const c=new Float64Array(6+i.rotors.length);return c[3]=a.axis.x,c[4]=a.axis.y,c[5]=a.axis.z,new OS(r,[[{body:i,row:l}],[{body:i,row:c}]],8*i.id,o)}),s={drives:t,loads:n};return Xu.set(i,s),s}function ko(i,t,e,n){let s=0;for(let r=0;r<t.length;r++){const o=t[r];zf(o.motor,o.esc,o.d,n,o.wm,Aa),s=s+NS(o.esc,o.d,Aa)}return n-e+i.R*s}function kS(i,t,e,n){const s=BS;for(;s.length<t.length;)s.push({esc:t[0].esc,motor:t[0].motor,d:0,wm:0});s.length=t.length;for(let r=0;r<t.length;r++){const o=t[r],a=s[r];a.esc=o.esc,a.motor=o.motor,a.d=e[r],a.wm=i.rotors[o.rotor].gear*i.rotors[o.rotor].spin}return FS(n,s)}const BS=[];function HS(i,t,e,n,s){let r=Math.abs(e);if(t.maxDuty!==void 0&&(r=Math.min(r,t.maxDuty)),t.rpmLimit!==void 0&&n>0){const o=t.rpmLimit*2*Math.PI/60/ah(i);r=Math.min(r,Math.max(0,(o+LS*(o-Math.abs(s)))/n))}return Math.sign(e)*r}function lh(i,t){return Bf(i,t,1e-7)}function Bf(i,t,e){const n=t.map(a=>{let l=Dt();for(let c=0;c<a.length;c++)l=nn(l,yn(i[a[c]],i[a[(c+1)%a.length]]));return ms(l)});t.forEach((a,l)=>{const c=Te(n[l],i[a[0]]);for(const d of i)if(Te(n[l],d)>c+e)throw new Error("hull is not convex (or a face is wound clockwise)")});const s=new Map,r=[],o=[];return t.forEach((a,l)=>{for(let c=0;c<a.length;c++){const d=a[c],u=a[(c+1)%a.length],h=d<u?`${d},${u}`:`${u},${d}`,f=s.get(h);if(f===void 0)s.set(h,r.length),r.push([d,u]),o.push([l,-1]);else if(o[f][1]===-1&&o[f][0]!==l)o[f][1]=l;else throw new Error(`hull is not closed at edge ${h}`)}}),o.forEach(([,a],l)=>{if(a===-1)throw new Error(`hull is not closed at edge ${r[l].join(",")}`)}),{verts:i,faces:t,normals:n,edges:r,edgeFaces:o}}function Yr(i,t,e,n){const s=(f,m,x)=>t==="z"?Dt(f,m,x):t==="y"?Dt(f,x,m):Dt(x,f,m);let r=0;for(let f=0;f<i.length;f++){const[m,x]=i[f],[p,g]=i[(f+1)%i.length];r+=m*g-p*x}const a=(t==="y"?r<0:r>0)?i:[...i].reverse(),l=a.length,c=[...a.map(([f,m])=>s(f,m,e)),...a.map(([f,m])=>s(f,m,n))],d=a.map((f,m)=>l+m),u=a.map((f,m)=>l-1-m),h=a.map((f,m)=>[m,(m+1)%l,l+(m+1)%l,l+m]);return lh(c,[d,u,...h])}function GS(i){const t=i,e=t.length,n=1e-9,s=[];for(let c=0;c<e;c++)for(let d=c+1;d<e;d++)for(let u=d+1;u<e;u++){const h=yn(tn(t[d],t[c]),tn(t[u],t[c])),f=xn(h);if(f<1e-12)continue;const m=dn(h,1/f),x=Te(m,t[c]);let p=!1,g=!1;for(const E of t){const _=Te(m,E)-x;if(_>n?p=!0:_<-n&&(g=!0),p&&g)break}if(p&&g)continue;const S=p?{n:dn(m,-1),d:-x}:{n:m,d:x};s.some(E=>Te(E.n,S.n)>1-1e-9&&Math.abs(E.d-S.d)<n)||s.push(S)}if(s.length<4)throw new Error("points are flat: no volume to hull");const r=new Map,o=[],a=[],l=[];for(const c of s){const d=Math.abs(c.n.x)<.9?Dt(1,0,0):Dt(0,1,0),u=ms(yn(c.n,d)),h=yn(c.n,u),f=[...Array(e).keys()].filter(S=>Math.abs(Te(c.n,t[S])-c.d)<=n).map(S=>({i:S,u:Te(t[S],u),v:Te(t[S],h)})).sort((S,E)=>S.u-E.u||S.v-E.v),m=(S,E,_)=>(E.u-S.u)*(_.v-S.v)-(E.v-S.v)*(_.u-S.u),x=[],p=[];for(const S of f){for(;x.length>=2&&m(x[x.length-2],x[x.length-1],S)<=1e-18;)x.pop();x.push(S)}for(const S of[...f].reverse()){for(;p.length>=2&&m(p[p.length-2],p[p.length-1],S)<=1e-18;)p.pop();p.push(S)}const g=x.slice(0,-1).concat(p.slice(0,-1));g.length<3||l.push(g.map(({i:S})=>S))}for(const c of WS(t,l))a.push(c.map(d=>(r.has(d)||(r.set(d,o.length),o.push(t[d])),r.get(d))));return Bf(o,a,VS)}const Bs=5e-6,VS=4*Math.sqrt(3)*Bs;function WS(i,t){const e=t.map(l=>[...l]),n=t.map(l=>[...l]),s=t.map(l=>[[...l]]),r=e.map(()=>!0),o=e.map(()=>0),a=new Map;for(;;){const l=new Map;e.forEach((h,f)=>{r[f]&&h.forEach((m,x)=>l.set(`${m},${h[(x+1)%h.length]}`,f))});let c=null;const d=new Set;if(e.forEach((h,f)=>{r[f]&&h.forEach((m,x)=>{const p=l.get(`${h[(x+1)%h.length]},${m}`);if(p===void 0||p===f)return;const[g,S]=f<p?[f,p]:[p,f];if(d.has(`${g},${S}`))return;d.add(`${g},${S}`);const E=`${g}.${o[g]},${S}.${o[S]}`;let _=a.get(E);const M=_===-1?null:$S(e[f],e[p]);if(_===void 0){const w=[...new Set([...n[f],...n[p]])];_=M&&XS(i,w)?YS(i,M,w):-1,a.set(E,_)}M&&_>=0&&(!c||_<c.dev)&&(c={f,g:p,ring:M,dev:_})})}),!c)return e.flatMap((h,f)=>r[f]?s[f].length>1&&qS(i,h)?s[f]:[h]:[]);const u=c;e[u.f]=u.ring,n[u.f]=[...new Set([...n[u.f],...n[u.g]])],s[u.f]=s[u.f].concat(s[u.g]),r[u.g]=!1,o[u.f]++}}function XS(i,t){const e=t.length;if(e<=3)return!0;const n=t.map(c=>i[c].x),s=t.map(c=>i[c].y),r=t.map(c=>i[c].z),o=[],a=[],l=[];for(const[c,d]of[[1,1],[1,-1],[-1,1],[-1,-1]]){o.length=a.length=l.length=0;for(let h=0;h<e;h++)for(let f=0;f<e;f++)h!==f&&(o.push(n[h]-n[f]-2*Bs),a.push(s[h]-s[f]-2*Bs*c),l.push(r[h]-r[f]-2*Bs*d));const u=o.length;for(let h=0;h<u;h++)for(let f=h+1;f<u;f++){let m=a[h]*l[f]-l[h]*a[f],x=l[h]*o[f]-o[h]*l[f],p=o[h]*a[f]-a[h]*o[f];const g=Math.hypot(m,x,p);if(g!==0){m/=g,x/=g,p/=g;for(const S of[1,-1]){const E=S*2*Bs*(m+c*x+d*p)+1e-12;if(E<0)continue;let _=1/0,M=-1/0,w=!0;for(let v=0;v<e;v++){const y=m*n[v]+x*s[v]+p*r[v];if(y<_&&(_=y),y>M&&(M=y),M-_>E){w=!1;break}}if(w)return!0}}}}return!1}function qS(i,t){let e=0,n=0,s=0;for(let l=0;l<t.length;l++){const c=i[t[l]],d=i[t[(l+1)%t.length]];e+=(c.y-d.y)*(c.z+d.z),n+=(c.z-d.z)*(c.x+d.x),s+=(c.x-d.x)*(c.y+d.y)}const r=Math.hypot(e,n,s);if(r===0)return!0;const o=Dt(e/r,n/r,s/r),a=t.length;for(let l=0;l<a;l++){const c=i[t[(l+a-1)%a]],d=i[t[l]],u=i[t[(l+1)%a]],h=Te(yn(tn(d,c),tn(u,d)),o),f=xn(tn(u,c));if(f>0&&-h/f>2*Math.sqrt(3)*Bs)return!0}return!1}function $S(i,t){const e=new Map,n=new Map;i.forEach((u,h)=>e.set(u,i[(h+1)%i.length])),t.forEach((u,h)=>n.set(u,t[(h+1)%t.length]));const s=u=>n.get(e.get(u))===u,r=u=>e.get(n.get(u))===u,o=i.find(u=>!s(u)&&s([...e].find(([,h])=>h===u)[0]));if(o===void 0)return null;const a=[];let l=o,c=!0;for(let u=0;u<=i.length+t.length&&(a.push(l),c&&s(l)?c=!1:!c&&r(l)&&(c=!0),l=(c?e:n).get(l),l!==o);u++);if(l!==o)return null;const d=i.filter(u=>!s(u)).length+t.filter(u=>!r(u)).length;return a.length===d&&new Set(a).size===a.length?a:null}function YS(i,t,e){let n=0,s=0,r=0,o=0,a=0,l=0;for(let h=0;h<t.length;h++){const f=i[t[h]],m=i[t[(h+1)%t.length]];n+=(f.y-m.y)*(f.z+m.z),s+=(f.z-m.z)*(f.x+m.x),r+=(f.x-m.x)*(f.y+m.y)}for(const h of e)o+=i[h].x,a+=i[h].y,l+=i[h].z;const c=Math.hypot(n,s,r),d=e.length;if(c===0)return 1/0;let u=0;for(const h of e)u=Math.max(u,Math.abs((n*(i[h].x-o/d)+s*(i[h].y-a/d)+r*(i[h].z-l/d))/c));return u}function KS(i,t,e,n=Dt()){const s=Yr([[-i,-t],[i,-t],[i,t],[-i,t]],"z",-e,e);return lh(s.verts.map(r=>nn(r,n)),s.faces)}function Hf(i){return{hull:i,verts:i.verts.map(()=>Dt()),normals:i.normals.map(()=>Dt()),center:Dt(),lo:Dt(),hi:Dt()}}function ZS(i,t,e,n=Hf(i)){const s=i.verts,r=i.normals,o=s.length,a=n.verts,l=n.normals;let c=0,d=0,u=0,h=1/0,f=1/0,m=1/0,x=-1/0,p=-1/0,g=-1/0;for(let E=0;E<o;E++){const _=a[E];qu(_,t,s[E],e),c=c+_.x,d=d+_.y,u=u+_.z,h=Math.min(h,_.x),f=Math.min(f,_.y),m=Math.min(m,_.z),x=Math.max(x,_.x),p=Math.max(p,_.y),g=Math.max(g,_.z)}const S=1/o;Fe(n.center,c*S,d*S,u*S),Fe(n.lo,h,f,m),Fe(n.hi,x,p,g);for(let E=0;E<r.length;E++)qu(l[E],t,r[E],null);return n}function qu(i,t,e,n){const s=t.x,r=t.y,o=t.z,a=t.w,l=(r*e.z-o*e.y)*2,c=(o*e.x-s*e.z)*2,d=(s*e.y-r*e.x)*2,u=e.x+l*a+(r*d-o*c),h=e.y+c*a+(o*l-s*d),f=e.z+d*a+(s*c-r*l);n?Fe(i,n.x+u,n.y+h,n.z+f):Fe(i,u,h,f)}const Gf="floor";function $u(i,t,e){const{BS:n,TQ:s,rotorAt:r}=i.m,{force:o,torque:a,rotors:l}=e,c=20*t,d=r[t];n[c+13]=o.x,n[c+14]=o.y,n[c+15]=o.z,n[c+16]=a.x,n[c+17]=a.y,n[c+18]=a.z;for(let u=0;u<l.length;u++)s[d+u]=l[u].Q}function Vf(i,t,e){const{BS:n,TQ:s,rotorAt:r}=i.m,{force:o,torque:a,rotors:l}=e,c=20*t,d=r[t];o.x=n[c+13],o.y=n[c+14],o.z=n[c+15],a.x=n[c+16],a.y=n[c+17],a.z=n[c+18];for(let u=0;u<l.length;u++)l[u].Q=s[d+u]}function JS(i,t,e){const{BS:n,SPIN:s,ANGLE:r,rotorAt:o}=i.m,a=e.own,{rotors:l}=e,c=20*t,d=o[t];e.x=Fe(a.x,n[c],n[c+1],n[c+2]),e.v=Fe(a.v,n[c+3],n[c+4],n[c+5]),e.q=jr(a.q,n[c+6],n[c+7],n[c+8],n[c+9]),e.w=Fe(a.w,n[c+10],n[c+11],n[c+12]),e.force=a.force,e.torque=a.torque;for(let u=0;u<l.length;u++)l[u].spin=s[d+u],l[u].angle=r[d+u];Vf(i,t,e)}function QS(i,t,e){const{BS:n,AMPS:s,wheelN:r,skidN:o,hullN:a,driveAt:l,wheelAt:c,skidAt:d,hullAt:u,floorHullEnd:h}=i.m;e.V=n[20*t+19],Bo(e.I,s,l[t],l[t+1]),Bo(e.wheelN,r,c[t],c[t+1]),Bo(e.skidN,o,d[t],d[t+1]),Bo(e.hullN,a,u[t],h[t])}function Bo(i,t,e,n){for(let s=e;s<n;s++)i[s-e]=t[s];i.length>n-e&&(i.length=n-e)}const jS=100,Mr=16,Zi={dPhi:.02,cut:!0,H:35e6,rate:2.4,minSpin:jS},Ho=Object.freeze({key:"floor",o:Dt(),m:Dt(0,0,1),material:Gf,H:0,keep:[]}),Yu=()=>({c:Dt(),u:Dt(),w:Dt(),r:0});function tM(){const i=[Yu(),Yu()];return{last:null,pass:null,own:i,ownPass:{g:i[0],d:0,turn:0}}}const ei=Dt(1,0,0),Lr=Dt(0,1,0),Wf=1e-5,eM=1e-9,nM=1e-9,iM=1,Go=Dt(0,0,1);class sM{spec;body;hulls;spheres;sweeps;teeth=new Map;reach=new Map;toothHulls=new Map;vertFaces=new Map;aheadSlack=new Map;grooves=new Map;grooveKeys=new Map;friction=new MS;teethRotors=[];teethLists=[];toothHullK=[];toothHullOwn=[];toothHull;hullBox;toothBound=[];floorLaws=[];floorLawTable=null;grooveSlots=[];floorSlots={W:Ho,g:[]};treadShare=0;wheelPts=[];wheelE1=[];wheelE2=[];wheelAxis=Dt();cands=[];rows=[];nRows=0;loads=[];woodPlanes=[];woodHits=[];woodPool=[];nWood=0;vecs=new Pf;toothContacts=[];nTooth=0;act=[];woodLoad=[];faces=oM();swept;commands;last={V:0,I:[],wheelN:[],skidN:[],hullN:[]};constructor(t){this.spec=t,this.body=new hS(t.body),this.commands=t.drives.map(()=>0);for(const n of t.wheels){const s=this.body.rotors[n.rotor];if(n.axis&&xn(yn(n.axis,s.axis))>1e-9)throw new Error("a wheel's axle must be parallel to its rotor's axis")}this.hulls=[...t.hulls??[]],t.wheels.forEach((n,s)=>{n.material!==void 0&&this.hulls.push({hull:pM(n.center,this.body.rotors[n.rotor].axis,n.radius,n.width),rotor:n.rotor,axle:n.center,round:!0,wheel:s,material:n.material})}),this.spheres=this.hulls.map(n=>fM(n,n.rotor!==void 0&&n.rotor>=0?n.axle??this.body.rotors[n.rotor].center:null)),this.sweeps=this.hulls.map(n=>{if(!n.weapon||n.rotor===void 0||n.rotor<0||n.round)return null;const s=this.body.rotors[n.rotor],r=n.axle??s.center,o=s.axis,a=Math.abs(o.x)<.9?Dt(1,0,0):Dt(0,1,0),l=ms(tn(a,dn(o,Te(a,o)))),c=yn(o,l),d=[];for(const u of n.hull.verts){const h=tn(u,r),f=Te(h,o),m=xn(tn(h,dn(o,f))),x=nn(r,dn(o,f));for(let p=0;p<Mr;p++){const g=2*Math.PI*(p+.5)/Mr;d.push(nn(x,nn(dn(l,m*Math.cos(g)),dn(c,m*Math.sin(g)))))}}return d}),this.hulls.forEach((n,s)=>{if(!n.weapon||n.rotor===void 0||n.rotor<0||n.round)return;const r=this.body.rotors[n.rotor],o=n.axle??r.center,a=r.axis,l=this.teeth.get(n.rotor)??[],c=[];n.hull.verts.forEach((d,u)=>{const h=nn(o,dn(a,Te(tn(d,o),a))),f=tn(d,h);c.push({k:s,vi:u,mid:h,e:f,f:yn(a,f),axle:n.axle}),this.reach.set(n.rotor,Math.max(this.reach.get(n.rotor)??0,xn(tn(d,r.center))))}),this.vertFaces.set(s,n.hull.verts.map((d,u)=>n.hull.faces.flatMap((h,f)=>h.includes(u)?[f]:[]))),this.aheadSlack.set(s,cM(n.hull,this.vertFaces.get(s))),l.push(...c),this.teeth.set(n.rotor,l),this.toothHulls.set(s,c)});for(const[n,s]of this.teeth)this.teethRotors.push(n),this.teethLists.push(s);for(const[n,s]of this.toothHulls)this.toothHullK.push(n),this.toothHullOwn.push(s);for(let n=0;n<this.teethRotors.length;n++){const s=this.body.rotors[this.teethRotors[n]],r=this.teethLists[n];if(r.some(d=>d.axle!==void 0))continue;let o=0,a=0;for(const d of r)o=Math.max(o,Math.abs(Te(s.axis,tn(d.mid,s.center)))),a=Math.max(a,xn(d.e));const l=s.center,c=s.axis;this.toothBound[this.teethRotors[n]]=Float64Array.of(l.x,l.y,l.z,c.x,c.y,c.z,o,a)}const e=t.hulls??[];this.toothHull=e.map(n=>!!n.weapon&&n.rotor!==void 0&&n.rotor>=0&&this.teeth.has(n.rotor)),this.hullBox=new Float64Array(6*e.length),e.forEach((n,s)=>{let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,d=-1/0;for(const u of n.hull.verts)r=Math.min(r,u.x),o=Math.min(o,u.y),a=Math.min(a,u.z),l=Math.max(l,u.x),c=Math.max(c,u.y),d=Math.max(d,u.z);this.hullBox.set([(r+l)/2,(o+c)/2,(a+d)/2,(l-r)/2,(c-o)/2,(d-a)/2],6*s)}),this.swept=this.hulls.map((n,s)=>{if(!this.sweeps[s])return null;const o=this.body.rotors[n.rotor].axis,a=Math.abs(o.x)>1-1e-9?"x":Math.abs(o.y)>1-1e-9?"y":Math.abs(o.z)>1-1e-9?"z":null;if(!a)return null;const l=n.axle??this.body.rotors[n.rotor].center,c=g=>a==="x"?g.x:a==="y"?g.y:g.z,d=g=>a==="x"?[g.y,g.z]:a==="y"?[g.x,g.z]:[g.x,g.y];let u=0,h=1/0,f=-1/0;for(const g of n.hull.verts){const[S,E]=d(tn(g,l));u=Math.max(u,Math.hypot(S,E)),h=Math.min(h,c(g)),f=Math.max(f,c(g))}const[m,x]=d(l),p=Array.from({length:Mr},(g,S)=>{const E=2*Math.PI*S/Mr,_=u/Math.cos(Math.PI/Mr);return[m+_*Math.cos(E),x+_*Math.sin(E)]});return Yr(p,a,h,f)})}sphereCenter(t){return this.body.toWorld(this.spheres[t].c)}treadPoints(t){const e=[],n=this.treadInto(t,this.body.rotorAxisWorld(t.rotor),e),s=[];for(let r=0;r<n;r++)s.push({p:e[r],share:this.treadShare});return s}treadInto(t,e,n){const s=this.body,r=s.q,o=r.w,a=r.x,l=r.y,c=r.z,d=s.x,u=t.center,h=(l*u.z-c*u.y)*2,f=(c*u.x-a*u.z)*2,m=(a*u.y-l*u.x)*2,x=d.x+(u.x+h*o+(l*m-c*f)),p=d.y+(u.y+f*o+(c*h-a*m)),g=d.z+(u.z+m*o+(a*f-l*h)),S=e.x,E=e.y,_=e.z,M=0*S+0*E+1*_,w=0-S*M,v=0-E*M,y=1-_*M,R=Math.sqrt(w*w+v*v+y*y);let A,D,L;if(R>1e-9){const at=1/R;A=w*at*-1,D=v*at*-1,L=y*at*-1}else{const at=ms(yn(e,Dt(1,0,0)));A=at.x,D=at.y,L=at.z}const I=t.radius,C=t.width/2,z=-(g+_*-C+L*I),U=-(g+_*C+L*I);if(z<=0&&U<=0)return 0;let k=-C,Z=C;z<=0&&(k=-C+2*C*-z/(U-z)),U<=0&&(Z=C-2*C*-U/(z-U));const B=t.treadPoints??2,W=(k+Z)/2,et=(Z-k)/2;this.treadShare=(Z-k)/t.width/B;for(let at=0;at<B;at++){const At=B===2?at===0?-1/Math.sqrt(3):1/Math.sqrt(3):2*(at+.5)/B-1,$=W+At*et,ht=n[at]??=Dt();ht.x=x+S*$+A*I,ht.y=p+E*$+D*I,ht.z=g+_*$+L*I}return B}faceLoads(t,e,n,s,r,o,a,l,c,d){const u=this.faces,h=this.vecs,f=this.body,m=f.rotors[t],x=oh(u.spinQ,f.q,Tc(u.spinQ,m.axis,e)),p=l.friction.muInf,g=Zi.rate*(d.H||Zi.H),S=u.cuts,E=u.cut0,_=d.keep,M=1+_.length,w=d.m;E.n=w,E.c=Te(w,d.o)-r,S[0]=E;for(let B=0;B<_.length;B++)S[1+B]=_[B];const v=u.items;u.nItems=0;const y=u.pieces;u.nPieces=0;for(let B=0;B<this.toothHullK.length;B++){const W=this.toothHullK[B];if(this.hulls[W].rotor!==t)continue;const et=this.toothHullOwn[B],at=u.byHull[B]??={k:W,W:et.map(()=>Dt()),planes:new Float64Array(4*this.hulls[W].hull.faces.length),planesMade:!1,slack:this.aheadSlack.get(W)};for(let At=0;At<et.length;At++){const $=et[At],ht=at.W[At];Fe(ht,$.mid.x+($.e.x*n+$.f.x*s),$.mid.y+($.e.y*n+$.f.y*s),$.mid.z+($.e.z*n+$.f.z*s)),f.toWorld(ht,ht)}at.planesMade=!1,y[u.nPieces++]=at}const R=u.axles;for(let B=0;B<R.length;B++){const W=R[B];W&&(W.made=W.radiiMade=!1)}const A=h.rotate(f.q,m.axis),D=Math.sign(m.spin),L=Math.min(1,Math.PI/(this.spec.weapon?.teeth??1));u.nTurns=0;for(let B=0;B<u.nPieces;B++){const W=y[B].k,et=y[B].W,at=this.hulls[W];let At=1/0;for(let lt=0;lt<et.length;lt++)At=Math.min(At,Te(w,et[lt]));if(At>=E.c)continue;const $=u.above;for(let lt=0;lt<et.length;lt++)$[lt]=Te(E.n,et[lt])-E.c>0;const ht=at.hull.faces;for(let lt=0;lt<ht.length;lt++){const G=ht[lt];let Y=!1;for(let ct=0;ct<G.length;ct++)if(!$[G[ct]]){Y=!0;break}if(!Y)continue;let K=u.polyA,pt=u.polyB,j=G.length;for(let ct=0;ct<j;ct++)K[ct]=et[G[ct]];for(let ct=0;ct<M&&!(j<3);ct++){j=mM(h,K,j,S[ct].n,S[ct].c,pt);const ae=K;K=pt,pt=ae}if(j<3)continue;const _t=gM(K,j);if(_t<1e-10)continue;const Rt=vM(h,K,j,_t),xt=h.rotate(x,at.hull.normals[lt]);let Bt=f.pointVelocityInto(Rt,t,at.axle);const kt=Bt[0],$t=Bt[1],It=Bt[2];Bt=f.pointVelocityInto(Rt);const xe=Bt[0],re=Bt[1],we=Bt[2];let me=xt.x*kt+xt.y*$t+xt.z*It;if(me<=0)continue;if(xt.x*(kt-xe)+xt.y*($t-re)+xt.z*(It-we)>0){const ct=R[W]??={at:Dt(),made:!1,radii:[],radiiMade:!1};if(ct.made||(f.toWorld(at.axle??m.center,ct.at),ct.made=!0),this.ahead(Rt,ct,A,D,L)&&(me=xt.x*xe+xt.y*re+xt.z*we,me<=0))continue}const Re=Math.min(g*_t,me/(f.selfMobility(xt,Rt,t,at.axle)*a.dt));this.faceItem(t,W,h.scale(xt,-1),Re,Rt,at.axle);const F=kt-xt.x*me,qt=$t-xt.y*me,Yt=It-xt.z*me,ee=Math.sqrt(F*F+qt*qt+Yt*Yt);if(p>0&&Re>0&&ee>1e-9){const ct=-1/ee,ae=h.v(F*ct,qt*ct,Yt*ct);this.faceItem(t,W,ae,Math.min(p*Re,ee/(f.selfMobility(ae,Rt,t,at.axle)*a.dt)),Rt,at.axle)}}}const I=u.nItems;if(!I)return;let C=0,z=0;const U=f.mass;for(let B=0;B<I;B++){C+=v[B].mag*v[B].vd;for(let W=0;W<I;W++)z+=v[B].mag*v[W].mag*aM(v[B].row,v[W].row,v[W].minv,U)}const k=z>0?Math.min(1,Math.max(0,-2*C/(z*a.dt))):1,Z=d.m;for(let B=0;B<I;B++){const W=v[B],et=k*W.mag/o,at=W.dir,At=at.x*et,$=at.y*et,ht=at.z*et;f.forceAtXYZ(At,$,ht,W.at,t,W.axle),c[W.k]+=Math.max(0,At*Z.x+$*Z.y+ht*Z.z)}}ahead(t,e,n,s,r){const o=this.faces,a=o.pieces,l=o.near,c=e.at,d=e.radii,u=t.x-c.x,h=t.y-c.y,f=t.z-c.z,m=Math.sqrt(u*u+h*h+f*f);if(!e.radiiMade){for(let g=0;g<o.nPieces;g++){const S=a[g].W;let E=0;for(let _=0;_<S.length;_++){const M=S[_].x-c.x,w=S[_].y-c.y,v=S[_].z-c.z;E=Math.max(E,Math.sqrt(M*M+w*w+v*v))}d[g]=E}e.radiiMade=!0}let x=0;for(let g=0;g<o.nPieces;g++)d[g]+a[g].slack>=m&&(l[x++]=a[g]);if(!x)return!1;let p=0;for(let g=.02;g<=r;g+=.02,p++){p===o.nTurns&&(Tc(o.turns[p]??=ci(),n,s*g),o.nTurns++);const S=o.turns[p],E=S.w,_=S.x,M=S.y,w=S.z,v=(M*f-w*h)*2,y=(w*u-_*f)*2,R=(_*h-M*u)*2,A=c.x+(u+v*E+(M*R-w*y)),D=c.y+(h+y*E+(w*v-_*R)),L=c.z+(f+R*E+(_*y-M*v));for(let I=0;I<x;I++){const C=this.planesOf(l[I],o.spinQ);let z=!0;for(let U=0;U<C.length;U+=4)if(!(C[U]*A+C[U+1]*D+C[U+2]*L<=C[U+3])){z=!1;break}if(z)return!0}}return!1}faceItem(t,e,n,s,r,o){if(!(s>0))return;const a=this.body,l=this.faces,c=6+a.rotors.length,d=l.items[l.nItems]??={k:e,dir:n,mag:s,at:r,axle:o,row:new Float64Array(c),minv:new Float64Array(c),vd:0};l.nItems++,a.jacobianInto(d.row,n,r,t,o),a.massInvInto(d.row,d.minv,0);const u=a.pointVelocityInto(r,t,o);d.k=e,d.dir=n,d.mag=s,d.at=r,d.axle=o,d.vd=n.x*u[0]+n.y*u[1]+n.z*u[2]}planesOf(t,e){const n=t.planes;if(t.planesMade)return n;const s=this.hulls[t.k].hull,r=t.W,o=this.faces.n;for(let a=0;a<s.faces.length;a++)rh(o,e,s.normals[a]),n[4*a]=o.x,n[4*a+1]=o.y,n[4*a+2]=o.z,n[4*a+3]=Te(o,r[s.faces[a][0]])+Wf;return t.planesMade=!0,n}grooveOf(t,e,n){const s=this.slotRow(t,e);let r=s.g[n];return r===void 0&&(r=this.grooves.get(this.grooveKey(t,n))??null,s.g[n]=r),r??void 0}slotRow(t,e){if(e<0)return this.floorSlots.W!==t&&(this.floorSlots={W:t,g:[]}),this.floorSlots;let n=this.grooveSlots[e];return(!n||n.W!==t)&&(n={W:t,g:[]},this.grooveSlots[e]=n),n}grooveKey(t,e){let n=this.grooveKeys.get(t);return n||(n=[],this.grooveKeys.set(t,n)),n[e]??=`${e}|${t.key}`}cornerAt(t,e,n){const s=this.vecs.v(t.mid.x+(t.e.x*e+t.f.x*n),t.mid.y+(t.e.y*e+t.f.y*n),t.mid.z+(t.e.z*e+t.f.z*n));return this.body.toWorld(s,s)}toothContact(t,e,n,s,r,o,a,l){const c=this.toothContacts[this.nTooth]??={p:t,rotor:e,axle:n,N:s,law:r,e1:o,e2:a,key:l};this.nTooth++,c.p=t,c.rotor=e,c.axle=n,c.N=s,c.law=r,c.e1=o,c.e2=a,c.key=l}toothFloor(t,e,n,s,r,o,a,l=Ho,c=-1){const d=this.vecs,u=this.act;let h=0;const f=this.body,m=f.rotors[t],x=l.m,p=l===Ho,g=this.grooveOf(l,c,t);if(!p&&!g?.pass){const lt=l.o,G=o;if(x.x*(G.x-lt.x)+x.y*(G.y-lt.y)+x.z*(G.z-lt.z)>a)return;const Y=l.keep;for(let K=0;K<Y.length;K++){const pt=Y[K].n;if(pt.x*G.x+pt.y*G.y+pt.z*G.z-Y[K].c>a*Math.sqrt(pt.x*pt.x+pt.y*pt.y+pt.z*pt.z))return}}const S=f.q,E=S.w,_=-S.x,M=-S.y,w=-S.z,v=(M*x.z-w*x.y)*2,y=(w*x.x-_*x.z)*2,R=(_*x.y-M*x.x)*2,A=x.x+v*E+(M*R-w*y),D=x.y+y*E+(w*v-_*R),L=x.z+R*E+(_*y-M*v),I=f.x,C=l.o,z=x.x*(I.x-C.x)+x.y*(I.y-C.y)+x.z*(I.z-C.z),U=this.toothBound[t];let k=!1;if(U){const lt=A*U[3]+D*U[4]+L*U[5],G=Math.sqrt(Math.max(0,A*A+D*D+L*L-lt*lt));k=z+(A*U[0]+D*U[1]+L*U[2])-(Math.abs(lt)*U[6]+U[7]*G)>nM}if(!k)for(let lt=0;lt<e.length;lt++){const G=e[lt],Y=G.mid,K=G.e,pt=G.f,j=z+(A*Y.x+D*Y.y+L*Y.z),_t=A*K.x+D*K.y+L*K.z,Rt=A*pt.x+D*pt.y+L*pt.z;if(!(j>1.000001*(Math.abs(_t)+Math.abs(Rt)))&&j-Math.hypot(_t,Rt)<0){const xt=u[h]??={t:G,z0:0,A:0,B:0};h++,xt.t=G,xt.z0=j,xt.A=_t,xt.B=Rt}}if(!h&&!g)return;let Z=g;Z||(Z=tM(),this.grooves.set(this.grooveKey(l,t),Z),this.grooveSlots=[],this.floorSlots={W:Ho,g:[]});const B=m.spin*n.dt,W=p?r:yr(this.woodLoad,r.length),et=p?ei:d.normalize(d.cross(x,Math.abs(x.z)<.9?Go:ei)),at=p?Lr:d.cross(x,et),At=Math.max(1,Math.ceil(Math.abs(B)/Zi.dPhi)),$=this.spec.weapon?.thickness??0;let ht=!1;for(let lt=0;lt<At&&h;lt++){const G=m.angle+B*(lt+.5)/At,Y=Math.cos(G),K=Math.sin(G);let pt=0,j=null;for(let F=0;F<h;F++){const qt=u[F],Yt=qt.z0+qt.A*Y+qt.B*K;Yt<pt&&(p||lM(l.keep,this.cornerAt(qt.t,Y,K)))&&(pt=Yt,j=qt)}if(!j)continue;ht=!0;const _t=j.t,Rt=-pt,xt=s.get(this.hulls[_t.k].material,l.material),Bt=this.cornerAt(_t,Y,K);let kt=Rt,$t=0;const It=Z.last;if(It&&Zi.cut){const F=d.sub(Bt,It.c),qt=Math.atan2(Te(F,It.w),Te(F,It.u)),Yt=d.add(It.c,d.add(d.scale(It.u,It.r*Math.cos(qt)),d.scale(It.w,It.r*Math.sin(qt))));$t=Math.max(0,1-xn(d.sub(Bt,Yt))/$),kt=Rt-$t*Math.min(Rt,Math.max(0,-Te(x,d.sub(Yt,l.o))))}const xe=1/(f.selfMobility(x,Bt)*n.dt),re=xr(xt.normal,kt,0),we=f.pointVelocityInto(Bt),me=xr(xt.normal,kt,-(x.x*we[0]+x.y*we[1]+x.z*we[2]),xe)-re;if(me!==0){const F=me/At;f.forceAtXYZ(x.x*F,x.y*F,x.z*F,Bt)}if(!Z.pass||Rt>Z.pass.d){const F=xn(_t.e),qt=Z.ownPass;Z.pass||(qt.g=Z.last===Z.own[0]?Z.own[1]:Z.own[0],qt.turn=0);const Yt=qt.g,ee=d.rotate(f.q,_t.e),ct=d.rotate(f.q,_t.f),ae=1/F;f.toWorld(_t.mid,Yt.c),Fe(Yt.u,ee.x*ae,ee.y*ae,ee.z*ae),Fe(Yt.w,ct.x*ae,ct.y*ae,ct.z*ae),Yt.r=F,qt.d=Rt,Z.pass=qt}if(kt>0&&this.faceLoads(t,G,Y,K,Rt-kt,At,n,xt,W,l),re>0){const F=re/At;f.forceAtXYZ(x.x*F,x.y*F,x.z*F,Bt)}const Re=(re+me)/At;if(W[_t.k]+=Re,Re>0&&this.toothContact(Bt,t,_t.axle,Re,xt.friction,et,at,rM(p?0:1+c,t,lt,_t.k)),!p){let F=0;for(let qt=0;qt<W.length;qt++)F=F+W[qt];if(F>0){const qt=this.woodPool[this.nWood]??={key:"",p:ei,n:ei,N:0};qt.key=l.key,qt.p=Bt,qt.n=d.scale(x,-1),qt.N=F,this.woodHits[this.nWood++]=qt}W.fill(0)}}if(Z.pass){Z.pass.turn+=Math.abs(B);const lt=this.spec.weapon?.teeth??1;(!ht||Z.pass.turn>=2*Math.PI/lt)&&(Z.last=Z.pass.g,Z.pass=null)}}prepare(t,e,n){const s=this.body,r=this.last;this.vecs.reset(),this.nTooth=0,this.nWood=0,this.friction.reset(),this.nRows=0;const o=this.cands;let a=0;const l=this.spec.wheels,c=yr(r.wheelN,l.length);for(let _=0;_<l.length;_++){const M=l[_],w=this.wheelFrame(_,M),v=this.wheelE1[_],y=this.wheelE2[_],R=this.wheelPts[_],A=this.treadInto(M,w,R),D=this.treadShare;for(let L=0;L<A;L++){const I=R[L];I.z>=0||(_l(o[a]??=vl(),I,M.normal,M.normal.k*D,M.rotor,M.center,!1,0,_,L,M.friction,v,y),a++)}}const d=this.spec.rotorDrag;if(d)for(let _=0;_<d.length;_++){const M=d[_],w=s.rotors[M.rotor],v=w.spin,y=Te(w.axis,s.w)+w.spin;s.driveRotor(M.rotor,-(M.c0*Math.max(-1,Math.min(1,v/iM))+M.c1*v)),s.applyRotorExternalTorque(M.rotor,-M.ka*y*Math.abs(y))}const u=this.spec.skids,h=yr(r.skidN,u.length);for(let _=0;_<u.length;_++){const M=u[_],w=s.toWorld(M.point,this.vecs.v());w.z>=0||(_l(o[a]??=vl(),w,M.normal,M.normal.k,-1,void 0,!1,1,_,0,M.friction,ei,Lr),a++)}const f=this.spec.hulls??Ku,m=yr(r.hullN,f.length);if(this.teeth.size&&!e)throw new Error("a robot with hulls needs a material table");for(let _=0;_<this.teethRotors.length;_++){const M=this.teethRotors[_],w=this.teethLists[_];if(Math.abs(s.rotors[M].spin)<=Zi.minSpin)continue;const v=s.toWorld(s.rotors[M].center,this.vecs.v()),y=this.reach.get(M);this.toothFloor(M,w,t,e,m,v,y);const R=this.woodPlanes;for(let A=0;A<R.length;A++)this.toothFloor(M,w,t,e,m,v,y,R[A],A)}qs(this.woodHits,this.nWood);for(let _=0;_<this.nTooth;_++){const M=this.toothContacts[_];this.floorRow(M.p,M.rotor,M.axle,M.N,M.law,M.e1,M.e2,M.key,t)}if(f.length){if(!e)throw new Error("a robot with hulls needs a material table");const _=s.q,M=_.w,w=_.x,v=_.y,y=_.z,R=xl(_,ei),A=xl(_,Lr),D=xl(_,Go),L=Math.abs(R),I=Math.abs(A),C=Math.abs(D),z=this.hullBox;this.floorLawTable!==e&&(this.floorLaws=[],this.floorLawTable=e);const U=this.floorLaws;for(let k=0;k<f.length;k++){const Z=f[k],B=this.spheres[k].c;if(s.x.z+(R*B.x+A*B.y+D*B.z)>this.spheres[k].r)continue;const W=U[k]??(U[k]=e.get(Z.material,Gf));if(this.toothHull[k]&&Math.abs(s.rotors[Z.rotor].spin)>Zi.minSpin)continue;if(Z.rotor===void 0||Z.rotor<0||Z.round){const at=6*k;if(s.x.z+(R*z[at]+A*z[at+1]+D*z[at+2]-(L*z[at+3]+I*z[at+4]+C*z[at+5]))>eM)continue;let At=!1;const $=Z.hull.verts;for(let ht=0;ht<$.length;ht++){const lt=$[ht],G=(v*lt.z-y*lt.y)*2,Y=(y*lt.x-w*lt.z)*2,K=(w*lt.y-v*lt.x)*2;if(s.x.z+(lt.z+K*M+(w*Y-v*G))<0){At=!0;break}}if(!At)continue}const et=(n?n(k):dM(s,Z,k)).verts;for(let at=0;at<et.length;at++){const At=et[at];At.z>=0||(_l(o[a]??=vl(),At,W.normal,W.normal.k,Z.rotor??-1,Z.axle,!0,2,k,at,W.friction,ei,Lr),a++)}}}for(let _=0;_<a;_++){const M=o[_];if(M.corner&&M.rotor>=0){const y=1/(s.selfMobility(Go,M.p)*t.dt*a),R=xr(M.law,-M.p.z,0,1/0,M.k),A=xr(M.law,-M.p.z,-s.pointVelocityInto(M.p)[2],y,M.k)-R;R>0&&s.forceAtXYZ(0,0,R,M.p,M.rotor,M.axle),A!==0&&s.forceAtXYZ(0,0,A,M.p),R+A>0&&this.floorContact(M,R+A,c,h,m,t);continue}const w=1/(s.selfMobility(Go,M.p,M.rotor,M.axle)*t.dt*a),v=xr(M.law,-M.p.z,-s.pointVelocityInto(M.p,M.rotor,M.axle)[2],w,M.k);v<=0||(s.forceAtXYZ(0,0,v,M.p,M.rotor,M.axle),this.floorContact(M,v,c,h,m,t))}for(let _=0;_<l.length;_++){const M=l[_],w=c[_];if(w>0&&M.crr>0){const v=s.rotors[M.rotor],y=Te(v.axis,s.w)+v.spin,R=Math.max(-1,Math.min(1,y*M.radius/t.vEps));s.applyRotorExternalTorque(M.rotor,-M.crr*w*M.radius*R)}}const x=kS(s,this.spec.drives,this.commands,this.spec.battery);r.V=x;const p=US(s,this.spec.drives,this.commands,x,t.dt),g=this.rows,S=this.loads;let E=0;for(let _=0;_<p.length;_++)S[E++]=p[_];for(let _=0;_<this.nRows;_++)S[E++]=g[_];return qs(S,E),S}prepareIn(t,e,n,s){const r=this.body;this.vecs.reset(),this.nTooth=0,this.nWood=0,$u(t,e,r),t.run.openDrives(e),t.run.drag(e);const o=yr(this.teethN,(this.spec.hulls??Ku).length);let a=!1;for(let l=0;l<this.teethRotors.length;l++){const c=this.teethRotors[l],d=this.teethLists[l];if(Math.abs(r.rotors[c].spin)<=Zi.minSpin)continue;a||(a=!0,Vf(t,e,r));const u=r.toWorld(r.rotors[c].center,this.vecs.v()),h=this.reach.get(c);this.toothFloor(c,d,n,s,o,u,h);const f=this.woodPlanes;for(let m=0;m<f.length;m++)this.toothFloor(c,d,n,s,o,u,h,f[m],m)}a&&$u(t,e,r),qs(this.woodHits,this.nWood);for(let l=0;l<this.nTooth;l++){const c=this.toothContacts[l],d=c.law,u=c.axle??r.rotors[c.rotor].center,h=t.m.IN;h[0]=c.p.x,h[1]=c.p.y,h[2]=c.p.z,h[3]=c.e1.x,h[4]=c.e1.y,h[5]=c.e1.z,h[6]=c.e2.x,h[7]=c.e2.y,h[8]=c.e2.z,h[9]=u.x,h[10]=u.y,h[11]=u.z,t.friction(e,t.m.rotorAt[e]+c.rotor,-1,-1,t.lawOf(d),c.N,c.N*Math.max(d.mu0,d.muInf)*(d.ky??1),c.key===void 0?-1:8*r.id+1,c.key??0)}t.run.floor(e),t.run.drives(e)}teethN=[];finishIn(t,e){t.run.amps(e),t.run.move(e),JS(t,e,this.body),QS(t,e,this.last);const n=this.last.hullN;for(let s=0;s<n.length;s++)n[s]+=this.teethN[s]}wheelFrame(t,e){const n=this.body.q,s=n.w,r=n.x,o=n.y,a=n.z,l=this.body.rotors[e.rotor].axis,c=this.wheelAxis,d=(o*l.z-a*l.y)*2,u=(a*l.x-r*l.z)*2,h=(r*l.y-o*l.x)*2;c.x=l.x+d*s+(o*h-a*u),c.y=l.y+u*s+(a*d-r*h),c.z=l.z+h*s+(r*u-o*d);const f=c.y*1-c.z*0,m=c.z*0-c.x*1,x=c.x*0-c.y*0,p=this.wheelE1[t]??=Dt(),g=this.wheelE2[t]??=Dt();if(this.wheelPts[t]??=[],Math.sqrt(f*f+m*m+x*x)>1e-9){const S=1/Math.sqrt(f*f+m*m+x*x);p.x=f*S,p.y=m*S,p.z=x*S}else p.x=1,p.y=0,p.z=0;return g.x=0*p.z-1*p.y,g.y=1*p.x-0*p.z,g.z=0*p.y-0*p.x,c}floorContact(t,e,n,s,r,o){const a=Xf(t.kind+1,t.i,t.j);t.kind===0?(this.floorRow(t.p,t.rotor,t.axle,e,t.fric,t.e1,t.e2,a,o),n[t.i]+=e):t.kind===1?(s[t.i]=e,this.floorRow(t.p,-1,void 0,e,t.fric,t.e1,t.e2,a,o)):(r[t.i]+=e,this.floorRow(t.p,t.rotor,t.axle,e,t.fric,t.e1,t.e2,a,o))}floorRow(t,e,n,s,r,o,a,l,c){const d=this.body;this.rows[this.nRows++]=this.friction.take().set(d,e,n,null,-1,void 0,o,a,t,r,s,c.vEps,s*Math.max(r.mu0,r.muInf)*(r.ky??1)).keyed(l===void 0?-1:8*d.id+1,l??0)}finish(t,e){const n=this.body,s=this.last.V,r=this.last.I,o=this.spec.drives;for(let a=0;a<o.length;a++){const l=o[a],c=n.rotors[l.rotor];r[a]=kf(l.motor,l.esc,this.commands[a],s,c.gear*c.spin)}n.step(t.dt,e)}warm=new es;step(t,e,n){const s=this.prepare(t,n);xS(yS(s,t.dt,e,this.warm)),this.finish(t,e)}}function Xf(i,t,e){if(t>=0&&t<2**20&&e>=0&&e<2**20)return i*2**40+t*2**20+e}function rM(i,t,e,n){if(t>=0&&t<64&&n>=0&&n<4096&&e>=0&&e<256&&i>=0&&i<16384)return Xf(4,64*i+t,4096*e+n)}const Ku=[];function yr(i,t){for(let e=0;e<t;e++)i[e]=0;return i}function vl(){return{p:ei,law:{k:0,p:1,tauV:0},k:0,rotor:-1,axle:void 0,corner:!1,kind:0,i:0,j:0,fric:{mu0:0,muInf:0,vc:1},e1:ei,e2:Lr}}function _l(i,t,e,n,s,r,o,a,l,c,d,u,h){i.p=t,i.law=e,i.k=n,i.rotor=s,i.axle=r,i.corner=o,i.kind=a,i.i=l,i.j=c,i.fric=d,i.e1=u,i.e2=h}function oM(){return{spinQ:ci(),n:Dt(),cut0:{n:ei,c:0},cuts:[],items:[],nItems:0,byHull:[],pieces:[],nPieces:0,axles:[],near:[],turns:[],nTurns:0,above:[],polyA:[],polyB:[]}}function aM(i,t,e,n){const s=(i[0]*t[0]+i[1]*t[1]+i[2]*t[2])/n;let r=0;for(let o=3;o<i.length;o++)r+=i[o]*e[o];return s+r}function lM(i,t){for(let e=0;e<i.length;e++)if(!(Te(i[e].n,t)<=i[e].c))return!1;return!0}function xl(i,t){const e=(i.y*t.z-i.z*t.y)*2,n=(i.z*t.x-i.x*t.z)*2,s=(i.x*t.y-i.y*t.x)*2;return t.z+s*i.w+(i.x*n-i.y*e)}function cM(i,t){let e=0;for(const n of t)for(let s=0;s<n.length;s++)for(let r=s+1;r<n.length;r++)for(let o=r+1;o<n.length;o++){const[a,l,c]=[i.normals[n[s]],i.normals[n[r]],i.normals[n[o]]],d=rr(a.x,a.y,a.z,l.x,l.y,l.z,c.x,c.y,c.z);Math.abs(Rf(d))<1e-6||(e=Math.max(e,xn(Ec(Cf(d),Dt(1,1,1)))))}return Math.max(.001,2*Wf*e)}const hM=ci(),uM=ci();function dM(i,t,e=0,n=Hf(t.hull)){if(t.rotor===void 0||t.rotor<0||t.round)return ZS(t.hull,i.q,i.x,n);const s=i.rotors[t.rotor],r=Tc(hM,s.axis,s.angle),o=t.axle??s.center,a=t.hull.verts,l=a.length,c=n.verts,d=o.x,u=o.y,h=o.z,f=r.w,m=r.x,x=r.y,p=r.z,g=i.q,S=i.x,E=g.w,_=g.x,M=g.y,w=g.z;let v=0,y=0,R=0,A=1/0,D=1/0,L=1/0,I=-1/0,C=-1/0,z=-1/0;for(let W=0;W<l;W++){const et=a[W],at=et.x-d,At=et.y-u,$=et.z-h;let ht=(x*$-p*At)*2,lt=(p*at-m*$)*2,G=(m*At-x*at)*2;const Y=d+(at+ht*f+(x*G-p*lt)),K=u+(At+lt*f+(p*ht-m*G)),pt=h+($+G*f+(m*lt-x*ht));ht=(M*pt-w*K)*2,lt=(w*Y-_*pt)*2,G=(_*K-M*Y)*2;const j=c[W];Fe(j,S.x+(Y+ht*E+(M*G-w*lt)),S.y+(K+lt*E+(w*ht-_*G)),S.z+(pt+G*E+(_*lt-M*ht))),v=v+j.x,y=y+j.y,R=R+j.z,A=Math.min(A,j.x),D=Math.min(D,j.y),L=Math.min(L,j.z),I=Math.max(I,j.x),C=Math.max(C,j.y),z=Math.max(z,j.z)}const U=1/l;Fe(n.center,v*U,y*U,R*U),Fe(n.lo,A,D,L),Fe(n.hi,I,C,z);const k=oh(uM,g,r),Z=t.hull.normals,B=n.normals;for(let W=0;W<Z.length;W++)rh(B[W],k,Z[W]);return n}function fM(i,t){let e=t;if(!e){const s=Dt(1/0,1/0,1/0),r=Dt(-1/0,-1/0,-1/0);for(const o of i.hull.verts)s.x=Math.min(s.x,o.x),s.y=Math.min(s.y,o.y),s.z=Math.min(s.z,o.z),r.x=Math.max(r.x,o.x),r.y=Math.max(r.y,o.y),r.z=Math.max(r.z,o.z);e=dn(nn(s,r),.5)}let n=0;for(const s of i.hull.verts)n=Math.max(n,xn(tn(s,e)));return{c:e,r:n*(1+1e-9)+1e-12}}const Zu=16;function pM(i,t,e,n){const s=ms(t),r=ms(yn(s,Math.abs(s.z)<.9?Dt(0,0,1):Dt(1,0,0))),o=yn(s,r),a=[];for(let d=0;d<Zu;d++){const u=2*Math.PI*d/Zu;a.push([e*Math.cos(u),e*Math.sin(u)])}const l=Yr(a,"z",-n/2,n/2),c=l.verts.map(d=>nn(i,nn(nn(dn(r,d.x),dn(o,d.y)),dn(s,d.z))));return lh(c,l.faces)}function mM(i,t,e,n,s,r){let o=0;for(let a=0;a<e;a++){const l=t[a],c=t[(a+1)%e],d=Te(n,l)-s,u=Te(n,c)-s;if(d<=0&&(r[o++]=l),d<=0!=u<=0){const h=d/(d-u);r[o++]=i.v(l.x+(c.x-l.x)*h,l.y+(c.y-l.y)*h,l.z+(c.z-l.z)*h)}}return o}function qf(i,t){const e=i[0],n=i[t],s=i[t+1],r=n.x-e.x,o=n.y-e.y,a=n.z-e.z,l=s.x-e.x,c=s.y-e.y,d=s.z-e.z,u=o*d-a*c,h=a*l-r*d,f=r*c-o*l;return .5*Math.sqrt(u*u+h*h+f*f)}function gM(i,t){let e=0;for(let n=1;n+1<t;n++)e+=qf(i,n);return e}function vM(i,t,e,n){if(!(n>0))return t[0];const s=t[0];let r=0,o=0,a=0;for(let c=1;c+1<e;c++){const d=t[c],u=t[c+1],h=qf(t,c)/3;r=r+(s.x+(d.x+u.x))*h,o=o+(s.y+(d.y+u.y))*h,a=a+(s.z+(d.z+u.z))*h}const l=1/n;return i.v(r*l,o*l,a*l)}const to=Object.freeze({size:2.4384,wallThickness:.00635,wallHeight:1.2,skirtHeight:.038,skirtThickness:.0127,skirtMaterial:"ipe"}),Wt=i=>typeof i=="number"?i:i.v,Ys=i=>Dt(Wt(i[0]),Wt(i[1]),Wt(i[2])),Ju=new WeakMap;function _M(i){let t=Ju.get(i);t||Ju.set(i,t=GS(i.map(Ys)));const e=n=>n.map(([s,r])=>[s,r]);return{verts:t.verts,faces:t.faces.map(n=>[...n]),normals:t.normals.map(n=>Dt(n.x,n.y,n.z)),edges:e(t.edges),edgeFaces:e(t.edgeFaces)}}function Qu(i,t){let e;if("box"in i.shape){const n=i.shape.box;e=KS(Wt(n.half[0]),Wt(n.half[1]),Wt(n.half[2]),Ys(n.center))}else if("disc"in i.shape){const n=i.shape.disc,s=Ys(n.center),r=Wt(n.radius),o=Wt(n.thickness)/2,a=[];for(let h=0;h<n.sides;h++){const f=2*Math.PI*(h+.5)/n.sides;a.push([r*Math.cos(f),r*Math.sin(f)])}n.tooth!==void 0&&a.push([Wt(n.tooth),0]);const[l,c,d]=n.axis==="z"?[s.x,s.y,s.z]:n.axis==="y"?[s.x,s.z,s.y]:[s.y,s.z,s.x],u=AM(a).map(([h,f])=>[h+l,f+c]);e=Yr(u,n.axis,d-o,d+o)}else if("points"in i.shape)e=_M(i.shape.points);else{const n=i.shape.prism;e=Yr(n.poly.map(([s,r])=>[Wt(s),Wt(r)]),n.axis,Wt(n.lo),Wt(n.hi))}return{...e,verts:e.verts.map(n=>tn(n,t))}}const xM={3:40,12:1/0},SM={3:4,12:1/0},MM={3:2,12:1/0},yM=.008,wM=.01;function bM(i,t){const e=Ys(i.cog),n=_=>tn(Ys(_),e),s=i.drive,r=_=>({kv:Wt(_.kv),R:Wt(_.R),I0:Wt(_.I0)}),o=(_,M,w=1/0)=>({mode:_.mode,Imax:_.Imax===null?M:Wt(_.Imax),Ibrake:_.Ibrake===void 0||_.Ibrake===null?w===1/0?void 0:w:Wt(_.Ibrake),dragBrake:_.dragBrake===void 0?0:Wt(_.dragBrake),maxDuty:_.maxDuty===void 0?void 0:Wt(_.maxDuty),rpmLimit:_.rpmLimit===void 0?void 0:Wt(_.rpmLimit)}),a=["left","right"],l=a.map(_=>{const M=s.wheels.filter(w=>w.side===_);if(!M.length)throw new Error(`${i.name}: no ${_} wheel`);return{axis:Dt(0,1,0),J:M.length*Wt(s.wheelJ),motorJ:Wt(s.motor.rotorJ),gear:Wt(s.gear),center:n(M[0].center)}});if(i.weapon){const _=i.weapon,M=Wt(_.motors??1);l.push({axis:ms(Ys(_.axis)),J:Wt(_.J),motorJ:M*Wt(_.motor.rotorJ),gear:Wt(_.gear),center:n(_.center)})}const c=s.wheels.map(_=>({rotor:_.side==="left"?0:1,center:n(_.center),radius:Wt(_.radius),width:Wt(_.width),normal:t.tireNormal(_.tire),friction:t.tire(_.tire),crr:Wt(_.crr),material:_.tire})),d=(i.skids??[]).map(_=>({point:n(_.point),...t.skid(_.material)})),u=_=>_.paint?{paint:parseInt(_.paint.slice(1),16)}:{},h=i.hulls.map(_=>({hull:Qu(_,e),material:_.material,...u(_)}));if(i.weapon)for(const _ of i.weapon.hulls)h.push({hull:Qu(_,e),material:_.material,rotor:2,weapon:!0,...u(_)});const f=i.inertia,m=Wt(f.xy??0),x=Wt(f.xz??0),p=Wt(f.yz??0),g=a.map((_,M)=>({motor:r(s.motor),esc:o(s.esc,SM[i.weightClass],MM[i.weightClass]),rotor:M,eta:Wt(s.eta)})),S=[];if(i.weapon){const _=i.weapon,M=Wt(_.motors??1),w=r(_.motor),v=o(_.esc,xM[i.weightClass]);g.push({motor:{kv:w.kv,R:w.R/M,I0:w.I0*M},esc:{...v,Imax:v.Imax*M,dragBrake:v.dragBrake*M},rotor:2,eta:Wt(_.eta)}),S.push({rotor:2,c0:Wt(_.drag.c0),c1:Wt(_.drag.c1),ka:Wt(_.drag.ka)})}const E=i.weapon?{rotor:2,teeth:i.weapon.teeth,tipRadius:Wt(i.weapon.tipRadius),thickness:Wt(i.weapon.thickness),kind:i.weapon.kind,material:i.weapon.material,phase:i.weapon.phase===void 0?0:Wt(i.weapon.phase)}:void 0;return{weightClass:i.weightClass,weapon:E,body:{mass:Wt(i.mass),inertia:rr(Wt(f.xx),m,x,m,Wt(f.yy),p,x,p,Wt(f.zz)),rotors:l},hulls:h,wheels:c,skids:d,drives:g,rotorDrag:S,battery:{cells:Wt(i.battery.cells),vCell:Wt(i.battery.vCell),R:EM(i)}}}function EM(i){const t=i.battery;if(t.R!==null)return Wt(t.R);if(t.capacity===void 0)throw new Error(`${i.name}: battery R is null and its capacity is not given`);return Wt(t.cells)*yM/Wt(t.capacity)+wM}const TM=i=>Wt(i.cog[2]);function AM(i){const t=[...i].sort((r,o)=>r[0]-o[0]||r[1]-o[1]),e=(r,o,a)=>(o[0]-r[0])*(a[1]-r[1])-(o[1]-r[1])*(a[0]-r[0]),n=[],s=[];for(const r of t){for(;n.length>=2&&e(n[n.length-2],n[n.length-1],r)<=0;)n.pop();n.push(r)}for(const r of[...t].reverse()){for(;s.length>=2&&e(s[s.length-2],s[s.length-1],r)<=0;)s.pop();s.push(r)}return[...n.slice(0,-1),...s.slice(0,-1)]}const RM={"urethane-20A":{law:{mu0:2,muInf:1.67,vc:.3},src:"mu: owner bench (static 2.0, kinetic 1.67); vc assumed"},"urethane-30A":{law:{mu0:1.8,muInf:1.5,vc:.3},src:"assumed: between 20A (owner bench) and 40A"},"urethane-40A":{law:{mu0:1.6,muInf:1.35,vc:.3},src:"assumed: harder urethane grips less than 20A"},"urethane-cleated":{law:{mu0:2,muInf:1.67,vc:.3,ky:1.3},src:"assumed: 20A grip, cleats 1.3x sideways (owner: more sideways; ratio not known)"},foam:{law:{mu0:1.4,muInf:1.1,vc:.3},src:"assumed"}},CM={law:{k:3e4,p:1,tauV:.004,bottom:{at:.003,kRatio:2e5/3e4,tauV:.002}}},PM={steel:{law:{normal:{k:1e5,p:1,tauV:.004},friction:{mu0:.25,muInf:.203,vc:.3}},src:"mu: owner bench steel on painted wood (static 0.25, kinetic 0.203); stiffness and damping assumed"},titanium:{law:{normal:{k:1e5,p:1,tauV:.004},friction:{mu0:.3,muInf:.25,vc:.3}},src:"assumed"},aluminium:{law:{normal:{k:1e5,p:1,tauV:.004},friction:{mu0:.3,muInf:.25,vc:.3}},src:"assumed"},uhmw:{law:{normal:{k:5e4,p:1,tauV:.004},friction:{mu0:.2,muInf:.15,vc:.3}},src:"assumed"},tpu:{law:{normal:{k:3e4,p:1,tauV:.004},friction:{mu0:.8,muInf:.6,vc:.3}},src:"assumed"}},LM={tire(i){const t=RM[i];if(!t)throw new Error(`no tire law for "${i}"`);return t.law},tireNormal(){return CM.law},skid(i){const t=PM[i];if(!t)throw new Error(`no skid law for "${i}"`);return t.law}};class DM{style;start;longest;hidden=!0;constructor(t,e,n=3e3){this.style=t,this.start=e,this.longest=n,t.visibility="hidden"}drawn(t,e,n){!this.hidden||e||!(t||n-this.start>=this.longest)||(this.hidden=!1,this.style.visibility="")}}class IM{frames=0;from=1/0;sent(t){++this.frames===2&&(this.from=t)}shown(t,e){return t||!!e?.failsafe&&e.inputSeq>=this.from}}const ju=to.size/2-.33;function NM(i,t,e){const n=e===0?-ju:ju;i.body.x=Dt(n,n,TM(t)),i.body.q=tS(Dt(0,0,1),e===0?Math.PI/4:5*Math.PI/4)}const Ks=["good","max"],Dc={good:"Good driver",max:"Max"},vt=(i,t,e,n)=>e===void 0?{v:i,src:t}:{v:i,src:t,lo:e,hi:n},Ji="PLACEHOLDER (assumed): nothing measured",ch="horizontal driving-style study 2026-12-19 (styles-report.md, corrected by styles-check.md; CV tracks of 3 lb horizontals, 19 robots with 5 or more fights)",wr=`${ch}: pooled over the 19 robots, because it does not differ between drivers`,hn={delay:vt(.15,"owner 2026-12-19: Good driver has a 150 ms reaction time"),rateHz:vt(50,"assumed: a 20 ms radio frame (PWM, PPM and SBUS run 7 to 22 ms)"),headingGain:vt(4,"assumed: stable with a 150 ms delay (0.6 rad of loop lag at crossover)"),turnCapUp:vt(3.1,"the CV's gyro log: real 3 lb horizontal-axis robots, per-fight p90 turn rate with the weapon at speed (real-driving-numbers-3lb note, 2026-12-17)"),turnCapOff:vt(5.3,"the CV's gyro log: the same with the weapon not heard"),accelCap:vt(2.46,"the CV's free driving: per-fight p90 speed gain over 0.2 s, median over robot-fights (the style study counts acceleration as drivetrain, not style)"),cruise:vt(NaN,"set by the tempo dial: moveSpeed x v90"),strike:vt(NaN,"set by the tempo dial: the run-in speed's p90 x v90"),standoff:vt(.805,`${wr}: standoff p50 (177 fights); the hover band's centre`),commitTime:vt(1.5,Ji),backoffTime:vt(.5,Ji),backoffDist:vt(.5,Ji),recoverTime:vt(.5,Ji),readySpin:vt(.8,`${ch}: 75 % of re-contacts after a hit wait for the weapon back at 0.8 of its plateau (18 robot-fights, all horizontals)`),holdMargin:vt(.8,"assumed: a driver keeps a fifth of the grip in hand"),tiltOn:vt(6,"assumed: a lifted wheel shows as a few degrees of tilt"),tiltOff:vt(3,"assumed"),gyroSettle:vt(.15,"assumed"),gyroCutAfter:vt(.4,"assumed: about two reaction times"),gyroTurn:vt(3.1,"assumed: the turn cap with the weapon up"),vStill:vt(.1,"assumed"),tStill:vt(.4,"assumed"),exploitWindow:vt(.6,Ji),tStuck:vt(.5,"assumed"),unstickTime:vt(.4,"assumed"),arcHorizontal:vt(80,"assumed: a bar sweeps the whole front; the chassis shields the back"),arcVertical:vt(35,"assumed: a disc or drum hits only what is in front of it"),arcOther:vt(45,"assumed"),evadeRange:vt(.8,Ji),selfPredict:vt(1,"assumed: a driver knows what their own sticks are doing"),predict:vt(0,"owner 2026-12-19: predicting movement is Max mode's"),pressAfterHit:vt(0,Ji),tiltMargin:vt(4,"assumed"),gyroMargin:vt(.8,"owner approved 2026-12-19 (Whopper's rules): the Good driver keeps a fifth in hand"),tempo:vt(NaN,"set by the dial"),v90:vt(NaN,"set by the dial"),moveTime:vt(NaN,"set by the dial"),stillTime:vt(NaN,"set by the dial"),moveSpeed:vt(NaN,"set by the dial"),straightShare:vt(NaN,"set by the dial"),curvature:vt(NaN,"set by the dial"),engageGap:vt(NaN,"set by the dial"),initiate:vt(NaN,"set by the dial"),patience:vt(NaN,"set by the dial"),runinStart:vt(NaN,"set by the dial"),runinSpeed:vt(NaN,"set by the dial"),counterGood:vt(NaN,"set by the dial"),retreatGood:vt(NaN,"set by the dial"),counterBad:vt(NaN,"set by the dial"),retreatBad:vt(NaN,"set by the dial"),counterAway:vt(NaN,"set by the dial"),retreatAway:vt(NaN,"set by the dial"),counterWall:vt(NaN,"set by the dial"),retreatWall:vt(NaN,"set by the dial"),spinupToward:vt(NaN,"set by the dial"),hoverIn:vt(.578,`${wr}: standoff p25 (177 fights)`),approachOffset:vt(24,`${wr}: approach offset p50 (149 fights): it arcs in, it does not drive straight`),chargeAspect:vt(45,`${wr}: angle off the opponent's front when the charge starts, p50 (122 fights); the report's rule: work round to 45 deg, then go`),holdAfterHit:vt(.839,`${wr}: pause at peak separation before the closing run, p50 (146 fights)`,.355,2.127),runinMax:vt(2,"assumed: a run-in lasts 0.46 s (p50) and 0.67 s (p90); after 2 s it was not one")},td={v90:{patient:[1.11],active:[1.44],throngler:1.47,src:"the fight's p90 floor speed, p50 over fights"},moveTime:{patient:[.885,.73,1.174],active:[.992,.794,1.289],throngler:.928,src:"length of a bout of motion (above 0.5 m/s for 0.4 s and 0.3 m): moving time over bouts, per fight"},stillTime:{patient:[3.232,1.573,11.218],active:[1.278,.609,3.38],throngler:1.496,src:"time not moving per bout: (drive time - moving time) over bouts, per fight"},moveSpeed:{patient:[.539],active:[.624],throngler:.517,src:"mean speed while moving over v90: path per minute / 60 / moving share / v90, per fight (the checker's correction of 0.41)"},straightShare:{patient:[.738],active:[.307],throngler:.492,src:"share of the path driven in straight bouts (chord over path 0.9 or more)"},curvature:{patient:[1.09],active:[1.99],throngler:1.4,src:"path curvature while moving, p50 (1/m)"},engageGap:{patient:[6.02,3.477,20.103],active:[5.438,3.529,12.945],throngler:5.49,src:"gap between engagements, per-fight p50 (the checker: about one every 5.4 s, not the 28 charges a minute)"},initiate:{patient:[.288],active:[.552],throngler:.69,src:"share of exchanges it starts, robot-weighted (the checker's correction of 0.65)"},patience:{patient:[18.47],active:[16.88],throngler:12.42,src:"the per-fight p90 gap between engagements, p50 over fights: a longer spell with no exchange is rare in a real fight"},runinStart:{patient:[.872],active:[.968],throngler:.896,src:"range where the run-in starts (m)"},runinSpeed:{patient:[.296,.047,.666],active:[.457,.268,.746],throngler:.461,src:"own speed in the run-in over v90"},counterGood:{patient:[.17],active:[.308],throngler:.266,src:"counter-charge share of threats from a good spot (partly win-state, the checker says)"},retreatGood:{patient:[.11],active:[.162],throngler:.241,src:"retreat share of threats from a good spot"},counterBad:{patient:[.062],active:[.118],throngler:.182,src:"counter-charge share of threats in a bad spot (27 to 32 fights)"},retreatBad:{patient:[.174],active:[.378],throngler:.218,src:"retreat share of threats in a bad spot (robot medians 0.17 to 0.45, the checker)"},counterAway:{patient:[.018],active:[.045],src:"counter-charge share of threats while turned away (13 to 19 fights)"},retreatAway:{patient:[.211],active:[.517],src:"retreat share of threats while turned away (13 to 19 fights)"},counterWall:{patient:[.042],active:[.035],src:"counter-charge share of threats at the wall (5 to 10 fights)"},retreatWall:{patient:[.194],active:[.248],src:"retreat share of threats at the wall (5 to 10 fights)"},spinupToward:{patient:[.009],active:[.385],throngler:.247,src:"speed toward the opponent while its weapon spins up (m/s; thin: 11 and 6 robot-fights)"}},hh=1,Sl=[0,.25,.5,.75,1],ed=i=>i<=0?"Patient striker":i>=1?"Active orbiter":`tempo ${i.toFixed(2)}`,FM="owner 2026-12-19: the Active orbiter (the checker's corrected Active numbers: a run-in about every 5.4 s, cruise 0.62 v90 while moving, starts 0.55 of exchanges). Crawlspace's own v90 is not measured, so it is the Active drivers' 1.44 m/s and moving is over 0.35 v90 = 0.50 m/s";function $f(i,t=hn){const e=Math.min(1,Math.max(0,i)),n=(r,o)=>r+(o-r)*e,s={...t,tempo:vt(e,FM)};for(const r of Object.keys(td)){const o=td[r],[a,l,c]=o.patient,[d,u,h]=o.active,f=`${ch}: ${o.src}. Patient ${a}, Active ${d}${o.throngler!==void 0?`, The Throngler ${o.throngler}`:""}; at tempo ${e.toFixed(2)}`;s[r]=l!==void 0&&u!==void 0?vt(n(a,d),f,n(l,u),n(c,h)):vt(n(a,d),f)}return s.cruise=vt(s.moveSpeed.v*s.v90.v,"the dial: moveSpeed x v90"),s.strike=vt((s.runinSpeed.hi??s.runinSpeed.v)*s.v90.v,"the dial: the run-in speed's p90 x v90 (a counter-charge, or a pounce on a stuck opponent: the report's suggestion)"),s}$f(hh);const UM={...hn,standoff:vt(.45,"assumed (Max): it circles just outside the opponent's reach"),readySpin:vt(.85,"assumed: it waits for nearly full energy, which it can compute"),delay:vt(0,"owner 2026-12-19: Max has zero reaction time"),rateHz:vt(500,"assumed: a 2 ms radio frame (ExpressLRS runs up to 500 Hz and more)"),headingGain:vt(10,"assumed: with no delay the loop takes a stiffer gain"),turnCapUp:vt(1/0,"Max: the gyro physics limits turns against the spin (rule 2), grip the rest"),turnCapOff:vt(1/0,"Max: grip limits it"),accelCap:vt(1/0,"Max: the stick goes straight where it wants; the ESC and grip limit the rest"),cruise:vt(3,"assumed: fast, still under the drive's grip-limited acceleration over the cage"),strike:vt(1/0,"Max: full speed into the hit"),commitTime:vt(.6,"assumed"),backoffTime:vt(.35,"assumed"),recoverTime:vt(.25,"assumed"),holdMargin:vt(.95,"assumed: it knows its grip to 5 %"),gyroMargin:vt(.95,"owner approved 2026-12-19 (Whopper's rules)"),gyroSettle:vt(.05,"assumed"),gyroCutAfter:vt(.15,"assumed"),gyroTurn:vt(NaN,"Max: twice the weight's hold over the gyro's torque per rad/s, m g l / (H sin theta)"),tStill:vt(.15,"assumed"),exploitWindow:vt(.8,"assumed"),tStuck:vt(.25,"assumed"),predict:vt(1,"owner 2026-12-19: Max predicts movement"),pressAfterHit:vt(1,"owner 2026-12-19: Max capitalises on everything")};hn.delay,hn.rateHz,hn.headingGain,hn.turnCapUp,hn.turnCapOff,hn.accelCap,hn.holdMargin,hn.gyroMargin,hn.gyroSettle,hn.gyroCutAfter,hn.gyroTurn,hn.tStill,hn.tStuck,hn.predict;function OM(i){const t=$f(i),e=["delay","rateHz","headingGain","predict","turnCapUp","turnCapOff","accelCap","holdMargin","gyroMargin","gyroSettle","gyroCutAfter","gyroTurn","tStill","tStuck","pressAfterHit"],n={...t};for(const s of e)n[s]=UM[s];return n}OM(hh);const uh={cameraStart:[2.75,-1.05,1.55],cameraTarget:[0,.05,0],cameraFieldOfView:45},je={modes:[{name:"Crisp",lines:1440,dither:!1,deflicker:0,composite:0,glow:.35,trails:0,nearest:!1,msaa:4,saturation:1.3,contrast:1.12},{name:"Chunky pixels",lines:400,dither:!1,deflicker:0,composite:0,glow:.35,trails:0,nearest:!0,msaa:0,saturation:1.3,contrast:1.12},{name:"PS2 on a TV",lines:448,dither:!0,deflicker:1,composite:1,glow:.6,trails:.35,nearest:!1,msaa:0,saturation:1,contrast:1}],maxPixelRatio:2,glowThreshold:.78,glowGain:3,glowBufferShrink:4,glowBlurSteps:[1,2],glowBlurCentre:.3,glowBlurNear:.235,glowBlurFar:.115,compositeSoftness:.6,compositeBleedDistance:1.5,compositeBleedAmount:.35},oe={hudFont:'"Arial Black", "Segoe UI Black", Impact, sans-serif',hudFontStyle:"italic 900",hudLayoutLines:448,hudOutlineWidth:.24,hudOutlineMin:2,hudOutlineColour:"#05060c",bannerBandColour:"rgba(5,8,24,0.75)",bannerHeight:.62,bannerBandThickness:28,bannerTextSize:14,bannerTextColour:"#ffffff",bannerShown:2500,bannerFade:500,bannerFadeSteps:32,warningBandColour:"rgba(40,0,0,0.7)",warningHeight:.3,warningBandThickness:30,warningTextSize:16,warningTextColour:"#ff4a3a",warningBlinkPeriod:1e3,warningBlinkOn:700,slowHold:1500,slowSmoothing:.05,slowTextRight:10,slowTextTop:14,slowTextSize:10,slowTextColour:"#ffc83a",infoLagSmoothing:.05,infoFpsSmoothing:.05},Ic={keyboardSteer:.6,menuVolumeStep:.1},un={blurStartTurn:.25,blurFullTurn:.5,sweepOpacityGamma:1.5,sweepSolidShare:.99,sweepOpacityStep:.05,sweepSides:48,blurShine:.45,blurShineTightness:12,blurReflection:.3,blurReflectionTint:.6,outlineFadeCutoff:.35},Ae={robotTexel:.003,robotPaint:1,steelReflection:.6,steelReflectionTint:.5,steelShine:.9,steelShineTightness:40,lightMetalReflection:.45,lightMetalReflectionTint:1,lightMetalShine:.6,lightMetalShineTightness:28,plasticShine:.12,plasticShineTightness:10,cadPlasticTint:12369092,treadRepeats:3,treadShine:.15,treadShineTightness:12,wheelFaceShine:.4,wheelFaceShineTightness:20,wheelFaceReflection:.25,wheelFaceReflectionTint:1,wheelHubShare:.7,playerColour:4161471,opponentColour:12540479,weaponColour:14212579,steelColour:10134445,titaniumColour:12103840,uhmwColour:15658734,otherColour:8947848},ft={effectsMaxFrame:.05,lateHitEffectDrop:.1,sparkMinHitEnergy:.5,sparkCountBase:5,sparkCountPerRootJoule:9,sparkCountMax:160,bladeClashSparkFactor:1.5,sparkSpeedBase:2.5,sparkSpeedPerRootJoule:1.1,sparkSpeedMax:16,sparkSpeedFactorMin:.35,sparkSpeedFactorRange:.85,sparkSpreadSideways:1.1,sparkLift:.35,sparkLiftSpread:.9,sparkLiftBias:.3,sparkLifeBase:.18,sparkLifeRandom:.5,sparkLifeSizeBase:.6,sparkLifePerRootJoule:.1,sparkLifeRootJouleCap:6,sparkDrag:1.2,sparkFloorHeight:.002,sparkFloorSlide:.6,sparkWallInset:.01,streakTime:1/60,streakMaxLength:.12,streakTailDim:.7,sparkColourHot:[1,.88,.45],sparkColourWarm:[1,.45,.05],sparkColourCold:[.75,.08,.01],bodyHitSparkHeatMin:.55,bodyHitSparkHeatRange:.45,sparkCoolBase:.55,sparkCoolPerHeat:.45,sparkHotFrom:.55,sparkWarmBy:.5,flashLifeBase:.07,flashLifePerRootJoule:.01,flashLifeRootJouleCap:6,flashSizeBase:.05,flashSizePerRootJoule:.025,flashSizeRootJouleCap:10,flashScaleStart:.6,flashScaleGrow:.8,flashTexels:32,flashColours:["rgba(255,255,235,1)","rgba(255,200,90,0.8)","rgba(255,120,20,0)"],flashRingAt:.35,bigHitKick:7,bigHitCardGap:3,cardLife:1.4,cardFadeTime:.35,cardWidth:.5,cardMinHitHeight:.02,cardHeightAboveHit:.16,cardRiseSpeed:.05,cardPopTime:.14,cardPopSize:1.25,cardSettleAmount:.25,cardSettleDecay:14,cardSettleRate:30,cardRestTilt:-.06,cardWobble:.14,cardWobbleRate:17,cardWobbleDecay:3.5,cardTexels:[120,44],cardFont:'"Comic Sans MS", "Chalkboard SE", "Comic Neue", "Bangers", cursive',cardFontSize:17,cardFillHeight:16,cardLineSpacing:17,cardSlant:-.22,cardTextTilt:-.06,cardFillColours:["#fff36a","#ffc21a","#ff6a12"],cardFillMiddle:.55,cardOutlineColour:"#1a0b22",cardOutlineWidth:4,cardAlphaCut:110,cardColourStep:64},is={outlineWidthPerThousandLines:2.6,outlineWidthMin:1.5,outlineColour:[.03,.025,.05],outlineDepthGap:.015,outlineDepthGapPerMetre:.01,outlineOuterRingWeight:.6,outlineHitsForFull:2},vi={shadowPatchSize:.7,shadowTexels:64,shadowBlurStep:.022,shadowSpreadGain:1.8,shadowPatchEdgeFade:.08,shadowStrength:.72,shadowFadeStart:.04,shadowFadeRange:.6},Ue={skyAmbientColour:[.3,.36,.52],groundAmbientColour:[.17,.12,.1],keyLightDirection:[.25,.35,-1],keyLightColour:[.78,.66,.5],rimLightDirection:[-1,-.4,-.45],rimLightColour:[.08,.36,.48],tubeLampX:.6,tubeLampAboveRoof:.55,tubeLampColour:[.3,.3,.32],tubeLampRange:3,magentaLampPosition:[-3,-2.5,1.1],magentaLampColour:[.95,.2,.62],magentaLampRange:5.5,cyanLampPosition:[3,2.5,1.1],cyanLampColour:[.12,.62,.8],cyanLampRange:5.5,hallColour:[.045,.035,.07],fogNear:4,fogFar:13,lightBands:14},Si={aoAmount:1,aoTint:[.55,.5,.68],lampShadeShare:.6,texelFadeStart:1,texelFadeRange:1.5,normalMaxTurn:.3,paintFarLevel:.95,defaultShininess:16},Zt={floorTint:13684944,floorShine:.02,floorShineTightness:6,skirtTint:16765104,skirtTextureLength:.4,skirtShine:.08,skirtShineTightness:8,wallTint:[.08,.09,.1],wallReflection:.05,wallTextureRepeats:2,frameTube:.0508,frameColour:1842466,frameTexels:4,framePaint:1,frameShine:.35,frameShineTightness:22,frameReflection:.12,frameReflectionTint:0,tubeLightRows:[-.75,-.25,.25,.75],tubeLightColumns:[-.6,.6],tubeLightSize:[1,.03],tubeLightColour:[.8,.76,.68],tubeHousingSize:[1.03,.045],tubeHousingColour:2368554,stageExtraWidth:.3,stageColour:1579036,stageTexel:.025,stagePaint:1,stageShine:.1,hallFloorHeight:-.9,hallFloorSize:40,hallFloorRepeats:20,hallFloorTint:6052966,hallFloorTexel:.05,hallFloorShine:.12,hallFloorShineTightness:12,hallStripCount:14,hallStripColourA:[1,.25,.75],hallStripColourB:[.2,.85,1],hallStripRadius:9.5,hallStripWidth:.06,hallStripTop:3},de={crowdDistance:2.2,crowdRows:7,crowdRowDepth:.5,crowdRowRise:.25,crowdSeatBackHeight:.55,seatBackThickness:.05,standColour:2894644,standTexel:.05,standPaint:1,standShine:.08,standShineTightness:8,seatBackColour:1907748,seatBackShine:.12,seatBackShineTightness:10,crowdSpacing:.5,crowdEmptySeats:.1,crowdSideJitter:.1,crowdStandDepth:.28,crowdStandJitter:.02,crowdSeed:1987,crowdScale:.6,crowdSizeRandom:{from:.92,plus:.14},crowdMaxTurn:20*Math.PI/180,crowdMirrored:.5,crowdFps:7,crowdSpeedRandom:{from:.75,plus:.55},crowdShadeRandom:{from:.75,plus:.35},crowdAmbient:1.15,crowdLampGain:1.4,crowdLampReach:1.6,crowdFade:.3,crowdHaze:.25},Q={colourTableGaps:[24,12,0],colourTableWeights:[3,4,2],cageFloorColour:"#7c7f88",cageFloorTexels:160,cageFloorColours:256,cageFloorSeed:7,rollerMarks:1400,rollerMarkRadius:{from:2,plus:9},rollerMarkAspect:{from:.4,plus:.6},rollerMarkLightAlpha:{from:.015,plus:.02},rollerMarkDarkAlpha:{from:.015,plus:.025},rollerMarkDarkColour:"#14141e",startCornerLeg:.75,startCornerBlue:"#2aa6c4",startCornerRed:"#cf3a5c",paintWearSpots:2500,paintWearWidth:{from:1,plus:3},paintWearHeight:{from:1,plus:2},paintWearAlpha:{from:.15,plus:.3},tyreScuffs:70,tyreScuffColour:"#19191e",tyreScuffAlpha:{from:.04,plus:.07},tyreScuffWidth:{from:1,plus:2},tyreScuffRadius:{from:8,plus:50},tyreScuffArc:{from:.3,plus:1.5},tyreScuffMargin:.1,gouges:70,gougeMiddleShare:.7,gougeMiddleSpread:.3,gougeWideSpread:.46,gougeLength:{from:2,plus:7},gougeWidth:{from:.8,plus:1.2},gougeLipColour:"rgba(40,32,28,0.45)",gougeLipMargin:[1.5,1.2],gougeWoodColours:["rgba(190,162,120,0.8)","rgba(160,134,98,0.75)"],chips:150,chipColours:["rgba(205,176,132,0.6)","rgba(156,158,166,0.6)"],seamColour:"rgba(30,30,36,0.7)",seamWidth:1.5,edgeGrimeReach:.07,edgeGrimeColour:"rgba(20,18,22,0.55)",hallFloorColour:"#7c7c80",hallFloorTexels:128,hallFloorColours:16,hallFloorSeed:31,hallFloorBlotches:700,hallFloorBlotchRadius:{from:4,plus:18},hallFloorBlotchAspect:{from:.5,plus:.5},hallFloorLightBlotchAlpha:{from:.012,plus:.02},hallFloorDarkBlotchAlpha:{from:.015,plus:.03},hallFloorSpeckles:2500,hallFloorLightSpeckleAlpha:.06,hallFloorDarkSpeckleAlpha:.08,hallFloorJointAlpha:.35,hallFloorJointWidth:2,woodColour:"#5c3a26",woodTexels:[64,8],woodColours:16,woodSeed:11,woodGrainLines:60,woodGrainColours:["#5a3a26","#1c120e"],woodGrainAlpha:{from:.3,plus:.4},woodGrainWidth:{from:.5,plus:1.5},woodGrainWave:1.5,woodGrainWaveRate:.05,woodDents:40,woodDentColours:["#a07850","#2e2018"],woodDentLength:{from:2,plus:8},woodDentHeight:{from:1,plus:2},treadColour:"#26272b",treadRibPitch:8,treadGrooveWidth:3,treadGrooveColour:"#16171a",treadEdgeColour:"#3a3b40",treadColours:16,wheelWallColour:"#222327",wheelFaceTexels:24,wheelFaceColours:16,hubColours:["#e6e9ee","#8a9099"],hubHighlightOffset:.3,hubHoles:5,hubHoleColour:"#3a3e45",hubHoleRing:.55,hubHoleSize:.2,hubNutColour:"#f2c230",hubNutSize:.22,hubBoreColour:"#2a2a2a",hubBoreSize:.1,reflectionStops:[0,.35,.55,.62,1],reflectionSkyTop:"#c8ccd8",reflectionUpperHall:"#3a3448",reflectionHorizon:"#1a1622",reflectionFloorFar:"#5a5c66",reflectionFloorNear:"#3a3c44",reflectionMagenta:"rgba(230,60,170,0.7)",reflectionMagentaAt:[18,66,34],reflectionCyan:"rgba(40,200,230,0.7)",reflectionCyanAt:[110,62,34],reflectionTubes:5,reflectionTubeTop:8,reflectionTubePitch:9,reflectionTubeJitter:3,reflectionTubeEndInset:{from:14,plus:20},reflectionTubeHeight:2,reflectionTubeBrightness:.95,reflectionTubeHalo:.25,reflectionTubeHaloMargin:[2,1],reflectionRimStart:.8,reflectionRimDark:.6,reflectionColours:256,reflectionSeed:3,paintBase:"#f2f2f2",paintBlotches:26,paintBlotchRadius:{from:20,plus:45},paintDarkShare:.6,paintDarkBlotch:"rgba(200,200,200,0.5)",paintLightBlotch:"rgba(255,255,255,0.6)",paintWobble:8,paintSeed:23,polyScratches:25,polyScratchAlpha:{from:.08,plus:.15},polyScratchWidth:.6,polyScratchLength:{from:4,plus:30},polyColours:16,polySeed:5},mt={masterLevel:.8,volumeCurve:2,volumeSmoothing:.02,muteFade:.01,muteSuspendDelay:80,reverbLevel:.2,mixLowpass:8e3,mixLowpassQ:.5,limiterThreshold:-10,limiterKnee:6,limiterRatio:8,limiterAttack:.002,limiterRelease:.12,distanceReference:1,distanceRolloff:.8,placeSmoothing:.02,levelSmoothing:.03,accelerationSmoothing:.08,turnRateSmoothing:.04,weaponToneLevel:.2,weaponFullLevelTipSpeed:110,weaponLevelCap:1.2,weaponLevelCurve:1.6,weaponFadeInTeeth:[15,40],weaponLowpass:1e3,weaponWhineLevel:.015,weaponWhineSteadyShare:.2,spinUpFullWhine:1500,whineMaxPitch:6e3,whineFadeIn:[60,200],driveMotorLevel:.015,driveCruiseShare:.25,fullPullAcceleration:8,driveLowpass:1200,gearGritDepth:.5,gritRateBase:.5,gritRatePerSpeed:1.5,tyreRumbleLevel:.06,fullRollSpeed:4,rumbleCurve:.7,rumbleSkidShare:.6,rumbleCap:1.2,rumbleRateBase:.6,rumbleRatePerRoll:.6,rumbleRatePerSkid:.3,rumbleLowpass:400,scrubLowpassRise:1e3,skidDeadband:.15,fullSkidSpeed:2,wheelOnFloorGap:.006,hitSoundLevel:.9,hitKindLevel:{clash:1,steel:.9,aluminium:.9,plastic:1.1},hitMinEnergy:.5,hitFullEnergy:700,hitQuietest:.12,hitLoudnessRange:.88,hitLoudnessCurve:1.2,hitRateSmall:1.1,hitKindDrop:{clash:.08,steel:.25,aluminium:.25,plastic:.25},hitRateRandom:{from:.95,plus:.1},hitVariants:4,hitGap:.03,maxHitSounds:10,crowdedHitMinLevel:.5,thumpFrom:.35,thumpLevel:.9,hitKindThump:{clash:1.2,steel:1,aluminium:1,plastic:1},thumpCurve:1.5,thumpRate:.95,thumpVariants:2},nt={weaponHarmonics:[0,-2,-15,-12,-18,-17,-20,-21,-26,-26,-28,-28,-29,-30,-31,-32],weaponRoughnessHalf:-24,weaponRoughnessOneAndHalf:-27,weaponAirLevel:.28,weaponAirBand:[400,4200],weaponAirFloor:.3,weaponAirSwell:.7,weaponLoopPeak:.85,weaponLoopBits:11,weaponLoopSeed:7,rumbleLowest:40,rumbleOctaveLevels:[1,1,.8,.5,.3,.18],rumbleBumps:40,rumbleBumpLevel:.7,rumbleBumpPitch:{from:90,plus:150},rumbleBumpDecay:{from:.004,plus:.006},rumbleBumpStrength:{from:.4,plus:1},rumblePeak:.85,rumbleBits:11,rumbleSeed:11,driveMotorHarmonics:{others:1,seventh:3,fourteenth:2},gritBand:[30,400],gritSeed:5,hitLength:{clash:.6,steel:.45,aluminium:.35,plastic:.3},clangLowest:{clash:2e3,steel:500,aluminium:300},clangHighest:{clash:9e3,steel:6e3,aluminium:3800},clangModes:{clash:80,steel:32,aluminium:28},clangDecay:{clash:.05,steel:.055,aluminium:.04},clangDecayMin:.012,clangDecayMax:{clash:.06,steel:.12,aluminium:.12},clangDecayRandom:{from:.4,plus:1.2},clangDecayReference:1200,clangLevel:.35,clangLevelRandom:{from:.3,plus:.7},clangTilt:.3,clangSaturation:{clash:.8,steel:0,aluminium:0},clangSaturationTime:.04,clangSaturationGain:4,crackLevel:{clash:1.2,steel:.9,aluminium:.8},crackLowest:{clash:1500,steel:800,aluminium:800},crackLength:.03,crackGain:3,crackDecays:[.006,.025],crackSlowShare:.3,gritLevel:{clash:1.2,steel:.7,aluminium:.5},gritLowest:{clash:2500,steel:1500,aluminium:1500},gritLength:{clash:.08,steel:.06,aluminium:.06},gritDecay:{clash:.03,steel:.02,aluminium:.02},gritChopTime:.001,gritChopCurve:3,gritGain:2.5,thunkLevel:{clash:1.1,steel:.5,aluminium:.8},thunkClashGain:3,thunkToneLevel:.8,thunkPitch:{from:180,plus:140},thunkToneDecay:.03,thunkNoiseLowpass:800,thunkNoiseGain:4,thunkNoiseDecay:.015,bounces:{clash:2,steel:1,aluminium:0},bounceFirstDelay:.025,bounceSpacing:.05,bounceDelayRandom:.04,bounceLevel:.4,bounceLevelDrop:.15,bounceLevelRandom:{from:.7,plus:.6},clashCrackles:6,clashCrackleTime:{from:.02,plus:.13},clashCrackleLength:.001,clashCrackleLowest:3e3,clashCrackleLevel:{from:.4,plus:.4},edgeDrive:{clash:6,steel:2.6,aluminium:2.2},edgeLevel:1.6,thwackLowpass:1500,thwackLowpassRandom:.2,thwackSecondLowpass:1.3,thwackLevel:3.2,thwackAttack:8e-4,thwackDecay:.022,plasticResonance:190,plasticResonanceRandom:.15,plasticSecondRatio:{from:2.3,plus:.4},plasticToneLevels:[.55,.22],plasticToneDecays:[.035,.018],gougeCrackles:{from:5,plus:9},gougeCrackleTime:{from:.002,plus:.038},gougeCrackleLength:{from:.001,plus:.0015},gougeCrackleBand:[900,3e3],gougeCrackleLevel:{from:.5,plus:.8},hitFadeOut:.01,hitPeak:.9,hitBits:10,hitSeed:13,thumpLength:.4,thumpPitchEnd:48,thumpPitchEndRandom:{from:.9,plus:.2},thumpPitchDrop:70,thumpPitchDropRandom:{from:.8,plus:.4},thumpDropTime:.03,thumpAttack:.001,thumpDecay:.08,thumpPuffLevel:5,thumpPuffLowpass:300,thumpPuffDecay:.025,thumpPeak:.9,thumpBits:10,thumpSeed:5e3,roomLength:.8,roomDecayTime:.65,roomEarlyTimes:[3.5,5.1,7.8,11.2,14.9,19.6],roomEarlyLevels:[.5,.42,.35,.3,.24,.2],roomEarlyJitter:.1,roomTailStart:.006,roomTailRise:.01,roomTailLevel:.35,roomTailLowpassEnd:1500,roomTailLowpassExtra:4500,roomTailDarkening:.15,roomSeed:3},br=(i,t=!1)=>({axis:i,min:-1,center:0,max:1,reverse:!1,oneWay:t}),Yf=2,Kf=.01,zM=.03;function Nc(){return{version:Yf,pad:0,mode:"channels",deadband:Kf,axes:{left:br(0),right:br(1),weapon:br(2,!0),throttle:br(1),steering:br(0)}}}const Zf="roborsim2.calibration";function kM(){try{const i=localStorage.getItem(Zf);if(i){const t=JSON.parse(i);if(t.version===Yf){const e={...Nc(),...t};return e.deadband===zM&&(e.deadband=Kf),e}}}catch{}return Nc()}function ea(i){localStorage.setItem(Zf,JSON.stringify(i))}const ss=i=>Math.max(-1,Math.min(1,i)),nd=(i,t)=>t>=1||i<=t?0:Math.min(1,(i-t)/(1-t));function Jf(i,t,e){if(t.oneWay){const a=Math.abs(t.max-t.min)||1;let l=(i-t.min)/(t.max-t.min||1);return t.reverse&&(l=1-l),l=Math.max(0,Math.min(1,l)),nd(l,t.noise!==void 0?t.noise/a:e/2)}const n=Math.sign((i-t.center)*(t.max-t.min)),s=(n>=0?Math.abs(t.max-t.center):Math.abs(t.center-t.min))||1,r=Math.abs(i-t.center)/s;let o=n*nd(r,t.noise!==void 0?t.noise/s:e);return t.reverse&&(o=-o),ss(o)+0}const Ml=(i,t)=>[ss(i+t),ss(i-t)],BM=/1209\W{1,3}(?:product:?\s*)?4f54/i,Dr=i=>!!i&&i.connected!==!1,Fc=i=>BM.test(i.id);function HM(i,t){const e=i[t.pad];return t.padId!==void 0?Dr(e)&&e.id===t.padId?e:i.find(n=>Dr(n)&&n.id===t.padId)??null:Dr(e)&&Fc(e)?e:i.find(n=>Dr(n)&&Fc(n))??null}const id=()=>typeof navigator<"u"&&navigator.getGamepads?.()||[];class GM{cal=kM();keys=new Set;weaponOn=!1;status="keyboard";padSeen=!1;padPresent=!1;spaceIsWeapon=!0;opponentOn=!1;opponentMode="good";opponentTempo=hh;resetRequested=!1;calToggle=!1;swapRequested=!1;cycleRequested=!1;hullToggle=!1;infoToggle=!1;keysToggle=!1;videoToggle=!1;muteToggle=!1;menuOpen=!1;setMenuOpen(t){this.menuOpen=t,t&&(this.weaponOn=!1,this.keys.clear())}get opponentDrives(){return this.opponentOn&&!this.menuOpen}constructor(){addEventListener("keydown",t=>this.keyDown(t)),addEventListener("keyup",t=>this.keys.delete(t.code)),addEventListener("blur",()=>this.keys.clear())}keyDown(t){if(t.target?.tagName!=="SELECT"){if(this.menuOpen||this.keys.add(t.code),t.code==="Space"&&!this.menuOpen&&(this.spaceIsWeapon&&(this.weaponOn=!this.weaponOn),t.preventDefault()),t.code==="KeyR"&&(this.resetRequested=!0),t.code==="KeyC"&&(this.calToggle=!0),t.code==="KeyO"&&(this.opponentOn=!this.opponentOn),t.code==="KeyG"&&(this.opponentMode=Ks[(Ks.indexOf(this.opponentMode)+1)%Ks.length]),t.code==="KeyT"){const e=Sl.findIndex(n=>n>this.opponentTempo+1e-9);this.opponentTempo=e<0?Sl[0]:Sl[e]}t.code==="KeyP"&&(this.swapRequested=!0),t.code==="KeyN"&&(this.cycleRequested=!0),t.code==="KeyH"&&(this.hullToggle=!0),t.code==="KeyI"&&(this.infoToggle=!0),t.code==="KeyK"&&(this.keysToggle=!0),t.code==="KeyV"&&(this.videoToggle=!0),t.code==="KeyM"&&(this.muteToggle=!0)}}pad(t=id()){return HM(t,this.cal)}commands(t=id()){const e=d=>this.keys.has(d)?1:0,n=e("KeyW")+e("ArrowUp")-e("KeyS")-e("ArrowDown"),s=e("KeyD")+e("ArrowRight")-e("KeyA")-e("ArrowLeft"),r=n!==0||s!==0,o=this.cal,a=this.pad(t);if(a&&o.padId===void 0&&Fc(a)){o.padId=a.id,o.pad=a.index;try{ea(o)}catch{}}!!a!==this.padPresent&&(this.padPresent=!!a,this.weaponOn=!1),a&&(this.padSeen=!0);const l=o.axes.weapon.axis>=0;let c;if(a){const d=h=>{const f=o.axes[h];return f.axis>=0&&f.axis<a.axes.length?Jf(a.axes[f.axis],f,o.deadband):0},u=l?d("weapon"):this.weaponOn?1:0;if(r){const[h,f]=Ml(ss(n),ss(s)*Ic.keyboardSteer);c={cmd:[h,f,u],source:"keyboard drive, transmitter weapon",status:"keyboard"}}else{const[h,f]=o.mode==="arcade"?Ml(d("throttle"),d("steering")):[d("left"),d("right")];c={cmd:[h,f,u],source:`transmitter (${o.mode})`,status:"transmitter"}}this.spaceIsWeapon=!l}else if(this.padSeen&&!r)c={cmd:[0,0,0],source:"Transmitter lost: failsafe",status:"lost: failsafe"},this.weaponOn=!1,this.spaceIsWeapon=!1;else{const[d,u]=Ml(ss(n),ss(s)*Ic.keyboardSteer),h=o.padId===void 0&&t.some(Dr);c={cmd:[d,u,this.weaponOn?1:0],source:h?"keyboard (gamepad not chosen as the transmitter: press C)":"keyboard",status:"keyboard"},this.spaceIsWeapon=!0}return this.menuOpen&&(c={cmd:[0,0,0],source:`${c.source}, held at 0 by the menu`,status:c.status}),this.status=c.status,c}}const VM=500,yl=.2;function WM(i){const t=[];return i.oneWay?(Math.abs(i.max-i.min)<yl&&t.push(`the ends are only ${Math.abs(i.max-i.min).toFixed(3)} apart: set them again at the stick's stops`),t):(i.min<i.center&&i.center<i.max||i.max<i.center&&i.center<i.min||t.push("the centre is not between the two ends: set the ends and the centre again"),Math.abs(i.max-i.center)<yl&&t.push(`the high end is only ${Math.abs(i.max-i.center).toFixed(3)} from the centre`),Math.abs(i.center-i.min)<yl&&t.push(`the low end is only ${Math.abs(i.center-i.min).toFixed(3)} from the centre`),t)}function XM(i){const t=i.reduce((e,n)=>e+n,0)/i.length;return{mean:t,noise:i.reduce((e,n)=>Math.max(e,Math.abs(n-t)),0)}}const qM={left:"Left drive (channel 1)",right:"Right drive (channel 2)",weapon:"Weapon (channel 3)",throttle:"Throttle (arcade)",steering:"Steering (arcade)"};class $M{el;input;built="";capture=null;visible=!1;constructor(t,e){this.el=t,this.input=e}toggle(){this.visible=!this.visible,this.el.style.display=this.visible?"block":"none",this.visible||(this.capture=null),this.built=""}update(){if(!this.visible)return;const t=(navigator.getGamepads?.()??[]).filter(r=>!!r),e=this.input.cal,n=t.map(r=>`${r.index}:${r.id}:${r.axes.length}`).join(",")+e.mode+e.pad+e.padId+this.input.status;n!==this.built&&(this.build(t),this.built=n);const s=this.input.pad();if(s){this.sample(s),s.axes.forEach((r,o)=>{const a=this.el.querySelector(`[data-axis="${o}"]`);if(a){const c=Math.max(-1,Math.min(1,r));a.style.left=`${50+Math.min(0,c)*50}%`,a.style.width=`${Math.abs(c)*50}%`}const l=this.el.querySelector(`[data-axisval="${o}"]`);l&&(l.textContent=r.toFixed(3))});for(const r of this.roles()){const o=e.axes[r],a=this.el.querySelector(`[data-out="${r}"]`);a&&(a.textContent=o.axis>=0&&o.axis<s.axes.length?Jf(s.axes[o.axis],o,e.deadband).toFixed(2):"none")}}}roles(){return this.input.cal.mode==="arcade"?["throttle","steering","weapon"]:["left","right","weapon"]}sample(t){const e=this.capture;if(!e||(e.axis<t.axes.length&&e.samples.push(t.axes[e.axis]),performance.now()<e.until)||(this.capture=null,!e.samples.length))return;const n=this.input.cal.axes[e.role];if(n.axis!==e.axis)return;const{mean:s,noise:r}=XM(e.samples);n[e.which]=s,e.which===(n.oneWay?n.reverse?"max":"min":"center")&&(n.noise=r),ea(this.input.cal),this.built=""}build(t){const e=this.input.cal,n=this.input.pad(),s=["<h2>Transmitter setup</h2>"];if(!t.length)s.push("<p>No transmitter seen yet. Plug it in (USB joystick mode) and move a stick; browsers only show a gamepad after an input.</p>");else{const o=n?"":'<option value="" selected>choose the transmitter</option>';s.push(`<label>Gamepad <select data-k="pad">${o}${t.map(a=>`<option value="${a.index}" ${a===n?"selected":""}>${a.index}: ${wl(a.id)}</option>`).join("")}</select></label>`),!n&&e.padId===void 0&&s.push("<p>Only an EdgeTX or OpenTX radio (USB 1209:4F54) is used without being chosen. Choose the transmitter above; until then the keyboard drives.</p>")}const r=this.input.status;if(s.push(`<p>Input: ${r==="lost: failsafe"?"<b>Transmitter lost: failsafe (all channels 0)</b>":r}${e.padId?` · saved transmitter ${wl(e.padId)}`:""}</p>`),s.push(`<p><label>Mixing <select data-k="mode">
      <option value="channels" ${e.mode==="channels"?"selected":""}>Transmitter mixes: axes are ESC channels</option>
      <option value="arcade" ${e.mode==="arcade"?"selected":""}>Throttle and steering, mixed here</option></select></label></p>`),n){s.push("<fieldset><legend>Axes (live)</legend><table>"),n.axes.forEach((o,a)=>s.push(`<tr><td>Axis ${a}</td><td><div class="bar"><div data-axis="${a}"></div><span></span></div></td><td data-axisval="${a}" class="out"></td></tr>`)),s.push("</table></fieldset>");for(const o of this.roles()){const a=e.axes[o];s.push(`<fieldset><legend>${qM[o]}</legend>
          <label>Axis <select data-role="${o}" data-f="axis"><option value="-1">none${o==="weapon"?" (Space toggles)":""}</option>
          ${n.axes.map((l,c)=>`<option value="${c}" ${a.axis===c?"selected":""}>${c}</option>`).join("")}</select></label>
          <label><input type="checkbox" data-role="${o}" data-f="reverse" ${a.reverse?"checked":""}> reverse</label>
          <label><input type="checkbox" data-role="${o}" data-f="oneWay" ${a.oneWay?"checked":""}> one-way</label><br>
          <button data-role="${o}" data-set="min">Set low end</button>
          <button data-role="${o}" data-set="center">Set centre</button>
          <button data-role="${o}" data-set="max">Set high end</button>
          <div>ends ${a.min.toFixed(3)} / ${a.center.toFixed(3)} / ${a.max.toFixed(3)} · noise ${a.noise!==void 0?a.noise.toFixed(4):`not measured (deadband ${e.deadband})`} · output <span class="out" data-out="${o}"></span></div>
          ${WM(a).map(l=>`<div class="warn">Check: ${wl(l)}</div>`).join("")}
          </fieldset>`)}}s.push('<p><button data-k="defaults">Reset to defaults</button> <button data-k="close">Close (C)</button></p>'),this.el.innerHTML=s.join(""),this.el.querySelectorAll("select, input").forEach(o=>o.addEventListener("change",()=>this.onChange(o))),this.el.querySelectorAll("button").forEach(o=>o.addEventListener("click",()=>this.onButton(o)))}onChange(t){const e=this.input.cal;if(t.dataset.k==="pad"){if(t.value==="")return;const n=(navigator.getGamepads?.()??[])[Number(t.value)];if(!n)return;e.pad=n.index,e.padId=n.id}else if(t.dataset.k==="mode")e.mode=t.value;else if(t.dataset.role){const n=e.axes[t.dataset.role],s=t.dataset.f;s==="axis"?(n.axis=Number(t.value),delete n.noise):(s==="reverse"||s==="oneWay")&&(n[s]=t.checked)}ea(e),this.built=""}onButton(t){const e=this.input.cal;if(t.dataset.k==="close"){this.toggle();return}if(t.dataset.k==="defaults"){this.input.cal=Nc(),ea(this.input.cal),this.built="";return}const n=this.input.pad(),s=t.dataset.role;if(!n||!s)return;const r=e.axes[s];r.axis<0||r.axis>=n.axes.length||(this.capture={role:s,which:t.dataset.set,axis:r.axis,until:performance.now()+VM,samples:[]})}}const wl=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Er=un.sweepSides,YM=.001,sd=[24,64],KM=3e-4,ZM=64,rd=.001,JM=un.sweepSolidShare,Tr=un.sweepOpacityStep,QM={gamma:un.sweepOpacityGamma};function jM(i,t,e=QM){const n=t.clone().normalize(),s=new H(1,0,0).cross(n).lengthSq()>1e-6?new H(1,0,0):new H(0,1,0);s.sub(n.clone().multiplyScalar(s.dot(n))).normalize();const r=n.clone().cross(s),o=[],a=[],l=[];let c=0;const d=new H;if(i.forEach((G,Y)=>{const K=G.geometry,pt=K.getAttribute("position"),j=K.getAttribute("color"),_t=K.getIndex(),Rt=G.material.uniforms?.uColor?.value??new Jt(1,1,1),xt=_t?_t.count:pt.count;for(let Bt=0;Bt+2<xt;Bt+=3){let kt=0,$t=0,It=0;for(let xe=0;xe<3;xe++){const re=_t?_t.getX(Bt+xe):Bt+xe;d.fromBufferAttribute(pt,re);const we=d.dot(s),me=d.dot(r);o.push(we,me,d.dot(n)),c=Math.max(c,Math.hypot(we,me)),j?(kt+=j.getX(re)/3,$t+=j.getY(re)/3,It+=j.getZ(re)/3):(kt+=1/3,$t+=1/3,It+=1/3)}a.push(kt*Rt.r,$t*Rt.g,It*Rt.b),l.push(Y)}}),!o.length||c<=0)return null;const u=Math.min(sd[1],Math.max(sd[0],Math.round(c/YM))),h=[],f=[],m=[],x=[];for(let G=0;G<u;G++){const Y=(G+.5)/u*c,K=Math.max(16,Math.round(2*Math.PI*Y/(c/u)));for(let pt=0;pt<K;pt++){const j=(pt+.5+1234e-7*(G+1))/K*2*Math.PI;h.push(Y*Math.cos(j)),f.push(Y*Math.sin(j)),m.push(G)}x.push(K)}const p=64,g=2*c/p,S=G=>Math.min(p-1,Math.max(0,Math.floor((G+c)/g))),E=Array.from({length:p*p},()=>[]);h.forEach((G,Y)=>E[S(f[Y])*p+S(G)].push(Y));const _=new Array(h.length);for(let G=0;G<o.length/9;G++){const Y=9*G,[K,pt,j,_t,Rt,xt,Bt,kt,$t]=o.slice(Y,Y+9),It=(_t-K)*(kt-pt)-(Rt-pt)*(Bt-K);if(Math.abs(It)<1e-12)continue;const xe=It>0?-1:1,re=S(Math.min(K,_t,Bt)),we=S(Math.max(K,_t,Bt)),me=S(Math.min(pt,Rt,kt)),Re=S(Math.max(pt,Rt,kt));for(let F=me;F<=Re;F++)for(let qt=re;qt<=we;qt++)for(const Yt of E[F*p+qt]){const ee=h[Yt],ct=f[Yt],ae=((_t-ee)*(kt-ct)-(Rt-ct)*(Bt-ee))/It,Ht=((Bt-ee)*(pt-ct)-(kt-ct)*(K-ee))/It,Vt=1-ae-Ht;ae<0||Ht<0||Vt<0||(_[Yt]??=[]).push(ae*j+Ht*xt+Vt*$t,xe,G)}}const M=G=>{const Y=new Map;for(let j=0;j<G.length;j+=3){const _t=l[G[j+2]],Rt=Y.get(_t);Rt?Rt.push(j):Y.set(_t,[j])}const K=[];for(const j of Y.values()){j.sort(($t,It)=>G[$t]-G[It]);const _t=[];let Rt=0,xt=0,Bt=0;for(const $t of j){const It=Rt;Rt+=G[$t+1],It===0&&Rt!==0?(xt=G[$t],Bt=G[$t+2]):It!==0&&Rt===0&&_t.push([xt,G[$t],Bt])}if(Rt===0){K.push(..._t);continue}let kt=0;for(;kt+1<j.length;kt+=2)K.push([G[j[kt]],G[j[kt+1]],G[j[kt]+2]]);if(kt<j.length){const $t=G[j[kt]];K.push([$t-rd/2,$t+rd/2,G[j[kt]+2]])}}K.sort((j,_t)=>j[0]-_t[0]);const pt=[];for(const j of K){const _t=pt[pt.length-1];_t&&j[0]<=_t[1]?_t[1]=Math.max(_t[1],j[1]):pt.push([...j])}return pt},w=Array.from(_,G=>G?M(G):[]),v=w.flatMap(G=>G.flatMap(([Y,K])=>[Y,K])).sort((G,Y)=>G-Y);if(v.length<2)return null;let y=[];const R=G=>{let Y=0,K=y.length-1;for(;Y<K;){const pt=Y+K+1>>1;y[pt].lo<=G?Y=pt:K=pt-1}return Y};for(let G=KM;;G*=1.5){y=[];for(const Y of v){const K=y[y.length-1];K&&Y-K.lo<=G?(K.hi=Y,K.sum+=Y,K.n++):y.push({lo:Y,hi:Y,sum:Y,n:1,split:!1})}for(const Y of w)for(const[K,pt]of Y){const j=R(K);j===R(pt)&&(y[j].split=!0)}if(y.reduce((Y,K)=>Y+(K.split?2:1),0)<=ZM+1)break}const A=[],D=[],L=[];for(const G of y)D.push(A.length),G.split?A.push(G.lo,G.hi):A.push(G.sum/G.n),L.push(A.length-1);const I=A.length-1;if(I<1)return null;const C=new Float64Array(u*I),z=new Float64Array(3*u*I);w.forEach((G,Y)=>{const K=m[Y];for(const[pt,j,_t]of G)for(let Rt=D[R(pt)];Rt<L[R(j)];Rt++){const xt=K*I+Rt;C[xt]++,z[3*xt]+=a[3*_t],z[3*xt+1]+=a[3*_t+1],z[3*xt+2]+=a[3*_t+2]}});const U=(G,Y)=>{if(G<0||G>=u||Y<0||Y>=I)return 0;const K=Math.min(1,C[G*I+Y]/x[G]);if(K>=JM)return 1;if(K<Tr/2)return 0;const pt=1-Math.pow(1-K,e.gamma);return Math.min(1-Tr/2,Math.max(Tr,Math.round(pt/Tr)*Tr))},k=(G,Y)=>{const K=G*I+Y,pt=C[K]||1;return[z[3*K]/pt,z[3*K+1]/pt,z[3*K+2]/pt]},Z=(G,Y)=>1-Math.sqrt((1-G)/(1-Y)),B=[],W=[],et=(G,Y,K,pt,j,_t,Rt,xt,Bt,kt)=>{const $t=U(G,Y),It=U(K,pt);if($t===It)return null;const xe=$t>It,[re,we]=xe?[G,Y]:[K,pt],me=Math.max($t,It),Re=Math.min($t,It),F=xe?Bt:-Bt,qt=xe?kt:-kt;if(me<1)return{blur:[j,_t,Rt,xt,F,qt,Z(me,Re),...k(re,we)]};const Yt=[j,_t,Rt,xt,F,qt,1,...k(re,we)];if(Re===0)return{solid:Yt};const[ee,ct]=xe?[K,pt]:[G,Y];return{solid:Yt,blur:[j,_t,Rt,xt,F,qt,Z(Re,0),...k(ee,ct)]}},at=(G,Y)=>{let K=null,pt=0;for(const j of G){if(K&&j&&K[4]===j[4]&&K[5]===j[5]&&K[6]===j[6]&&K[2]===j[0]&&K[3]===j[1]&&Math.max(Math.abs(K[7]-j[7]),Math.abs(K[8]-j[8]),Math.abs(K[9]-j[9]))<.03){for(let _t=7;_t<10;_t++)K[_t]=(K[_t]*pt+j[_t])/(pt+1);K[2]=j[2],K[3]=j[3],pt++;continue}K&&Y.push(K),K=j?[...j]:null,pt=1}K&&Y.push(K)},At=G=>{at(G.map(Y=>Y?.solid),B),at(G.map(Y=>Y?.blur),W)},$=G=>G/u*c,ht=G=>A[G];for(let G=0;G<u;G++)At(Array.from({length:I},(Y,K)=>et(G,K,G+1,K,$(G+1),ht(K),$(G+1),ht(K+1),1,0)));for(let G=-1;G<I;G++)At(Array.from({length:u},(Y,K)=>et(K,G,K,G+1,$(K),ht(G+1),$(K+1),ht(G+1),0,1)));const lt=(G,Y)=>{if(!G.length)return null;const K=[],pt=[],j=[],_t=[],Rt=[],xt=(kt,$t,It)=>s.clone().multiplyScalar(kt*Math.cos(It)).addScaledVector(r,kt*Math.sin(It)).addScaledVector(n,$t);for(const[kt,$t,It,xe,re,we,me,Re,F,qt]of G){if(Math.abs(kt-It)+Math.abs($t-xe)<1e-9||kt<1e-9&&It<1e-9)continue;const Yt=K.length/3;for(let Vt=0;Vt<=Er;Vt++){const P=Vt/Er*2*Math.PI,b=xt(re,we,P);for(const[V,ut]of[[kt,$t],[It,xe]]){const ot=xt(V,ut,P);K.push(ot.x,ot.y,ot.z),pt.push(b.x,b.y,b.z),j.push(Re,F,qt),_t.push(me)}}const ee=xt(kt,$t,0),ct=xt(It,xe,0),ae=xt(It,xe,2*Math.PI/Er),Ht=ct.clone().sub(ee).cross(ae.clone().sub(ee)).dot(xt(re,we,Math.PI/Er))<0;for(let Vt=0;Vt<Er;Vt++){const P=Yt+2*Vt,b=P+1,V=P+3,ut=P+2;Ht?Rt.push(P,V,b,P,ut,V):Rt.push(P,b,V,P,V,ut)}}if(!Rt.length)return null;const Bt=new fn;return Bt.setAttribute("position",new We(K,3)),Bt.setAttribute("normal",new We(pt,3)),Bt.setAttribute("color",new We(j,3)),Y&&Bt.setAttribute("aAlpha",new We(_t,1)),Bt.setIndex(Rt),Bt};return{solid:lt(B,!1),blur:lt(W,!0)}}function ty(i){const t=ey(i,new Pf);return[t,yn(i,t)]}function ey(i,t){let e=t.sub(t.v(1,0,0),t.scale(i,i.x));return xn(e)<1e-6&&(e=t.sub(t.v(0,1,0),t.scale(i,i.y))),t.normalize(e)}const te=(i,t)=>i.from+t*i.plus;function pe(i){if(!Number.isFinite(i))throw new Error(`a shader cannot take ${i}`);const t=String(i);return/[.e]/.test(t)?t:`${t}.0`}const na=i=>i.map(pe).join(", "),De={uSky:{value:new Jt(.32,.33,.38)},uGround:{value:new Jt(.12,.11,.12)},uDirDir:{value:[new H(0,0,-1),new H(0,0,-1)]},uDirCol:{value:[new Jt(0,0,0),new Jt(0,0,0)]},uPtPos:{value:[0,1,2,3].map(()=>new H)},uPtCol:{value:[0,1,2,3].map(()=>new Jt(0,0,0))},uPtRange:{value:[1,1,1,1]},uFogCol:{value:new Jt(.05,.04,.07)},uFogNear:{value:4},uFogFar:{value:14},uEnv:{value:null},uPaintMap:{value:null},uBands:{value:0},uAoAmt:{value:Si.aoAmount},uAoTint:{value:new Jt(...Si.aoTint)}},ny=`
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
}`,iy=`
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
  texels = clamp((across - ${pe(Si.texelFadeStart)}) / ${pe(Si.texelFadeRange)}, 0.0, 1.0);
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
  if (turn > ${pe(Si.normalMaxTurn)}) dN *= ${pe(Si.normalMaxTurn)} / turn;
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
  base.rgb *= mix(1.0, mix(${pe(Si.paintFarLevel)}, texture2D(uPaintMap, (cell + 0.5) / 64.0).r, texels), uPaint);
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
  vec3 L = amb * open * mix(uAoTint, vec3(1.0), open) + dif * mix(1.0, open, ${pe(Si.lampShadeShare)});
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
}`,od=(i,t)=>Array.isArray(i)?new Jt(...i):new Jt(i??t);function Ge(i={}){const t={};if(i.map&&(t.PS2_MAP=""),i.env&&(t.PS2_ENV=""),i.ao&&(t.PS2_AO=""),i.vertexAlpha&&(t.PS2_VALPHA=""),i.cutaway&&(t.PS2_CUTAWAY=""),i.texel!==void 0&&(t.PS2_TEXEL=""),i.texel==="map"){if(!i.map)throw new Error('texel: "map" needs a map');t.PS2_TEXEL_MAP=""}const e=i.blending??Oi,n=i.opacity??1,s=i.map?.image;return new Rn({vertexShader:ny,fragmentShader:iy,defines:t,vertexColors:i.vertexColors??!1,transparent:n<1||e!==Oi||!!i.vertexAlpha,blending:e,side:i.side??ki,depthWrite:i.depthWrite??(n>=1&&e===Oi&&!i.vertexAlpha),uniforms:{...De,uColor:{value:od(i.color,16777215)},uEmissive:{value:od(i.emissive,0)},uMap:{value:i.map??null},uMapSize:{value:new zt(s?.width??1,s?.height??1)},uUvScale:{value:new zt(...i.uvScale??[1,1])},uTexel:{value:typeof i.texel=="number"?i.texel:1},uPaint:{value:i.paint??0},uEnvAmt:{value:i.env??0},uEnvTint:{value:i.envTint??1},uSpec:{value:i.spec??0},uShin:{value:i.shininess??Si.defaultShininess},uLit:{value:i.lit===!1?0:1},uFog:{value:i.fog===!1?0:1},uOpacity:{value:n},uCutAxis:{value:new zt(...i.cutaway??[0,0])}}})}const ia=1,Uc=2;function sy(i,t){i.traverse(e=>e.layers.enable(t))}const ry="varying float vInv; void main() { vec4 v = modelViewMatrix * vec4(position, 1.0); vInv = 1.0 / max(-v.z, 1e-4); gl_Position = projectionMatrix * v; }",ad=i=>new Rn({vertexShader:ry,fragmentShader:"uniform float uRobot; varying float vInv; void main() { gl_FragColor = vec4(vInv, uRobot, 0.0, 1.0); }",uniforms:{uRobot:{value:i}},side:Sn,userData:{outlineRobot:i>0}}),oy=un.outlineFadeCutoff;function ay(i,t){const e=(n,s)=>{if(!n.userData.outlineRobot)return;const r=n.uniforms.uRobot,o=s>=oy;n.colorWrite=o,n.depthWrite=o,r.value!==s&&(r.value=s,n.uniformsNeedUpdate=!0)};i.onBeforeRender=(n,s,r,o,a)=>e(a,t()),i.onAfterRender=(n,s,r,o,a)=>e(a,1)}class ly{width=1.5;target=new An(1,1,{type:Qn,depthBuffer:!0,minFilter:_e,magFilter:_e,generateMipmaps:!1});robot=ad(1);occluder=ad(0);clear=new Jt(0,0,0);keepClear=new Jt;setSize(t,e){this.target.setSize(t,e)}render(t,e,n){const s=e.background,r=e.overrideMaterial,o=n.layers.mask,a=t.autoClear,l=t.getClearAlpha();t.getClearColor(this.keepClear),e.background=null,t.setRenderTarget(this.target),t.setClearColor(this.clear,1),t.clear(),t.autoClear=!1,e.overrideMaterial=this.occluder,n.layers.set(Uc),t.render(e,n),e.overrideMaterial=this.robot,n.layers.set(ia),t.render(e,n),t.autoClear=a,n.layers.mask=o,e.overrideMaterial=r,e.background=s,t.setClearColor(this.keepClear,l)}}const cy=`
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
        if (n.g > 0.0 && dn < dHere - (${pe(is.outlineDepthGap)} + ${pe(is.outlineDepthGapPerMetre)} * dn)) { hit += k == 1 ? 1.0 : ${pe(is.outlineOuterRingWeight)}; g = max(g, n.g); }
      }
    }
    // as strong as the strongest line beside it (a fading part's is faint)
    return clamp(hit / ${pe(is.outlineHitsForFull)}, 0.0, 1.0) * g;
  }`;function ar(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ti(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]}function _s(i,t){const e=i.getContext("2d"),n=e.getImageData(0,0,i.width,i.height),s=n.data,r=new Map;for(let h=0;h<s.length;h+=4){const f=s[h]>>3<<10|s[h+1]>>3<<5|s[h+2]>>3;r.set(f,(r.get(f)??0)+1)}const o=[...r.entries()].sort((h,f)=>f[1]-h[1]).map(([h])=>[h>>10<<3|4,(h>>5&31)<<3|4,(h&31)<<3|4]),a=[];for(const h of Q.colourTableGaps)for(const f of o){if(a.length>=t)break;a.every(m=>Math.abs(m[0]-f[0])+Math.abs(m[1]-f[1])+Math.abs(m[2]-f[2])>h)&&a.push(f)}const l=new Map,[c,d,u]=Q.colourTableWeights;for(let h=0;h<s.length;h+=4){const f=s[h]>>3<<10|s[h+1]>>3<<5|s[h+2]>>3;let m=l.get(f);if(!m){let x=1/0;for(const p of a){const g=(p[0]-s[h])**2*c+(p[1]-s[h+1])**2*d+(p[2]-s[h+2])**2*u;g<x&&(x=g,m=p)}l.set(f,m)}s[h]=m[0],s[h+1]=m[1],s[h+2]=m[2]}e.putImageData(n,0,0)}function eo(i,t,e){const[n,s]=Ti(t,e);return s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(i,0,0,t,e),n}function Gi(i,t=!1,e=!0){const n=new Qc(i);return n.colorSpace=qn,n.wrapS=n.wrapT=t?ha:ii,n.magFilter=_e,n.minFilter=e?Mi:_e,n.generateMipmaps=e,n.anisotropy=1,n}const Ur=(i,t)=>`rgba(${[1,3,5].map(e=>Number.parseInt(i.slice(e,e+2),16)).join()},${t})`,hy=i=>i.replace(/[^,]*\)$/,"0)");function uy(){const t=ar(Q.hallFloorSeed),[e,n]=Ti(256,256);n.fillStyle=Q.hallFloorColour,n.fillRect(0,0,256,256);for(let r=0;r<Q.hallFloorBlotches;r++){const o=t()*256,a=t()*256,l=te(Q.hallFloorBlotchRadius,t());n.fillStyle=t()<.5?`rgba(255,255,255,${te(Q.hallFloorLightBlotchAlpha,t())})`:`rgba(0,0,0,${te(Q.hallFloorDarkBlotchAlpha,t())})`;for(const[c,d]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]])n.beginPath(),n.ellipse(o+c,a+d,l,l*te(Q.hallFloorBlotchAspect,t()),t()*Math.PI,0,Math.PI*2),n.fill()}for(let r=0;r<Q.hallFloorSpeckles;r++)n.fillStyle=t()<.5?`rgba(255,255,255,${Q.hallFloorLightSpeckleAlpha})`:`rgba(0,0,0,${Q.hallFloorDarkSpeckleAlpha})`,n.fillRect(Math.floor(t()*256),Math.floor(t()*256),1,1);n.fillStyle=`rgba(0,0,0,${Q.hallFloorJointAlpha})`,n.fillRect(0,0,256,Q.hallFloorJointWidth),n.fillRect(0,0,Q.hallFloorJointWidth,256);const s=eo(e,Q.hallFloorTexels,Q.hallFloorTexels);return _s(s,Q.hallFloorColours),Gi(s,!0)}function dy(i){const e=512/i,n=ar(Q.cageFloorSeed),[s,r]=Ti(512,512);r.fillStyle=Q.cageFloorColour,r.fillRect(0,0,512,512);for(let u=0;u<Q.rollerMarks;u++){const h=n()*512,f=n()*512,m=te(Q.rollerMarkRadius,n());r.fillStyle=n()<.5?`rgba(255,255,255,${te(Q.rollerMarkLightAlpha,n())})`:Ur(Q.rollerMarkDarkColour,te(Q.rollerMarkDarkAlpha,n())),r.beginPath(),r.ellipse(h,f,m,m*te(Q.rollerMarkAspect,n()),n()*Math.PI,0,Math.PI*2),r.fill()}const o=(u,h,f,m,x)=>{const p=Q.startCornerLeg*e;r.fillStyle=x,r.beginPath(),r.moveTo(u,h),r.lineTo(u+f*p,h),r.lineTo(u,h+m*p),r.closePath(),r.fill()};o(0,512,1,-1,Q.startCornerBlue),o(512,0,-1,1,Q.startCornerRed);for(let u=0;u<Q.paintWearSpots;u++)r.fillStyle=Ur(Q.cageFloorColour,te(Q.paintWearAlpha,n())),r.fillRect(n()*512,n()*512,te(Q.paintWearWidth,n()),te(Q.paintWearHeight,n()));r.lineCap="round";const a=Q.tyreScuffMargin,l=1-2*a;for(let u=0;u<Q.tyreScuffs;u++){r.strokeStyle=Ur(Q.tyreScuffColour,te(Q.tyreScuffAlpha,n())),r.lineWidth=te(Q.tyreScuffWidth,n());const h=512*(a+l*n()),f=512*(a+l*n()),m=te(Q.tyreScuffRadius,n()),x=n()*Math.PI*2;r.beginPath(),r.arc(h,f,m,x,x+Q.tyreScuffArc.from+n()*Q.tyreScuffArc.plus),r.stroke()}for(let u=0;u<Q.gouges;u++){const h=n()<Q.gougeMiddleShare?Q.gougeMiddleSpread:Q.gougeWideSpread,f=512/2+(n()*2-1)*h*512,m=512/2+(n()*2-1)*h*512,x=te(Q.gougeLength,n()),p=n()*Math.PI,g=te(Q.gougeWidth,n());r.save(),r.translate(f,m),r.rotate(p);const S=(E,_)=>{r.beginPath(),r.moveTo(-E/2,0),r.lineTo(-E/6,-_/2),r.lineTo(E/2,0),r.lineTo(-E/6,_/2),r.closePath(),r.fill()};r.fillStyle=Q.gougeLipColour,S(x+Q.gougeLipMargin[0],g+Q.gougeLipMargin[1]),r.fillStyle=Q.gougeWoodColours[n()<.5?0:1],S(x,g),r.restore()}for(let u=0;u<Q.chips;u++)r.fillStyle=Q.chipColours[n()<.5?0:1],r.fillRect(n()*512,n()*512,1,1);r.fillStyle=Q.seamColour,r.fillRect(512/2-1,0,Q.seamWidth,512);const c=Q.edgeGrimeReach*e;for(const[u,h,f,m]of[[0,0,c,0],[512,0,512-c,0],[0,0,0,c],[0,512,0,512-c]]){const x=r.createLinearGradient(u,h,f,m);x.addColorStop(0,Q.edgeGrimeColour),x.addColorStop(1,hy(Q.edgeGrimeColour)),r.fillStyle=x,r.fillRect(0,0,512,512)}const d=eo(s,Q.cageFloorTexels,Q.cageFloorTexels);return _s(d,Q.cageFloorColours),Gi(d)}function fy(){const e=ar(Q.woodSeed),[n,s]=Ti(256,32);s.fillStyle=Q.woodColour,s.fillRect(0,0,256,32);for(let o=0;o<Q.woodGrainLines;o++){s.strokeStyle=Ur(Q.woodGrainColours[e()<.5?0:1],te(Q.woodGrainAlpha,e())),s.lineWidth=te(Q.woodGrainWidth,e());const a=e()*32;s.beginPath(),s.moveTo(0,a);for(let l=0;l<=256;l+=16)s.lineTo(l,a+Math.sin(l*Q.woodGrainWaveRate+o)*Q.woodGrainWave+(e()-.5));s.stroke()}for(let o=0;o<Q.woodDents;o++)s.fillStyle=Q.woodDentColours[e()<.5?0:1],s.fillRect(e()*256,e()*32,te(Q.woodDentLength,e()),te(Q.woodDentHeight,e()));const r=eo(n,Q.woodTexels[0],Q.woodTexels[1]);return _s(r,Q.woodColours),Gi(r,!0)}function py(){const[i,t]=Ti(64,16),e=Q.treadGrooveWidth;t.fillStyle=Q.treadColour,t.fillRect(0,0,64,16);for(let n=0;n<64;n+=Q.treadRibPitch)t.fillStyle=Q.treadGrooveColour,t.fillRect(n,0,e,16),t.fillStyle=Q.treadEdgeColour,t.fillRect(n+e,0,1,16);return _s(i,Q.treadColours),Gi(i,!0,!1)}function my(i){const[n,s]=Ti(64,64);s.fillStyle=Q.wheelWallColour,s.fillRect(0,0,64,64);const r=i*32,o=Q.hubHighlightOffset,a=s.createRadialGradient(32-r*o,32-r*o,1,32,32,r);a.addColorStop(0,Q.hubColours[0]),a.addColorStop(1,Q.hubColours[1]),s.fillStyle=a,s.beginPath(),s.arc(32,32,r,0,Math.PI*2),s.fill(),s.fillStyle=Q.hubHoleColour;for(let c=0;c<Q.hubHoles;c++){const d=c/Q.hubHoles*Math.PI*2;s.beginPath(),s.arc(32+Math.cos(d)*r*Q.hubHoleRing,32+Math.sin(d)*r*Q.hubHoleRing,r*Q.hubHoleSize,0,Math.PI*2),s.fill()}s.fillStyle=Q.hubNutColour,s.beginPath(),s.arc(32,32,r*Q.hubNutSize,0,Math.PI*2),s.fill(),s.fillStyle=Q.hubBoreColour,s.beginPath(),s.arc(32,32,r*Q.hubBoreSize,0,Math.PI*2),s.fill();const l=eo(n,Q.wheelFaceTexels,Q.wheelFaceTexels);return _s(l,Q.wheelFaceColours),Gi(l,!1,!1)}function gy(){const e=ar(Q.reflectionSeed),[n,s]=Ti(128,128),r=s.createLinearGradient(0,0,0,128);[Q.reflectionSkyTop,Q.reflectionUpperHall,Q.reflectionHorizon,Q.reflectionFloorFar,Q.reflectionFloorNear].forEach((f,m)=>r.addColorStop(Q.reflectionStops[m],f)),s.fillStyle=r,s.fillRect(0,0,128,128);const a=(f,m,x,p)=>{const g=s.createRadialGradient(f,m,0,f,m,x);g.addColorStop(0,p),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(0,0,128,128)};a(...Q.reflectionMagentaAt,Q.reflectionMagenta),a(...Q.reflectionCyanAt,Q.reflectionCyan);const l=Q.reflectionTubeEndInset,c=Q.reflectionTubeHeight,[d,u]=Q.reflectionTubeHaloMargin;for(let f=0;f<Q.reflectionTubes;f++){const m=Q.reflectionTubeTop+f*Q.reflectionTubePitch+e()*Q.reflectionTubeJitter,x=te(l,e()),p=128-l.from-e()*l.plus;s.fillStyle=`rgba(255,255,255,${Q.reflectionTubeBrightness})`,s.fillRect(x,m,p-x,c),s.fillStyle=`rgba(255,255,255,${Q.reflectionTubeHalo})`,s.fillRect(x-d,m-u,p-x+2*d,c+2*u)}const h=s.createRadialGradient(64,64,64*Q.reflectionRimStart,64,64,64);return h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,`rgba(0,0,0,${Q.reflectionRimDark})`),s.fillStyle=h,s.fillRect(0,0,128,128),_s(n,Q.reflectionColours),Gi(n,!1,!1)}function vy(){const t=ar(Q.paintSeed),[e,n]=Ti(256,256);n.fillStyle=Q.paintBase,n.fillRect(0,0,256,256);for(let a=0;a<Q.paintBlotches;a++){const l=t()*256,c=t()*256,d=te(Q.paintBlotchRadius,t()),u=t()<Q.paintDarkShare;for(const[h,f]of[[0,0],[256,0],[-256,0],[0,256],[0,-256]]){const m=n.createRadialGradient(l+h,c+f,0,l+h,c+f,d);m.addColorStop(0,u?Q.paintDarkBlotch:Q.paintLightBlotch),m.addColorStop(1,Ur(Q.paintBase,0)),n.fillStyle=m,n.fillRect(l+h-d,c+f-d,2*d,2*d)}}const s=eo(e,64,64),r=s.getContext("2d"),o=r.getImageData(0,0,64,64);for(let a=0;a<4096;a++){const l=Math.max(0,Math.min(255,o.data[a*4]+(t()-.5)*Q.paintWobble));o.data.set([l,l,l,255],a*4)}return r.putImageData(o,0,0),Gi(s,!0,!1)}function _y(){const t=ar(Q.polySeed),[e,n]=Ti(128,128);n.fillStyle="#000",n.fillRect(0,0,128,128);for(let s=0;s<Q.polyScratches;s++){n.strokeStyle=`rgba(255,255,255,${te(Q.polyScratchAlpha,t())})`,n.lineWidth=Q.polyScratchWidth;const r=t()*128,o=t()*128,a=t()*Math.PI,l=te(Q.polyScratchLength,t());n.beginPath(),n.moveTo(r,o),n.lineTo(r+Math.cos(a)*l,o+Math.sin(a)*l),n.stroke()}return _s(e,Q.polyColours),Gi(e,!0)}var xy=["whopper","crawlspace","trapdoor"];function ld(i,t={x:0,y:0,z:0}){const e=[];for(const s of i.faces)for(let r=1;r+1<s.length;r++)for(const o of[s[0],s[r],s[r+1]]){const a=i.verts[o];e.push(a.x-t.x,a.y-t.y,a.z-t.z)}const n=new fn;return n.setAttribute("position",new We(e,3)),n.computeVertexNormals(),n}const Sy={steel:Ae.steelColour,titanium:Ae.titaniumColour,uhmw:Ae.uhmwColour};function bl(i,t={}){const e={...t,texel:Ae.robotTexel,paint:Ae.robotPaint};switch(i){case"steel":return Ge({...e,env:Ae.steelReflection,envTint:Ae.steelReflectionTint,spec:Ae.steelShine,shininess:Ae.steelShineTightness});case"aluminium":case"titanium":return Ge({...e,env:Ae.lightMetalReflection,envTint:Ae.lightMetalReflectionTint,spec:Ae.lightMetalShine,shininess:Ae.lightMetalShineTightness});default:return Ge({...e,color:t.vertexColors?Ae.cadPlasticTint:t.color,spec:Ae.plasticShine,shininess:Ae.plasticShineTightness})}}let cd=null;const El=new Map;function hd(i,t,e,n){cd??=py();const s=Math.round(Math.min(1,e/i)*20)/20;El.has(s)||El.set(s,my(s));const r=Ge({map:cd,uvScale:[Ae.treadRepeats,1],texel:"map",spec:Ae.treadShine,shininess:Ae.treadShineTightness}),o=Ge({map:El.get(s),texel:"map",spec:Ae.wheelFaceShine,shininess:Ae.wheelFaceShineTightness,env:Ae.wheelFaceReflection,envTint:Ae.wheelFaceReflectionTint}),a=new Ce(new jc(i,i,t,16,1),[r,o,o]);a.quaternion.setFromUnitVectors(new H(0,1,0),n);const l=new Ze;return l.add(a),l}const kn=i=>new H(i.x,i.y,i.z),My=0,yy=2,wy=3;class by{group=new Nn;hullView=new Nn;cadView=null;onCad=null;pivots=[];sweeps=[];robot;showHulls=!1;constructor(t,e,n="",s){this.robot=t;const r=t.spec;this.group.add(this.hullView),(r.hulls??[]).forEach(o=>{const a=o.paint??(o.weapon?Ae.weaponColour:o.material==="tpu"||o.material==="aluminium"?e:Sy[o.material]??Ae.otherColour),l=bl(o.weapon?"steel":o.material,{color:a});if(o.rotor===void 0||o.rotor<0){this.hullView.add(new Ce(ld(o.hull),l));return}const c=t.body.rotors[o.rotor],d=new Ze;d.position.copy(kn(c.center)),d.add(new Ce(ld(o.hull,c.center),l)),this.hullView.add(d),this.pivots.push({obj:d,rotor:o.rotor,axis:kn(c.axis).normalize(),base:new Tn})});for(const o of r.wheels){const a=t.body.rotors[o.rotor],l=kn(a.axis).normalize(),c=hd(o.radius,o.width,Ae.wheelHubShare*o.radius,l);c.position.copy(kn(o.center)),this.hullView.add(c),this.pivots.push({obj:c,rotor:o.rotor,axis:l,base:new Tn})}this.addSweep(this.hullView,this.pivots),this.onRobotLayer(),n&&s&&xy.includes(n)&&this.loadCad(n,s,"look"),this.sync()}setShowHulls(t){this.showHulls=t,this.hullView.visible=t||!this.cadView,this.cadView&&(this.cadView.visible=!t)}async loadCad(t,e,n){const s=await fetch(`/RoborSim2-play/${n}/${t}.bin`);if(!s.ok||!(s.headers.get("content-type")??"").includes("octet"))return;const r=await s.arrayBuffer(),o=new DataView(r).getUint32(0,!0),a=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,o))),l=4+o,c=this.robot.spec,d=this.robot.body,u=new Nn,h=this.pivots.length,f=(a.version??1)>=2,m=new Map,x=p=>(m.has(p)||m.set(p,bl(p,{vertexColors:!0,ao:f})),m.get(p));for(const p of a.groups){const g=new fn,S=new Float32Array(r,l+p.position,3*p.vertices).slice();for(let R=0;R<S.length;R+=3)S[R]-=e.x,S[R+1]-=e.y,S[R+2]-=e.z;if(g.setAttribute("position",new Ve(S,3)),g.setAttribute("normal",new Ve(new Int8Array(r,l+p.normal,3*p.vertices),3,!0)),f){const R=new af(new Uint8Array(r,l+p.color,4*p.vertices),4);g.setAttribute("color",new js(R,3,0,!0)),g.setAttribute("aAo",new js(R,1,3,!0))}else g.setAttribute("color",new Ve(new Uint8Array(r,l+p.color,3*p.vertices),3,!0));g.setIndex(new Ve(new Uint32Array(r,l+p.index,3*p.triangles),1));const E=p.name==="weapon"&&!!c.weapon,_=new Ce(g,E?bl(p.material??"aluminium",{vertexColors:!0,ao:f}):x(p.material??"aluminium"));if(p.name==="chassis"){u.add(_);continue}let M,w,v=new Tn;if(E&&c.weapon){w=c.weapon.rotor,M=d.rotors[w].center;const R=kn(d.rotors[w].axis).normalize(),A=new H(a.toothTip[0]-e.x-M.x,a.toothTip[1]-e.y-M.y,a.toothTip[2]-e.z-M.z),D=Ey(this.robot,w);if(D){const L=U=>U.clone().sub(R.clone().multiplyScalar(U.dot(R))).normalize(),I=L(A),C=L(D),z=Math.atan2(I.clone().cross(C).dot(R),I.dot(C));v=new Tn().setFromAxisAngle(R,z)}}else{u.add(_);continue}g.translate(-M.x,-M.y,-M.z);const y=new Ze;y.position.copy(kn(M)),y.add(_),u.add(y),this.pivots.push({obj:y,rotor:w,axis:kn(d.rotors[w].axis).normalize(),base:v})}for(const p of c.wheels){const g=kn(d.rotors[p.rotor].axis).normalize(),S=hd(p.radius,p.width,a.hubRadius??Ae.wheelHubShare*p.radius,g);S.position.copy(kn(p.center)),u.add(S),this.pivots.push({obj:S,rotor:p.rotor,axis:g,base:new Tn})}this.addSweep(u,this.pivots.slice(h)),this.cadView=u,this.group.add(u),this.onRobotLayer(),this.setShowHulls(this.showHulls),this.sync(),this.onCad?.()}onRobotLayer(){sy(this.group,ia);for(const t of this.sweeps){t.mesh?.layers.disable(ia);for(const e of t.depth)e.layers.disable(ia)}}addSweep(t,e){const n=this.robot.spec.weapon;if(!n)return;const s=e.filter(f=>f.rotor===n.rotor).map(f=>f.obj),r=[];for(const f of s)f.traverse(m=>{m.isMesh&&r.push(m)});const o=this.robot.body.rotors[n.rotor],a=jM(r,kn(o.axis));if(!a||!a.solid&&!a.blur)return;let l=null,c=null,d=null;if(a.blur&&(d=Ge({vertexColors:!0,vertexAlpha:!0,side:Sn,spec:un.blurShine,shininess:un.blurShineTightness,env:un.blurReflection,envTint:un.blurReflectionTint}),d.polygonOffset=!0,d.polygonOffsetFactor=-1,d.polygonOffsetUnits=-4,l=new Ce(a.blur,d),l.renderOrder=My,l.userData.noShadow=!0),a.solid){const f=Ge({vertexColors:!0,spec:un.blurShine,shininess:un.blurShineTightness,env:un.blurReflection,envTint:un.blurReflectionTint});f.polygonOffset=!0,f.polygonOffsetFactor=1,f.polygonOffsetUnits=2,c=new Ce(a.solid,f)}for(const f of[l,c])f&&(f.position.copy(kn(o.center)),f.visible=!1,t.add(f));const u=r.map(f=>{const m=f.material.clone();m.colorWrite=!1,m.depthWrite=!0,m.transparent=!0;const x=new Ce(f.geometry,m);return x.renderOrder=yy,x.visible=!1,x.userData.noShadow=!0,f.add(x),f.renderOrder=wy,x}),h={mesh:l,solid:c,mat:d,rotor:n.rotor,blades:s,parts:r,depth:u,fade:1};for(const f of r)ay(f,()=>h.fade);this.sweeps.push(h)}sync(t=0){const e=this.robot.body;this.group.position.set(e.x.x,e.x.y,e.x.z),this.group.quaternion.set(e.q.x,e.q.y,e.q.z,e.q.w);for(const n of this.pivots)n.obj.quaternion.setFromAxisAngle(n.axis,e.rotors[n.rotor].angle).multiply(n.base);for(const n of this.sweeps){const s=Math.min(1,Math.max(0,(Math.abs(e.rotors[n.rotor].spin)*t/(2*Math.PI)-un.blurStartTurn)/(un.blurFullTurn-un.blurStartTurn))),r=s*s*(3-2*s);n.mat&&(n.mat.uniforms.uOpacity.value=r),n.mesh&&(n.mesh.visible=r>0),n.solid&&(n.solid.visible=r>0);for(const a of n.blades)a.visible=r<1;n.fade=1-r;const o=r>0&&r<1;for(const a of n.parts){const l=a.material;l.uniforms.uOpacity.value=1-r,l.transparent=o,l.depthWrite=!o}for(const a of n.depth)a.visible=o}}}function Ey(i,t){const e=i.spec.weapon;if(!e||e.rotor!==t)return null;const[n,s]=ty(i.body.rotors[t].axis),r=e.phase??0;return new H(n.x,n.y,n.z).multiplyScalar(Math.cos(r)).add(new H(s.x,s.y,s.z).multiplyScalar(Math.sin(r)))}const Qf=new Jt(...Ue.hallColour),ji=Zt.hallFloorHeight;function Ty(i){De.uSky.value.setRGB(...Ue.skyAmbientColour),De.uGround.value.setRGB(...Ue.groundAmbientColour),De.uDirDir.value[0].set(...Ue.keyLightDirection).normalize(),De.uDirCol.value[0].setRGB(...Ue.keyLightColour),De.uDirDir.value[1].set(...Ue.rimLightDirection).normalize(),De.uDirCol.value[1].setRGB(...Ue.rimLightColour);const t=i.wallHeight+Ue.tubeLampAboveRoof;[[-.6,0,t,Ue.tubeLampColour,Ue.tubeLampRange],[Ue.tubeLampX,0,t,Ue.tubeLampColour,Ue.tubeLampRange],[...Ue.magentaLampPosition,Ue.magentaLampColour,Ue.magentaLampRange],[...Ue.cyanLampPosition,Ue.cyanLampColour,Ue.cyanLampRange]].forEach(([n,s,r,o,a],l)=>{De.uPtPos.value[l].set(n,s,r),De.uPtCol.value[l].setRGB(...o),De.uPtRange.value[l]=a}),De.uFogCol.value.copy(Qf),De.uFogNear.value=Ue.fogNear,De.uFogFar.value=Ue.fogFar,De.uEnv.value=gy(),De.uPaintMap.value=vy(),De.uBands.value=Ue.lightBands}const jf=.0254,t0=Zt.frameTube,e0=i=>i.size/2+i.wallThickness+jf+i.wallThickness+t0/2;function Ay(i){const t=new Nn,e=i.size/2,n=i.wallThickness,s=i.wallHeight,r=jf,o=t0,a=e0(i),l=new Ce(new $n(i.size,i.size),Ge({map:dy(i.size),texel:"map",color:Zt.floorTint,spec:Zt.floorShine,shininess:Zt.floorShineTightness}));t.add(l);const c=Ge({map:fy(),texel:"map",color:Zt.skirtTint,uvScale:[2*e/Zt.skirtTextureLength,1],spec:Zt.skirtShine,shininess:Zt.skirtShineTightness});for(let v=0;v<4;v++){const y=new Ce(new ri(2*e,i.skirtThickness,i.skirtHeight),c);y.position.set(0,e-i.skirtThickness/2,i.skirtHeight/2),y.layers.enable(Uc);const R=new Nn;R.rotation.z=v*Math.PI/2,R.add(y),t.add(R)}const d=Ge({map:_y(),uvScale:[Zt.wallTextureRepeats,1],color:Zt.wallTint,lit:!1,env:Zt.wallReflection,envTint:0,blending:Hr,side:Sn,depthWrite:!1,fog:!1});for(let v=0;v<4;v++){const y=new Nn;y.rotation.z=v*Math.PI/2;for(const R of[e+n/2,e+n+r+n/2]){const A=new Ce(new $n(2*R,s),d);A.rotation.x=Math.PI/2,A.position.set(0,R,s/2),y.add(A)}t.add(y)}const u=new Ce(new $n(2*(e+n),2*(e+n)),d);u.position.z=s+n,t.add(u);const h=Ge({color:Zt.frameColour,texel:o/Zt.frameTexels,paint:Zt.framePaint,spec:Zt.frameShine,shininess:Zt.frameShineTightness,env:Zt.frameReflection,envTint:Zt.frameReflectionTint}),f=(v,y,R,A,D)=>{const L=D==="x"?[v,o,o]:D==="y"?[o,v,o]:[o,o,v],I=new Ce(new ri(...L),h);I.position.set(y,R,A),I.layers.enable(Uc),t.add(I)},m=2*a+o;for(const v of[-1,1])for(const y of[-1,1])f(s+o,v*a,y*a,(s+o)/2,"z");for(const v of[-1,1])for(const y of[o/2,s+o/2])f(m,0,v*a,y,"x"),f(m,v*a,0,y,"y");const x=new Ce(new ri(m+Zt.stageExtraWidth,m+Zt.stageExtraWidth,-ji),Ge({color:Zt.stageColour,texel:Zt.stageTexel,paint:Zt.stagePaint,spec:Zt.stageShine}));x.position.z=ji/2-.001,t.add(x);const p=new Ce(new $n(Zt.hallFloorSize,Zt.hallFloorSize),Ge({map:uy(),uvScale:[Zt.hallFloorRepeats,Zt.hallFloorRepeats],color:Zt.hallFloorTint,texel:Zt.hallFloorTexel,spec:Zt.hallFloorShine,shininess:Zt.hallFloorShineTightness}));p.position.z=ji,t.add(p);const g=Ge({color:Zt.tubeLightColour,lit:!1,fog:!1}),S=Ge({color:Zt.tubeHousingColour}),E=(v,y,R,A,D,L)=>{const I=new Ce(new $n(v,y),R);I.rotation.x=Math.PI,I.position.set(A,D,L),t.add(I)};for(const v of Zt.tubeLightRows)for(const y of Zt.tubeLightColumns)E(...Zt.tubeHousingSize,S,y,v,s-.002),E(...Zt.tubeLightSize,g,y,v,s-.006);const _=[Ge({color:Zt.hallStripColourA,lit:!1}),Ge({color:Zt.hallStripColourB,lit:!1})],M=Zt.hallStripWidth,w=Zt.hallStripTop;for(let v=0;v<Zt.hallStripCount;v++){const y=v/Zt.hallStripCount*Math.PI*2,R=Zt.hallStripRadius,A=new Ce(new ri(M,M,w-ji),_[v%2]);A.position.set(Math.cos(y)*R,Math.sin(y)*R,(w+ji)/2),t.add(A)}return t}const Ui=je.modes,Ry="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ar=(i,t)=>new Rn({vertexShader:Ry,fragmentShader:i,uniforms:t,depthTest:!1,depthWrite:!1});function Qi(i,t,e,n=!1,s=0){const r=new An(i,t,{depthBuffer:n,samples:s,minFilter:e,magFilter:e,generateMipmaps:!1});return r.texture.colorSpace=qn,r}class Cy{mode=Ui[0];w=1;h=1;scene=Qi(1,1,_e,!0);glowA=Qi(1,1,Be);glowB=Qi(1,1,Be);trail=[Qi(1,1,_e),Qi(1,1,_e)];final=Qi(1,1,Be);cur=0;fresh=!0;quad=new Ce(new $n(2,2));qScene=new Kc;qCam=new eh(-1,1,1,-1,0,1);texel=new zt;bright=Ar(`
    uniform sampler2D t; uniform vec2 px; varying vec2 vUv;
    void main() {
      vec3 c = (texture2D(t, vUv + px * vec2(-1.0, -1.0)).rgb + texture2D(t, vUv + px * vec2(1.0, -1.0)).rgb
              + texture2D(t, vUv + px * vec2(-1.0, 1.0)).rgb + texture2D(t, vUv + px * vec2(1.0, 1.0)).rgb) * 0.25;
      gl_FragColor = vec4(max(c - ${pe(je.glowThreshold)}, 0.0) * ${pe(je.glowGain)}, 1.0);
    }`,{t:{value:null},px:{value:this.texel}});blur=Ar(`
    uniform sampler2D t; uniform vec2 step; varying vec2 vUv;
    void main() {
      vec3 c = texture2D(t, vUv).rgb * ${pe(je.glowBlurCentre)};
      c += (texture2D(t, vUv + step).rgb + texture2D(t, vUv - step).rgb) * ${pe(je.glowBlurNear)};
      c += (texture2D(t, vUv + 2.0 * step).rgb + texture2D(t, vUv - 2.0 * step).rgb) * ${pe(je.glowBlurFar)};
      gl_FragColor = vec4(c, 1.0);
    }`,{t:{value:null},step:{value:new zt}});outlines=new ly;combine=Ar(`
    uniform sampler2D scene, glow, prev, depth; uniform float uGlow, uTrail, uLine; uniform vec2 px; varying vec2 vUv;
    ${cy}
    void main() {
      vec3 c = texture2D(scene, vUv).rgb;
      c = mix(c, vec3(${na(is.outlineColour)}), outlineAt(depth, vUv, px, uLine));
      c += texture2D(glow, vUv).rgb * uGlow;
      c = mix(c, texture2D(prev, vUv).rgb, uTrail);
      gl_FragColor = vec4(c, 1.0);
    }`,{scene:{value:null},glow:{value:null},prev:{value:null},depth:{value:null},uGlow:{value:0},uTrail:{value:0},uLine:{value:1},px:{value:this.texel}});frame=Ar(`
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
    }`,{t:{value:null},hud:{value:null},uDither:{value:0},uHud:{value:0},uSat:{value:1},uCon:{value:1}});out=Ar(`
    uniform sampler2D t; uniform vec2 px; uniform float uFlicker, uComposite; varying vec2 vUv;
    void main() {
      vec2 dy = vec2(0.0, px.y), dx = vec2(px.x, 0.0);
      vec3 mid = texture2D(t, vUv).rgb;
      vec3 c = mix(mid, (texture2D(t, vUv - dy).rgb + 2.0 * mid + texture2D(t, vUv + dy).rgb) * 0.25, uFlicker);
      vec3 soft = (texture2D(t, vUv - dx).rgb + 2.0 * c + texture2D(t, vUv + dx).rgb) * 0.25;
      c = mix(c, soft, ${pe(je.compositeSoftness)} * uComposite);
      // composite colour bleed: red trails a little to the right, blue to the left
      c.r = mix(c.r, texture2D(t, vUv - dx * ${pe(je.compositeBleedDistance)}).r, ${pe(je.compositeBleedAmount)} * uComposite);
      c.b = mix(c.b, texture2D(t, vUv + dx * ${pe(je.compositeBleedDistance)}).b, ${pe(je.compositeBleedAmount)} * uComposite);
      gl_FragColor = vec4(c, 1.0);
    }`,{t:{value:null},px:{value:new zt},uFlicker:{value:0},uComposite:{value:0}});renderer;constructor(t){this.renderer=t,this.quad.frustumCulled=!1,this.qScene.add(this.quad)}setMode(t){this.mode=t,this.scene.dispose(),this.scene=Qi(this.w,this.h,_e,!0,t.msaa);const e=t.nearest?_e:Be;this.final.texture.minFilter=this.final.texture.magFilter=e,this.final.texture.needsUpdate=!0,this.fresh=!0}setSize(t,e){this.h=Math.min(this.mode.lines,e),this.w=Math.max(1,Math.round(this.h*t/e));const{w:n,h:s}=this;this.scene.setSize(n,s),this.glowA.setSize(Math.ceil(n/je.glowBufferShrink),Math.ceil(s/je.glowBufferShrink)),this.glowB.setSize(Math.ceil(n/je.glowBufferShrink),Math.ceil(s/je.glowBufferShrink));for(const r of this.trail)r.setSize(n,s);this.final.setSize(n,s),this.outlines.setSize(n,s),this.outlines.width=Math.max(is.outlineWidthMin,is.outlineWidthPerThousandLines*s/1e3),this.fresh=!0}warm(t,e,n){const s=this.renderer;s.setRenderTarget(this.scene),s.compile(t,e);for(const r of[n,this.outlines.robot])this.quad.material=r,s.compile(this.quad,e,t);for(const r of[this.bright,this.blur,this.combine,this.frame,this.out])this.quad.material=r,s.setRenderTarget(r===this.out?null:this.final),s.compile(this.qScene,this.qCam);s.setRenderTarget(null)}async compiled(){const t=this.renderer.getContext(),e=performance.now()+3e3,n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush();let s=!1;const r=()=>{s=!0};this.renderer.domElement.addEventListener("webglcontextlost",r);const o=()=>(!n||t.getSyncParameter(n,t.SYNC_STATUS)===t.SIGNALED)&&(this.renderer.info.programs??[]).every(a=>a.isReady());do await new Promise(a=>setTimeout(a,4));while(!s&&!t.isContextLost()&&!o()&&performance.now()<e);this.renderer.domElement.removeEventListener("webglcontextlost",r),s||t.deleteSync(n)}run(t,e){this.quad.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.qScene,this.qCam)}render(t,e,n,s){const r=this.renderer,o=this.mode;this.outlines.render(r,t,e),r.setRenderTarget(this.scene),r.render(t,e),this.texel.set(1/this.w,1/this.h),this.bright.uniforms.t.value=this.scene.texture,this.run(this.bright,this.glowA);const a=this.glowA.width,l=this.glowA.height,c=this.blur.uniforms.step.value;for(const x of je.glowBlurSteps)this.blur.uniforms.t.value=this.glowA.texture,c.set(x/a,0),this.run(this.blur,this.glowB),this.blur.uniforms.t.value=this.glowB.texture,c.set(0,x/l),this.run(this.blur,this.glowA);const d=this.trail[this.cur],u=this.trail[1-this.cur],h=this.combine.uniforms;if(h.scene.value=this.scene.texture,h.glow.value=this.glowA.texture,h.prev.value=d.texture,h.depth.value=this.outlines.target.texture,h.uLine.value=this.outlines.width,h.uGlow.value=o.glow,h.uTrail.value=this.fresh?0:o.trails,this.run(this.combine,u),s&&s.children.length){const x=r.autoClear;r.autoClear=!1,r.setRenderTarget(u),r.render(s,e),r.autoClear=x}this.cur=1-this.cur,this.fresh=!1;const f=this.frame.uniforms;f.t.value=u.texture,f.hud.value=n,f.uHud.value=n?1:0,f.uDither.value=o.dither?1:0,f.uSat.value=o.saturation,f.uCon.value=o.contrast,this.run(this.frame,this.final);const m=this.out.uniforms;m.t.value=this.final.texture,m.px.value.set(1/this.w,1/this.h),m.uFlicker.value=o.deflicker,m.uComposite.value=o.composite,this.run(this.out,null)}}const Us=vi.shadowPatchSize;class Py{casters=[];spare=[];cam=new eh(-Us/2,Us/2,Us/2,-Us/2,.1,10);black=new cf({color:0,side:Sn});white=new Jt(1,1,1);renderer;scene;constructor(t,e){this.renderer=t,this.scene=e,this.cam.up.set(0,1,0)}setLight(t){const e=t.x/-t.z,n=t.y/-t.z,s=5,r=new Ie().set(1,0,e,e*s,0,1,n,n*s,0,0,1,0,0,0,0,1);this.cam.updateProjectionMatrix(),this.cam.projectionMatrix.multiply(r),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert()}add(t){const e=this.spare.shift()??this.make();this.scene.add(e.quad),this.casters.push({...e,obj:t})}make(){const t=new An(vi.shadowTexels,vi.shadowTexels,{depthBuffer:!0,minFilter:Be,magFilter:Be,generateMipmaps:!1}),e=new Rn({uniforms:{t:{value:t.texture},k:{value:.6}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D t; uniform float k; varying vec2 vUv;
        void main() { vec2 e = min(vUv, 1.0 - vUv); float edge = smoothstep(0.0, ${pe(vi.shadowPatchEdgeFade)}, min(e.x, e.y));
          // the silhouette spread by a 5x5 blur: the tube lights are long, so the shadow is soft
          float s = 0.0;
          for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) s += texture2D(t, vUv + vec2(float(i), float(j)) * ${pe(vi.shadowBlurStep)}).r;
          float a = max(1.0 - texture2D(t, vUv).r, min(1.0, ${pe(vi.shadowSpreadGain)} * (1.0 - s / 25.0)));
          gl_FragColor = vec4(0.0, 0.0, 0.0, a * k * edge); }`,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),n=new Ce(new $n(Us,Us),e);return n.renderOrder=1,{rt:t,quad:n,mat:e}}clear(){for(const t of this.casters)this.scene.remove(t.quad);this.spare.push(...this.casters),this.casters=[]}update(){const t=this.renderer,e=this.scene,n=e.children.map(r=>r.visible),s=e.background;e.background=this.white,e.overrideMaterial=this.black;for(const r of this.casters){const o=r.obj.position;e.children.forEach(l=>{l.visible=l===r.obj});const a=[];r.obj.traverse(l=>{l.userData.noShadow&&l.visible&&a.push(l)});for(const l of a)l.visible=!1;this.cam.position.set(o.x,o.y,5),this.cam.lookAt(o.x,o.y,0),t.setRenderTarget(r.rt),t.render(e,this.cam);for(const l of a)l.visible=!0;r.quad.position.set(o.x,o.y,.003),r.mat.uniforms.k.value=vi.shadowStrength*Math.max(0,Math.min(1,1-(o.z-vi.shadowFadeStart)/vi.shadowFadeRange))}e.overrideMaterial=null,e.background=s,e.children.forEach((r,o)=>{r.visible=n[o]}),t.setRenderTarget(null)}}const Bn=1500,Ly=9.81,Dy=i=>i.dv>=ft.bigHitKick,Iy=new Set(["steel","titanium","aluminium","aluminum"]),Ny=`
attribute float aLife, aHeat, aEnd;
varying vec3 vCol;
void main() {
  if (aLife <= 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  float t = clamp(aLife * (${pe(ft.sparkCoolBase)} + ${pe(ft.sparkCoolPerHeat)} * aHeat), 0.0, 1.0);
  vCol = mix(vec3(${na(ft.sparkColourCold)}), mix(vec3(${na(ft.sparkColourWarm)}), vec3(${na(ft.sparkColourHot)}), smoothstep(${pe(ft.sparkHotFrom)}, 1.0, t)), smoothstep(0.0, ${pe(ft.sparkWarmBy)}, t));
  vCol *= 1.0 - ${pe(ft.streakTailDim)} * aEnd;   // the tail end dimmer
}`,Fy=`
varying vec3 vCol;
void main() { gl_FragColor = vec4(vCol, 1.0); }`,[sa,ra]=ft.cardTexels;function Uy(){const i=document.createElement("canvas");i.width=sa,i.height=ra;const t=i.getContext("2d");t.translate(sa/2,ra/2+1),t.transform(1,0,ft.cardSlant,1,0,0),t.rotate(ft.cardTextTilt),t.font=`italic 900 ${ft.cardFontSize}px ${ft.cardFont}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",["WHOA,","BIG HIT!"].forEach((r,o)=>{const a=(o-.5)*ft.cardLineSpacing;t.lineWidth=ft.cardOutlineWidth,t.strokeStyle=ft.cardOutlineColour,t.strokeText(r,0,a);const l=t.createLinearGradient(0,a-ft.cardFillHeight/2,0,a+ft.cardFillHeight/2);l.addColorStop(0,ft.cardFillColours[0]),l.addColorStop(ft.cardFillMiddle,ft.cardFillColours[1]),l.addColorStop(1,ft.cardFillColours[2]),t.fillStyle=l,t.fillText(r,0,a)});const e=t.getImageData(0,0,sa,ra),n=e.data;for(let r=0;r<n.length;r+=4){const o=n[r+3]>=ft.cardAlphaCut,a=ft.cardColourStep;for(let l=0;l<3;l++)n[r+l]=o?Math.min(255,Math.round(n[r+l]/a)*a):0;n[r+3]=o?255:0}t.setTransform(1,0,0,1,0,0),t.putImageData(e,0,0);const s=new Qc(i);return s.magFilter=_e,s.minFilter=_e,s.generateMipmaps=!1,s}function Oy(){const i=document.createElement("canvas"),t=ft.flashTexels,e=t/2;i.width=i.height=t;const n=i.getContext("2d"),s=n.createRadialGradient(e,e,0,e,e,e);s.addColorStop(0,ft.flashColours[0]),s.addColorStop(ft.flashRingAt,ft.flashColours[1]),s.addColorStop(1,ft.flashColours[2]),n.fillStyle=s,n.fillRect(0,0,t,t);const r=new Qc(i);return r.magFilter=_e,r.minFilter=_e,r.generateMipmaps=!1,r}class zy{group=new Nn;overlay=new Kc;pos=new Float32Array(3*Bn);vel=new Float32Array(3*Bn);life=new Float32Array(Bn);span=new Float32Array(Bn);heat=new Float32Array(Bn);next=0;vPos=new Float32Array(6*Bn);vLife=new Float32Array(2*Bn);vHeat=new Float32Array(2*Bn);geo=new fn;sparkMat;flashes=[];card=null;cardMat;sinceCard=1/0;half;constructor(t){this.half=t,this.geo.setAttribute("position",new Ve(this.vPos,3).setUsage(Ha)),this.geo.setAttribute("aLife",new Ve(this.vLife,1).setUsage(Ha)),this.geo.setAttribute("aHeat",new Ve(this.vHeat,1).setUsage(Ha)),this.geo.setAttribute("aEnd",new Ve(Float32Array.from({length:2*Bn},(s,r)=>r%2),1)),this.geo.boundingSphere=new Jr(new H,100),this.sparkMat=new Rn({vertexShader:Ny,fragmentShader:Fy,blending:Hr,depthWrite:!1,transparent:!0});const e=new Tm(this.geo,this.sparkMat);e.frustumCulled=!1,this.group.add(e);const n=new Mc({map:Oy(),blending:Hr,depthWrite:!1,transparent:!0});for(let s=0;s<8;s++){const r=new Qh(n.clone());r.visible=!1,this.group.add(r),this.flashes.push({s:r,t:0,life:0,size:0})}this.cardMat=new Mc({map:Uy(),transparent:!0,depthTest:!1,depthWrite:!1})}clear(){this.life.fill(0);for(const t of this.flashes)t.s.visible=!1,t.t=t.life;this.card&&(this.overlay.remove(this.card.s),this.card=null)}hit(t){t.E<ft.sparkMinHitEnergy||((t.part==="blade"||t.mat!==void 0&&Iy.has(t.mat))&&this.spark(t),Dy(t)&&this.sinceCard>=ft.bigHitCardGap&&!this.card&&this.showCard(t))}spark(t){const e=t.part==="blade",n=Math.sqrt(Math.max(t.E,ft.sparkMinHitEnergy)),s=Math.min(ft.sparkCountMax,Math.round((ft.sparkCountBase+ft.sparkCountPerRootJoule*n)*(e?ft.bladeClashSparkFactor:1))),r=Math.min(ft.sparkSpeedMax,ft.sparkSpeedBase+ft.sparkSpeedPerRootJoule*n),[o,a,l]=t.n;for(let d=0;d<s;d++){const u=this.next;this.next=(this.next+1)%Bn;let h=o+ft.sparkSpreadSideways*(Math.random()-.5)*2,f=a+ft.sparkSpreadSideways*(Math.random()-.5)*2,m=l+ft.sparkLift+ft.sparkLiftSpread*(Math.random()-ft.sparkLiftBias);const x=Math.hypot(h,f,m)||1,p=r*(ft.sparkSpeedFactorMin+ft.sparkSpeedFactorRange*Math.random());h/=x,f/=x,m/=x,this.pos[3*u]=t.p[0],this.pos[3*u+1]=t.p[1],this.pos[3*u+2]=t.p[2],this.vel[3*u]=h*p,this.vel[3*u+1]=f*p,this.vel[3*u+2]=m*p,this.span[u]=ft.sparkLifeBase+ft.sparkLifeRandom*Math.random()*(ft.sparkLifeSizeBase+ft.sparkLifePerRootJoule*Math.min(n,ft.sparkLifeRootJouleCap)),this.life[u]=1,this.heat[u]=e?1:ft.bodyHitSparkHeatMin+ft.bodyHitSparkHeatRange*Math.random()}const c=this.flashes.find(d=>d.t>=d.life)??this.flashes[0];c.t=0,c.life=ft.flashLifeBase+ft.flashLifePerRootJoule*Math.min(n,ft.flashLifeRootJouleCap),c.size=ft.flashSizeBase+ft.flashSizePerRootJoule*Math.min(n,ft.flashSizeRootJouleCap),c.s.position.set(t.p[0],t.p[1],t.p[2]),c.s.visible=!0}showCard(t){const e=new Qh(this.cardMat);e.renderOrder=999;const n=new H(t.p[0],t.p[1],Math.max(t.p[2],ft.cardMinHitHeight)+ft.cardHeightAboveHit);e.position.copy(n),this.overlay.add(e),this.card={s:e,t:0,base:n},this.sinceCard=0}update(t){const e=this.half-ft.sparkWallInset,n=this.pos,s=this.vel,r=1-ft.sparkDrag*t,o=ft.sparkFloorHeight,a=ft.sparkFloorSlide,l=ft.streakTime,c=ft.streakMaxLength;for(let u=0;u<Bn;u++){if(this.life[u]>0){this.life[u]=Math.max(0,this.life[u]-t/this.span[u]);const h=3*u;s[h+2]-=Ly*t,s[h]*=r,s[h+1]*=r,s[h+2]*=r,n[h]+=s[h]*t,n[h+1]+=s[h+1]*t,n[h+2]+=s[h+2]*t,n[h+2]<o&&s[h+2]<0&&(n[h+2]=o,s[h+2]*=-.35,s[h]*=a,s[h+1]*=a),Math.abs(n[h])>e&&(n[h]=Math.sign(n[h])*e,s[h]*=-.4),Math.abs(n[h+1])>e&&(n[h+1]=Math.sign(n[h+1])*e,s[h+1]*=-.4);const f=Math.hypot(s[h],s[h+1],s[h+2]),m=Math.min(l,c/Math.max(f,1e-6)),x=6*u;this.vPos[x]=n[h],this.vPos[x+1]=n[h+1],this.vPos[x+2]=n[h+2],this.vPos[x+3]=n[h]-s[h]*m,this.vPos[x+4]=n[h+1]-s[h+1]*m,this.vPos[x+5]=Math.max(.001,n[h+2]-s[h+2]*m)}this.vLife[2*u]=this.vLife[2*u+1]=this.life[u],this.vHeat[2*u]=this.vHeat[2*u+1]=this.heat[u]}for(const u of["position","aLife","aHeat"])this.geo.getAttribute(u).needsUpdate=!0;for(const u of this.flashes){if(!u.s.visible)continue;if(u.t+=t,u.t>=u.life){u.s.visible=!1;continue}const h=u.t/u.life;u.s.scale.setScalar(u.size*(ft.flashScaleStart+ft.flashScaleGrow*h)),u.s.material.opacity=1-h}this.sinceCard+=t;const d=this.card;if(d){d.t+=t;const u=d.t;if(u>=ft.cardLife){this.overlay.remove(d.s),this.card=null;return}const h=u<ft.cardPopTime?u/ft.cardPopTime*ft.cardPopSize:1+ft.cardSettleAmount*Math.exp(-(u-ft.cardPopTime)*ft.cardSettleDecay)*Math.cos((u-ft.cardPopTime)*ft.cardSettleRate);d.s.scale.set(ft.cardWidth*h,ft.cardWidth*ra/sa*h,1),this.cardMat.rotation=ft.cardRestTilt+ft.cardWobble*Math.sin(u*ft.cardWobbleRate)*Math.exp(-u*ft.cardWobbleDecay),d.s.position.set(d.base.x,d.base.y,d.base.z+ft.cardRiseSpeed*u),this.cardMat.opacity=u>ft.cardLife-ft.cardFadeTime?(ft.cardLife-u)/ft.cardFadeTime:1}}}function ky(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new fn;l.morphTargetsRelative=a;let c=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,d),c+=m}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+d);d+=i[h].attributes.position.count}l.setIndex(u)}for(const d in r){const u=ud(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(const d in o){const u=o[d][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let x=0;x<o[d].length;++x)f.push(o[d][x][h]);const m=ud(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}}return l}function ud(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const o=new t(r),a=new Ve(o,e,n);let l=0;for(let c=0;c<i.length;++c){const d=i[c];if(d.isInterleavedBufferAttribute){const u=l/e;for(let h=0,f=d.count;h<f;h++)for(let m=0;m<e;m++){const x=d.getComponent(h,m);a.setComponent(h+u,m,x)}}else o.set(d.array,l);l+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const dd=de.crowdRows,Rr=de.crowdRowDepth,fd=de.crowdSpacing,pd=[[1,0],[0,1],[-1,0],[0,-1]],By=`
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
}`,Hy=`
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
  vec3 light = uSky * ${pe(de.crowdAmbient)} * vShade;
  for (int i = 2; i < NPT; i++) {
    float f = clamp(1.0 - length(uPtPos[i] - vWorld) / (uPtRange[i] * ${pe(de.crowdLampReach)}), 0.0, 1.0);
    light += uPtCol[i] * f * f * ${pe(de.crowdLampGain)};
  }
  vec3 c = t.rgb * light;
  // pushed back into the hall (owner: "fade them into the background, just a tiny bit"): some colour taken out,
  // and at least a quarter of the way into the hall's haze before the fog's own share
  c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))), ${pe(de.crowdFade)});
  c = mix(c, uFogCol, ${pe(de.crowdHaze)} + ${pe(1-de.crowdHaze)} * clamp((vDepth - uFogNear) / (uFogFar - uFogNear), 0.0, 1.0));
  gl_FragColor = vec4(c, 1.0);
}`;function Gy(i){let t=i>>>0;return()=>(t=Math.imul(t^t>>>15,739982445)+2654435769>>>0)/4294967296}const md=i=>ji+i*de.crowdRowRise;class Vy{group=new Nn;mat=null;constructor(t){const e=e0(t)+de.crowdDistance,n=de.seatBackThickness;for(const[s,r]of pd){const o=Ge({color:de.standColour,texel:de.standTexel,paint:de.standPaint,spec:de.standShine,shininess:de.standShineTightness,cutaway:[s,r]}),a=Ge({color:de.seatBackColour,texel:de.standTexel,paint:de.standPaint,spec:de.seatBackShine,shininess:de.seatBackShineTightness,cutaway:[s,r]}),l=[],c=[],d=(u,h,f,m,x)=>{const p=(u+h)/2;return new ri(s?h-u:2*f,s?2*f:h-u,x-m).translate(s*p,r*p,(m+x)/2)};for(let u=0;u<dd;u++){const h=e+u*Rr,f=md(u);u>0&&l.push(d(h,h+Rr,s?h+Rr:h,ji,f)),c.push(d(h,h+n,s?h+n:h,f,f+de.crowdSeatBackHeight))}for(const[u,h]of[[l,o],[c,a]]){u.length&&this.group.add(new Ce(ky([...u]),h));for(const f of u)f.dispose()}}this.load(e)}async load(t){const e=await(await fetch("/RoborSim2-play/crowd/atlas.json")).json(),n=await new Om().loadAsync("/RoborSim2-play/crowd/atlas.png");n.flipY=!1,n.magFilter=_e,n.minFilter=_e,n.generateMipmaps=!1,n.needsUpdate=!0;const s=Gy(de.crowdSeed),r=[],o=[],a=[],l=[],c=e.fps??de.crowdFps,d=m=>(e.rates?.[m]??c)/c,u=(m,x)=>.5*e.body[m][1]*x*(e.cellW/e.cellH);for(const[m,x]of pd)for(let p=0;p<dd;p++){const g=t+p*Rr,S=g+de.crowdStandDepth,E=md(p),_=m?g+Rr-.03:g+.05;for(let M=-_+fd*(.5+.5*(p%2));M<_;M+=fd){if(s()<de.crowdEmptySeats)continue;const w=M+(s()-.5)*de.crowdSideJitter,v=S+(s()-.5)*2*de.crowdStandJitter;let y=-1,R=0;for(let C=0;C<4&&y<0;C++){const z=Math.floor(s()*e.people),U=de.crowdScale*te(de.crowdSizeRandom,s());Math.abs(w)+u(z,U)<=_&&(y=z,R=U)}if(y<0)continue;const A=m*v-x*w,D=x*v+m*w,[L,I]=e.body[y];r.push(A,D,E),o.push(y,s(),te(de.crowdSpeedRandom,s())*d(y),s()<1-de.crowdMirrored?1:-1),a.push(te(de.crowdShadeRandom,s()),R,L,I),l.push(m,x)}}const h=new zm;h.setAttribute("position",new Ve(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),h.setIndex([0,1,2,0,2,3]),h.setAttribute("aAt",new To(new Float32Array(r),3)),h.setAttribute("aWho",new To(new Float32Array(o),4)),h.setAttribute("aLook",new To(new Float32Array(a),4)),h.setAttribute("aOut",new To(new Float32Array(l),2)),h.instanceCount=l.length/2,this.mat=new Rn({vertexShader:By,fragmentShader:Hy,side:Sn,uniforms:{uMap:{value:n},uTime:{value:0},uFps:{value:c},uTurn:{value:de.crowdMaxTurn},uFrames:{value:e.frames},uPerRow:{value:e.perRow},uCell:{value:new zt(e.cellW,e.cellH)},uSize:{value:new zt(e.width,e.height)},uSky:De.uSky,uFogCol:De.uFogCol,uFogNear:De.uFogNear,uFogFar:De.uFogFar,uPtPos:De.uPtPos,uPtCol:De.uPtCol,uPtRange:De.uPtRange}});const f=new Ce(h,this.mat);f.frustumCulled=!1,this.group.add(f)}update(t,e){this.mat&&(this.mat.uniforms.uTime.value=t)}}function gd(i,t,e,n,s,r,o,a){const l=[];for(let c=0;c<a;c++){const d=((n-1-(r+c))*e+s)*4;t.set(i.subarray(c*o*4,(c+1)*o*4),d),l.push({start:d,count:o*4})}return l}class Wy{canvas=document.createElement("canvas");texture=this.newTexture(1,1);g;s=1;shown=["","",""];boxes=[null,null,null];renderer;scratch=new Uint8Array(0);box=new yc(null,1,1,In,Mn);to=new zt;constructor(t){this.renderer=t,this.g=this.canvas.getContext("2d",{willReadFrequently:!0})}newTexture(t,e){const n=new yc(new Uint8Array(t*e*4),t,e,In,Mn);return n.colorSpace=qn,n.minFilter=n.magFilter=_e,n.generateMipmaps=!1,n.needsUpdate=!0,n}resize(t,e){this.canvas.width=t,this.canvas.height=e,this.s=e/oe.hudLayoutLines,this.texture.dispose(),this.texture=this.newTexture(t,e),this.shown=["","",""],this.boxes=[null,null,null]}text(t,e,n,s,r,o){const a=this.g,l=s*this.s;a.font=`${oe.hudFontStyle} ${l}px ${oe.hudFont}`,a.textAlign=r,a.textBaseline="middle",a.lineJoin="round",a.lineWidth=Math.max(oe.hudOutlineMin,l*oe.hudOutlineWidth),a.strokeStyle=oe.hudOutlineColour,a.strokeText(t,e,n),a.fillStyle=o,a.fillText(t,e,n);const c=a.measureText(t).width,d=a.lineWidth+l*.25+2;return[(r==="right"?e-c:r==="center"?e-c/2:e)-d,n-l-d,c+2*d,2*(l+d)]}union(t,e){const n=this.canvas.width,s=this.canvas.height,r=Math.max(0,Math.floor(Math.min(t[0],e[0]))),o=Math.max(0,Math.floor(Math.min(t[1],e[1]))),a=Math.min(n,Math.ceil(Math.max(t[0]+t[2],e[0]+e[2]))),l=Math.min(s,Math.ceil(Math.max(t[1]+t[3],e[1]+e[3])));return[r,o,Math.max(0,a-r),Math.max(0,l-o)]}item(t,e,n){const s=this.g,r=this.s,o=this.canvas.width,a=this.canvas.height;if(t===0){s.globalAlpha=n,s.fillStyle=oe.bannerBandColour;const c=[0,a*oe.bannerHeight-oe.bannerBandThickness/2*r,o,oe.bannerBandThickness*r];s.fillRect(...c);const d=this.text(e.banner.toUpperCase(),o/2,a*oe.bannerHeight,oe.bannerTextSize,"center",oe.bannerTextColour);return s.globalAlpha=1,this.union(c,d)}if(t===1){s.fillStyle=oe.warningBandColour;const c=[0,a*oe.warningHeight-oe.warningBandThickness/2*r,o,oe.warningBandThickness*r];return s.fillRect(...c),this.union(c,this.text(e.warning.toUpperCase(),o/2,a*oe.warningHeight,oe.warningTextSize,"center",oe.warningTextColour))}const l=this.text(`SLOW MOTION ${e.slow}%`,o-oe.slowTextRight*r,oe.slowTextTop*r,oe.slowTextSize,"right",oe.slowTextColour);return this.union(l,l)}copy([t,e,n,s]){if(n<=0||s<=0)return;const r=this.texture,o=r.image.width,a=r.image.height,l=this.g.getImageData(t,e,n,s).data;gd(l,r.image.data,o,a,t,e,n,s),this.scratch.length<n*s*4&&(this.scratch=new Uint8Array(n*s*4));const c=this.scratch.subarray(0,n*s*4);gd(l,c,n,s,0,0,n,s),this.box.image={data:c,width:n,height:s},this.renderer.copyTextureToTexture(this.box,r,null,this.to.set(t,a-e-s))}draw(t){const e=Math.round(t.bannerAlpha*oe.bannerFadeSteps)/oe.bannerFadeSteps,n=[e>0?`${t.banner}|${e}`:"",t.warning,t.slow!==null?String(t.slow):""];for(let s=0;s<3;s++){if(n[s]===this.shown[s])continue;this.shown[s]=n[s];const r=this.boxes[s];r&&this.g.clearRect(...r);const o=n[s]?this.item(s,t,e):null;this.boxes[s]=o,r?this.copy(o?this.union(r,o):r):o&&this.copy(o)}}}const ce=22050,sn=2*Math.PI;function lr(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Xy(i,t,e=!1){const n=i.length;for(let s=1,r=0;s<n;s++){let o=n>>1;for(;r&o;o>>=1)r^=o;if(r^=o,s<r){let a=i[s];i[s]=i[r],i[r]=a,a=t[s],t[s]=t[r],t[r]=a}}for(let s=2;s<=n;s<<=1){const r=(e?sn:-sn)/s,o=Math.cos(r),a=Math.sin(r),l=s>>1;for(let c=0;c<n;c+=s){let d=1,u=0;for(let h=0;h<l;h++){const f=c+h,m=f+l,x=i[m]*d-t[m]*u,p=i[m]*u+t[m]*d;i[m]=i[f]-x,t[m]=t[f]-p,i[f]+=x,t[f]+=p;const g=d*o-u*a;u=d*a+u*o,d=g}}}}const Kr=i=>{let t=0;for(let e=0;e<i.length;e++)t+=i[e]*i[e];return Math.sqrt(t/Math.max(1,i.length))};function Ia(i,t){let e=0;for(let n=0;n<i.length;n++)e=Math.max(e,Math.abs(i[n]));if(e>0)for(let n=0;n<i.length;n++)i[n]*=t/e}function as(i,t){const e=1-Math.exp(-sn*t/ce);let n=0;for(let s=0;s<i.length;s++)n+=e*(i[s]-n),i[s]=n}function Ra(i,t){const e=1-Math.exp(-sn*t/ce);let n=0;for(let s=0;s<i.length;s++)n+=e*(i[s]-n),i[s]-=n}function ls(i,t){const e=new Float64Array(i);for(let n=0;n<i;n++)e[n]=2*t()-1;return e}function dh(i,t,e,n){const s=new Float64Array(i),r=new Float64Array(i);for(let a=1;a<i/2;a++){const l=a*ce/i;if(l<t||l>e)continue;const c=Math.sqrt(-2*Math.log(1-n()*.999999)),d=n()*sn;s[a]=c*Math.cos(d),r[a]=c*Math.sin(d),s[i-a]=s[a],r[i-a]=-r[a]}Xy(s,r,!0);const o=Kr(s)||1;for(let a=0;a<i;a++)s[a]/=o;return s}const vd=[0,60,115,98,122],_d=[0,0,-52,-55,-60];function qy(i){const t=new Float32Array(i.length),e=l=>Math.max(-32768,Math.min(32767,l));let n=0,s=0;const r=new Float64Array(28),o=new Float64Array(28),a=new Float64Array(28);for(let l=0;l<i.length;l+=28){const c=Math.min(28,i.length-l);for(let f=0;f<c;f++)r[f]=e(Math.round(i[l+f]*32767));let d=1/0,u=0,h=0;for(let f=0;f<5;f++){let m=n,x=s,p=0;for(let S=0;S<c;S++)p=Math.max(p,Math.abs(r[S]-(m*vd[f]+x*_d[f])/64)),x=m,m=r[S];const g=Math.max(0,Math.min(12,12-Math.max(0,Math.ceil(Math.log2(Math.max(p,1)/7)))));for(const S of[g,Math.max(0,g-1)]){const E=2**(12-S);let _=n,M=s,w=0;for(let v=0;v<c;v++){const y=Math.floor((_*vd[f]+M*_d[f]+32)/64),R=Math.max(-8,Math.min(7,Math.round((r[v]-y)/E))),A=e(R*E+y);w+=(r[v]-A)**2,o[v]=A,M=_,_=A}w<d&&(d=w,a.set(o),u=_,h=M)}}for(let f=0;f<c;f++)t[l+f]=a[f]/32768;n=u,s=h}return t}function $y(i,t){const e=2**(t-1);for(let n=0;n<i.length;n++)i[n]=Math.round(i[n]*e)/e;return i}function Na(i,t){return $y(qy(i),t)}const Yy=nt.weaponHarmonics,n0=16384,i0=224,Ky=i0*ce/n0,Zy=2.2;function Jy(i={}){const t=n0,e=i0,n=lr(i.seed??nt.weaponLoopSeed),s=new Float64Array(t),r=(u,h)=>{const f=10**(h/20),m=n()*sn,x=sn*u*e/t;for(let p=0;p<t;p++)s[p]+=f*Math.sin(x*p+m)};Yy.forEach((u,h)=>r(h+1,u)),r(.5,nt.weaponRoughnessHalf),r(1.5,nt.weaponRoughnessOneAndHalf);const o=Kr(s),a=dh(t,nt.weaponAirBand[0],nt.weaponAirBand[1],n),l=n()*sn,c=new Float64Array(t);for(let u=0;u<t;u++)c[u]=nt.weaponAirFloor+nt.weaponAirSwell*((1+Math.cos(sn*e*u/t+l))/2)**2;const d=Kr(c);for(let u=0;u<t;u++)s[u]+=nt.weaponAirLevel*o*a[u]*c[u]/d;return Ia(s,nt.weaponLoopPeak),i.crush===!1?Float32Array.from(s):Na(s,nt.weaponLoopBits)}const Qy=32768;function jy(i={}){const t=Qy,e=lr(i.seed??nt.rumbleSeed),n=new Float64Array(t);nt.rumbleOctaveLevels.forEach((a,l)=>{const c=nt.rumbleLowest*2**l,d=dh(t,c,2*c,e);for(let u=0;u<t;u++)n[u]+=a*d[u]});const s=Kr(n),r=new Float64Array(t);for(let a=0;a<nt.rumbleBumps;a++){const l=Math.floor(e()*t),c=te(nt.rumbleBumpPitch,e()),d=te(nt.rumbleBumpDecay,e()),u=te(nt.rumbleBumpStrength,e()),h=Math.round(5*d*ce),f=e()*sn;for(let m=0;m<h;m++)r[(l+m)%t]+=u*Math.exp(-m/(d*ce))*Math.sin(sn*c*m/ce+f)}const o=Kr(r)||1;for(let a=0;a<t;a++)n[a]+=nt.rumbleBumpLevel*s*r[a]/o;return Ia(n,nt.rumblePeak),i.crush===!1?Float32Array.from(n):Na(n,nt.rumbleBits)}const xd=Array.from({length:16},(i,t)=>(t+1===7?nt.driveMotorHarmonics.seventh:t+1===14?nt.driveMotorHarmonics.fourteenth:nt.driveMotorHarmonics.others)/(t+1)),tw=16384;function ew(i=nt.gritSeed){return Float32Array.from(dh(tw,nt.gritBand[0],nt.gritBand[1],lr(i)))}const nw=["clash","steel","aluminium","plastic"],iw={clash:1,steel:2,aluminium:3,plastic:4},Tl=i=>({lo:nt.clangLowest[i],hi:nt.clangHighest[i],modes:nt.clangModes[i],tau:nt.clangDecay[i],tauMax:nt.clangDecayMax[i],ringEdge:nt.clangSaturation[i],crack:nt.crackLevel[i],crackHp:nt.crackLowest[i],grit:nt.gritLevel[i],gritHp:nt.gritLowest[i],gritLen:nt.gritLength[i],gritTau:nt.gritDecay[i],thunk:nt.thunkLevel[i],heavy:i==="clash",bounces:nt.bounces[i],drive:nt.edgeDrive[i]}),sw={clash:Tl("clash"),steel:Tl("steel"),aluminium:Tl("aluminium")};function Sd(i,t,e,n,s,r){const o=sn*n/ce,a=Math.exp(-1/(s*ce)),l=Math.cos(o)*a,c=Math.sin(o)*a;let d=e*Math.cos(r),u=e*Math.sin(r);const h=Math.min(i.length,t+Math.ceil(6.9*s*ce));for(let f=t;f<h;f++){i[f]+=u;const m=d*l-u*c;u=d*c+u*l,d=m}}function Md(i,t,e,n,s,r,o){const a=s.ringEdge>0?new Float64Array(i.length):i;for(let f=0;f<s.modes;f++){const m=s.lo*(s.hi/s.lo)**r(),x=Math.max(nt.clangDecayMin,Math.min(s.tauMax,s.tau*te(nt.clangDecayRandom,r())*Math.sqrt(nt.clangDecayReference/m)));Sd(a,e,n*nt.clangLevel*te(nt.clangLevelRandom,r())*(s.lo/m)**nt.clangTilt,m,x,r()*sn)}if(a!==i)for(let f=e;f<i.length;f++){const m=s.ringEdge*Math.exp(-(f-e)/ce/nt.clangSaturationTime);t[f]+=nt.clangSaturationGain*m*a[f],i[f]+=(1-m)*a[f]}const l=Math.min(t.length-e,Math.floor(nt.crackLength*ce));if(l<=0)return;const c=ls(l,r);Ra(c,s.crackHp);for(let f=0;f<l;f++){const m=f/ce;t[e+f]+=nt.crackGain*n*s.crack*c[f]*(Math.exp(-m/nt.crackDecays[0])+nt.crackSlowShare*Math.exp(-m/nt.crackDecays[1]))}const d=Math.min(t.length-e,Math.floor(s.gritLen*ce)),u=ls(d,r);Ra(u,s.gritHp);let h=0;for(let f=0;f<d;f++)f%Math.floor(nt.gritChopTime*ce)===0&&(h=r()**nt.gritChopCurve),t[e+f]+=nt.gritGain*n*s.grit*h*u[f]*Math.exp(-f/ce/s.gritTau);if(o){const f=s.heavy?t:i,m=s.heavy?nt.thunkClashGain:1;Sd(f,e,m*nt.thunkToneLevel*n*s.thunk,te(nt.thunkPitch,r()),nt.thunkToneDecay,0);const x=Math.min(i.length-e,Math.floor(.1*ce)),p=ls(x,r);as(p,nt.thunkNoiseLowpass),as(p,nt.thunkNoiseLowpass);for(let g=0;g<x;g++)f[e+g]+=m*nt.thunkNoiseGain*n*s.thunk*p[g]*Math.exp(-g/ce/nt.thunkNoiseDecay)}}function rw(i,t,e={}){const n=lr(1e3*iw[i]+7919*t+nt.hitSeed),s=Math.round(nt.hitLength[i]*ce),r=new Float64Array(s),o=l=>1+l*(2*n()-1);if(i==="plastic"){const l=ls(s,n),c=nt.thwackLowpass*o(nt.thwackLowpassRandom);as(l,c),as(l,c*nt.thwackSecondLowpass);for(let g=0;g<s;g++){const S=g/ce;r[g]+=nt.thwackLevel*l[g]*Math.min(1,S/nt.thwackAttack)*Math.exp(-S/nt.thwackDecay)}const d=nt.plasticResonance*o(nt.plasticResonanceRandom),u=d*te(nt.plasticSecondRatio,n()),[h,f]=nt.plasticToneLevels,[m,x]=nt.plasticToneDecays;for(let g=0;g<s;g++){const S=g/ce;r[g]+=h*Math.sin(sn*d*S)*Math.exp(-S/m)+f*Math.sin(sn*u*S)*Math.exp(-S/x)}const p=nt.gougeCrackles.from+Math.floor(nt.gougeCrackles.plus*n());for(let g=0;g<p;g++){const S=Math.floor(te(nt.gougeCrackleTime,n()**1.5)*ce),E=Math.floor(te(nt.gougeCrackleLength,n())*ce),_=ls(E,n);Ra(_,nt.gougeCrackleBand[0]),as(_,nt.gougeCrackleBand[1]);const M=te(nt.gougeCrackleLevel,n());for(let w=0;w<E&&S+w<s;w++)r[S+w]+=M*_[w]*Math.sin(Math.PI*w/E)}}else{const l=sw[i],c=new Float64Array(s);Md(r,c,0,1,l,n,!0);for(let u=0;u<l.bounces;u++)Md(r,c,Math.floor((nt.bounceFirstDelay+nt.bounceSpacing*u+nt.bounceDelayRandom*n())*ce),(nt.bounceLevel-nt.bounceLevelDrop*u)*te(nt.bounceLevelRandom,n()),l,n,!1);if(i==="clash")for(let u=0;u<nt.clashCrackles;u++){const h=Math.floor(te(nt.clashCrackleTime,n())*ce),f=Math.floor(nt.clashCrackleLength*ce),m=ls(f,n);Ra(m,nt.clashCrackleLowest);const x=te(nt.clashCrackleLevel,n());for(let p=0;p<f&&h+p<s;p++)c[h+p]+=x*m[p]*Math.sin(Math.PI*p/f)}let d=0;for(const u of c)d=Math.max(d,Math.abs(u));if(d>0)for(let u=0;u<s;u++)r[u]+=nt.edgeLevel*Math.tanh(l.drive*c[u]/d)/Math.tanh(l.drive)}const a=Math.floor(nt.hitFadeOut*ce);for(let l=0;l<a;l++)r[s-1-l]*=l/a;return Ia(r,nt.hitPeak),e.crush===!1?Float32Array.from(r):Na(r,nt.hitBits)}function ow(i,t={}){const e=lr(nt.thumpSeed+7919*i),n=Math.round(nt.thumpLength*ce),s=new Float64Array(n),r=nt.thumpPitchEnd*te(nt.thumpPitchEndRandom,e()),o=nt.thumpPitchDrop*te(nt.thumpPitchDropRandom,e());let a=0;const l=ls(n,e);as(l,nt.thumpPuffLowpass),as(l,nt.thumpPuffLowpass);for(let c=0;c<n;c++){const d=c/ce;a+=sn*(r+o*Math.exp(-d/nt.thumpDropTime))/ce,s[c]=Math.min(1,d/nt.thumpAttack)*(Math.sin(a)*Math.exp(-d/nt.thumpDecay)+nt.thumpPuffLevel*l[c]*Math.exp(-d/nt.thumpPuffDecay))}return Ia(s,nt.thumpPeak),t.crush===!1?Float32Array.from(s):Na(s,nt.thumpBits)}function aw(i=nt.roomSeed){const t=Math.round(nt.roomLength*ce),e=nt.roomDecayTime/6.91;return[0,1].map(n=>{const s=lr(i*31+n),r=new Float64Array(t);nt.roomEarlyTimes.forEach((a,l)=>{r[Math.round(a*(1+nt.roomEarlyJitter*(2*s()-1))*.001*ce)]+=nt.roomEarlyLevels[l]*(s()<.5?-1:1)});let o=0;for(let a=Math.round(nt.roomTailStart*ce);a<t;a++){const l=a/ce,c=1-Math.exp(-sn*(nt.roomTailLowpassEnd+nt.roomTailLowpassExtra*Math.exp(-l/nt.roomTailDarkening))/ce);o+=c*(2*s()-1-o),r[a]+=nt.roomTailLevel*o*Math.exp(-l/e)*Math.min(1,(l-nt.roomTailStart)/nt.roomTailRise)}return Float32Array.from(r)})}const Al=2*Math.PI,yd="roborsim2.muted",s0="roborsim2.volume",wd=[-5.3329,2.3226],bd=-3.0103,Rl=7;function lw(i,t){return i==="blade"?"clash":i==="wheel"?"plastic":t==="steel"||t==="titanium"?"steel":t===void 0||t==="aluminium"?"aluminium":"plastic"}function cw(i){return Math.max(0,Math.min(1,Math.log10(Math.max(i,1e-9)/mt.hitMinEnergy)/Math.log10(mt.hitFullEnergy/mt.hitMinEnergy)))}const _i=i=>Math.max(0,Math.min(1,i)),Cl=(i,t,e)=>{const n=_i((i-t)/(e-t));return n*n*(3-2*n)},Pl=()=>new Promise(i=>setTimeout(i,0));function hw(){const i=Number.parseFloat(localStorage.getItem(s0)??"");return Number.isFinite(i)?_i(i):1}class uw{muted=localStorage.getItem(yd)==="1";volume=hw();ctx=null;starting=!1;unlocked=!1;begin=[];out;bus;hits=new Map;thumps=[];voices=[];drives=[];playing=0;last={at:-1,L:0};lastVariant=new Map;constructor(){const t=()=>this.unlock();requestAnimationFrame(()=>setTimeout(()=>{!this.ctx&&!this.starting&&this.start()})),addEventListener("keydown",t),addEventListener("pointerdown",t),document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():!this.muted&&this.unlocked&&this.play(this.ctx))})}get status(){return this.unlocked?this.ctx?this.muted?"muted (M)":`on, ${this.ctx.sampleRate} Hz, volume ${Math.round(100*this.volume)} % (M mutes)`:"starting":"starts on the first key or click"}get level(){return mt.masterLevel*this.volume**mt.volumeCurve}setVolume(t){this.volume=_i(t),localStorage.setItem(s0,this.volume.toFixed(3)),this.ctx&&!this.muted&&this.out.gain.setTargetAtTime(this.level,this.ctx.currentTime,mt.volumeSmoothing)}toggleMute(){this.muted=!this.muted,localStorage.setItem(yd,this.muted?"1":"0");const t=this.ctx;t&&(this.muted?(this.out.gain.setTargetAtTime(0,t.currentTime,mt.muteFade),setTimeout(()=>{this.muted&&t.suspend()},mt.muteSuspendDelay)):(this.play(t),this.out.gain.setTargetAtTime(this.level,t.currentTime,mt.muteFade)))}unlock(){this.unlocked=!0,this.ctx?!this.muted&&!document.hidden&&this.ctx.state!=="running"&&this.play(this.ctx):this.starting||this.start()}play(t){for(const e of this.begin.splice(0))e();t.resume()}async start(){this.starting=!0;let t;try{t=new AudioContext({sampleRate:ce,latencyHint:"interactive"})}catch{t=new AudioContext({latencyHint:"interactive"})}const e=f=>{const m=t.createBuffer(f.length,f[0].length,ce);return f.forEach((x,p)=>m.getChannelData(p).set(x)),m},n=t.createGain(),s=t.createConvolver();s.buffer=e(aw());const r=new GainNode(t,{gain:mt.reverbLevel}),o=new BiquadFilterNode(t,{type:"lowpass",frequency:mt.mixLowpass,Q:mt.mixLowpassQ}),a=new DynamicsCompressorNode(t,{threshold:mt.limiterThreshold,knee:mt.limiterKnee,ratio:mt.limiterRatio,attack:mt.limiterAttack,release:mt.limiterRelease}),l=new GainNode(t,{gain:this.muted?0:this.level});n.connect(o),n.connect(s).connect(r).connect(o),o.connect(a).connect(l).connect(t.destination);const c=e([Jy()]);await Pl();for(const f of nw)this.hits.set(f,Array.from({length:mt.hitVariants},(m,x)=>e([rw(f,x)]))),await Pl();this.thumps=Array.from({length:mt.thumpVariants},(f,m)=>e([ow(m)]));const d=e([jy()]),u=e([ew()]),h=t.createPeriodicWave(new Float32Array(xd.length+1),Float32Array.from([0,...xd]));await Pl();for(let f=0;f<2;f++){const m=this.panner(t);m.connect(n);const x=new AudioBufferSourceNode(t,{buffer:c,loop:!0,playbackRate:.01}),p=new BiquadFilterNode(t,{type:"lowpass",frequency:mt.weaponLowpass,Q:wd[0]});p.connect(new BiquadFilterNode(t,{type:"lowpass",frequency:mt.weaponLowpass,Q:wd[1]})).connect(m);const g=new GainNode(t,{gain:0});x.connect(g).connect(p);const S=new OscillatorNode(t,{type:"sine",frequency:100}),E=new GainNode(t,{gain:0});S.connect(E).connect(p),this.begin.push(()=>{x.start(0,f*.37*c.duration%c.duration),S.start()}),this.voices.push({src:x,tone:g,whine:S,whineGain:E,pan:m,spin:0,t:-1,acc:0})}for(let f=0;f<2;f++){const m=this.panner(t);m.connect(n);const x=new BiquadFilterNode(t,{type:"lowpass",frequency:mt.driveLowpass,Q:bd});x.connect(m);const p=[0,1].map(_=>{const M=new OscillatorNode(t,{periodicWave:h,frequency:10}),w=new GainNode(t,{gain:1}),v=new GainNode(t,{gain:0}),y=new AudioBufferSourceNode(t,{buffer:u,loop:!0});return y.connect(new GainNode(t,{gain:mt.gearGritDepth})).connect(w.gain),M.connect(w).connect(v).connect(x),this.begin.push(()=>{M.start(),y.start(0,(2*f+_)*.29*u.duration%u.duration)}),{osc:M,grit:y,gain:v,speed:0,acc:0}}),g=new AudioBufferSourceNode(t,{buffer:d,loop:!0}),S=new BiquadFilterNode(t,{type:"lowpass",frequency:mt.rumbleLowpass,Q:bd}),E=new GainNode(t,{gain:0});g.connect(S).connect(E).connect(m),this.begin.push(()=>g.start(0,f*.53*d.duration%d.duration)),this.drives.push({motors:p,src:g,lp:S,gain:E,pan:m,t:-1,q:null,w:Dt()})}l.gain.value=this.muted?0:this.level,this.out=l,this.bus=n,this.ctx=t,this.starting=!1,this.muted||document.hidden||!this.unlocked?await t.suspend():this.play(t)}panner(t){return new PannerNode(t,{panningModel:"equalpower",distanceModel:"inverse",refDistance:mt.distanceReference,rolloffFactor:mt.distanceRolloff,maxDistance:30})}update(t,e,n){const s=this.ctx;if(!s||s.state!=="running")return;const r=s.currentTime,o=mt.levelSmoothing,a=mt.placeSmoothing,l=t.matrixWorld.elements,c=s.listener;c.positionX?(c.positionX.setTargetAtTime(l[12],r,a),c.positionY.setTargetAtTime(l[13],r,a),c.positionZ.setTargetAtTime(l[14],r,a),c.forwardX.setTargetAtTime(-l[8],r,a),c.forwardY.setTargetAtTime(-l[9],r,a),c.forwardZ.setTargetAtTime(-l[10],r,a),c.upX.setTargetAtTime(l[4],r,a),c.upY.setTargetAtTime(l[5],r,a),c.upZ.setTargetAtTime(l[6],r,a)):(c.setPosition(l[12],l[13],l[14]),c.setOrientation(-l[8],-l[9],-l[10],l[4],l[5],l[6])),e.forEach((d,u)=>{this.drives[u]&&this.driveSound(d,this.drives[u],n,r);const h=this.voices[u],f=d.spec.weapon;if(!h)return;if(!f){h.tone.gain.setTargetAtTime(0,r,o),h.whineGain.gain.setTargetAtTime(0,r,o);return}const m=d.body.rotors[f.rotor],x=Math.abs(m.spin);if(n!==h.t){const _=n-h.t;h.t>=0&&_>0&&_<.2?h.acc+=((x-h.spin)/_-h.acc)*Math.min(1,_/mt.accelerationSmoothing):h.acc=0,h.t=n,h.spin=x}const p=x*f.teeth/Al,g=Math.min(mt.weaponLevelCap,x*f.tipRadius/mt.weaponFullLevelTipSpeed)**mt.weaponLevelCurve*Cl(p,mt.weaponFadeInTeeth[0],mt.weaponFadeInTeeth[1]);h.src.playbackRate.setTargetAtTime(Math.max(.01,Math.min(Zy,p/Ky)),r,o),h.tone.gain.setTargetAtTime(mt.weaponToneLevel*g,r,o);const S=x*m.gear*Rl/Al;h.whine.frequency.setTargetAtTime(Math.max(20,Math.min(mt.whineMaxPitch,S)),r,o);const E=_i(h.acc/mt.spinUpFullWhine);h.whineGain.gain.setTargetAtTime(mt.weaponWhineLevel*(mt.weaponWhineSteadyShare*g+E)*Cl(S,mt.whineFadeIn[0],mt.whineFadeIn[1]),r,o),this.place(h.pan,nn(d.body.x,Xs(d.body.q,m.center)),r)})}driveSound(t,e,n,s){const r=t.body,o=mt.levelSmoothing,a=n-e.t,l=e.t>=0&&a>0&&a<.2,c=t.spec.drives.filter(p=>t.spec.wheels.some(g=>g.rotor===p.rotor)),d=p=>Math.abs(r.rotors[p].spin)*(t.spec.wheels.find(g=>g.rotor===p)?.radius??.025);if(n!==e.t){if(l&&e.q){let p=Q1(r.q,j1(e.q));p.w<0&&(p={w:-p.w,x:-p.x,y:-p.y,z:-p.z});const g=Math.hypot(p.x,p.y,p.z),S=g>1e-9?dn(Dt(p.x,p.y,p.z),2*Math.atan2(g,p.w)/g/a):Dt();e.w=Af(e.w,tn(S,e.w),Math.min(1,a/mt.turnRateSmoothing))}else e.w=Dt();e.q={...r.q},e.motors.forEach((p,g)=>{const S=c[g],E=S?d(S.rotor):0;l?p.acc+=((E-p.speed)/a-p.acc)*Math.min(1,a/mt.accelerationSmoothing):p.acc=0,p.speed=E}),e.t=n}let u=0,h=0;for(const p of t.spec.wheels){const g=r.rotors[p.rotor],S=Xs(r.q,g.axis),E=Xs(r.q,p.center),_=nn(r.x,E),M=Math.sqrt(Math.max(0,1-S.z*S.z));if(_.z-p.radius*M>mt.wheelOnFloorGap)continue;const w=Dt(0,0,-p.radius),v=nn(r.v,yn(e.w,nn(E,w))),y=dn(yn(S,w),g.spin);u+=M*Math.hypot(v.x,v.y),h+=M*Math.hypot(v.x+y.x,v.y+y.y)}const f=Math.max(1,t.spec.wheels.length),m=_i(u/f/mt.fullRollSpeed),x=_i((h/f-mt.skidDeadband)/mt.fullSkidSpeed);e.gain.gain.setTargetAtTime(mt.tyreRumbleLevel*Math.min(mt.rumbleCap,m**mt.rumbleCurve+mt.rumbleSkidShare*x),s,o),e.src.playbackRate.setTargetAtTime(mt.rumbleRateBase+mt.rumbleRatePerRoll*m+mt.rumbleRatePerSkid*x,s,o),e.lp.frequency.setTargetAtTime(mt.rumbleLowpass+mt.scrubLowpassRise*x,s,o),e.motors.forEach((p,g)=>{const S=c[g];if(!S){p.gain.gain.setTargetAtTime(0,s,o);return}const E=r.rotors[S.rotor],_=Math.abs(E.spin)*E.gear/Al,M=_*Rl;p.osc.frequency.setTargetAtTime(Math.max(1,Math.min(mt.whineMaxPitch/Rl,_)),s,o),p.grit.playbackRate.setTargetAtTime(mt.gritRateBase+mt.gritRatePerSpeed*_i(p.speed/mt.fullRollSpeed),s,o);const w=_i(Math.abs(p.acc)/mt.fullPullAcceleration);p.gain.gain.setTargetAtTime(mt.driveMotorLevel*(mt.driveCruiseShare*_i(p.speed/mt.fullRollSpeed)+w)*Cl(M,mt.whineFadeIn[0],mt.whineFadeIn[1]),s,o)}),this.place(e.pan,r.x,s)}place(t,e,n){t.positionX.setTargetAtTime(e.x,n,mt.placeSmoothing),t.positionY.setTargetAtTime(e.y,n,mt.placeSmoothing),t.positionZ.setTargetAtTime(e.z,n,mt.placeSmoothing)}hit(t){const e=this.ctx;if(!e||e.state!=="running"||t.E<mt.hitMinEnergy)return;const n=e.currentTime,s=cw(t.E);if(n-this.last.at<mt.hitGap&&s<=this.last.L||this.playing>=mt.maxHitSounds&&s<mt.crowdedHitMinLevel)return;this.last={at:n,L:s};const r=lw(t.part,t.mat),o=this.hits.get(r);let a=Math.floor(Math.random()*o.length);a===this.lastVariant.get(r)&&(a=(a+1)%o.length),this.lastVariant.set(r,a);const l=this.panner(e);l.positionX.value=t.p[0],l.positionY.value=t.p[1],l.positionZ.value=t.p[2],l.connect(this.bus);const c=(mt.hitRateSmall-mt.hitKindDrop[r]*s)*te(mt.hitRateRandom,Math.random()),d=[[o[a],mt.hitSoundLevel*mt.hitKindLevel[r]*(mt.hitQuietest+mt.hitLoudnessRange*s**mt.hitLoudnessCurve),c]];s>mt.thumpFrom&&d.push([this.thumps[a%this.thumps.length],mt.hitSoundLevel*mt.thumpLevel*mt.hitKindThump[r]*((s-mt.thumpFrom)/(1-mt.thumpFrom))**mt.thumpCurve,mt.thumpRate]);let u=d.length;this.playing++;for(const[h,f,m]of d){const x=new AudioBufferSourceNode(e,{buffer:h,playbackRate:m}),p=new GainNode(e,{gain:f});x.connect(p).connect(l),x.onended=()=>{p.disconnect(),--u===0&&(l.disconnect(),this.playing--)},x.start(n)}}}function dw(i,t){const e=document.getElementById("sound-ctl"),n=document.getElementById("mute"),s=document.getElementById("vol"),r=s.querySelector(".track"),o=s.querySelector(".fill"),a=s.querySelector(".knob"),l=()=>{const h=`${(100*i.volume).toFixed(1)}%`;n.setAttribute("aria-pressed",String(i.muted)),e.classList.toggle("muted",i.muted),e.classList.toggle("silent",i.volume===0),o.style.height=h,a.style.bottom=h,s.setAttribute("aria-valuenow",String(Math.round(100*i.volume)))};n.addEventListener("mousedown",h=>h.preventDefault()),n.addEventListener("click",t);const c=h=>{const f=r.getBoundingClientRect();i.setVolume((f.bottom-h)/f.height),i.muted&&i.volume>0&&t(),l()};let d=null;s.addEventListener("pointerdown",h=>{h.preventDefault(),d=h.pointerId,s.setPointerCapture(h.pointerId),e.classList.add("dragging"),c(h.clientY)}),s.addEventListener("pointermove",h=>{h.pointerId===d&&c(h.clientY)});const u=h=>{h.pointerId===d&&(d=null,e.classList.remove("dragging"))};return s.addEventListener("pointerup",u),s.addEventListener("pointercancel",u),s.addEventListener("lostpointercapture",u),l(),l}function fw(i){if(!i)return"";const t=i.search(/[.:;](\s|$)/),e=(t<0?i:i.slice(0,t)).replace(/\s*\([^)]*\)/g,"").trim();return e?`${e}.`:""}function pw(i){return Object.entries(i).map(([t,e])=>({id:t.split("/").pop().replace(/\.json$/,""),name:e.name,blurb:fw(e.description)})).sort((t,e)=>t.id<e.id?-1:t.id>e.id?1:0)}const r0=100,o0=2e3,Ll=50,a0="roborsim2.failsafeMs";function mw(){const i=Number.parseFloat(localStorage.getItem(a0)??"");return Number.isFinite(i)&&i>=r0&&i<=o0?i:null}const Dl=Ic.menuVolumeStep,Or=["resume","player","opponent","driver","restart","hulls","volume","mute","failsafe","calibrate","controls"],gw={resume:"Resume",player:"Your robot",opponent:"Opponent",driver:"Opponent driver",restart:"Restart",hulls:"Collision shapes",volume:"Volume",mute:"Sound",failsafe:"Receiver failsafe",calibrate:"Transmitter setup",controls:"Controls"},vw={driver:"O",restart:"R",hulls:"H",mute:"M",calibrate:"C",controls:"K"},Ed=new Set(["player","opponent","driver","hulls","volume","mute","failsafe"]),Vo=(i,t)=>(i%t+t)%t,_w={good:"The AI drives as real drivers do, reacting 150 ms late. T sets how patient it is.",max:"The AI reacts at once, leads your motion and takes every opening."};class xw{open=!1;page="main";sel=0;onOpenChange=()=>{};host;constructor(t){this.host=t}get row(){return Or[this.sel]}setOpen(t){t!==this.open&&(this.open=t,this.page="main",this.onOpenChange(t))}toggle(){this.setOpen(!this.open)}move(t){this.page==="main"&&(this.sel=Vo(this.sel+t,Or.length))}select(t){const e=Or.indexOf(t);e>=0&&(this.sel=e)}key(t){if(t==="Escape")return this.open?this.page==="controls"?this.page="main":this.setOpen(!1):this.setOpen(!0),!0;if(!this.open)return!1;if(this.page==="controls")return t==="Enter"||t==="NumpadEnter"||t==="Space"||t==="Backspace"||t==="ArrowLeft"?(this.page="main",!0):!1;switch(t){case"ArrowUp":return this.move(-1),!0;case"ArrowDown":return this.move(1),!0;case"ArrowLeft":return this.change(this.row,-1),!0;case"ArrowRight":return this.change(this.row,1),!0;case"Enter":case"NumpadEnter":case"Space":return this.activate(this.row),!0}return!1}valued(t){return Ed.has(t)}change(t,e){const n=this.host,[s,r]=n.names(),o=n.robots.map(a=>a.id);switch(t){case"player":{const a=o[Vo(o.indexOf(s)+e,o.length)];if(a===void 0||a===s)return;n.restart([a,r]);return}case"opponent":{const a=o[Vo(o.indexOf(r)+e,o.length)];a!==void 0&&a!==r&&n.restart([s,a]);return}case"driver":{const a=n.opponentOn()?Ks.indexOf(n.opponentMode())+1:0,l=Vo(a+e,Ks.length+1);if(l===0){n.setOpponentOn(!1);return}n.setOpponentMode(Ks[l-1]),n.setOpponentOn(!0);return}case"hulls":n.toggleHulls();return;case"mute":n.toggleMute();return;case"volume":{const a=Math.max(0,Math.min(1,Math.round((n.volume()+e*Dl)/Dl)*Dl));n.setVolume(a),n.muted()&&a>0&&e>0&&n.toggleMute();return}case"failsafe":{const a=Math.max(r0,Math.min(o0,Math.round((n.failsafeMs()+e*Ll)/Ll)*Ll));a!==n.failsafeMs()&&n.setFailsafeMs(a);return}}}activate(t){switch(t){case"resume":this.setOpen(!1);return;case"restart":this.host.restart(null),this.setOpen(!1);return;case"calibrate":this.host.calibrate(),this.setOpen(!1);return;case"controls":this.page="controls";return;case"volume":return;default:Ed.has(t)&&this.change(t,1)}}label(t){return gw[t]}shortcut(t){return vw[t]??""}value(t){const e=this.host,n=s=>e.robots.find(r=>r.id===s)?.name??s;switch(t){case"player":return n(e.names()[0]);case"opponent":return n(e.names()[1]);case"driver":return e.opponentOn()?Dc[e.opponentMode()]:"off";case"hulls":return e.hulls()?"on":"off";case"volume":return`${Math.round(100*e.volume())} %`;case"mute":return e.muted()?"muted":"on";case"failsafe":return`${Math.round(e.failsafeMs())} ms`;default:return""}}note(t){const e=this.host,n=s=>e.robots.find(r=>r.id===s)?.blurb??"";switch(t){case"player":return n(e.names()[0]);case"opponent":return n(e.names()[1]);case"driver":return`${e.opponentOn()?_w[e.opponentMode()]:"The opponent sits still."} It is held while this menu is open.`;case"restart":return"Start the match again with the same robots.";case"hulls":return"Draw the physics' collision shapes instead of the CAD.";case"failsafe":return"Set it to your receiver's failsafe time: with no input for this long, your channels go to 0.";case"calibrate":return"Choose and calibrate the transmitter.";default:return""}}}const Sw=i=>i.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]);function Mw(i,t,e){const n=e==="INPUT"||e==="SELECT"||e==="TEXTAREA";if(!i.open&&t!=="Escape"&&n)return{used:!1,prevent:!1};const s=i.key(t),r=t==="Space"||t==="Enter"||t==="NumpadEnter"||t.startsWith("Arrow");return{used:s,prevent:s||i.open&&r}}function yw(i){const{input:t,sound:e}=i;let n=mw();n!==null&&i.send({type:"failsafe",ms:n});const s=new xw({robots:pw(i.files),names:i.names,restart:i.restart,opponentOn:()=>t.opponentOn,setOpponentOn:h=>{t.opponentOn=h},opponentMode:()=>t.opponentMode,setOpponentMode:h=>{t.opponentMode=h},hulls:i.hulls,toggleHulls:()=>{t.hullToggle=!0},volume:()=>e.volume,setVolume:h=>{e.setVolume(h),i.showSound()},muted:()=>e.muted,toggleMute:()=>{t.muteToggle=!0},failsafeMs:()=>n??i.defaultFailsafeMs,setFailsafeMs:h=>{n=h,localStorage.setItem(a0,String(h)),i.send({type:"failsafe",ms:h})},calibrate:()=>{i.cal.visible||i.cal.toggle()}}),r=document.getElementById("menu"),o=document.querySelector("#keys table")?.outerHTML??"";let a="",l="";const c=()=>{s.page==="controls"?r.innerHTML=`<div class="box panel"><h1>Controls</h1><div class="keylist">${o}</div><div class="row sel" data-act="back"><span class="label">Back</span></div></div>`:r.innerHTML='<div class="box panel"><h1>RoborSim2</h1>'+Or.map(h=>`<div class="row" data-row="${h}"><span class="label">${Sw(s.label(h))}</span>`+(s.valued(h)?'<span class="value"><b data-d="-1">&#9664;</b><span></span><b data-d="1">&#9654;</b></span>':"")+(s.shortcut(h)?`<kbd>${s.shortcut(h)}</kbd>`:"")+"</div>").join("")+'<div class="note"></div><div class="hint">&#8593; &#8595; choose &#183; &#9664; &#9654; change &#183; Enter select &#183; Esc close</div></div>',a=s.page,l=""},d=()=>{if(!s.open||(a!==s.page&&c(),s.page!=="main"))return;const h=Or.map(f=>s.value(f)).join("|")+`|${s.sel}|${s.note(s.row)}`;if(h!==l){l=h;for(const f of r.querySelectorAll(".row")){const m=f.dataset.row;f.classList.toggle("sel",m===s.row);const x=f.querySelector(".value > span");x&&(x.textContent=s.value(m))}r.querySelector(".note").textContent=s.note(s.row)}},u=()=>{s.open&&(d(),requestAnimationFrame(u))};return s.onOpenChange=h=>{h&&document.activeElement?.blur?.(),t.setMenuOpen(h),r.hidden=!h,a="",h&&(d(),requestAnimationFrame(u))},addEventListener("keydown",h=>{if(h.code==="Escape"&&h.repeat){h.preventDefault();return}const f=Mw(s,h.code,h.target?.tagName);f.prevent&&h.preventDefault(),f.used&&d()}),r.addEventListener("mousedown",h=>h.preventDefault()),r.addEventListener("mousemove",h=>{const f=h.target.closest("[data-row]");f&&s.row!==f.dataset.row&&(s.select(f.dataset.row),d())}),r.addEventListener("click",h=>{const f=h.target;if(f===r){s.setOpen(!1);return}if(f.closest("[data-act=back]")){s.page="main",d();return}const m=f.closest("[data-row]");if(!m)return;const x=m.dataset.row;s.select(x);const p=f.closest("[data-d]");p?s.change(x,Number(p.dataset.d)):s.activate(x),d()}),s}const ww=500;function bw(i,t,e=0){if(!i.length)return null;let n=i.length-1;for(;n>0&&i[n].wall>t;)n--;const s=Math.min(n+1,i.length-1),r=i[n],o=i[s],a=o.wall>r.wall?Math.min(1,Math.max(0,(t-r.wall)/(o.wall-r.wall))):0,l=n===s?Math.min(e,Math.max(0,t-r.wall)):0;return{i:n,j:s,k:a,ahead:l}}const Ew=.5,Tw=.1,Aw=.2,Rw=40,Cw=.02,Pw=50,Lw=4,Dw=3,Td=i=>{const t=[...i].sort((n,s)=>n-s),e=t.length>>1;return t.length%2?t[e]:(t[e-1]+t[e])/2};class Iw{level=NaN;spread=0;late=0;delay=0;lastStamp=NaN;lastFrame=NaN;seed=[];waited=!1;margin;constructor(t=Ew){this.margin=t}heard(t,e){if(this.late=this.late?.9*this.late+.1*(e-t):e-t,Number.isFinite(this.lastStamp)&&this.waited){this.waited=!1;const n=e-this.lastStamp;if(Number.isFinite(this.level)){const s=3*Math.max(this.spread,.5),r=Math.max(-s,Math.min(s,n-this.level));this.level+=.1*r,this.spread+=.1*(Math.abs(r)-this.spread)}else if(this.seed.push(n)===Lw){const s=Td(this.seed);this.spread=Td(this.seed.map(r=>Math.abs(r-s))),this.level=s,this.seed=[]}}this.lastStamp=t}get target(){return this.level+this.margin*this.spread}at(t,e){this.waited=!0;const n=this.target;let s=Math.max(Dw,t-e);if(Number.isFinite(n)&&Number.isFinite(this.lastFrame)){const o=Math.min(50,Math.max(0,t-this.lastFrame)),a=Math.min(Aw,Math.max(Cw,(this.delay-n)/Rw))*o;s=Math.min(this.delay+Tw*o,Math.max(this.delay-a,n)),s>n+Pw&&(s=Math.max(n,t-e))}this.lastFrame=t;const r=Math.min(t-s,e);return this.delay=t-r,r}restart(){this.level=NaN,this.spread=0,this.late=0,this.delay=0,this.seed=[],this.lastStamp=NaN,this.lastFrame=NaN,this.waited=!1}}function Nw(i,t,e){let[n,s,r,o]=t,a=i[0]*n+i[1]*s+i[2]*r+i[3]*o;a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e,c=e;if(a<.9995){const h=Math.acos(a),f=Math.sin(h);l=Math.sin((1-e)*h)/f,c=Math.sin(e*h)/f}const d=[l*i[0]+c*n,l*i[1]+c*s,l*i[2]+c*r,l*i[3]+c*o],u=Math.hypot(...d);return[d[0]/u,d[1]/u,d[2]/u,d[3]/u]}function Fw(i,t,e,n,s=0){const r=(a,l)=>a+(l-a)*e,o=[r(i.v[0],t.v[0]),r(i.v[1],t.v[1]),r(i.v[2],t.v[2])];return{x:[r(i.x[0],t.x[0])+o[0]*s,r(i.x[1],t.x[1])+o[1]*s,r(i.x[2],t.x[2])+o[2]*s],q:Nw(i.q,t.q,e),v:o,angles:i.angles.map((a,l)=>a+.5*(i.spins[l]+t.spins[l])*e*n+r(i.spins[l],t.spins[l])*s),spins:i.spins.map((a,l)=>r(a,t.spins[l])),V:r(i.V,t.V)}}var Uw=["whopper","crawlspace","trapdoor"];const l0=Object.assign({"../../robots/crawlspace.json":O0,"../../robots/flapjack.json":K0,"../../robots/trapdoor.json":op,"../../robots/whopper.json":vp}),Ow=i=>Object.entries(l0).find(([t])=>t.endsWith(`/${i}.json`))[1],c0=Object.fromEntries(Object.entries(l0).filter(([i])=>Uw.includes(i.split("/").pop().replace(/\.json$/,"")))),hi=new N1({antialias:!1});hi.setPixelRatio(Math.min(je.maxPixelRatio,devicePixelRatio));document.getElementById("view").appendChild(hi.domElement);const zw=new DM(hi.domElement.style,performance.now()),oi=new Kc;oi.background=Qf;const ai=new Vn(uh.cameraFieldOfView,1,.01,50);ai.up.set(0,0,1);ai.position.set(...uh.cameraStart);const fh=new U1(ai,hi.domElement);fh.target.set(...uh.cameraTarget);fh.update();Ty(to);oi.add(Ay(to));const h0=new Vy(to);oi.add(h0.group);const zr=new zy(to.size/2);oi.add(zr.group);const Jn=new Cy(hi),Hs=new Py(hi,oi);Hs.setLight(De.uDirDir.value[0]);const ph=new Wy(hi),u0="roborsim2.video";let ts=Math.max(0,Ui.findIndex(i=>i.name===localStorage.getItem(u0)));Jn.setMode(Ui[ts]);const d0=new Worker(new URL("/RoborSim2-play/assets/simworker-Dau9Ve7W.js",import.meta.url),{type:"module"}),mh=i=>d0.postMessage(i);let cs=null;const hs=new uw;let f0=0;const Hn=[],Zs=new Iw;let Oc=0,kr=0;const Ir=new Map;let no=null;const us=[];d0.onmessage=i=>{if(i.data.epoch!==f0)return;if(i.data.type==="error"){no=i.data,console.error(`physics stopped: ${i.data.message} (hit seed ${i.data.seed})`);return}Zs.heard(i.data.wall,performance.timeOrigin+performance.now()),Hn.push(i.data),Hn.length>256&&Hn.shift();const t=Ir.get(i.data.inputSeq);t!==void 0&&(kr=kr?(1-oe.infoLagSmoothing)*kr+oe.infoLagSmoothing*(performance.now()-t):performance.now()-t),cs=i.data;for(const e of i.data.fx)us.push(e),us.length>64&&us.shift(),hs.hit(e)};let Gn=["whopper","crawlspace"],ds=[],Br=!1;function p0(){for(const i of ds)oi.remove(i.view.group),i.view.group.traverse(t=>{t instanceof Ce&&t.geometry.dispose()});Hs.clear(),ds=Gn.map((i,t)=>{const e=Ow(i),n=new sM(bM(e,LM));NM(n,e,t);const s={x:Wt(e.cog[0]),y:Wt(e.cog[1]),z:Wt(e.cog[2])},r=new by(n,t===0?Ae.playerColour:Ae.opponentColour,i,s);return r.setShowHulls(Br),r.onCad=()=>{ds.some(o=>o.view===r)&&Jn.warm(oi,ai,Hs.black)},oi.add(r.group),Hs.add(r.group),{robot:n,view:r,file:e}}),Jn.warm(oi,ai,Hs.black)}p0();function oa(i){i&&p0(),cs=null,no=null,Hn.length=0,Zs.restart(),zr.clear(),us.length=0,mh({type:"reset",names:Gn,epoch:++f0})}let Wo=0;function kw(i,t){const e=i.body;e.x={x:t.x[0],y:t.x[1],z:t.x[2]},e.q={x:t.q[0],y:t.q[1],z:t.q[2],w:t.q[3]},e.v={x:t.v[0],y:t.v[1],z:t.v[2]},e.rotors.forEach((n,s)=>{n.angle=t.angles[s],n.spin=t.spins[s]}),i.last.V=t.V}const ge=new GM,zc=new $M(document.getElementById("cal"),ge),aa=document.getElementById("debug"),Ad=document.getElementById("keys"),m0=dw(hs,()=>{ge.muteToggle=!0});yw({files:c0,input:ge,sound:hs,showSound:m0,send:mh,cal:zc,defaultFailsafeMs:ww,names:()=>Gn,hulls:()=>Br,restart:i=>{i&&(Gn=i),oa(!!i)}});function gh(){const i=innerWidth,t=innerHeight;hi.setSize(i,t),ai.aspect=i/t,ai.updateProjectionMatrix();const e=hi.getDrawingBufferSize(new zt);Jn.setSize(e.x,e.y),ph.resize(Jn.w,Jn.h)}addEventListener("resize",gh);gh();let kc=[0,0,0],g0="keyboard",v0="keyboard",Rd="";function _0(i){const t=ge.commands(),e=`${t.cmd.join()},${ge.opponentDrives},${ge.opponentMode},${ge.opponentTempo}`;v0=t.status,!(!i&&e===Rd)&&(kc=t.cmd,g0=t.source,Rd=e,Ir.set(++Oc,performance.now()),Ir.size>512&&Ir.delete(Ir.keys().next().value),mh({type:"input",cmd:kc,opponentOn:ge.opponentDrives,opponentMode:ge.opponentMode,opponentTempo:ge.opponentTempo,seq:Oc}))}setInterval(()=>_0(!1),4);let Bc=60,Il=performance.now(),la=0,ca="",Cd=0,Nl=1;const x0=new IM;let Fl=null;function S0(i){Bc=(1-oe.infoFpsSmoothing)*Bc+oe.infoFpsSmoothing*(1e3/Math.max(1,i-Il));const t=Math.min(ft.effectsMaxFrame,Math.max(0,i-Il)/1e3);if(Il=i,zr.update(t),h0.update(i/1e3,ai),ge.swapRequested&&(ge.swapRequested=!1,Gn=[Gn[1],Gn[0]],oa(!0)),ge.cycleRequested){ge.cycleRequested=!1;const s=Object.keys(c0).map(o=>o.split("/").pop().replace(/\.json$/,"")).sort(),r=s[(s.indexOf(Gn[1])+1)%s.length];r&&r!==Gn[1]&&(Gn=[Gn[0],r],oa(!0))}if(ge.resetRequested&&(ge.resetRequested=!1,oa(!1)),ge.calToggle&&(ge.calToggle=!1,zc.toggle()),ge.hullToggle){ge.hullToggle=!1,Br=!Br;for(const s of ds)s.view.setShowHulls(Br)}ge.infoToggle&&(ge.infoToggle=!1,aa.hidden=!aa.hidden),ge.keysToggle&&(ge.keysToggle=!1,Ad.hidden=!Ad.hidden),ge.videoToggle&&(ge.videoToggle=!1,ts=(ts+1)%Ui.length,localStorage.setItem(u0,Ui[ts].name),Jn.setMode(Ui[ts]),gh(),ca=`Video: ${Ui[ts].name}`,la=i+oe.bannerShown),ge.muteToggle&&(ge.muteToggle=!1,hs.toggleMute(),m0(),ca=hs.muted?"Sound: off":"Sound: on",la=i+oe.bannerShown),_0(!0),x0.sent(Oc);const e=ge.pad()?"transmitter":"keyboard";Fl&&e!==Fl&&(ca=e==="transmitter"?"Transmitter":"Keyboard",la=i+oe.bannerShown),Fl=e;const n=Hn.length?bw(Hn,Zs.at(performance.timeOrigin+i,Hn[Hn.length-1].wall)):null;if(n){const s=Hn[n.i],r=Hn[n.j],o=cs?.ratio??1,a=t*o;Wo=s.time+n.k*(r.time-s.time)+n.ahead/1e3*o,ds.forEach((l,c)=>{kw(l.robot,Fw(s.robots[c],r.robots[c],n.k,r.time-s.time,n.ahead/1e3*o)),l.view.sync(a)}),n.i>1&&Hn.splice(0,n.i-1);for(let l=0;l<us.length;){const c=us[l];if(c.t>Wo){l++;continue}us.splice(l,1),c.t>Wo-ft.lateHitEffectDrop&&zr.hit(c)}}fh.update(),Hs.update(),Bw(i),Jn.render(oi,ai,ph.texture,zr.overlay),zw.drawn(!!(n||no),hi.getContext().isContextLost(),i),hs.update(ai,ds.map(s=>s.robot),Wo),zc.update(),aa.hidden||Hw(),requestAnimationFrame(S0)}function Bw(i){cs?.slow&&(Cd=i+oe.slowHold),Nl+=((cs?.ratio??1)-Nl)*oe.slowSmoothing;const t=x0.shown(v0==="lost: failsafe",cs);ph.draw({banner:ca,bannerAlpha:Math.max(0,Math.min(1,(la-i)/oe.bannerFade)),warning:no?"Physics stopped: press R":t&&i%oe.warningBlinkPeriod<oe.warningBlinkOn?"Transmitter lost: failsafe":"",slow:i<Cd?Math.round(Nl*100):null})}function Hw(){const i=(a,l)=>`<div class="row"><span>${a}</span><span>${l}</span></div>`,[t,e]=ds,n=a=>{const l=a.spec.weapon?.rotor;return l===void 0?"none":`${(a.body.rotors[l].spin*60/(2*Math.PI)).toFixed(0)} rpm`},s=a=>Math.hypot(a.body.v.x,a.body.v.y).toFixed(2),r=cs,o=e.file.weapon?.kind!=="vertical";aa.innerHTML="<h1>RoborSim2 · info</h1>"+i("You",`${t.file.name} (P swaps)`)+i("Input",g0)+i("Channels L / R / W",kc.map(a=>a.toFixed(2)).join(" / "))+i("Speed",`${s(t.robot)} m/s`)+i("Weapon",n(t.robot))+i("Battery",`${t.robot.last.V.toFixed(1)} V`)+i("Opponent",`${e.file.name} (${ge.opponentOn?`AI, ${Dc[ge.opponentMode]}${o?`, ${ed(ge.opponentTempo)}`:""}: ${r?.opponentState??""}`:`still; AI on O, ${Dc[ge.opponentMode]} (G)${o?`, ${ed(ge.opponentTempo)} (T)`:""}`}), ${s(e.robot)} m/s`)+i("Weapon hits found",String(r?.hits??0))+i("Hits applied",r?.reference?String(r.applied):"none (no reference set)")+i("Sim speed",`${((r?.ratio??0)*100).toFixed(0)} % of real time`)+i("Physics step",`${(r?.stepUs??0).toFixed(0)} us`)+i("Input lag",`${kr.toFixed(1)} ms to the physics, ${(kr+Math.max(0,(no?Zs.target:Zs.delay)-Zs.late)).toFixed(1)} ms to the picture's state`)+i("Frame rate",`${Bc.toFixed(0)} fps`)+i("Video",`${Ui[ts].name}, ${Jn.w} x ${Jn.h}`)+i("Sound",hs.status)+(r?.reference?`<div class="note">Hits on bodies and wheels draw on ${r.reference.toLocaleString()} real NHRL hits (PHYSICS.md section 8); blade on blade is pure physics.</div>`:'<div class="note">Blade-on-blade hits are applied (pure physics). Hits on bodies and wheels are found but not applied in this web version.</div>')}Jn.compiled().then(()=>requestAnimationFrame(S0));
