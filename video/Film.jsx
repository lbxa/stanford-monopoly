import React from 'react'
import clicks from './public/guided/clicks.json'
import {AbsoluteFill,Composition,Html5Audio,Img,registerRoot,Sequence,staticFile,useCurrentFrame} from 'remotion'

import {delayRender,continueRender,cancelRender} from 'remotion'
const ready=delayRender('Load Source Serif 4')
const face=new FontFace('SourceSerif',`url("${staticFile('serif.woff2')}")`,{weight:'200 900'})
face.load().then(font=>{document.fonts.add(font);continueRender(ready)}).catch(cancelRender)
const paper='#fff9ec', red='#a20c29', black='#211922'
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>1-(1-clamp(x))**4
const smooth=x=>{const t=clamp(x);return t*t*t*(10+t*(6*t-15))}
const serif={fontFamily:'SourceSerif, Georgia, serif',fontWeight:600,letterSpacing:'-.035em',lineHeight:1}
function Text({x,y,size,children,style={},delay=0}){
  const f=useCurrentFrame()
  const p=smooth((f-delay+1)/17)
  return <div style={{position:'absolute',left:x,top:y,fontSize:size,fontWeight:700,
    letterSpacing:'-.045em',lineHeight:1.05,whiteSpace:'nowrap',opacity:p,
    transform:`translateY(${(1-p)*22}px)`,...style}}>{children}</div>
}
function Scene({image,x=720,y=450,scale=1.2,children,radius=0,style={}}){
  return <div style={{position:'absolute',width:1440,height:900,left:960-x*scale,top:540-y*scale,
    transformOrigin:'top left',transform:`scale(${scale})`,borderRadius:radius,overflow:'hidden',
    boxShadow:radius?'0 36px 86px #32021255':'none',...style}}>
    <Img src={staticFile('guided/'+image+'.jpg')} style={{width:'100%'}}/>{children}
  </div>
}
function Cursor({target}){
  const f=useCurrentFrame()
  const {x,y,at,width,height}=clicks[target]
  const move=smooth((f-at+18)/15),hit=clamp((f-at)/10)
  if(f<at-18||f>at+10||(target==='mainQuad'&&f>=at))return null
  return <div style={{position:'absolute',left:x,top:y}}>
    <div style={{position:'absolute',outline:'3px solid #ffb51c',borderRadius:12,width,height,
      left:-width/2,top:-height/2,opacity:move*(1-hit),boxShadow:'0 0 0 5px #44220955'}}/>
    <div style={{position:'absolute',left:(1-move)*(x>720?-58:80),top:(1-move)*(y>500?-48:58),
      transformOrigin:'0 0',opacity:move*(1-hit),transform:`scale(${1-.22*Math.sin(hit*Math.PI)})`}}>
    <svg width="32" height="42" viewBox="0 0 32 42" style={{filter:'drop-shadow(0 2px 3px #0006)'}}>
      <path d="M2 2 L29 24 L17 25 L23 37 L16 40 L10 28 L2 36Z" fill="#16131a" stroke="white" strokeWidth="2"/>
    </svg>
    </div>
  </div>
}
function Logo({width=223}){
  return <div style={{display:'flex',alignItems:'baseline',gap:width*.15,...serif,fontSize:width*.298,color:'#8c1515'}}>
    <Img src={staticFile('stanford-wordmark.svg')} style={{width}}/><span>PAI</span>
  </div>
}
function Layer({start,end,fade=14,children}){
  const f=useCurrentFrame()
  if(f<start-fade||f>=end+16)return null
  return <AbsoluteFill style={{opacity:smooth((f-start+fade)/(fade*2))}}>{children}</AbsoluteFill>
}
function Film(){
  const f=useCurrentFrame()
  const pull=smooth(f/114), open=smooth((f-95)/46), zoom=smooth((f-133)/44)
  const pan=smooth((f-205)/31), focus=smooth((f-255)/76)
  const crop=smooth((f-524)/36), detail=smooth((f-622)/66)
  const ranking=f<clicks.properties.at?'flatHeat':f<clicks.mainQuad.at?'props':'quad'
  const finish=smooth((f-1225)/48)
  const upgrade=smooth((f-1149)/31)
  return <AbsoluteFill style={{background:paper,color:'white',fontFamily:'Helvetica Neue, Arial',overflow:'hidden'}}>
    <Layer start={-30} end={108}>
      <Scene image={'fly'+Math.min(107,f)} x={745-25*pull} y={396+34*pull} scale={2.4-.95*pull}/>
      <AbsoluteFill style={{background:'linear-gradient(0deg,#18040bea,transparent 51%)'}}/>
      {['One property.','All of Stanford.','Your pick?'].map((line,i)=>{
        const a=[0,31,75][i],b=[32,76,108][i]
        return <Text key={line} x={82} y={807} size={139} style={{...serif,
          opacity:smooth((f-a+2)/9)*(1-smooth((f-b+8)/8)),transform:`translateY(${15*(1-smooth((f-a)/13))}px)`}}>{line}</Text>
      })}
      <AbsoluteFill style={{background:red,opacity:smooth((f-97)/15)}}/>
    </Layer>
    <Layer start={108} end={168}>
      <AbsoluteFill style={{background:red}}/>
      <Text x={0} y={67} size={94} style={{...serif,width:'100%',textAlign:'center',opacity:open*(1-zoom)}}>10,000 simulated games</Text>
      <Scene image="studio" scale={.79+.08*open+.96*zoom} x={720-252*zoom} y={350+192*zoom} radius={22} style={{opacity:smooth((f-104)/17)}}/>
    </Layer>
    <Layer start={168} end={360} fade={8}>
      <Scene image={'rise'+f} x={702-80*pan-127*focus} y={576-257*pan+121*focus} scale={1.68+.19*focus}>
        <Cursor target="replay"/>
        <Cursor target="heat"/>
      </Scene>
      {f>=278&&<>
        <AbsoluteFill style={{background:'linear-gradient(270deg,#260311ed,transparent 68%)',opacity:ease((f-278)/24)}}/>
        <Text x={1040} y={388} size={137} delay={281} style={serif}>Study Hall</Text>
        <Text x={1050} y={562} size={58} delay={287}>11.46% of all rolls</Text>
      </>}
    </Layer>
    <Layer start={360} end={740}>
      <AbsoluteFill style={{background:paper}}/>
      <Scene image={ranking} x={978+77*crop+45*detail} y={312+120*crop-94*detail} scale={1.88+.54*crop+.41*detail} radius={16}>
        <Cursor target="properties"/>
        <Cursor target="mainQuad"/>
      </Scene>
      <div style={{position:'absolute',inset:'0 55% 0 0',background:paper,opacity:1-smooth((f-515)/28)}}>
        <Text x={69} y={201} size={92} style={{...serif,color:black}}>Where do<br/>players land?</Text>
        <Text x={77} y={444} size={40} style={{color:black,fontWeight:500}}>Doubles or the third attempt.</Text>
        {['Memorial Church','Hoover Tower'].map((name,i)=>
          <Text key={name} x={79} y={580+111*i} size={46} delay={407+9*i} style={{color:black}}>
            <span style={{display:'inline-block',color:'#994510',width:110}}>+{6+2*i}</span>
            <span style={{display:'inline-block',width:457}}>{name}</span>
            <span style={{color:red}}>14.74%</span>
          </Text>)}
        <Text x={78} y={853} size={35} delay={425} style={{color:'#65564d',fontWeight:500}}>Exact odds on the roll that releases a player.</Text>
      </div>
      <div style={{position:'absolute',inset:'0 67% 0 0',background:red,opacity:smooth((f-560)/20)}}>
        <Text x={52} y={362} size={94} delay={568} style={serif}>Main Quad</Text>
        <Text x={56} y={515} size={56} delay={624}>89,288 visits</Text>
        <Text x={56} y={628} size={39} delay={632} style={{fontWeight:500}}>First among properties<br/>in all three simulations.</Text>
      </div>
      <AbsoluteFill style={{background:paper,opacity:smooth((f-728)/16)}}/>
    </Layer>
    <Layer start={740} end={972}>
      <AbsoluteFill style={{background:paper,color:black}}>
        <Text x={108} y={175} size={110} style={serif}>Where does rent add up?</Text>
        {['Property','Landing chance','Base rent','Per opponent roll'].map((s,i)=>
          <Text key={s} x={[117,725,1150,1442][i]} y={380} size={36} style={{color:'#665851',letterSpacing:0}}>{s}</Text>)}
        {['Stanford Mall','Main Quad'].map((s,i)=>{
          const y=488+i*164
          return <div key={s}>
            <div style={{position:'absolute',left:118,right:118,top:y-32,height:2,background:'#d9cbbb'}}/>
            <Text x={115} y={y} size={74} style={{...serif,color:i?black:red}}>{s}</Text>
            <Text x={725} y={y} size={70}>{i?'2.98%':'2.45%'}</Text>
            <Text x={1040} y={y} size={65} style={{color:'#796759'}}>×</Text>
            <Text x={1150} y={y} size={70}>{i?'$20':'$50'}</Text>
            <Text x={1342} y={y} size={65} style={{color:'#796759'}}>≈</Text>
            <Text x={1440} y={y-10} size={87} delay={820+i*28} style={{color:i?black:red}}>{i?'$0.60':'$1.23'}</Text>
          </div>
        })}
        <Text x={118} y={851} size={40} delay={816} style={{fontWeight:500,letterSpacing:'-.02em'}}>3 million simulated opponent rolls</Text>
      </AbsoluteFill>
    </Layer>
    <Layer start={972} end={1240}>
      <AbsoluteFill style={{color:paper,background:'#123c35'}}>
        <Text x={105} y={170} size={103} style={serif}>When houses run low, hold on.</Text>
        {['Memorial Church','Hoover Tower','Green Library'].map((name,i)=>
          <div key={name} style={{position:'absolute',left:110+577*i,top:389,width:546,height:292,background:paper,
            borderRadius:18,overflow:'hidden',color:black,opacity:smooth((f-981-i*4)/20)}}>
            <div style={{height:21,background:'#ed882b'}}/>
            <div style={{...serif,fontSize:50,marginTop:34,textAlign:'center'}}>{name}</div>
            <div style={{display:'flex',justifyContent:'center',gap:22,marginTop:49,opacity:i===2?1-upgrade:1}}>
              {[0,1,2,3].map(j=>{
                const p=smooth((f-1013-5*(i+j*3))/14)
                return <svg key={j} width="83" height="77" viewBox="0 0 84 78" style={{opacity:p,transform:`translateY(${14*(1-p)}px)`}}>
                  <path d="M5 37 42 5 79 37V74H5Z" fill="#197659"/>
                  <path d="M42 5 79 37V74H58V37Z" fill="#10513d"/>
                  <path d="M1 37 38 4H48L83 37H71L40 12 11 37Z" fill="#0a4032"/>
                </svg>
              })}
            </div>
            <div style={{position:'absolute',left:0,right:0,top:151,textAlign:'center',color:red,fontSize:54,fontWeight:700,opacity:i===2?upgrade:0}}>1 hotel</div>
          </div>)}
        <Text x={110} y={776} size={65} style={{...serif,opacity:smooth((f-1065)/20)*(1-upgrade)}}>12 of 32 houses tied up on one color group.</Text>
        <Text x={110} y={776} size={65} style={{...serif,opacity:upgrade}}>One hotel frees 4 houses for your rivals.</Text>
        <Text x={114} y={899} size={32} style={{fontWeight:400,letterSpacing:0}}>Build evenly across a complete set.</Text>
      </AbsoluteFill>
    </Layer>
    <Layer start={1240} end={1370} fade={16}>
      <AbsoluteFill style={{background:paper,color:black,alignItems:'center',textAlign:'center'}}>
        <div style={{marginTop:306,transform:`translateY(${(1-finish)*32}px)`,opacity:finish}}>
          <Logo width={535}/>
        </div>
        <div style={{...serif,marginTop:72,fontSize:65,fontWeight:500,opacity:smooth((f-1244)/23)}}>Thank you, Probability for AI!</div>
        <div style={{position:'absolute',bottom:86,opacity:smooth((f-1250)/22),fontSize:31,lineHeight:1.65}}>
          <div style={{fontSize:37,...serif,letterSpacing:'-.02em',marginBottom:22}}>Lucas</div>
          <div>Narration by George from ElevenLabs · Eleven v4</div>
          <div style={{color:'#625752',fontSize:26}}>“EDM Detection Mode” by Kevin MacLeod (incompetech.com) · Edited · CC BY 4.0</div>
        </div>
      </AbsoluteFill>
    </Layer>
  </AbsoluteFill>
}
function Opening(){
  const f=useCurrentFrame()
  const reveal=smooth((f-42)/17)
  return <AbsoluteFill style={{background:paper}}>
    <Scene image="fly0" x={745} y={396} scale={2.4+.13*(1-smooth(f/59))}/>
    <AbsoluteFill style={{background:'linear-gradient(0deg,#18040bea,transparent 51%)'}}/>
    <AbsoluteFill style={{background:'#240916',opacity:.6*(1-reveal)}}/>
    <AbsoluteFill style={{justifyContent:'center',alignItems:'center',color:paper,
        opacity:(1-reveal)*smooth((f+4)/16),transform:`translateY(${(1-smooth(f/32))*26}px)`}}>
      <Img src={staticFile('stanford-wordmark.svg')} style={{width:536,filter:'brightness(0) invert(1)'}}/>
      <div style={{...serif,fontSize:178,marginTop:48}}>Monopoly</div>
    </AbsoluteFill>
  </AbsoluteFill>
}
function Preview({voiceOnly}){
  return <>
    <Sequence durationInFrames={60}><Opening/></Sequence>
    <Sequence from={60}><Film/></Sequence>
    <Html5Audio src={staticFile(voiceOnly?'voiceover.wav':'soundtrack.wav')}/>
  </>
}
const Root=()=> <>
  <Composition id="Preview" component={Preview} defaultProps={{voiceOnly:false}} width={1920} height={1080} fps={24} durationInFrames={1428}/>
  <Composition id="Opening" component={Opening} width={1920} height={1080} fps={24} durationInFrames={60}/>
  <Composition id="Quad" component={Film} width={1920} height={1080} fps={24} durationInFrames={1368}/>
</>
registerRoot(Root)
