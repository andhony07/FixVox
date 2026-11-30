export interface TranslationDict {
  nav: {
    home: string;
    homeDesc: string;
    voice: string;
    voiceDesc: string;
    explore: string;
    exploreDesc: string;
    contribute: string;
    contributeDesc: string;
    contributions: string;
    contributionsDesc: string;
    history: string;
    historyDesc: string;
    mainMenu: string;
    local: string;
    tagline: string;
    engineTitle: string;
    engineDesc: string;
  };
  header: {
    dashboardTitle: string;
    dashboardSubtitle: string;
    voiceTitle: string;
    voiceSubtitle: string;
    exploreTitle: string;
    exploreSubtitle: string;
    contributeTitle: string;
    contributeSubtitle: string;
    contributionsTitle: string;
    contributionsSubtitle: string;
    historyTitle: string;
    historySubtitle: string;
    networkBadge: string;
    voiceReady: string;
    textFallback: string;
  };
  common: {
    loading: string;
    search: string;
    filter: string;
    reset: string;
    refresh: string;
    close: string;
    back: string;
    next: string;
    confirm: string;
    cancel: string;
    save: string;
    submit: string;
    submitting: string;
    viewDetails: string;
    listen: string;
    stop: string;
    steps: string;
    tools: string;
    verifiedFix: string;
    standardGuide: string;
    viewAll: string;
    browseLibrary: string;
    results: string;
    result: string;
    all: string;
  };
  home: {
    heroBadge: string;
    heroTitlePrefix: string;
    heroTitleVoice: string;
    heroDescription: string;
    trustOffline: string;
    trustDualEngine: string;
    trustZeroKeys: string;
    startSpeaking: string;
    exploreRepairs: string;
    contributeFix: string;
    consoleTitle: string;
    consoleMicHint: string;
    consoleSpeakPrompt: string;
    consoleSubPrompt: string;
    trySamplePrompt: string;
    samplePromptText: string;
    statRepairs: string;
    statRepairsDesc: string;
    statAppliances: string;
    statAppliancesDesc: string;
    statQueries: string;
    statQueriesDesc: string;
    statLanguages: string;
    statLanguagesDesc: string;
    categoriesTitle: string;
    featuredTitle: string;
    recentSearchesTitle: string;
    noRecentSearches: string;
    catWashingMachine: string;
    catWashingMachineDesc: string;
    catRefrigerator: string;
    catRefrigeratorDesc: string;
    catAirConditioner: string;
    catAirConditionerDesc: string;
    catMicrowave: string;
    catMicrowaveDesc: string;
    catWaterPurifier: string;
    catWaterPurifierDesc: string;
    catElectricFan: string;
    catElectricFanDesc: string;
  };
  voice: {
    badgeCore: string;
    badgeDual: string;
    title: string;
    description: string;
    micNotSupportedTitle: string;
    micNotSupportedDesc: string;
    permissionDeniedTitle: string;
    permissionDeniedDesc: string;
    listening: string;
    clickToSpeak: string;
    speakClearly: string;
    typeProblemHint: string;
    recognizedLabel: string;
    editableHint: string;
    textareaPlaceholder: string;
    analyzeBtn: string;
    analyzingBtn: string;
    clearBtn: string;
    presetsLabel: string;
    resultsTitle: string;
    detectedCategory: string;
    matchedSymptoms: string;
    matchedKeywords: string;
    readoutSpoken: string;
    readoutStop: string;
    solutionFound: string;
    solutionsFound: string;
    noSolutionTitle: string;
    noSolutionDesc: string;
    contributePromptBtn: string;
    stateIdle: string;
    stateListening: string;
    stateProcessing: string;
    stateSpeaking: string;
    stateError: string;
  };
  explore: {
    badge: string;
    badgeDb: string;
    title: string;
    description: string;
    contributeBtn: string;
    searchPlaceholder: string;
    categoryLabel: string;
    sourceLabel: string;
    showingRepairs: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyAction: string;
    sourceSample: string;
    sourceTechnician: string;
  };
  contribute: {
    badge: string;
    badgeNetwork: string;
    title: string;
    description: string;
    stepAppliance: string;
    stepProblem: string;
    stepDiagnosis: string;
    stepProcedure: string;
    stepToolsSafety: string;
    stepConfirm: string;
    categoryLabel: string;
    applianceNameLabel: string;
    applianceNamePlaceholder: string;
    brandLabel: string;
    brandPlaceholder: string;
    problemLabel: string;
    problemPlaceholder: string;
    problemHint: string;
    diagnosisLabel: string;
    diagnosisPlaceholder: string;
    diagnosisHint: string;
    procedureLabel: string;
    procedureDesc: string;
    addStepBtn: string;
    stepPlaceholder: string;
    toolsLabel: string;
    toolsDesc: string;
    toolsPlaceholder: string;
    safetyLabel: string;
    safetyPlaceholder: string;
    safetyHint: string;
    confirmReviewTitle: string;
    confirmReviewDesc: string;
    authorNameLabel: string;
    authorPlaceholder: string;
    finalSubmitBtn: string;
    successTitle: string;
    successDesc: string;
    viewInExploreBtn: string;
    validationAppliance: string;
    validationProblem: string;
    validationDiagnosis: string;
    validationSteps: string;
  };
  contributions: {
    badge: string;
    badgeAuthored: string;
    title: string;
    description: string;
    newContributionBtn: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyAction: string;
  };
  history: {
    badge: string;
    badgeTable: string;
    title: string;
    description: string;
    refreshBtn: string;
    colQuery: string;
    colCategory: string;
    colLanguage: string;
    colMatches: string;
    colTime: string;
    repeatAction: string;
    emptyTitle: string;
    emptyDesc: string;
  };
  safety: {
    protocolTitle: string;
    protocolFirst: string;
    protocolDesc: string;
    hazardMicrowave: string;
    hazardRefrigerant: string;
    hazardCommunity: string;
    compactWarning: string;
  };
  modal: {
    demoBadge: string;
    techBadge: string;
    readoutAll: string;
    stopReadout: string;
    reportedProblem: string;
    probableDiagnosis: string;
    safetyPrecautions: string;
    instructions: string;
    listenStep: string;
    requiredTools: string;
    closeGuide: string;
  };
  card: {
    problemLabel: string;
    diagnosisLabel: string;
    whyMatched: string;
    score: string;
    viewDetails: string;
    verifiedFix: string;
    standardGuide: string;
  };
}

