
'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const page = document.body.dataset.page;
const home = page === 'index' ? '' : 'index.html';
const main = $('#inhalt');
const version = '18.12.2026';
const icons = {
  arrow:'M4 12h16m-7-7 7 7-7 7',
  back:'M20 12H4m7-7-7 7 7 7',
  down:'M12 3v17m-7-7 7 7 7-7',
  external:'M5 19 19 5M6 5h13v13',
  chevron:'M6 9l6 6 6-6',
  plus:'M4 12h16M12 4v16', minus:'M4 12h16', menu:'M2 7h20M2 17h20', close:'M5 5l14 14m0-14L5 19',
  check:'m4 12 5 5L20 6',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0zm-2 5.5 5 5',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zm-10 5v-6h-1m1-4v.4',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
  home:'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
  building:'M2 21h20M4 21V4h10v17m0-12h6v12M8 8h2m-2 4h2m-2 4h2',
  bus:'M5 18V5q0-2 7-2t7 2v13H5Zm0-6h14M5 7h14M7 18v3m10-3v3M8 15h1m6 0h1M2 9v3m20-3v3',
  case:'M3 7h18v13H3zM8 7V4h8v3M3 11q9 4 18 0m-9 1v3',
  book:'M12 6q-4-3-10-2v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15',
  radio:'M9 8a6 6 0 0 0 0 8m6-8a6 6 0 0 1 0 8M6 4a10 10 0 0 0 0 16M18 4a10 10 0 0 1 0 16M10.5 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0z',
  tool:'M21 7a6 6 0 0 1-8 7L6.5 20.5a2.1 2.1 0 0 1-3-3L10 11a6 6 0 0 1 7-8l-4 4 4 4z',
  vote:'M3 13v8h18v-8M2 13h20M6 8l7-6 6 6-5 5H10Z',
  parliament:'M2 9h20L12 3 2 9ZM3 21h18M5 12v6m5-6v6m4-6v6m5-6v6',
  chart:'M5 21v-8m7 8V3m7 18V9',
  copy:'M8 8h12v13H8zM4 16V3h12',
  download:'M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6'
};
const ico = (name, size=20) => `<svg aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
const brand = `<a class="brand" href="index.html" aria-label="Direktstimme – Startseite"><img src="zeichen.svg" width="38" height="35" alt="">Direktstimme</a>`;
const options = {ja:'Ja', nein:'Nein', enthaltung:'Enthaltung', unentschlossen:'Unentschlossen'};
const keys = Object.keys(options);
const categories = [...new Set(THEMEN.map(t=>t.category))].sort((a,b)=>a.localeCompare(b,'de'));
const categoryOptions = categories.map(name=>`<option>${name}</option>`).join('');
const returnLink = `<a class="back" href="index.html#abstimmungen">${ico('back',17)} Alle Abstimmungen</a>`;
const notice = `<div class="notice">${ico('info',17)}<span>Unverbindliche Demo · Keine amtliche Abstimmung. Ergebnisse sind nicht repräsentativ.</span></div>`;
const url = t=>`abstimmung.html?id=${encodeURIComponent(t.id)}`;
const source = ([title,path])=>`<a class="source" href="https://www.parlament.gv.at/${path}" target="_blank" rel="noopener noreferrer">${title} ${ico('external',16)}</a>`;

// Die Demo trennt Sitzungsdaten und synthetische Ergebnisse vom Inhalt.
const store = {
  key(id){return 'direktstimme_v2_'+id;},
  get(id){
    try{
      const answer = sessionStorage.getItem(this.key(id));
      return keys.includes(answer) ? answer : null;
    } catch {return null;}
  },
  set(id,answer){
    try{
      if (answer === null) sessionStorage.removeItem(this.key(id));
      else if(keys.includes(answer)) sessionStorage.setItem(this.key(id),answer);
      else return false;
      return this.get(id) === answer;
    } catch {return false;}
  },
  result(topic,answer){
    if (!keys.includes(answer)) return null;
    const counts = keys.map((k,i)=>topic.demo[i]+Number(k===answer));
    return { counts, total:counts.reduce((sum,n)=>sum+n,0) };
  }
};
function frame(){
  $('#kopf').innerHTML=`<div class="wrap top">${brand}
    <nav id="nav" aria-label="Hauptnavigation">
      <a href="${home}#abstimmungen">Abstimmungen</a>
      <a href="${home}#meine-stimmen">Meine Stimmen</a>
      <a href="impressum.html">Über Direktstimme</a>
    </nav>
    <a class="btn outline suggest" title="Thema vorschlagen" aria-label="Thema vorschlagen" href="vorschlagen.html">${ico('plus',18)} Thema vorschlagen</a>
    <button class="mobile" type="button" aria-controls="nav" aria-expanded="false" aria-label="Menü öffnen">${ico('menu',24)}</button>
  </div>`;
  const toggle = $('.mobile');
  const menu = open=>{
    $('#nav').classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');
    toggle.innerHTML=ico(open?'close':'menu',24);
  };
  toggle.onclick=()=>{
    const open=toggle.getAttribute('aria-expanded')!=='true';
    menu(open);
    if(open) $('#nav a').focus({preventScroll:true});
  };
  $('#kopf').addEventListener('focusout',e=>{
    if(e.relatedTarget && !$('#kopf').contains(e.relatedTarget)) menu(false);
  });
  $('#nav').onclick=()=>menu(false);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && $('#nav').classList.contains('open')) {menu(false); toggle.focus();}
  });
  document.addEventListener('click',e=>{if(!e.composedPath().includes($('#kopf')) && $('#nav').classList.contains('open')) menu(false);});
  $('#fuss').innerHTML=`<div class="wrap bottom">${brand}
    <nav aria-label="Fußzeile"><a href="impressum.html#methodik">Methodik</a><a href="impressum.html#transparenz">Transparenz</a><a href="impressum.html#impressum">Impressum</a><a href="impressum.html#datenschutz">Datenschutz</a></nav></div>
    <div class="wrap footer-note">Unabhängiges Beteiligungsexperiment in Österreich · Unverbindliche Demo mit simulierten Ergebnissen</div>`;
}
function listing(){
  main.innerHTML=`<section class="wrap hero" aria-labelledby="headline">
    <div class="intro">
      <div class="eyebrow"><span class="flag" aria-hidden="true"></span> Unabhängig &amp; überparteilich</div>
      <h1 id="headline">Deine Stimme.<br><em>Dein Österreich.</em></h1>
      <p>Stimme über politische Fragen ab und vergleiche deine Position mit den Entscheidungen des Nationalrats.</p>
      <div class="actions"><a href="#abstimmungen" class="btn primary">Jetzt abstimmen ${ico('down',18)}</a><a class="text-link" href="impressum.html#ablauf">So funktioniert’s ${ico('arrow',17)}</a></div>
    </div>
    <img class="parliament" src="parlament.svg" alt="" width="760" height="460">
  </section>
  <section class="catalog" id="abstimmungen" aria-labelledby="listTitle">
    <div class="wrap">
      <div class="tools">
        <h2 id="listTitle" tabindex="-1">Abstimmungen</h2>
        <div class="filters" role="search" aria-label="Abstimmungen durchsuchen">
          <label class="search">${ico('search',19)}<input type="search" autocomplete="off" placeholder="Thema suchen" aria-label="Thema suchen"></label>
          <label class="select"><select id="category" aria-label="Kategorie"><option value="">Alle Kategorien</option>${categoryOptions}</select>${ico('chevron',16)}</label>
          <label class="select"><select id="status" aria-label="Abstimmungsstatus"><option value="">Alle Status</option><option value="open">Noch offen</option><option value="voted">Abgestimmt</option><option value="nr">Mit Vergleich</option><option value="pending">Entwurf</option></select>${ico('chevron',16)}</label>
        </div>
      </div>
      <div class="ribbon">${notice}<span id="counter" role="status"></span></div>
      <div id="rows"></div>
      <div class="no-topic"><div><h3>Welches Thema fehlt dir?</h3><p>Formuliere deine eigene Abstimmungsfrage.</p></div><a class="btn outline" href="vorschlagen.html">${ico('plus',18)} Thema vorschlagen</a></div>
    </div>
  </section>`;
  const search = $('.search input'), category = $('#category'), status = $('#status');
  const clean = text=>text.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss');
  function filter(){
    const terms=clean(search.value.trim()).split(/\s+/);
    const matches=THEMEN.filter(t=>{
      const voted=!!store.get(t.id);
      const full=clean([t.title,t.summary,t.category,t.type,t.nr?.subject].join(' '));
      return (!category.value || category.value===t.category) && terms.every(s=>full.includes(s))
        && ({'':true,open:!voted,voted,nr:!!t.nr,pending:!t.nr})[status.value];
    });
    const mine=status.value==='voted';
    $('#listTitle').textContent=mine?'Meine Stimmen':'Abstimmungen';
    $('#counter').textContent=matches.length===1?'1 Thema':`${matches.length} Themen`;
    $('#rows').innerHTML=matches.map(t=>{
      const voted=!!store.get(t.id);
      return `<a class="row" href="${url(t)}">
        <span class="badge">${ico(t.icon,25)}</span>
        <div class="topic"><div class="meta"><span>${t.category}</span><b>·</b>${t.type}${voted?`<span class="done">${ico('check',15)} Abgestimmt</span>`:''}</div>
        <h3>${t.title}</h3></div>
        <span class="row-action">${voted?'Ergebnis':'Abstimmen'} ${ico('arrow',19)}</span>
      </a>`;
    }).join('') || `<div class="empty"><h3>${mine && !category.value && !search.value?'In diesem Tab hast du noch nicht abgestimmt.':'Keine passenden Themen gefunden.'}</h3><button class="btn outline" id="reset">Alle Themen anzeigen</button></div>`;
    if($('#reset')) $('#reset').onclick=()=>{clearFilters(); history.replaceState(null,'','#abstimmungen'); $('#listTitle').focus();};
  }
  function clearFilters(mine=false){
    search.value='';category.value='';status.value=mine?'voted':'';filter();
  }
  function navigate(){
    const hash=location.hash;
    if(hash==='#meine-stimmen'||hash==='#abstimmungen'){
      clearFilters(hash==='#meine-stimmen');
      $('#listTitle').focus({preventScroll:true});
      $('#abstimmungen').scrollIntoView();
    }
  }
  $('input[type=search]').oninput=filter;
  category.onchange=filter;
  status.onchange=()=>{
    history.replaceState(null,'',status.value==='voted'?'#meine-stimmen':'#abstimmungen');
    filter();
  };
  document.addEventListener('click',e=>{
    const a=e.target.closest('a');
    if(a?.hash && a.hash===location.hash && a.pathname===location.pathname) navigate();
  });
  addEventListener('hashchange',navigate);
  addEventListener('pageshow',filter);
  filter();navigate();
}

function detail(){
  const id=new URLSearchParams(location.search).get('id');
  const t=THEMEN.find(topic=>topic.id===id);
  if(!t){
    main.innerHTML=`<div class="wrap inside"><h1>Thema nicht gefunden</h1><p>Für diesen Link ist keine Abstimmung verfügbar.</p>${returnLink}</div>`;
    return;
  }
  document.title=t.title+' – Direktstimme';
  const side=(title,icon,items)=>`<section class="viewpoint"><h3>${ico(icon,19)}${title}</h3><ul>${items.map(s=>`<li>${s}</li>`).join('')}</ul></section>`;
  main.innerHTML=`<div class="wrap inside">${returnLink}
    <div class="columns">
      <article class="story">
        <div class="eyebrow">${ico(t.icon,19)} ${t.category} <b>·</b> ${t.type}</div>
        <h1>${t.title}</h1>
        <p class="lead">${t.summary}</p>
        <div class="debate">${side('Dafür','plus',t.pro)}${side('Dagegen','minus',t.con)}</div>
        <div class="references"><h3>Quellen &amp; Hintergrund</h3>
          <p>Parlament Österreich · Stand ${version}. Externe Seiten können den Ausgang vorwegnehmen.</p>
          ${t.sources.map(source).join('')}
        </div>
      </article>
      <aside class="paper" id="stimme" tabindex="-1" aria-label="Deine Abstimmung"></aside>
    </div></div>`;
  const panel=$('#stimme');
  function ballot(previous){
    panel.innerHTML=`<div class="kicker">${ico('vote',20)} Unverbindliche Demo</div>
      <h2>${previous?'Stimme ändern':'Deine Stimme'}</h2>
      <form id="ballot">
        <fieldset><legend>Wie entscheidest du?</legend>
        ${keys.map(key=>`<label class="choice"><input required type="radio" name="vote" value="${key}" ${key===previous?'checked':''}><span>${options[key]}</span></label>`).join('')}
        </fieldset>
        <p class="fine">${ico('lock',16)}<span>Deine Auswahl bleibt in diesem Tab. Danach siehst du die simulierte Verteilung und den Stand im Nationalrat.</span></p>
        <button class="btn primary wide" type="submit">${previous?'Änderung speichern':'Stimme abgeben'} ${ico('arrow',18)}</button>
        ${previous?'<button class="plain" id="cancel" type="button">Abbrechen</button>':''}
      </form>`;
    $('#ballot').onsubmit=e=>{
      e.preventDefault();
      const answer=new FormData(e.target).get('vote');
      if(!keys.includes(answer))return;
      results(answer,store.set(id,answer));reveal();
    };
    if(previous) $('#cancel').onclick=()=>{results(previous,store.get(id)===previous);reveal();};
  }
  function reveal(){
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
  }
  function results(answer,persisted){
    const data=store.result(t,answer);
    if(!data) return ballot();
    const [yes,no]=data.counts;
    const tally=yes===no ? 'Gleich viele Ja- und Nein-Stimmen' : (yes>no ? 'Mehr Ja als Nein' : 'Mehr Nein als Ja');
    const recorded=answer==='ja'||answer==='nein';
    const compare=t.nr && recorded ? ((answer==='ja')===t.nr.yes
      ? 'Deine Antwort entspricht der Richtung des Beschlusses.'
      : 'Deine Antwort weicht von der Entscheidung ab.')
      : 'Deine Antwort wird keiner Seite zugeordnet.';
    panel.innerHTML=`<div class="kicker">${ico('check',19)} Deine Stimme · ${options[answer]}</div>
      ${persisted?'':'<p class="warning" role="alert">Tabspeicher nicht verfügbar. Deine Stimme gilt nur für diese Ansicht.</p>'}
      <h2>Demo-Ergebnis</h2>
      <p class="muted small">${data.total-1} simulierte Stimmen und deine Auswahl. Keine echte Umfrage.</p>
      <div class="switch" role="group" aria-label="Ergebnisanzeige">
        <button aria-pressed="true" id="percent">Prozent</button><button aria-pressed="false" id="numbers">Anzahl</button>
      </div>
      <div id="chart" aria-live="polite"></div>
      <div class="sum"><span>Gesamt inkl. Demo</span><strong>${data.total}</strong></div>
      <section class="decision"><h3>${ico('parliament',21)}Nationalrat</h3>
        ${t.nr?`<p class="ruling"><strong>${t.nr.yes?'Angenommen':'Abgelehnt'}</strong> · ${t.nr.date}</p>
        <p><strong>${t.nr.subject}</strong></p><p>${t.nr.detail}</p>
        <div class="comparison"><p><strong>Demo</strong> · ${tally}</p><p><strong>Du</strong> · ${options[answer]}</p><p>${compare}</p></div>`:`<p><strong>Entwurf · ${version}</strong></p><p>${t.pending}</p>`}
        ${source([t.nr?'Entscheidung nachlesen':'Verfahrensstand prüfen',t.sources[0][1]])}
      </section>
      <div class="edit-actions"><button class="text-link" id="edit">Stimme ändern</button><button class="text-link" id="erase">Löschen</button></div>
      <div id="confirm"></div>
      <a class="btn outline wide" href="index.html#abstimmungen">Weitere Themen ${ico('arrow',18)}</a>`;
    function chart(percent){
      $('#numbers').setAttribute('aria-pressed',String(!percent));
      $('#percent').setAttribute('aria-pressed',String(percent));
      $('#chart').innerHTML=keys.map((k,i)=>{
        const value=data.counts[i],share=value*100/data.total;
        const text=percent?share.toLocaleString('de-AT',{minimumFractionDigits:1,maximumFractionDigits:1})+' %':value;
        return `<div class="chart-row${k===answer?' selected':''}"><div><span>${options[k]} ${k===answer?ico('check',14):''}</span><strong>${text}</strong></div><div class="track" aria-hidden="true"><div style="width:${share}%"></div></div></div>`;
      }).join('');
    }
    chart(true); $('#numbers').onclick=()=>chart(false);$('#percent').onclick=()=>chart(true);
    $('#edit').onclick=()=>{ballot(answer);reveal();};
    $('#erase').onclick=()=>{
      $('#confirm').innerHTML='<p>Stimme aus diesem Tab löschen?</p><div class="edit-actions"><button class="text-link" id="yes">Ja, löschen</button><button class="text-link" id="no">Abbrechen</button></div>';
      $('#no').focus();
      $('#no').onclick=()=>{$('#confirm').replaceChildren();$('#erase').focus();};
      $('#yes').onclick=()=>{
        if(persisted && !store.set(id,null)){$('#confirm').textContent='Löschen nicht möglich. Prüfe deinen Browserspeicher.';return;}
        ballot();reveal();
      };
    };
  }
  function restore(){const answer=store.get(id);if(answer)results(answer,true);else ballot();}
  restore();addEventListener('pageshow',e=>{if(e.persisted)restore();});
}
function suggest(){
  main.innerHTML=`<section class="wrap inside narrow">${returnLink}
    <h1>Thema vorschlagen</h1>
    <p class="lead">Welche Frage möchtest du zur Diskussion stellen? Erstelle einen Entwurf zum Kopieren oder Herunterladen. In der Demo wird nichts verschickt.</p>
    <form class="draft" id="suggestForm">
      <label>Kategorie<select id="cat" required><option value="">Bitte wählen</option>${categoryOptions}<option>Sonstiges</option></select></label>
      <label>Abstimmungsfrage<textarea id="question" rows="2" maxlength="240" required placeholder="Soll …?"></textarea></label>
      <label>Worum geht es?<textarea id="reason" rows="4" maxlength="1800" required placeholder="Beschreibe die mögliche Änderung und wen sie betrifft."></textarea></label>
      <label>Quelle (optional)<input type="url" pattern="https?://.+" id="sources" placeholder="https://" maxlength="1000"></label>
      <p class="muted small">Formuliere eine einzelne Ja-Nein-Frage und vermeide persönliche Angaben.</p>
      <button class="btn primary">Entwurf erstellen ${ico('arrow',17)}</button>
    </form>
    <div class="paper preview" id="draftBox" tabindex="-1" hidden>
      <h2>Dein Entwurf</h2><pre id="draftText"></pre>
      <div class="actions"><button type="button" class="btn dark" id="copy">${ico('copy',17)} Kopieren</button>
      <a class="btn outline" id="download" download="Direktstimme-Thema.txt">${ico('download',17)} Als Text speichern</a></div>
      <p role="status" id="msg"></p>
    </div></section>`;
  let objectUrl;
  const form=$('#suggestForm'),box=$('#draftBox');
  form.oninput=e=>{e.target.setCustomValidity('');box.hidden=true;};
  form.onsubmit=e=>{
    e.preventDefault();
    for(const field of form.querySelectorAll('textarea')){
      if(!field.value.trim()){field.setCustomValidity('Bitte gib einen Text ein.');field.reportValidity();return;}
    }
    const draft=['Direktstimme · Themenvorschlag','Kategorie: '+$('#cat').value,'',$('#question').value.trim(),'',$('#reason').value.trim(),'','Quelle: '+($('#sources').value.trim()||'Keine angegeben')].join('\n');
    $('#draftText').textContent=draft;
    $('#msg').textContent='';
    if(objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl=URL.createObjectURL(new Blob([draft],{type:'text/plain;charset=utf-8'}));
    $('#download').href=objectUrl;
    $('#copy').onclick=async()=>{
      try{await navigator.clipboard.writeText(draft);$('#msg').textContent='Entwurf kopiert.';}
      catch{const selection=window.getSelection();selection.selectAllChildren($('#draftText'));$('#msg').textContent='Text markiert. Nutze die Kopierfunktion deines Geräts.';}
    };
    box.hidden=false;box.focus();box.scrollIntoView({block:'nearest'});
  };
}
function about(){
  main.innerHTML=`<article class="wrap inside narrow about">${returnLink}
    <h1>Über Direktstimme</h1><p class="lead">Ein überparteiliches, privates Experiment zur politischen Beteiligung in Österreich. Deine Teilnahme hat keine rechtliche Wirkung.</p>
    <nav class="jump" aria-label="Auf dieser Seite"><a href="#ablauf">Ablauf</a><a href="#methodik">Methodik</a><a href="#transparenz">Transparenz</a><a href="#impressum">Impressum</a><a href="#datenschutz">Datenschutz</a></nav>
    <section id="ablauf"><h2>So funktioniert’s</h2>
      <ol><li><strong>Wähle ein Thema.</strong> Lies den Vorschlag und die Argumente beider Seiten. Die Quellen führen zu den Originalunterlagen des Parlaments.</li>
      <li><strong>Stimme ab.</strong> Ja und Nein beziehen sich auf die angezeigte Frage. Wenn deine Entscheidung noch offen ist, wähle „Unentschlossen“. Mit „Enthaltung“ beziehst du bewusst keine Position.</li>
      <li><strong>Vergleiche.</strong> Nach deiner Auswahl siehst du die simulierten Anteile sowie den dokumentierten Stand im Nationalrat. Unter „Meine Stimmen“ kannst du deine Antworten im aktuellen Tab aufrufen, ändern und löschen.</li></ol>
      <a class="btn primary" href="index.html#abstimmungen">Zu den Abstimmungen ${ico('arrow',18)}</a>
    </section>
    <section id="methodik"><h2>Methodik</h2>
      <p>Die vorgegebenen Beispielzahlen sind frei erfunden. Die Demo zählt pro Frage deine aktuelle Antwort hinzu. Beim Vergleich werden Ja und Nein gegenübergestellt, Enthaltungen und Unentschlossene bleiben separat sichtbar. Eine Änderung ersetzt deine vorige Auswahl. Es gibt keine zentrale Sammlung, keine Identitätsprüfung und keine repräsentative Stichprobe.</p>
      <p>Der Nenner für jeden Anteil enthält alle vier Antworten. Durch Rundung kann die Summe leicht von 100 % abweichen. Rot markiert ausschließlich deine Auswahl.</p>
      <p>Der Vergleich bezieht sich auf die Richtung des jeweiligen Antrags oder Gesetzes. Eine Abstimmung über ein Gesamtpaket lässt keine sicheren Schlüsse auf einzelne Bestimmungen zu. Bei Entwürfen ohne dokumentierten Beschluss entfällt der Vergleich.</p>
    </section>
    <section id="transparenz"><h2>Transparenz</h2>
      <p>Für diese Demo wurden beispielhafte Sachfragen zu öffentlich dokumentierten Vorhaben ausgewählt und vereinfacht formuliert. Die Argumente beschreiben mögliche Folgen. Sie sind weder Zitate noch Stellungnahmen des Parlaments.</p>
      <p>Quellenstand ${version}. Die Daten werden manuell gepflegt. Das Datum der jeweiligen Entscheidung und die Originalquellen findest du beim Thema.</p>
      ${source(['Offizielle Beteiligungsmöglichkeiten','beteiligen/stellung-nehmen'])}
    </section>
    <section id="impressum"><h2>Impressum</h2>
      <p>Direktstimme ist ein privater Prototyp und kein Angebot der Republik Österreich, des Parlaments oder einer Partei.</p>
      <p class="warning">Noch nicht für die Veröffentlichung freigegeben. Angaben zu Medieninhaber, Anschrift, Kontakt und Offenlegung stehen aus.</p>
    </section>
    <section id="datenschutz"><h2>Datenschutz</h2>
      <p>Die Demo speichert die Kennung der Frage und deine Antwort im Sitzungsspeicher deines Browsers (sessionStorage). Deine politische Auswahl wird nicht an einen Server übertragen. Sie bleibt im selben Tab beim Neuladen erhalten. Browser können Sitzungen wiederherstellen oder beim Duplizieren eines Tabs kopieren.</p>
      <p>Auf gemeinsam genutzten Geräten solltest du deine Auswahl vor dem Verlassen löschen. Die Schaltfläche entfernt auch lokale Stimmen der früheren Demo für Wohnen, Verkehr und Bildung auf derselben Website.</p>
      <button class="btn outline" id="wipe">Lokale Stimmen löschen</button><div id="wipeStatus" role="status"></div>
      <p>Themenentwürfe werden nur im Formular verarbeitet. Erst beim Kopieren oder Herunterladen gelangen sie in die Zwischenablage oder eine Datei. Die Demo setzt keine Analyse-Cookies und lädt keine externen Schriftarten.</p>
      <p>Beim Aufruf einer gehosteten Fassung können beim Hostinganbieter Verbindungsdaten anfallen. Für externe Links gelten die Hinweise der jeweiligen Zielseite. Die Angaben zum tatsächlichen Betrieb müssen vor Veröffentlichung ergänzt werden.</p>
    </section></article>`;
  $('#wipe').onclick=()=>{
    const result=$('#wipeStatus');
    result.innerHTML='<p>Alle Stimmen in diesem Tab und lokale Stimmen der alten Demo entfernen?</p><div class="edit-actions"><button class="text-link" id="removeAll">Alle löschen</button><button class="text-link" id="keep">Abbrechen</button></div>';
    $('#keep').focus();
    $('#keep').onclick=()=>{result.replaceChildren();$('#wipe').focus();};
    $('#removeAll').onclick=()=>{
      const removed=THEMEN.map(t=>store.set(t.id,null)).every(Boolean);
      let old=true;
      try{for(const id of ['leerstand','verkehr','bildung'])localStorage.removeItem('direktstimme_vote_'+id);}catch{old=false;}
      result.textContent=removed && old?'Lokale Stimmen gelöscht.':'Der Speicher war teilweise gesperrt. Bitte prüfe die Website-Daten deines Browsers.';
      $('#wipe').focus();
    };
  };
  if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
frame();
({index:listing, abstimmung:detail, vorschlagen:suggest, impressum:about})[page]();

