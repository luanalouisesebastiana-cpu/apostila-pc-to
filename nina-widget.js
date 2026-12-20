// Nina Mini — widget SDR apostila PC-TO. Lead -> Google Form (fila de follow-up do Titiku).
(function(){
const CHECKOUT="https://pay.cakto.com.br/3df3d6o_1508421";
const IA="https://nina-ia.kovantu.workers.dev";
const FORM="https://docs.google.com/forms/d/e/1FAIpQLScwNkeHp9Qsv8efgAKGpXcVrnuIcIWvz5jfZTipGkt5QL9tDQ/formResponse";
const ENTRY={nome:"entry.290979120",whatsapp:"entry.1706743516",nivel:"entry.1955520073",dificuldade:"entry.620106461"};
const css=document.createElement("style");css.textContent=
"#nina-btn{position:fixed;right:16px;bottom:16px;z-index:9999;background:#22c55e;color:#052e16;border:0;border-radius:999px;padding:14px 20px;font:700 15px system-ui;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}"+
"#nina-box{position:fixed;right:16px;bottom:76px;z-index:9999;width:min(360px,92vw);height:min(520px,72vh);display:none;flex-direction:column;background:#0f172a;color:#e2e8f0;border-radius:18px;overflow:hidden;box-shadow:0 16px 48px rgba(0,0,0,.5);font-family:system-ui}"+
"#nina-head{background:#14532d;padding:12px 16px;font-weight:700}#nina-chat{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}"+
".nb{padding:9px 13px;border-radius:15px;max-width:86%;white-space:pre-wrap;font-size:14px;line-height:1.4}.nina{background:#1e293b;align-self:flex-start}.eu{background:#2563eb;align-self:flex-end}"+
"#nina-form{display:flex;gap:8px;padding:10px}#nina-in{flex:1;padding:11px;border-radius:11px;border:0}#nina-send{background:#22c55e;border:0;border-radius:11px;padding:0 16px;font-weight:700;cursor:pointer}.nb a{color:#7dd3fc}";
document.head.appendChild(css);
const btn=document.createElement("button");btn.id="nina-btn";btn.textContent="Falar com a Nina";
const box=document.createElement("div");box.id="nina-box";
box.innerHTML='<div id="nina-head">Nina · Apostila PC-TO</div><div id="nina-chat"></div><form id="nina-form"><input id="nina-in" placeholder="Escreve aqui..." autocomplete="off"><button id="nina-send">Enviar</button></form>';
document.body.append(btn,box);
const chat=box.querySelector("#nina-chat"),input=box.querySelector("#nina-in");
let etapa="nome",lead={},abriu=false,historico=[];
function esc(t){return String(t).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function seguro(t){return esc(t).split(CHECKOUT).join('<a href="'+CHECKOUT+'" target="_blank" rel="noopener">'+CHECKOUT+'</a>');}
function bolha(t,c){const d=document.createElement("div");d.className="nb "+c;d.innerHTML=seguro(t);chat.appendChild(d);chat.scrollTop=1e9;}
btn.onclick=()=>{box.style.display=box.style.display==="flex"?"none":"flex";
 if(!abriu){abriu=true;const oi="Oi! Eu sou a Nina, da Kovantu. Tô aqui pra conversar contigo sobre a apostila do PC-TO e tirar qualquer dúvida — sem enrolação. Como tu se chama?";bolha(oi,"nina");historico.push({role:"assistant",content:oi});}input.focus();};
const OBJ=[[/caro|preço|desconto/i,"R$ 19,90 é menos que um lanche — e são 414 páginas focadas no edital, com Informática (17 das 80 questões) destrinchada. No checkout dá pra somar banco de questões (R$ 9,90) e simulado (R$ 12,90), só se quiser."],
[/cai na prova|garantia|aprova/i,"Sem promessa milagrosa: a apostila foi escrita com IA a partir do edital Cebraspe, com questões autorais no estilo da banca. Ela organiza o que estudar — quem aprova é o teu estudo. Se isso não te serve, melhor não comprar."],
[/confia|golpe|seguro/i,"Pagamento é pelo checkout da Cakto (Pix/cartão), produtor Kovantu Digital, acesso liberado na hora na área de membros. Eu nunca peço senha nem dado de cartão aqui."],
[/pix|cartão|parcel/i,"Pix e cartão direto no checkout: "+CHECKOUT]];
function enviarLead(){const f=new FormData();for(const k in ENTRY)f.append(ENTRY[k],lead[k]||"");
 fetch(FORM,{method:"POST",mode:"no-cors",body:f}).catch(()=>{});}
box.querySelector("#nina-form").onsubmit=async e=>{e.preventDefault();const v=input.value.trim();if(!v)return;input.value="";bolha(v,"eu");
 if(etapa==="fim"||(etapa!=="whatsapp"&&(v.includes("?")||/dúvida|duvida|como|quanto|quando|onde|qual|por ?que/i.test(v)))){
   bolha("...","nina");const espera=chat.lastChild;
   try{const r=await fetch(IA,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({msg:v,historico})}).then(r=>r.json());
   espera.innerHTML=seguro(String(r.resposta||""));historico.push({role:"user",content:v},{role:"assistant",content:String(r.resposta||"")});const num=v.replace(/\D/g,"");if(num.length>=10&&num.length<=13&&!lead.whatsapp){lead.whatsapp=num;lead.nome=lead.nome||"";enviarLead();}}
   catch{espera.textContent="Não consegui responder agora. Checkout: "+CHECKOUT;}
   chat.scrollTop=1e9;return;}
 for(const[p,r]of OBJ)if(p.test(v)){bolha(r,"nina");return;}
 if(etapa==="nome"){lead.nome=v.split(" ")[0];etapa="nivel";bolha("Prazer, "+lead.nome+"! Tu já tá estudando pro PC-TO ou tá começando do zero?","nina");}
 else if(etapa==="nivel"){lead.nivel=v;etapa="dificuldade";bolha("Boa. E qual tua maior dificuldade hoje: falta de tempo, questões da Cebraspe ou Informática?","nina");}
 else if(etapa==="dificuldade"){lead.dificuldade=v;etapa="whatsapp";bolha("Entendido — é onde a apostila pega: edital organizado + Informática destrinchada. Me passa teu WhatsApp com DDD que eu te mando o checkout e te aviso se travar em algo.","nina");}
 else if(etapa==="whatsapp"){const d=v.replace(/\D/g,"");
   if(d.length<10){bolha("Esse número parece incompleto — manda com DDD, ex.: 63 99999-9999.","nina");return;}
   lead.whatsapp=d;etapa="fim";enviarLead();
   bolha("Registrado! Teu checkout: "+CHECKOUT+"\nPagou, o acesso libera na hora. Vou te chamar depois pra saber se deu certo — se não quiser, responde PARAR quando eu chamar.","nina");}
 else bolha("Posso ajudar com dúvida sobre a apostila, preço ou pagamento. Checkout: "+CHECKOUT,"nina");};
})();
