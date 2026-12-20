const projectSearch=document.querySelector('#visual-project-search');
const projectTopic=document.querySelector('#visual-project-topic');
const recentProjects=document.querySelector('#recent-projects');
function filterVisualProjects(){
  const q=(projectSearch?.value||'').trim().toLowerCase(),topic=projectTopic?.value||'';let total=0;
  document.querySelectorAll('[data-visual-project]').forEach(card=>{
    const match=(!recentProjects?.checked||card.dataset.recent==='true')&&(!q||(card.textContent+' '+card.dataset.key).toLowerCase().replace(/[’‘]/g,"'").includes(q.replace(/[’‘]/g,"'")))&&(!topic||card.dataset.subject===topic);
    card.hidden=!match;
    if(match)total++;
  });
  const jumps=document.querySelector('.subject-index');
  const shelf=document.querySelector('.project-spotlights');
  if(shelf)shelf.hidden=Boolean(q||topic||recentProjects?.checked);
  if(jumps)jumps.hidden=Boolean(q||topic||recentProjects?.checked);
  document.querySelector('#project-results')?.classList.toggle('matched-projects',Boolean(q||recentProjects?.checked));
  document.querySelectorAll('[data-project-section]').forEach(section=>section.hidden=![...section.querySelectorAll('[data-visual-project]')].some(card=>!card.hidden));
  const count=document.querySelector('#visual-project-count');if(count)count.textContent=total+(total===1?' project':' projects');
  const empty=document.querySelector('#visual-project-empty');if(empty)empty.hidden=total!==0;
}
projectSearch?.addEventListener('input',filterVisualProjects);projectTopic?.addEventListener('change',filterVisualProjects);
recentProjects?.addEventListener('change',filterVisualProjects);
document.querySelector('#visual-project-reset')?.addEventListener('click',()=>{
  projectSearch.value='';projectTopic.value='';recentProjects.checked=false;
  history.replaceState(null,'',location.pathname+'#browse');
  filterVisualProjects();projectSearch.focus();
});
if(projectSearch){
  const params=new URLSearchParams(location.search),topic=params.get('subject');
  projectSearch.value=params.get('q')||'';
  if(topic&&[...projectTopic.options].some(o=>o.value===topic))projectTopic.value=topic;
  recentProjects.checked=params.get('edition')==='december';
  filterVisualProjects();
}
document.querySelectorAll('.nav-menu nav a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
const contactTopic=document.querySelector('select[name="topic"]');const requestedTopic=new URLSearchParams(location.search).get('topic');if(contactTopic&&[...contactTopic.options].some(o=>o.value===requestedTopic))contactTopic.value=requestedTopic;
const contactMessage=document.querySelector('#contact-message');
if(contactMessage&&!contactMessage.value){
  const parameters=new URLSearchParams(location.search),idea=parameters.get('idea'),title=(parameters.get('ideaTitle')||'').replace(/[\r\n]/g,' ').slice(0,200);
  if(/^(?:0[1-9]|[1-4][0-9]|5[0-2])$/.test(idea||''))contactMessage.value=`About Redlands idea ${idea}${title?': '+title:''}\n\nMy question, experience or source:\n`;
}

if(contactMessage&&!contactMessage.value){
 const parameters=new URLSearchParams(location.search),reason=parameters.get('reason')||'',request=(parameters.get('request')||'').replace(/[\r\n]/g,' ').slice(0,180);
 if(/^volunteer-[a-z-]{1,80}$/.test(reason))contactMessage.value=`Independent project collaboration${request?': '+request:''}\n\nLuke is not contesting the mayoral by-election.\nMy question or proposed collaboration:\n`;
 else if(reason==='music-airplay')contactMessage.value='Music airplay or appearance record\n\nStation / programme:\nSong or interview title and version:\nBroadcast date, start time and time zone:\nExact, approximate or unknown time:\nDuration, if known:\nPlatform and any repeats:\nPlaylist, recording or transmission-log reference:\nAirtime arrangement and any payment or exchange:\n';
 else if(reason==='donation-enquiry')contactMessage.value='Question about the earlier election exploration\n\nLuke is not contesting the mayoral by-election and this site is not seeking election donations.\nMy question about the historical record:\n';
}
