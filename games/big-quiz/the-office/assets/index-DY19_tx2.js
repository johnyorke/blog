(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const q={id:"the-office",subject:"The Office",source:"Celebrity Mastermind · BBC Two · 21 December 2026",expertName:"Jimi Famurewa",expertScore:8,questions:[{id:"radio-station",prompt:"The creators of The Office, Stephen Merchant and Ricky Gervais, first met in 1997 while working together at which radio station?",answer:"XFM",accepted:["XFM","X FM","Radio X","XFM Radio","The XFM radio station"]},{id:"quiz-night-team",prompt:"When office manager David Brent joins up with sales rep Chris Finch at the seventh annual Wernham Hogg Quiz Night, they choose what team name?",answer:"The Dead Parrots",accepted:["The Dead Parrots","Dead Parrots","Dead Parrot","The Dead Parrot"]},{id:"gareth-rank",prompt:"In the final episode of Series 1, Brent's assistant Gareth, played by Mackenzie Crook, tells Brent that he's reached what rank in the Territorial Army?",answer:"Lieutenant",accepted:["Lieutenant","Leftenant","Second Lieutenant","2nd Lieutenant","Lt"]},{id:"keith-food",prompt:"What foodstuff did Ewen MacIntosh, who played Keith the accountant, say he had to keep rotating between takes to avoid revealing previous bite marks, as he was getting through so many of them on camera?",answer:"Scotch egg",accepted:["Scotch egg","Scotch eggs","A Scotch egg"]},{id:"tim-degree",prompt:"During sales rep Tim's appraisal with Brent, he says that he wants eventually to return to university to do a degree in what subject?",answer:"Psychology",accepted:["Psychology","Psych","Psychology degree"]},{id:"dawn-lee-state",prompt:"When the former receptionist Dawn and her fiancé Lee first appear in the Christmas special, they're living with Lee's sister in which US state?",answer:"Florida",accepted:["Florida","Florida, USA"]},{id:"demarcation",prompt:"In the opening episode, during an argument with Tim over his work spilling onto his desk space, what term does Gareth describe as being one word, two syllables?",answer:"Demarcation",accepted:["Demarcation","Demarkation"]},{id:"brent-third",prompt:"When speaking to the new temp, Ricky Howard, Brent says that he's created an atmosphere where he's a friend first, and a boss second, and probably what third?",answer:"Entertainer",accepted:["Entertainer","An entertainer","Entertainer third"]},{id:"brent-band",prompt:"At an in-house training session, Brent tells the staff that he used to be a singer-songwriter in a rock band with what name?",answer:"Foregone Conclusion",accepted:["Foregone Conclusion","A Foregone Conclusion","Forgone Conclusion"]},{id:"cricketer",prompt:"Which former England cricketer does Brent call a maverick and say has influenced him to not be orthodox or live by the rules?",answer:"Ian Botham",accepted:["Ian Botham","Sir Ian Botham","Botham","Beefy","Sir Beefy"]}]},$=/^(?:(?:the\s+)?answer\s+is|i\s+think(?:\s+(?:it\s+is|its|it\s+s))?|it\s+is|it\s+was|its)\s+/,S=new Set(["a","an","the"]);function T(s){return s.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/&/g," and ").replace(/['’`]/g,"").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")}function z(s){let e=T(s),t=!0;for(;t;){t=!1;const r=e.match($);r!==null&&(e=e.slice(r[0].length).trim(),t=!0)}return e}function f(s){const e=z(s).split(" ").filter(Boolean);for(;e.length>1&&S.has(e[0]);)e.shift();return e.join(" ")}function x(s,e){if(s===e)return 0;if(s.length===0)return e.length;if(e.length===0)return s.length;let t=Array.from({length:e.length+1},(r,n)=>n);for(let r=1;r<=s.length;r+=1){const n=new Array(e.length+1);n[0]=r;for(let i=1;i<=e.length;i+=1){const a=t[i-1]+(s[r-1]===e[i-1]?0:1);n[i]=Math.min(t[i]+1,n[i-1]+1,a)}t=n}return t[e.length]}function g(s,e){if(s===e)return!0;if(s.length<4||e.length<4)return!1;const t=Math.max(s.length,e.length);return 1-x(s,e)/t>=.8}function A(s,e){return s===e?!0:s.length<4||e.length<4?!1:s.startsWith(e)||e.startsWith(s)?!0:g(s,e)}function m(s,e){if(s.length===0||s.length>e.length)return!1;const t=new Set;for(const r of s){const n=e.findIndex((i,a)=>!t.has(a)&&A(r,i));if(n===-1)return!1;t.add(n)}return!0}function B(s){return s.some(e=>e.length>=4)?!0:s.length>=2&&s.join("").length>=4}function C(s,e){const t=f(e);if(t.length===0)return!1;const r=t.split(" "),n=t.replaceAll(" ",""),i=[s.answer,...s.accepted].map(f).filter(a=>a.length>0);for(const a of i){if(t===a||n===a.replaceAll(" ","")||g(t,a))return!0;const o=a.split(" ");if(B(r)&&(m(r,o)||m(o,r)))return!0}return!1}function E(){return{screen:"intro",index:0,answers:[]}}function F(){return{screen:"question",index:0,answers:[]}}function h(s,e){return e.screen==="intro"||e.screen==="summary"?null:s.questions[e.index]??null}function w(s){return s.answers[s.answers.length-1]??null}function L(s,e,t){if(e.screen!=="question")throw new Error("Answers can only be submitted on a question");const r=h(s,e);if(r===null)throw new Error("No question is active");const n=t.trim(),i=n.length===0,a=!i&&C(r,n),o={questionId:r.id,response:n,correct:a,passed:i,overridden:!1};return{state:{...e,screen:"feedback",answers:[...e.answers,o]},record:o}}function M(s){if(s.screen!=="feedback")return s;const e=w(s);if(e===null||e.correct||e.passed)return s;const t=s.answers.slice();return t[t.length-1]={...e,correct:!0,overridden:!0},{...s,answers:t}}function P(s,e){if(e.screen!=="feedback")throw new Error("Next is only available from feedback");return e.index+1>=s.questions.length?{...e,screen:"summary"}:{...e,screen:"question",index:e.index+1}}function p(s){return s.answers.filter(e=>e.correct).length}function I(s,e){return{score:p(e),total:s.questions.length,records:e.answers}}const u=[{minRatio:1,tier:{title:"World's Best Boss",line:"Perfect. You've completed it, mate."}},{minRatio:.8,tier:{title:"Quiz Night Champion",line:"A Wernham Hogg masterclass. The black chair suits you."}},{minRatio:.6,tier:{title:"Regional Manager Material",line:"A solid round. One more rewatch and the trophy is yours."}},{minRatio:.4,tier:{title:"Office Junior",line:"You know your way around Wernham Hogg, but there's room to grow."}},{minRatio:0,tier:{title:"Work Experience",line:"Time for a rewatch of the Christmas specials."}}];function D(s,e){if(e<=0)return u[u.length-1].tier;const t=s/e;return(u.find(n=>t>=n.minRatio)??u[u.length-1]).tier}function N(s,e,t,r){return s>e?{text:`You beat ${t}'s ${e}/${r} in the black chair.`,tone:"win"}:s===e?{text:`You matched ${t}'s ${e}/${r} in the black chair.`,tone:"even"}:{text:`${t} scored ${e}/${r} in the black chair.`,tone:"loss"}}const b="big-quiz:the-office:best";function c(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}function Q(){try{const s=window.localStorage.getItem(b);if(s===null)return null;const e=Number.parseInt(s,10);return Number.isFinite(e)?e:null}catch{return null}}function R(s){try{window.localStorage.setItem(b,String(s))}catch{}}class O{root;quiz=q;state=E();bestScore=Q();newBest=!1;previousScreen=null;focusTarget=null;constructor(e){this.root=e,this.root.addEventListener("click",this.handleClick),this.root.addEventListener("submit",this.handleSubmit),window.addEventListener("keydown",this.handleKeyDown),this.render()}handleClick=e=>{const t=e.target;if(!(t instanceof Element))return;const r=t.closest("[data-action]");if(r!==null)switch(r.dataset.action){case"start":case"restart":this.state=F(),this.newBest=!1,this.focusTarget="input",this.render();break;case"pass":this.state.screen==="question"&&this.submit("");break;case"override":this.state=M(this.state),this.focusTarget="feedback",this.render();break;case"next":this.advance();break}};handleSubmit=e=>{const t=e.target;if(!(t instanceof HTMLFormElement)||t.dataset.form!=="answer")return;e.preventDefault();const r=t.querySelector("#answer-input");if(r!==null){if(r.value.trim().length===0){r.focus();return}this.submit(r.value)}};handleKeyDown=e=>{if(e.key!=="Enter"||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||this.state.screen!=="feedback")return;const t=e.target;t instanceof Element&&t.closest("button, a, input, textarea, select")!==null||(e.preventDefault(),this.advance())};submit(e){const t=L(this.quiz,this.state,e);this.state=t.state,this.focusTarget="feedback",this.render()}advance(){if(this.state.screen!=="feedback")return;const e=P(this.quiz,this.state);if(this.state=e,e.screen==="summary"){const t=p(e);this.bestScore===null||t>this.bestScore?(this.bestScore=t,this.newBest=!0,R(t)):this.newBest=!1,this.focusTarget="summary"}else this.focusTarget="input";this.render()}render(){const e=this.previousScreen;let t="";switch(this.state.screen){case"intro":t=this.renderIntro();break;case"question":t=this.renderQuestion();break;case"feedback":t=this.renderFeedback();break;case"summary":t=this.renderSummary();break}this.root.innerHTML=`
      <div class="app-shell">
        <div class="backdrop" aria-hidden="true"></div>
        <header class="topbar">
          <div class="brand" aria-label="Big Quiz">
            <span class="brand-mark" aria-hidden="true">BQ</span>
            <span class="brand-name">Big Quiz</span>
          </div>
          <a class="topbar-link" href="/games/">All games</a>
        </header>
        <main class="stage">${t}</main>
      </div>
    `,this.previousScreen=this.state.screen,e!==null&&e!==this.state.screen&&window.scrollTo(0,0),this.applyFocus()}applyFocus(){const e=this.focusTarget;if(this.focusTarget=null,e!==null){if(e==="input"){const t=this.root.querySelector("#answer-input"),r=window.matchMedia("(hover: hover) and (pointer: fine)").matches;if(t!==null&&r){t.focus({preventScroll:!0});return}this.root.querySelector("#question-heading")?.focus({preventScroll:!0});return}if(e==="feedback"){this.root.querySelector("#feedback-heading")?.focus({preventScroll:!0});return}if(e==="summary"){this.root.querySelector("#summary-heading")?.focus({preventScroll:!0});return}e==="start"&&this.root.querySelector('[data-action="start"]')?.focus({preventScroll:!0})}}renderHud(e){const t=this.quiz.questions.length,r=p(this.state);return`
      <div class="hud">
        <span class="hud-label">Question <strong>${e}</strong> of ${t}</span>
        <span class="hud-score">${r} ${r===1?"point":"points"}</span>
      </div>
      ${this.renderProgress()}
    `}renderProgress(){const e=this.quiz.questions.length,t=this.state.answers.length,r=this.quiz.questions.map((n,i)=>{const a=this.state.answers[i];return a!==void 0?`<span class="seg ${a.correct?"is-correct":"is-wrong"}"></span>`:i===this.state.index&&this.state.screen==="question"?'<span class="seg is-current"></span>':'<span class="seg"></span>'}).join("");return`
      <div
        class="progress"
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin="0"
        aria-valuemax="${e}"
        aria-valuenow="${t}"
      >${r}</div>
    `}renderIntro(){const e=this.quiz.questions.length,t=this.bestScore===null?"—":`${Math.min(this.bestScore,e)}/${e}`;return`
      <section class="card intro-card" aria-labelledby="intro-title">
        <p class="eyebrow">Specialist subject</p>
        <h1 id="intro-title" class="hero-title">The <em>Office</em></h1>
        <p class="lede">
          Ten questions on Wernham Hogg's finest, as put to
          <strong>${c(this.quiz.expertName)}</strong>
          in the 2026 Celebrity Mastermind Christmas special.
        </p>
        <dl class="facts">
          <div>
            <dt>Questions</dt>
            <dd>${e}</dd>
          </div>
          <div>
            <dt>Jimi's score</dt>
            <dd>${this.quiz.expertScore}/${e}</dd>
          </div>
          <div>
            <dt>Your best</dt>
            <dd>${t}</dd>
          </div>
        </dl>
        <button type="button" class="btn btn-primary btn-block" data-action="start">
          Take the chair
        </button>
        <p class="small-print">
          Free-text answers — don't worry about capitals or exact spelling. Close enough counts.
        </p>
        <p class="source">${c(this.quiz.source)}</p>
      </section>
    `}renderQuestion(){const e=h(this.quiz,this.state);if(e===null)return"";const t=e.prompt.length>165?" is-long":"";return`
      <section class="card question-card" aria-labelledby="question-heading">
        ${this.renderHud(this.state.index+1)}
        <h2
          id="question-heading"
          class="question-text${t}"
          tabindex="-1"
        >${c(e.prompt)}</h2>
        <form class="answer-form" data-form="answer">
          <label class="input-label" for="answer-input">Your answer</label>
          <input
            id="answer-input"
            class="answer-input"
            name="answer"
            type="text"
            required
            autocomplete="off"
            autocapitalize="words"
            autocorrect="off"
            spellcheck="false"
            enterkeyhint="send"
            maxlength="120"
            placeholder="Type it here…"
            aria-describedby="answer-hint"
          />
          <p id="answer-hint" class="input-hint">
            Capitals, spelling and punctuation are forgiven.
          </p>
          <div class="actions">
            <button type="submit" class="btn btn-primary btn-grow">Lock it in</button>
            <button type="button" class="btn btn-ghost" data-action="pass">Pass</button>
          </div>
        </form>
      </section>
    `}renderFeedback(){const e=h(this.quiz,this.state),t=w(this.state);if(e===null||t===null)return"";const r=this.state.index+1>=this.quiz.questions.length,n=t.correct?"is-correct":t.passed?"is-passed":"is-wrong",i=t.correct?t.overridden?"Counted":"Correct":t.passed?"Passed":"Not quite",a=t.correct?"✓":t.passed?"–":"✕",o=t.passed?"<em>Passed</em>":c(t.response),d=t.correct?" is-correct":t.passed?" is-passed":" is-wrong",l=!t.correct&&!t.passed?`<button type="button" class="override-link" data-action="override">
            That was right, actually — count it
          </button>`:"";return`
      <section class="card feedback-card ${n}" aria-labelledby="feedback-heading">
        ${this.renderHud(this.state.index+1)}
        <div class="verdict-row">
          <span class="verdict-icon" aria-hidden="true">${a}</span>
          <h2 id="feedback-heading" class="verdict-title" tabindex="-1">${i}</h2>
        </div>
        <p class="question-recap">${c(e.prompt)}</p>
        <dl class="answer-compare">
          <div class="compare-row${d}">
            <dt>Your answer</dt>
            <dd>${o}</dd>
          </div>
          <div class="compare-row is-correct">
            <dt>The answer</dt>
            <dd>${c(e.answer)}</dd>
          </div>
        </dl>
        ${l}
        <div class="actions">
          <button type="button" class="btn btn-primary btn-block" data-action="next">
            ${r?"See my score":"Next question"}
          </button>
        </div>
      </section>
    `}renderSummary(){const e=I(this.quiz,this.state),t=D(e.score,e.total),r=N(e.score,this.quiz.expertScore,this.quiz.expertName,e.total),n=e.total===0?0:Math.round(e.score/e.total*100),i=this.newBest?'<p class="best-badge">New personal best</p>':"",a=e.records.map((o,d)=>{const l=this.quiz.questions[d];if(l===void 0)return"";const v=!o.correct||o.overridden||o.passed,k=o.passed?"Passed":o.response.length>0?o.response:"No answer";return`
          <li class="breakdown-item ${o.correct?"is-correct":"is-wrong"}">
            <span class="mark" aria-hidden="true">${o.correct?"✓":"✕"}</span>
            <div class="breakdown-body">
              <p class="breakdown-question">${d+1}. ${c(l.prompt)}</p>
              <p class="breakdown-answer breakdown-yours">
                <span class="lbl">You</span>${c(k)}
              </p>
              ${v?`<p class="breakdown-answer breakdown-correct">
                      <span class="lbl">Answer</span>${c(l.answer)}
                    </p>`:""}
            </div>
          </li>
        `}).join("");return`
      <section class="card summary-card" aria-labelledby="summary-heading">
        <p class="eyebrow">Quiz complete</p>
        <div
          class="score-ring"
          style="--pct: ${n}%"
          role="img"
          aria-label="Score: ${e.score} out of ${e.total}"
        >
          <div class="score-ring-inner">
            <span class="score-number">${e.score}</span>
            <span class="score-total">/ ${e.total}</span>
          </div>
        </div>
        <h1 id="summary-heading" class="tier-title" tabindex="-1">
          ${c(t.title)}
        </h1>
        <p class="tier-line">${c(t.line)}</p>
        <p class="compare-line is-${r.tone}">${c(r.text)}</p>
        ${i}
        <ol class="breakdown" aria-label="Answer breakdown">${a}</ol>
        <div class="actions actions-stack">
          <button type="button" class="btn btn-primary btn-block" data-action="restart">
            Play again
          </button>
          <a class="btn btn-ghost btn-block" href="/games/">Back to games</a>
        </div>
        <p class="source">${c(this.quiz.source)}</p>
      </section>
    `}}const y=document.querySelector("#app");if(y===null)throw new Error("Missing #app mount point");new O(y);
