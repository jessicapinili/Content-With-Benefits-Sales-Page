const ACCESS_CODES=['CWBGROUP4','WMHQINSIDER'];
const PAGE=window.CWB_PAGE||'dashboard';
const GO=p=>location.href=p;
const DAYURL=i=>'/cwbday'+(i+1)+'/';
// Logs everyone out each time a new day goes live (midnight Brisbane, 14 to 18 Dec)
const DROP_DATES=['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18'];
const dropNow=()=>DROP_DATES.filter(d=>Date.now()>=new Date(d+'T00:00:00+10:00')).length;
function myCode(){try{return (localStorage.getItem('cwb_access')||'').split('|')[0]}catch(e){return ''}}
function okStored(){try{const [c,d]=(localStorage.getItem('cwb_access')||'').split('|');return ACCESS_CODES.includes(c)&&d===String(dropNow())}catch(e){return false}}
function logout(){try{localStorage.removeItem('cwb_access')}catch(e){}document.querySelectorAll('audio').forEach(a=>a.pause());if(PAGE!=='access'){location.replace('/accesspage/?next='+encodeURIComponent(location.pathname));return;}document.getElementById('code').value='';document.getElementById('gerr').textContent='';document.getElementById('gate').style.display='grid';document.body.classList.add('locked');clearInterval(nt);nt=setInterval(popNote,1300);window.scrollTo(0,0);}
function openGate(){document.getElementById('gate').style.display='none';document.body.classList.remove('locked');}
function unlock(){const v=document.getElementById('code').value.trim().toUpperCase();
 if(ACCESS_CODES.includes(v)){try{localStorage.setItem('cwb_access',v+'|'+dropNow())}catch(e){}const nx=new URLSearchParams(location.search).get('next');GO(nx&&/^\/cwb(dashboard|day[1-5])\/?$/.test(nx)?nx:'/cwbdashboard/');}
 else{document.getElementById('gerr').textContent="That code doesn't match. Check Google Chat for yours.";}
 return false;}
const NOTES=[["GOOGLE CHAT","Day 01 is live 🎧"],["INSTAGRAM","New DM: \"Where do I pay?!\""],["NEW ENQUIRY","\"Is this still available?\" 👀"],["KA-CHING","New sale 💸"],["GOOGLE CHAT","Jess replied in your thread 💬"],["INSTAGRAM","Someone shared your post 📲"],["NEW ENQUIRY","\"Can I book a call?\""],["KA-CHING","Payment received 🤳🏽"]];
let ni=0,nt=null;
function popNote(){const box=document.getElementById('notes');if(!box||document.getElementById('gate').style.display==='none'){clearInterval(nt);return;}
 const [h,t]=NOTES[ni++%NOTES.length],n=document.createElement('div');n.className='note';n.innerHTML='<b>'+h+'</b>'+t;
 const SL=[[5,4],[17,40],[70,6],[82,38],[29,10],[58,34]][ni%6];n.style.top=SL[0]+'%';n.style.left=SL[1]+'%';
 box.appendChild(n);setTimeout(()=>n.remove(),4600);}
nt=setInterval(popNote,1300);popNote();
if(PAGE==='access'){ if(okStored()) location.replace('/cwbdashboard/'); else document.body.classList.add('locked'); }
else if(!okStored()){ location.replace('/accesspage/?next='+encodeURIComponent(location.pathname)); }
else { openGate(); }
setInterval(()=>{if(document.getElementById('gate').style.display==='none'&&!okStored())logout();},60000);

/* ====== EDIT HERE: days + audios ======
   Add audio files as { title, src, points:[...] }. Leave src empty until ready. */
