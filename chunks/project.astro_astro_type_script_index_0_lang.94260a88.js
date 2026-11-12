document.querySelectorAll(".prose pre, .prose table").forEach(t=>{t.scrollWidth>t.clientWidth&&t.setAttribute("tabindex","0")});
