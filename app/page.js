'use client';
import {useState} from 'react';
import {maxPhoto} from './max-photo';
export default function Page(){
 const [carinhos,setCarinhos]=useState(0);
 return <main style={{minHeight:'100vh',background:'linear-gradient(180deg,#2b1a12,#120c09)',color:'#fff7ed',fontFamily:'Georgia,serif',padding:'48px 20px',textAlign:'center'}}>
  <p style={{letterSpacing:3,color:'#fbbf24'}}>🐾 HOMENAGEM EM VIDA 🐾</p>
  <h1 style={{fontSize:'clamp(42px,8vw,84px)',margin:'12px 0'}}>Max Xavier German</h1>
  <p style={{fontSize:22,maxWidth:760,margin:'0 auto'}}>Meu melhor amigo. Cerca de dez anos de lealdade, amor e companhia.</p>
  <figure style={{margin:'40px auto',width:210,padding:18,background:'#fff7ed',border:'4px solid #d97706',borderRadius:18,boxShadow:'0 20px 60px #0008'}}>
    <img src={maxPhoto} alt="Max, pastor alemão" width="150" height="150" style={{display:'block',margin:'0 auto',borderRadius:10}}/>
    <figcaption style={{color:'#431407',marginTop:12,fontWeight:'bold'}}>Max Xavier German 🐶</figcaption>
  </figure>
  <section style={{maxWidth:760,margin:'0 auto',fontSize:20,lineHeight:1.7}}>
    <p>“Nunca mais vou ter um cachorro… mas é difícil viver sem.”</p>
    <p>O animal segura o ser humano quando a dor é muito grande. O Max segura, protege e ama — não só por instinto, mas por lealdade.</p>
    <p>Esta homenagem é em vida: dar valor antes, amar agora, guardar cada momento.</p>
  </section>
  <button onClick={()=>setCarinhos(carinhos+1)} style={{marginTop:28,padding:'14px 24px',borderRadius:999,border:0,background:'#d97706',color:'white',fontSize:18,cursor:'pointer'}}>Deixar um carinho pro Max ❤️</button>
  {carinhos>0 && <p>{carinhos} carinho(s) deixado(s) pro Max. O rabinho agradece. 🐾</p>}
  <p style={{marginTop:36}}><a href="https://www.instagram.com/maxxaviergerman/" style={{color:'#fbbf24'}}>@maxxaviergerman no Instagram</a></p>
  <footer style={{opacity:.75,marginTop:40}}>Feito com amor por David Xavier • XD Plans</footer>
 </main>
}