const PH = () => Array.from({length:5},(_,i)=>({title:`Audio title coming soon`,src:"",points:["Key point 1","Key point 2","Key point 3"]}));
const DAYS = [
 {n:"01",tag:"GET FOUND",title:"Attract people who actually BUY, not just follow.",desc:"Learn how to attract people who actually want to BUY, not just follow.",date:"2026-12-11",
  bonus:[{"title": "How your content shapes what people know you for, and whether that attracts followers or actual buyers.", "desc": "", "src": "/cwb-audio/day1-bonus1.mp3"}, {"title": "Reusing successful carousel hooks in videos and adapting proven content ideas across formats.", "desc": "", "src": "/cwb-audio/day1-bonus2.mp3"}],
  frameworks:[{"name": "THE \"THAT'S LITERALLY ME\" FRAMEWORK", "purpose": "Make the right person recognise themselves within the first few seconds.", "steps": [["IDENTIFY", "Describe a very specific situation your buyer is experiencing."], ["AGITATE", "Explain what makes that situation frustrating."], ["REVEAL", "Show them something they might not have considered."], ["TEACH", "Give them one useful insight or action."], ["BRIDGE", "Connect the lesson to the problem your offer solves."]], "template": "\"You're [specific situation], even though you've already [what they've tried].\n\nAnd the frustrating part? [What keeps happening].\n\nHere's what you might be missing: [specific insight].\n\nInstead of [common action], try [better action].\n\nBecause [why this matters].\""}, {"name": "THE FAILED ATTEMPT FRAMEWORK", "purpose": "Attract people who've already tried to solve a problem but haven't got the result they wanted.", "steps": [["CALL OUT", "Name what they've already tried."], ["FRUSTRATION", "Identify what's still not working."], ["DIAGNOSIS", "Explain one possible reason."], ["SHIFT", "Introduce a better approach."], ["ACTION", "Give them something practical to try."]], "template": "\"You've tried [solution 1], [solution 2] and [solution 3].\n\nBut you're STILL [unwanted result].\n\nHere's one reason this might be happening.\n\n[Explanation].\n\nBefore you try another [solution], check [specific factor].\""}],
  audios:[
   {title:"Your content can be popular and STILL be bad for business",sub:"The difference between attention and qualified attention.",src:"/cwb-audio/day1-audio1.mp3",points:["More views don't automatically mean more potential buyers.","Someone enjoying your content doesn't mean they want what you sell.","The RIGHT 1,000 people can be more valuable than 50,000 people who have no interest in buying.","Before posting, ask yourself: \"Who will this attract, and why would they care about my offer?\"","You want content that attracts attention from people who have a reason to buy, not just people who like watching."]},
   {title:"The difference between an audience and a buying audience",sub:"How to attract people with an actual reason to purchase.",src:"/cwb-audio/day1-audio2.mp3",points:["Your target audience is not automatically your buying audience.","A potential buyer needs to have a problem or desire that your offer helps with.","Just because someone has a problem doesn't mean fixing it is a priority right now.","Your offer also needs to suit their needs, budget and preferred way of buying.","Think about your buyer's problem, priority and purchasing fit when creating content.","The more you understand what makes someone ready to buy, the easier it is to create content that attracts them."]},
   {title:"Your hook is attracting the wrong people",sub:"Why a viral opening line isn't necessarily a good business hook.",src:"/cwb-audio/day1-audio3.mp3",points:["Your hook doesn't just decide WHO stops scrolling. It influences what TYPE of person stops.","A viral hook isn't necessarily a good hook for attracting buyers.","The best hooks help your ideal buyer recognise themselves immediately.","Get specific about their current situation, what they've already tried or the result they want.","Your hook should connect to the rest of your content AND what you sell.","Before posting, ask: \"Would this attract someone interested in my industry or someone who might actually buy from me?\""]},
   {title:"Stop using language your buyer would NEVER use",sub:"How industry jargon makes relevant content harder to recognise.",src:"/cwb-audio/day1-audio4.mp3",points:["Your buyers don't always understand the industry terms you use every day.","Speak about problems the way your BUYER describes them, not the way another expert would.","Use real words and phrases from customer DMs, reviews, enquiries and conversations.","Instead of naming a complicated concept, describe what it actually looks like in someone's everyday life.","You don't need to sound smarter. You need to be easier to understand.","The faster someone understands why your content matters to them, the easier it is for them to recognise its value."]},
   {title:"Three types of content that attract potential buyers",sub:"Stop creating random posts and start choosing the right angle.",src:"/cwb-audio/day1-audio5.mp3",points:["Not every potential buyer is thinking about the same thing when they discover you.","<strong>Problem content:</strong> Help someone recognise a problem they're experiencing.","<strong>Desired outcome content:</strong> Show someone a result or experience they want.","<strong>Failed solution content:</strong> Speak to people who've already tried something but haven't got the result they wanted.","You can use all three angles to promote the SAME offer.","The content angle is WHAT you're talking about. The format is HOW you deliver it.","You don't always need new content ideas. Sometimes you need a new angle on the same offer."]},
   {title:"How to know if you're attracting the right people",sub:"The metrics and signals that matter beyond views and follower growth.",src:"/cwb-audio/day1-audio6.mp3",points:["Views and likes tell you how people engaged, not whether they're likely to buy.","Look beyond views at profile visits, website clicks, relevant enquiries and purchases.","Different actions tell you different things about someone's level of interest.","Pay attention to WHO is engaging, not just how many people.","Compare which content attracts actual potential customers, not just the most attention.","Don't judge your entire strategy from one post. Look for patterns across multiple posts.","Track what people do AFTER seeing your content, not just how many people saw it."]}
  ]},
 {n:"02",tag:"GET WANTED",title:"Make your offer a NO-BRAINER.",desc:"Learn how to make your offer feel like a NO-BRAINER.",date:"2026-12-15",
  bonus:[{"title": "The Two Layers Deep Method: how to move beyond explaining what your offer does and show buyers why its value actually matters to them.", "desc": "", "src": "/cwb-audio/day2-bonus1.mp3"}, {"title": "Why is it sometimes so hard to explain the value of something you've spent months, or even YEARS, creating?", "desc": "", "src": "/cwb-audio/day2-bonus2.mp3"}],
  frameworks:[{"num": "03", "name": "THE FEATURE-TO-DESIRE FRAMEWORK", "purpose": "Turn boring features and inclusions into something buyers actually WANT.", "steps": [["FEATURE", "Introduce something your offer includes."], ["BENEFIT", "Explain what it helps your buyer do."], ["REAL-LIFE RESULT", "Show what that looks like in practice."], ["DESIRE", "Connect it to something the buyer values."], ["OFFER", "Explain where they can get it."]], "template": "\"One of the things you get with [offer] is [feature].\n\nBut here's why that actually matters.\n\nInstead of [current frustrating situation], you can [practical benefit].\n\nWhich means [specific desirable outcome].\n\nThat's exactly why [feature] is part of [offer].\""}, {"num": "04", "name": "THE BEFORE-AND-AFTER CONTRAST", "purpose": "Help buyers picture what changes when they use your product or service.", "steps": [["BEFORE", "Describe their current experience."], ["COST", "Explain what makes it inconvenient or frustrating."], ["AFTER", "Show the desired situation."], ["HOW", "Explain how your offer helps create that change."], ["INVITATION", "Introduce your offer."]], "template": "\"Right now, [current situation].\n\nWhich means [practical frustration or cost].\n\nImagine instead [specific desired experience].\n\nThat's what [product/service] is designed to help you achieve through [how it works].\n\n[Offer invitation].\""}],
  audios:[{"title": "People understand your offer, but do they WANT it?", "sub": "Why understanding your offer is not the same as wanting it.", "src": "/cwb-audio/day2-audio1.mp3", "points": ["Features tell people WHAT they're getting, but not necessarily why they should care.", "Benefits explain what those features actually help your buyer DO.", "Outcomes show the result or change your buyer wants to experience.", "Just because someone understands your offer doesn't mean they see enough value in buying it.", "Make your offer's value easy to picture in your buyer's everyday life."]}, {"title": "Sell the AFTER, not a list of inclusions.", "sub": "Make the result more appealing than the list of features.", "src": "/cwb-audio/day2-audio2.mp3", "points": ["People need to understand what life could look like AFTER using your product or service.", "Don't just describe what your offer includes. Show what those inclusions make possible.", "Use real-life situations instead of vague promises like \"more freedom\" or \"more confidence.\"", "Make the desired result specific enough that someone can actually picture it.", "Keep outcomes believable and connected to what your offer genuinely delivers."]}, {"title": "Your offer is not for everyone, and that makes it stronger.", "sub": "Why a specific buyer makes your message more compelling.", "src": "/cwb-audio/day2-audio3.mp3", "points": ["Different buyers can want the SAME offer for completely different reasons.", "Your content becomes more relevant when you speak to a specific person's needs and goals.", "Being clear about who your offer is FOR helps potential buyers recognise whether it's right for them.", "Explaining who your offer is NOT for can help build trust.", "You don't need to convince everyone your offer is valuable. You need the right people to understand its value."]}, {"title": "Make value visible before you explain it.", "sub": "Help people picture the real-life value of your offer.", "src": "/cwb-audio/day2-audio4.mp3", "points": ["Don't just TELL people your offer is valuable. SHOW them what it does.", "Product demonstrations, examples, walkthroughs and real customer experiences help make benefits easier to understand.", "Use specific examples instead of broad claims like \"amazing quality\" or \"life-changing results.\"", "Show your product or service being used in situations your buyer can recognise.", "Real proof with context is more useful than promising everyone the same result."]}, {"title": "Build desire without becoming pushy.", "sub": "Build buying desire without pressure or exaggerated promises.", "src": "/cwb-audio/day2-audio5.mp3", "points": ["Creating desire means helping someone understand why your offer matters to THEM.", "You don't need to make people feel bad about themselves to make them want what you sell.", "Focus on genuine problems, meaningful goals and believable results.", "Avoid fake urgency, exaggerated claims and promises you can't support.", "Help people see why your particular offer could be a good fit without pressuring them to buy."]}]},
 {n:"03",tag:"GET CONSIDERED",title:"Turn followers into potential buyers.",desc:"Learn how to overcome buyer doubts through your content BEFORE they even enquire.",date:"2026-12-16",
  bonus:[{"title": "How do you sell to someone who's been disappointed by something similar before?", "desc": "", "src": "/cwb-audio/day3-bonus1.mp3"}, {"title": "How do you handle objections like: \"I’m planning to do it myself\"", "desc": "", "src": "/cwb-audio/day3-bonus2.mp3"}, {"type": "pdf", "title": "The Objection Handling Content Map", "desc": "Fillable PDF", "href": "/cwb-downloads/cwb-objection-handling-content-map.pdf", "filename": "CwB Objection handling Content Map.pdf"}],
  frameworks:[{"num": "05", "name": "THE \"BUT WHAT IF?\" FRAMEWORK", "purpose": "Answer the concern that's keeping someone from buying.", "steps": [["OBJECTION", "Name a common buyer concern."], ["VALIDATE", "Acknowledge why they're asking."], ["CLARIFY", "Explain what they need to understand."], ["PROOF", "Show evidence or a practical example."], ["DECISION", "Help them decide whether it's right for them."]], "template": "\"Thinking about [offer], but worried about [concern]?\n\nFair question, especially if [reason for hesitation].\n\nHere's what you need to know.\n\n[Specific explanation].\n\nFor example, [real proof or demonstration].\n\nSo if you're [relevant buyer situation], here's what I'd consider before deciding.\""}, {"num": "06", "name": "THE SHOW-DON'T-TELL PROOF FRAMEWORK", "purpose": "Replace vague claims with evidence a buyer can actually evaluate.", "steps": [["CLAIM", "Identify something you regularly promise."], ["PROOF", "Show evidence supporting that claim."], ["CONTEXT", "Explain who or what the example relates to."], ["MECHANISM", "Explain how the result happened."], ["RELEVANCE", "Show who this may be useful for."]], "template": "\"We often talk about [benefit or claim].\n\nBut here's what that actually looks like.\n\n[Real example, demonstration, case study or customer experience].\n\nHere's what made the difference: [specific explanation].\n\nIf you're dealing with [relevant situation], this shows you [useful takeaway].\""}],
  audios:[{"title": "Wanting it is not the same as being ready to buy.", "sub": "Why wanting your offer does not always lead to a purchase.", "src": "/cwb-audio/day3-audio1.mp3", "points": ["Someone can genuinely WANT your offer and still not feel ready to spend money.", "Buyers may hesitate because they're unsure about the price, results, timing or whether it's right for them.", "Interest doesn't automatically mean someone has enough information to make a decision.", "Your content should address the questions stopping someone from moving forward.", "More excitement isn't always the answer. Sometimes people just need more CLARITY."]}, {"title": "The three doubts most buyers need answered.", "sub": "The questions buyers ask before risking time or money.", "src": "/cwb-audio/day3-audio2.mp3", "points": ["<strong>\"Will this work for someone like me?\"</strong> Help buyers understand whether your offer suits their situation.", "<strong>\"Can I trust this?\"</strong> Give people evidence that supports what you're claiming.", "<strong>\"Is this worth it?\"</strong> Show what they're getting in exchange for their money, time and effort.", "Buyers aren't just considering the benefits. They're also thinking about what they could lose if they make the wrong decision.", "Look at your existing content and identify which of these three questions you're NOT answering clearly."]}, {"title": "Proof that actually helps someone decide.", "sub": "Make proof relevant, specific and believable.", "src": "/cwb-audio/day3-audio3.mp3", "points": ["Testimonials are more useful when they answer a question your potential buyer already has.", "Instead of vague praise like \"I loved it!\", show specific experiences, changes or results.", "Product demonstrations, before-and-afters, walkthroughs and case studies can all provide useful evidence.", "Give context so people understand what happened, rather than assuming everyone will experience the same result.", "Always use genuine evidence and get permission before sharing a customer's experience."]}, {"title": "Objection content without arguing with your audience.", "sub": "Turn common buyer concerns into helpful content.", "src": "/cwb-audio/day3-audio4.mp3", "points": ["An objection doesn't always mean someone isn't interested. Sometimes they're missing information.", "Common buying concerns can become some of your most useful content topics.", "Don't assume your buyer is wrong for questioning the price, process or suitability of your offer.", "Explain the facts, show examples and give them the information they need.", "Your goal isn't to argue someone into buying. It's to help them make an informed decision.", "Sometimes the right outcome is a confident NO, and that's okay."]}, {"title": "The content your buyer needs BEFORE they DM.", "sub": "Answer questions before potential customers need to ask.", "src": "/cwb-audio/day3-audio5.mp3", "points": ["Your content can answer common buying questions BEFORE someone enquires.", "Make important information easy to find, such as pricing, delivery, suitability, inclusions and how to get started.", "Show what actually happens after someone purchases or books with you.", "Don't make potential buyers send five messages just to understand what they're getting.", "The more useful information you provide upfront, the easier it becomes for people to decide whether to take the next step."]}]},
 {n:"04",tag:"GET PAID",title:"Give people a reason to BUY NOW.",desc:"Learn how to turn interested followers into clicks, enquiries and SALES.",date:"2026-12-17",
  bonus:[{"title": "The difference between creating urgency and creating decision confidence.", "desc": "", "src": "/cwb-audio/day4-bonus1.mp3"}, {"type": "pdf", "title": "The Real Reason to Act Map", "desc": "Fillable PDF", "href": "/cwb-downloads/cwb-real-reason-to-act-map.pdf", "filename": "The Real Reason to Act Map CwB.pdf"}],
  frameworks:[{"num": "07", "name": "THE PROBLEM-TO-PAYMENT FRAMEWORK", "purpose": "Create a clear sales post that connects a buyer's problem directly to your offer.", "steps": [["PROBLEM", "Identify the specific issue."], ["COST", "Explain the practical effect of leaving it unresolved."], ["SOLUTION", "Introduce your product or service."], ["VALUE", "Explain how it helps."], ["CTA", "Give ONE clear buying action."]], "template": "\"If you're [specific buyer situation] and struggling with [problem], here's something to consider.\n\nContinuing to [current behaviour] can mean [realistic cost or consequence].\n\nThat's why I created [offer].\n\nIt helps you [specific benefit] through [how it works].\n\nIf you're ready to [desired action], [exact next step].\""}, {"num": "08", "name": "THE REASON-TO-ACT FRAMEWORK", "purpose": "Give buyers a genuine reason to take the next step now rather than indefinitely delaying.", "steps": [["OPPORTUNITY", "Explain what's available."], ["RELEVANCE", "Connect it to a current buyer need."], ["REASON NOW", "Share a genuine deadline, upcoming event or timely benefit."], ["DETAILS", "Explain what's included or how it works."], ["CTA", "Tell them exactly what to do."]], "template": "\"If you've been wanting to [desired outcome], [offer] is available.\n\nIt's designed for [specific buyer].\n\n[Genuine reason this opportunity is relevant now].\n\nHere's what you'll get: [key details].\n\nTo [purchase/book/enquire], [exact next step].\""}],
  audios:[{"title": "People cannot buy through a next step you never give them.", "sub": "How to guide interested people towards a clear next step.", "src": "/cwb-audio/day4-audio1.mp3", "points": ["People can be interested in your offer without knowing exactly HOW to buy it.", "Your content needs to tell potential buyers what action to take next.", "The right call to action depends on your offer. It might be purchasing, booking, enquiring or applying.", "Don't make people complete unnecessary steps before they're able to buy.", "Always test your links, booking forms and checkout process to make sure they work."]}, {"title": "Your sales post needs to answer three questions.", "sub": "The three questions every effective sales post should answer.", "src": "/cwb-audio/day4-audio2.mp3", "points": ["<strong>What problem am I solving?</strong> Make the buyer's problem or desired result clear.", "<strong>Why is this offer relevant?</strong> Explain how your product or service helps.", "<strong>What do I do next?</strong> Give ONE clear action to take.", "Don't assume someone already understands what you sell just because they follow you.", "A clear sales invitation makes buying easier. It doesn't automatically make your content pushy."]}, {"title": "A real reason to act now beats fake urgency.", "sub": "Create a genuine reason to act instead of fake urgency.", "src": "/cwb-audio/day4-audio3.mp3", "points": ["People often need to understand why taking action NOW matters.", "Genuine deadlines, upcoming start dates, limited availability and seasonal needs can provide real reasons to act.", "Don't invent limited spots, fake countdowns or deadlines that don't exist.", "You can also explain the practical cost of continuing to leave a problem unsolved.", "Not every offer needs urgency. Sometimes a clear, relevant invitation is enough.", "Help people understand the value of acting without pressuring them into a decision."]}, {"title": "Remove the friction between interested and paid.", "sub": "Make the journey from interest to payment easier.", "src": "/cwb-audio/day4-audio4.mp3", "points": ["Your content can generate buying interest and accidentally interrupt it through confusing messaging.", "<strong>Cognitive load:</strong> Too much information makes your content harder to understand and act on.", "Give each post ONE main job instead of trying to teach and sell everything at once.", "Build a clear connection between your hook → teaching → offer → CTA.", "Don't introduce an offer that feels unrelated to what you've just taught.", "Match your call to action to where the buyer is in their decision-making process.", "Sometimes making your content more effective means REMOVING information, not adding more."]}, {"title": "Follow-up is part of service, not chasing.", "sub": "How thoughtful follow-ups can help people make a decision.", "src": "/cwb-audio/day4-audio5.mp3", "points": ["Follow-up content is designed for people who've already shown interest in your offer but haven't purchased.", "<strong>Intention-behaviour gap:</strong> Someone can intend to buy without immediately taking action.", "<strong>Unanswered question content:</strong> Address what potential buyers still need to know.", "<strong>Reminder content:</strong> Reconnect buyers with the reason they were interested.", "<strong>Decision-support content:</strong> Help people compare options and choose what suits them.", "<strong>Open-loop content:</strong> Build on previous posts instead of constantly starting new topics.", "Your follow-up content should add something useful, not simply repeat \"buy now\" five times."]}]},
 {n:"05",tag:"GET REPEATABLE",title:"Stop guessing what to post every Monday.",desc:"Learn how to create a content plan that consistently attracts, warms up and sells to buyers.",date:"2026-12-18",
  bonus:[{"title": "Why your 2027 content strategy needs to become a system, not another habit. (Part 1)", "desc": "", "src": "/cwb-audio/day5-bonus1.mp3"}, {"title": "Why your 2027 content strategy needs to become a system, not another habit. (Part 2)", "desc": "", "src": "/cwb-audio/day5-bonus2.mp3"}, {"type": "link", "tag": "$7 BONUS", "title": "Unmuted Dashboard", "desc": "Batch a week of short form content in under 2 hours.", "href": "https://www.jessicapinili.com/unmuted-sales-page?utm_source=cwb_dashboard&utm_medium=referral&utm_campaign=content_with_benefits&utm_content=day5_extras", "cta": "Get Unmuted for $7 →", "proof": "/cwb-assets/unmuted-proof.png"}],
  frameworks:[{"num": "09", "name": "THE ONE-IDEA, FIVE-ANGLES FRAMEWORK", "purpose": "Turn ONE offer into five purposeful pieces of content.", "intro": "Instead of trying to invent five completely different topics, choose one offer and communicate it through five different angles.", "stepsTitle": "THE FIVE ANGLES", "steps": [["PROBLEM", "What problem does your buyer experience?"], ["DESIRE", "What result does your buyer want?"], ["EDUCATION", "What do they need to understand?"], ["PROOF", "What evidence helps them evaluate your offer?"], ["SALES", "How can they actually buy?"]], "tplLabel": "COPY-AND-PASTE PLANNING TEMPLATE", "template": "Offer: [Your offer]\n\nPost 1, Problem: [Problem your offer solves]\n\nPost 2, Desire: [Outcome your buyer wants]\n\nPost 3, Education: [Something they need to know]\n\nPost 4, Proof: [Evidence or demonstration]\n\nPost 5, Sales: [Offer + clear next step]"}, {"num": "10", "name": "THE WINNER-TO-SEQUEL FRAMEWORK", "purpose": "Turn content that already works into more content without starting from scratch.", "steps": [["FIND", "Choose content that performed well against its actual goal."], ["ANALYSE", "Identify what made it relevant."], ["EXPAND", "Find the next question someone would have."], ["RECREATE", "Make a new post that builds on the original."], ["MEASURE", "Compare the results."]], "template": "\"A lot of you were interested in [original topic].\n\nBut there's something else you need to understand.\n\n[Related question or deeper problem].\n\nHere's what I'd recommend looking at next.\n\n[New insight or practical explanation].\n\n[Relevant next step].\""}],
  audios:[{"title": "Stop planning by inspiration. Give content a job.", "sub": "Give every piece of content a clear job.", "src": "/cwb-audio/day5-audio1.mp3", "points": ["Stop choosing what to post based only on whatever idea pops into your head.", "Every piece of content should have a PURPOSE.", "Some content helps new people discover you. Some builds desire, answers buying questions or invites people to purchase.", "One post doesn't need to do ALL of those things.", "Plan content around the offer you're selling instead of creating random posts and hoping they lead to sales.", "Before creating anything, ask: \"What do I want this content to help someone understand or DO?\""]}, {"title": "One offer can create ten useful posts.", "sub": "Turn one offer into multiple useful content ideas.", "src": "/cwb-audio/day5-audio2.mp3", "points": ["You don't need a new offer or completely new topic every time you create content.", "ONE offer can be communicated through multiple problems, desires, objections, questions and examples.", "Use the questions your buyers already ask to generate content ideas.", "Repeating your core message doesn't mean posting the exact same thing over and over.", "You can communicate the same offer from different angles to help different buyers understand its value.", "Stop reinventing your content strategy every week. Get better at communicating what you ALREADY sell."]}, {"title": "Build a rhythm that survives a busy week.", "sub": "A practical content routine for weeks when life gets busy.", "src": "/cwb-audio/day5-audio3.mp3", "points": ["The best content schedule is one you can actually maintain alongside running your business.", "Consistency doesn't automatically mean posting every single day.", "Batch similar tasks, such as brainstorming, writing, filming or editing, to reduce the time spent switching between them.", "Repurpose useful ideas across different platforms when the format makes sense.", "Make sure your schedule includes time for SALES activities, not just creating and publishing content.", "Build a system that works during an ordinary busy week, not just when you're feeling motivated."]}, {"title": "Turn your best posts into sequels.", "sub": "How to build on posts that already connect with buyers.", "src": "/cwb-audio/day5-audio4.mp3", "points": ["Stop treating every new post like you need to invent something nobody's ever seen before.", "Look for patterns in the content that's already attracting the right people.", "Pay attention to which problems, hooks, topics and formats your audience responds to.", "Turn successful posts into sequels by going deeper into the topic or answering the next question.", "You can reuse a valuable insight without copying the exact same post.", "One viral post doesn't prove a strategy works. Look for results that repeat.", "Let your audience's behaviour help you decide what to create next."]}, {"title": "Your 20-minute weekly CEO content review.", "sub": "Use your numbers to decide what to create next.", "src": "/cwb-audio/day5-audio5.mp3", "points": ["Don't just check your views. Look at what people DO after seeing your content.", "Review your profile visits, website clicks, relevant enquiries and purchases where you can track them.", "Look at how your content is performing across the whole buying journey.", "Identify which content is attracting attention and which is helping people move towards buying.", "Find ONE thing that isn't working as well as it could and focus on improving it.", "Repeat what works instead of constantly chasing new content ideas.", "Make reviewing your content a weekly habit so you're creating from evidence, not guessing."]}]}
];

