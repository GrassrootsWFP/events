// Grassroots events: shows https://grassrootswfp.github.io/events/ in the page, as tall as it needs to be.
(function(){var box=document.getElementById('grassroots-events');if(!box){box=document.createElement('div');document.currentScript.parentNode.insertBefore(box,document.currentScript)}
var f=document.createElement('iframe');f.src="https://grassrootswfp.github.io/events/index.html"+(location.hash==='#calendar'?'#calendar':'');f.title='Upcoming events';f.loading='lazy';
f.style.cssText='width:100%;border:0;min-height:480px;display:block;background:transparent';f.setAttribute('allowtransparency','true');box.appendChild(f);
window.addEventListener('message',function(e){if(e.source===f.contentWindow&&e.data&&typeof e.data.grassrootsEvents==='number'){f.style.height=(e.data.grassrootsEvents+8)+'px'}});})();
