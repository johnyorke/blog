(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();const g="/games/real-quiz/",q="/games/",b={id:"the-office",subject:"The Office",intro:"Ten questions on The Office (UK), as put to Jimi Famurewa in the 2026 Celebrity Mastermind Christmas special. Type your answers — close enough counts.",source:"Celebrity Mastermind · BBC Two · 21 December 2026",expertName:"Jimi Famurewa",expertScore:8,questions:[{id:"radio-station",prompt:"The creators of The Office, Stephen Merchant and Ricky Gervais, first met in 1997 while working together at which radio station?",answer:"XFM",accepted:["XFM","X FM","Radio X","XFM Radio","The XFM radio station"]},{id:"quiz-night-team",prompt:"When office manager David Brent joins up with sales rep Chris Finch at the seventh annual Wernham Hogg Quiz Night, they choose what team name?",answer:"The Dead Parrots",accepted:["The Dead Parrots","Dead Parrots","Dead Parrot","The Dead Parrot"]},{id:"gareth-rank",prompt:"In the final episode of Series 1, Brent's assistant Gareth, played by Mackenzie Crook, tells Brent that he's reached what rank in the Territorial Army?",answer:"Lieutenant",accepted:["Lieutenant","Leftenant","Second Lieutenant","2nd Lieutenant","Lt"]},{id:"keith-food",prompt:"What foodstuff did Ewen MacIntosh, who played Keith the accountant, say he had to keep rotating between takes to avoid revealing previous bite marks, as he was getting through so many of them on camera?",answer:"Scotch egg",accepted:["Scotch egg","Scotch eggs","A Scotch egg"]},{id:"tim-degree",prompt:"During sales rep Tim's appraisal with Brent, he says that he wants eventually to return to university to do a degree in what subject?",answer:"Psychology",accepted:["Psychology","Psych","Psychology degree"]},{id:"dawn-lee-state",prompt:"When the former receptionist Dawn and her fiancé Lee first appear in the Christmas special, they're living with Lee's sister in which US state?",answer:"Florida",accepted:["Florida","Florida, USA"]},{id:"demarcation",prompt:"In the opening episode, during an argument with Tim over his work spilling onto his desk space, what term does Gareth describe as being one word, two syllables?",answer:"Demarcation",accepted:["Demarcation","Demarkation"]},{id:"brent-third",prompt:"When speaking to the new temp, Ricky Howard, Brent says that he's created an atmosphere where he's a friend first, and a boss second, and probably what third?",answer:"Entertainer",accepted:["Entertainer","An entertainer","Entertainer third"]},{id:"brent-band",prompt:"At an in-house training session, Brent tells the staff that he used to be a singer-songwriter in a rock band with what name?",answer:"Foregone Conclusion",accepted:["Foregone Conclusion","A Foregone Conclusion","Forgone Conclusion"]},{id:"cricketer",prompt:"Which former England cricketer does Brent call a maverick and say has influenced him to not be orthodox or live by the rules?",answer:"Ian Botham",accepted:["Ian Botham","Sir Ian Botham","Botham","Beefy","Sir Beefy"]}]},h={[b.id]:b},x=Object.keys(h);function v(n){return n.endsWith("/")?n:`${n}/`}function E(n,e){const t=v(e);if(!n.startsWith(t))return null;const s=n.slice(t.length).split("/")[0]??"";if(s.length===0)return null;try{return decodeURIComponent(s)}catch{return s}}function F(n){return n===null||!Object.hasOwn(h,n)?null:h[n]}function C(n,e){return`${v(e)}${n}/`}const L=/^(?:(?:the\s+)?answer\s+is|i\s+think(?:\s+(?:it\s+is|its|it\s+s))?|it\s+is|it\s+was|its)\s+/,M=new Set(["a","an","the"]);function B(n){return n.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/['’`]/g,"").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")}function P(n){let e=B(n),t=!0;for(;t;){t=!1;const s=e.match(L);s!==null&&(e=e.slice(s[0].length).trim(),t=!0)}return e}function y(n){const e=P(n).split(" ").filter(Boolean);for(;e.length>1&&M.has(e[0]);)e.shift();return e.join(" ")}function I(n,e){if(n===e)return 0;if(n.length===0)return e.length;if(e.length===0)return n.length;let t=Array.from({length:e.length+1},(s,r)=>r);for(let s=1;s<=n.length;s+=1){const r=new Array(e.length+1);r[0]=s;for(let i=1;i<=e.length;i+=1){const a=t[i-1]+(n[s-1]===e[i-1]?0:1);r[i]=Math.min(t[i]+1,r[i-1]+1,a)}t=r}return t[e.length]}function $(n,e){if(n===e)return!0;if(n.length<4||e.length<4)return!1;const t=Math.max(n.length,e.length);return 1-I(n,e)/t>=.8}function Q(n,e){return n===e?!0:n.length<4||e.length<4?!1:n.startsWith(e)||e.startsWith(n)?!0:$(n,e)}function k(n,e){if(n.length===0||n.length>e.length)return!1;const t=new Set;for(const s of n){const r=e.findIndex((i,a)=>!t.has(a)&&Q(s,i));if(r===-1)return!1;t.add(r)}return!0}function R(n){return n.some(e=>e.length>=4)?!0:n.length>=2&&n.join("").length>=4}function N(n,e){const t=y(e);if(t.length===0)return!1;const s=t.split(" "),r=t.replaceAll(" ",""),i=[n.answer,...n.accepted].map(y).filter(a=>a.length>0);for(const a of i){if(t===a||r===a.replaceAll(" ","")||$(t,a))return!0;const c=a.split(" ");if(R(s)&&(k(s,c)||k(c,s)))return!0}return!1}function D(){return{screen:"intro",index:0,answers:[]}}function j(){return{screen:"question",index:0,answers:[]}}function f(n,e){return e.screen==="intro"||e.screen==="summary"?null:n.questions[e.index]??null}function z(n){return n.answers[n.answers.length-1]??null}function O(n,e,t){if(e.screen!=="question")throw new Error("Answers can only be submitted on a question");const s=f(n,e);if(s===null)throw new Error("No question is active");const r=t.trim(),i=r.length===0,a=!i&&N(s,r),c={questionId:s.id,response:r,correct:a,passed:i,overridden:!1};return{state:{...e,screen:"feedback",answers:[...e.answers,c]},record:c}}function W(n){if(n.screen!=="feedback")return n;const e=z(n);if(e===null||e.correct||e.passed)return n;const t=n.answers.slice();return t[t.length-1]={...e,correct:!0,overridden:!0},{...n,answers:t}}function H(n,e){if(e.screen!=="feedback")throw new Error("Next is only available from feedback");return e.index+1>=n.questions.length?{...e,screen:"summary"}:{...e,screen:"question",index:e.index+1}}function m(n){return n.answers.filter(e=>e.correct).length}function K(n,e){return{score:m(e),total:n.questions.length,records:e.answers}}const u=[{minRatio:1,tier:{title:"World's Best Boss",line:"Perfect. You've completed it, mate."}},{minRatio:.8,tier:{title:"Quiz Night Champion",line:"A Wernham Hogg masterclass. The black chair suits you."}},{minRatio:.6,tier:{title:"Regional Manager Material",line:"A solid round. One more rewatch and the trophy is yours."}},{minRatio:.4,tier:{title:"Office Junior",line:"You know your way around Wernham Hogg, but there's room to grow."}},{minRatio:0,tier:{title:"Work Experience",line:"Time for a rewatch of the Christmas specials."}}];function U(n,e){if(e<=0)return u[u.length-1].tier;const t=n/e;return(u.find(r=>t>=r.minRatio)??u[u.length-1]).tier}function Y(n,e,t,s){return n>e?{text:`You beat ${t}'s ${e}/${s} in the black chair.`,tone:"win"}:n===e?{text:`You matched ${t}'s ${e}/${s} in the black chair.`,tone:"even"}:{text:`${t} scored ${e}/${s} in the black chair.`,tone:"loss"}}function o(n){return n.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function S(n){return`real-quiz:${n}:best`}function _(n){try{const e=window.localStorage.getItem(S(n));if(e===null)return null;const t=Number.parseInt(e,10);return Number.isFinite(t)?t:null}catch{return null}}function X(n,e){try{window.localStorage.setItem(S(n),String(e))}catch{}}function w(n,e){return`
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
  `}function T(){return`<ul class="quiz-list">${x.map(e=>{const t=h[e];if(t===void 0)return"";const s=t.questions.length;return`
      <li>
        <a class="quiz-link" href="${C(e,g)}">
          <span class="quiz-link-body">
            <span class="quiz-link-title">${o(t.subject)}</span>
            <span class="quiz-link-meta">${s} ${s===1?"question":"questions"} · ${o(t.source)}</span>
          </span>
          <span class="quiz-link-arrow" aria-hidden="true">→</span>
        </a>
      </li>
    `}).join("")}</ul>`}function G(){return w(`
      <section class="screen landing">
        <h1 class="hero">Real Quiz</h1>
        <p class="lead">
          Questions from Mastermind specialist subjects, turned into a simple
          quiz. Type your answers — close enough counts.
        </p>
        ${T()}
      </section>
    `,null)}function Z(n){return w(`
      <section class="screen landing">
        <p class="kicker">Not found</p>
        <h1 class="screen-title">No quiz here</h1>
        <p class="lead">
          There isn't a quiz at “${o(n)}”. Try one of these instead.
        </p>
        ${T()}
      </section>
    `,null)}function J(n){const e=E(window.location.pathname,g),t=F(e);if(t!==null){document.title=`${t.subject} — Real Quiz`,new V(n,t);return}e===null?(document.title="Real Quiz",n.innerHTML=G()):(document.title="Quiz not found — Real Quiz",n.innerHTML=Z(e))}class V{root;quiz;state=D();bestScore;newBest=!1;previousScreen=null;focusTarget=null;constructor(e,t){this.root=e,this.quiz=t,this.bestScore=_(t.id),this.root.addEventListener("click",this.handleClick),this.root.addEventListener("submit",this.handleSubmit),window.addEventListener("keydown",this.handleKeyDown),this.render()}handleClick=e=>{const t=e.target;if(!(t instanceof Element))return;const s=t.closest("[data-action]");if(s!==null)switch(s.dataset.action){case"start":case"restart":this.start();break;case"pass":this.state.screen==="question"&&this.submit("");break;case"override":this.state=W(this.state),this.focusTarget="feedback",this.render();break;case"next":this.advance();break}};handleSubmit=e=>{const t=e.target;if(!(t instanceof HTMLFormElement)||t.dataset.form!=="answer")return;e.preventDefault();const s=t.querySelector("#answer-input");if(s!==null){if(s.value.trim().length===0){s.focus();return}this.submit(s.value)}};handleKeyDown=e=>{if(e.key!=="Enter"||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target;t instanceof Element&&t.closest("button, a, input, textarea, select")!==null||(this.state.screen==="intro"?(e.preventDefault(),this.start()):this.state.screen==="feedback"&&(e.preventDefault(),this.advance()))};start(){this.state=j(),this.newBest=!1,this.focusTarget="input",this.render()}submit(e){const t=O(this.quiz,this.state,e);this.state=t.state,this.focusTarget="feedback",this.render()}advance(){if(this.state.screen!=="feedback")return;const e=H(this.quiz,this.state);if(this.state=e,e.screen==="summary"){const t=m(e);this.bestScore===null||t>this.bestScore?(this.bestScore=t,this.newBest=!0,X(this.quiz.id,t)):this.newBest=!1,this.focusTarget="summary"}else this.focusTarget="input";this.render()}progressPercent(){if(this.state.screen==="intro")return null;const e=this.quiz.questions.length;return e===0?100:Math.round(this.state.answers.length/e*100)}introCopy(){if(this.quiz.intro!==void 0)return this.quiz.intro;const e=this.quiz.questions.length;return`${e} ${e===1?"question":"questions"} on ${this.quiz.subject}, as put to ${this.quiz.expertName} on Celebrity Mastermind. Type your answers — close enough counts.`}render(){const e=this.previousScreen;let t="";switch(this.state.screen){case"intro":t=this.renderIntro();break;case"question":t=this.renderQuestion();break;case"feedback":t=this.renderFeedback();break;case"summary":t=this.renderSummary();break}this.root.innerHTML=w(t,this.progressPercent()),this.previousScreen=this.state.screen,e!==null&&e!==this.state.screen&&window.scrollTo(0,0),this.applyFocus()}applyFocus(){const e=this.focusTarget;if(this.focusTarget=null,e!==null){if(e==="input"){const t=this.root.querySelector("#answer-input"),s=window.matchMedia("(hover: hover) and (pointer: fine)").matches;if(t!==null&&s){t.focus({preventScroll:!0});return}this.root.querySelector("#question-heading")?.focus({preventScroll:!0});return}if(e==="feedback"){this.root.querySelector("#feedback-heading")?.focus({preventScroll:!0});return}e==="summary"&&this.root.querySelector("#summary-heading")?.focus({preventScroll:!0})}}renderIntro(){const e=this.quiz.questions.length,t=this.bestScore===null?"—":`${Math.min(this.bestScore,e)}/${e}`;return`
      <section class="screen intro" aria-labelledby="intro-title">
        <p class="kicker">Specialist subject</p>
        <h1 id="intro-title" class="screen-title">${o(this.quiz.subject)}</h1>
        <p class="lead">${o(this.introCopy())}</p>
        <p class="meta">
          <span>${e} questions</span>
          <span aria-hidden="true">·</span>
          <span>${o(this.quiz.expertName)} scored ${this.quiz.expertScore}/${e}</span>
          <span aria-hidden="true">·</span>
          <span>Your best: ${t}</span>
        </p>
        <div class="actions">
          <button type="button" class="btn btn-primary" data-action="start">Start</button>
          <span class="key-hint">press Enter ↵</span>
        </div>
        <p class="footnote">${o(this.quiz.source)}</p>
      </section>
    `}renderQuestion(){const e=f(this.quiz,this.state);if(e===null)return"";const t=this.quiz.questions.length,s=m(this.state);return`
      <section class="screen question" aria-labelledby="question-heading">
        <div class="counter">
          <span>Question <strong>${this.state.index+1}</strong> of ${t}</span>
          <span class="counter-score">${s} ${s===1?"point":"points"}</span>
        </div>
        <h2 id="question-heading" class="question-text" tabindex="-1">
          ${o(e.prompt)}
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
    `}renderFeedback(){const e=f(this.quiz,this.state),t=z(this.state);if(e===null||t===null)return"";const s=this.quiz.questions.length,r=this.state.index+1>=s,i=t.correct?"is-correct":t.passed?"is-passed":"is-wrong",a=t.correct?t.overridden?"Counted":"Correct":t.passed?"Passed":"Not quite",c=t.correct?"✓":t.passed?"–":"✕",l=t.passed?"Passed":o(t.response),d=t.correct?" is-correct":t.passed?" is-passed":" is-wrong",p=!t.correct&&!t.passed?`<button type="button" class="btn btn-text override" data-action="override">
            That was right — count it
          </button>`:"";return`
      <section class="screen feedback ${i}" aria-labelledby="feedback-heading">
        <p class="counter">
          <span>Question <strong>${this.state.index+1}</strong> of ${s}</span>
        </p>
        <div class="verdict-row">
          <span class="verdict-icon" aria-hidden="true">${c}</span>
          <h2 id="feedback-heading" class="verdict" tabindex="-1">${a}</h2>
        </div>
        <p class="recap">${o(e.prompt)}</p>
        <dl class="answers">
          <div class="answer-row${d}">
            <dt>You said</dt>
            <dd>${l}</dd>
          </div>
          <div class="answer-row is-answer">
            <dt>Answer</dt>
            <dd>${o(e.answer)}</dd>
          </div>
        </dl>
        ${p}
        <div class="actions">
          <button type="button" class="btn btn-primary" data-action="next">
            ${r?"See score":"Next"}
          </button>
          <span class="key-hint">press Enter ↵</span>
        </div>
      </section>
    `}renderSummary(){const e=K(this.quiz,this.state),t=U(e.score,e.total),s=Y(e.score,this.quiz.expertScore,this.quiz.expertName,e.total),r=this.newBest?'<p class="best-badge">New best score</p>':"",i=e.records.map((a,c)=>{const l=this.quiz.questions[c];if(l===void 0)return"";const d=!a.correct||a.overridden,p=a.passed?"Passed":a.response.length>0?a.response:"No answer";return`
          <li class="breakdown-item ${a.correct?"is-correct":"is-wrong"}">
            <span class="breakdown-mark" aria-hidden="true">${a.correct?"✓":"✕"}</span>
            <div class="breakdown-body">
              <p class="breakdown-question">${c+1}. ${o(l.prompt)}</p>
              <p class="breakdown-answer">
                <span class="breakdown-label">You</span>${o(p)}
              </p>
              ${d?`<p class="breakdown-answer">
                      <span class="breakdown-label">Answer</span>${o(l.answer)}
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
          ${o(t.title)}
        </h1>
        <p class="lead">${o(t.line)}</p>
        <p class="compare">${o(s.text)}</p>
        ${r}
        <ol class="breakdown" aria-label="Answer breakdown">${i}</ol>
        <div class="actions actions-stack">
          <button type="button" class="btn btn-primary btn-block" data-action="restart">
            Play again
          </button>
          <a class="btn btn-outline btn-block" href="${q}">All games</a>
        </div>
        <p class="footnote">${o(this.quiz.source)}</p>
      </section>
    `}}const A=document.querySelector("#app");if(A===null)throw new Error("Missing #app mount point");J(A);