/* Unlock at midnight Brisbane (UTC+10, no daylight saving). */
const LOCKING_ON = true; // set to true to turn the midnight unlocks back on
const PREVIEW = !LOCKING_ON;
const unlockAt = d => new Date(d+"T00:00:00+10:00");
const isOpen = d => PREVIEW || Date.now() >= unlockAt(d.date);
const nice = d => unlockAt(d.date).toLocaleDateString('en-AU',{weekday:'long',day:'numeric',month:'long',timeZone:'Australia/Brisbane'});

document.getElementById('mq3').textContent=('FROM “LOVE THIS!” TO “WHERE DO I PAY?!” · ').repeat(10);
(document.getElementById('mq2')||{}).textContent=('ATTENTION → DESIRE → DECISION → PURCHASE → REPEAT · ').repeat(10);
document.getElementById('mq').textContent = ("5 DAYS · 5 CONTENT SHIFTS · FROM “LOVE THIS!” TO “WHERE DO I PAY?!” · ").repeat(8);

function countdown(d){
  const ms = unlockAt(d.date) - Date.now();
  const h = Math.floor(ms/36e5), m = Math.floor(ms%36e5/6e4);
  return h >= 24 ? `🔒 Opens ${nice(d).split(' ')[0]}` : `🔒 Opens in ${h}h ${m}m`;
}

