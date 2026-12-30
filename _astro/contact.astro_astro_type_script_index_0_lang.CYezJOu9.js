import{a as e}from"./engine.DTLESdB1.js";e(()=>{let e=document.querySelector(`form[data-mail]`);if(!e)return;let t=t=>{t.preventDefault();let n=new FormData(e),r=`${n.get(`message`)}

${n.get(`nom`)}
${n.get(`email`)}`;location.href=`mailto:${e.dataset.mail}?subject=${encodeURIComponent(String(n.get(`sujet`)))}&body=${encodeURIComponent(r)}`,e.querySelector(`.form__status`).textContent=`Votre messagerie va s'ouvrir avec le message prêt à partir. Sinon, écrivez à ${e.dataset.mail}.`};return e.addEventListener(`submit`,t),()=>e.removeEventListener(`submit`,t)});