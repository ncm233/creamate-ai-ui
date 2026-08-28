(() => {
  const page = location.pathname.split('/').pop();
  const concepts = {
    'private-edit-v2.html': { key: 'edit', label: 'The Private Edit', kicker:'AI CREATOR BUSINESS SUITE', media: 'image', image: 'assets/private-edit.png', alt: 'Editorial creator studio still life', purpose:'Creator business, properly edited', title:'YOUR WORK.<br><em>WORTH MORE.</em>', deck:'One link. A living profile with the taste, proof and numbers brands need to say yes.', final:'MAKE IT<br><em>WORTH MORE.</em>' },
    'film-agency.html': { key: 'film', label: 'KOL Cinema', kicker:'AI KOL TALENT PLATFORM', media: 'video', image: 'https://images.pexels.com/videos/7829213/pexels-photo-7829213.jpeg?auto=compress&h=1080&w=1920', alt: 'Independent creators in a cinematic fashion campaign', purpose:'The AI talent desk for independent creators', title:'BUILT TO<br><em>BE BOOKED.</em>', deck:'Turn one profile link into a living KOL profile, rate-ready proof and a brand-deal pipeline.', final:'GET SEEN.<br><em>GET BOOKED.</em>' },
    'paper-pop.html': { key: 'pop', label: 'Creator Pop', kicker:'AI CREATOR CO-PILOT', media: 'collage', image: 'assets/pop-studio.png', alt: 'Colorful creator tools in a studio', purpose:'AI co-pilot for working creators', title:'MAKE NOISE.<br><em>GET PAID.</em>', deck:'Drop one social link. CreaMate turns your work into a profile that sells, content that hits and brand deals worth opening.', final:'MAKE NOISE.<br><em>GET PAID.</em>' },
    'living-archive.html': { key: 'archive', label: 'Living Archive', kicker:'AI CREATOR WORKSPACE', media: 'image', image: 'assets/human-after-hours.png', alt: 'Creator with a camera in a studio', purpose:'A living record of the work behind the post', title:'YOUR WORK.<br><em>ON RECORD.</em>', deck:'Your work should not disappear into the feed. Turn it into a profile that remembers, proves and earns.', final:'KEEP THE WORK.<br><em>MOVE IT FORWARD.</em>' }
  };
  const c = concepts[page] || concepts['private-edit-v2.html'];
  const seoTitle=c.key==='film'?'AI KOL Profiles & Brand Deal Tools for Creators | CreaMate':'AI Tools for Creators, Content & Brand Deals | CreaMate';
  const seoDescription=c.key==='film'?'Build a live KOL profile, show verified creator performance, match brand campaigns and manage creator deals with CreaMate.':'CreaMate is an AI co-pilot for TikTok, Instagram and YouTube creators. Build content, track performance, create a media kit and manage brand deals in one place.';
  const canonical='https://creamate.ai/en';
  const setMeta=(key,value,property=false)=>{const attribute=property?'property':'name';let tag=document.head.querySelector(`meta[${attribute}="${key}"]`);if(!tag){tag=document.createElement('meta');tag.setAttribute(attribute,key);document.head.append(tag)}tag.content=value};
  const setLink=(rel,href,hreflang='')=>{let link=document.head.querySelector(`link[rel="${rel}"]${hreflang?`[hreflang="${hreflang}"]`:''}`);if(!link){link=document.createElement('link');link.rel=rel;if(hreflang)link.hreflang=hreflang;document.head.append(link)}link.href=href};
  document.documentElement.lang='en'; document.title=seoTitle;
  setMeta('description',seoDescription); setMeta('keywords','AI tools for creators, creator media kit, TikTok content tools, creator analytics, brand deal management'); setMeta('robots','index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
  setMeta('og:title',seoTitle,true); setMeta('og:description',seoDescription,true); setMeta('og:url',canonical,true); setMeta('og:site_name','CreaMate',true); setMeta('og:locale','en_US',true); setMeta('og:type','website',true); setMeta('og:image','https://creamate.ai/preview.png',true); setMeta('og:image:alt','CreaMate AI creator workspace preview',true);
  setMeta('twitter:card','summary_large_image'); setMeta('twitter:title',seoTitle); setMeta('twitter:description',seoDescription); setMeta('twitter:image','https://creamate.ai/preview.png'); setMeta('twitter:image:alt','CreaMate AI creator workspace preview');
  setLink('canonical',canonical); setLink('alternate','https://creamate.ai/en','en'); setLink('alternate','https://creamate.ai/zh','zh'); setLink('alternate','https://creamate.ai/en','x-default');
  const portraits = [
    ['Maya Chen','Beauty · NYC','82K','8.4%','assets/creator-maya.jpg'],
    ['Leo Park','Tech · Seoul','144K','6.2%','assets/creator-leo.jpg'],
    ['Aria Moss','Style · London','61K','11.1%','assets/creator-aria.jpg'],
    ['Noah Reid','Fitness · LA','96K','7.8%','assets/creator-noah.jpg']
  ];
  const creatorCards = portraits.map((p, i) => `<article class="u2-creator" data-reveal style="--i:${i}"><div class="u2-portrait"><img src="${p[4]}" alt="${p[0]}, ${p[1]} creator" loading="lazy" decoding="async"><span>0${i + 1}</span></div><div class="u2-creator-head"><div><h3>${p[0]}</h3><p>${p[1]}</p></div><b>↗</b></div><dl><div><dt>Followers</dt><dd>${p[2]}</dd></div><div><dt>Engagement</dt><dd>${p[3]}</dd></div></dl></article>`).join('');
  const heroVisual = c.media === 'video'
    ? `<div class="u2-hero-media u2-video"><video autoplay muted loop playsinline preload="metadata" poster="${c.image}" aria-label="${c.alt}"><source src="https://videos.pexels.com/video-files/7829213/7829213-hd_1080_2048_25fps.mp4" type="video/mp4"></video><div class="u2-timeline"><span>00:12</span><i></i><span>00:48</span></div></div>`
    : c.media === 'collage'
      ? `<div class="u2-hero-media u2-collage"><img class="u2-pop-object" src="${c.image}" alt="${c.alt}" fetchpriority="high" decoding="async"><div class="u2-mini-card u2-mini-a"><img src="${portraits[0][4]}" alt="Maya Chen creator profile" decoding="async"><b>MAYA / 8.4%</b></div><div class="u2-mini-card u2-mini-b"><img src="${portraits[2][4]}" alt="Aria Moss creator profile" decoding="async"><b>ARIA / 11.1%</b></div></div>`
      : `<div class="u2-hero-media"><img src="${c.image}" alt="${c.alt}" fetchpriority="high" decoding="async"><div class="u2-live-card"><span>LIVE PROFILE</span><strong>Maya Chen</strong><div><b>82K</b><b>8.4%</b><b>$4.2K</b></div></div></div>`;
  const filmTalent = c.key==='film' ? `<aside class="u6-kol-spotlight" aria-label="Featured KOL profile"><img src="assets/creator-maya.jpg" alt="Maya Chen, beauty creator"><div><span>Featured talent</span><strong>Maya Chen</strong><p>Beauty · New York</p></div><dl><div><dt>Reach</dt><dd>82K</dd></div><div><dt>Engagement</dt><dd>8.4%</dd></div></dl></aside>` : '';

  document.body.className = `u2 u2-${c.key}`;
  document.body.innerHTML = `
    <div class="u2-progress" aria-hidden="true"></div>
    <header class="u2-nav">
      <a class="u2-logo" href="https://creamate.ai/en">CREA<span>MATE</span></a>
      <nav aria-label="Main navigation"><a href="#how">How it works</a><a href="#profiles">Creator profiles</a><a href="#tools">Free tools</a><a href="#pricing">Pricing</a></nav>
      <button class="u2-signin" type="button">Sign in</button>
    </header>
    <main>
      <section class="u2-hero">
        <div class="u2-hero-copy">
          <p class="u2-purpose">${c.purpose}</p>
          <h1><span class="u2-seo-kicker">${c.kicker}</span>${c.title}</h1>
          <p class="u2-deck">${c.deck}</p>
          <form class="u2-entry" action="https://creamate.ai/en/workspace" method="get">
            <label for="profile-link">Your TikTok or YouTube profile</label>
            <div><input id="profile-link" name="profile" type="url" required placeholder="Paste your profile link"><button type="submit">Build my profile <span>↗</span></button></div>
            <p class="u2-entry-status" role="status"><i></i><span>Free profile. No blank prompts.</span></p>
          </form>
        </div>
        ${heroVisual}
        ${filmTalent}
        <div class="u2-hero-index"><span>${c.label}</span><b>01 / 04</b></div>
      </section>
      <section class="u2-proofbar" aria-label="Product facts"><div><b>12</b><span>recent posts read</span></div><div><b>~1 min</b><span>link to live profile</span></div><div><b>4</b><span>free creator tools</span></div><div><b>$0</b><span>to start</span></div></section>

      <section class="u2-how" id="how">
        <div class="u2-section-title" data-reveal><p>How it works</p><h2>ONE LINK.<br>THREE <em>POWER MOVES.</em></h2></div>
        <div class="u2-workbench" data-reveal>
          <div class="u2-steps" role="tablist" aria-label="CreaMate workflow">
            <button class="active" role="tab" aria-selected="true" data-step="0"><b>01</b><span>Read the room</span><small>Voice, audience, winning posts.</small></button>
            <button role="tab" aria-selected="false" data-step="1"><b>02</b><span>Build the profile</span><small>Live proof, never an old PDF.</small></button>
            <button role="tab" aria-selected="false" data-step="2"><b>03</b><span>Land the deal</span><small>Best-fit briefs through payout.</small></button>
          </div>
          <div class="u2-preview" aria-live="polite">
            <div class="u2-preview-top"><span>CREAMATE / SCAN 01</span><i>LIVE</i></div>
            <div class="u2-preview-body">
              <div class="u2-preview-copy"><p>Audience fit</p><strong>92%</strong><span>Beauty shoppers · 18–28 · US/UK</span></div>
              <div class="u2-bars"><i style="--v:92%"></i><i style="--v:78%"></i><i style="--v:64%"></i><i style="--v:86%"></i></div>
            </div>
            <div class="u2-preview-foot"><span>Top signal</span><b>“Before / after” hooks outperform by 2.4×</b></div>
          </div>
        </div>
      </section>

      <section class="u2-profiles" id="profiles">
        <div class="u2-section-title" data-reveal><p>Profile, not portfolio</p><h2>CREATOR PROOF.<br><em>BRANDS CAN USE.</em></h2><div class="u2-title-note">Real work. Clear numbers. One creator media-kit link that stays current.</div></div>
        <div class="u2-creator-rail">${creatorCards}</div>
      </section>

      <section class="u2-os">
        <div class="u2-os-sticky"><p>Your creator operating system</p><h2>MAKE.<br>PITCH.<br>GROW.</h2><a href="https://creamate.ai/en/workspace">Open workspace ↗</a></div>
        <div class="u2-os-list">
          <article data-reveal><b>01</b><div><h3>ASK MATE</h3><p>Ask what to do next and get a clear answer in three lines—not a wall of generic creator advice.</p></div><span>→</span></article>
          <article data-reveal><b>02</b><div><h3>MAKE CONTENT</h3><p>Create hooks, scripts, covers, hashtags and risk-word checks in one connected content workflow.</p></div><span>→</span></article>
          <article data-reveal><b>03</b><div><h3>LAND BRAND DEALS</h3><p>Manage briefs, creator pitches, approvals, media-kit proof and payments from first message to final payout.</p></div><span>→</span></article>
          <article data-reveal><b>04</b><div><h3>TRACK WHAT WORKS</h3><p>See your best posting times, account movement, audience signals and which content hook actually landed.</p></div><span>→</span></article>
        </div>
      </section>

      <section class="u2-tools" id="tools">
        <div class="u2-section-title" data-reveal><p>Useful before you sign up</p><h2>FREE NOW.<br><em>USEFUL NOW.</em></h2></div>
        <div class="u2-tool-list">
          <a href="https://creamate.ai/en/tools/script-timer" data-reveal><span>01</span><h3>Script Timer</h3><p>Know how long your video takes to say.</p><b>Try it ↗</b></a>
          <a href="https://creamate.ai/en/tools/tiktok-safe-zone-checker" data-reveal><span>02</span><h3>TikTok Safe Zone</h3><p>See what the app interface will cover.</p><b>Try it ↗</b></a>
          <a href="https://creamate.ai/en/tools/engagement-rate-calculator" data-reveal><span>03</span><h3>Engagement Rate</h3><p>Get a useful benchmark, not vanity math.</p><b>Try it ↗</b></a>
          <a href="https://creamate.ai/en/tools/brand-deal-rate-calculator" data-reveal><span>04</span><h3>Brand Deal Rate</h3><p>Price the post with a transparent range.</p><b>Try it ↗</b></a>
        </div>
      </section>

      <section class="u2-voices">
        <div class="u2-section-title" data-reveal><p>Built around creator days</p><h2>REAL WORK.<br><em>REAL WINS.</em></h2></div>
        <div class="u2-quote-list">
          <article class="u2-quote" data-reveal><blockquote>“Mate knows I edited until 1am, so it does not push me to shoot today. No creator tool understood that before.”</blockquote><div><b>Maya R.</b><span>62K on TikTok</span></div><strong>01<small>creator rhythm</small></strong></article>
          <article class="u2-quote" data-reveal><blockquote>“I closed two brand deals last month from the quote drafts alone. It paid for itself in a day.”</blockquote><div><b>Diego S.</b><span>48K on Instagram Reels</span></div><strong>02<small>brand deals</small></strong></article>
          <article class="u2-quote" data-reveal><blockquote>“Five seconds to read my whole week. I know which hook worked—and which opportunity to chase.”</blockquote><div><b>Aria L.</b><span>80K on YouTube Shorts</span></div><strong>03<small>clear signals</small></strong></article>
        </div>
      </section>

      <section class="u2-pricing" id="pricing">
        <div class="u2-section-title" data-reveal><p>Start free. Scale when it works.</p><h2>PAY FOR<br><em>MOMENTUM.</em></h2></div>
        <div class="u2-plans">
          <article data-reveal><span>Starter</span><h3>$19.9<small>/mo</small></h3><p>2,000 credits · 3 accounts · all Create tools</p><a href="https://creamate.ai/en/workspace">Start free</a></article>
          <article class="featured" data-reveal><span>Standard / Most popular</span><h3>$39.9<small>/mo</small></h3><p>5,000 credits · 6 accounts · full deal pipeline</p><a href="https://creamate.ai/en/workspace">Choose Standard</a></article>
          <article data-reveal><span>Premium</span><h3>$59.9<small>/mo</small></h3><p>8,000 credits · 10 accounts · priority push</p><a href="https://creamate.ai/en/workspace">Choose Premium</a></article>
        </div>
      </section>

      <section class="u2-faq">
        <div class="u2-section-title" data-reveal><p>Good questions</p><h2>THE STUFF<br><em>YOU NEED TO KNOW.</em></h2></div>
        <div class="u2-faq-list">
          <details open><summary>Do I need to sign up to build my creator profile?<span>+</span></summary><p>A free account takes one click with Google or email. Then paste your TikTok, Instagram or YouTube link. No card is required, and you can remove the profile anytime.</p></details>
          <details><summary>What is CreaMate?<span>+</span></summary><p>CreaMate is an AI co-pilot for short-video creators. It helps you write hooks, make content, understand performance, build a media kit and manage brand deals in one workspace.</p></details>
          <details><summary>Who is it for?<span>+</span></summary><p>Creators around 10K–100K followers who want to post consistently, earn more and avoid burning out. Solo creators and small teams both fit.</p></details>
          <details><summary>Which platforms are supported?<span>+</span></summary><p>TikTok, Instagram, YouTube Shorts, X and Substack, with formats adjusted for each platform.</p></details>
          <details><summary>Do I need to install anything?<span>+</span></summary><p>No. CreaMate is a web app that works on laptop and mobile. Sign in with Google or email and start from your existing creator profile link.</p></details>
          <details><summary>Is there a free version?<span>+</span></summary><p>Yes. Try every tool with monthly credits. Paid plans add higher limits, deal tracking and team access.</p></details>
          <details><summary>How is CreaMate different from a general AI chatbot?<span>+</span></summary><p>General chatbots start from zero. Mate is built for creators, understands platform formats and hook patterns, and remembers your style, audience and performance signals between sessions.</p></details>
        </div>
      </section>

      <section class="u2-final"><p>YOUR NEXT YES IS WAITING.</p><h2>${c.final}</h2><form class="u2-entry" action="https://creamate.ai/en/workspace" method="get"><label for="profile-link-bottom">Start with your profile link</label><div><input id="profile-link-bottom" name="profile" type="url" required placeholder="TikTok or YouTube"><button>Build my profile <span>↗</span></button></div></form></section>
    </main>
    <footer class="u2-footer"><div><a class="u2-logo" href="https://creamate.ai/en">CREA<span>MATE</span></a><p>Make better content. Know your numbers. Land more brand deals.</p></div><nav aria-label="Footer navigation"><div><b>Product</b><a href="https://creamate.ai/en/workspace">Creator workspace</a><a href="https://creamate.ai/en/pricing">Pricing plans</a><a href="https://creamate.ai/en/tools">Free creator tools</a></div><div><b>Resources</b><a href="https://creamate.ai/en/playbook">Creator playbook</a><a href="https://creamate.ai/en/blog">Creator resources</a><a href="https://creamate.ai/en/docs">Product documentation</a></div></nav><small>© 2026 CreaMate · <a href="https://creamate.ai/en/privacy-policy">Privacy</a> · <a href="https://creamate.ai/en/terms-of-service">Terms</a> · Cookies</small></footer>
    <button class="u2-feedback" type="button">Feedback / Partner</button>
    <div class="u2-modal" role="dialog" aria-modal="true" aria-label="Send feedback"><div><button class="u2-modal-close" aria-label="Close">×</button><p>Talk to CreaMate</p><h2>WHAT SHOULD<br>WE BUILD NEXT?</h2><textarea placeholder="Feedback, partnership, or the thing you need most…"></textarea><button>Send it →</button></div></div>
    <aside class="u2-onetap" role="dialog" aria-label="Sign in to CreaMate"><div><b>G</b><button aria-label="Close sign in">×</button></div><strong>Sign in to CreaMate</strong><p>Continue with your Google account</p><button class="u2-google">Continue as Creator <span>↗</span></button></aside>
  `;

  const main=document.querySelector('main');
  const sections={hero:'.u2-hero',proof:'.u2-proofbar',how:'.u2-how',profiles:'.u2-profiles',os:'.u2-os',tools:'.u2-tools',voices:'.u2-voices',pricing:'.u2-pricing',faq:'.u2-faq',final:'.u2-final'};
  const pageOrders={
    edit:['hero','proof','profiles','how','voices','os','tools','pricing','faq','final'],
    film:['hero','proof','os','how','profiles','voices','tools','pricing','faq','final'],
    pop:['hero','proof','profiles','tools','how','os','voices','pricing','faq','final'],
    archive:['hero','proof','how','os','profiles','voices','tools','pricing','faq','final']
  };
  pageOrders[c.key].forEach(key=>main.append(document.querySelector(sections[key])));
  const chapterNames={
    edit:['THE COVER','THE RECEIPTS','THE FOLIO','THE METHOD','THE WORD','THE DESK','THE INDEX','THE TERMS','THE NOTES','THE CLOSE'],
    film:['OPENING SHOT','THE NUMBERS','THE ENGINE','THE CUT','THE CAST','THE REVIEWS','THE TOOLBOX','THE DEAL','THE CREDITS','FINAL FRAME'],
    pop:['DROP THE LINK','QUICK FLEX','THE CREW','FREE STUFF','THE PLAY','THE MACHINE','THE GROUP CHAT','THE UPGRADE','NO GATEKEEPING','YOUR TURN'],
    archive:['ACCESSION 001','FIELD NOTES','METHOD','WORKING FILE','CREATOR RECORDS','ORAL HISTORY','OPEN TOOLS','MEMBERSHIP','REFERENCE','CONTINUE']
  };
  [...main.children].forEach((section,index)=>{section.dataset.chapter=chapterNames[c.key][index]||`CHAPTER ${String(index+1).padStart(2,'0')}`;section.style.setProperty('--chapter',`'${String(index+1).padStart(2,'0')}'`)});
  const headings={
    edit:['FROM FEED.<br>TO <em>FOLIO.</em>','THE WORK.<br><em>WITH RECEIPTS.</em>'],
    film:['FROM PROFILE.<br><em>TO PAID PARTNERSHIP.</em>','THE ROSTER.<br><em>BUILT TO BOOK.</em>'],
    pop:['DROP A LINK.<br><em>BUILD YOUR ERA.</em>','PROOF.<br><em>WITH PERSONALITY.</em>'],
    archive:['READ IT.<br>RECORD IT.<br><em>REUSE IT.</em>','CREATOR RECORDS.<br><em>KEPT LIVE.</em>']
  };
  document.querySelector('.u2-how h2').innerHTML=headings[c.key][0];
  document.querySelector('.u2-profiles h2').innerHTML=headings[c.key][1];
  const interludes={
    edit:'<div class="v6-interlude v6-edit-line" aria-hidden="true"><span>VOICE</span><span>PROOF</span><span>VALUE</span><b>CREAMATE / PRIVATE EDITION</b></div>',
    film:'<div class="v6-interlude v6-film-strip" aria-hidden="true"><span>KOL DESK</span><i></i><span>KOL PROFILE → BRAND MATCH → CAMPAIGN → PAYOUT</span><i></i><span>LIVE ROSTER</span></div>',
    pop:'<div class="v6-interlude v6-pop-ticker" aria-hidden="true"><span>MAKE THE PROFILE ✦ PRICE THE DEAL ✦ POST THE THING ✦ KNOW WHAT HIT ✦ </span><span>MAKE THE PROFILE ✦ PRICE THE DEAL ✦ POST THE THING ✦ KNOW WHAT HIT ✦ </span></div>',
    archive:'<div class="v6-interlude v6-archive-rule" aria-hidden="true"><span>CREAMATE CREATOR ARCHIVE</span><b>ACTIVE RECORDS / UPDATED CONTINUOUSLY</b><i>2026—</i></div>'
  };
  document.querySelector('.u2-proofbar').insertAdjacentHTML('afterend',interludes[c.key]);
  if(c.key==='film'){
    const facts=[['82K','featured creator reach'],['8.4%','engagement rate'],['$4.2K','recent deal value'],['1 link','to a live KOL profile']];
    document.querySelectorAll('.u2-proofbar>div').forEach((item,index)=>{item.querySelector('b').textContent=facts[index][0];item.querySelector('span').textContent=facts[index][1]});
    document.querySelectorAll('.u2-entry button').forEach(button=>button.innerHTML='Build my KOL profile <span>↗</span>');
    const os=document.querySelector('.u2-os-sticky');
    os.querySelector('p').textContent='Your independent talent desk';
    os.querySelector('h2').innerHTML='PROFILE.<br>PITCH.<br>CLOSE.';
    os.querySelector('a').textContent='Open talent workspace ↗';
    const kolDesk=[
      ['BUILD THE KOL PROFILE','Turn current work, audience fit and verified performance into one live profile brands can book.'],
      ['PRICE THE PARTNERSHIP','Use recent performance, scope and usage rights to build a confident collaboration rate.'],
      ['MATCH BRAND BRIEFS','Find campaigns that fit your audience, creative voice and category—not just your follower count.'],
      ['TRACK EVERY PAYOUT','Keep briefs, approvals, deliverables and payments visible from first reply to money received.']
    ];
    document.querySelectorAll('.u2-os-list article').forEach((article,index)=>{article.querySelector('h3').textContent=kolDesk[index][0];article.querySelector('p').textContent=kolDesk[index][1]});
    document.querySelector('.u2-profiles .u2-title-note').textContent='A live creator roster with the work, audience and commercial proof brands need to make a decision.';
    document.querySelector('.u2-voices .u2-section-title p').textContent='Creator careers, not campaign noise';
    document.querySelector('.u2-voices h2').innerHTML='BOOKED.<br><em>ON PROOF.</em>';
    const quotes=[
      ['“My profile finally looks as strong as the work. Brands understand the fit before the first call.”','Maya R.','Beauty · 62K'],
      ['“The rate guidance changed the conversation. I closed two partnerships without underselling the usage.”','Diego S.','Lifestyle · 48K'],
      ['“Briefs, deliverables and payout are in one place. I spend more time creating and less time chasing.”','Aria L.','Style · 80K']
    ];
    document.querySelectorAll('.u2-quote').forEach((quote,index)=>{quote.querySelector('blockquote').textContent=quotes[index][0];quote.querySelector('div b').textContent=quotes[index][1];quote.querySelector('div span').textContent=quotes[index][2]});
    document.querySelector('.u2-final>p').textContent='YOUR NEXT BRAND YES IS WAITING.';
  }
  if(c.key==='edit') document.body.insertAdjacentHTML('afterbegin','<aside class="v6-edit-tabs" aria-hidden="true"><span>01 COVER</span><span>02 FOLIO</span><span>03 PROOF</span><span>04 TERMS</span></aside>');
  if(c.key==='film') document.body.insertAdjacentHTML('afterbegin','<aside class="v6-film-time" aria-hidden="true"><b>00:00:00</b><span>CREAMATE PICTURE UNIT</span></aside>');
  if(c.key==='pop') document.body.insertAdjacentHTML('afterbegin','<div class="v6-pop-stickers" aria-hidden="true"><i>NO<br>BLANK<br>PROMPTS</i><b>LINK<br>IN BIO</b><span>$$$</span></div>');
  if(c.key==='archive') document.body.insertAdjacentHTML('afterbegin','<aside class="v6-archive-spine" aria-hidden="true"><b>CM</b><span>CREATOR RECORDS</span><i>01—10</i></aside>');

  const motionScenes = {
    edit:'<div class="u3-sequence u3-edit-sequence" aria-hidden="true"><span>PRIVATE EDIT</span><i></i><b>VOL. 01 / 2026</b></div>',
    film:'<div class="u3-sequence u3-film-sequence" aria-hidden="true"><span>ONE LINK.</span><span>ONE PROFILE.</span><span>MORE DEALS.</span><i></i></div><div class="u4-film-gates" aria-hidden="true"><i></i><i></i></div><div class="u4-film-flash" aria-hidden="true"></div><div class="u4-film-hud" aria-hidden="true"><span>SCENE 01 · TAKE 04</span><b>CREATOR / COMMERCE / CULTURE</b><div><i></i><i></i><i></i><i></i></div></div>',
    pop:'<div class="u3-sequence u3-pop-sequence" aria-hidden="true"><span>PROFILE THAT SELLS</span><span>CONTENT THAT HITS</span><span>DEALS THAT PAY</span></div>',
    archive:'<div class="u3-sequence u3-archive-sequence" aria-hidden="true"><span>CREATOR RECORD</span><b>ISSUE 01</b><i></i></div>'
  };
  document.querySelector('.u2-hero-media').insertAdjacentHTML('beforeend', motionScenes[c.key]);
  if(c.key==='edit'){
    document.body.classList.add('u5-intro-playing');
    document.body.insertAdjacentHTML('afterbegin','<div class="u5-edit-intro" aria-hidden="true"><div><span>THE PRIVATE EDIT</span><b>CREAMATE</b><i>CREATOR BUSINESS · VOL. 01</i></div></div>');
    setTimeout(()=>document.body.classList.remove('u5-intro-playing'),1550);
  }
  if(c.key==='pop'){
    document.body.classList.add('u5-intro-playing');
    document.body.insertAdjacentHTML('afterbegin','<div class="u5-pop-intro" aria-hidden="true"><i></i><span>PROFILE THAT SELLS</span><b>MAKE NOISE.</b><strong>GET PAID.</strong></div>');
    setTimeout(()=>document.body.classList.remove('u5-intro-playing'),1450);
  }
  if(c.key==='archive'){
    document.body.classList.add('u4-intro');
    document.body.insertAdjacentHTML('afterbegin','<div class="u4-archive-curtain" aria-hidden="true"><div class="top"><span>CREAMATE</span></div><div class="bottom"><span>CREATOR RECORD · 01</span></div><i></i></div>');
    setTimeout(()=>document.body.classList.remove('u4-intro'),1900);
  }

  const faqData=[
    ['Do I need to sign up to build my creator profile?','A free account takes one click with Google or email. Then paste your TikTok, Instagram or YouTube link. No card is required, and you can remove the profile anytime.'],
    ['What is CreaMate?','CreaMate is an AI co-pilot for short-video creators. It helps you write hooks, make content, understand performance, build a media kit and manage brand deals in one workspace.'],
    ['Who is it for?','Creators around 10K–100K followers who want to post consistently, earn more and avoid burning out. Solo creators and small teams both fit.'],
    ['Which platforms are supported?','TikTok, Instagram, YouTube Shorts, X and Substack, with formats adjusted for each platform.'],
    ['Do I need to install anything?','No. CreaMate is a web app that works on laptop and mobile. Sign in with Google or email and start from your existing creator profile link.'],
    ['Is there a free version?','Yes. Try every tool with monthly credits. Paid plans add higher limits, deal tracking and team access.'],
    ['How is CreaMate different from a general AI chatbot?','General chatbots start from zero. Mate is built for creators, understands platform formats and hook patterns, and remembers your style, audience and performance signals between sessions.']
  ];
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach(node=>node.remove());
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':'https://creamate.ai/#organization',name:'CreaMate',url:'https://creamate.ai/',logo:{'@type':'ImageObject',url:'https://creamate.ai/icon.png'}},
    {'@type':'WebSite','@id':'https://creamate.ai/#website',name:'CreaMate',url:canonical,inLanguage:'en',publisher:{'@id':'https://creamate.ai/#organization'}},
    {'@type':'SoftwareApplication','@id':'https://creamate.ai/#app',name:'CreaMate',url:canonical,description:seoDescription,applicationCategory:'BusinessApplication',operatingSystem:'Web',image:'https://creamate.ai/preview.png',offers:{'@type':'AggregateOffer',priceCurrency:'USD',lowPrice:'0',highPrice:'59.9',offerCount:'4'}},
    {'@type':'HowTo','@id':'https://creamate.ai/#how-it-works',name:'How to build a creator profile with CreaMate',description:'Turn one creator profile link into audience insights, a live media kit and a brand-deal workflow.',totalTime:'PT1M',step:[{'@type':'HowToStep',position:1,name:'Read the room',text:'Paste a creator profile link so CreaMate can read your voice, audience and winning posts.'},{'@type':'HowToStep',position:2,name:'Build the profile',text:'Turn your real work and current performance into live creator proof instead of an old PDF.'},{'@type':'HowToStep',position:3,name:'Land the deal',text:'Use best-fit briefs, creator pitches and connected payments from first message to payout.'}]},
    {'@type':'FAQPage','@id':'https://creamate.ai/#faq',mainEntity:faqData.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
  ]};
  const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.textContent = JSON.stringify(schema); document.head.append(ld);

  const stepContent = [
    ['CREAMATE / SCAN 01','Audience fit','92%','Beauty shoppers · 18–28 · US/UK','“Before / after” hooks outperform by 2.4×',[92,78,64,86]],
    ['CREAMATE / PROFILE 02','Brand-ready score','88','Live media kit · auto-updating proof','Your strongest work is already above the fold',[88,84,72,94]],
    ['CREAMATE / MATCH 03','Deal match','$4.2K','Glow Recipe · 3 TikToks · 30-day usage','Rate is 18% above your last three deals',[76,92,82,68]]
  ];
  const preview = document.querySelector('.u2-preview');
  document.querySelectorAll('[data-step]').forEach((button, index) => button.addEventListener('click', () => {
    document.querySelectorAll('[data-step]').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected','false'); });
    button.classList.add('active'); button.setAttribute('aria-selected','true');
    const d = stepContent[index]; preview.classList.add('switching');
    setTimeout(() => { preview.querySelector('.u2-preview-top span').textContent=d[0]; preview.querySelector('.u2-preview-copy p').textContent=d[1]; preview.querySelector('.u2-preview-copy strong').textContent=d[2]; preview.querySelector('.u2-preview-copy span').textContent=d[3]; preview.querySelector('.u2-preview-foot b').textContent=d[4]; preview.querySelectorAll('.u2-bars i').forEach((x,i)=>x.style.setProperty('--v',`${d[5][i]}%`)); preview.classList.remove('switching'); }, 180);
  }));
  document.querySelectorAll('.u2-entry input').forEach(input => input.addEventListener('input', () => { const status=input.closest('.u2-entry').querySelector('.u2-entry-status'); if(!status)return; const ready=/tiktok\.com|youtube\.com|youtu\.be/i.test(input.value); status.classList.toggle('ready',ready); status.querySelector('span').textContent=ready?'Link found. Ready to build.':'Paste a TikTok or YouTube link.'; }));
  const oneTap = document.querySelector('.u2-onetap'); const openSignIn = () => oneTap.classList.add('show');
  setTimeout(openSignIn, 6000); document.querySelector('.u2-signin').addEventListener('click',openSignIn); oneTap.querySelector('div button').addEventListener('click',()=>oneTap.classList.remove('show')); oneTap.querySelector('.u2-google').addEventListener('click',()=>location.href='https://creamate.ai/en/workspace');
  const modal=document.querySelector('.u2-modal'); document.querySelector('.u2-feedback').addEventListener('click',()=>modal.classList.add('show')); document.querySelector('.u2-modal-close').addEventListener('click',()=>modal.classList.remove('show')); modal.addEventListener('click',e=>e.target===modal&&modal.classList.remove('show'));
  const io=new IntersectionObserver(entries=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:.12}); document.querySelectorAll('[data-reveal]').forEach(el=>io.observe(el));
  addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--u2-read',`${max?scrollY/max*100:0}%`);document.querySelector('.u2-nav').classList.toggle('scrolled',scrollY>24)},{passive:true});
  if(c.key==='film'){
    const hero=document.querySelector('.u2-hero');
    const move=event=>{const x=event.clientX/innerWidth-.5;const y=event.clientY/innerHeight-.5;hero.style.setProperty('--film-copy-x',`${x*4}px`);hero.style.setProperty('--film-copy-y',`${y*3}px`);hero.style.setProperty('--film-media-x',`${x*-7}px`);hero.style.setProperty('--film-media-y',`${y*-5}px`)};
    const drift=()=>{hero.style.setProperty('--film-scroll',`${Math.min(scrollY/innerHeight,1)*-28}px`);const frames=Math.round(scrollY/18);const seconds=Math.floor(frames/24);const minutes=Math.floor(seconds/60);const hours=Math.floor(minutes/60);document.querySelector('.v6-film-time b').textContent=[hours,minutes%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')};
    addEventListener('pointermove',move,{passive:true}); addEventListener('scroll',drift,{passive:true});
  }
  // Inject Floating Demo Switcher
  const demoBarStyles = document.createElement('style');
  demoBarStyles.textContent = `
    .u2-demo-bar { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 99999; background: rgba(12, 15, 22, 0.92); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 99px; padding: 6px 8px; display: flex; align-items: center; gap: 4px; box-shadow: 0 12px 36px rgba(0, 0, 0, 0.6); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; max-width: 95vw; overflow-x: auto; scrollbar-width: none; }
    .u2-demo-bar::-webkit-scrollbar { display: none; }
    .u2-demo-bar a { color: #9aa2b5; text-decoration: none; padding: 6px 12px; border-radius: 99px; font-weight: 600; transition: all 0.2s; white-space: nowrap; }
    .u2-demo-bar a:hover { color: #fff; background: rgba(255, 255, 255, 0.12); }
    .u2-demo-bar a.active { color: #fff; background: rgba(255, 255, 255, 0.22); }
    .u2-demo-bar .hub-btn { background: #6366f1; color: #fff !important; }
    .u2-demo-bar .hub-btn:hover { background: #4f46e5; }
    @media (max-width: 768px) { .u2-demo-bar { bottom: 10px; font-size: 11px; padding: 4px 6px; } .u2-demo-bar a { padding: 4px 8px; } }
  `;
  document.head.append(demoBarStyles);

  const demoBar = document.createElement('nav');
  demoBar.className = 'u2-demo-bar';
  demoBar.setAttribute('aria-label', 'Design Switcher');
  demoBar.innerHTML = `
    <a href="index.html" class="hub-btn">🏛️ Hub</a>
    <a href="private-edit-v2.html" class="${c.key === 'edit' ? 'active' : ''}">01. Private Edit</a>
    <a href="film-agency.html" class="${c.key === 'film' ? 'active' : ''}">02. KOL Cinema</a>
    <a href="paper-pop.html" class="${c.key === 'pop' ? 'active' : ''}">03. Creator Pop</a>
    <a href="living-archive.html" class="${c.key === 'archive' ? 'active' : ''}">04. Living Archive</a>
  `;
  document.body.append(demoBar);

  const fontStyles=document.createElement('link'); fontStyles.rel='stylesheet'; fontStyles.href='https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@400;700&display=optional'; document.head.append(fontStyles);
  document.documentElement.classList.remove('u2-boot'); document.documentElement.classList.add('u2-ready');
})();