function tcar(dir){const c=document.getElementById('tcar');c.scrollBy({left:dir*c.clientWidth,behavior:'smooth'});}
function tdots(){const c=document.getElementById('tcar'),d=document.getElementById('tdots');if(!c||!d)return;const n=c.children.length,i=Math.round(c.scrollLeft/c.clientWidth);d.innerHTML=Array.from({length:n},(_,k)=>`<i class="${k===i?'on':''}"></i>`).join('');}
document.addEventListener('scroll',e=>{if(e.target.id==='tcar')tdots();},true);
function renderResume(){
  const box=document.getElementById('resume'), L=store.get('cwb_last');
  if(!L||!DAYS[L.d]||!isOpen(DAYS[L.d])){box.innerHTML='';return;}
  const d=DAYS[L.d];
  box.innerHTML=`<button class="rmini" onclick="GO('/cwbday${L.d+1}/?a=${L.j+1}')">▶ Pick up where you left off <span>Day ${d.n} · Audio ${String(L.j+1).padStart(2,'0')}</span></button>`;
}
function renderHome(){
  renderResume();setTimeout(tdots,0);
  document.getElementById('days').innerHTML = DAYS.map((d,i)=>{
    const open = isOpen(d);
    return `<button class="day ${open?'':'locked'}" ${open?`onclick="GO('/cwbday${i+1}/')"`:''}>
      <div class="num"><small>DAY</small>${d.n}</div>
      <div><div class="tag">${d.tag}</div><h3>${d.title}</h3><p>${d.desc}</p>${doneCount(i)?`<div class="prog">${doneCount(i)}/${d.audios.length} LISTENED</div>`:''}</div>
      <span class="go">${open?'Listen now →':countdown(d)}</span></button>`;
  }).join('');
}