export const translations: Record<'en-IN' | 'ta-IN', TranslationDict> = {
  'en-IN': {
    nav: {
      home: 'Home',
      homeDesc: 'System overview & quick actions',
      voice: 'Voice Assistant',
      voiceDesc: 'Speak appliance symptoms',
      explore: 'Explore Repairs',
      exploreDesc: 'Search & browse knowledge',
      contribute: 'Contribute Repair',
      contributeDesc: 'Share technician experience',
      contributions: 'My Contributions',
      contributionsDesc: 'Technician authored fixes',
      history: 'Search History',
      historyDesc: 'Previous voice & text queries',
      mainMenu: 'Main Menu',
      local: 'LOCAL',
      tagline: 'Every Fix Has a Voice.',
      engineTitle: 'Deterministic Engine',
      engineDesc: 'Zero external AI keys. Runs locally on SQLite with deterministic symptom matching.',
    },
    header: {
      dashboardTitle: 'Dashboard Overview',
      dashboardSubtitle: 'System health & quick diagnostic actions',
      voiceTitle: 'Voice Repair Assistant',
      voiceSubtitle: 'Dual-Engine speech recognition (en-IN & ta-IN)',
      exploreTitle: 'Explore Knowledge Library',
      exploreSubtitle: 'Structured SQLite technician repository',
      contributeTitle: 'Contribute Repair Guide',
      contributeSubtitle: 'Guided peer-verified technician submission',
      contributionsTitle: 'My Contributions',
      contributionsSubtitle: 'Technician-authored repair solutions',
      historyTitle: 'Search & Query History',
      historySubtitle: 'Persistent SQLite query audit log',
      networkBadge: 'FixVox Network',
      voiceReady: 'Voice Ready',
      textFallback: 'Text Fallback',
    },
    common: {
      loading: 'Loading...',
      search: 'Search',
      filter: 'Filter',
      reset: 'Reset',
      refresh: 'Refresh',
      close: 'Close',
      back: 'Back',
      next: 'Next',
      confirm: 'Confirm',
      cancel: 'Cancel',
      save: 'Save',
      submit: 'Submit',
      submitting: 'Submitting...',
      viewDetails: 'View Details',
      listen: 'Listen',
      stop: 'Stop',
      steps: 'Steps',
      tools: 'Tools',
      verifiedFix: 'Verified Fix',
      standardGuide: 'Standard Guide',
      viewAll: 'View All Library',
      browseLibrary: 'Browse Library',
      results: 'results',
      result: 'result',
      all: 'All',
    },
    home: {
      heroBadge: 'Voice-First Appliance Knowledge Network',
      heroTitlePrefix: 'Every Fix Has a',
      heroTitleVoice: 'Voice.',
      heroDescription: 'Speak natural Tamil or English appliance problems into your phone or PC. FixVox instantly extracts symptoms, isolates root causes, and speaks step-by-step repair solutions aloud.',
      trustOffline: '100% Offline SQLite',
      trustDualEngine: 'en-IN & ta-IN Dual Engine',
      trustZeroKeys: 'Zero external API keys',
      startSpeaking: 'Start Speaking',
      exploreRepairs: 'Explore Repairs',
      contributeFix: 'Contribute Fix',
      consoleTitle: 'Voice Console',
      consoleMicHint: 'Click the mic to speak symptoms into your browser',
      consoleSpeakPrompt: 'Voice Diagnostic Workspace',
      consoleSubPrompt: 'Tap to activate the dual-language speech engine',
      trySamplePrompt: 'Try sample voice query',
      samplePromptText: '"My washing machine is running, but water is not draining..."',
      statRepairs: 'Repair Solutions',
      statRepairsDesc: 'Verified troubleshooting guides',
      statAppliances: 'Appliance Types',
      statAppliancesDesc: 'Major home appliance classes',
      statQueries: 'Queries Handled',
      statQueriesDesc: 'Persisted diagnostic queries',
      statLanguages: 'Voice Languages',
      statLanguagesDesc: 'English (en-IN) & Tamil (ta-IN)',
      categoriesTitle: 'Appliance Categories',
      featuredTitle: 'Featured Repair Solutions',
      recentSearchesTitle: 'Recent Voice & Text Searches',
      noRecentSearches: 'No recent searches logged yet. Click "Start Speaking" above to begin!',
      catWashingMachine: 'Washing Machine',
      catWashingMachineDesc: 'Drain, spin & motor fixes',
      catRefrigerator: 'Refrigerator',
      catRefrigeratorDesc: 'Cooling, defrost & compressor',
      catAirConditioner: 'Air Conditioner',
      catAirConditionerDesc: 'Airflow, filters & leaks',
      catMicrowave: 'Microwave Oven',
      catMicrowaveDesc: 'Heating & turntable repair',
      catWaterPurifier: 'Water Purifier',
      catWaterPurifierDesc: 'RO membrane & pump filters',
      catElectricFan: 'Electric Fan',
      catElectricFanDesc: 'Capacitors & bearing wobble',
    },
    voice: {
      badgeCore: 'Core Voice Interface',
      badgeDual: 'en-IN & ta-IN Dual Engine',
      title: 'Voice Repair Assistant',
      description: 'Describe what is broken. FixVox identifies the appliance, isolates symptoms, and reads diagnostic steps aloud.',
      micNotSupportedTitle: 'Web Speech API is not natively supported in this browser',
      micNotSupportedDesc: 'Google Chrome, Microsoft Edge, and modern Chromium browsers provide full Web Speech recognition. All text-based diagnosis and SQLite repair searching remain 100% functional below.',
      permissionDeniedTitle: 'Microphone Access Denied by Browser',
      permissionDeniedDesc: 'To enable voice input: click the lock/site settings icon in your browser URL bar, change "Microphone" to "Allow", and refresh. You can also type your problem in the text box below.',
      listening: 'Listening to your voice...',
      clickToSpeak: 'Click to Speak Appliance Symptoms',
      speakClearly: 'Speak clearly in English or Tamil. Click the red button to finish.',
      typeProblemHint: 'Or type/edit your problem in the input box below.',
      recognizedLabel: 'Recognized Speech / Problem Description',
      editableHint: 'Editable before submission',
      textareaPlaceholder: 'e.g. My washing machine is running, but water is not draining...',
      analyzeBtn: 'Diagnose & Search Fix',
      analyzingBtn: 'Analyzing Symptoms...',
      clearBtn: 'Clear',
      presetsLabel: 'Quick Voice Prompts & Benchmarks (Click to load):',
      resultsTitle: 'Diagnostic Analysis & Matching Solutions',
      detectedCategory: 'Detected Appliance:',
      matchedSymptoms: 'Matched Symptoms:',
      matchedKeywords: 'Recognized Keywords:',
      readoutSpoken: 'Listen to Spoken Diagnosis',
      readoutStop: 'Stop Voice Playback',
      solutionFound: 'Troubleshooting Solution Identified',
      solutionsFound: 'Troubleshooting Solutions Identified',
      noSolutionTitle: 'No Exact Repair Found in SQLite',
      noSolutionDesc: 'No matching technician repair found for this symptom. Would you like to contribute this diagnostic fix to the network?',
      contributePromptBtn: 'Contribute This Fix Now',
      stateIdle: 'Microphone Ready',
      stateListening: 'Listening...',
      stateProcessing: 'Processing Audio...',
      stateSpeaking: 'Speaking Steps...',
      stateError: 'Voice Error',
    },
    explore: {
      badge: 'Knowledge Repository',
      badgeDb: 'Structured SQLite Database',
      title: 'Explore Repair Knowledge',
      description: 'Search peer-reviewed technician procedures, diagnostic symptom trees, and field-tested fixes.',
      contributeBtn: 'Contribute New Fix',
      searchPlaceholder: 'Search by appliance, symptom, component (e.g. drain pump, inverter, capacitor)...',
      categoryLabel: 'Category Filter:',
      sourceLabel: 'Record Source:',
      showingRepairs: 'Showing {count} verified repair guides',
      emptyTitle: 'No Matching Repair Records',
      emptyDesc: 'Try adjusting your search query, selecting "All" categories, or contributing a new repair procedure.',
      emptyAction: 'Clear All Filters',
      sourceSample: 'Verified Standard Guides',
      sourceTechnician: 'Technician Authored',
    },
    contribute: {
      badge: 'Technician Submission Portal',
      badgeNetwork: 'Peer-Reviewed Network',
      title: 'Contribute Repair Knowledge',
      description: 'Share verified diagnostics, safety steps, and component fixes. Every contribution is saved permanently to SQLite and tagged as a technician record.',
      stepAppliance: 'Appliance',
      stepProblem: 'Problem',
      stepDiagnosis: 'Diagnosis',
      stepProcedure: 'Procedure',
      stepToolsSafety: 'Tools & Safety',
      stepConfirm: 'Confirm',
      categoryLabel: 'Appliance Category *',
      applianceNameLabel: 'Specific Appliance / Model Name *',
      applianceNamePlaceholder: 'e.g. Front Load Inverter Washing Machine (8kg)',
      brandLabel: 'Brand / Manufacturer (Optional)',
      brandPlaceholder: 'e.g. LG, Samsung, IFB, Whirlpool, Daikin',
      problemLabel: 'Reported Problem / Observed Symptoms *',
      problemPlaceholder: 'Describe exact symptom: e.g. Wash cycle finishes but drum remains full of soapy water with error code OE.',
      problemHint: 'Be descriptive — FixVox keyword parsing matches user voice queries against this field.',
      diagnosisLabel: 'Probable Root Cause & Diagnosis *',
      diagnosisPlaceholder: 'e.g. Clogged drain pump coin filter or failed drain motor impeller winding.',
      diagnosisHint: 'Explain what component has failed or needs service.',
      procedureLabel: 'Step-by-Step Repair Instructions *',
      procedureDesc: 'Add ordered, actionable steps. These will be read aloud by the voice assistant.',
      addStepBtn: 'Add Next Step',
      stepPlaceholder: 'Describe step {step}: e.g. Disconnect 230V mains plug and turn off water supply tap.',
      toolsLabel: 'Required Tools & Materials (Comma-separated or click tags)',
      toolsDesc: 'Click suggested tools to add, or type custom equipment below:',
      toolsPlaceholder: 'e.g. Multimeter, Phillips Screwdriver, Drain Hose Clamp Pliers',
      safetyLabel: 'Safety Warnings & Electrical Precautions *',
      safetyPlaceholder: 'e.g. Unplug 230V power supply. Beware of hot residual water in drain tube.',
      safetyHint: 'Crucial for technician and household safety compliance.',
      confirmReviewTitle: 'Review Contribution Before SQLite Commit',
      confirmReviewDesc: 'Confirm that all diagnostic steps are technically accurate and safe for household application.',
      authorNameLabel: 'Technician Name / Handle',
      authorPlaceholder: 'e.g. Senior Technician Suresh (Chennai)',
      finalSubmitBtn: 'Confirm & Save Repair to SQLite',
      successTitle: 'Repair Solution Saved to SQLite Successfully!',
      successDesc: 'Your contribution has been permanently indexed and is now searchable by both voice queries and text.',
      viewInExploreBtn: 'View in Knowledge Library',
      validationAppliance: 'Please specify the appliance model name.',
      validationProblem: 'Please describe the observed problem.',
      validationDiagnosis: 'Please provide the probable root cause.',
      validationSteps: 'Please provide at least one repair step.',
    },
    contributions: {
      badge: 'Community Knowledge Portfolio',
      badgeAuthored: 'Technician Authored Only',
      title: 'My Contributions',
      description: 'Browse all technician-authored repairs saved to the local SQLite database. These records are isolated from demo data.',
      newContributionBtn: 'New Contribution',
      emptyTitle: 'No Technician Contributions Yet',
      emptyDesc: 'Be the first technician to share field-tested appliance procedures with the FixVox network.',
      emptyAction: 'Contribute First Repair',
    },
    history: {
      badge: 'Persistent Query Audit Log',
      badgeTable: 'SQLite `search_history` Table',
      title: 'Search History',
      description: 'Every spoken voice query and text search is indexed with timestamp, detected category, and match count.',
      refreshBtn: 'Refresh History',
      colQuery: 'Spoken / Text Query',
      colCategory: 'Detected Category',
      colLanguage: 'Language',
      colMatches: 'Matches',
      colTime: 'Indexed At',
      repeatAction: 'Repeat Diagnostic Search',
      emptyTitle: 'No Searches Logged Yet',
      emptyDesc: 'Use the Voice Assistant or search box to start logging diagnostic queries.',
    },
    safety: {
      protocolTitle: 'Mandatory Technician & Household Safety Protocol',
      protocolFirst: 'Protocol First',
      protocolDesc: 'Never open or service any appliance while it is connected to a live electrical supply. Always pull the 230V mains plug and confirm zero current.',
      hazardMicrowave: 'Microwave capacitors hold lethal charge',
      hazardRefrigerant: 'Refrigerants require HVAC gear',
      hazardCommunity: 'Community guides are advisory',
      compactWarning: 'Electrical Hazard: Disconnect 230V mains power before servicing. Microwave capacitors hold fatal voltage even when unplugged.',
    },
    modal: {
      demoBadge: 'Demonstration Dataset',
      techBadge: 'Technician Contributed',
      readoutAll: 'Readout Guidance Aloud',
      stopReadout: 'Stop Audio Readout',
      reportedProblem: 'Reported Problem & Symptoms',
      probableDiagnosis: 'Probable Root Cause & Diagnosis',
      safetyPrecautions: 'Required Safety Warnings & Precautions',
      instructions: 'Step-by-Step Repair Instructions',
      listenStep: 'Listen',
      requiredTools: 'Required Tools & Equipment',
      closeGuide: 'Close Procedure Guide',
    },
    card: {
      problemLabel: 'Problem: ',
      diagnosisLabel: 'Probable Diagnosis',
      whyMatched: 'Why this matched',
      score: 'Score',
      viewDetails: 'View Details',
      verifiedFix: 'Verified Fix',
      standardGuide: 'Standard Guide',
    },
  },
  'ta-IN': {
    nav: {
      home: 'முகப்பு',
      homeDesc: 'கணினி கண்ணோட்டம் மற்றும் விரைவுச் செயல்கள்',
      voice: 'குரல் உதவியாளர்',
      voiceDesc: 'சாதன அறிகுறிகளை குரல்வழியாகக் கூறுங்கள்',
      explore: 'பழுதுகளைத் தேடுங்கள்',
      exploreDesc: 'அறிவு களஞ்சியத்தை ஆராய்க',
      contribute: 'பழுது சேர்',
      contributeDesc: 'உங்கள் தொழில்நுட்ப அனுபவத்தைப் பகிருங்கள்',
      contributions: 'என் பங்களிப்புகள்',
      contributionsDesc: 'பதிவு செய்யப்பட்ட பழுது தீர்வுகள்',
      history: 'தேடல் வரலாறு',
      historyDesc: 'முந்தைய குரல் மற்றும் உரைத் தேடல்கள்',
      mainMenu: 'முதன்மை மெனு',
      local: 'உள்ளூர்',
      tagline: 'ஒவ்வொரு பழுதுக்கும் ஒரு குரல் உண்டு.',
      engineTitle: 'உள்ளூர் இயந்திரம்',
      engineDesc: 'வெளிப்புற AI API தேவையில்லை. உள்ளூர் SQLite தரவுத்தளத்தில் துல்லியமாக இயங்குகிறது.',
    },
    header: {
      dashboardTitle: 'முகப்பு விவரங்கள்',
      dashboardSubtitle: 'கணினி நிலை மற்றும் விரைவு கண்டறிதல்',
      voiceTitle: 'குரல் பழுதுபார்ப்பு உதவியாளர்',
      voiceSubtitle: 'இருமொழி குரல் உணர்தல் எஞ்சின் (en-IN & ta-IN)',
      exploreTitle: 'பழுதுபார்ப்பு அறிவு நூலகம்',
      exploreSubtitle: 'கட்டமைக்கப்பட்ட SQLite தொழில்நுட்ப களஞ்சியம்',
      contributeTitle: 'பழுது வழிகாட்டியைச் சேர்க்க',
      contributeSubtitle: 'சரிபார்க்கப்பட்ட தொழில்நுட்ப வல்லுநர் பதிவு',
      contributionsTitle: 'என் பங்களிப்புகள்',
      contributionsSubtitle: 'தொழில்நுட்ப வல்லுநர் வழங்கிய தீர்வுகள்',
      historyTitle: 'தேடல் மற்றும் வினவல் வரலாறு',
      historySubtitle: 'நிலைத்த SQLite வினவல் தணிக்கை பதிவு',
      networkBadge: 'ஃபிக்ஸ்வாக்ஸ் நெட்வொர்க்',
      voiceReady: 'குரல் தயார்',
      textFallback: 'உரை உள்ளீடு',
    },
    common: {
      loading: 'ஏற்றுகிறது...',
      search: 'தேடு',
      filter: 'வடிகட்டு',
      reset: 'மீட்டமை',
      refresh: 'புதுப்பி',
      close: 'மூடு',
      back: 'பின்செல்',
      next: 'அடுத்து',
      confirm: 'உறுதிசெய்',
      cancel: 'ரத்துசெய்',
      save: 'சேமி',
      submit: 'சமர்ப்பி',
      submitting: 'சமர்ப்பிக்கிறது...',
      viewDetails: 'முழு விவரங்கள்',
      listen: 'கேட்க',
      stop: 'நிறுத்து',
      steps: 'படிகள்',
      tools: 'கருவிகள்',
      verifiedFix: 'சரிபார்க்கப்பட்ட தீர்வு',
      standardGuide: 'நிலையான வழிகாட்டி',
      viewAll: 'அனைத்து நூலகத்தையும் காண்க',
      browseLibrary: 'நூலகத்தை உலாவுக',
      results: 'முடிவுகள்',
      result: 'முடிவு',
      all: 'அனைத்தும்',
    },
    home: {
      heroBadge: 'குரல்வழி சாதன பழுதுபார்ப்பு அறிவு தளம்',
      heroTitlePrefix: 'ஒவ்வொரு பழுதுக்கும் ஒரு',
      heroTitleVoice: 'குரல் உண்டு.',
      heroDescription: 'உங்கள் சாதன பிரச்சனைகளை தமிழ் அல்லது ஆங்கிலத்தில் இயல்பாகப் பேசுங்கள். ஃபிக்ஸ்வாக்ஸ் அறிகுறிகளைப் பிரித்தறிந்து, மூல காரணத்தைக் கண்டறிந்து, பழுது நீக்கும் படிகளை குரல்வழியாகக் கூறுகிறது.',
      trustOffline: '100% ஆஃப்லைன் SQLite',
      trustDualEngine: 'தமிழ் மற்றும் ஆங்கில குரல் எஞ்சின்',
      trustZeroKeys: 'வெளிப்புற API தேவையில்லை',
      startSpeaking: 'பேசத் தொடங்குங்கள்',
      exploreRepairs: 'பழுதுகளைக் காண்க',
      contributeFix: 'பழுது சேர்',
      consoleTitle: 'குரல் முனையம்',
      consoleMicHint: 'உங்கள் உலாவியில் பேச மைக்கை கிளிக் செய்யவும்',
      consoleSpeakPrompt: 'குரல் கண்டறியும் தளம்',
      consoleSubPrompt: 'இருமொழி குரல் இயந்திரத்தை இயக்க தட்டவும்',
      trySamplePrompt: 'மாதிரி வினவலை முயற்சிக்கவும்',
      samplePromptText: '"வாஷிங் மெஷின் ஓடுகிறது, ஆனால் தண்ணீர் வெளியேறவில்லை..."',
      statRepairs: 'பழுது தீர்வுகள்',
      statRepairsDesc: 'சரிபார்க்கப்பட்ட பழுது வழிகாட்டிகள்',
      statAppliances: 'சாதன வகைகள்',
      statAppliancesDesc: 'முக்கிய வீட்டு உபயோக சாதனங்கள்',
      statQueries: 'வினவல்கள்',
      statQueriesDesc: 'உள்ளூர் SQLite-ல் சேமிக்கப்பட்ட தேடல்கள்',
      statLanguages: 'குரல் மொழிகள்',
      statLanguagesDesc: 'ஆங்கிலம் (en-IN) மற்றும் தமிழ் (ta-IN)',
      categoriesTitle: 'சாதன பிரிவுகள்',
      featuredTitle: 'சிறப்பு பழுது தீர்வுகள்',
      recentSearchesTitle: 'சமீபத்திய குரல் மற்றும் உரைத் தேடல்கள்',
      noRecentSearches: 'சமீபத்திய தேடல்கள் எதுவும் இல்லை. தொடங்க மேலே உள்ள "பேசத் தொடங்குங்கள்" என்பதை அழுத்தவும்!',
      catWashingMachine: 'வாஷிங் மெஷின்',
      catWashingMachineDesc: 'நீர் வெளியேற்றம், சுழற்சி மற்றும் மோட்டார்',
      catRefrigerator: 'குளிர்சாதனப் பெட்டி (ஃபிரிட்ஜ்)',
      catRefrigeratorDesc: 'குளிரூட்டல், டிஃப்ராஸ்ட் மற்றும் கம்ப்ரசர்',
      catAirConditioner: 'ஏர் கண்டிஷனர் (ஏசி)',
      catAirConditionerDesc: 'காற்று ஓட்டம், வடிகட்டி மற்றும் கசிவு',
      catMicrowave: 'மைக்ரோவேவ் ஓவன்',
      catMicrowaveDesc: 'வெப்பமூட்டுதல் மற்றும் சுழல் தட்டு',
      catWaterPurifier: 'வாட்டர் பியூரிஃபையர்',
      catWaterPurifierDesc: 'RO சவ்வு மற்றும் பம்ப் வடிகட்டிகள்',
      catElectricFan: 'மின்விசிறி',
      catElectricFanDesc: 'மின்தேக்கி மற்றும் பேரிங் பழுது',
    },
    voice: {
      badgeCore: 'முக்கிய குரல் இடைமுகம்',
      badgeDual: 'தமிழ் மற்றும் ஆங்கில இரட்டை எஞ்சின்',
      title: 'குரல் பழுதுபார்ப்பு உதவியாளர்',
      description: 'சாதனத்தில் என்ன பிரச்சனை என்பதைப் பேசுங்கள். ஃபிக்ஸ்வாக்ஸ் சாதனத்தை அடையாளம் கண்டு, அறிகுறிகளைப் பிரித்தெடுத்து, வழிகாட்டும் படிகளைப் பேசுகிறது.',
      micNotSupportedTitle: 'இந்த உலாவியில் Web Speech API வசதி இல்லை',
      micNotSupportedDesc: 'Google Chrome, Microsoft Edge போன்ற உலாவிகள் முழுமையான குரல் உணர்தலை ஆதரிக்கின்றன. உரை உள்ளீடு மற்றும் SQLite தேடல் எப்போதும் முழுமையாகச் செயல்படும்.',
      permissionDeniedTitle: 'உலாவியில் மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டுள்ளது',
      permissionDeniedDesc: 'குரல் உள்ளீட்டை இயக்க: முகவரிப் பட்டியில் உள்ள பூட்டு ஐகானைக் கிளிக் செய்து, மைக்ரோஃபோனை "Allow" என மாற்றி புதுப்பிக்கவும்.',
      listening: 'உங்கள் குரலைக் கேட்கிறது...',
      clickToSpeak: 'சாதன அறிகுறிகளைப் பேச கிளிக் செய்யவும்',
      speakClearly: 'தமிழ் அல்லது ஆங்கிலத்தில் தெளிவாகப் பேசுங்கள். முடிக்க சிவப்பு பொத்தானை அழுத்தவும்.',
      typeProblemHint: 'அல்லது கீழே உள்ள பெட்டியில் உங்கள் பிரச்சனையை தட்டச்சு செய்யவும்.',
      recognizedLabel: 'அடையாளம் காணப்பட்ட குரல் / பிரச்சனை விளக்கம்',
      editableHint: 'சமர்ப்பிக்கும் முன் திருத்தலாம்',
      textareaPlaceholder: 'எ.கா: வாஷிங் மெஷின் ஓடுகிறது, ஆனால் தண்ணீர் வெளியேறவில்லை...',
      analyzeBtn: 'கண்டறிந்து தீர்வைத் தேடு',
      analyzingBtn: 'அறிகுறிகளை பகுப்பாய்வு செய்கிறது...',
      clearBtn: 'அழி',
      presetsLabel: 'விரைவு குரல் மாதிரி வினவல்கள் (கிளிக் செய்து முயற்சிக்கவும்):',
      resultsTitle: 'கண்டறியப்பட்ட பகுப்பாய்வு மற்றும் தீர்வுகள்',
      detectedCategory: 'கண்டறியப்பட்ட சாதனம்:',
      matchedSymptoms: 'பொருந்திய அறிகுறிகள்:',
      matchedKeywords: 'அடையாளம் காணப்பட்ட முக்கிய சொற்கள்:',
      readoutSpoken: 'குரல் வழிகாட்டலைக் கேட்க',
      readoutStop: 'குரல் வாசிப்பை நிறுத்து',
      solutionFound: 'பழுது நீக்கும் தீர்வு கண்டறியப்பட்டது',
      solutionsFound: 'பழுது நீக்கும் தீர்வுகள் கண்டறியப்பட்டன',
      noSolutionTitle: 'SQLite-ல் துல்லியமான தீர்வு கிடைக்கவில்லை',
      noSolutionDesc: 'இந்த அறிகுறிக்கு தொடர்புடைய தீர்வு இன்னும் பதிவு செய்யப்படவில்லை. இந்த பழுது நீக்கும் முறையை நீங்கள் பங்களிக்க விரும்புகிறீர்களா?',
      contributePromptBtn: 'இப்போது இந்த பழுதைச் சேருங்கள்',
      stateIdle: 'மைக்ரோஃபோன் தயார்',
      stateListening: 'கேட்கிறது...',
      stateProcessing: 'குரல் செயலாக்கம்...',
      stateSpeaking: 'படிகளைப் பேசுகிறது...',
      stateError: 'குரல் பிழை',
    },
    explore: {
      badge: 'அறிவு களஞ்சியம்',
      badgeDb: 'கட்டமைக்கப்பட்ட SQLite தரவுத்தளம்',
      title: 'பழுதுபார்ப்பு அறிவை ஆராய்க',
      description: 'தொழில்நுட்ப வல்லுநர்களால் சரிபார்க்கப்பட்ட நடைமுறைகள் மற்றும் களப் பழுதுகளைத் தேடுங்கள்.',
      contributeBtn: 'புதிய பழுது வழிகாட்டியைச் சேர்',
      searchPlaceholder: 'சாதனம், அறிகுறி, உதிரிபாகம் (எ.கா: வடிகால் பம்ப், இன்வெர்ட்டர், கெபாசிட்டர்) மூலம் தேடுங்கள்...',
      categoryLabel: 'பிரிவு வடிகட்டி:',
      sourceLabel: 'பதிவு மூலம்:',
      showingRepairs: '{count} சரிபார்க்கப்பட்ட வழிகாட்டிகள் காட்டப்படுகின்றன',
      emptyTitle: 'பொருந்தும் பழுது பதிவுகள் எதுவும் இல்லை',
      emptyDesc: 'உங்கள் தேடல் சொல்லை மாற்றவும், "அனைத்தும்" என்பதைத் தேர்ந்தெடுக்கவும் அல்லது புதிய பழுது வழிகாட்டியைப் பங்களிக்கவும்.',
      emptyAction: 'அனைத்து வடிகட்டிகளையும் மீட்டமை',
      sourceSample: 'நிலையான வழிகாட்டிகள்',
      sourceTechnician: 'தொழில்நுட்ப வல்லுநர் பதிவுகள்',
    },
    contribute: {
      badge: 'தொழில்நுட்ப வல்லுநர் தளம்',
      badgeNetwork: 'சரிபார்க்கப்பட்ட நெட்வொர்க்',
      title: 'பழுது அறிவைப் பங்களிக்கவும்',
      description: 'சரிபார்க்கப்பட்ட கண்டறிதல்கள், பாதுகாப்பு படிகள் மற்றும் உதிரிபாக பழுதுகளைப் பகிருங்கள். ஒவ்வொரு பங்களிப்பும் நிரந்தரமாக SQLite-ல் சேமிக்கப்படும்.',
      stepAppliance: 'சாதனம்',
      stepProblem: 'பிரச்சனை',
      stepDiagnosis: 'கண்டறிதல்',
      stepProcedure: 'நடைமுறை',
      stepToolsSafety: 'கருவிகள் & பாதுகாப்பு',
      stepConfirm: 'உறுதிசெய்',
      categoryLabel: 'சாதன பிரிவு *',
      applianceNameLabel: 'குறிப்பிட்ட சாதனம் / மாடல் பெயர் *',
      applianceNamePlaceholder: 'எ.கா: பிரண்ட் லோட் இன்வெர்ட்டர் வாஷிங் மெஷின் (8kg)',
      brandLabel: 'தயாரிப்பாளர் / பிராண்ட் (விருப்பமானது)',
      brandPlaceholder: 'எ.கா: LG, Samsung, IFB, Whirlpool, Daikin',
      problemLabel: 'கண்டறியப்பட்ட பிரச்சனை / அறிகுறிகள் *',
      problemPlaceholder: 'சரியான அறிகுறியை விவரிக்கவும்: எ.கா: துவைக்கும் சுழற்சி முடிகிறது, ஆனால் OE பிழைக் குறியீட்டுடன் தண்ணீர் தேங்கி நிற்கிறது.',
      problemHint: 'விளக்கமாக எழுதவும் — ஃபிக்ஸ்வாக்ஸ் குரல் வினவல்களை இந்தப் புலத்துடன் பொருத்துகிறது.',
      diagnosisLabel: 'காரணம் மற்றும் கண்டறிதல் *',
      diagnosisPlaceholder: 'எ.கா: வடிகால் பம்ப் நாணயம் வடிகட்டியில் அடைப்பு அல்லது பம்ப் மோட்டார் சுருள் பழுது.',
      diagnosisHint: 'எந்த பாகம் பழுதடைந்துள்ளது அல்லது மாற்றப்பட வேண்டும் என்பதை விளக்குங்கள்.',
      procedureLabel: 'படிப்படியான பழுது நீக்கும் வழிமுறைகள் *',
      procedureDesc: 'வரிசையான, நடைமுறை படிகளைச் சேர்க்கவும். இவை குரல் உதவியாளரால் உரக்க வாசிக்கப்படும்.',
      addStepBtn: 'அடுத்த படியைச் சேர்',
      stepPlaceholder: 'படி {step} விவரிக்கவும்: எ.கா: 230V மின்சார இணைப்பைத் துண்டித்து, தண்ணீர் குழாயை மூடவும்.',
      toolsLabel: 'தேவையான கருவிகள் மற்றும் பொருட்கள் (கமாவால் பிரிக்கவும் அல்லது குறிச்சொற்களை கிளிக் செய்யவும்)',
      toolsDesc: 'பரிந்துரைக்கப்பட்ட கருவிகளை கிளிக் செய்து சேர்க்கவும் அல்லது தட்டச்சு செய்யவும்:',
      toolsPlaceholder: 'எ.கா: மல்டிமீட்டர், ஸ்க்ரூடிரைவர், பிளேயர்',
      safetyLabel: 'பாதுகாப்பு எச்சரிக்கைகள் மற்றும் முன்னெச்சரிக்கைகள் *',
      safetyPlaceholder: 'எ.கா: 230V மின்சார இணைப்பைத் துண்டிக்கவும். சூடான தண்ணீரில் கவனமாக இருக்கவும்.',
      safetyHint: 'தொழில்நுட்ப வல்லுநர் மற்றும் குடும்பப் பாதுகாப்பிற்கு மிக முக்கியமானது.',
      confirmReviewTitle: 'SQLite-ல் சேமிக்கும் முன் சரிபார்க்கவும்',
      confirmReviewDesc: 'அனைத்துப் படிகளும் தொழில்நுட்ப ரீதியாக துல்லியமாகவும் பாதுகாப்பாகவும் இருப்பதை உறுதிப்படுத்தவும்.',
      authorNameLabel: 'தொழில்நுட்ப வல்லுநர் பெயர்',
      authorPlaceholder: 'எ.கா: மூத்த தொழில்நுட்ப வல்லுநர் சுரேஷ் (சென்னை)',
      finalSubmitBtn: 'உறுதிசெய்து SQLite-ல் சேமிக்கவும்',
      successTitle: 'பழுது தீர்வு வெற்றிகரமாக SQLite-ல் சேமிக்கப்பட்டது!',
      successDesc: 'உங்கள் பங்களிப்பு நிரந்தரமாகப் பதிவு செய்யப்பட்டு, இப்போது குரல் மற்றும் உரைத் தேடலுக்குக் கிடைக்கிறது.',
      viewInExploreBtn: 'அறிவு நூலகத்தில் காண்க',
      validationAppliance: 'சாதன மாடல் பெயரை உள்ளிடவும்.',
      validationProblem: 'பிரச்சனை அறிகுறிகளை விவரிக்கவும்.',
      validationDiagnosis: 'மூல காரணத்தைக் குறிப்பிடவும்.',
      validationSteps: 'குறைந்தபட்சம் ஒரு பழுது படியை வழங்கவும்.',
    },
    contributions: {
      badge: 'சமூக அறிவுத் தொகுப்பு',
      badgeAuthored: 'தொழில்நுட்ப வல்லுநர் பதிவுகள் மட்டுமே',
      title: 'என் பங்களிப்புகள்',
      description: 'உள்ளூர் SQLite தரவுத்தளத்தில் சேமிக்கப்பட்ட தொழில்நுட்ப வல்லுநர் பழுதுகளைக் காண்க. இவை மாதிரி தரவுகளிலிருந்து தனித்தனியாக வைக்கப்பட்டுள்ளன.',
      newContributionBtn: 'புதிய பங்களிப்பு',
      emptyTitle: 'தொழில்நுட்ப பங்களிப்புகள் எதுவும் இல்லை',
      emptyDesc: 'ஃபிக்ஸ்வாக்ஸ் நெட்வொர்க்கில் களப் பழுதுகளைப் பகிரும் முதல் தொழில்நுட்ப வல்லுநராக இருங்கள்.',
      emptyAction: 'முதல் பழுதைப் பங்களிக்கவும்',
    },
    history: {
      badge: 'நிலைத்த வினவல் தணிக்கை பதிவு',
      badgeTable: 'SQLite `search_history` அட்டவணை',
      title: 'தேடல் வரலாறு',
      description: 'ஒவ்வொரு குரல் மற்றும் உரைத் தேடலும் நேரம், கண்டறியப்பட்ட பிரிவு மற்றும் பொருந்தக்கூடிய எண்ணிக்கையுடன் பதிவு செய்யப்படுகிறது.',
      refreshBtn: 'வரலாற்றைப் புதுப்பி',
      colQuery: 'குரல் / உரை வினவல்',
      colCategory: 'கண்டறியப்பட்ட சாதனம்',
      colLanguage: 'மொழி',
      colMatches: 'பொருத்தங்கள்',
      colTime: 'பதிவு செய்யப்பட்ட நேரம்',
      repeatAction: 'மீண்டும் கண்டறியவும்',
      emptyTitle: 'தேடல்கள் எதுவும் பதிவு செய்யப்படவில்லை',
      emptyDesc: 'வினவல்களைப் பதிவு செய்ய குரல் உதவியாளர் அல்லது தேடல் பெட்டியைப் பயன்படுத்தவும்.',
    },
    safety: {
      protocolTitle: 'கட்டாய தொழில்நுட்ப மற்றும் வீட்டுப் பாதுகாப்பு வழிகாட்டுதல்',
      protocolFirst: 'பாதுகாப்பு முதன்மை',
      protocolDesc: 'மின்சார இணைப்பு இருக்கும்போது எந்த ஒரு சாதனத்தையும் திறக்கவோ பழுதுபார்க்கவோ கூடாது. எப்போதும் 230V பிளக்கை அகற்றி மின்சாரம் இல்லை என்பதை உறுதிப்படுத்தவும்.',
      hazardMicrowave: 'மைக்ரோவேவ் மின்தேக்கி அபாயகரமான மின்சாரத்தை வைத்திருக்கும்',
      hazardRefrigerant: 'குளிர்பதன வாயுக்களுக்கு சிறப்பு உபகரணங்கள் தேவை',
      hazardCommunity: 'சமூக வழிகாட்டிகள் ஆலோசனை மட்டுமே',
      compactWarning: 'மின்சார அபாயம்: பழுதுபார்க்கும் முன் 230V மின் இணைப்பைத் துண்டிக்கவும். மைக்ரோவேவ் மின்தேக்கி மின்சாரம் அணைக்கப்பட்ட பிறகும் ஆபத்தான மின்னழுத்தத்தைக் கொண்டிருக்கும்.',
    },
    modal: {
      demoBadge: 'மாதிரி தரவுத்தொகுப்பு',
      techBadge: 'தொழில்நுட்ப வல்லுநர் பங்களிப்பு',
      readoutAll: 'வழிகாட்டலை உரக்கக் கேட்க',
      stopReadout: 'வாசிப்பை நிறுத்து',
      reportedProblem: 'கண்டறியப்பட்ட பிரச்சனை மற்றும் அறிகுறிகள்',
      probableDiagnosis: 'மூல காரணம் மற்றும் கண்டறிதல்',
      safetyPrecautions: 'தேவையான பாதுகாப்பு எச்சரிக்கைகள்',
      instructions: 'படிப்படியான பழுது நீக்கும் வழிமுறைகள்',
      listenStep: 'கேட்க',
      requiredTools: 'தேவையான கருவிகள் மற்றும் உபகரணங்கள்',
      closeGuide: 'வழிகாட்டியை மூடு',
    },
    card: {
      problemLabel: 'பிரச்சனை: ',
      diagnosisLabel: 'கண்டறிதல்',
      whyMatched: 'ஏன் பொருந்தியது',
      score: 'மதிப்பெண்',
      viewDetails: 'முழு விவரங்கள்',
      verifiedFix: 'சரிபார்க்கப்பட்ட தீர்வு',
      standardGuide: 'நிலையான வழிகாட்டி',
    },
  },
};
