const root=document.body
const themes=['slate','ember']
const buttons=[...document.querySelectorAll('aside button')]
const mode=document.querySelector('#mode')
const nav=[...document.querySelectorAll('nav a')]
const sections=nav.map(a=>document.querySelector(a.hash))
function update(){
 let index=sections.reduce((n,s,i)=>s.getBoundingClientRect().top<=innerHeight*.28?i:n,0)
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)index=sections.length-1
 nav.forEach((a,i)=>i===index?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
function applyTheme(index){
 root.classList.remove(...themes)
 root.classList.add(themes[index])
 buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))
 update()
}
buttons.forEach((button,i)=>button.onclick=()=>applyTheme(i))
applyTheme(themes.indexOf(root.classList[0]))
mode.onclick=()=>{
 const on=root.classList.toggle('light')
 mode.setAttribute('aria-pressed',String(on))
 mode.querySelector('path').setAttribute('d',on?'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10':sun)
}
const sun=mode.querySelector('path').getAttribute('d')
addEventListener('scroll',update,{passive:true})
addEventListener('resize',update)
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 addEventListener('pointermove',e=>{
 root.style.setProperty('--x',e.clientX+'px')
 root.style.setProperty('--y',e.clientY+'px')
 })
}