const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const posKey=(d,j)=>`cwb_pos_${d}_${j}`, doneKey=(d,j)=>`cwb_done_${d}_${j}`;
const doneCount=i=>DAYS[i].audios.filter((_,j)=>store.get(doneKey(i,j))).length;
const PLAY='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l14 8-14 8z"/></svg>';
const PAUSE='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const fmt = s => isFinite(s) ? `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}` : '0:00';

function renderDay(i){
  const d = DAYS[i];
  if(!d || !isOpen(d)){ location.replace('/cwbdashboard/'); return; }
  const dc=doneCount(i);
  document.getElementById('dhead').innerHTML = `<div class="dtop"><div class="dnum"><small>DAY</small><span>${d.n}</span></div><div><div class="dtag">${d.tag}</div><h2>${d.title}</h2></div></div><p>${d.desc}</p><div class="dmeta"><span>${d.audios.length} AUDIOS</span><span>${dc}/${d.audios.length} LISTENED</span></div>`;
  document.getElementById('fw').innerHTML = (d.frameworks&&d.frameworks.length)? d.frameworks.map(fwCard).join('')+TURN : '<div class="fw"><strong>Frameworks coming soon 🧩</strong>Day '+d.n+' frameworks will drop here.</div>';
  renderBonus(i);
  tab('a');
  document.getElementById('players').innerHTML = d.audios.map((a,j)=>`
    <div class="pl" data-j="${j}">
      <div class="top">
        <img class="cover" src="/cwb-assets/cover-thumb.jpg" alt="Content With Benefits">
        <div><div class="lbl">AUDIO ${String(j+1).padStart(2,'0')}</div><div class="ttl">${a.title}</div>${a.sub?`<div class="sub">${a.sub}</div>`:''}</div>
      </div>
      <div class="bar"><button class="play" aria-label="Play">${PLAY}</button><div class="track"><div class="fill"></div></div><span class="time">0:00</span><button class="spd" aria-label="Playback speed">1x</button></div>
      ${a.src?'':'<p class="soon">This audio is on its way. Check back soon.</p>'}
      <details class="kp"><summary>KEY POINTS</summary><ul>${a.points.map(p=>`<li>${p}</li>`).join('')}</ul></details>
      <audio preload="metadata" src="${a.src}"></audio>
    </div>`).join('');
  CUR_DAY = i;
  document.querySelectorAll('.pl').forEach(wirePlayer);
  const nb = document.getElementById('nextBtn'), nx = DAYS[i+1];
  if(nx && isOpen(nx)){ nb.style.display='block'; nb.textContent=`Next: Day ${nx.n} →`; nb.onclick=()=>GO(DAYURL(i+1)); }
  else { nb.style.display='block'; nb.textContent='← Back to all days'; nb.onclick=()=>GO('/cwbdashboard/'); }
}

