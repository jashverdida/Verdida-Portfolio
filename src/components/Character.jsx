/*
 * Jash's own drawing, inlined from public/images/jash-character-v4.svg.
 * Artwork is unchanged: do not redraw, recolor or crop it here. The class names
 * on #eyes and #brows are the only additions, used for the blink and the brows.
 */

// Off-white sticker border for the dark theme: her silhouette, drawn 6 units
// wider on every side and placed behind the drawing.
function StickerBorder() {
  return (
    <g className="char-sticker" fill="#fbf7ee" stroke="#fbf7ee" strokeWidth="17.5" strokeLinecap="round" strokeLinejoin="round">
      <path transform="translate(0 14)" d="M122 170Q120 222 82 246Q102 250 114 243Q106 268 78 280Q104 286 122 274Q120 290 106 302Q136 302 154 282L248 282Q264 302 296 302Q282 290 280 274Q298 284 324 276Q298 264 290 241Q304 248 322 240Q286 220 282 170Z" />
      <path d="M44 470C48 392 70 350 122 334L170 318H234L280 334C332 350 352 392 358 470Z" />
      <g transform="translate(0 20) rotate(4 200 220)">
        <path d="M144 130C134 206 144 232 166 250Q188 270 201 270Q214 270 236 250C258 232 268 206 258 130Z" />
        <path d="M200 62Q214 44 236 46Q226 54 226 62C276 66 306 104 304 152Q308 186 336 196Q316 204 302 198Q306 222 326 234Q296 238 280 218Q282 246 266 264Q264 214 252 172Q248 158 240 150Q240 166 230 180Q226 160 216 146Q214 164 200 178Q200 160 194 146Q188 168 168 184Q172 164 168 150Q158 160 150 172Q136 214 140 262Q122 244 122 218Q108 238 80 238Q98 222 100 196Q86 204 66 198Q94 184 96 152C96 102 136 64 184 62Q178 52 166 50Q190 46 200 62Z" />
      </g>
      <path d="M318 470Q322 420 334 376L370 384Q372 430 362 470Z" />
      <path d="M356 350l4.7-46" strokeWidth="28" fill="none" />
      {/* The lens is see-through, so its border must stay outside the glass. */}
      <circle cx="367" cy="252" r="42" strokeWidth="10" fill="none" />
      <path d="M333 380Q324 354 336 338Q344 330 366 334Q384 340 380 360Q378 374 370 386Z" />
    </g>
  )
}

