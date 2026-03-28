/* ===================== script.js ===================== */
const roles=["Strategy Analyst","Business Development","Corporate Strategy Enthusiast"];
let i=0,j=0,del=false;
function type(){
  let el=document.getElementById("typing");
  let txt=roles[i];
  el.textContent=txt.substring(0,j);
  j+=del?-1:1;
  if(j===txt.length) del=true;
  if(j===0){ del=false; i=(i+1)%roles.length; }
  setTimeout(type,del?50:90);
}
type();

// reveal
window.addEventListener("scroll",()=>{
  document.querySelectorAll(".reveal").forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight-80){
      el.classList.add("active");
    }
  });
});

// dark mode
document.getElementById("toggleMode").onclick=()=>{
  document.body.classList.toggle("dark");
};

// form
contactForm.onsubmit=(e)=>{
  e.preventDefault();
  alert("Message sent 🚀");
};