let COVER = 'https://contentwithbenefits.jessicapinili.com/cwb-assets/cwb-audio-cover.png';
let CUR_DAY = 0;
function setMeta(el){
  if(!('mediaSession' in navigator)) return;
  try{
  const d = DAYS[CUR_DAY], j = +el.dataset.j, a = d.audios[j];
  navigator.mediaSession.metadata = new MediaMetadata({
    title: `Day ${d.n}: ${d.tag.charAt(0)+d.tag.slice(1).toLowerCase().replace(/ (\w)/g,(m,c)=>' '+c.toUpperCase())} · Audio ${String(j+1).padStart(2,'0')}`,
    artist: 'Hosted By Jess Pinili',
    album: a.title.replace(/<[^>]+>/g,''),
    artwork: [{src: COVER, sizes:'512x512', type:'image/png'}]
  });
  const au = el.querySelector('audio');
  const all = [...document.querySelectorAll('.pl')];
  const h = navigator.mediaSession.setActionHandler.bind(navigator.mediaSession);
  try{
    h('play',()=>el.querySelector('.play').click());
    h('pause',()=>el.querySelector('.play').click());
    h('seekbackward',()=>au.currentTime=Math.max(0,au.currentTime-15));
    h('seekforward',()=>au.currentTime=Math.min(au.duration||0,au.currentTime+15));
    h('seekto',e=>au.currentTime=e.seekTime);
    h('previoustrack', j>0 ? ()=>all[j-1].querySelector('.play').click() : null);
    h('nexttrack', j<all.length-1 ? ()=>all[j+1].querySelector('.play').click() : null);
  }catch(e){}
  }catch(e){}
}
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const TURN=`<div class="turn"><h3>How to turn any framework into a carousel or video</h3>
 <div class="tgrid">
  <div class="tbox"><div class="fwh">📑 CAROUSEL</div><ul><li><b>Slide 1:</b> Hook</li><li><b>Slide 2:</b> Problem or context</li><li><b>Slides 3–5:</b> Teaching or evidence</li><li><b>Slide 6:</b> Takeaway</li><li><b>Slide 7:</b> Relevant CTA</li></ul></div>
  <div class="tbox"><div class="fwh">🎥 VIDEO</div><ul><li><b>0–3 sec:</b> Hook</li><li><b>3–10 sec:</b> Context</li><li><b>10–35 sec:</b> Teaching or demonstration</li><li><b>35–45 sec:</b> Takeaway</li><li><b>Final seconds:</b> Relevant CTA</li></ul></div>
 </div>
 <p class="tnote">Remember: <strong>a framework is a structure for communicating an idea, not a script you need to follow word for word.</strong></p></div>`;
