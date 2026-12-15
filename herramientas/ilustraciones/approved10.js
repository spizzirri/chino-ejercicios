// 10 escenas v6 aprobadas por Damian (copiadas tal cual de samples_v6/gen.js)
const {lg,shadow,drop,spark}=require("./lib.js");
const S={};
S['猫']={bg:['#BFE3F7','#8CCBEF'],defs:lg('m-fur','#F9BE76','#EE8A3C'),art:
shadow(242,328,98)+
'<path d="M100 110 C130 130 150 170 152 215 C154 260 146 288 135 300" stroke="#EE8A3C" stroke-width="36" fill="none" stroke-linecap="round"/>'+
'<path d="M100 110 C130 130 150 170 152 215 C154 260 146 288 135 300" stroke="#C9651F" stroke-width="36" fill="none" stroke-dasharray="7 24"/>'+
'<path d="M184 206 L190 150 L234 196 Z" fill="url(#m-fur)"/><path d="M193 196 L196 166 L219 194Z" fill="#F7A9BC"/>'+
'<path d="M250 193 L292 146 L300 200 Z" fill="url(#m-fur)"/><path d="M264 192 L289 162 L293 195Z" fill="#F7A9BC"/>'+
'<path d="M178 204 C178 194 186 190 198 190 L288 186 C300 186 306 194 306 206 L302 290 C300 306 290 314 272 314 L206 314 C188 314 180 304 180 290 Z" fill="url(#m-fur)"/>'+
'<path d="M296 200 L292 296 C290 306 282 312 272 313 C288 300 292 250 296 200Z" fill="#D9722B" opacity=".45"/>'+
'<ellipse cx="238" cy="276" rx="46" ry="30" fill="#FFEBD2"/>'+
'<path d="M224 196 q5 10 0 20 M240 194 v22 M256 194 q-5 10 0 20" stroke="#C9651F" stroke-width="5" stroke-linecap="round" fill="none"/>'+
'<ellipse cx="211" cy="222" rx="13" ry="15" fill="#86D45A"/><ellipse cx="211" cy="223" rx="4.5" ry="11" fill="#1d1d1d"/><circle cx="215" cy="216" r="3.5" fill="#fff"/>'+
'<ellipse cx="268" cy="219" rx="13" ry="15" fill="#86D45A"/><ellipse cx="268" cy="220" rx="4.5" ry="11" fill="#1d1d1d"/><circle cx="272" cy="213" r="3.5" fill="#fff"/>'+
'<path d="M229 256 L247 256 L238 266 Z" fill="#F27A9B"/><path d="M238 266 q-8 10 -16 4 M238 266 q8 10 16 4" stroke="#5a3a2a" stroke-width="3" fill="none" stroke-linecap="round"/>'+
'<ellipse cx="204" cy="264" rx="10" ry="6" fill="#F7A1B5" opacity=".75"/><ellipse cx="274" cy="260" rx="10" ry="6" fill="#F7A1B5" opacity=".75"/>'+
'<path d="M194 262 L150 254 M194 270 L152 276 M284 258 L332 248 M284 266 L332 272" stroke="#5a3a2a" stroke-width="2.5" stroke-linecap="round"/>'+
'<ellipse cx="208" cy="316" rx="19" ry="10" fill="#FFEBD2"/><ellipse cx="268" cy="316" rx="19" ry="10" fill="#FFEBD2"/><path d="M202 312 v7 M214 312 v7 M262 312 v7 M274 312 v7" stroke="#E2B48A" stroke-width="2"/>'};
S['狗']={bg:['#FFE9C4','#F8CC92'],defs:lg('d-fur','#E6B57F','#C98B50'),art:
shadow(236,326,100)+
'<path d="M104 102 C130 125 148 165 150 210 C152 255 145 285 136 296" stroke="#B5804F" stroke-width="30" fill="none" stroke-linecap="round"/>'+
'<path d="M66 108 q-9 12 0 24 M52 98 q-14 18 0 38" stroke="#8a5a35" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".6"/>'+
'<path d="M188 152 C200 138 278 136 292 150 C302 166 298 260 286 290 C278 306 240 310 220 302 C198 294 186 272 186 240 Z" fill="url(#d-fur)"/>'+
'<ellipse cx="272" cy="244" rx="15" ry="20" fill="#B97A43" opacity=".7"/>'+
'<path d="M282 142 C302 150 316 194 304 224 C292 210 286 182 278 160 Z" fill="#7E4E2A"/>'+
'<ellipse cx="214" cy="222" rx="38" ry="31" fill="#FCEBD6"/>'+
'<path d="M214 214 v10 q-10 10 -18 2 M214 224 q10 10 18 2" stroke="#4a3020" stroke-width="3" fill="none" stroke-linecap="round"/>'+
'<path d="M204 236 C204 262 226 262 226 236 Z" fill="#F27A9B"/><path d="M215 238 v14" stroke="#D45478" stroke-width="2"/>'+
'<ellipse cx="214" cy="205" rx="12" ry="8.5" fill="#2b2b2b"/><circle cx="210" cy="202" r="2.6" fill="#fff"/>'+
'<ellipse cx="236" cy="170" rx="12" ry="7" fill="#F3D1A8"/><ellipse cx="270" cy="168" rx="12" ry="7" fill="#F3D1A8"/>'+
'<circle cx="234" cy="180" r="8.5" fill="#2b2b2b"/><circle cx="237" cy="177" r="2.6" fill="#fff"/><circle cx="268" cy="177" r="8.5" fill="#2b2b2b"/><circle cx="271" cy="174" r="2.6" fill="#fff"/>'+
'<path d="M226 78 C200 100 176 150 172 188 C188 198 204 188 208 166 C216 130 232 100 226 78 Z" fill="#7E4E2A"/><path d="M220 96 C206 120 192 150 186 180" stroke="#9C6538" stroke-width="5" fill="none" stroke-linecap="round"/>'+
'<path d="M196 290 C230 306 262 302 288 288" stroke="#E63946" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="242" cy="306" r="9" fill="#FFC93C"/><circle cx="242" cy="306" r="4" fill="#E0A100"/>'};
S['牛']={bg:['#CBEAFB','#94CDEF'],defs:lg('n-snout','#F9C3CE','#EE9AAB'),art:
'<path d="M0 322 Q200 292 400 322 V400 H0Z" fill="#86CC72"/><path d="M0 346 Q200 322 400 350 V400 H0Z" fill="#6DB85C"/>'+
'<path d="M40 330 q4 -12 8 0 M340 326 q4 -12 8 0 M70 352 q4 -12 8 0" stroke="#4E9A43" stroke-width="3" fill="none"/><circle cx="352" cy="352" r="6" fill="#fff"/><circle cx="352" cy="352" r="2.5" fill="#FFC93C"/>'+
'<path d="M84 222 C64 208 60 240 84 250 C104 256 128 242 134 228 Z" fill="#F4ECE2"/><path d="M92 230 C84 230 86 242 96 244 C108 246 118 238 120 232 Z" fill="#F7A9BC"/>'+
'<path d="M320 204 C340 192 344 220 322 230 C304 238 282 228 276 214 Z" fill="#F4ECE2"/><path d="M312 210 C320 210 318 222 308 224 C296 226 288 220 286 214Z" fill="#F7A9BC"/>'+
'<path d="M146 104 C128 118 116 150 112 184 L134 180 C138 150 146 128 154 112 Z" fill="#F6E7BE"/><path d="M146 104 C138 112 132 122 128 132 L136 136 C140 126 144 116 150 108Z" fill="#CDB98A"/>'+
'<path d="M252 140 C268 118 280 102 294 92 C296 116 286 138 270 152 Z" fill="#F6E7BE"/><path d="M294 92 C290 100 286 106 282 112 L288 116 C292 108 294 100 294 92Z" fill="#CDB98A"/>'+
'<path d="M128 152 C130 128 282 124 288 152 C294 202 292 262 272 292 L140 296 C118 262 122 202 128 152Z" fill="#FFFFFF"/><path d="M272 150 C288 170 288 250 268 292 L250 294 C276 250 276 190 272 150Z" fill="#E9E4DD"/>'+
'<path d="M140 158 C152 146 188 150 190 176 C192 200 160 206 146 196 C132 186 132 168 140 158Z" fill="#3D3B4F"/><path d="M236 142 C258 136 282 148 284 170 C270 166 248 160 236 142Z" fill="#3D3B4F"/>'+
'<circle cx="166" cy="180" r="13" fill="#fff"/><circle cx="166" cy="181" r="8.5" fill="#1d1d1d"/><circle cx="169" cy="177" r="3" fill="#fff"/><circle cx="248" cy="176" r="8.5" fill="#1d1d1d"/><circle cx="251" cy="172" r="3" fill="#fff"/>'+
'<path d="M134 256 C134 238 276 232 282 252 C288 292 272 320 206 322 C150 322 130 294 134 256Z" fill="url(#n-snout)"/>'+
'<ellipse cx="176" cy="282" rx="10" ry="13" fill="#C9667A"/><ellipse cx="238" cy="280" rx="10" ry="13" fill="#C9667A"/><path d="M180 304 q26 12 52 0" stroke="#C9667A" stroke-width="3" fill="none" stroke-linecap="round"/>'+
'<path d="M188 330 q15 -24 30 0 l5 10 h-40Z" fill="#FFC93C"/><circle cx="203" cy="344" r="5" fill="#C99400"/>'};
S['苹']={bg:['#DDF4CF','#A4D894'],defs:'<radialGradient id="a-red" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF7A7A"/><stop offset=".55" stop-color="#E63946"/><stop offset="1" stop-color="#B0172B"/></radialGradient>',art:
shadow(202,352,112,0.16)+
'<path d="M200 168 C240 140 322 150 324 240 C326 310 272 360 232 352 C216 349 206 344 200 344 C194 344 184 349 168 352 C128 360 74 310 76 240 C78 150 160 140 200 168 Z" fill="url(#a-red)"/>'+
'<path d="M292 190 C322 232 318 300 262 344 C292 300 302 250 292 190Z" fill="#9E1022" opacity=".45"/>'+
'<path d="M124 212 C130 186 152 172 170 174 C150 188 140 206 138 228 Z" fill="#fff" opacity=".8"/><ellipse cx="130" cy="244" rx="5" ry="9" fill="#fff" opacity=".6"/>'+
'<path d="M196 170 C194 150 188 132 180 118" stroke="#7A4E2D" stroke-width="10" stroke-linecap="round" fill="none"/>'+
'<path d="M222 128 C240 92 290 78 320 92 C302 124 258 140 222 128Z" fill="#4FAE52"/><path d="M222 128 C250 112 288 98 320 92 C290 84 240 100 222 128Z" fill="#79D27B"/><path d="M226 126 C256 112 288 99 316 93" stroke="#2F7D33" stroke-width="2.5" fill="none"/>'+
'<path d="M150 84 C120 60 92 64 78 82 C104 98 132 100 150 84Z" fill="#79D27B"/><path d="M148 84 C124 78 100 78 82 82" stroke="#2F7D33" stroke-width="2.5" fill="none"/>'+
spark(320,170,12,'#fff')+spark(70,300,8,'#fff')};
S['饭']={bg:['#FFE6CF','#F6C49B'],defs:lg('r-bowl','#7DB3E6','#3A74BF'),art:
shadow(260,326,94,0.18)+
'<path d="M184 236 C186 196 220 174 260 174 C300 174 336 196 338 236 Z" fill="#FFFFFF"/><path d="M190 230 C230 214 300 214 334 230 L338 236 H184Z" fill="#ECE8DC"/>'+
'<g fill="#E6E0D0"><ellipse cx="232" cy="196" rx="5" ry="2.5" transform="rotate(-20 232 196)"/><ellipse cx="270" cy="188" rx="5" ry="2.5" transform="rotate(15 270 188)"/><ellipse cx="300" cy="204" rx="5" ry="2.5" transform="rotate(30 300 204)"/><ellipse cx="214" cy="214" rx="5" ry="2.5"/><ellipse cx="252" cy="210" rx="5" ry="2.5" transform="rotate(40 252 210)"/><ellipse cx="318" cy="222" rx="5" ry="2.5"/></g>'+
'<path d="M176 236 L344 236 C342 282 312 312 284 318 L240 318 C210 312 178 284 176 236Z" fill="url(#r-bowl)"/><ellipse cx="260" cy="237" rx="84" ry="7" fill="#EAF2FB"/>'+
'<path d="M196 270 q16 -10 32 0 q16 10 32 0 q16 -10 32 0 q16 10 32 0" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/><path d="M190 252 C194 274 206 292 224 304" stroke="#fff" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>'+
'<rect x="236" y="316" width="48" height="10" rx="4" fill="#2C5D9E"/>'+
'<path d="M352 70 L198 196" stroke="#A8662F" stroke-width="7" stroke-linecap="round"/><path d="M360 86 L206 202" stroke="#C8803F" stroke-width="7" stroke-linecap="round"/>'+
'<path d="M236 166 C224 148 248 138 236 116 M266 162 C254 144 278 132 266 108" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>'+
'<path d="M116 190 C114 220 118 240 120 252 C106 258 106 282 124 286 C144 288 148 262 132 252 C132 232 132 212 130 190 Z" fill="#fff"/><path d="M124 286 C140 284 144 270 138 260" stroke="#D9D3C6" stroke-width="4" fill="none"/>'};
S['茶']={bg:['#EAF6DF','#BCE2AC'],defs:lg('t-cup','#FBF8F1','#DCD3C2'),art:
shadow(200,346,118,0.16)+
'<path d="M200 146 C160 160 110 200 80 244 C122 252 172 228 198 180 Z" fill="#5DB862"/><path d="M200 146 C170 180 130 214 80 244 C110 210 150 176 200 146Z" fill="#89D489"/><path d="M198 150 C160 186 120 216 86 242" stroke="#2F7D33" stroke-width="3" fill="none"/>'+
'<path d="M206 150 C252 160 312 190 338 218 C298 238 236 222 210 180 Z" fill="#5DB862"/><path d="M206 150 C250 168 300 196 338 218 C300 182 256 160 206 150Z" fill="#89D489"/><path d="M208 154 C256 180 300 202 334 217" stroke="#2F7D33" stroke-width="3" fill="none"/>'+
'<ellipse cx="198" cy="322" rx="100" ry="17" fill="#E9E2D4"/><ellipse cx="198" cy="320" rx="72" ry="10" fill="#D6CDBC"/>'+
'<path d="M258 242 C296 236 298 290 254 292" stroke="#E4DCCB" stroke-width="13" fill="none" stroke-linecap="round"/>'+
'<path d="M130 226 L264 226 C264 280 242 312 214 318 L180 318 C152 312 130 280 130 226Z" fill="url(#t-cup)"/>'+
'<path d="M136 254 H258" stroke="#5FB3A9" stroke-width="7"/><g fill="#5FB3A9"><circle cx="150" cy="270" r="3"/><circle cx="246" cy="270" r="3"/></g>'+
'<ellipse cx="197" cy="229" rx="66" ry="9" fill="#C98B3A"/><ellipse cx="180" cy="227" rx="20" ry="3" fill="#E9B46A"/>'+
'<path d="M176 214 C164 196 186 186 174 166 M222 212 C210 194 232 184 220 162" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/>'+
'<path d="M156 82 C150 66 162 56 170 54 C170 68 166 76 156 82Z M242 62 C246 46 260 40 268 42 C264 54 256 60 242 62Z" fill="#5DB862"/>'};
S['车']={bg:['#E2EFF8','#B5D2E8'],defs:lg('c-body','#F46A66','#D23636')+lg('c-win','#D9F3FF','#8CCDF3'),art:
'<rect x="0" y="300" width="400" height="100" fill="#8E99A6"/><path d="M10 352 H390" stroke="#fff" stroke-width="6" stroke-dasharray="26 18"/>'+
shadow(204,300,156,0.22)+
'<path d="M120 192 L142 126 C144 120 150 118 158 118 L252 114 C262 114 268 118 272 124 L302 188 Z" fill="#E04747"/>'+
'<path d="M138 184 L154 132 L190 130 L190 184Z" fill="url(#c-win)"/><path d="M206 184 L206 128 L250 126 L280 182Z" fill="url(#c-win)"/>'+
'<path d="M160 136 L176 136 L162 178 L148 178Z M216 134 L228 134 L214 176 L208 176Z" fill="#fff" opacity=".5"/>'+
'<path d="M70 200 C70 190 80 186 92 186 L312 182 C326 182 334 192 334 204 L336 252 C336 262 328 268 318 268 L84 272 C74 272 68 264 68 254 Z" fill="url(#c-body)"/>'+
'<path d="M70 240 L336 236 L336 252 C336 262 328 268 318 268 L84 272 C74 272 68 264 68 254Z" fill="#B42A30"/>'+
'<path d="M90 204 H318" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>'+
'<rect x="168" y="210" width="18" height="5" rx="2.5" fill="#7a1f22"/><rect x="220" y="208" width="18" height="5" rx="2.5" fill="#7a1f22"/>'+
'<ellipse cx="334" cy="214" rx="18" ry="16" fill="#FFF3B0" opacity=".6"/><ellipse cx="330" cy="214" rx="8" ry="11" fill="#FFE066"/><rect x="64" y="206" width="9" height="18" rx="3" fill="#8E1B1F"/><rect x="322" y="248" width="20" height="10" rx="4" fill="#9AA5B1"/>'+
'<circle cx="124" cy="272" r="35" fill="#2B2D42"/><circle cx="124" cy="272" r="19" fill="#C7CED6"/><circle cx="124" cy="272" r="7" fill="#8D99AE"/><path d="M106 262 A20 20 0 0 1 122 252" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>'+
'<circle cx="282" cy="268" r="35" fill="#2B2D42"/><circle cx="282" cy="268" r="19" fill="#C7CED6"/><circle cx="282" cy="268" r="7" fill="#8D99AE"/><path d="M264 258 A20 20 0 0 1 280 248" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>'};
S['校']={bg:['#D8EEFB','#A9CDE6'],defs:lg('s-wall','#FFF6E2','#F2DDB6'),art:
'<rect x="0" y="316" width="400" height="84" fill="#8FCC70"/><path d="M226 316 L268 316 L300 400 L192 400Z" fill="#EAD9B6"/>'+
shadow(132,320,52,0.18)+
'<rect x="126" y="150" width="22" height="170" rx="6" fill="#8B5A33"/><path d="M140 160 V316" stroke="#6E4425" stroke-width="5"/>'+
'<circle cx="92" cy="150" r="38" fill="#3F9C47"/><circle cx="168" cy="146" r="40" fill="#3F9C47"/><circle cx="118" cy="104" r="50" fill="#57B65A"/><circle cx="160" cy="92" r="40" fill="#67C46A"/><circle cx="130" cy="140" r="36" fill="#57B65A"/>'+
'<circle cx="104" cy="88" r="12" fill="#8FDB8F" opacity=".7"/><circle cx="150" cy="72" r="8" fill="#8FDB8F" opacity=".7"/>'+
'<rect x="190" y="132" width="120" height="186" fill="url(#s-wall)"/><rect x="286" y="132" width="24" height="186" fill="#E5CFA4" opacity=".7"/>'+
'<path d="M174 144 L238 70 L316 130 Z" fill="#E4572E"/><path d="M238 70 L316 130 L296 132 Z" fill="#C2402A"/><path d="M200 128 L292 120 M214 112 L280 106" stroke="#C2402A" stroke-width="3"/>'+
'<path d="M238 70 V28" stroke="#6b6b6b" stroke-width="4"/><path d="M238 28 L272 38 L238 50Z" fill="#E63946"/>'+
'<circle cx="240" cy="116" r="0" fill="#fff"/>'+
'<rect x="204" y="146" width="28" height="24" rx="3" fill="#9ED3F3" stroke="#fff" stroke-width="3"/><rect x="266" y="142" width="28" height="24" rx="3" fill="#9ED3F3" stroke="#fff" stroke-width="3"/>'+
'<rect x="204" y="196" width="28" height="24" rx="3" fill="#9ED3F3" stroke="#fff" stroke-width="3"/><rect x="266" y="194" width="28" height="24" rx="3" fill="#9ED3F3" stroke="#fff" stroke-width="3"/>'+
'<path d="M224 318 V280 a22 22 0 0 1 44 0 V318Z" fill="#8B5A33"/><circle cx="258" cy="300" r="3.5" fill="#FFC93C"/>'+
'<circle cx="330" cy="316" r="16" fill="#57B65A"/><circle cx="350" cy="318" r="12" fill="#3F9C47"/>'};
S['电']={bg:['#FFF6D3','#FFD98A'],defs:lg('e-pane','#FFF09A','#FFB703')+'<radialGradient id="e-glow"><stop offset="0" stop-color="#FFFBE6"/><stop offset="1" stop-color="#FFFBE6" stop-opacity="0"/></radialGradient>',art:
'<circle cx="188" cy="196" r="150" fill="url(#e-glow)"/>'+
'<path d="M108 150 C108 142 114 138 122 138 L252 128 C262 128 268 134 266 144 L254 244 C252 252 246 256 238 256 L134 258 C126 258 120 252 120 244 Z" fill="url(#e-pane)"/>'+
'<path d="M118 148 L182 142 L172 180 Z" fill="#fff" opacity=".55"/>'+
'<path d="M152 158 L136 190 L150 190 L140 216 L170 178 L156 178 L166 158Z" fill="#fff"/><path d="M226 200 L212 226 L224 226 L216 248 L242 218 L230 218 L238 200Z" fill="#fff"/>'+
'<path d="M188 252 C190 302 212 314 260 312 C300 308 316 292 316 252" stroke="#4A5A8A" stroke-width="16" fill="none" stroke-linecap="round"/>'+
'<rect x="300" y="204" width="32" height="44" rx="7" fill="#6C7A99"/><rect x="306" y="184" width="6" height="22" rx="2" fill="#C7CED6"/><rect x="320" y="184" width="6" height="22" rx="2" fill="#C7CED6"/><rect x="304" y="212" width="6" height="28" rx="3" fill="#8D9AB8"/>'+
'<path d="M148 26 L196 26 L180 58 L204 58 L160 112 L172 74 L146 74Z" fill="#FFB703"/><path d="M196 26 L180 58 L204 58 L160 112 L186 66 L168 66Z" fill="#E59400"/>'+
spark(78,112,14,'#FF8A00')+spark(334,120,11,'#FF8A00')+spark(72,262,9,'#fff')+spark(350,300,12,'#fff')};
S['雨']={bg:['#DCEBF7','#A7C8E4'],defs:lg('y-cloud','#FFFFFF','#DCE5EE')+lg('y-win','#A6CBEB','#6F9CCB'),art:
'<path d="M118 112 C96 112 88 84 110 74 C108 48 144 38 160 56 C172 28 222 26 234 56 C252 42 286 52 282 78 C304 82 306 112 282 114 Z" fill="url(#y-cloud)"/><path d="M118 112 C110 106 112 98 120 96 C160 104 240 102 290 96 C300 104 296 112 282 114Z" fill="#C6D3E0"/>'+
'<path d="M118 182 L298 162 C303 162 305 167 303 173 L293 270 C291 283 285 289 276 287 L118 292 Z" fill="url(#y-win)"/>'+
drop(150,200,24,'#EAF7FF')+drop(150,240,24,'#EAF7FF')+drop(238,190,24,'#EAF7FF')+drop(238,232,24,'#EAF7FF')+
drop(60,180,14,'#7FB2E0')+drop(340,140,14,'#7FB2E0')+drop(80,300,12,'#7FB2E0')+drop(340,250,12,'#7FB2E0')+drop(170,330,10,'#7FB2E0')+
'<ellipse cx="210" cy="352" rx="130" ry="15" fill="#7FA8CF"/><ellipse cx="210" cy="352" rx="60" ry="6" fill="none" stroke="#fff" stroke-width="2.5" opacity=".8"/><ellipse cx="150" cy="350" rx="22" ry="3" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>'};
module.exports=S;
