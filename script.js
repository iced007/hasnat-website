(function(){
"use strict";
var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

/* header shadow */
var top=document.querySelector(".top");
function onScroll(){top.classList.toggle("scrolled",scrollY>10)}
addEventListener("scroll",onScroll,{passive:true});onScroll();

/* career: expandable nodes and filters */
function sides(){
  $(".tree ol").forEach(function(ol){
    var k=0;
    $(".branch",ol).forEach(function(li){
      li.classList.remove("l","r");
      if(li.classList.contains("hide"))return;
      li.classList.add(k%2?"r":"l");k++;
    });
  });
}
sides();
$(".node").forEach(function(b){
  b.addEventListener("click",function(){
    var on=b.getAttribute("aria-expanded")==="true";
    b.setAttribute("aria-expanded",String(!on));
    b.closest(".branch").classList.add("pulse");
  });
});
$(".chip").forEach(function(c){
  c.addEventListener("click",function(){
    $(".chip").forEach(function(x){x.classList.toggle("on",x===c)});
    var f=c.getAttribute("data-f");
    $(".branch").forEach(function(li){
      var show=f==="all"||li.getAttribute("data-cat")===f;
      li.classList.toggle("hide",!show);
      if(show)li.classList.add("in");
    });
    sides();
    if(window.__grow)window.__grow();
  });
});

if(reduce)return;

/* scroll reveals with stagger */
$("section:not(.hero) h2, .facts, .cols>div, .branch, .cards li, .card-lg, #contact .wrap>*").forEach(function(el,i){
  el.classList.add("reveal");
  var sib=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;
  el.style.setProperty("--d",Math.min(sib%4,3)*0.08+"s");
});
var io=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}});
},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
$(".reveal").forEach(function(el){io.observe(el)});

/* career trunk grows with scroll */
var tree=document.querySelector(".tree");
function grow(){
  var r=tree.getBoundingClientRect(),vh=innerHeight;
  var p=(vh*0.7-r.top)/r.height;
  tree.style.setProperty("--grow",Math.max(0,Math.min(1,p)));
}
window.__grow=grow;addEventListener("scroll",grow,{passive:true});addEventListener("resize",grow);grow();

/* active nav link */
var links=$("nav a"),secs=links.map(function(a){return document.querySelector(a.getAttribute("href"))});
var so=new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){
    links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id)});
  }});
},{rootMargin:"-40% 0px -55% 0px"});
secs.forEach(function(s){if(s)so.observe(s)});

/* hero parallax on portrait */
var photo=document.querySelector(".photo");
addEventListener("scroll",function(){
  if(scrollY<700)photo.style.transform="translateY("+(scrollY*0.12)+"px)";
},{passive:true});

/* hero network canvas: drifting nodes linked by faint lines */
var cv=document.getElementById("net"),ctx=cv.getContext("2d"),W,H,pts=[],mouse={x:-999,y:-999},run=false,looping=false;
function size(){
  var d=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect();
  W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  var n=Math.round(Math.min(70,W*H/16000));
  pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35});
}
function frame(){
  if(!run){looping=false;return}
  looping=true;
  ctx.clearRect(0,0,W,H);
  for(var i=0;i<pts.length;i++){
    var p=pts[i];p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
    var dx=p.x-mouse.x,dy=p.y-mouse.y,dm=Math.sqrt(dx*dx+dy*dy);
    if(dm<110){p.x+=dx/dm*.8;p.y+=dy/dm*.8}
    ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,6.283);ctx.fillStyle="rgba(242,177,52,.85)";ctx.fill();
    for(var j=i+1;j<pts.length;j++){
      var q=pts[j],ex=p.x-q.x,ey=p.y-q.y,d=ex*ex+ey*ey;
      if(d<14000){ctx.strokeStyle="rgba(150,180,225,"+(0.35*(1-d/14000))+")";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}
    }
  }
  requestAnimationFrame(frame);
}
size();addEventListener("resize",size);
cv.parentElement.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
cv.parentElement.addEventListener("pointerleave",function(){mouse.x=mouse.y=-999});
function start(){if(run&&!looping)frame()}
new IntersectionObserver(function(es){run=es[0].isIntersecting&&!document.hidden;start()}).observe(cv);
document.addEventListener("visibilitychange",function(){run=!document.hidden;start()});
})();
