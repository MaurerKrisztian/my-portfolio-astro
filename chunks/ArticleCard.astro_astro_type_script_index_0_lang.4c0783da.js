document.querySelectorAll(".article .cover img").forEach(e=>{e.complete&&e.naturalWidth===0?e.remove():e.addEventListener("error",()=>e.remove())});
