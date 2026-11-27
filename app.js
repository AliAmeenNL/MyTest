const form=document.getElementById('form');
const button=document.getElementById('submit');
const statusEl=document.getElementById('status');
const {url='',key=''}=window.FRIENDS_CONFIG||{};
const ready=url.startsWith('https://')&&!url.includes('YOUR_PROJECT')&&key&&!key.includes('YOUR_');
button.disabled=!ready;
if(!ready) statusEl.textContent='Registration is not available yet.';
form.addEventListener('submit',async(event)=>{
 event.preventDefault(); if(!ready)return;
 const data=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
 if(Object.values(data).some(v=>!v)){statusEl.textContent='Please complete all four fields.';return;}
 button.disabled=true;statusEl.textContent='Submitting…';
 try {
 const response=await fetch(url.replace(/\/$/,'')+'/rest/v1/friends',{method:'POST',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(data)});
 if(!response.ok)throw new Error('Submission failed');
 form.reset();statusEl.textContent='Thank you! Your details have been saved.';
 }catch{statusEl.textContent='We could not confirm your submission. Please try again later.';}
 finally{button.disabled=false;}
});