export default function Character({ surprised = false, ...props }) {
  return (
    <g data-character="" className={surprised ? 'char-surprised' : undefined} {...props}>
      <defs><clipPath id="eyeL"><path d="M146 200Q164 186 188 204Q178 217 164 216Q152 214 146 200Z"/></clipPath><clipPath id="eyeR"><path d="M256 200Q238 186 214 204Q224 217 238 216Q250 214 256 200Z"/></clipPath></defs>
      <StickerBorder />
      <g fill="none" stroke="#14213d" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
      <path id="hair-back" transform="translate(0 14)" fill="#22263a" d="M122 170Q120 222 82 246Q102 250 114 243Q106 268 78 280Q104 286 122 274Q120 290 106 302Q136 302 154 282L248 282Q264 302 296 302Q282 290 280 274Q298 284 324 276Q298 264 290 241Q304 248 322 240Q286 220 282 170Z"/>
      <g id="body">
      <path fill="#23407c" d="M44 470C48 392 70 350 122 334L170 318H234L280 334C332 350 352 392 358 470Z"/>
      <path fill="#eebc95" d="M177 256L175 322Q202 352 229 322L226 256Z"/>
      <path fill="#3a5fa8" d="M166 316Q202 366 238 316L248 322Q204 386 156 322Z"/>
      <path stroke="#14213d" strokeWidth="4" d="M100 408L94 470M302 408L306 470"/>
      <g id="shirt-brick" strokeWidth="4.5">
      <path fill="#ffc72e" d="M150 414L202 392L254 414L202 438Z"/><path fill="#dd9612" d="M150 414L202 438V468L150 444Z"/><path fill="#f3b01f" d="M254 414L202 438V468L254 444Z"/>
      <g fill="#ffdb66"><path d="M190 392v9a12 6 0 0 0 24 0v-9"/><ellipse cx="202" cy="392" rx="12" ry="6"/><path d="M164 404v9a12 6 0 0 0 24 0v-9"/><ellipse cx="176" cy="404" rx="12" ry="6"/><path d="M216 404v9a12 6 0 0 0 24 0v-9"/><ellipse cx="228" cy="404" rx="12" ry="6"/><path d="M190 416v9a12 6 0 0 0 24 0v-9"/><ellipse cx="202" cy="416" rx="12" ry="6"/></g></g>
      </g>
      <g id="head" transform="translate(0 20) rotate(4 200 220)">
      <path fill="#f7d3b1" d="M144 130C134 206 144 232 166 250Q188 270 201 270Q214 270 236 250C258 232 268 206 258 130Z"/>
      <path stroke="#f2917c" strokeWidth="3.5" d="M163 238l-4 7M171 240l-4 7M238 240l-4 7M246 238l-4 7"/>
      <g id="eyes" className="char-eyes">
      <g stroke="none"><path fill="#fff" d="M146 200Q164 186 188 204Q178 217 164 216Q152 214 146 200ZM256 200Q238 186 214 204Q224 217 238 216Q250 214 256 200Z"/>
      <g fill="#14213d"><circle cx="169" cy="203" r="11" clipPath="url(#eyeL)"/><circle cx="233" cy="203" r="11" clipPath="url(#eyeR)"/></g><circle cx="173" cy="200" r="3" fill="#fff"/><circle cx="237" cy="200" r="3" fill="#fff"/></g>
      <path strokeWidth="6" d="M140 196L146 199Q164 185 188 203M262 196L256 199Q238 185 214 203"/><path strokeWidth="2.5" d="M158 217Q167 220 176 217M226 217Q235 220 244 217"/>
      </g>
      <g id="brows" className="char-brows"><path d="M150 179Q164 171 182 175M220 172Q236 163 253 172"/></g>
      <g id="glasses" strokeWidth="4.5"><circle cx="167" cy="205" r="28"/><circle cx="235" cy="205" r="28"/><path d="M195 202q6-5 12 0"/></g>
      <path strokeWidth="3.5" d="M199 226q4 3 7-1"/>
      <path id="mouth" strokeWidth="5" d="M186 246Q204 249 220 239l3-3"/>
      <path id="hair-front" fill="#22263a" d="M200 62Q214 44 236 46Q226 54 226 62C276 66 306 104 304 152Q308 186 336 196Q316 204 302 198Q306 222 326 234Q296 238 280 218Q282 246 266 264Q264 214 252 172Q248 158 240 150Q240 166 230 180Q226 160 216 146Q214 164 200 178Q200 160 194 146Q188 168 168 184Q172 164 168 150Q158 160 150 172Q136 214 140 262Q122 244 122 218Q108 238 80 238Q98 222 100 196Q86 204 66 198Q94 184 96 152C96 102 136 64 184 62Q178 52 166 50Q190 46 200 62Z"/>
      <path stroke="#66719a" strokeWidth="3.5" d="M128 140Q136 104 166 88M146 140Q152 116 170 104M272 138Q264 106 240 90M254 134Q248 116 236 106M288 168Q290 184 298 190M112 172Q110 186 104 192"/>
      </g>
      <g id="arm">
      <path fill="#f7d3b1" d="M318 470Q322 420 334 376L370 384Q372 430 362 470Z"/>
      <path strokeWidth="16" d="M356 350l6-58"/><path stroke="#f2785c" strokeWidth="6" d="M356 350l6-58"/>
      <circle cx="367" cy="252" r="37" fill="#d9f0ff" fillOpacity=".9" strokeWidth="8"/><path stroke="#fff" strokeWidth="6" d="M345 248q3-16 19-19"/>
      <path fill="#f7d3b1" d="M333 380Q324 354 336 338Q344 330 366 334Q384 340 380 360Q378 374 370 386Z"/>
      <path strokeWidth="4" d="M352 348l26 3M350 361l27 3"/>
      </g></g>
    </g>
  )
}
