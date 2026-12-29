(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const g="/games/real-quiz/",q="/games/";function B(n){if(n.intro!==void 0)return n.intro;const e=n.questions.length;return`${e} ${e===1?"question":"questions"} on ${n.subject}, as put to ${n.expertName} on Mastermind. Type your answers — close enough counts.`}const y={id:"elgar",subject:"Sir Edward Elgar",intro:"Twelve questions on Sir Edward Elgar, as put to Pam Douglas on Mastermind. Type your answers — close enough counts.",source:"Mastermind · BBC Two · 24 January 2022",expertName:"Pam Douglas",expertScore:7,questions:[{id:"broadheath",prompt:"The earliest known composition by Edward Elgar is a tune whose title includes the name of which Worcestershire village where he was born?",answer:"Broadheath",accepted:["Broadheath","Lower Broadheath","Broad Heath","The Broadheath"]},{id:"pollitzer",prompt:"In 1877, the young Elgar travelled to London to receive lessons from which celebrated violin teacher?",answer:"Adolf Pollitzer",accepted:["Adolf Pollitzer","Adolph Pollitzer","Pollitzer","A Pollitzer"]},{id:"salut-damour",prompt:"A short piece entitled Liebesgruss, which Elgar wrote for his fiancée Alice, later became a popular success when it was published under what French title?",answer:"Salut d'Amour",accepted:["Salut d'Amour","Salut Damour","Salut d Amour","Salut"]},{id:"nimrod",prompt:"In the work known as the Enigma Variations, what name did Elgar give to the variation inspired by his friend August Jaeger?",answer:"Nimrod",accepted:["Nimrod","Nimrod variation","Variation IX","Variation 9"]},{id:"gerontius-conductor",prompt:"Who conducted the poorly rehearsed 1900 premiere of Elgar's choral work The Dream of Gerontius, after which Elgar remarked, 'I always said God was against art'?",answer:"Hans Richter",accepted:["Hans Richter","Richter"]},{id:"sanguine-fan",prompt:"What was the title of the one-act ballet based on the mythological story of Pan and Echo, which Elgar composed for a charity concert in 1917?",answer:"The Sanguine Fan",accepted:["The Sanguine Fan","Sanguine Fan","Sanguine","Elgar Sanguine Fan"]},{id:"land-of-hope-and-glory",prompt:"Which Eton schoolmaster provided the lyrics that were added to the trio from Elgar's Pomp and Circumstance March No 1 to create the famous song Land of Hope and Glory?",answer:"A. C. Benson",accepted:["A. C. Benson","A C Benson","AC Benson","Arthur Benson","Arthur Christopher Benson","Benson"]},{id:"the-ark",prompt:"What nickname did Elgar give to the laboratory he set up at his Hereford home, where he performed chemistry experiments as a hobby?",answer:"The Ark",accepted:["The Ark","Ark","Elgar Ark"]},{id:"arthur",prompt:"Elgar was devastated by the death of his wife, Alice, and wrote few significant works thereafter, though in 1923 he was persuaded to write incidental music for what play by Laurence Binyon?",answer:"Arthur",accepted:["Arthur","Arthur: A Tragedy","Arthur A Tragedy"]},{id:"satanford",prompt:"Elgar disliked his fellow composer Charles Villiers Stanford, and inserted what insulting variation on his name into the demon's chorus in The Dream of Gerontius?",answer:"Satanford",accepted:["Satanford","Satan Ford","Satanford variation"]},{id:"menuhin",prompt:"Which violinist, whom Elgar described as 'the most wonderful artist I have ever heard', performed Elgar's Violin Concerto on a gramophone recording made shortly after the composer's 75th birthday in 1932?",answer:"Yehudi Menuhin",accepted:["Yehudi Menuhin","Menuhin","Yehudi","Yehudi Menuin"]},{id:"cello-concerto",prompt:"On his deathbed Elgar told a friend that, 'If ever you're walking on the Malvern Hills and hear that, don't be frightened, it's only me.' He was referring to a melody from which of his works?",answer:"Cello Concerto",accepted:["Cello Concerto","The Cello Concerto","Elgar Cello Concerto","Cello Concerto in E minor","Cello"]}]},b={id:"only-fools-and-horses",subject:"Only Fools and Horses",intro:"Twelve questions on Only Fools and Horses, as put to Katie Williams on Mastermind. Type your answers — close enough counts.",source:"Mastermind · BBC Two · 26 October 2022",expertName:"Katie Williams",expertScore:9,questions:[{id:"grandad-actor",prompt:"Uncle Albert moves in with the Trotter family at their flat in Nelson Mandela House, after the death of Grandad, who'd been played by which veteran actor?",answer:"Lennard Pearce",accepted:["Lennard Pearce","Lennard Pierce","Pierce"]},{id:"margate-special",prompt:"What's the title of the Christmas special in which the Trotters and their friends visit Margate on a coach that explodes because it's been equipped with one of Del's faulty car radios?",answer:"The Jolly Boys' Outing",accepted:["The Jolly Boys' Outing","Jolly Boys Outing","Jolly Boys' Outing","The Jolly Boys Outing","Jolly Boys"]},{id:"touch-of-glass-lords",prompt:"In A Touch of Glass, what's the last name of the Lord and Lady to whom Del tries to sell a china cat ornament that plays the tune How Much Is That Doggie in the Window?",answer:"Ridgemere",accepted:["Ridgemere","Ridgemere Hall","Lord Ridgemere","Lady Ridgemere"]},{id:"video-nasty-creature",prompt:"When Rodney receives a film grant in the episode Video Nasty, Del has an idea for a disaster movie involving what creature escaping from a zoo and roaming loose in the city?",answer:"Rhinoceros",accepted:["Rhinoceros","Rhino"]},{id:"boycie-middle-name",prompt:"During Elsie Partridge's séance in Sickness and Wealth, the snooty second-hand car dealer Boycie says that he has what middle name?",answer:"Aubrey",accepted:["Aubrey"]},{id:"pamela-actress",prompt:"Which actress plays Cassandra's haughty mother, Pamela, who is dismayed by the combination of champagne, whelks and jellied eels at Cassandra and Rodney's wedding reception at the Nag's Head pub?",answer:"Wanda Ventham",accepted:["Wanda Ventham","Wanda","Ventham"]},{id:"marble-arch",prompt:"Del successfully enters a painting of Rodney's into an art competition for under-15s. According to the painting's title, what famous London landmark is depicted at dawn?",answer:"Marble Arch",accepted:["Marble Arch","Marble Arch at Dawn"]},{id:"shakespeare-play",prompt:"In The Chance of a Lunchtime, while trying to sell doorbells that play various national anthems, Del helps his partner Raquel to learn her lines for an audition to star in a production of which Shakespeare play?",answer:"As You Like It",accepted:["As You Like It"]},{id:"trigger-medal",prompt:"What's the name of the councillor who presents the road sweeper Trigger with a medal for using the same broom for 20 years, not realising that during that time it's had 17 new heads and 14 new handles?",answer:"Councillor Murray",accepted:["Councillor Murray","Councilor Murray","Murray"]},{id:"goldrush",prompt:"In If They Could See Us Now, Del appears on what fictional game show, hosted by Jonathan Ross, in the hope of winning a monetary prize?",answer:"Goldrush",accepted:["Goldrush","Gold Rush"]},{id:"miami-open",prompt:"While trying to impress two women in a nightclub in the episode Go West Young Man, Del tries to convince them that Rodney is an international tennis player who beat Jimmy Connors in which tournament?",answer:"Miami Open",accepted:["Miami Open","Miami"]},{id:"stolen-appliance",prompt:"In May the Force Be With You, the police inspector Roy Slater, a hated former schoolmate of Del’s, arrives in Peckham, tasked with tracking down what appliance that has been stolen from Lewisham Grove?",answer:"Microwave oven",accepted:["Microwave oven","Microwave"]}]},k={id:"the-office",subject:"The Office",intro:"Ten questions on The Office (UK), as put to Jimi Famurewa in the 2026 Celebrity Mastermind Christmas special. Type your answers — close enough counts.",source:"Celebrity Mastermind · BBC Two · 21 December 2026",expertName:"Jimi Famurewa",expertScore:8,questions:[{id:"radio-station",prompt:"The creators of The Office, Stephen Merchant and Ricky Gervais, first met in 1997 while working together at which radio station?",answer:"XFM",accepted:["XFM","X FM","Radio X","XFM Radio","The XFM radio station"]},{id:"quiz-night-team",prompt:"When office manager David Brent joins up with sales rep Chris Finch at the seventh annual Wernham Hogg Quiz Night, they choose what team name?",answer:"The Dead Parrots",accepted:["The Dead Parrots","Dead Parrots","Dead Parrot","The Dead Parrot"]},{id:"gareth-rank",prompt:"In the final episode of Series 1, Brent's assistant Gareth, played by Mackenzie Crook, tells Brent that he's reached what rank in the Territorial Army?",answer:"Lieutenant",accepted:["Lieutenant","Leftenant","Second Lieutenant","2nd Lieutenant","Lt"]},{id:"keith-food",prompt:"What foodstuff did Ewen MacIntosh, who played Keith the accountant, say he had to keep rotating between takes to avoid revealing previous bite marks, as he was getting through so many of them on camera?",answer:"Scotch egg",accepted:["Scotch egg","Scotch eggs","A Scotch egg"]},{id:"tim-degree",prompt:"During sales rep Tim's appraisal with Brent, he says that he wants eventually to return to university to do a degree in what subject?",answer:"Psychology",accepted:["Psychology","Psych","Psychology degree"]},{id:"dawn-lee-state",prompt:"When the former receptionist Dawn and her fiancé Lee first appear in the Christmas special, they're living with Lee's sister in which US state?",answer:"Florida",accepted:["Florida","Florida, USA"]},{id:"demarcation",prompt:"In the opening episode, during an argument with Tim over his work spilling onto his desk space, what term does Gareth describe as being one word, two syllables?",answer:"Demarcation",accepted:["Demarcation","Demarkation"]},{id:"brent-third",prompt:"When speaking to the new temp, Ricky Howard, Brent says that he's created an atmosphere where he's a friend first, and a boss second, and probably what third?",answer:"Entertainer",accepted:["Entertainer","An entertainer","Entertainer third"]},{id:"brent-band",prompt:"At an in-house training session, Brent tells the staff that he used to be a singer-songwriter in a rock band with what name?",answer:"Foregone Conclusion",accepted:["Foregone Conclusion","A Foregone Conclusion","Forgone Conclusion"]},{id:"cricketer",prompt:"Which former England cricketer does Brent call a maverick and say has influenced him to not be orthodox or live by the rules?",answer:"Ian Botham",accepted:["Ian Botham","Sir Ian Botham","Botham","Beefy","Sir Beefy"]}]},v={id:"tintin",subject:"The Tintin Books of Hergé",intro:"Eleven questions on the Tintin books of Hergé, as put to James Clayton on Mastermind. Type your answers — close enough counts.",source:"Mastermind · BBC Two · 17 August 2026",expertName:"James Clayton",expertScore:7,questions:[{id:"cosmos-pictures",prompt:"In Cigars of the Pharaoh, what's the surname of the tycoon owner of Cosmos Pictures, whom Tintin meets aboard the MS Isis?",answer:"Rastapopoulos",accepted:["Rastapopoulos","Roberto Rastapopoulos"]},{id:"black-island-assistant",prompt:"What was the name of Hergé's long-standing assistant whom he sent on a tour of Britain in the 1960s to research and update details for the English language version of The Black Island?",answer:"Bob de Moor",accepted:["Bob de Moor","De Moor","DeMoor","Robert de Moor"]},{id:"publisher-1952",prompt:"In 1952, The Secret of the Unicorn and Red Rackham's Treasure were translated into English by which publisher?",answer:"Casterman",accepted:["Casterman","Éditions Casterman","Editions Casterman"]},{id:"peruvian-orange-seller",prompt:"What's the name of the young Peruvian orange seller in Prisoners of the Sun who helps to guide Tintin through the Andes to the temple of the sun?",answer:"Zorrino",accepted:["Zorrino","Zorino"]},{id:"destination-moon-landmark",prompt:"In Destination Moon, Captain Haddock likens the idea of Professor Calculus's rocket being able to fly to the moon to playing a penny whistle in front of what landmark and expecting it to dance the samba?",answer:"Nelson's Column",accepted:["Nelson's Column","Nelsons Column","Nelson Column"]},{id:"blue-lotus-society",prompt:"What's the name of the secret society headed by Wang Chen-Yee and dedicated to the fight against the opium trade that Tintin encounters in Shanghai in The Blue Lotus?",answer:"Sons of the Dragon",accepted:["Sons of the Dragon","The Sons of the Dragon","Sons of Dragon","Sons of the Dragon Society"]},{id:"klow-dinosaur",prompt:"In King Ottokar's Sceptre, Tintin and his dog Snowy shelter from the rain in the Klow Natural History Museum, only for Snowy to cause trouble by stealing a bone from the skeleton of what large dinosaur?",answer:"Diplodocus",accepted:["Diplodocus","A diplodocus","Diplodocus skeleton"]},{id:"land-of-black-gold-radio",prompt:"Shortly before their car's engine blows up in Land of Black Gold, the detectives Thomson and Thompson are listening to what radio station?",answer:"Radio Luxembourg",accepted:["Radio Luxembourg","Radio Luxemburg","Luxembourg","Luxembourg Radio","Radio Luxembourg 208"]},{id:"sir-francis-king",prompt:"In The Secret of the Unicorn, when Captain Haddock is showing Tintin a portrait of his ancestor, Sir Francis Haddock, he tells him that Sir Francis lived during the reign of which King?",answer:"Charles II",accepted:["Charles II","Charles the Second","King Charles II","Charles 2"]},{id:"black-island-goat",prompt:"When Tintin is about to be forced at gunpoint to jump off the Sussex cliffs in The Black Island, Snowy saves him by biting what animal, causing it to knock over Tintin's assailants?",answer:"Goat",accepted:["Goat","A goat","Billy goat","Mountain goat","Nanny goat"]},{id:"explorers-on-the-moon",prompt:"In Explorers on the Moon, Professor Calculus says that on arrival they'll be landing beside what lunar location, prompting Thompson to comment that he didn't know there was a seaside resort there?",answer:"Sea of Nectar",accepted:["Sea of Nectar","The Sea of Nectar","Mare Nectaris","Nectar Sea"]}]},u={[y.id]:y,[v.id]:v,[b.id]:b,[k.id]:k},I=Object.keys(u);function A(n){return n.endsWith("/")?n:`${n}/`}function L(n,e){const t=A(e);if(!n.startsWith(t))return null;const r=n.slice(t.length).split("/")[0]??"";if(r.length===0)return null;try{return decodeURIComponent(r)}catch{return r}}function R(n){return n===null||!Object.hasOwn(u,n)?null:u[n]}function x(n,e){return`${A(e)}${n}/`}const P=/^(?:(?:the\s+)?answer\s+is|i\s+think(?:\s+(?:it\s+is|its|it\s+s))?|it\s+is|it\s+was|its)\s+/,D=new Set(["a","an","the"]);function N(n){return n.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/['’`]/g,"").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")}function F(n){let e=N(n),t=!0;for(;t;){t=!1;const r=e.match(P);r!==null&&(e=e.slice(r[0].length).trim(),t=!0)}return e}function S(n){const e=F(n).split(" ").filter(Boolean);for(;e.length>1&&D.has(e[0]);)e.shift();return e.join(" ")}function W(n,e){if(n===e)return 0;if(n.length===0)return e.length;if(e.length===0)return n.length;let t=Array.from({length:e.length+1},(r,s)=>s);for(let r=1;r<=n.length;r+=1){const s=new Array(e.length+1);s[0]=r;for(let a=1;a<=e.length;a+=1){const o=t[a-1]+(n[r-1]===e[a-1]?0:1);s[a]=Math.min(t[a]+1,s[a-1]+1,o)}t=s}return t[e.length]}function C(n,e){if(n===e)return!0;if(n.length<4||e.length<4)return!1;const t=Math.max(n.length,e.length);return 1-W(n,e)/t>=.8}function H(n,e){return n===e?!0:n.length<4||e.length<4?!1:n.startsWith(e)||e.startsWith(n)?!0:C(n,e)}function T(n,e){if(n.length===0||n.length>e.length)return!1;const t=new Set;for(const r of n){const s=e.findIndex((a,o)=>!t.has(o)&&H(r,a));if(s===-1)return!1;t.add(s)}return!0}function O(n){return n.some(e=>e.length>=4)?!0:n.length>=2&&n.join("").length>=4}function Q(n,e){const t=S(e);if(t.length===0)return!1;const r=t.split(" "),s=t.replaceAll(" ",""),a=[n.answer,...n.accepted].map(S).filter(o=>o.length>0);for(const o of a){if(t===o||s===o.replaceAll(" ","")||C(t,o))return!0;const c=o.split(" ");if(O(r)&&(T(r,c)||T(c,r)))return!0}return!1}function j(){return{screen:"intro",index:0,answers:[]}}function G(){return{screen:"question",index:0,answers:[]}}function m(n,e){return e.screen==="intro"||e.screen==="summary"?null:n.questions[e.index]??null}function $(n){return n.answers[n.answers.length-1]??null}function Y(n,e,t){if(e.screen!=="question")throw new Error("Answers can only be submitted on a question");const r=m(n,e);if(r===null)throw new Error("No question is active");const s=t.trim(),a=s.length===0,o=!a&&Q(r,s),c={questionId:r.id,response:s,correct:o,passed:a,overridden:!1};return{state:{...e,screen:"feedback",answers:[...e.answers,c]},record:c}}function K(n){if(n.screen!=="feedback")return n;const e=$(n);if(e===null||e.correct||e.passed)return n;const t=n.answers.slice();return t[t.length-1]={...e,correct:!0,overridden:!0},{...n,answers:t}}function U(n,e){if(e.screen!=="feedback")throw new Error("Next is only available from feedback");return e.index+1>=n.questions.length?{...e,screen:"summary"}:{...e,screen:"question",index:e.index+1}}function f(n){return n.answers.filter(e=>e.correct).length}function J(n,e){return{score:f(e),total:n.questions.length,records:e.answers}}const h=[{minRatio:1,tier:{title:"Perfect Round",line:"Every answer correct. The black chair suits you."}},{minRatio:.8,tier:{title:"Quiz Champion",line:"A masterclass — you would hold your own on the show."}},{minRatio:.6,tier:{title:"Solid Round",line:"A strong score. One more rewatch and the top tier is yours."}},{minRatio:.4,tier:{title:"Getting There",line:"You know your subject, but there's room to grow."}},{minRatio:0,tier:{title:"Time for a Rewatch",line:"A good excuse to go back and watch it all again."}}];function _(n,e){if(e<=0)return h[h.length-1].tier;const t=n/e;return(h.find(s=>t>=s.minRatio)??h[h.length-1]).tier}function Z(n,e,t,r){return n>e?{text:`You beat ${t}'s ${e}/${r} in the black chair.`,tone:"win"}:n===e?{text:`You matched ${t}'s ${e}/${r} in the black chair.`,tone:"even"}:{text:`${t} scored ${e}/${r} in the black chair.`,tone:"loss"}}function i(n){return n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function M(n){return`real-quiz:${n}:best`}function V(n){try{const e=window.localStorage.getItem(M(n));if(e===null)return null;const t=Number.parseInt(e,10);return Number.isFinite(t)?t:null}catch{return null}}function X(n,e){try{window.localStorage.setItem(M(n),String(e))}catch{}}function w(n,e){return`
    <div class="page">
      ${e===null?"":`
        <div
          class="progress-track"
          role="progressbar"
          aria-label="Quiz progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="${e}"
        >
          <span class="progress-fill" style="width: ${e}%"></span>
        </div>`}
      <header class="site-header">
        <a class="wordmark" href="${g}">Real Quiz</a>
        <a class="header-link" href="${q}">All games</a>
      </header>
      <main class="stage">${n}</main>
    </div>
  `}function E(){return`<ul class="quiz-list">${I.map(e=>{const t=u[e];if(t===void 0)return"";const r=t.questions.length;return`
      <li>
        <a class="quiz-link" href="${x(e,g)}">
          <span class="quiz-link-body">
            <span class="quiz-link-title">${i(t.subject)}</span>
            <span class="quiz-link-meta">${r} ${r===1?"question":"questions"} · ${i(t.source)}</span>
          </span>
          <span class="quiz-link-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    `}).join("")}</ul>`}function ee(){return w(`
      <section class="screen landing">
        <h1 class="hero">Real Quiz</h1>
        <p class="lead">
          Questions from Mastermind specialist subjects, turned into a simple
          quiz. Type your answers — close enough counts.
        </p>
        ${E()}
      </section>
    `,null)}function te(n){return w(`
      <section class="screen landing">
        <p class="kicker">Not found</p>
        <h1 class="screen-title">No quiz here</h1>
        <p class="lead">
          There isn't a quiz at “${i(n)}”. Try one of these instead.
        </p>
        ${E()}
      </section>
    `,null)}function ne(n){const e=L(window.location.pathname,g),t=R(e);if(t!==null){document.title=`${t.subject} — Real Quiz`,new re(n,t);return}e===null?(document.title="Real Quiz",n.innerHTML=ee()):(document.title="Quiz not found — Real Quiz",n.innerHTML=te(e))}class re{root;quiz;state=j();bestScore;newBest=!1;previousScreen=null;focusTarget=null;constructor(e,t){this.root=e,this.quiz=t,this.bestScore=V(t.id),this.root.addEventListener("click",this.handleClick),this.root.addEventListener("submit",this.handleSubmit),window.addEventListener("keydown",this.handleKeyDown),this.render()}handleClick=e=>{const t=e.target;if(!(t instanceof Element))return;const r=t.closest("[data-action]");if(r!==null)switch(r.dataset.action){case"start":case"restart":this.start();break;case"pass":this.state.screen==="question"&&this.submit("");break;case"override":this.state=K(this.state),this.focusTarget="feedback",this.render();break;case"next":this.advance();break}};handleSubmit=e=>{const t=e.target;if(!(t instanceof HTMLFormElement)||t.dataset.form!=="answer")return;e.preventDefault();const r=t.querySelector("#answer-input");if(r!==null){if(r.value.trim().length===0){r.focus();return}this.submit(r.value)}};handleKeyDown=e=>{if(e.key!=="Enter"||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target;t instanceof Element&&t.closest("button, a, input, textarea, select")!==null||(this.state.screen==="intro"?(e.preventDefault(),this.start()):this.state.screen==="feedback"&&(e.preventDefault(),this.advance()))};start(){this.state=G(),this.newBest=!1,this.focusTarget="input",this.render()}submit(e){const t=Y(this.quiz,this.state,e);this.state=t.state,this.focusTarget="feedback",this.render()}advance(){if(this.state.screen!=="feedback")return;const e=U(this.quiz,this.state);if(this.state=e,e.screen==="summary"){const t=f(e);this.bestScore===null||t>this.bestScore?(this.bestScore=t,this.newBest=!0,X(this.quiz.id,t)):this.newBest=!1,this.focusTarget="summary"}else this.focusTarget="input";this.render()}progressPercent(){if(this.state.screen==="intro")return null;const e=this.quiz.questions.length;return e===0?100:Math.round(this.state.answers.length/e*100)}render(){const e=this.previousScreen;let t="";switch(this.state.screen){case"intro":t=this.renderIntro();break;case"question":t=this.renderQuestion();break;case"feedback":t=this.renderFeedback();break;case"summary":t=this.renderSummary();break}this.root.innerHTML=w(t,this.progressPercent()),this.previousScreen=this.state.screen,e!==null&&e!==this.state.screen&&window.scrollTo(0,0),this.applyFocus()}applyFocus(){const e=this.focusTarget;if(this.focusTarget=null,e!==null){if(e==="input"){const t=this.root.querySelector("#answer-input"),r=window.matchMedia("(hover: hover) and (pointer: fine)").matches;if(t!==null&&r){t.focus({preventScroll:!0});return}this.root.querySelector("#question-heading")?.focus({preventScroll:!0});return}if(e==="feedback"){this.root.querySelector("#feedback-heading")?.focus({preventScroll:!0});return}e==="summary"&&this.root.querySelector("#summary-heading")?.focus({preventScroll:!0})}}renderIntro(){const e=this.quiz.questions.length,t=this.bestScore===null?"—":`${Math.min(this.bestScore,e)}/${e}`;return`
      <section class="screen intro" aria-labelledby="intro-title">
        <p class="kicker">Specialist subject</p>
        <h1 id="intro-title" class="screen-title">${i(this.quiz.subject)}</h1>
        <p class="lead">${i(B(this.quiz))}</p>
        <p class="meta">
          <span>${e} questions</span>
          <span aria-hidden="true">·</span>
          <span>${i(this.quiz.expertName)} scored ${this.quiz.expertScore}/${e}</span>
          <span aria-hidden="true">·</span>
          <span>Your best: ${t}</span>
        </p>
        <div class="actions">
          <button type="button" class="btn btn-primary" data-action="start">Start</button>
          <span class="key-hint">press Enter ↵</span>
        </div>
        <p class="footnote">${i(this.quiz.source)}</p>
      </section>
    `}renderQuestion(){const e=m(this.quiz,this.state);if(e===null)return"";const t=this.quiz.questions.length,r=f(this.state);return`
      <section class="screen question" aria-labelledby="question-heading">
        <div class="counter">
          <span>Question <strong>${this.state.index+1}</strong> of ${t}</span>
          <span class="counter-score">${r} ${r===1?"point":"points"}</span>
        </div>
        <h2 id="question-heading" class="question-text" tabindex="-1">
          ${i(e.prompt)}
        </h2>
        <form class="answer-form" data-form="answer" novalidate>
          <label class="sr-only" for="answer-input">Your answer</label>
          <input
            id="answer-input"
            class="answer-input"
            name="answer"
            type="text"
            autocomplete="off"
            autocapitalize="words"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="send"
            maxlength="120"
            placeholder="Type your answer…"
            aria-describedby="answer-hint"
          />
          <p id="answer-hint" class="hint">Capitals and spelling don't matter.</p>
          <div class="actions">
            <button type="submit" class="btn btn-primary">OK</button>
            <button type="button" class="btn btn-text" data-action="pass">Pass</button>
            <span class="key-hint">press Enter ↵</span>
          </div>
        </form>
      </section>
    `}renderFeedback(){const e=m(this.quiz,this.state),t=$(this.state);if(e===null||t===null)return"";const r=this.quiz.questions.length,s=this.state.index+1>=r,a=t.correct?"is-correct":t.passed?"is-passed":"is-wrong",o=t.correct?t.overridden?"Counted":"Correct":t.passed?"Passed":"Not quite",c=t.correct?"✓":t.passed?"–":"✕",l=t.passed?"Passed":i(t.response),d=t.correct?" is-correct":t.passed?" is-passed":" is-wrong",p=!t.correct&&!t.passed?`<button type="button" class="btn btn-secondary override" data-action="override">
            That was right — count it
          </button>`:"";return`
      <section class="screen feedback ${a}" aria-labelledby="feedback-heading">
        <p class="counter">
          <span>Question <strong>${this.state.index+1}</strong> of ${r}</span>
        </p>
        <div class="verdict-row">
          <span class="verdict-icon" aria-hidden="true">${c}</span>
          <h2 id="feedback-heading" class="verdict" tabindex="-1">${o}</h2>
        </div>
        <p class="recap">${i(e.prompt)}</p>
        <dl class="answers">
          <div class="answer-row${d}">
            <dt>You said</dt>
            <dd>${l}</dd>
          </div>
          <div class="answer-row is-answer">
            <dt>Answer</dt>
            <dd>${i(e.answer)}</dd>
          </div>
        </dl>
        ${p}
        <div class="actions">
          <button type="button" class="btn btn-primary" data-action="next">
            ${s?"See score":"Next"}
          </button>
          <span class="key-hint">press Enter ↵</span>
        </div>
      </section>
    `}renderSummary(){const e=J(this.quiz,this.state),t=_(e.score,e.total),r=Z(e.score,this.quiz.expertScore,this.quiz.expertName,e.total),s=this.newBest?'<p class="best-badge">New best score</p>':"",a=e.records.map((o,c)=>{const l=this.quiz.questions[c];if(l===void 0)return"";const d=!o.correct||o.overridden,p=o.passed?"Passed":o.response.length>0?o.response:"No answer";return`
          <li class="breakdown-item ${o.correct?"is-correct":"is-wrong"}">
            <span class="breakdown-mark" aria-hidden="true">${o.correct?"✓":"✕"}</span>
            <div class="breakdown-body">
              <p class="breakdown-question">${c+1}. ${i(l.prompt)}</p>
              <p class="breakdown-answer">
                <span class="breakdown-label">You</span>${i(p)}
              </p>
              ${d?`<p class="breakdown-answer">
                      <span class="breakdown-label">Answer</span>${i(l.answer)}
                    </p>`:""}
            </div>
          </li>
        `}).join("");return`
      <section class="screen summary" aria-labelledby="summary-heading">
        <p class="kicker">You scored</p>
        <div class="score" role="img" aria-label="Score: ${e.score} out of ${e.total}">
          <span class="score-number">${e.score}</span>
          <span class="score-total">/ ${e.total}</span>
        </div>
        <h1 id="summary-heading" class="screen-title" tabindex="-1">
          ${i(t.title)}
        </h1>
        <p class="lead">${i(t.line)}</p>
        <p class="compare">${i(r.text)}</p>
        ${s}
        <ol class="breakdown" aria-label="Answer breakdown">${a}</ol>
        <div class="actions actions-stack">
          <button type="button" class="btn btn-primary btn-block" data-action="restart">
            Play again
          </button>
          <a class="btn btn-outline btn-block" href="${q}">All games</a>
        </div>
        <p class="footnote">${i(this.quiz.source)}</p>
      </section>
    `}}const z=document.querySelector("#app");if(z===null)throw new Error("Missing #app mount point");ne(z);
