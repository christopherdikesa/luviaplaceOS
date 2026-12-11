/* LuviaOS workspace — faithful code implementation of the supplied agency UI boards.
   Replaces the legacy POS desktop shell while preserving its authenticated API and booking views. */
(() => {
  const $w = (s, r=document) => r.querySelector(s);
  const escW = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name, size=18) => typeof ic === 'function' ? ic(name,size) : '';
  const sections = [
    {title:'Bookings',items:[
      ['all-bookings','Toutes les réservations','historique','calendar'],
      ['new-booking','Nouvelle réservation','search/hotel','plus'],
      ['quotes','Devis','devis','fileText']
    ]},
    {title:'Services',items:[
      ['flights','Vols','search/flight','plane'],
      ['hotels','Hébergement','search/hotel','hotel'],
      ['experiences','Expériences','search/tour','compass'],
      ['transports','Transports','search/transfer','car']
    ]},
    {title:'CRM',items:[
      ['clients','Clients','clients','users'],
      ['leads','Leads','leads','target'],
      ['contacts','Contacts','clients','contact']
    ]},
    {title:'Communication',items:[
      ['inbox','Inbox / Messages','inbox','mail'],
      ['history','Historique','historique','history']
    ]},
    {title:'Pilotage',items:[
      ['finance','Finance & Analytics','finance','chart'],
      ['settings','Settings / Workspace','settings','settings']
    ]},
    {title:'Luvia Agent',items:[
      ['agent-overview','Vue d’ensemble','agent-overview','sparkles'],
      ['agent-tasks','Tâches & validations','agent-tasks','listChecks'],
      ['agent-automations','Automatisations','agent-automations','workflow'],
      ['agent-alerts','Alertes & surveillance','agent-alerts','bell'],
      ['agent-history','Activité & historique','agent-history','history'],
      ['agent-settings','Paramètres de l’agent','agent-settings','shieldCheck']
    ]}
  ];
  const navItems = sections.flatMap(s=>s.items);
  const activeRoute = () => (location.hash.replace(/^#\//,'').split('/')[0] || 'dashboard');
  const currentItem = () => {
    const route=location.hash.replace(/^#\//,'');
    return navItems.find(x=>x[2]===route || (x[2] && route.startsWith(x[2]+'/'))) || navItems.find(x=>x[2]===activeRoute());
  };
  function buildWorkspaceSide(){
    document.body.classList.add('os','luvia-workspace');
    const side=$w('#side'); if(!side)return;
    side.innerHTML=`
      <div class="lw-brand"><a href="#/dashboard"><img src="/pos/icon.svg" alt="LuviaOS"><span>luviaOS</span></a><span class="lw-brand-caption">AGENCY WORKSPACE</span></div>
      <nav class="lw-nav" aria-label="Navigation agence">
        <button class="lw-home" data-route="dashboard">${icon('dashboard',17)}<span>Dashboard</span></button>
        ${sections.map((s,i)=>`<section class="lw-group"><div class="lw-group-title">${s.title}</div>${s.items.map(it=>`<button class="lw-link" data-route="${it[2]}" data-key="${it[0]}">${icon(it[3],16)}<span>${it[1]}</span>${it[0]==='inbox'?'<i class="lw-count">3</i>':''}</button>`).join('')}</section>`).join('')}
      </nav>
      <div class="lw-sidebar-bottom"><div class="lw-plan"><b>LuviaOS Pro</b><span>Votre agence, à votre rythme.</span><button type="button" data-route="settings">Gérer l’espace ${icon('arrowRight',13)}</button></div>
        <div class="lw-user"><span class="lw-avatar">${escW((me.full_name||'?').slice(0,1).toUpperCase())}</span><span><b>${escW(me.full_name||'')}</b><small>${escW(me.organization_name||'')}</small></span><button id="lw-logout" aria-label="Se déconnecter">${icon('logout',16)}</button></div></div>`;
    side.onclick=e=>{
      const b=e.target.closest('[data-route]'); if(b){e.preventDefault();go(b.dataset.route);}
      if(e.target.closest('#lw-logout'))logout();
    };
    syncWorkspaceSide();
  }
  function buildWorkspaceTop(){
    const top=$w('#ostop'); if(!top)return;
    top.innerHTML=`
      <button class="lw-mobile-menu" id="lw-menu" aria-label="Ouvrir le menu">${icon('menu',19)}</button>
      <label class="lw-search">${icon('search',17)}<input id="lw-search-input" type="search" placeholder="Search bookings, clients, destinations..." autocomplete="off"><kbd>⌘ K</kbd></label>
      <div class="lw-top-actions"><button class="lw-primary" id="lw-new">${icon('plus',15)} Nouveau Voyage / Booking</button>
        <button class="lw-icon-btn" id="lw-alert" aria-label="Notifications">${icon('bell',18)}<i></i></button>
        <span class="lw-date">${new Date().toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'})}</span>
        <button class="lw-workspace-switch" id="lw-workspace"><span class="lw-avatar small">${escW((me.organization_name||'?').slice(0,1).toUpperCase())}</span><span><b>${escW(me.organization_name||'Agence')}</b><small>Agency workspace</small></span>${icon('chevronDown',14)}</button>
      </div>`;
    $w('#lw-menu').onclick=()=>document.body.classList.toggle('side-open');
    $w('#lw-new').onclick=()=>go('search/hotel');
    $w('#lw-alert').onclick=()=>go('agent-alerts');
    $w('#lw-workspace').onclick=()=>go('settings');
    $w('#lw-search-input').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim()){window.__osq=e.target.value.trim();go('historique');}};
  }
  function syncWorkspaceSide(){
    const route=location.hash.replace(/^#\//,'');
    const active=navItems.find(x=>route===x[2] || route.startsWith(x[2]+'/'));
    document.querySelectorAll('.lw-link,.lw-home').forEach(b=>b.classList.toggle('active',b.dataset.route===(active?.[2]||'dashboard')));
    document.body.classList.remove('side-open');
  }
  window.osInit=()=>{MODE='os';document.body.classList.add('os','luvia-workspace');buildWorkspaceSide();buildWorkspaceTop();const old=$w('.topbar');if(old)old.hidden=true;const dock=$w('#dock');if(dock)dock.hidden=true;const mode=$w('#modebtn');if(mode)mode.hidden=true;};
  window.osSync=()=>syncWorkspaceSide();

  const currency=(v,c='USD')=>{try{return new Intl.NumberFormat('fr-FR',{style:'currency',currency:c,maximumFractionDigits:0}).format(Number(v)||0)}catch{return (Number(v)||0).toLocaleString('fr-FR')+' '+c}};
  const dateLabel=v=>v?new Date(v).toLocaleDateString('fr-FR',{day:'2-digit',month:'short'}):'—';
  const pageHead=(eyebrow,title,sub,actions='')=>`<div class="lw-page-head"><div><span class="lw-eyebrow">${eyebrow}</span><h1>${title}</h1><p>${sub}</p></div><div class="lw-page-actions">${actions}</div></div>`;
  const card=(cls,html)=>`<section class="lw-card ${cls||''}">${html}</section>`;
  const emptyState=(title,desc,icn='inbox')=>`<div class="lw-empty"><span>${icon(icn,24)}</span><b>${title}</b><p>${desc}</p></div>`;
  const chart=(values)=>{
    const W=720,H=210,L=42,R=14,T=14,B=30,max=Math.max(1,...values),x=i=>L+i*(W-L-R)/Math.max(1,values.length-1),y=v=>T+(H-T-B)*(1-v/max);
    let d=values.map((v,i)=>(i?'L':'M')+x(i)+','+y(v)).join(' ');
    const area=d+` L${x(values.length-1)},${H-B} L${L},${H-B} Z`;
    return `<svg class="lw-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="lw-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e6a14b" stop-opacity=".32"/><stop offset="1" stop-color="#e6a14b" stop-opacity=".02"/></linearGradient></defs>${[0,.25,.5,.75,1].map(n=>`<line x1="${L}" x2="${W-R}" y1="${y(max*n)}" y2="${y(max*n)}" stroke="#edf0f4"/>`).join('')}<path d="${area}" fill="url(#lw-area)"/><path d="${d}" fill="none" stroke="#e89b42" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><path d="${values.map((v,i)=>(i?'L':'M')+x(i)+','+y(v)).join(' ')}" fill="none" stroke="#a64bd0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>${values.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="#a64bd0"/>`).join('')}<g class="lw-chart-labels">${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m,i)=>`<text x="${L+i*(W-L-R)/11}" y="${H-7}" text-anchor="middle">${m}</text>`).join('')}</g></svg>`;
  };
  VIEWS.dashboard=async v=>{
    v.classList.add('lw-dashboard');
    v.innerHTML=pageHead('AGENCE · VUE D’ENSEMBLE','Dashboard','Suivez les performances et les opérations de votre agence.','<button class="lw-outline" data-route="finance">Voir les rapports</button>')+`<div class="lw-kpis" id="lw-kpis">${Array.from({length:6},()=>'<div class="lw-kpi skeleton"></div>').join('')}</div><div class="lw-dashboard-grid"><div class="lw-card lw-sales-card"><div class="lw-card-head"><div><h2>Suivi des ventes & Performance</h2><p>Sales & booking performance</p></div><div class="lw-segments"><button class="selected">Ventes</button><button>Prestations</button></div></div><div id="lw-sales-chart"></div></div><div class="lw-card lw-live-card"><div class="lw-card-head"><div><h2>Réservations en direct</h2><p>Live booking on desk</p></div><a href="#/historique">Tout voir</a></div><div id="lw-live"></div></div><div class="lw-card lw-pipeline-card"><div class="lw-card-head"><div><h2>CRM Leads & Pipeline</h2><p>Kanban preview</p></div><a href="#/leads">Ouvrir CRM</a></div><div id="lw-pipeline"></div></div><div class="lw-card lw-messages-card"><div class="lw-card-head"><div><h2>Inbox / Derniers messages</h2><p>Conversations récentes</p></div><a href="#/inbox">Voir inbox</a></div>${emptyState('Inbox non connectée','Connectez votre boîte e-mail ou WhatsApp pour centraliser les conversations.','mail')}</div><div class="lw-card lw-destinations-card"><div class="lw-card-head"><div><h2>Destinations tendance</h2><p>Demandes et réservations</p></div></div><div class="lw-map-visual"><span class="pin p1"></span><span class="pin p2"></span><span class="pin p3"></span><span class="pin p4"></span><div class="lw-map-caption">Vos destinations apparaîtront avec les données de réservation.</div></div></div></div>`;
    try{
      const [or,rep,dep,quotes,customers]=await Promise.all([api('/orders'),api('/reports/sales').catch(()=>null),api('/dashboard/departures').catch(()=>({data:[]})),api('/quotes').catch(()=>({data:[]})),api('/customers').catch(()=>({data:[]}))]);
      const orders=or.data||[], live=orders.filter(o=>!['cancelled','refunded'].includes(o.status)),summary=rep?.summary||{},cur=live[0]?.currency||'USD';
      const flights=orders.filter(o=>(o.items||[]).some(i=>i.service_type==='flight')).length, hotels=orders.filter(o=>(o.items||[]).some(i=>i.service_type==='hotel')).length;
      const stats=[
        ['chart','Chiffre d’affaires',currency(summary.revenue,cur),'↗ Données des ventes','orange'],
        ['calendar','Réservations actives',live.length,'Dossiers non annulés','purple'],
        ['plane','Vols réservés',flights,'Selon les prestations','blue'],
        ['hotel','Hébergements',hotels,'Selon les prestations','teal'],
        ['compass','Expériences & Activités',orders.filter(o=>(o.items||[]).some(i=>['tour','transfer'].includes(i.service_type))).length,'Selon les prestations','pink'],
        ['target','Conversion CRM',quotes.data?.length?Math.round(quotes.data.filter(q=>q.status==='accepted').length/quotes.data.length*100)+'%':'—','Devis acceptés / devis créés','green']
      ];
      $w('#lw-kpis').innerHTML=stats.map(([icn,label,val,sub,tone])=>`<div class="lw-kpi"><span class="lw-kpi-icon ${tone}">${icon(icn,18)}</span><div><small>${label}</small><b>${val}</b><em>${sub}</em></div></div>`).join('');
      const months=Array(12).fill(0);orders.forEach(o=>{const m=new Date(o.created_at).getMonth();if(Number.isFinite(m))months[m]+=1;});
      $w('#lw-sales-chart').innerHTML=chart(months);
      $w('#lw-live').innerHTML=dep.data?.length?dep.data.slice(0,5).map((d,i)=>`<button class="lw-live-row" data-route="historique/${d.order_id}"><span class="lw-live-type ${i%2?'hotel':'flight'}">${icon(d.service_type==='hotel'?'hotel':'plane',16)}</span><span><b>${escW(d.traveler_name||d.order_number||'Voyageur')}</b><small>${escW(d.service_type||'Réservation')} · ${dateLabel(d.start_date)}</small></span><em class="lw-status ${d.status==='confirmed'?'ok':'wait'}">${d.status==='confirmed'?'Confirmée':'En attente'}</em></button>`).join(''):emptyState('Aucun départ à venir','Les réservations confirmées avec une date de départ apparaîtront ici.','plane');
      const q=quotes.data||[], stages=[['Nouveau',q.filter(x=>x.status==='draft').length],['En cours',q.filter(x=>x.status==='sent').length],['Gagné',q.filter(x=>x.status==='accepted').length]];
      $w('#lw-pipeline').innerHTML=`<div class="lw-pipeline-total"><b>${q.length}</b><span>devis enregistrés</span></div><div class="lw-pipeline-bars">${stages.map((s,i)=>`<div><span>${s[0]} <b>${s[1]}</b></span><i><b style="width:${q.length?s[1]/q.length*100:0}%;background:${['#9b62d2','#eea04a','#54ae83'][i]}"></b></i></div>`).join('')}</div>`;
    }catch(e){$w('#lw-kpis').innerHTML=emptyState('Données indisponibles',e.message);}
    v.onclick=e=>{const b=e.target.closest('[data-route]');if(b)go(b.dataset.route);};
  };
  VIEWS.clients=async v=>{
    const r=await api('/customers').catch(e=>({data:[],error:e.message})),list=r.data||[];
    v.innerHTML=pageHead('CRM · CLIENTS','Clients','Consultez et gérez les voyageurs de votre agence.','<button class="lw-primary" id="lw-add-client">+ Ajouter un client</button>')+`<div class="lw-kpis compact"><div class="lw-kpi"><small>Clients enregistrés</small><b>${list.length}</b></div><div class="lw-kpi"><small>Avec e-mail</small><b>${list.filter(x=>x.email).length}</b></div><div class="lw-kpi"><small>Avec téléphone</small><b>${list.filter(x=>x.phone).length}</b></div></div><div class="lw-card lw-table-card"><div class="lw-table-toolbar"><input id="lw-client-filter" placeholder="Rechercher un client..."><span>${list.length} contacts</span></div><div class="lw-table-wrap"><table><thead><tr><th>Client</th><th>E-mail</th><th>Téléphone</th><th>Créé le</th></tr></thead><tbody id="lw-client-rows">${list.map(c=>`<tr><td><b>${escW(c.first_name+' '+c.last_name)}</b></td><td>${escW(c.email||'—')}</td><td>${escW(c.phone||'—')}</td><td>${dateLabel(c.created_at)}</td></tr>`).join('')||'<tr><td colspan="4">Aucun client enregistré.</td></tr>'}</tbody></table></div></div>`;
    $w('#lw-client-filter').oninput=e=>{const q=e.target.value.toLowerCase();$w('#lw-client-rows').innerHTML=list.filter(c=>(c.first_name+' '+c.last_name+' '+(c.email||'')+' '+(c.phone||'')).toLowerCase().includes(q)).map(c=>`<tr><td><b>${escW(c.first_name+' '+c.last_name)}</b></td><td>${escW(c.email||'—')}</td><td>${escW(c.phone||'—')}</td><td>${dateLabel(c.created_at)}</td></tr>`).join('');};
    $w('#lw-add-client').onclick=()=>ask('Ajouter un client',[{n:'firstName',l:'Prénom',req:1},{n:'lastName',l:'Nom',req:1},{n:'email',l:'E-mail',t:'email'},{n:'phone',l:'Téléphone'}],async b=>{await send('/customers',{firstName:b.firstName,lastName:b.lastName,email:b.email,phone:b.phone});toast('Client ajouté');VIEWS.clients(v);});
  };
  VIEWS.leads=async v=>{
    const r=await api('/quotes').catch(e=>({data:[],error:e.message})),q=r.data||[];
    v.innerHTML=pageHead('CRM · PIPELINE','Leads & Pipeline','Suivez les propositions commerciales enregistrées.','<button class="lw-primary" data-route="devis">Créer un devis</button>')+`<div class="lw-pipeline-board">${[['Brouillons','draft'],['Envoyés','sent'],['Acceptés','accepted'],['Refusés','rejected']].map(([name,key])=>`<section><header><b>${name}</b><span>${q.filter(x=>x.status===key).length}</span></header>${q.filter(x=>x.status===key).map(x=>`<article><b>${escW(x.quote_number)}</b><p>${escW((x.first_name||'')+' '+(x.last_name||''))}</p><strong>${currency(x.total,x.currency)}</strong><small>${dateLabel(x.created_at)}</small></article>`).join('')||'<div class="lw-kanban-empty">Aucun élément</div>'}</section>`).join('')}</div><p class="lw-footnote">Le pipeline utilise les statuts des devis existants. Les leads indépendants ne sont pas encore gérés par l’API actuelle.</p>`;
    v.onclick=e=>{const b=e.target.closest('[data-route]');if(b)go(b.dataset.route);};
  };
  VIEWS.inbox=async v=>{v.innerHTML=pageHead('COMMUNICATION','Inbox & Messages','Centralisez les échanges avec vos voyageurs.')+`<div class="lw-inbox-layout"><aside>${emptyState('Boîtes non connectées','Connectez vos comptes e-mail et WhatsApp pour afficher les conversations.','mail')}</aside><section>${emptyState('Aucune conversation','Les messages clients apparaîtront ici une fois les canaux connectés.','messages')}</section><aside>${emptyState('Aucun dossier sélectionné','Les détails du voyageur et de son dossier seront affichés ici.','user')}</aside></div>`;};
  VIEWS.finance=async v=>{
    const r=await api('/reports/sales').catch(e=>({error:e.message})),s=r.summary||{};
    v.innerHTML=pageHead('PILOTAGE','Finance & Analytics','Suivez les revenus, les commissions et la performance de votre agence.','<button class="lw-outline" onclick="window.print()">Exporter le rapport</button>')+`<div class="lw-kpis"><div class="lw-kpi"><small>Chiffre d’affaires</small><b>${currency(s.revenue)}</b></div><div class="lw-kpi"><small>Encaissé</small><b>${currency(s.collected)}</b></div><div class="lw-kpi"><small>À encaisser</small><b>${currency(s.outstanding)}</b></div><div class="lw-kpi"><small>Marge brute</small><b>${currency(s.margin)}</b></div></div><div class="lw-card"><div class="lw-card-head"><div><h2>Performance commerciale</h2><p>Les chiffres proviennent des rapports de vente LuviaOS.</p></div></div>${r.error?emptyState('Rapport indisponible',r.error):`<div class="lw-finance-summary"><div><small>Commandes</small><b>${s.orders??0}</b></div><div><small>Commandes sans coût fournisseur</small><b>${s.orders_without_margin??0}</b></div></div>`}</div>`;
  };
  const originalSettings=VIEWS.settings;
  VIEWS.settings=async v=>{v.innerHTML=pageHead('ESPACE AGENCE','Settings / Workspace','Gérez les informations et les paramètres de votre espace.')+`<div class="lw-settings-grid"><section class="lw-card"><h2>Profil de l’agence</h2><p>${escW(me.organization_name||'Agence')}</p><small>Les paramètres détaillés restent disponibles dans les modules existants.</small><button class="lw-outline" id="lw-old-settings">Ouvrir les paramètres avancés</button></section><section class="lw-card"><h2>Workspace</h2><p>Environnement de travail de votre équipe.</p><div class="lw-setting-line"><span>Compte</span><b>${escW(me.full_name||'')}</b></div><div class="lw-setting-line"><span>Rôle</span><b>${escW(me.role||'')}</b></div></section></div>`;
    $w('#lw-old-settings').onclick=()=>{if(originalSettings)originalSettings(v);};
  };
  // Aliases that deliberately preserve the existing booking/search and finance workflows.
  VIEWS.flights=(v)=>VIEWS.search(v,'flight');
  VIEWS.hotels=(v)=>VIEWS.search(v,'hotel');
  VIEWS.experiences=(v)=>VIEWS.search(v,'tour');
  VIEWS.transports=(v)=>VIEWS.search(v,'transfer');
  VIEWS.history=(v)=>VIEWS.historique(v);
  VIEWS.contacts=(v)=>VIEWS.clients(v);
  // Luvia Agent pages are supplied by the existing supervised-copilot module.
  window.addEventListener('hashchange',syncWorkspaceSide);
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&document.body.classList.contains('luvia-workspace')){e.preventDefault();$w('#lw-search-input')?.focus();}});
})();