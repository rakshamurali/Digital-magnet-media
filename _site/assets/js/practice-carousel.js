(function () {
  'use strict';

  var services = [
    {
      key: 'film', number: '01', title: 'Film & Entertainment Promotions', category: 'ENTERTAINMENT MARKETING', tagline: 'From the first frame to the final applause.',
      overview: "Every film deserves an audience. We create strategic entertainment marketing campaigns that build anticipation, spark conversations and keep audiences engaged throughout a film's promotional journey. From the first announcement to the release and beyond, we help entertainment brands turn stories into cultural moments.",
      deliverables: ['Film announcement campaigns', 'First-look and poster promotions', 'Teaser and trailer launch campaigns', 'Pre-release buzz generation', 'Celebrity and talent promotions', 'Influencer and fan-community campaigns', 'Theatrical and OTT release promotions', 'Post-release audience engagement', 'Campaign performance tracking'],
      roadmap: ['Understand the film, audience and release objectives.', 'Develop the promotional narrative and campaign calendar.', 'Launch creative assets across relevant digital platforms.', 'Amplify conversations through creators, communities and paid media.', 'Track audience response and optimise campaign performance.'],
      platformLabel: 'Platforms', platforms: 'YouTube, Instagram, Facebook, Google, X and relevant entertainment communities.',
      outcomes: 'Stronger audience awareness, increased anticipation, wider campaign visibility and sustained engagement throughout the release cycle.', cta: "LET'S PROMOTE YOUR NEXT BLOCKBUSTER",
      svg: `<svg class="practice-mark mark-film" viewBox="0 0 180 180" role="img" aria-label="Line-art film clapperboard, reel and play symbol" xmlns="http://www.w3.org/2000/svg"><g class="clapper-hinge"><path class="paper-fill" d="M37 47h106v18H37z"/><path class="ink clapper-top" d="m37 47 8-18h106l-8 18"/><path class="fine" d="m55 29 8 18m20-18 8 18m20-18 8 18"/></g><path class="ink" d="M37 65h106v76H37z"/><circle class="ink" cx="90" cy="103" r="25"/><g class="reel-hub"><circle class="wash" cx="90" cy="103" r="18"/><circle class="ink" cx="90" cy="103" r="5"/><path class="fine" d="M90 85v13m0 10v13m-18-18h13m10 0h13m-31-13 9 9m14 14 9 9m0-32-9 9m-14 14-9 9"/><circle class="gold-fill" cx="90" cy="85" r="2"/><circle class="gold-fill" cx="108" cy="103" r="2"/><circle class="gold-fill" cx="90" cy="121" r="2"/><circle class="gold-fill" cx="72" cy="103" r="2"/></g><path class="gold film-strip" d="M43 72h12m-12 9h8m-8 42h12m-12 9h8m74-60h-12m12 9h-8m8 42h-12m12 9h-8"/><path class="solid play-symbol" d="m85 94 16 9-16 9z" opacity="0" transform="scale(.7) translate(38 42)"/><circle class="gold" cx="145" cy="42" r="3"/></svg>`
    },
    {
      key: 'music', number: '02', title: 'Music Marketing & Distribution', category: 'MUSIC & AUDIO MARKETING', tagline: 'Turn every beat into a movement.',
      overview: 'Great music deserves to be heard. We help artists, music labels and entertainment brands connect their music with the right audiences through strategic release campaigns, digital distribution support and creative amplification. Our approach combines storytelling, audience insights and platform-specific marketing to build momentum around every release.',
      deliverables: ['Music release strategy', 'Artist and album promotions', 'Single and soundtrack campaigns', 'Music video promotions', 'Digital distribution support', 'Playlist pitching support', 'YouTube music marketing', 'Reels and short-form content campaigns', 'Creator and influencer collaborations', 'Audience growth campaigns'],
      roadmap: ['Understand the artist, genre and target listeners.', 'Build a release strategy and promotional calendar.', 'Coordinate distribution and platform-specific content.', 'Amplify the release through creators and digital campaigns.', 'Monitor listening trends and audience engagement.'],
      platformLabel: 'Platforms', platforms: 'Spotify, Apple Music, YouTube Music, Amazon Music, Instagram and other relevant music platforms.',
      outcomes: 'Improved music discovery, stronger listener engagement, increased release visibility and long-term artist recognition.', cta: 'MAKE YOUR MUSIC HEARD',
      svg: `<svg class="practice-mark mark-music" viewBox="0 0 180 180" role="img" aria-label="Line-art vinyl record, sound waveform and musical note" xmlns="http://www.w3.org/2000/svg"><circle class="ink vinyl-disc" cx="82" cy="96" r="48"/><circle class="fine vinyl-disc" cx="82" cy="96" r="37"/><circle class="gold vinyl-disc" cx="82" cy="96" r="25"/><circle class="wash" cx="82" cy="96" r="14"/><circle class="solid" cx="82" cy="96" r="3"/><path class="fine" d="M72 91c5-5 14-5 20 0m-20 10c5 5 14 5 20 0"/><path class="ink wave-line" d="M25 47v22m10-34v46m10-28v12m10-39v66"/><path class="gold wave-line" d="M135 62v45m10-59v73m10-48v21"/><path class="ink music-note moving-part" d="M126 31v30m0-30 24-6v30"/><ellipse class="wash music-note" cx="120" cy="62" rx="8" ry="5" transform="rotate(-22 120 62)"/><ellipse class="wash music-note" cx="144" cy="56" rx="8" ry="5" transform="rotate(-22 144 56)"/><path class="fine" d="M21 132c34 14 73 18 111 7"/><circle class="gold-fill pulse" cx="145" cy="126" r="3"/></svg>`
    },
    {
      key: 'performance', number: '03', title: 'Performance Marketing', category: 'DATA-DRIVEN GROWTH', tagline: 'Creativity that converts. Strategy that scales.',
      overview: 'We bring creative thinking and measurable marketing together. Our performance marketing approach focuses on reaching the right people, delivering relevant messages and continuously improving campaigns based on real performance data. Every campaign is designed around clear business objectives rather than vanity metrics.',
      deliverables: ['Google Ads campaign management', 'Meta Ads campaign management', 'YouTube advertising', 'Audience research and segmentation', 'Lead generation campaigns', 'Conversion-focused advertising', 'Remarketing campaigns', 'Creative A/B testing', 'Conversion tracking', 'Campaign optimisation and reporting'],
      roadmap: ['Define business objectives and campaign KPIs.', 'Research audiences and develop the media strategy.', 'Build campaign creatives and tracking systems.', 'Launch, test and optimise campaigns.', 'Analyse results and scale effective strategies.'],
      platformLabel: 'Platforms', platforms: 'Google Ads, Meta Ads, YouTube Ads, Google Analytics and Google Tag Manager.',
      outcomes: 'More relevant traffic, improved campaign efficiency, stronger conversion opportunities and measurable business growth.', cta: "LET'S SCALE YOUR GROWTH",
      svg: `<svg class="practice-mark mark-performance" viewBox="0 0 180 180" role="img" aria-label="Line-art performance graph, target and directional arrow" xmlns="http://www.w3.org/2000/svg"><path class="fine" d="M28 145h126M38 145V50m34 95V82m34 63V64m34 81V39"/><rect class="wash graph-bar" x="29" y="104" width="18" height="41"/><rect class="wash graph-bar" x="63" y="83" width="18" height="62"/><rect class="wash graph-bar" x="97" y="65" width="18" height="80"/><rect class="wash graph-bar" x="131" y="40" width="18" height="105"/><path class="ink growth-arrow" pathLength="1" d="m32 94 36-21 34 4 41-47m-18 0h18v18"/><circle class="gold-fill" cx="68" cy="73" r="3"/><circle class="gold-fill" cx="102" cy="77" r="3"/><g class="target-ring"><circle class="gold" cx="43" cy="41" r="20"/><circle class="fine" cx="43" cy="41" r="12"/><circle class="solid" cx="43" cy="41" r="3"/></g><path class="gold" d="m134 32 8-8 8 8-8 8z"/></svg>`
    },
    {
      key: 'social', number: '04', title: 'Social Media & Brand Management', category: 'BRAND & COMMUNITY', tagline: 'Build a presence. Start a conversation.',
      overview: 'Brands grow when they become part of meaningful conversations. We develop distinctive social media strategies that strengthen brand identity, build engaged communities and maintain a consistent voice across digital platforms. Our approach combines creativity, cultural relevance and audience understanding.',
      deliverables: ['Social media strategy', 'Brand positioning and tone of voice', 'Monthly content calendars', 'Social media account management', 'Creative post and campaign development', 'Community engagement', 'Influencer collaborations', 'Trend-based content planning', 'Online reputation monitoring', 'Social media performance reporting'],
      roadmap: ['Audit the brand and its digital presence.', 'Define audience personas and communication pillars.', 'Develop a consistent creative and content strategy.', 'Publish, engage and amplify content.', 'Review insights and continuously refine the strategy.'],
      platformLabel: 'Platforms', platforms: 'Instagram, Facebook, YouTube, LinkedIn, X and relevant social communities.',
      outcomes: 'Stronger brand recognition, consistent communication, meaningful audience engagement and sustainable community growth.', cta: 'BUILD A BRAND PEOPLE REMEMBER',
      svg: `<svg class="practice-mark mark-social" viewBox="0 0 180 180" role="img" aria-label="Line-art connected social nodes, conversation bubble and mobile screen" xmlns="http://www.w3.org/2000/svg"><rect class="paper-fill phone-shell" x="63" y="29" width="54" height="116" rx="12"/><path class="fine" d="M81 41h18M84 132h12"/><rect class="wash" x="73" y="52" width="34" height="58" rx="3"/><path class="ink chat-bubble" d="M86 61h50a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12h-17l-12 10v-10h-9a12 12 0 0 1-12-12V73a12 12 0 0 1 12-12z"/><path class="fine" d="M98 77h34m-34 10h25"/><path class="gold" d="m40 48 20 14m-20 59 20-14m63-50 22-15m-20 89 22 12"/><circle class="wash network-node" cx="31" cy="42" r="10"/><circle class="wash network-node" cx="30" cy="127" r="10"/><circle class="wash network-node" cx="151" cy="34" r="9"/><circle class="wash network-node" cx="153" cy="143" r="9"/><circle class="gold-fill pulse" cx="144" cy="62" r="3"/></svg>`
    },
    {
      key: 'creative', number: '05', title: 'Creative & Content Production', category: 'CREATIVE STUDIO', tagline: 'Ideas crafted to leave an impression.',
      overview: 'We transform ideas into compelling visual experiences. From campaign concepts and digital creatives to video storytelling and entertainment-led content, we develop creative assets that communicate clearly, capture attention and reflect the personality of every brand.',
      deliverables: ['Creative campaign concepts', 'Brand storytelling', 'Social media creatives', 'Motion graphics', 'Video content production', 'Promotional videos', 'Reels and short-form videos', 'Campaign posters and key visuals', 'Advertising creatives', 'Copywriting and content development'],
      roadmap: ['Understand the brand, audience and creative brief.', 'Develop concepts, references and visual direction.', 'Create scripts, storyboards and design assets.', 'Produce and refine the content.', 'Deliver platform-ready creative assets.'],
      platformLabel: 'Creative formats', platforms: 'Static graphics, motion graphics, short-form videos, campaign films, digital advertisements and promotional content.',
      outcomes: 'Distinctive brand communication, stronger visual consistency, engaging storytelling and creative assets designed for digital performance.', cta: "LET'S CREATE SOMETHING UNFORGETTABLE",
      svg: `<svg class="practice-mark mark-creative" viewBox="0 0 180 180" role="img" aria-label="Line-art camera aperture, creative pencil and film frame" xmlns="http://www.w3.org/2000/svg"><rect class="fine" x="26" y="35" width="112" height="90" rx="4"/><path class="gold" d="M36 46h92v68H36z"/><g class="aperture"><path class="ink" d="m82 59 12 7 1 14-12 8-12-7-1-14z"/><path class="ink" d="m82 59 15-8 11 8-1 14-12 7m-24-13-12-11 4-13 14-3 8 11m-3 43-5 14 8 12 14-2 5-13"/><circle class="gold" cx="83" cy="74" r="6"/></g><path class="gold pencil-line" pathLength="1" d="m119 129 31-39 8 7-31 39-12 5z"/><path class="fine" d="m119 129 8 7m23-46 8 7M44 141h54"/><circle class="gold-fill" cx="43" cy="30" r="3"/></svg>`
    },
    {
      key: 'rights', number: '06', title: 'Digital Rights & Content Protection', category: 'DIGITAL CONTENT SECURITY', tagline: 'Protect the content. Preserve its value.',
      overview: 'Original content carries creative and commercial value. We help content owners, production houses, music labels and creators monitor their digital assets, identify unauthorised usage and support appropriate rights-management processes across digital platforms.',
      deliverables: ['Digital content monitoring', 'Copyright infringement identification', 'Unauthorised content usage tracking', 'Content protection strategy', 'Platform-based rights-management support', 'Copyright claim assistance', 'Takedown request coordination', 'Content ownership documentation support', 'Digital asset monitoring reports'],
      roadmap: ['Understand the content catalogue and ownership rights.', 'Identify relevant platforms and protection requirements.', 'Monitor digital content usage.', 'Document potential infringements and coordinate appropriate actions.', 'Maintain ongoing monitoring and reporting.'],
      platformLabel: 'Platforms', platforms: 'YouTube, Meta platforms and other relevant digital content platforms, subject to available rights-management tools and permissions.',
      outcomes: 'Improved visibility into content usage, better protection of intellectual property and structured management of potential infringements.', cta: 'PROTECT WHAT YOU CREATE',
      svg: `<svg class="practice-mark mark-rights" viewBox="0 0 180 180" role="img" aria-label="Line-art shield, play symbol, copyright mark and scanning line" xmlns="http://www.w3.org/2000/svg"><path class="ink shield-outline" pathLength="1" d="M90 23 139 43v38c0 34-19 58-49 76-30-18-49-42-49-76V43z"/><path class="fine" d="M90 35 127 50v31c0 27-14 46-37 61-23-15-37-34-37-61V50z"/><circle class="gold" cx="90" cy="83" r="22"/><path class="solid" d="m84 72 18 11-18 11z"/><path class="ink scan-line" d="M56 64h68"/><text x="73" y="127" fill="#8B1C14" font-family="Cormorant Garamond,serif" font-size="21" font-weight="600">©</text><path class="gold verify-mark" d="m105 120 7 7 13-15" opacity="0"/></svg>`
    },
    {
      key: 'seo', number: '07', title: 'SEO & Content Strategy', category: 'ORGANIC DISCOVERY', tagline: 'Be discovered. Be relevant. Be remembered.',
      overview: 'Visibility begins with relevance. We develop search and content strategies that help brands become more discoverable through meaningful content, technical improvements and audience-focused optimisation. Our approach builds a sustainable foundation for organic visibility rather than relying on short-term tactics.',
      deliverables: ['Website SEO audits', 'Keyword and audience research', 'On-page SEO', 'Technical SEO recommendations', 'Content strategy and planning', 'Blog and editorial content', 'Metadata optimisation', 'Internal linking strategy', 'Local SEO', 'Organic performance tracking'],
      roadmap: ['Audit the existing website and search visibility.', 'Identify keyword opportunities and audience search intent.', 'Develop a technical and content optimisation strategy.', 'Implement and refine relevant improvements.', 'Monitor organic performance and update the strategy.'],
      platformLabel: 'Platforms and tools', platforms: 'Google Search Console, Google Analytics, Google Business Profile and relevant SEO research tools.',
      outcomes: 'Improved search discoverability, stronger content relevance, increased organic traffic opportunities and sustainable digital visibility.', cta: 'GET DISCOVERED BY THE RIGHT AUDIENCE',
      svg: `<svg class="practice-mark mark-seo" viewBox="0 0 180 180" role="img" aria-label="Line-art magnifying glass, search results and upward ranking arrow" xmlns="http://www.w3.org/2000/svg"><rect class="fine" x="45" y="40" width="94" height="92" rx="3"/><path class="fine search-line" d="M59 57h42m-42 15h61m-61 15h44m-44 15h56"/><circle class="paper-fill search-glass" cx="62" cy="101" r="25"/><circle class="gold" cx="62" cy="101" r="15"/><path class="ink search-glass" d="m80 119 20 20"/><path class="ink rank-arrow" pathLength="1" d="m92 90 19-19 13 7 20-25m-14 0h14v14"/><circle class="gold-fill" cx="111" cy="71" r="3"/><path class="gold" d="M31 145h116"/></svg>`
    }
  ];

  // Keep the approved copy as the source, then map it into the requested service order.
  var sourceServices = services;
  function fromExisting(key, overrides) {
    var source = sourceServices.find(function (service) { return service.key === key; });
    return Object.assign({}, source, overrides);
  }

  services = [
    fromExisting('film', { number: '01', title: 'Film Promotions' }),
    fromExisting('music', {
      number: '02', title: 'Music Marketing',
      overview: "Great music deserves to be heard. We help artists, music labels and entertainment brands connect their music with the right audiences through strategic release campaigns and creative amplification. Our approach combines storytelling, audience insights and platform-specific marketing to build momentum around every release.",
      deliverables: ['Music release strategy', 'Artist and album promotions', 'Single and soundtrack campaigns', 'Music video promotions', 'Playlist pitching support', 'YouTube music marketing', 'Reels and short-form content campaigns', 'Creator and influencer collaborations', 'Audience growth campaigns']
    }),
    fromExisting('performance', {
      number: '03', title: 'Performance Marketing',
      deliverables: ['Audience research and segmentation', 'Lead generation campaigns', 'Conversion-focused advertising', 'Remarketing campaigns', 'Creative A/B testing', 'Conversion tracking', 'Campaign optimisation and reporting'],
      platformLabel: 'Measurement tools', platforms: 'Google Analytics and Google Tag Manager.'
    }),
    fromExisting('performance', {
      key: 'ads', number: '04', title: 'Google & Meta Ads', category: 'PAID MEDIA',
      tagline: 'Creativity that converts. Strategy that scales.',
      overview: 'Data-driven advertising campaigns designed to increase brand awareness, generate qualified leads and improve campaign performance across Google, YouTube, Facebook and Instagram.',
      deliverables: ['Google Ads campaign management', 'Meta Ads campaign management', 'YouTube advertising', 'Audience research and segmentation', 'Lead generation campaigns', 'Remarketing campaigns', 'Creative A/B testing', 'Conversion tracking', 'Campaign optimisation and reporting'],
      platformLabel: 'Platforms', platforms: 'Google Ads, YouTube Ads, Facebook and Instagram.',
      cta: "LET'S PLAN YOUR NEXT AD CAMPAIGN",
      svg: `<svg class="practice-mark mark-ads" viewBox="0 0 180 180" role="img" aria-label="Line-art digital advertisement with target and campaign arrow" xmlns="http://www.w3.org/2000/svg"><rect class="paper-fill" x="29" y="34" width="122" height="105" rx="5"/><path class="ink" d="M29 54h122M45 44h2m12 0h2m12 0h2"/><rect class="wash" x="43" y="68" width="42" height="54" rx="2"/><path class="fine" d="M51 79h26m-26 9h21m-21 9h24"/><circle class="gold" cx="117" cy="89" r="24"/><circle class="fine" cx="117" cy="89" r="14"/><circle class="gold-fill" cx="117" cy="89" r="4"/><path class="ink" d="m101 116 13-12 11 5 15-18m-10 0h10v10"/><path class="fine" d="M59 149h62"/></svg>`
    }),
    fromExisting('music', {
      key: 'distribution', number: '05', title: 'Digital Distribution', category: 'MUSIC DISTRIBUTION',
      tagline: 'A considered path from release to platform.',
      overview: 'End-to-end digital support for music labels, artists and independent creators, covering release strategy, platform distribution coordination, YouTube operations and music promotions.',
      deliverables: ['Digital distribution support', 'Platform distribution coordination', 'YouTube operations', 'Music release strategy'],
      roadmap: ['Understand the artist, release and intended platforms.', 'Build a release strategy and promotional calendar.', 'Coordinate distribution and platform-specific content.', 'Monitor listening trends and audience engagement.'],
      platformLabel: 'Platforms', platforms: 'Spotify, Apple Music, YouTube Music and Amazon Music.',
      outcomes: 'Service-specific outcomes are pending client confirmation.',
      cta: 'DISCUSS A MUSIC RELEASE',
      svg: `<svg class="practice-mark mark-distribution" viewBox="0 0 180 180" role="img" aria-label="Line-art music release moving from an upload symbol to digital platforms" xmlns="http://www.w3.org/2000/svg"><path class="paper-fill" d="M42 63h96v76H42z"/><path class="ink" d="M42 78h96m-76-15v76"/><circle class="gold-fill" cx="54" cy="70" r="2"/><circle class="gold-fill" cx="63" cy="70" r="2"/><path class="fine" d="M86 94h37m-37 10h27m-27 10h32"/><path class="ink" d="M90 49V25m0 0-10 10m10-10 10 10"/><circle class="wash" cx="90" cy="49" r="4"/><circle class="gold" cx="144" cy="48" r="10"/><circle class="gold" cx="36" cy="48" r="10"/><path class="fine" d="M125 51h8m-79 0h-8M66 151h48"/></svg>`
    }),
    fromExisting('seo', { number: '06', title: 'Content & SEO' }),
    fromExisting('social', {
      number: '07', title: 'Brand Strategy',
      overview: 'Building strong digital identities through content planning, social media management, brand positioning and audience engagement strategies.'
    }),
    fromExisting('rights', { number: '08', title: 'Digital Rights Management' }),
    {
      key: 'web', number: '09', title: 'Web Design & Digital Experience', category: 'WEB & DIGITAL EXPERIENCE',
      tagline: 'Digital experiences, designed with intention.',
      overview: 'Creating compelling visual identities and digital experiences through promotional creatives, video production, graphic design, website development and campaign assets.',
      pendingNote: 'This description is currently shared with existing Creative Production & Digital Experiences copy. The dedicated web-design scope needs client confirmation.',
      deliverables: ['Website development (referenced in existing site copy)', 'Promotional creatives', 'Video production', 'Graphic design', 'Campaign assets'],
      roadmap: ['Dedicated execution roadmap pending client confirmation.'],
      platformLabel: 'Platforms and tools', platforms: 'Pending client confirmation.',
      outcomes: 'Service-specific outcomes pending client confirmation.', cta: 'CONFIRM WEB SERVICE SCOPE',
      svg: `<svg class="practice-mark mark-web" viewBox="0 0 180 180" role="img" aria-label="Line-art browser window and responsive digital layout" xmlns="http://www.w3.org/2000/svg"><rect class="paper-fill" x="25" y="34" width="130" height="98" rx="5"/><path class="ink" d="M25 55h130"/><circle class="gold-fill" cx="38" cy="45" r="2"/><circle class="gold-fill" cx="47" cy="45" r="2"/><circle class="gold-fill" cx="56" cy="45" r="2"/><rect class="wash" x="39" y="68" width="39" height="49" rx="2"/><path class="fine" d="M87 72h48m-48 11h40m-40 11h44m-44 11h31"/><path class="ink" d="M69 148h42m-21-16v16"/><rect class="fine" x="119" y="113" width="32" height="48" rx="4"/><path class="gold" d="M127 122h16m-16 7h16m-16 7h11"/></svg>`
    },
    {
      key: 'reputation', number: '10', title: 'Online Reputation Management', category: 'ONLINE REPUTATION',
      tagline: 'Dedicated service copy pending confirmation.',
      overview: 'Online reputation monitoring is currently listed within Social Media & Brand Management. A dedicated service description and scope need client confirmation.',
      pendingNote: 'Only online reputation monitoring is named in the existing service copy; additional scope has not been supplied.',
      deliverables: ['Online reputation monitoring (existing listed capability)'],
      roadmap: ['Execution roadmap pending client confirmation.'],
      platformLabel: 'Platforms and tools', platforms: 'Pending client confirmation.',
      outcomes: 'Service-specific outcomes pending client confirmation.', cta: 'CONFIRM REPUTATION SERVICE SCOPE',
      svg: `<svg class="practice-mark mark-reputation" viewBox="0 0 180 180" role="img" aria-label="Line-art review conversation with rating star and protective shield" xmlns="http://www.w3.org/2000/svg"><path class="paper-fill" d="M29 42h91a13 13 0 0 1 13 13v48a13 13 0 0 1-13 13H77l-23 18v-18H29a13 13 0 0 1-13-13V55a13 13 0 0 1 13-13z"/><path class="fine" d="M39 62h56m-56 12h42"/><path class="gold" d="m108 83 4 8 9 1-6 6 1 9-8-4-8 4 2-9-7-6 9-1z"/><path class="ink" d="m133 74 24 10v20c0 17-10 29-24 38-14-9-24-21-24-38V84z"/><path class="fine" d="m122 104 8 8 15-17"/></svg>`
    }
  ];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function initCarousel(root) {
    var stage = root.querySelector('[data-practice-stage]');
    var scene = root.querySelector('.practice-scene');
    var viewport = root.querySelector('[data-practice-viewport]');
    var track = root.querySelector('[data-practice-track]');
    var detail = root.querySelector('[data-practice-detail]');
    var buttons = [];
    var activeIndex = 0;
    var activeButton = null;
    var trackPosition = services.length;
    var trackX = 0;
    var slideWidth = 0;
    var moving = false;
    var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    var reducedMotion = motionQuery.matches;
    var autoplayButton = root.querySelector('[data-practice-autoplay]');
    var progressFill = root.querySelector('[data-practice-progress]');
    var AUTOPLAY_DELAY = 1000;
    var autoplayUserPaused = reducedMotion;
    var autoplayTimer = 0;
    var autoplayDeadline = 0;
    var autoplayRemaining = AUTOPLAY_DELAY;
    var sectionInView = false;
    var pageVisible = !document.hidden;
    var titleTimer = 0;
    var titleInTimer = 0;
    var drag = null;
    var suppressClick = false;
    var suppressClickTimer = 0;
    var openTimer = 0;
    var closeTimer = 0;
    var resizeTimer = 0;
    var progressFrame = 0;
    var centerFrame = 0;
    var openFrame = 0;
    var closeFrame = 0;
    var observer = null;
    var removalObserver = null;
    var disposed = false;

    function makeButton(service, slidePosition) {
      var thumbnailSvg = service.svg.replace(' role="img" aria-label=', ' aria-hidden="true" focusable="false" data-art-label=');
      var serviceIndex = services.indexOf(service);
      return '<button class="practice-logo-button" type="button" aria-pressed="false" aria-expanded="false" aria-controls="practice-detail" tabindex="-1" id="practice-service-' + service.key + '-' + slidePosition + '" data-service="' + service.key + '" data-index="' + serviceIndex + '" data-slide-position="' + slidePosition + '" aria-label="' + escapeHTML(service.title) + ' — ' + escapeHTML(service.tagline) + ' — ' + escapeHTML(service.category) + '"><span class="practice-logo-art">' + thumbnailSvg + '</span><span class="practice-logo-caption" aria-hidden="true">' + service.number + ' <i>—</i> ' + escapeHTML(service.category) + '</span></button>';
    }

    function readTrackX() {
      var transform = window.getComputedStyle(track).transform;
      if (!transform || transform === 'none') return 0;
      if (window.DOMMatrixReadOnly) return new DOMMatrixReadOnly(transform).m41;
      var values = transform.slice(transform.indexOf('(') + 1, -1).split(',').map(Number);
      return values.length === 16 ? values[12] : values[4];
    }

    function centerAndAnimate(position, animate) {
      var button = buttons[position];
      if (!button || !viewport.clientWidth) return;
      if (centerFrame) { window.cancelAnimationFrame(centerFrame); centerFrame = 0; }
      activeButton = button;
      trackX = viewport.clientWidth / 2 - position * slideWidth - slideWidth / 2;
      track.classList.toggle('is-snapping', animate === false);
      track.style.transform = 'translate3d(' + trackX + 'px, 0, 0)';
      if (animate === false) {
        centerFrame = window.requestAnimationFrame(function () {
          centerFrame = window.requestAnimationFrame(function () {
            track.classList.remove('is-snapping');
            centerFrame = 0;
          });
        });
      }
    }

    function refreshTrackMetrics() {
      var width = viewport.clientWidth;
      if (!width) return;
      var visibleCount = width <= 700 ? 2.4 : (width <= 1050 ? 4.5 : 7);
      slideWidth = width / visibleCount;
      track.style.setProperty('--practice-slide-width', slideWidth + 'px');
      centerAndAnimate(trackPosition, false);
    }

    function syncActiveSlide() {
      var previous = activeButton;
      var next = buttons[trackPosition] || null;
      if (previous && previous !== next) {
        previous.classList.remove('is-active');
        previous.setAttribute('aria-pressed', 'false');
        previous.tabIndex = -1;
      }
      if (next) {
        next.classList.add('is-active');
        next.setAttribute('aria-pressed', 'true');
        next.tabIndex = 0;
      }
      activeButton = next;
    }

    function serviceIndexAt(position) {
      return ((position - services.length) % services.length + services.length) % services.length;
    }

    function nearestPositionFor(index) {
      var base = services.length + index;
      return [base - services.length, base, base + services.length].reduce(function (best, position) {
        return Math.abs(position - trackPosition) < Math.abs(best - trackPosition) ? position : best;
      });
    }

    function setActive(service, animateCopy, announce) {
      var nextIndex = services.indexOf(service);
      if (nextIndex < 0) return;
      activeIndex = nextIndex;
      syncActiveSlide();
      root.querySelector('.practice-active-copy').setAttribute('aria-live', announce === false ? 'off' : 'polite');
      var name = root.querySelector('[data-practice-name]');
      var tagline = root.querySelector('[data-practice-tagline]');
      var position = root.querySelector('[data-practice-position]');
      position.textContent = service.number + ' / ' + String(services.length).padStart(2, '0');
      window.clearTimeout(titleTimer);
      window.clearTimeout(titleInTimer);
      name.classList.remove('is-in');
      tagline.classList.remove('is-in');
      if (animateCopy && !reducedMotion) {
        name.classList.add('is-out');
        tagline.classList.add('is-out');
        titleTimer = window.setTimeout(function () {
          name.textContent = service.title;
          tagline.textContent = service.tagline;
          name.classList.remove('is-out');
          tagline.classList.remove('is-out');
          name.classList.add('is-in');
          tagline.classList.add('is-in');
          titleInTimer = window.setTimeout(function () { name.classList.remove('is-in'); tagline.classList.remove('is-in'); titleInTimer = 0; }, 520);
        }, 180);
      } else {
        name.textContent = service.title;
        tagline.textContent = service.tagline;
      }
    }

    function choosePosition(position, animateCopy, automatic) {
      position = Math.max(0, Math.min(buttons.length - 1, position));
      if (position === trackPosition) {
        if (!automatic) {
          autoplayRemaining = AUTOPLAY_DELAY;
          if (canAutoplay()) scheduleAutoplay(AUTOPLAY_DELAY);
        }
        return;
      }
      if (!automatic) pauseAutoplay(true);
      trackPosition = position;
      var service = services[serviceIndexAt(position)];
      setActive(service, animateCopy !== false, !automatic);
      moving = !reducedMotion;
      centerAndAnimate(trackPosition, true);
      autoplayRemaining = AUTOPLAY_DELAY;
      resetProgress();
      if (reducedMotion && canAutoplay()) scheduleAutoplay(AUTOPLAY_DELAY);
    }

    function choose(service, animateCopy, automatic, preferredPosition) {
      var index = services.indexOf(service);
      if (index < 0) return;
      choosePosition(typeof preferredPosition === 'number' ? preferredPosition : nearestPositionFor(index), animateCopy, automatic);
    }

    function step(amount, automatic) {
      choosePosition(trackPosition + amount, true, automatic);
    }

    function canAutoplay() {
      return !disposed && !autoplayUserPaused && sectionInView && pageVisible && !drag && !moving && !root.classList.contains('is-detail-open');
    }

    function refreshVisibility() {
      if (disposed) return;
      root.classList.toggle('is-offscreen', !sectionInView);
      if (canAutoplay()) {
        if (!autoplayTimer) startAutoplay();
      } else {
        pauseAutoplay(true);
      }
    }

    function updateAutoplayControl() {
      var play = autoplayUserPaused;
      var label = play ? 'Play automatic carousel' : 'Pause automatic carousel';
      autoplayButton.setAttribute('aria-label', label);
      autoplayButton.setAttribute('title', label);
      autoplayButton.setAttribute('aria-pressed', play ? 'true' : 'false');
      autoplayButton.querySelector('[data-practice-autoplay-icon]').textContent = play ? '▶' : 'Ⅱ';
    }

    function resetProgress() {
      if (!progressFill) return;
      progressFill.classList.remove('is-running', 'is-paused');
      if (progressFrame) window.cancelAnimationFrame(progressFrame);
      progressFrame = window.requestAnimationFrame(function () {
        progressFrame = 0;
        progressFill.classList.add('is-running');
        if (!canAutoplay()) progressFill.classList.add('is-paused');
      });
    }

    function pauseAutoplay(preserveTime) {
      if (autoplayTimer) {
        if (preserveTime) autoplayRemaining = Math.max(0, autoplayDeadline - Date.now());
        window.clearTimeout(autoplayTimer);
        autoplayTimer = 0;
      }
      if (progressFill) progressFill.classList.add('is-paused');
      updateAutoplayControl();
    }

    function startAutoplay(delay) {
      if (!canAutoplay()) { pauseAutoplay(true); return; }
      if (autoplayTimer) return;
      var wait = typeof delay === 'number' ? Math.max(0, delay) : autoplayRemaining;
      autoplayRemaining = wait;
      autoplayDeadline = Date.now() + wait;
      if (progressFill) progressFill.classList.remove('is-paused');
      updateAutoplayControl();
      autoplayTimer = window.setTimeout(function () {
        autoplayTimer = 0;
        if (!canAutoplay()) { pauseAutoplay(false); return; }
        step(1, true);
      }, wait);
    }

    function scheduleAutoplay(delay) {
      if (autoplayTimer) {
        window.clearTimeout(autoplayTimer);
        autoplayTimer = 0;
      }
      autoplayRemaining = typeof delay === 'number' ? Math.max(0, delay) : AUTOPLAY_DELAY;
      resetProgress();
      startAutoplay(autoplayRemaining);
    }

    function toggleAutoplay() {
      autoplayUserPaused = !autoplayUserPaused;
      if (autoplayUserPaused) pauseAutoplay(true);
      else scheduleAutoplay(AUTOPLAY_DELAY);
      updateAutoplayControl();
    }

    function cleanupCarousel() {
      if (disposed) return;
      disposed = true;
      [autoplayTimer, titleTimer, titleInTimer, openTimer, closeTimer, resizeTimer, suppressClickTimer].forEach(function (timer) {
        if (timer) window.clearTimeout(timer);
      });
      [progressFrame, centerFrame, openFrame, closeFrame].forEach(function (frame) {
        if (frame) window.cancelAnimationFrame(frame);
      });
      autoplayTimer = titleTimer = titleInTimer = openTimer = closeTimer = resizeTimer = suppressClickTimer = 0;
      progressFrame = centerFrame = openFrame = closeFrame = 0;
      if (observer) observer.disconnect();
      if (removalObserver) removalObserver.disconnect();
    }

    function detailMarkup(service) {
      var capabilityItems = service.deliverables.slice(0, 4).map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('');
      var deliverableItems = service.deliverables.map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('');
      var roadmapItems = service.roadmap.map(function (item) { return '<li>' + escapeHTML(item) + '</li>'; }).join('');
      var fullMark = service.svg.replace('<svg class="practice-mark', '<svg class="practice-detail-art practice-mark');
      return '<div class="practice-detail-paper"><div class="practice-detail-toolbar"><span class="practice-detail-number">PRACTICE AREA <b>' + service.number + ' / 07</b></span><button class="practice-back" type="button" data-practice-close><span aria-hidden="true">←</span> BACK TO PRACTICE AREAS</button></div><div class="practice-detail-lead"><div class="practice-detail-copy practice-stagger"><span class="practice-detail-category">' + escapeHTML(service.category) + '</span><h3 class="practice-detail-title" id="practice-detail-title">' + escapeHTML(service.title) + '</h3><p class="practice-detail-tagline">' + escapeHTML(service.tagline) + '</p><p class="practice-detail-overview">' + escapeHTML(service.overview) + '</p><span class="practice-info-label">KEY CAPABILITIES</span><ul class="practice-capabilities">' + capabilityItems + '</ul><a class="practice-cta" href="contact.html">' + escapeHTML(service.cta) + ' <span aria-hidden="true">↗</span></a></div><div class="practice-art-stage practice-stagger"><div class="practice-art-orbit" aria-hidden="true"></div>' + fullMark + '<span class="practice-annotation practice-annotation-top">DMM / ' + service.number + ' — ' + escapeHTML(service.category) + '</span><span class="practice-annotation practice-annotation-bottom">FIELD NOTES <i>·</i> CAMPAIGN ARCHIVE</span><span class="practice-annotation-index" aria-hidden="true">' + service.number + '</span></div></div><div class="practice-detail-sections"><section class="practice-info-section practice-stagger"><h4>Key deliverables</h4><ul class="practice-deliverables">' + deliverableItems + '</ul></section><section class="practice-info-section practice-stagger"><h4>Execution roadmap</h4><ol class="practice-roadmap">' + roadmapItems + '</ol></section><section class="practice-info-section practice-stagger"><h4>' + escapeHTML(service.platformLabel) + '</h4><p class="practice-detail-platforms">' + escapeHTML(service.platforms) + '</p></section><section class="practice-info-section practice-outcome-section practice-stagger"><h4>Expected outcomes</h4><p class="practice-detail-outcomes">' + escapeHTML(service.outcomes) + '</p></section></div></div>';
    }

    function openDetails() {
      if (root.classList.contains('is-detail-open')) return;
      autoplayRemaining = AUTOPLAY_DELAY;
      pauseAutoplay(false);
      window.clearTimeout(closeTimer);
      var stageHeight = stage.getBoundingClientRect().height;
      stage.style.height = stageHeight + 'px';
      stage.dataset.expandedHeight = String(stageHeight);
      stage.style.overflow = 'hidden';
      void stage.offsetHeight;
      detail.innerHTML = detailMarkup(services[activeIndex]).replace('/ 07</b>', '/ ' + String(services.length).padStart(2, '0') + '</b>');
      if (services[activeIndex].pendingNote) {
        var pendingNote = document.createElement('p');
        pendingNote.className = 'practice-detail-overview practice-pending-note';
        pendingNote.innerHTML = '<strong>Scope note:</strong> ' + escapeHTML(services[activeIndex].pendingNote);
        detail.querySelector('.practice-detail-overview').insertAdjacentElement('afterend', pendingNote);
      }
      detail.setAttribute('aria-labelledby', 'practice-detail-title');
      detail.hidden = false;
      detail.setAttribute('aria-hidden', 'false');
      root.querySelector('[data-practice-open]').setAttribute('aria-expanded', 'true');
      if (activeButton) activeButton.setAttribute('aria-expanded', 'true');
      detail.style.height = '0px';
      detail.classList.remove('is-closing', 'is-open');
      detail.classList.add('is-opening');
      root.classList.add('is-detail-open');
      scene.classList.add('is-detail-open');
      stage.setAttribute('aria-hidden', 'true');
      stage.setAttribute('inert', '');
      if (openFrame) window.cancelAnimationFrame(openFrame);
      openFrame = window.requestAnimationFrame(function () {
        openFrame = 0;
        stage.style.height = '0px';
        detail.style.height = detail.scrollHeight + 'px';
        detail.classList.add('is-open');
        var closeButton = detail.querySelector('[data-practice-close]');
        if (closeButton) closeButton.focus({ preventScroll: true });
      });
      openTimer = window.setTimeout(function () {
        detail.style.height = 'auto';
        detail.classList.remove('is-opening');
        var closeButton = detail.querySelector('[data-practice-close]');
        if (closeButton) closeButton.focus({ preventScroll: true });
        openTimer = 0;
      }, reducedMotion ? 1 : 970);
    }

    function closeDetails() {
      if (!root.classList.contains('is-detail-open')) return;
      window.clearTimeout(openTimer);
      openTimer = 0;
      var currentHeight = detail.getBoundingClientRect().height;
      detail.style.height = currentHeight + 'px';
      detail.classList.remove('is-opening', 'is-open');
      detail.classList.add('is-closing');
      root.classList.remove('is-detail-open');
      scene.classList.remove('is-detail-open');
      root.querySelector('[data-practice-open]').setAttribute('aria-expanded', 'false');
      buttons.forEach(function (button) { button.setAttribute('aria-expanded', 'false'); });
      stage.removeAttribute('aria-hidden');
      stage.removeAttribute('inert');
      stage.style.height = '0px';
      stage.style.overflow = 'hidden';
      if (closeFrame) window.cancelAnimationFrame(closeFrame);
      closeFrame = window.requestAnimationFrame(function () {
        closeFrame = 0;
        stage.style.height = (Number(stage.dataset.expandedHeight) || stage.scrollHeight) + 'px';
        detail.style.height = '0px';
      });
      if (activeButton) activeButton.focus({ preventScroll: true });
      closeTimer = window.setTimeout(function () {
        detail.hidden = true;
        detail.setAttribute('aria-hidden', 'true');
        detail.setAttribute('aria-labelledby', 'practice-heading');
        detail.classList.remove('is-closing');
        detail.innerHTML = '';
        detail.style.height = '';
        stage.style.height = '';
        stage.style.overflow = '';
        if (activeButton) activeButton.focus({ preventScroll: true });
        closeTimer = 0;
        if (canAutoplay()) scheduleAutoplay(AUTOPLAY_DELAY);
        else refreshVisibility();
      }, reducedMotion ? 1 : 840);
    }

    track.innerHTML = Array.from({ length: services.length * 3 }, function (_, position) {
      return makeButton(services[position % services.length], position);
    }).join('');
    buttons = Array.prototype.slice.call(track.querySelectorAll('[data-service]'));
    trackPosition = services.length;
    setActive(services[activeIndex], false, false);
    refreshTrackMetrics();
    root.classList.add('is-offscreen');
    resetProgress();
    updateAutoplayControl();

    root.querySelector('[data-practice-prev]').addEventListener('click', function () { step(-1, false); });
    root.querySelector('[data-practice-next]').addEventListener('click', function () { step(1, false); });
    track.addEventListener('transitionend', function (event) {
      if (event.target !== track || event.propertyName !== 'transform') return;
      moving = false;
      if (trackPosition < services.length || trackPosition >= services.length * 2) {
        track.classList.add('is-snapping');
        trackPosition = services.length + activeIndex;
        syncActiveSlide();
        centerAndAnimate(trackPosition, false);
      }
      if (canAutoplay()) scheduleAutoplay(AUTOPLAY_DELAY);
    });
    root.querySelector('[data-practice-open]').addEventListener('click', openDetails);
    autoplayButton.addEventListener('click', toggleAutoplay);
    track.addEventListener('click', function (event) {
      if (suppressClick) { event.preventDefault(); suppressClick = false; return; }
      var button = event.target.closest('[data-service]');
      if (!button) return;
      var selected = services.find(function (service) { return service.key === button.dataset.service; });
      if (!selected) return;
      if (services.indexOf(selected) !== activeIndex || Number(button.dataset.slidePosition) !== trackPosition) choose(selected, true, false, Number(button.dataset.slidePosition));
      openDetails();
    });
    track.addEventListener('keydown', function (event) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Enter', ' '].includes(event.key)) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        var focusedTab = event.target.closest('[data-service]');
        var focusedService = focusedTab && services.find(function (service) { return service.key === focusedTab.dataset.service; });
        if (focusedService) {
          if (services.indexOf(focusedService) !== activeIndex || Number(focusedTab.dataset.slidePosition) !== trackPosition) choose(focusedService, true, false, Number(focusedTab.dataset.slidePosition));
          openDetails();
        }
        return;
      }
      event.preventDefault();
      if (event.key === 'Home') choose(services[0], true, false, nearestPositionFor(0));
      else if (event.key === 'End') choose(services[services.length - 1], true, false, nearestPositionFor(services.length - 1));
      else step(event.key === 'ArrowRight' ? 1 : -1, false);
      if (activeButton) activeButton.focus({ preventScroll: true });
    });
    root.querySelector('[data-practice-detail]').addEventListener('click', function (event) {
      if (event.target.closest('[data-practice-close]')) closeDetails();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && root.classList.contains('is-detail-open')) closeDetails();
    });

    viewport.addEventListener('pointerdown', function (event) {
      if (event.button !== undefined && event.button !== 0) return;
      drag = { x: event.clientX, y: event.clientY, moved: false, id: event.pointerId, startTrackX: trackX };
      pauseAutoplay(true);
      if (event.pointerType === 'mouse') viewport.setPointerCapture(event.pointerId);
    });
    viewport.addEventListener('pointermove', function (event) {
      if (!drag || drag.id !== event.pointerId) return;
      var dx = event.clientX - drag.x;
      if (Math.abs(dx) > 7 && !drag.moved) {
        drag.startTrackX = readTrackX();
        trackX = drag.startTrackX;
        drag.moved = true;
        moving = false;
        track.classList.add('is-dragging');
      }
      if (!drag.moved) return;
      track.style.transform = 'translate3d(' + (drag.startTrackX + dx) + 'px, 0, 0)';
      event.preventDefault();
    });
    function finishDrag(event) {
      if (!drag || drag.id !== event.pointerId) return;
      var dx = event.clientX - drag.x;
      var didMove = drag.moved;
      drag = null;
      if (!didMove) { scheduleAutoplay(AUTOPLAY_DELAY); return; }
      suppressClick = true;
      track.classList.remove('is-dragging');
      var threshold = Math.max(26, slideWidth * .14);
      if (Math.abs(dx) > threshold) step(dx < 0 ? 1 : -1, false);
      else { moving = false; centerAndAnimate(trackPosition, true); scheduleAutoplay(AUTOPLAY_DELAY); }
      suppressClickTimer = window.setTimeout(function () { suppressClick = false; suppressClickTimer = 0; }, 280);
    }
    viewport.addEventListener('pointerup', finishDrag);
    viewport.addEventListener('pointercancel', function () {
      drag = null;
      track.classList.remove('is-dragging');
      moving = false;
      centerAndAnimate(trackPosition, true);
      scheduleAutoplay(AUTOPLAY_DELAY);
    });

    root.addEventListener('pointermove', function (event) {
      if (event.pointerType === 'touch' || moving || root.classList.contains('is-detail-open')) return;
      var rect = activeButton.getBoundingClientRect();
      var x = (event.clientX - (rect.left + rect.width / 2)) / Math.max(rect.width / 2, 1);
      var y = (event.clientY - (rect.top + rect.height / 2)) / Math.max(rect.height / 2, 1);
      activeButton.style.setProperty('--tilt-y', (Math.max(-1, Math.min(1, x)) * 5) + 'deg');
      activeButton.style.setProperty('--tilt-x', (Math.max(-1, Math.min(1, -y)) * 3) + 'deg');
    });
    root.addEventListener('pointerleave', function () {
      buttons.forEach(function (button) { button.style.setProperty('--tilt-x', '0deg'); button.style.setProperty('--tilt-y', '0deg'); });
    });
    document.addEventListener('visibilitychange', function () {
      pageVisible = !document.hidden;
      refreshVisibility();
    });
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', function (event) {
        reducedMotion = event.matches;
        if (reducedMotion) {
          autoplayUserPaused = true;
          moving = false;
          centerAndAnimate(trackPosition, false);
          pauseAutoplay(true);
        }
        updateAutoplayControl();
        refreshVisibility();
      });
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.target !== root) return;
          sectionInView = entry.isIntersecting && entry.intersectionRatio > 0;
          refreshVisibility();
        });
      }, { threshold: 0 });
      observer.observe(root);
    } else {
      var checkSectionVisibility = function () {
        var rect = root.getBoundingClientRect();
        sectionInView = rect.bottom > 0 && rect.top < window.innerHeight;
        refreshVisibility();
      };
      window.addEventListener('scroll', checkSectionVisibility, { passive: true });
      checkSectionVisibility();
    }
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        refreshTrackMetrics();
        if (!('IntersectionObserver' in window)) {
          var rect = root.getBoundingClientRect();
          sectionInView = rect.bottom > 0 && rect.top < window.innerHeight;
          refreshVisibility();
        }
      }, 120);
    });
    window.addEventListener('pagehide', function (event) {
      if (event.persisted) pauseAutoplay(true);
      else cleanupCarousel();
    });
    window.addEventListener('pageshow', function (event) {
      if (event.persisted) refreshVisibility();
    });
    if ('MutationObserver' in window && document.body) {
      removalObserver = new MutationObserver(function () {
        if (!root.isConnected) cleanupCarousel();
      });
      removalObserver.observe(document.body, { childList: true, subtree: true });
    }
  }

  document.querySelectorAll('[data-practice-carousel]').forEach(initCarousel);
})();
