function Forest({x,y,height,count,fill}: {
  x:number, y:number, height:number, count:number, fill:string
}) {
  return <g fill={fill}>
    {Array.from({length: count}, (_, i) => {
      const size = height * (.52 + .48 * Math.sin(i*34.1)**2)
      return <use key={i} href="#pine" transform={`translate(${x+i*height*.19} ${y-i*height*.035}) scale(${size/100})`}/>
    })}
  </g>
}

export default function Landscape() {
  return <svg aria-hidden="true" className="scene" viewBox="0 0 900 350" preserveAspectRatio="none">
    <defs>
      <path id="pine" d="M-2 0v-19l-20 5 12-17-9 3 13-21-9 4 10-19-5 2L0-100l10 38-5-2 11 21-9-5 13 22-10-5 12 18-20-6V0Z"/>
      <linearGradient id="fade"><stop stopColor="#f4efdf"/><stop offset=".38" stopColor="#f4efdf" stopOpacity="0"/></linearGradient>
      <filter id="paper"><feTurbulence baseFrequency=".58" numOctaves="3" stitchTiles="stitch"/></filter>
    </defs>
    <circle cx="609" cy="89" r="53" fill="#ffbc52"/>
    <path fill="#fffaf0" d="M350 80q22-11 46-8 23-40 60-8 36-4 56 16ZM665 57q27-8 49-8 27-31 53-4l51 12Z"/>
    <path fill="#b8c5b2" d="M0 224 320 142l42 15 110-55 86 35 112-38 60 22 170-70v202H0Z"/>
    <path fill="#789c91" d="m130 250 236-87 63-19 95-75 35 33 13 2 82 67 96-44 150 64v89Z"/>
    <path fill="#f7f2df" d="m445 132 79-63 35 33 13 2 30 25-53-21 8 16-31-21-22 20 4-19Z"/>
    <path fill="#527e74" d="m121 242 246-71 71 24 54-21 84 21 74-42 32-9 99-56 119 60v121H121Z"/>
    <Forest x={620} y={211} height={48} count={34} fill="#365f56"/>
    <path fill="#365f56" d="m590 225 310-82v110Z"/>
    <path fill="#92bcb2" d="M0 206h900v144H0Z"/>
    <path stroke="#ffefd1" strokeWidth="3" d="M538 216h111m-82 10h43m-114 14h82m-229-20h94m-53 36h158m-25 16h65"/>
    <Forest x={744} y={275} height={159} count={7} fill="#214e44"/>
    <path fill="#608063" d="M0 350v-51q124-66 362-28t538-70v149Z"/>
    <path fill="#244f40" d="M116 350q132-97 335-43t449-78v121Z"/>
    <g transform="translate(494 151)">
      <path fill="#163b33" d="m-33 151 187 14 122-23-105-14Z"/>
      <path fill="#fba627" d="M0 148Q48 9 99 11l88 7q41 6 70 113l-105 27Z"/>
      <path fill="#ffcb54" d="M0 148Q48 9 99 11q43 4 53 147Z"/>
      <path fill="#d66d26" d="M107 13q48 4 69 137l-24 8Q141 26 107 13"/>
      <path fill="#173c35" d="M20 149q84-204 115 8Z"/>
      <path fill="#ec8823" d="m20 149 66-86-27 88Z"/>
      <path fill="none" stroke="#385447" strokeWidth="3" d="M0 148Q48 9 99 11q43 4 53 147m35-140q41 6 70 113"/>
      <path stroke="#f9e4b5" d="M60 30-27 157M206 31l73 112"/>
    </g>
    <Forest x={811} y={355} height={275} count={4} fill="#103830"/>
    <Forest x={295} y={360} height={127} count={6} fill="#19493b"/>
    <path fill="none" stroke="#25473a" strokeWidth="2.6" d="M396 110q9 0 14 6 5-8 13-9m17-70q10 1 16 7 4-8 14-10m-4 23q6 0 10 4 3-6 9-7"/>
    <path filter="url(#paper)" opacity=".19" d="M0 0h900v350H0Z"/>
    <path fill="url(#fade)" d="M0 0h900v350H0Z"/>
  </svg>
}
