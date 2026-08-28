document.documentElement.classList.add('u2-boot');
const u2BootStyle=document.createElement('style');
u2BootStyle.id='u2-boot-style';
u2BootStyle.textContent='html.u2-boot body{opacity:0!important}html.u2-boot{background:#111}';
document.head.append(u2BootStyle);
const u2LoadStyle=href=>new Promise(resolve=>{const link=document.createElement('link');link.rel='stylesheet';link.href=href;link.onload=resolve;link.onerror=resolve;document.head.append(link)});
Promise.all([u2LoadStyle('unified-v2.css'),u2LoadStyle('concept-distinction.css'),u2LoadStyle('art-direction-v6.css')]).then(()=>{const script=document.createElement('script');script.src='unified-v2.js';document.body.append(script)});
if(false){
const page=location.pathname.split('/').pop();
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="structure.css">');
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="polish.css">');
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="entry.css"><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">');
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="k3-upgrade.css"><link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,800&family=DM+Sans:wght@400;600;800&family=League+Spartan:wght@700;800;900&display=swap" rel="stylesheet">');
document.head.insertAdjacentHTML('beforeend','<style>.hero-inner>.btn{align-self:flex-start}.hero-inner{align-items:flex-start}</style>');
const heroArt=document.querySelector('.hero-art');
if(page==='private-edit-v2.html'){
  document.querySelector('.nav').style.background='var(--cream)';
  document.querySelector('.hero h1').innerHTML='MAKE NOISE.<br><em>GET PAID.</em>';
}
if(page==='film-agency.html'){
  document.body.className='film'; document.title='CreaMate — Cinematic Agency';
  const video=document.createElement('video'); video.autoplay=true; video.muted=true; video.loop=true; video.playsInline=true; video.preload='metadata'; video.poster='https://images.pexels.com/videos/7829213/pexels-photo-7829213.jpeg?auto=compress&h=1080&w=1920';
  const source=document.createElement('source'); source.src='https://videos.pexels.com/video-files/7829213/7829213-hd_1080_2048_25fps.mp4'; source.type='video/mp4'; video.append(source); heroArt.replaceWith(video);
  document.querySelector('.eyebrow').textContent='A creator agency, powered by one Mate';
  document.querySelector('.hero h1').innerHTML='MAKE NOISE.<br><em>GET PAID.</em>';
} else if(page==='paper-pop.html'){
  document.body.className='pop'; document.title='CreaMate — Paper Pop'; heroArt.src='assets/pop-studio.png'; heroArt.alt='Colorful creator tools in a playful editorial studio'; document.querySelector('.eyebrow').textContent='Creator intelligence · with a pulse';
  document.querySelector('.hero h1').innerHTML='MAKE NOISE.<br><em>GET PAID.</em>';
} else if(page==='living-archive.html'){
  document.body.className='archive'; document.title='CreaMate — Living Archive'; heroArt.src='assets/human-after-hours.png'; heroArt.alt='Creator holding a camera in a cinematic studio'; document.querySelector('.eyebrow').textContent='Your work, remembered and made useful';
  document.querySelector('.hero h1').innerHTML='MAKE NOISE.<br><em>GET PAID.</em>';
}
document.querySelector('.hero .eyebrow')?.remove();
document.querySelector('.hero p').textContent='Drop one social link. CreaMate turns your work into a profile that sells, content that hits, and brand deals worth opening.';
const oldHeroCta=document.querySelector('.hero .btn');
const profileForm=document.createElement('form'); profileForm.className='profile-entry'; profileForm.action='https://creamate.ai/en/workspace'; profileForm.method='get';
profileForm.innerHTML='<span class="entry-icon" aria-hidden="true">↗</span><input name="profile" type="url" required aria-label="TikTok or YouTube profile link" placeholder="Paste TikTok or YouTube link"><button type="submit">MAKE MY PROFILE →</button>';
oldHeroCta.replaceWith(profileForm);
profileForm.insertAdjacentHTML('afterend','<div class="entry-state" role="status"><span></span><b>Paste a link. See what you\'re worth.</b></div>');
const headings=[...document.querySelectorAll('.section h2')];
if(headings[0]) headings[0].innerHTML='ONE LINK.<br>THREE <em>POWER MOVES.</em>';
if(headings[1]) headings[1].innerHTML='YOUR WHOLE WEEK.<br><em>ONE MATE.</em>';
if(headings[2]) headings[2].innerHTML='FREE NOW.<br><em>USEFUL NOW.</em>';
if(headings[3]) headings[3].innerHTML='REAL CREATORS.<br><em>REAL WINS.</em>';
if(headings[4]) headings[4].innerHTML='START FREE.<br><em>GET LOUDER.</em>';
if(headings[5]) headings[5].innerHTML='THE STUFF<br><em>YOU NEED TO KNOW.</em>';
const finalHeading=document.querySelector('.final h2'); if(finalHeading) finalHeading.innerHTML='READY TO<br>MAKE NOISE?';
const finalButton=document.querySelector('.final .btn'); if(finalButton) finalButton.textContent='MAKE MY PROFILE →';
const feedbackButton=document.querySelector('.feedback'); if(feedbackButton) feedbackButton.textContent='TALK TO US';

const stepCopy=[
  ['READ THE ROOM','We decode your voice, audience, strongest posts, engagement and commercial sweet spot.'],
  ['BUILD THE PROFILE','Get a live media kit that looks like you—not a PDF your audience would scroll past.'],
  ['LAND THE DEAL','Match with the right briefs, pitch with proof and track every dollar through payout.']
];
document.querySelectorAll('.step').forEach((el,i)=>{if(stepCopy[i]){el.querySelector('h3').textContent=stepCopy[i][0];el.querySelector('p').textContent=stepCopy[i][1]}});
const surfaceCopy=[
  ['ASK MATE','Get the next move in three clear lines.'],
  ['MAKE CONTENT','Hooks, scripts and covers that sound like you.'],
  ['FIND DEALS','Briefs, pitches and payments in one flow.'],
  ['READ THE NUMBERS','Know what hit, why it hit and what to post next.']
];
document.querySelectorAll('.surface').forEach((el,i)=>{if(surfaceCopy[i]){el.querySelector('h3').textContent=surfaceCopy[i][0];el.querySelector('p').textContent=surfaceCopy[i][1]}});
const schema={"@context":"https://schema.org","@graph":[{"@type":"Organization","name":"CreaMate","url":"https://creamate.ai/"},{"@type":"WebSite","name":"CreaMate","url":"https://creamate.ai/en"},{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is CreaMate?","acceptedAnswer":{"@type":"Answer","text":"CreaMate is an AI co-pilot for short-video creators. It helps make content, understand performance, and manage brand deals in one app."}},{"@type":"Question","name":"Who is CreaMate for?","acceptedAnswer":{"@type":"Answer","text":"CreaMate is for creators around 10k to 100k followers who want to post consistently, earn more, and avoid burning out."}},{"@type":"Question","name":"Which platforms does CreaMate support?","acceptedAnswer":{"@type":"Answer","text":"CreaMate supports TikTok, Instagram, YouTube Shorts, X, and Substack."}},{"@type":"Question","name":"Is there a free version?","acceptedAnswer":{"@type":"Answer","text":"Yes. Every tool can be tried with monthly credits. Paid plans add higher limits, deal tracking, and team access."}}]}]};
const jsonLd=document.createElement('script'); jsonLd.type='application/ld+json'; jsonLd.textContent=JSON.stringify(schema); document.head.append(jsonLd);
document.body.insertAdjacentHTML('beforeend',`<aside class="one-tap" role="dialog" aria-label="Sign in to CreaMate"><div class="one-tap-head"><div class="google-g">G</div><button class="one-tap-close" aria-label="Close sign in">×</button></div><strong>Sign in to CreaMate</strong><small>Continue with your Google account</small><div class="one-tap-account"><div class="one-tap-avatar">C</div><div><span>Continue as Creator</span><small>One tap · no password</small></div></div><button class="one-tap-action">Continue with Google</button><small class="one-tap-note">Google will share your name, email address, and profile picture with CreaMate.</small></aside>`);
document.body.insertAdjacentHTML('afterbegin','<div class="page-progress" aria-hidden="true"></div><div class="page-intro" aria-hidden="true"><span>CREA</span><i>MATE</i></div><div class="cursor-orb" aria-hidden="true"></div>');
document.querySelector('.hero-inner').insertAdjacentHTML('beforeend','<div class="hero-output" aria-hidden="true"><span>PROFILE THAT SELLS</span><span>CONTENT THAT HITS</span><span>DEALS THAT PAY</span></div>');
document.querySelector('main').insertAdjacentHTML('afterend',`<footer class="site-footer"><div class="footer-main"><div><div class="footer-brand">CreaMate</div><p>AI tools for creators who want better content, clearer numbers, and more brand deals.</p></div><div class="footer-col"><strong>Product</strong><a href="https://creamate.ai/en/workspace">Workspace</a><a href="https://creamate.ai/en/pricing">Pricing</a><a href="https://creamate.ai/en/tools">Free Tools</a></div><div class="footer-col"><strong>Resources</strong><a href="https://creamate.ai/en/playbook">Playbook</a><a href="https://creamate.ai/en/blog">Blog</a><a href="https://creamate.ai/en/docs">Docs</a></div><div class="footer-col"><strong>Company</strong><a href="#">For Creators</a><a href="#">Partnerships</a><a href="#">Contact</a></div></div><div class="footer-bottom"><span>© 2026 CreaMate. All rights reserved.</span><span>Privacy · Terms · Cookies</span></div></footer>`);
const oneTap=document.querySelector('.one-tap'); const signIn=document.querySelector('.navcta'); const showOneTap=()=>oneTap.classList.add('show');
setTimeout(showOneTap,1100); signIn?.addEventListener('click',event=>{event.preventDefault();showOneTap()}); document.querySelector('.one-tap-close').addEventListener('click',()=>oneTap.classList.remove('show')); document.querySelector('.one-tap-action').addEventListener('click',()=>location.href='https://creamate.ai/en/workspace');
addEventListener('scroll',()=>document.querySelector('.nav').classList.toggle('is-scrolled',scrollY>30),{passive:true});
const root=document.documentElement;
addEventListener('pointermove',event=>{root.style.setProperty('--mouse-x',`${event.clientX}px`);root.style.setProperty('--mouse-y',`${event.clientY}px`);const x=(event.clientX/innerWidth-.5)*14;const y=(event.clientY/innerHeight-.5)*10;root.style.setProperty('--tilt-x',`${x}px`);root.style.setProperty('--tilt-y',`${y}px`)},{passive:true});
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;root.style.setProperty('--read',`${max?scrollY/max*100:0}%`)},{passive:true});
const profileInput=profileForm.querySelector('input'); const entryState=document.querySelector('.entry-state');
profileInput.addEventListener('focus',()=>document.querySelector('.hero').classList.add('is-input-active'));
profileInput.addEventListener('blur',()=>document.querySelector('.hero').classList.remove('is-input-active'));
profileInput.addEventListener('input',()=>{const ready=/tiktok\.com|youtube\.com|youtu\.be/i.test(profileInput.value);entryState.classList.toggle('ready',ready);entryState.querySelector('b').textContent=ready?'Link found. Ready to build.':'Paste a TikTok or YouTube profile link.'});
profileForm.addEventListener('submit',()=>{profileForm.classList.add('is-loading');profileForm.querySelector('button').textContent='READING YOUR PROFILE…'});
setTimeout(()=>document.querySelector('.page-intro')?.classList.add('leave'),650);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:.1}); document.querySelectorAll('.reveal').forEach(x=>io.observe(x));
const modal=document.querySelector('.modal'); document.querySelector('.feedback')?.addEventListener('click',()=>modal.classList.add('open')); document.querySelector('.close')?.addEventListener('click',()=>modal.classList.remove('open')); modal?.addEventListener('click',e=>e.target===modal&&modal.classList.remove('open'));
const unifiedStyles=document.createElement('link'); unifiedStyles.rel='stylesheet'; unifiedStyles.href='unified-v2.css';
const conceptStyles=document.createElement('link'); conceptStyles.rel='stylesheet'; conceptStyles.href='concept-distinction.css';
const loadUnified=()=>{const unifiedScript=document.createElement('script'); unifiedScript.src='unified-v2.js'; document.body.append(unifiedScript)};
unifiedStyles.addEventListener('load',()=>{conceptStyles.addEventListener('load',loadUnified,{once:true});document.head.append(conceptStyles)},{once:true});
document.head.append(unifiedStyles);
}
