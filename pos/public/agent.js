/* Luvia Agent — V1 supervised copilot interface.
   This UI intentionally does not claim that AI execution is connected. */
(() => {
  if (!Array.isArray(NAV_SECTIONS) || !VIEWS) return;

  NAV_SECTIONS.splice(Math.max(0, NAV_SECTIONS.findIndex(s => s.id === 'customers') + 1), 0, {
    id: 'luvia-agent',
    icon: 'sparkles',
    title: 'Luvia Agent',
    hint: 'Copilote et automatisations supervisées',
    items: [
      ['agent-overview', 'Vue d’ensemble', 'agent-overview'],
      ['agent-tasks', 'Tâches & validations', 'agent-tasks'],
      ['agent-automations', 'Automatisations', 'agent-automations'],
      ['agent-alerts', 'Alertes & surveillance', 'agent-alerts'],
      ['agent-history', 'Activité & historique', 'agent-history'],
      ['agent-settings', 'Paramètres de l’agent', 'agent-settings']
    ]
  });

  const agentHead = (title, subtitle, eyebrow = 'LUVIA AGENT') => `
    <div class="agent-page-head">
      <div><div class="agent-eyebrow">${eyebrow}</div><h1>${title}</h1><p>${subtitle}</p></div>
      <span class="agent-state"><i></i> V1 · Copilote supervisé</span>
    </div>`;
  const agentIcon = (name, size = 18) => typeof ic === 'function' ? ic(name, size) : '';
  const agentCard = (icon, title, text, state = 'À configurer') => `
    <article class="agent-capability">
      <span class="agent-cap-icon">${agentIcon(icon,20)}</span>
      <div class="agent-cap-copy"><h3>${title}</h3><p>${text}</p></div>
      <span class="agent-tag">${state}</span>
    </article>`;
  const emptyPanel = (title, copy) => `
    <div class="agent-empty"><span>${agentIcon('inbox',25)}</span><h3>${title}</h3><p>${copy}</p></div>`;

  VIEWS['agent-overview'] = async v => {
    v.innerHTML = agentHead('Luvia Agent', 'Votre copilote opérationnel pour traiter les demandes, suivre les dossiers et réduire les tâches répétitives.') + `
      <section class="agent-hero">
        <div class="agent-hero-copy"><span class="agent-kicker">VOTRE COPILOTE D’AGENCE</span><h2>Moins de tâches répétitives.<br><em>Plus de contrôle sur chaque dossier.</em></h2>
          <p>Luvia Agent prépare et recommande. Votre équipe garde la main sur les décisions sensibles et les engagements financiers.</p>
          <div class="agent-hero-actions"><button class="btn solid" type="button" data-agent-nav="agent-automations">Explorer les automatisations ${agentIcon('arrow-right',15)}</button><span class="agent-muted">Moteur IA : connexion à configurer</span></div>
        </div>
        <div class="agent-orbit"><div class="agent-orbit-ring"></div><div class="agent-orbit-core">${agentIcon('sparkles',34)}</div><span class="agent-orbit-node node-a">${agentIcon('mail',17)}</span><span class="agent-orbit-node node-b">${agentIcon('plane',17)}</span><span class="agent-orbit-node node-c">${agentIcon('file-text',17)}</span></div>
      </section>
      <div class="agent-section-title"><div><span class="agent-eyebrow">PHASE 1 · MAINTENANT</span><h2>Capacités du copilote</h2></div><span class="agent-muted">Actions supervisées</span></div>
      <div class="agent-cap-grid">
        ${agentCard('bell-ring','Suivi des dossiers & alertes','Repérer les changements de vols, les annulations et les échéances tarifaires.')}
        ${agentCard('messages-square','Inbox & CRM','Résumer les échanges, extraire les besoins et préparer des réponses.')}
        ${agentCard('chart-no-axes-combined','Veille tarifaire','Surveiller les tarifs et proposer des ajustements selon vos règles.')}
        ${agentCard('file-check','Devis & documents','Préparer des propositions et détecter les informations manquantes.')}
      </div>
      <div class="agent-lower-grid">
        <section class="agent-panel"><header><div><span class="agent-eyebrow">CIRCUIT DE VALIDATION</span><h2>Comment l’agent intervient</h2></div>${agentIcon('shield-check',20)}</header>
          <div class="agent-steps"><div><b>01</b><span><strong>Analyser</strong><small>Comprendre la demande et le contexte du dossier.</small></span></div><div><b>02</b><span><strong>Préparer</strong><small>Proposer une action avec les éléments justificatifs.</small></span></div><div><b>03</b><span><strong>Faire valider</strong><small>L’agence confirme avant toute action sensible.</small></span></div><div><b>04</b><span><strong>Tracer</strong><small>Conserver l’historique de la décision et de son résultat.</small></span></div></div>
        </section>
        <section class="agent-panel agent-governance"><header><div><span class="agent-eyebrow">GOUVERNANCE</span><h2>Humain aux commandes</h2></div>${agentIcon('lock-keyhole',20)}</header>
          <p>Aucune réservation, modification de marge, dépense ou communication engageante ne doit être exécutée sans permission explicite et règle de validation.</p>
          <ul><li>Permissions par rôle</li><li>Seuils financiers configurables</li><li>Validation avant action sensible</li><li>Journal d’activité vérifiable</li></ul>
          <button class="btn" type="button" data-agent-nav="agent-settings">Configurer les règles ${agentIcon('arrow-right',14)}</button>
        </section>
      </div>
      <section class="agent-roadmap"><div><span class="agent-eyebrow">PHASE 2 · PLUS TARD</span><h2>Vers une autonomie opérationnelle gouvernée</h2><p>Rebooking, repricing, relances commerciales, prévisions financières et coordination d’agents spécialisés.</p></div><span class="agent-roadmap-pill">Roadmap</span></section>`;
    v.querySelectorAll('[data-agent-nav]').forEach(b => b.onclick = () => go(b.dataset.agentNav));
  };

  VIEWS['agent-tasks'] = async v => {
    v.innerHTML = agentHead('Tâches & validations', 'Les propositions de Luvia Agent qui nécessitent une revue ou une approbation.') + `
      <div class="agent-toolbar"><div class="agent-filter"><button class="active" type="button">Toutes</button><button type="button" disabled>À valider</button><button type="button" disabled>Terminées</button></div><span class="agent-muted">Aucune connexion au moteur d’exécution</span></div>
      <section class="agent-panel">${emptyPanel('Aucune validation en attente','Les propositions de l’agent apparaîtront ici lorsqu’un workflow sera connecté. Rien ne sera exécuté automatiquement depuis cette page.')}</section>`;
  };

  VIEWS['agent-automations'] = async v => {
    v.innerHTML = agentHead('Automatisations', 'Configurez les flux que Luvia Agent pourra analyser, préparer et soumettre à validation.') + `
      <div class="agent-section-title"><div><span class="agent-eyebrow">BIBLIOTHÈQUE V1</span><h2>Workflows de l’agence</h2></div><span class="agent-tag">4 modèles prévus</span></div>
      <div class="agent-automation-list">
        <article><span class="agent-cap-icon">${agentIcon('mail',20)}</span><div><h3>Demande client → devis</h3><p>Extraire les besoins d’un message, créer un lead et préparer une proposition.</p><small>Inbox · CRM · Devis</small></div><span class="agent-tag">À connecter</span></article>
        <article><span class="agent-cap-icon">${agentIcon('plane',20)}</span><div><h3>Surveillance après réservation</h3><p>Repérer les perturbations et les échéances importantes d’un dossier.</p><small>Vols · Hôtels · Alertes</small></div><span class="agent-tag">À connecter</span></article>
        <article><span class="agent-cap-icon">${agentIcon('tags',20)}</span><div><h3>Veille tarifaire</h3><p>Comparer les tarifs éligibles et signaler les opportunités de prix.</p><small>Inventaire · Tarification</small></div><span class="agent-tag">À connecter</span></article>
        <article><span class="agent-cap-icon">${agentIcon('file-check',20)}</span><div><h3>Contrôle des dossiers</h3><p>Vérifier la cohérence des dates et les pièces nécessaires avant départ.</p><small>Documents · Départs</small></div><span class="agent-tag">À connecter</span></article>
      </div>
      <p class="agent-note">${agentIcon('info',16)} Ces modèles décrivent la cible fonctionnelle. Ils ne sont pas encore activés et ne déclenchent aucune action réelle.</p>`;
  };

  VIEWS['agent-alerts'] = async v => {
    v.innerHTML = agentHead('Alertes & surveillance', 'Les événements critiques et les échéances à suivre sur les dossiers de votre agence.') + `
      <div class="agent-alert-summary"><div><strong>Surveillance non connectée</strong><span>Les sources fournisseurs et notifications doivent être intégrées avant activation.</span></div><span class="agent-tag">Configuration requise</span></div>
      <section class="agent-panel">${emptyPanel('Aucune alerte remontée','Les alertes de retard, annulation, changement d’horaire et expiration d’options apparaîtront ici après connexion des sources.')}</section>`;
  };

  VIEWS['agent-history'] = async v => {
    v.innerHTML = agentHead('Activité & historique', 'Un journal des analyses, propositions, validations et actions exécutées par Luvia Agent.') + `
      <div class="agent-toolbar"><span class="agent-muted">Journal d’audit de l’agent</span><button class="btn" type="button" disabled>Exporter</button></div>
      <section class="agent-panel">${emptyPanel('Aucune activité enregistrée','L’historique sera alimenté lorsque les workflows et les permissions de l’agent seront branchés aux services LuviaOS.')}</section>`;
  };

  VIEWS['agent-settings'] = async v => {
    v.innerHTML = agentHead('Paramètres de l’agent', 'Définissez les limites et les règles que Luvia Agent devra respecter avant toute activation.') + `
      <div class="agent-settings-grid">
        <section class="agent-panel"><span class="agent-eyebrow">AUTORISATIONS</span><h2>Actions permises</h2><p>Chaque capacité devra être accordée explicitement à l’agent et limitée par rôle.</p><div class="agent-setting-row"><span>Lire les dossiers et réservations</span><b>À définir</b></div><div class="agent-setting-row"><span>Créer des brouillons de devis</span><b>À définir</b></div><div class="agent-setting-row"><span>Envoyer des messages clients</span><b>Validation requise</b></div><div class="agent-setting-row"><span>Confirmer ou modifier une réservation</span><b>Validation requise</b></div></section>
        <section class="agent-panel"><span class="agent-eyebrow">GARDE-FOUS FINANCIERS</span><h2>Seuils & plafonds</h2><p>Les seuils seront configurables par agence et contrôlés côté serveur.</p><div class="agent-setting-row"><span>Plafond par transaction</span><b>Non défini</b></div><div class="agent-setting-row"><span>Variation maximale de marge</span><b>Non définie</b></div><div class="agent-setting-row"><span>Politique d’annulation</span><b>Non définie</b></div><div class="agent-setting-row"><span>Approbation humaine</span><b>Obligatoire</b></div></section>
      </div>
      <p class="agent-note">${agentIcon('shield-check',16)} Les règles affichées sont des exigences de conception. Leur application réelle nécessitera des contrôles API et des journaux côté serveur.</p>`;
  };
})();