function fwCard(f,k){return `<div class="fwc">
  <div class="fwn">FRAMEWORK ${f.num||String(k+1).padStart(2,'0')}</div><h3>${esc(f.name)}</h3>
  <p class="fwp"><strong>Purpose:</strong> ${esc(f.purpose)}</p>${f.intro?`<p class="fwp">${esc(f.intro)}</p>`:''}
  <div class="fwbox"><div class="fwh">${f.stepsTitle||'THE STRUCTURE'}</div><ol>${f.steps.map(([a,b])=>`<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join('')}</ol></div>
  <div class="fwbox tpl"><div class="fwh">${f.tplLabel||'COPY-AND-PASTE TEMPLATE'}<button class="cp" onclick="cp(this)">⧉ Copy</button></div><pre>${esc(f.template)}</pre></div>
</div>`;}
function cp(b){const t=b.closest('.tpl').querySelector('pre').innerText,done=()=>{b.textContent='✓ Copied';setTimeout(()=>b.textContent='⧉ Copy',1600);};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done).catch(()=>fb(t,done));}else fb(t,done);}
function fb(t,done){const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done();}catch(e){}a.remove();}
function tab(t){document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));document.getElementById('players').style.display=t==='a'?'grid':'none';document.getElementById('fw').style.display=t==='f'?'block':'none';const bx=document.getElementById('bonus');if(bx)bx.style.display=t==='b'?'block':'none';if(t!=='a')document.querySelectorAll('#players audio').forEach(a=>a.pause());if(t!=='b')document.querySelectorAll('#bonus audio').forEach(a=>a.pause());}
function wirePlayer(el){
  const au = el.querySelector('audio'), btn = el.querySelector('.play'), fill = el.querySelector('.fill'), t = el.querySelector('.time');
  const di=CUR_DAY, j=+el.dataset.j;
  if(store.get(doneKey(di,j))) el.classList.add('done');
  au.addEventListener('loadedmetadata',()=>{const p=store.get(posKey(di,j));if(p&&p<au.duration-3){au.currentTime=p;}t.textContent=fmt(au.duration-au.currentTime);fill.style.width=(au.currentTime/au.duration*100||0)+'%';});
  let last=0;
  au.addEventListener('timeupdate',()=>{if(Date.now()-last>2000){last=Date.now();store.set(posKey(di,j),au.currentTime);store.set('cwb_last',{d:di,j});}
    if(au.duration&&au.currentTime/au.duration>.95&&!el.classList.contains('done')){store.set(doneKey(di,j),1);el.classList.add('done');}});
  au.addEventListener('pause',()=>{store.set(posKey(di,j),au.currentTime);el.classList.remove('playing');});
  au.addEventListener('play',()=>{el.classList.add('playing');mics(el,btn);});
  au.addEventListener('timeupdate',()=>{fill.style.width=(au.currentTime/au.duration*100||0)+'%';t.textContent=fmt(au.duration-au.currentTime);});
  au.addEventListener('ended',()=>{btn.innerHTML=PLAY;const nx=el.nextElementSibling;if(nx&&nx.querySelector('audio').getAttribute('src'))nx.querySelector('.play').click();});
  btn.onclick=()=>{
    setMeta(el);
    if(!au.getAttribute('src')) return;
    if(au.paused){document.querySelectorAll('audio').forEach(o=>{if(o!==au){o.pause();const pb=o.closest('.pl')&&o.closest('.pl').querySelector('.play');if(pb)pb.innerHTML=PLAY;}});au.play();btn.innerHTML=PAUSE;}
    else{au.pause();btn.innerHTML=PLAY;}
  };
  el.querySelector('.cover').onclick=()=>btn.click();
  el.querySelector('.track').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(au.duration)au.currentTime=(e.clientX-r.left)/r.width*au.duration;};
  const SP=[1,1.2,1.5,2],sb=el.querySelector('.spd');sb.onclick=()=>{const n=SP[(SP.indexOf(au.playbackRate)+1)%SP.length]||1;au.playbackRate=n;sb.textContent=n+'x';};
}

function route(){
  if(PAGE==='access') return;
  const m = PAGE.match(/^day(\d)$/);
  document.querySelectorAll('audio').forEach(a=>a.pause());
  document.getElementById('home').style.display = m?'none':'block';
  document.getElementById('dayView').style.display = m?'block':'none';
  if(m) renderDay(+m[1]-1); else renderHome();
  const a=+new URLSearchParams(location.search).get('a');
  if(m&&a){setTimeout(()=>{const el=document.querySelectorAll('.pl')[a-1];if(el)el.scrollIntoView({block:'center'});},80);}
}
window.addEventListener('pagehide',()=>document.querySelectorAll('.pl').forEach(el=>{const a=el.querySelector('audio');if(a.currentTime)store.set(posKey(CUR_DAY,+el.dataset.j),a.currentTime);}));
setInterval(()=>{ if(PAGE==='dashboard') renderHome(); },60000);
route();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('in'),150);io.unobserve(e.target);}}),{threshold:.2});
document.querySelectorAll('.pop').forEach(el=>io.observe(el));

document.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))document.body.classList.add('typing');});
document.addEventListener('focusout',e=>{if(e.target.matches('input,textarea'))document.body.classList.remove('typing');});

function mics(el,btn){const r=el.getBoundingClientRect(),b=btn.getBoundingClientRect();
 for(let k=0;k<6;k++){const m=document.createElement('span');m.className='mic';m.textContent='🎙️';
  m.style.left=(b.left-r.left+b.width/2-10)+'px';m.style.top=(b.top-r.top-4)+'px';
  m.style.setProperty('--dx',(Math.random()*60-30)+'px');m.style.setProperty('--r',(Math.random()*50-25)+'deg');
  m.style.animationDelay=(k*.08)+'s';el.appendChild(m);setTimeout(()=>m.remove(),1900);}}

/* ===== EXTRAS: bonus mini workshops (voice notes from Google Chat) =====
   Add to a day as  bonus:[{title:"...", desc:"One sentence.", src:"/cwb-audio/day1-bonus1.mp3"}]  */
function bars(){return Array.from({length:34},(_,k)=>Math.round(30+60*Math.abs(Math.sin(k*1.7)*Math.cos(k*.6))));}
function renderBonus(i){
  const box=document.getElementById('bonus'); if(!box) return;
  const d=DAYS[i], B=d.bonus||[];
  if(!B.length){box.innerHTML=`<div class="bx-intro"><b>🎁 Bonus mini workshops</b>To come. Keep an eye on the Day ${d.n} Google Chat thread.</div>`;return;}
  const hasAudio=B.some(b=>!b.type);
  box.innerHTML=`<div class="bx-intro"><b>🎁 Bonus ${hasAudio?'mini workshops':'extras'}</b>${hasAudio?`Extra voice notes from our Day ${d.n} Google Chat thread.`:`Extra resources for Day ${d.n}.`}</div>`+B.map((b,k)=>b.type==='link'?`
   <div class="vlink"><div class="vn-top"><span class="vn-tag">${b.tag||'BONUS'}</span><span class="vn-from">from Jess 🤳🏽</span></div><div class="vn-title">${b.title}</div><div class="vn-desc">${b.desc||''}</div>${b.proof?`<img class="vproof" src="${b.proof}" alt="What a member said about the hooks dashboard" loading="lazy">`:''}<a class="pdfbtn" href="${b.href}" target="_blank" rel="noopener">${b.cta||'Take a look →'}</a></div>`:b.type==='pdf'?`
   <div class="vpdf"><div class="vn-top"><span class="vn-tag">DOWNLOAD</span><span class="vn-from">${b.desc||'PDF'} 📄</span></div><div class="vn-title">${b.title}</div><a class="pdfbtn" href="${b.href}" download="${b.filename}">⬇ Download the PDF</a></div>`:`
   <div class="vn" data-k="${k}">
     <div class="vn-top"><span class="vn-tag">BONUS ${String(k+1).padStart(2,'0')}</span><span class="vn-from">from Google Chat 💬</span></div>
     <div class="vn-title">${b.title}</div>
     ${b.desc?`<div class="vn-desc">${b.desc}</div>`:''}
     <div class="vn-bubble">
       <button class="vn-play" aria-label="Play">${PLAY}</button>
       <div class="vn-wave">${bars().map(h=>`<i style="height:${h}%"></i>`).join('')}</div>
       <span class="vn-time">0:00</span>
       <button class="vn-spd">1x</button>
     </div>
     ${b.src?'':'<div class="vn-soon">Dropping soon.</div>'}
     <audio preload="metadata" src="${b.src}"></audio>
   </div>`).join('');
  box.querySelectorAll('.vn').forEach(el=>wireBonus(el,i,B));
}
function wireBonus(el,di,B){
  const au=el.querySelector('audio'),btn=el.querySelector('.vn-play'),bars=[...el.querySelectorAll('.vn-wave i')],t=el.querySelector('.vn-time'),k=+el.dataset.k,key=`cwb_bpos_${di}_${k}`;
  const paint=()=>{const p=au.duration?au.currentTime/au.duration:0;bars.forEach((b,n)=>b.classList.toggle('on',n/bars.length<p));t.textContent=fmt((au.duration||0)-au.currentTime);};
  au.addEventListener('loadedmetadata',()=>{const p=store.get(key);if(p&&p<au.duration-3)au.currentTime=p;paint();});
  let last=0;au.addEventListener('timeupdate',()=>{paint();if(Date.now()-last>2000){last=Date.now();store.set(key,au.currentTime);}});
  au.addEventListener('pause',()=>{store.set(key,au.currentTime);btn.innerHTML=PLAY;el.classList.remove('playing');});
  au.addEventListener('play',()=>{btn.innerHTML=PAUSE;el.classList.add('playing');mics(el,btn);
    if('mediaSession' in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:`Day ${DAYS[di].n} · Bonus ${String(k+1).padStart(2,'0')}`,artist:'Hosted By Jess Pinili',album:B[k].title,artwork:[{src:COVER,sizes:'512x512',type:'image/png'}]});}catch(e){}}});
  au.addEventListener('ended',()=>{btn.innerHTML=PLAY;});
  btn.onclick=()=>{if(!au.getAttribute('src'))return;if(au.paused){document.querySelectorAll('audio').forEach(o=>{if(o!==au)o.pause();});au.play();}else au.pause();};
  el.querySelector('.vn-wave').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();if(au.duration)au.currentTime=(e.clientX-r.left)/r.width*au.duration;};
  const SP=[1,1.2,1.5,2],sb=el.querySelector('.vn-spd');sb.onclick=()=>{const n=SP[(SP.indexOf(au.playbackRate)+1)%SP.length]||1;au.playbackRate=n;sb.textContent=n+'x';};
}

document.querySelectorAll('.mycode').forEach(e=>{const c=myCode();if(ACCESS_CODES.includes(c))e.textContent=c;});
