(function(){
'use strict';
const base=new URL('.',document.currentScript.src);
const key='ra_cracked_access_v2';
const css=document.createElement('style');
css.textContent=`#ra-access{position:fixed;z-index:2147483647;top:50%;left:50%;transform:translate(-50%,-50%);width:min(260px,calc(100vw - 24px));box-sizing:border-box;padding:16px;border:1px solid #f44;border-radius:14px;background:#10151f;color:white;font:14px system-ui;text-align:center;box-shadow:0 0 24px #f4433655}#ra-access img{width:96px;height:96px;object-fit:contain;border-radius:12px}#ra-access input,#ra-access button{box-sizing:border-box;width:100%;padding:10px;margin-top:9px;border-radius:7px;font:inherit}#ra-access input{background:#080c12;color:white;border:1px solid #424b5a}#ra-access button{background:#a9232d;color:white;border:0;cursor:pointer}#ra-access p{font-size:12px;color:#ff7777;min-height:16px}`;
document.head.appendChild(css);
function launch(){if(document.getElementById('ra-engine'))return;const s=document.createElement('script');s.id='ra-engine';s.src=new URL('engine.js',base).href;s.onerror=()=>{s.remove();alert('Engine could not load.');};document.body.appendChild(s);}
function open(){if(document.getElementById('ra-access'))return;if(localStorage.getItem(key)==='verified'){launch();return;}
const p=document.createElement('section');p.id='ra-access';p.innerHTML='<img alt="RA CRACKED" src="'+new URL('logo.jpg',base).href+'"><h3>RA CRACKED</h3><form><input aria-label="Access key" placeholder="ENTER ACCESS KEY" required autocomplete="off"><button type="submit">VERIFY &amp; OPEN</button></form><p aria-live="polite"></p>';document.body.appendChild(p);p.querySelector('form').onsubmit=e=>{e.preventDefault();if(p.querySelector('input').value.trim()==='RA-10E787-6B6E77'){localStorage.setItem(key,'verified');p.remove();launch();}else p.querySelector('p').textContent='Invalid access key';};}
if(document.body)open();else document.addEventListener('DOMContentLoaded',open,{once:true});
})();