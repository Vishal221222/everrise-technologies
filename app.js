const get = id => document.getElementById(id);
const services = [
['AI websites','Turn visitors into enquiries with a mobile-friendly site that answers questions and collects leads.','A coaching centre can show courses and timings, answer admission questions and let parents request a demo lesson in one visit.',['Custom design and mobile layouts','Enquiry forms and referral tracking','AI answers based on approved content'],'M3 5h18v15H3z M3 9h18 M6 7h.1 M13 11l1.4 2.6L17 15l-2.6 1.4L13 19l-1.4-2.6L9 15l2.6-1.4z'],
['AI chatbots','Give customers instant answers about prices, availability and services, even after hours.','A salon visitor can compare bridal packages and request a callback with their event date. Questions outside your approved information go to your team.',['Website chat widget','Hindi, English and Hinglish support','Staff handover for complex requests'],'M5 5H19Q22 5 22 8V15Q22 18 19 18H10L5 22V18Q2 18 2 15V8Q2 5 5 5 M8 10v2 M16 10v2 M12 5V2'],
['AI business automation','Connect forms, emails and your CRM so your team spends less time copying details between tools.','When a quote request arrives, a workflow can extract customer details, check for duplicates and create a follow-up task for the right person.',['CRM and spreadsheet integration','AI summaries and task assignment','Error alerts and review steps'],'M3 3h6v6H3z M15 15h6v6h-6z M3 15h6v6H3z M9 6h6q3 0 3 3v6 M6 9v6'],
['WhatsApp AI automation','Handle routine enquiries, request bookings and send reminders to customers who opt in.','A gym can answer membership questions, collect trial preferences and send a reminder once staff confirm the booking.',['WhatsApp Business Platform setup','Approved message templates','Opt-out handling and human support'],'M4 17A9.5 9.5 0 1 1 8 21L2 22Z M8 8l2 3-1 1q1 2 3 3l1-1 3 1q1 3-2 3-7-2-8-8 0-3 2-2'],
['AI lead qualification','Collect the details your sales team needs and flag enquiries that deserve a quick callback.','A travel agency can gather dates, destinations and group sizes, then send an organised summary to the agent who handles that route.',['Custom intake questions','Lead routing based on your rules','Customer summaries for staff'],'M3 4H21L14 13V19L10 21V13Z'],
['AI email automation','Sort incoming mail, summarise long threads and draft replies for your team to approve.','A small sales team can separate new quote requests from support questions and review a suggested reply before sending it.',['Inbox sorting and tagging','Draft replies with staff approval','Follow-up reminders'],'M2 5H22V19H2Z M2 6L12 13L22 6']
];
const modal=get('info'),select=get('service');
services.forEach(([name,summary,example,features,path])=>{
 const item=document.createElement('article');
 item.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg><h3>'+name+'</h3><p>'+summary+'</p><button aria-label="About '+name+'">↗</button>';
 get('cards').append(item);
 select.add(new Option(name,name));
 item.querySelector('button').onclick=()=>{
  get('title').textContent=name;
  get('desc').textContent=example;
  get('features').replaceChildren(...features.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  get('ask').onclick=()=>{select.value=name;modal.close()};
  modal.showModal();
 };
});
get('close').onclick=()=>modal.close();
get('year').textContent=new Date().getFullYear();
function toggleMenu(open){
 get('nav').classList.toggle('open',open);
 get('menu').setAttribute('aria-expanded',String(open));
 get('menu').textContent=open?'×':'☰';
}
get('menu').onclick=()=>toggleMenu(!get('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const links=[...document.querySelectorAll('nav a')];
function active(){
 let current='home';
 for(const id of ['services','process','faq','contact'])if(get(id).getBoundingClientRect().top<=135)current=id;
 links.forEach(a=>a.classList.toggle('active',a.hash==='#'+current));
}
active();window.addEventListener('scroll',active,{passive:true});
get('brief').onsubmit=e=>{
 e.preventDefault();
 const data=new FormData(e.target);
 const text=encodeURIComponent('Hi EverRise, I’m '+data.get('person').trim()+'.\nProject: '+select.value+'\n'+data.get('message').trim());
 if(e.submitter?.value==='email')location.href='mailto:sandhuvibhu2009@gmail.com?subject='+encodeURIComponent('Enquiry | '+select.value)+'&body='+text;
 else window.open('https://wa.me/919068417994?text='+text,'_blank','noopener,noreferrer');
};
