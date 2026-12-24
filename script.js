// ---------- COMPLETE TRANSLATIONS (EN / GU / HI) ----------
const i18n = {
  en: {
    brandName: "Vyapar Lens",
    pilotBadge: "• Vadodara Pilot",
    subtitle: "Hyper-Local Business Advisory & Financial Structuring",
    policyRef: "Policy Reference",
    exportDossier: "Export Dossier",
    printTitle: "GramNiti AI — Beneficiary Advisory & Loan Dossier",
    printSub: "Vadodara Pilot (Manjalpur • Tarsali • Makarpura) | Deterministic Rule Engine Output",
    intakeTitle: "Guided Intake",
    liveSync: "Live Sync",
    selectPocket: "1. Select Vadodara Pocket",
    wardProxy: "Ward Proxy",
    p_manjalpur_name: "Manjalpur",
    p_manjalpur_meta: "PIN 390011 • Residential",
    p_manjalpur_chip: "High Retail",
    p_tarsali_name: "Tarsali",
    p_tarsali_meta: "PIN 390009 • Semi-Urban",
    p_tarsali_chip: "NH-48 Mix",
    p_makarpura_name: "Makarpura (GIDC)",
    p_makarpura_meta: "Industrial Estate • B2B",
    p_makarpura_chip: "GIDC Hub",
    marginLabel: "2. Available Margin (10%)",
    presetMicro: "₹12k (Micro)",
    presetEdge: "₹14k (Edge)",
    presetEx: "₹1L (PDF Ex.)",
    presetCap: "₹5.2L (Cap Hit)",
    categoryLabel: "3. Proposed Business Category",
    surveyTitle: "4. Local Field Signals (Optional)",
    chkHaatText: "Site within 500m of main road / bus stop / weekly haat",
    chkB2BText: "Confirmed local B2B / repeat institutional buyer",
    chkExpText: "Prior experience or ITI/skill training in category",
    liveSummary: "Live Feasibility Summary",
    lblSchemeColon: "Scheme:",
    lblProjectCostColon: "Project Cost:",
    kpiProjectCost: "Feasible Project Cost",
    kpiMaxLoan: "Max Loan Eligibility",
    kpiScheme: "Active Scheme Tier",
    kpiEmi: "Quarterly Repayment",
    tab1: "Feasibility",
    tab2: "Scheme & EMI",
    tab3: "Pocket Comparison",
    tab4: "Officer Dossier",
    statPopLbl: "Est. Pop.",
    statHHLbl: "Households",
    statLitLbl: "Literacy",
    m1_reach: "Market Reach (5–10 km Radius)",
    m1_opp: "Opportunity Analysis",
    m1_swot: "General Business Analysis (SWOT)",
    swotNote: "Tailored to budget & pocket",
    swotSTitle: "Strengths",
    swotWTitle: "Weaknesses",
    swotOTitle: "Opportunities",
    swotTTitle: "Threats",
    m1_threats: "Threats & Bottleneck Radar",
    m1_comp: "Competitor Density Mapping",
    mappedUnitsLbl: "Mapped units found (5 km):",
    compConfNote: "Medium Confidence — informal units unmapped",
    m1_price: "Product Market Value & Pricing Strategy",
    apmcRef: "Ref: Agmarknet APMCs (Sayajipura, Padra, Vagodiya)",
    logicATitle: "Logic A: Micro Finance Scheme",
    logicBTitle: "Logic B: Term Loan Scheme",
    repChartTitle: "Quarterly Principal vs. Interest Schedule",
    repChartSub: "Moratorium quarters show accrued interest with ₹0 principal repayment",
    totalInterestLbl: "Total Interest Payable",
    wcTitle: "Working Capital & OpEx Guide",
    wcSub: "Estimated monthly operating allocation for",
    totalPayableLbl: "Est. Total Payable (Loan + Int.)",
    amortTitle: "Quarterly Amortization & Moratorium Schedule",
    thQtr: "Qtr",
    thPhase: "Phase",
    thOpening: "Opening Bal.",
    thInterest: "Interest",
    thPrincipal: "Principal",
    thTotal: "Total Payment",
    thClosing: "Closing Bal.",
    compareTitle: "Side-by-Side Vadodara Pocket Comparison",
    compareSub: "Comparing all 3 pockets for the exact same available margin",
    docChecklistTitle: "SCA Pre-Submission Document Checklist",
    doc1: "Aadhaar Card & PAN / Voter ID (Applicant)",
    doc2: "Bank Statement showing 10% Margin Capital",
    doc3: "Local Ward / Address Proof (Vadodara)",
    doc4: "Vendor Quotation / Mini Project Report",
    doc5: "Category / Income Certificate (if applicable)",
    auditLogTitle: "Deterministic Rule Audit Log",
    sourcesTitle: "Data Sources & Transparency Notes",
    src1: "Baseline Demographics: Census 2011 / LGD mappings & pincode proxies (Manjalpur PIN 390011: 86,449 pop., 19,512 HH, 81.6% literacy).",
    src2: "Industrial & MSME Demand (Makarpura): GIDC estate portals for B2B worker/supply context.",
    src3: "Raw-Material Price Proxies: Agmarknet Vadodara-district APMCs — Vadodara (Sayajipura), Padra, and Vagodiya.",
    src4: "Policy & Scheme Context: Hackathon PDF preset math strictly isolated in code; real-world Gujarat portals linked in Policy Reference.",
    modalTitle: "Policy Reference: Hackathon Preset vs. Live Gujarat Portals",
    modalNote: "Why separate them? Our deterministic calculator strictly enforces the Hackathon Problem Statement PDF rules so eligibility & EMI math are never hallucinated.",
    mThParam: "Parameter",
    mThEngine: "Hackathon PDF (Active Engine)",
    mThReal: "Real-World Reference",
    mRow1Col1: "Micro Finance Tier",
    mRow1Col2: "≤ ₹1.40L Cost | Max ₹1.25L Loan | 6.5% | 3 Yrs | 3m Morat.",
    mRow1Col3: "Verify exact limits on MyScheme.gov.in",
    mRow2Col1: "Term Loan Tier",
    mRow2Col2: "₹1.40L–₹50L Cost | Max ₹45L Loan | 8.0% | 7 Yrs | 6m Morat.",
    mRow2Col3: "Cross-check SCA ceilings on GSCDC",
    mRow3Col1: "Margin Requirement",
    mRow3Col2: "10% beneficiary margin fraction",
    mRow3Col3: "Varies by category/subsidy on e-Samaj Kalyan",
    // Dynamic Labels
    schemeMicro: "Micro Finance Scheme",
    schemeTerm: "Term Loan Scheme",
    schemeMicroShort: "Micro Finance",
    schemeTermShort: "Term Loan",
    activeRoute: "ACTIVE ROUTE",
    inactive: "Inactive",
    moratorium: "Moratorium",
    repayment: "Repayment",
    quarters: "Quarters",
    yrs: "Yrs",
    moratShort: "m Morat.",
    postMorat: "Post-moratorium",
    qtrs: "Qtrs",
    capApplied: "Cap Applied! (Max",
    underCap: "90% of Cost • Under",
    cap: "Cap",
    margin10: "Margin (10%):",
    currentlyViewing: "Currently Viewing",
    switchTo: "Switch to",
    bestPitchLabel: "Best Pitch Category",
    estPop: "Est. Pop:",
    mappedComp: "Mapped Competitors:",
    projectCostLbl: "Project Cost:",
    chartCompLabel: "Mapped Units (5 km)",
    chartPrincipal: "Principal Repaid",
    chartInterest: "Interest Accrued",
    levelHigh: "High",
    levelMedium: "Medium",
    levelLow: "Low"
  },
  gu: {
    brandName: "વ્યાપાર લેન્સ",
    pilotBadge: "• વડોદરા પાયલોટ",
    subtitle: "હાઇપર-લોકલ બિઝનેસ સલાહકાર અને નાણાકીય માળખું",
    policyRef: "નીતિ સંદર્ભ",
    exportDossier: "ડોઝિયર પ્રિન્ટ",
    printTitle: "ગ્રામનીતિ AI — લાભાર્થી સલાહ અને લોન ડોઝિયર",
    printSub: "વડોદરા પાયલોટ (માંજલપુર • તરસાલી • મકરપુરા) | નિયમ આધારિત ગણતરી",
    intakeTitle: "માર્ગદર્શિત ઇનટેક",
    liveSync: "લાઇવ સિંક",
    selectPocket: "1. વડોદરા વિસ્તાર પસંદ કરો",
    wardProxy: "વોર્ડ પ્રોક્સી",
    p_manjalpur_name: "માંજલપુર",
    p_manjalpur_meta: "PIN 390011 • રહેણાંક",
    p_manjalpur_chip: "ઉચ્ચ રિટેલ",
    p_tarsali_name: "તરસાલી",
    p_tarsali_meta: "PIN 390009 • અર્ધ-શહેરી",
    p_tarsali_chip: "NH-48 મિક્સ",
    p_makarpura_name: "મકરપુરા (GIDC)",
    p_makarpura_meta: "ઔદ્યોગિક વિસ્તાર • B2B",
    p_makarpura_chip: "GIDC હબ",
    marginLabel: "2. ઉપલબ્ધ માર્જિન (10%)",
    presetMicro: "₹12k (માઇક્રો)",
    presetEdge: "₹14k (સીમા)",
    presetEx: "₹1L (PDF ઉદા.)",
    presetCap: "₹5.2L (મર્યાદા)",
    categoryLabel: "3. સૂચિત વ્યવસાય શ્રેણી",
    surveyTitle: "4. સ્થાનિક માહિતી (વૈકલ્પિક)",
    chkHaatText: "મુખ્ય રસ્તા / બસ સ્ટોપ / બજારથી 500 મીટરમાં જગ્યા",
    chkB2BText: "નિશ્ચિત સ્થાનિક B2B / નિયમિત સંસ્થાકીય ગ્રાહક",
    chkExpText: "વ્યવસાયમાં પૂર્વ અનુભવ અથવા ITI/કૌશલ્ય તાલીમ",
    liveSummary: "લાઇવ ફીઝિબિલિટી સારાંશ",
    lblSchemeColon: "યોજના:",
    lblProjectCostColon: "પ્રોજેક્ટ ખર્ચ:",
    kpiProjectCost: "અંદાજિત પ્રોજેક્ટ ખર્ચ",
    kpiMaxLoan: "મહત્તમ લોન પાત્રતા",
    kpiScheme: "સક્રિય યોજના",
    kpiEmi: "ત્રિમાસિક હપ્તો (EMI)",
    tab1: "ફીઝિબિલિટી",
    tab2: "યોજના અને EMI",
    tab3: "વિસ્તાર તુલના",
    tab4: "ઓફિસર ડોઝિયર",
    statPopLbl: "અંદા. વસ્તી",
    statHHLbl: "પરિવારો",
    statLitLbl: "સાક્ષરતા",
    m1_reach: "બજાર પહોંચ (5–10 કિમી)",
    m1_opp: "તક વિશ્લેષણ",
    m1_swot: "સામાન્ય બિઝનેસ વિશ્લેષણ (SWOT)",
    swotNote: "બજેટ અને વિસ્તાર મુજબ",
    swotSTitle: "શક્તિઓ (Strengths)",
    swotWTitle: "નબળાઈઓ (Weaknesses)",
    swotOTitle: "તકો (Opportunities)",
    swotTTitle: "જોખમો (Threats)",
    m1_threats: "જોખમો અને અવરોધો",
    m1_comp: "હરીફોની ઘનતા",
    mappedUnitsLbl: "મેપ કરેલ એકમો (5 કિમી):",
    compConfNote: "મધ્યમ વિશ્વસનીયતા — અસંગઠિત એકમો સામેલ નથી",
    m1_price: "બજાર મૂલ્ય અને ભાવ વ્યૂહરચના",
    apmcRef: "સંદર્ભ: એગમાર્કનેટ APMC (સયાજીપુરા, પાદરા, વાઘોડિયા)",
    logicATitle: "લોજિક A: માઇક્રો ફાઇનાન્સ યોજના",
    logicBTitle: "લોજિક B: ટર્મ લોન યોજના",
    repChartTitle: "ત્રિમાસિક મુદ્દલ અને વ્યાજ પત્રક",
    repChartSub: "મોરેટોરિયમ ક્વાર્ટરમાં માત્ર વ્યાજ, ₹0 મુદ્દલ ચૂકવણી",
    totalInterestLbl: "કુલ ચૂકવવાપાત્ર વ્યાજ",
    wcTitle: "કાર્યકારી મૂડી અને ખર્ચ માર્ગદર્શિકા",
    wcSub: "અંદાજિત માસિક ખર્ચ વિભાજન:",
    totalPayableLbl: "કુલ ચૂકવણી (લોન + વ્યાજ)",
    amortTitle: "ત્રિમાસિક હપ્તા અને મોરેટોરિયમ પત્રક",
    thQtr: "ક્વાર્ટર",
    thPhase: "તબક્કો",
    thOpening: "શરૂઆતની બાકી",
    thInterest: "વ્યાજ",
    thPrincipal: "મુદ્દલ",
    thTotal: "કુલ ચુકવણી",
    thClosing: "બંધ બાકી",
    compareTitle: "વડોદરાના વિસ્તારોની તુલના",
    compareSub: "સમાન ઉપલબ્ધ માર્જિન માટે ત્રણેય વિસ્તારોની તુલના",
    docChecklistTitle: "SCA દસ્તાવેજ ચેકલિસ્ટ",
    doc1: "આધાર કાર્ડ અને PAN / મતદાર ID (અરજદાર)",
    doc2: "10% માર્જિન મૂડી દર્શાવતું બેંક સ્ટેટમેન્ટ",
    doc3: "સ્થાનિક વોર્ડ / સરનામાનો પુરાવો (વડોદરા)",
    doc4: "વેન્ડર ક્વોટેશન / મિની પ્રોજેક્ટ રિપોર્ટ",
    doc5: "જાતિ / આવકનો દાખલો (જો લાગુ હોય તો)",
    auditLogTitle: "નિયમ ઓડિટ લોગ",
    sourcesTitle: "ડેટા સ્ત્રોત અને પારદર્શિતા નોંધો",
    src1: "વસ્તી વિષયક માહિતી: વસ્તી ગણતરી 2011 / LGD મેપિંગ (માંજલપુર PIN 390011: 86,449 વસ્તી, 19,512 પરિવારો, 81.6% સાક્ષરતા).",
    src2: "ઔદ્યોગિક માંગ (મકરપુરા): GIDC એસ્ટેટ પોર્ટલ પરથી B2B અને કામદાર માંગનો સંદર્ભ.",
    src3: "કાચા માલના ભાવ: એગમાર્કનેટ વડોદરા જિલ્લાના APMC — સયાજીપુરા, પાદરા અને વાઘોડિયા.",
    src4: "નીતિ અને યોજના: હેકાથોન PDFના નિયમો કોડમાં નિશ્ચિત છે; ગુજરાત સરકારના પોર્ટલ સંદર્ભ માટે છે.",
    modalTitle: "નીતિ સંદર્ભ: હેકાથોન નિયમો વિ. ગુજરાત પોર્ટલ",
    modalNote: "આ કેલ્ક્યુલેટર ચોક્કસ ગણતરી માટે હેકાથોન PDFના નિયમોનું પાલન કરે છે.",
    mThParam: "માપદંડ",
    mThEngine: "હેકાથોન PDF (સક્રિય એન્જિન)",
    mThReal: "વાસ્તવિક સંદર્ભ",
    mRow1Col1: "માઇક્રો ફાઇનાન્સ",
    mRow1Col2: "≤ ₹1.40L ખર્ચ | મહત્તમ ₹1.25L લોન | 6.5% | 3 વર્ષ | 3 મહિના મોરે.",
    mRow1Col3: "MyScheme.gov.in પર ચકાસો",
    mRow2Col1: "ટર્મ લોન",
    mRow2Col2: "₹1.40L–₹50L ખર્ચ | મહત્તમ ₹45L લોન | 8.0% | 7 વર્ષ | 6 મહિના મોરે.",
    mRow2Col3: "GSCDC પર મર્યાદા ચકાસો",
    mRow3Col1: "માર્જિન જરૂરિયાત",
    mRow3Col2: "10% લાભાર્થી માર્જિન",
    mRow3Col3: "e-Samaj Kalyan પર શ્રેણી મુજબ",
    schemeMicro: "માઇક્રો ફાઇનાન્સ યોજના",
    schemeTerm: "ટર્મ લોન યોજના",
    schemeMicroShort: "માઇક્રો ફાઇનાન્સ",
    schemeTermShort: "ટર્મ લોન",
    activeRoute: "સક્રિય રૂટ",
    inactive: "નિષ્ક્રિય",
    moratorium: "મોરેટોરિયમ",
    repayment: "ચુકવણી",
    quarters: "ક્વાર્ટર",
    yrs: "વર્ષ",
    moratShort: "મહિના મોરે.",
    postMorat: "મોરેટોરિયમ પછી",
    qtrs: "ક્વાર્ટર",
    capApplied: "મર્યાદા લાગુ! (મહત્તમ",
    underCap: "ખર્ચના 90% • મર્યાદામાં",
    cap: "મર્યાદા",
    margin10: "માર્જિન (10%):",
    currentlyViewing: "હાલમાં જોઈ રહ્યા છો",
    switchTo: "બદલો:",
    bestPitchLabel: "શ્રેષ્ઠ વ્યવસાય શ્રેણી",
    estPop: "અંદા. વસ્તી:",
    mappedComp: "મેપ કરેલ હરીફો:",
    projectCostLbl: "પ્રોજેક્ટ ખર્ચ:",
    chartCompLabel: "મેપ કરેલ એકમો (5 કિમી)",
    chartPrincipal: "ચૂકવેલ મુદ્દલ",
    chartInterest: "વ્યાજ",
    levelHigh: "ઉચ્ચ",
    levelMedium: "મધ્યમ",
    levelLow: "ઓછું"
  },
  hi: {
    brandName: "व्यापार लेंस",
    pilotBadge: "• वडोदरा पायलट",
    subtitle: "हाइपर-लोकल बिज़नेस एडवाइजरी और वित्तीय संरचना",
    policyRef: "नीति संदर्भ",
    exportDossier: "डोज़ियर प्रिंट",
    printTitle: "ग्रामनीति AI — लाभार्थी सलाह और ऋण डोज़ियर",
    printSub: "वडोदरा पायलट (मांजलपुर • तरसाली • मकरपुरा) | नियम आधारित आउटपुट",
    intakeTitle: "गाइडेड इनटेक",
    liveSync: "लाइव सिंक",
    selectPocket: "1. वडोदरा क्षेत्र चुनें",
    wardProxy: "वार्ड प्रॉक्सी",
    p_manjalpur_name: "मांजलपुर",
    p_manjalpur_meta: "PIN 390011 • आवासीय",
    p_manjalpur_chip: "उच्च रिटेल",
    p_tarsali_name: "तरसाली",
    p_tarsali_meta: "PIN 390009 • अर्ध-शहरी",
    p_tarsali_chip: "NH-48 मिक्स",
    p_makarpura_name: "मकरपुरा (GIDC)",
    p_makarpura_meta: "औद्योगिक क्षेत्र • B2B",
    p_makarpura_chip: "GIDC हब",
    marginLabel: "2. उपलब्ध मार्जिन (10%)",
    presetMicro: "₹12k (माइक्रो)",
    presetEdge: "₹14k (सीमा)",
    presetEx: "₹1L (PDF उदा.)",
    presetCap: "₹5.2L (अधिकतम)",
    categoryLabel: "3. प्रस्तावित व्यवसाय श्रेणी",
    surveyTitle: "4. स्थानीय इनपुट (वैकल्पिक)",
    chkHaatText: "मुख्य सड़क / बस स्टॉप / साप्ताहिक हाट से 500 मीटर के भीतर",
    chkB2BText: "निश्चित स्थानीय B2B / नियमित संस्थागत खरीदार",
    chkExpText: "श्रेणी में पूर्व अनुभव या ITI/कौशल प्रशिक्षण",
    liveSummary: "लाइव फीजिबिलिटी सारांश",
    lblSchemeColon: "योजना:",
    lblProjectCostColon: "प्रोजेक्ट लागत:",
    kpiProjectCost: "संभावित प्रोजेक्ट लागत",
    kpiMaxLoan: "अधिकतम ऋण पात्रता",
    kpiScheme: "सक्रिय योजना",
    kpiEmi: "त्रैमासिक किस्त (EMI)",
    tab1: "फीजिबिलिटी",
    tab2: "योजना और EMI",
    tab3: "क्षेत्र तुलना",
    tab4: "अधिकारी डोज़ियर",
    statPopLbl: "अनुमानित जनसंख्या",
    statHHLbl: "परिवार",
    statLitLbl: "साक्षरता",
    m1_reach: "बाज़ार पहुँच (5–10 किमी)",
    m1_opp: "अवसर विश्लेषण",
    m1_swot: "सामान्य व्यवसाय विश्लेषण (SWOT)",
    swotNote: "बजट और क्षेत्र के अनुसार",
    swotSTitle: "शक्तियाँ (Strengths)",
    swotWTitle: "कमजोरियाँ (Weaknesses)",
    swotOTitle: "अवसर (Opportunities)",
    swotTTitle: "जोखिम (Threats)",
    m1_threats: "जोखिम और चुनौतियाँ",
    m1_comp: "प्रतिस्पर्धी घनत्व",
    mappedUnitsLbl: "मैप की गई इकाइयाँ (5 किमी):",
    compConfNote: "मध्यम विश्वास — अनौपचारिक इकाइयाँ शामिल नहीं",
    m1_price: "बाज़ार मूल्य और मूल्य निर्धारण",
    apmcRef: "संदर्भ: एगमार्कनेट APMC (सयाजीपुरा, पादरा, वाघोडिया)",
    logicATitle: "लॉजिक A: माइक्रो फाइनेंस योजना",
    logicBTitle: "लॉजिक B: टर्म लोन योजना",
    repChartTitle: "त्रैमासिक मूलधन बनाम ब्याज अनुसूची",
    repChartSub: "मोरेटोरियम तिमाहियों में केवल ब्याज, ₹0 मूलधन भुगतान",
    totalInterestLbl: "कुल देय ब्याज",
    wcTitle: "कार्यशील पूंजी और खर्च गाइड",
    wcSub: "अनुमानित मासिक खर्च आवंटन:",
    totalPayableLbl: "कुल देय राशि (ऋण + ब्याज)",
    amortTitle: "त्रैमासिक किस्त और मोरेटोरियम अनुसूची",
    thQtr: "तिमाही",
    thPhase: "चरण",
    thOpening: "प्रारंभिक शेष",
    thInterest: "ब्याज",
    thPrincipal: "मूलधन",
    thTotal: "कुल भुगतान",
    thClosing: "अंतिम शेष",
    compareTitle: "वडोदरा के क्षेत्रों की तुलना",
    compareSub: "समान उपलब्ध मार्जिन के लिए सभी 3 क्षेत्रों की तुलना",
    docChecklistTitle: "SCA दस्तावेज़ चेकलिस्ट",
    doc1: "आधार कार्ड और PAN / वोटर ID (आवेदक)",
    doc2: "10% मार्जिन पूंजी दर्शाने वाला बैंक स्टेटमेंट",
    doc3: "स्थानीय वार्ड / पता प्रमाण (वडोदरा)",
    doc4: "वेंडर कोटेशन / मिनी प्रोजेक्ट रिपोर्ट",
    doc5: "श्रेणी / आय प्रमाण पत्र (यदि लागू हो)",
    auditLogTitle: "नियम ऑडिट लॉग",
    sourcesTitle: "डेटा स्रोत और पारदर्शिता नोट्स",
    src1: "जनसांख्यिकी: जनगणना 2011 / LGD मैपिंग (मांजलपुर PIN 390011: 86,449 जनसंख्या, 19,512 परिवार, 81.6% साक्षरता)।",
    src2: "औद्योगिक मांग (मकरपुरा): GIDC एस्टेट पोर्टल से B2B और श्रमिक संदर्भ।",
    src3: "कच्चे माल की कीमतें: एगमार्कनेट वडोदरा जिला APMC — सयाजीपुरा, पादरा और वाघोडिया।",
    src4: "नीति और योजना: हैकथॉन PDF नियम कोड में सुरक्षित हैं; गुजरात पोर्टल संदर्भ के लिए हैं।",
    modalTitle: "नीति संदर्भ: हैकथॉन नियम बनाम गुजरात पोर्टल",
    modalNote: "यह कैलकुलेटर सटीक गणना के लिए हैकथॉन PDF नियमों का पालन करता है।",
    mThParam: "मापदंड",
    mThEngine: "हैकथॉन PDF (सक्रिय इंजन)",
    mThReal: "वास्तविक संदर्भ",
    mRow1Col1: "माइक्रो फाइनेंस",
    mRow1Col2: "≤ ₹1.40L लागत | अधिकतम ₹1.25L ऋण | 6.5% | 3 वर्ष | 3 माह मोरे.",
    mRow1Col3: "MyScheme.gov.in पर सत्यापित करें",
    mRow2Col1: "टर्म लोन",
    mRow2Col2: "₹1.40L–₹50L लागत | अधिकतम ₹45L ऋण | 8.0% | 7 वर्ष | 6 माह मोरे.",
    mRow2Col3: "GSCDC पर सीमा देखें",
    mRow3Col1: "मार्जिन आवश्यकता",
    mRow3Col2: "10% लाभार्थी मार्जिन",
    mRow3Col3: "e-Samaj Kalyan पर श्रेणी अनुसार",
    schemeMicro: "माइक्रो फाइनेंस योजना",
    schemeTerm: "टर्म लोन योजना",
    schemeMicroShort: "माइक्रो फाइनेंस",
    schemeTermShort: "टर्म लोन",
    activeRoute: "सक्रिय रूट",
    inactive: "निष्क्रिय",
    moratorium: "मोरेटोरियम",
    repayment: "चुकौती",
    quarters: "तिमाहियाँ",
    yrs: "वर्ष",
    moratShort: "माह मोरे.",
    postMorat: "मोरेटोरियम के बाद",
    qtrs: "तिमाहियाँ",
    capApplied: "सीमा लागू! (अधिकतम",
    underCap: "लागत का 90% • सीमा में",
    cap: "सीमा",
    margin10: "मार्जिन (10%):",
    currentlyViewing: "वर्तमान में देख रहे हैं",
    switchTo: "बदलें:",
    bestPitchLabel: "सर्वश्रेष्ठ व्यवसाय श्रेणी",
    estPop: "अनुमानित जनसंख्या:",
    mappedComp: "मैप किए गए प्रतिस्पर्धी:",
    projectCostLbl: "प्रोजेक्ट लागत:",
    chartCompLabel: "मैप की गई इकाइयाँ (5 किमी)",
    chartPrincipal: "चुकाया गया मूलधन",
    chartInterest: "ब्याज",
    levelHigh: "उच्च",
    levelMedium: "मध्यम",
    levelLow: "कम"
  }
};

// ---------- LOCALIZED CATEGORY NAMES ----------
const CATEGORY_LABELS = {
  'Tiffin / Prepared Snack Micro-Unit': {
    en: 'Tiffin / Prepared Snack Micro-Unit',
    gu: 'ટિફિન / નાસ્તા માઇક્રો-યુનિટ',
    hi: 'टिफिन / नाश्ता माइक्रो-यूनिट'
  },
  'Niche Retail / Kirana': {
    en: 'Niche Retail / Kirana',
    gu: 'રિટેલ / કરિયાણા દુકાન',
    hi: 'रिटेल / किराना दुकान'
  },
  'Appliance & Mobile Repair': {
    en: 'Appliance & Mobile Repair',
    gu: 'ઇલેક્ટ્રોનિક અને મોબાઇલ રિપેર',
    hi: 'उपकरण एवं मोबाइल रिपेयर'
  },
  'Cold-Chain / Dairy Booth': {
    en: 'Cold-Chain / Dairy Booth',
    gu: 'કોલ્ડ-ચેન / ડેરી બૂથ',
    hi: 'कोल्ड-चेन / डेयरी बूथ'
  },
  'Hardware & Electrical Service': {
    en: 'Hardware & Electrical Service',
    gu: 'હાર્ડવેર અને ઇલેક્ટ્રિકલ સેવા',
    hi: 'हार्डवेयर एवं इलेक्ट्रिकल सेवा'
  },
  'Industrial Canteen / Catering': {
    en: 'Industrial Canteen / Catering',
    gu: 'ઔદ્યોગિક કેન્ટીન / કેટરિંગ',
    hi: 'औद्योगिक कैंटीन / कैटरिंग'
  },
  'Packaging / PPE Supply': {
    en: 'Packaging / PPE Supply',
    gu: 'પેકેજિંગ / PPE સપ્લાય',
    hi: 'पैकेजिंग / PPE सप्लाई'
  }
};

// ---------- LOCALIZED VADODARA POCKET DATA ----------
const POCKETS = {
  manjalpur: {
    id: 'manjalpur',
    name: { en: 'Manjalpur (PIN 390011)', gu: 'માંજલપુર (PIN 390011)', hi: 'मांजलपुर (PIN 390011)' },
    shortName: { en: 'Manjalpur', gu: 'માંજલપુર', hi: 'मांजलपुर' },
    tag: { en: 'Urban Residential & Retail Belt', gu: 'શહેરી રહેણાંક અને રિટેલ વિસ્તાર', hi: 'शहरी आवासीय एवं रिटेल क्षेत्र' },
    pop: '86,449',
    hh: '19,512',
    lit: '81.6%',
    persona: {
      en: 'Dominated by household buyers, young families, and local delivery/service workers. High repeat retail and food demand with price-sensitive purchasing behavior.',
      gu: 'અહીં મુખ્યત્વે પરિવારો અને સ્થાનિક સેવા કામદારો રહે છે. દૈનિક રિટેલ અને ખોરાકની સતત માંગ છે.',
      hi: 'यहाँ मुख्य रूप से परिवार और स्थानीय सेवा कर्मी रहते हैं। दैनिक रिटेल और भोजन की निरंतर मांग रहती है।'
    },
    competitorCount: 38,
    densityLabel: { en: 'High Density', gu: 'ઉચ્ચ ઘનતા', hi: 'उच्च घनत्व' },
    baseScore: 76,
    pitchCategory: 'Tiffin / Prepared Snack Micro-Unit',
    reach: {
      en: 'Estimated 86,000+ residents within 5 km; dense residential societies linked via Manjalpur Main Road and Vishwamitri arterial corridors.',
      gu: '5 કિમીની અંદર અંદાજિત 86,000+ રહેવાસીઓ; માંજલપુર મુખ્ય રસ્તા સાથે જોડાયેલી ગાઢ સોસાયટીઓ.',
      hi: '5 किमी के भीतर अनुमानित 86,000+ निवासी; मांजलपुर मेन रोड से जुड़ी घनी सोसाइटियाँ।'
    },
    channels: {
      en: ['Society WhatsApp Groups', 'Walk-in Kirana/Counter', 'Local Tiffin Delivery', 'Evening Street Footfall'],
      gu: ['સોસાયટી વોટ્સએપ ગ્રુપ્સ', 'વોક-ઇન કાઉન્ટર', 'સ્થાનિક ટિફિન ડિલિવરી', 'સાંજની બજાર ભીડ'],
      hi: ['सोसाइटी व्हाट्सएप ग्रुप', 'वॉक-इन काउंटर', 'स्थानीय टिफिन डिलीवरी', 'शाम की बाज़ार भीड़']
    },
    opportunity: {
      en: 'Despite high general retail saturation, hygienic homemade tiffin services, millet/healthy snacks, and fast doorstep appliance repair remain underserved.',
      gu: 'સામાન્ય રિટેલ વધુ હોવા છતાં, સ્વચ્છ ઘરેલું ટિફિન, હેલ્ધી નાસ્તા અને ઝડપી રિપેરિંગ સેવાની સારી તક છે.',
      hi: 'सामान्य रिटेल अधिक होने के बावजूद स्वच्छ घरेलू टिफिन, हेल्दी नाश्ता और त्वरित रिपेयर सेवा की अच्छी मांग है।'
    },
    niche: {
      en: 'Best Pitch: Subscription-based home-style tiffin/snack micro-unit or specialized neighborhood repair counter.',
      gu: 'શ્રેષ્ઠ વિકલ્પ: સબ્સ્ક્રિપ્શન આધારિત ટિફિન/નાસ્તા યુનિટ અથવા સ્થાનિક રિપેરિંગ કાઉન્ટર.',
      hi: 'सर्वश्रेष्ठ विकल्प: सब्सक्रिप्शन आधारित टिफिन/नाश्ता यूनिट या स्थानीय रिपेयर काउंटर।'
    },
    pricing: [
      {
        title: { en: 'Suggested Ticket Size', gu: 'સૂચિત ભાવ', hi: 'सुझावित मूल्य' },
        val: { en: '₹60 – ₹120 / unit', gu: '₹60 – ₹120 / યુનિટ', hi: '₹60 – ₹120 / यूनिट' },
        note: { en: 'Aligned with price-sensitive daily family budgets', gu: 'પરિવારોના દૈનિક બજેટને અનુરૂપ', hi: 'परिवारों के दैनिक बजट के अनुरूप' }
      },
      {
        title: { en: 'Raw Material Proxy', gu: 'કાચા માલનો સ્ત્રોત', hi: 'कच्चे माल का स्रोत' },
        val: { en: 'Sayajipura APMC', gu: 'સયાજીપુરા APMC', hi: 'सयाजीपुरा APMC' },
        note: { en: 'Daily veg/grain sourcing within 9–11 km radius', gu: '9–11 કિમીમાં દૈનિક અનાજ/શાકભાજી', hi: '9–11 किमी में दैनिक अनाज/सब्जी' }
      },
      {
        title: { en: 'Target Margin', gu: 'લક્ષિત નફો (માર્જિન)', hi: 'लक्षित मार्जिन' },
        val: { en: '22% – 28% Gross', gu: '22% – 28% ગ્રોસ', hi: '22% – 28% ग्रॉस' },
        note: { en: 'Volume-driven repeat subscription model', gu: 'નિયમિત ગ્રાહકો પર આધારિત', hi: 'नियमित ग्राहकों पर आधारित' }
      }
    ],
    threats: [
      {
        name: { en: 'High Existing Retail Competition', gu: 'વધુ રિટેલ હરીફાઈ', hi: 'अधिक रिटेल प्रतिस्पर्धा' },
        level: 'High', color: 'rose',
        note: { en: '38+ mapped retail/food outlets in 5 km radius.', gu: '5 કિમીમાં 38+ રિટેલ/ફૂડ આઉટલેટ્સ.', hi: '5 किमी में 38+ रिटेल/फूड आउटलेट्स।' }
      },
      {
        name: { en: 'Commercial Rent Pressure', gu: 'દુકાન ભાડાનું દબાણ', hi: 'दुकान किराए का दबाव' },
        level: 'Medium', color: 'amber',
        note: { en: 'Higher main-road shop rents favor home-kitchen starts.', gu: 'મુખ્ય રસ્તા પર વધુ ભાડાને કારણે ઘરેથી શરૂઆત યોગ્ય.', hi: 'मुख्य सड़क पर अधिक किराए के कारण घर से शुरुआत बेहतर।' }
      },
      {
        name: { en: 'Raw Material Price Swings', gu: 'કાચા માલના ભાવમાં ફેરફાર', hi: 'कच्चे माल के दाम में उतार-चढ़ाव' },
        level: 'Low', color: 'emerald',
        note: { en: 'Mitigated by weekly bulk buying from Sayajipura APMC.', gu: 'સયાજીપુરા APMCમાંથી જથ્થાબંધ ખરીદીથી રાહત.', hi: 'सयाजीपुरा APMC से थोक खरीद से राहत।' }
      }
    ],
    categories: ['Tiffin / Prepared Snack Micro-Unit', 'Niche Retail / Kirana', 'Appliance & Mobile Repair', 'Cold-Chain / Dairy Booth']
  },
  tarsali: {
    id: 'tarsali',
    name: { en: 'Tarsali (PIN 390009)', gu: 'તરસાલી (PIN 390009)', hi: 'तरसाली (PIN 390009)' },
    shortName: { en: 'Tarsali', gu: 'તરસાલી', hi: 'तरसाली' },
    tag: { en: 'Semi-Urban & NH-48 Arterial Mix', gu: 'અર્ધ-શહેરી અને NH-48 વિસ્તાર', hi: 'अर्ध-शहरी एवं NH-48 क्षेत्र' },
    pop: '54,200 (Est.)',
    hh: '12,180',
    lit: '79.4%',
    persona: {
      en: 'Mix of daily commuters, semi-urban households, and small contractors near the NH-48 corridor. Moderate competition with steady morning/evening traffic.',
      gu: 'NH-48 નજીક દૈનિક મુસાફરો, પરિવારો અને નાના કોન્ટ્રાક્ટરોનું મિશ્રણ. મધ્યમ હરીફાઈ સાથે સતત ગ્રાહક પ્રવાહ.',
      hi: 'NH-48 के पास दैनिक यात्रियों, परिवारों और छोटे ठेकेदारों का मिश्रण। मध्यम प्रतिस्पर्धा के साथ स्थिर ग्राहक प्रवाह।'
    },
    competitorCount: 21,
    densityLabel: { en: 'Moderate Density', gu: 'મધ્યમ ઘનતા', hi: 'मध्यम घनत्व' },
    baseScore: 81,
    pitchCategory: 'Cold-Chain / Dairy Booth',
    reach: {
      en: '54,000+ local residents plus strong daily commuter flow along NH-48, Tarsali Market, and industrial fringe roads.',
      gu: '54,000+ સ્થાનિક રહેવાસીઓ અને NH-48 તથા તરસાલી બજારનો દૈનિક ટ્રાફિક.',
      hi: '54,000+ स्थानीय निवासी और NH-48 व तरसाली बाज़ार का दैनिक ट्रैफिक।'
    },
    channels: {
      en: ['Highway Commuter Stop', 'Morning Dairy Route', 'Contractor Referrals', 'Local Market Stall'],
      gu: ['હાઈવે મુસાફર સ્ટોપ', 'સવારનો ડેરી રૂટ', 'કોન્ટ્રાક્ટર રેફરલ્સ', 'સ્થાનિક બજાર સ્ટોલ'],
      hi: ['हाईवे यात्री स्टॉप', 'सुबह का डेयरी रूट', 'ठेकेदार रेफरल', 'स्थानीय बाज़ार स्टॉल']
    },
    opportunity: {
      en: 'Growing peri-urban housing societies need reliable cold-chain dairy/beverages, quick hardware supplies, and electrical service support.',
      gu: 'નવી સોસાયટીઓને વિશ્વસનીય ડેરી/કોલ્ડ-ચેન, હાર્ડવેર અને ઇલેક્ટ્રિકલ સેવાઓની જરૂર છે.',
      hi: 'नई सोसाइटियों को विश्वसनीय डेयरी/कोल्ड-चेन, हार्डवेयर और इलेक्ट्रिकल सेवाओं की आवश्यकता है।'
    },
    niche: {
      en: 'Best Pitch: Cold-chain dairy booth or small-contractor hardware & electrical servicing unit.',
      gu: 'શ્રેષ્ઠ વિકલ્પ: કોલ્ડ-ચેન ડેરી બૂથ અથવા હાર્ડવેર અને ઇલેક્ટ્રિકલ સર્વિસિંગ.',
      hi: 'सर्वश्रेष्ठ विकल्प: कोल्ड-चेन डेयरी बूथ या हार्डवेयर एवं इलेक्ट्रिकल सर्विसिंग।'
    },
    pricing: [
      {
        title: { en: 'Suggested Ticket Size', gu: 'સૂચિત ભાવ', hi: 'सुझावित मूल्य' },
        val: { en: '₹45 – ₹350 / order', gu: '₹45 – ₹350 / ઓર્ડર', hi: '₹45 – ₹350 / ऑर्डर' },
        note: { en: 'Blend of daily essentials and contractor supplies', gu: 'દૈનિક વસ્તુઓ અને કોન્ટ્રાક્ટર સપ્લાય', hi: 'दैनिक वस्तुएँ एवं ठेकेदार सप्लाई' }
      },
      {
        title: { en: 'Raw Material Proxy', gu: 'કાચા માલનો સ્ત્રોત', hi: 'कच्चे माल का स्रोत' },
        val: { en: 'Padra / Vadodara APMC', gu: 'પાદરા / વડોદરા APMC', hi: 'पादरा / वडोदरा APMC' },
        note: { en: 'Strong dairy & agri supply linkages nearby', gu: 'નજીકમાં મજબૂત ડેરી અને કૃષિ સપ્લાય', hi: 'नजदीक में मजबूत डेयरी और कृषि सप्लाई' }
      },
      {
        title: { en: 'Target Margin', gu: 'લક્ષિત નફો (માર્જિન)', hi: 'लक्षित मार्जिन' },
        val: { en: '18% – 25% Gross', gu: '18% – 25% ગ્રોસ', hi: '18% – 25% ग्रॉस' },
        note: { en: 'Steady cashflow with low spoilage via cold storage', gu: 'કોલ્ડ સ્ટોરેજથી ઓછું નુકસાન', hi: 'कोल्ड स्टोरेज से कम नुकसान' }
      }
    ],
    threats: [
      {
        name: { en: 'Seasonal Demand Shifts', gu: 'મોસમી માંગમાં ફેરફાર', hi: 'मौसमी मांग में बदलाव' },
        level: 'Medium', color: 'amber',
        note: { en: 'Summer peaks for cold-chain/dairy; monsoon slows contracting.', gu: 'ઉનાળામાં ડેરીની વધુ માંગ, ચોમાસામાં ધીમી.', hi: 'गर्मी में डेयरी की अधिक मांग, मानसून में धीमी।' }
      },
      {
        name: { en: 'Power / Cold-Chain Outage Risk', gu: 'વીજળી કાપનું જોખમ', hi: 'बिजली कटौती का जोखिम' },
        level: 'Medium', color: 'amber',
        note: { en: 'Budget for inverter/backup if running chilled inventory.', gu: 'ચિલર માટે ઇન્વર્ટર બેકઅપ રાખો.', hi: 'चिलर के लिए इन्वर्टर बैकअप रखें।' }
      },
      {
        name: { en: 'Unmapped Informal Vendors', gu: 'અસંગઠિત વિક્રેતાઓ', hi: 'अनौपचारिक विक्रेता' },
        level: 'Low', color: 'emerald',
        note: { en: 'Street-side stalls may compete on morning milk/tea.', gu: 'સવારના દૂધ/ચા માટે સ્થાનિક સ્ટોલ હરીફાઈ.', hi: 'सुबह के दूध/चाय के लिए स्थानीय स्टॉल से प्रतिस्पर्धा।' }
      }
    ],
    categories: ['Cold-Chain / Dairy Booth', 'Hardware & Electrical Service', 'Niche Retail / Kirana', 'Tiffin / Prepared Snack Micro-Unit']
  },
  makarpura: {
    id: 'makarpura',
    name: { en: 'Makarpura (GIDC Belt)', gu: 'મકરપુરા (GIDC વિસ્તાર)', hi: 'मकरपुरा (GIDC क्षेत्र)' },
    shortName: { en: 'Makarpura', gu: 'મકરપુરા', hi: 'मकरपुरा' },
    tag: { en: 'Heavy Industrial & B2B Hub', gu: 'ઔદ્યોગિક અને B2B હબ', hi: 'औद्योगिक एवं B2B हब' },
    pop: '68,900 (Est.+Shift)',
    hh: '14,450',
    lit: '80.2%',
    persona: {
      en: 'Anchored by factory workers, shift staff, SME vendors, and logistics operators inside Makarpura GIDC. Heavy B2B spillover with daily lunch/tea traffic.',
      gu: 'મકરપુરા GIDCમાં ફેક્ટરી કામદારો, શિફ્ટ સ્ટાફ અને SME વેન્ડર્સની મોટી સંખ્યા. B2B અને ભોજનની સતત માંગ.',
      hi: 'मकरपुरा GIDC में फैक्ट्री श्रमिकों, शिफ्ट स्टाफ और SME वेंडर्स की बड़ी संख्या। B2B और भोजन की निरंतर मांग।'
    },
    competitorCount: 16,
    densityLabel: { en: 'B2B Industrial', gu: 'B2B ઔદ્યોગિક', hi: 'B2B औद्योगिक' },
    baseScore: 86,
    pitchCategory: 'Industrial Canteen / Catering',
    reach: {
      en: 'High daytime worker density across GIDC estates, SME sheds, and transport hubs—plus steady evening shift-change traffic.',
      gu: 'GIDC એસ્ટેટ, SME શેડ અને ટ્રાન્સપોર્ટ હબમાં દિવસ દરમિયાન કામદારોની ઊંચી ઘનતા.',
      hi: 'GIDC एस्टेट, SME शेड और ट्रांसपोर्ट हब में दिन के समय श्रमिकों की उच्च घनत्व।'
    },
    channels: {
      en: ['GIDC Factory Contracts', 'Shift-Change Tea/Meal Point', 'SME Vendor Network', 'Direct B2B Invoicing'],
      gu: ['GIDC ફેક્ટરી કોન્ટ્રાક્ટ', 'શિફ્ટ ચા/ભોજન પોઇન્ટ', 'SME વેન્ડર નેટવર્ક', 'સીધું B2B બિલિંગ'],
      hi: ['GIDC फैक्ट्री अनुबंध', 'शिफ्ट चाय/भोजन पॉइंट', 'SME वेंडर नेटवर्क', 'सीधी B2B बिलिंग']
    },
    opportunity: {
      en: 'Organized SMEs continuously seek reliable bulk catering, packaging/PPE consumables, and quick electrical/mechanical maintenance.',
      gu: 'કંપનીઓને નિયમિત બલ્ક કેટરિંગ, પેકેજિંગ/PPE અને ઝડપી મેન્ટેનન્સ સેવાઓની જરૂર રહે છે.',
      hi: 'कंपनियों को नियमित बल्क कैटरिंग, पैकेजिंग/PPE और त्वरित मेंटेनेंस सेवाओं की आवश्यकता रहती है।'
    },
    niche: {
      en: 'Best Pitch: Shift-based industrial canteen/catering or B2B packaging, PPE & maintenance supply.',
      gu: 'શ્રેષ્ઠ વિકલ્પ: શિફ્ટ આધારિત ઔદ્યોગિક કેન્ટીન અથવા B2B પેકેજિંગ અને PPE સપ્લાય.',
      hi: 'सर्वश्रेष्ठ विकल्प: शिफ्ट आधारित औद्योगिक कैंटीन या B2B पैकेजिंग एवं PPE सप्लाई।'
    },
    pricing: [
      {
        title: { en: 'Suggested Ticket Size', gu: 'સૂચિત ભાવ', hi: 'सुझावित मूल्य' },
        val: { en: '₹70/meal or ₹2.5k+ B2B', gu: '₹70/ભોજન અથવા ₹2.5k+ B2B', hi: '₹70/भोजन या ₹2.5k+ B2B' },
        note: { en: 'Bulk recurring corporate/factory purchase orders', gu: 'ફેક્ટરી અને કંપનીઓના નિયમિત ઓર્ડર', hi: 'फैक्ट्री और कंपनियों के नियमित ऑर्डर' }
      },
      {
        title: { en: 'Raw Material Proxy', gu: 'કાચા માલનો સ્ત્રોત', hi: 'कच्चे माल का स्रोत' },
        val: { en: 'Vagodiya & Sayajipura APMC', gu: 'વાઘોડિયા અને સયાજીપુરા APMC', hi: 'वाघोडिया एवं सयाजीपुरा APMC' },
        note: { en: 'Bulk wholesale rates boost catering unit margins', gu: 'જથ્થાબંધ ભાવથી વધુ નફો', hi: 'थोक दरों से अधिक मार्जिन' }
      },
      {
        title: { en: 'Target Margin', gu: 'લક્ષિત નફો (માર્જિન)', hi: 'लक्षित मार्जिन' },
        val: { en: '25% – 34% Gross', gu: '25% – 34% ગ્રોસ', hi: '25% – 34% ग्रॉस' },
        note: { en: 'Higher ticket size and predictable weekday demand', gu: 'મોટા ઓર્ડર અને નિયમિત માંગ', hi: 'बड़े ऑर्डर और नियमित मांग' }
      }
    ],
    threats: [
      {
        name: { en: 'Single-Buyer Dependency', gu: 'એક જ ગ્રાહક પર નિર્ભરતા', hi: 'एक ही खरीदार पर निर्भरता' },
        level: 'High', color: 'rose',
        note: { en: 'Avoid relying on one factory contract; diversify across 3+ SMEs.', gu: 'ઓછામાં ઓછા 3+ SME સાથે કામ કરો.', hi: 'कम से कम 3+ SME के साथ काम करें।' }
      },
      {
        name: { en: 'B2B Payment Cycle Delays', gu: 'B2B ચુકવણીમાં વિલંબ', hi: 'B2B भुगतान में देरी' },
        level: 'Medium', color: 'amber',
        note: { en: '30-day credit terms require dedicated working capital buffer.', gu: '30 દિવસના ક્રેડિટ માટે કાર્યકારી મૂડી રાખો.', hi: '30 दिन के क्रेडिट के लिए कार्यशील पूंजी रखें।' }
      },
      {
        name: { en: 'Shift Schedule Fluctuations', gu: 'શિફ્ટ સમયમાં ફેરફાર', hi: 'शिफ्ट समय में बदलाव' },
        level: 'Low', color: 'emerald',
        note: { en: 'Industrial holidays/maintenance days reduce footfall.', gu: 'રજાના દિવસોમાં ગ્રાહકો ઘટી શકે છે.', hi: 'अवकाश के दिनों में ग्राहक कम हो सकते हैं।' }
      }
    ],
    categories: ['Industrial Canteen / Catering', 'Packaging / PPE Supply', 'Hardware & Electrical Service', 'Cold-Chain / Dairy Booth']
  }
};

const WORKING_CAPITAL_PROFILES = {
  'Tiffin / Prepared Snack Micro-Unit': [
    { label: { en: 'Raw Materials (APMC/Dairy)', gu: 'કાચો માલ (APMC/ડેરી)', hi: 'कच्चा माल (APMC/डेयरी)' }, pct: 48 },
    { label: { en: 'Fuel / Gas / Utilities', gu: 'ગેસ / વીજળી / બળતણ', hi: 'ईंधन / गैस / बिजली' }, pct: 18 },
    { label: { en: 'Packaging & Delivery', gu: 'પેકેજિંગ અને ડિલિવરી', hi: 'पैकेजिंग एवं डिलीवरी' }, pct: 16 },
    { label: { en: 'Helper Wages / Contingency', gu: 'મદદનીશ પગાર / બફર', hi: 'सहायक वेतन / बफर' }, pct: 18 }
  ],
  'Industrial Canteen / Catering': [
    { label: { en: 'Bulk Grains & Vegetables', gu: 'જથ્થાબંધ અનાજ અને શાકભાજી', hi: 'थोक अनाज एवं सब्जियाँ' }, pct: 52 },
    { label: { en: 'Commercial Gas & Power', gu: 'કોમર્શિયલ ગેસ અને વીજળી', hi: 'कमर्शियल गैस एवं बिजली' }, pct: 16 },
    { label: { en: 'Kitchen Staff Wages', gu: 'રસોડા સ્ટાફનો પગાર', hi: 'किचन स्टाफ वेतन' }, pct: 20 },
    { label: { en: 'B2B Credit Buffer', gu: 'B2B ક્રેડિટ બફર', hi: 'B2B क्रेडिट बफर' }, pct: 12 }
  ],
  'Cold-Chain / Dairy Booth': [
    { label: { en: 'Dairy & Beverage Stock', gu: 'ડેરી અને પીણાંનો સ્ટોક', hi: 'डेयरी एवं पेय स्टॉक' }, pct: 62 },
    { label: { en: 'Chiller Electricity & Backup', gu: 'ચિલર વીજળી અને બેકઅપ', hi: 'चिलर बिजली एवं बैकअप' }, pct: 16 },
    { label: { en: 'Rent / Kiosk Maintenance', gu: 'ભાડું / મેન્ટેનન્સ', hi: 'किराया / रखरखाव' }, pct: 12 },
    { label: { en: 'Shrinkage / Buffer', gu: 'નુકસાન / બફર', hi: 'नुकसान / बफर' }, pct: 10 }
  ],
  default: [
    { label: { en: 'Core Inventory / Stock', gu: 'મુખ્ય સ્ટોક', hi: 'मुख्य इन्वेंटरी / स्टॉक' }, pct: 55 },
    { label: { en: 'Rent & Utilities', gu: 'ભાડું અને વીજળી', hi: 'किराया एवं उपयोगिताएँ' }, pct: 18 },
    { label: { en: 'Local Logistics / Tools', gu: 'સ્થાનિક પરિવહન / સાધનો', hi: 'स्थानीय लॉजिस्टिक्स / उपकरण' }, pct: 12 },
    { label: { en: 'Working Cash Buffer', gu: 'રોકડ બફર', hi: 'नकद बफर' }, pct: 15 }
  ]
};

// ---------- STATE ----------
const state = {
  lang: 'en',
  pocketId: 'manjalpur',
  margin: 100000,
  category: 'Tiffin / Prepared Snack Micro-Unit',
  activeTab: 'feasibility'
};

let competitorChartInstance = null;
let repaymentChartInstance = null;

// ---------- HELPERS ----------
const t = (key) => i18n[state.lang][key] || i18n.en[key] || key;
const formatINR = (num) => '₹' + Math.round(num).toLocaleString('en-IN');
const getCatLabel = (catKey) => (CATEGORY_LABELS[catKey]?.[state.lang]) || catKey;

function computeFinancials(margin) {
  const safeMargin = Math.max(5000, Math.min(600000, Number(margin) || 100000));
  const rawProjectCost = safeMargin / 0.10;
  const isMicro = rawProjectCost <= 140000;

  const scheme = isMicro
    ? { id: 'A', name: t('schemeMicro'), shortName: t('schemeMicroShort'), rate: 0.065, years: 3, totalQuarters: 12, moratQuarters: 1, cap: 125000 }
    : { id: 'B', name: t('schemeTerm'), shortName: t('schemeTermShort'), rate: 0.08, years: 7, totalQuarters: 28, moratQuarters: 2, cap: 4500000 };

  const uncappedLoan = rawProjectCost * 0.90;
  const eligibleLoan = Math.min(uncappedLoan, scheme.cap);
  const isCapHit = uncappedLoan > scheme.cap;
  const isBoundary = Math.abs(rawProjectCost - 140000) <= 5000;
  const isAboveMaxProject = rawProjectCost > 5000000;

  const qRate = scheme.rate / 4;
  const repayQuarters = scheme.totalQuarters - scheme.moratQuarters;
  const emi = eligibleLoan * (qRate * Math.pow(1 + qRate, repayQuarters)) / (Math.pow(1 + qRate, repayQuarters) - 1);

  let balance = eligibleLoan;
  let totalInterest = 0;
  const schedule = [];

  for (let q = 1; q <= scheme.totalQuarters; q++) {
    const opening = balance;
    const interest = opening * qRate;
    let principal = 0;
    let payment = 0;
    let phaseKey = 'Repayment';

    if (q <= scheme.moratQuarters) {
      phaseKey = 'Moratorium';
      payment = interest;
    } else {
      principal = Math.min(balance, emi - interest);
      payment = principal + interest;
      balance = Math.max(0, balance - principal);
    }

    totalInterest += interest;
    schedule.push({ quarter: q, phaseKey, opening, interest, principal, payment, closing: balance });
  }

  return {
    margin: safeMargin,
    projectCost: rawProjectCost,
    uncappedLoan,
    eligibleLoan,
    isCapHit,
    isBoundary,
    isAboveMaxProject,
    scheme,
    repayQuarters,
    quarterlyEmi: emi,
    totalInterest,
    totalPayable: eligibleLoan + totalInterest,
    schedule
  };
}

function computeFeasibilityScore(pocket) {
  let score = pocket.baseScore;
  if (document.getElementById('chkHaat')?.checked) score += 4;
  if (document.getElementById('chkB2B')?.checked) score += 5;
  if (document.getElementById('chkExp')?.checked) score += 4;
  return Math.min(96, score);
}

// ---------- UI ACTIONS ----------
function populateCategories() {
  const pocket = POCKETS[state.pocketId];
  const select = document.getElementById('categorySelect');
  select.innerHTML = pocket.categories.map((c) => `<option value="${c}">${getCatLabel(c)}</option>`).join('');
  if (!pocket.categories.includes(state.category)) {
    state.category = pocket.categories[0];
  }
  select.value = state.category;
}

function selectPocket(id) {
  state.pocketId = id;
  populateCategories();
  renderAll();
}

function setMargin(val) {
  state.margin = val;
  document.getElementById('marginInput').value = val;
  document.getElementById('marginSlider').value = val;
  renderAll();
}

function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.add('hidden'));
  document.getElementById(`panel-${tabId}`).classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  if (tabId === 'feasibility' && competitorChartInstance) competitorChartInstance.resize();
  if (tabId === 'financial' && repaymentChartInstance) repaymentChartInstance.resize();
}

function setLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;

  // Apply appropriate font stack
  if (lang === 'gu') {
    document.body.style.fontFamily = "'Noto Sans Gujarati', 'Inter', sans-serif";
  } else if (lang === 'hi') {
    document.body.style.fontFamily = "'Noto Sans Devanagari', 'Inter', sans-serif";
  } else {
    document.body.style.fontFamily = "'Inter', -apple-system, BlinkMacSystemFont, sans-serif";
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.langBtn === lang);
  });

  const dict = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  // Re-populate dropdown labels and re-render all dynamic content & charts
  populateCategories();
  renderAll();
}

function togglePolicyModal(show) {
  document.getElementById('policyModal').classList.toggle('hidden', !show);
}

// ---------- RENDER ----------
function renderAll() {
  const lang = state.lang;
  const pocket = POCKETS[state.pocketId];
  const fin = computeFinancials(state.margin);
  const score = computeFeasibilityScore(pocket);

  document.querySelectorAll('.pocket-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.pocket === state.pocketId);
  });

  // Sidebar Summary
  document.getElementById('sidebarConfidence').textContent = `${score}/100`;
  document.getElementById('sidebarScoreBar').style.width = `${score}%`;
  document.getElementById('sidebarSchemeBadge').textContent =
    `${fin.scheme.shortName} (${(fin.scheme.rate * 100).toFixed(1)}%)`;
  document.getElementById('sidebarProjectCost').textContent = formatINR(fin.projectCost);

  // KPIs
  document.getElementById('kpiProjectCost').textContent = formatINR(fin.projectCost);
  document.getElementById('kpiProjectSub').textContent = `${t('margin10')} ${formatINR(fin.margin)}`;
  document.getElementById('kpiMaxLoan').textContent = formatINR(fin.eligibleLoan);
  document.getElementById('kpiLoanSub').textContent = fin.isCapHit
    ? `${t('capApplied')} ${formatINR(fin.scheme.cap)})`
    : `${t('underCap')} ${formatINR(fin.scheme.cap)} ${t('cap')}`;
  document.getElementById('kpiSchemeName').textContent = fin.scheme.name;
  document.getElementById('kpiSchemeSub').textContent =
    `${(fin.scheme.rate * 100).toFixed(1)}% p.a. • ${fin.scheme.years} ${t('yrs')} • ${fin.scheme.moratQuarters * 3}${t('moratShort')}`;
  document.getElementById('kpiQuarterlyEmi').textContent = formatINR(fin.quarterlyEmi);
  document.getElementById('kpiEmiSub').textContent = `${t('postMorat')} (${fin.repayQuarters} ${t('qtrs')})`;

  // Alert Banner
  const banner = document.getElementById('capAlertBanner');
  const bannerText = document.getElementById('capAlertText');
  if (fin.isCapHit) {
    banner.className = 'alert-banner alert-rose';
    bannerText.innerHTML = lang === 'gu'
      ? `<strong>નીતિ મર્યાદા લાગુ:</strong> 90% લોન (${formatINR(fin.uncappedLoan)}) એ <strong>${fin.scheme.name}</strong> ની મહત્તમ મર્યાદા <strong>${formatINR(fin.scheme.cap)}</strong> કરતાં વધુ છે. લોન પાત્રતા <strong>${formatINR(fin.eligibleLoan)}</strong> પર નિર્ધારિત છે.`
      : lang === 'hi'
        ? `<strong>नीति सीमा लागू:</strong> 90% ऋण (${formatINR(fin.uncappedLoan)}) <strong>${fin.scheme.name}</strong> की अधिकतम सीमा <strong>${formatINR(fin.scheme.cap)}</strong> से अधिक है। ऋण पात्रता <strong>${formatINR(fin.eligibleLoan)}</strong> पर सीमित है।`
        : `<strong>Policy Cap Triggered:</strong> Raw 90% loan (${formatINR(fin.uncappedLoan)}) exceeds the <strong>${fin.scheme.name}</strong> ceiling of <strong>${formatINR(fin.scheme.cap)}</strong>. Loan eligibility is deterministically capped at <strong>${formatINR(fin.eligibleLoan)}</strong>.`;
  } else if (fin.isBoundary) {
    banner.className = 'alert-banner alert-amber';
    bannerText.innerHTML = lang === 'gu'
      ? `<strong>સીમા ચેતવણી (₹1.40 લાખ):</strong> હાલનો પ્રોજેક્ટ ખર્ચ <strong>${formatINR(fin.projectCost)}</strong> છે.`
      : lang === 'hi'
        ? `<strong>सीमा चेतावनी (₹1.40 लाख):</strong> वर्तमान प्रोजेक्ट लागत <strong>${formatINR(fin.projectCost)}</strong> है।`
        : `<strong>Tier Boundary Alert (₹1.40 Lakh):</strong> Current Project Cost is <strong>${formatINR(fin.projectCost)}</strong>. Projects ≤ ₹1.40L route to <em>Micro Finance (6.5%)</em>; projects &gt; ₹1.40L route to <em>Term Loan (8.0%)</em>.`;
  } else {
    banner.className = 'alert-banner hidden';
  }

  // Tab 1: Feasibility
  document.getElementById('pocketTitle').textContent = pocket.name[lang];
  document.getElementById('pocketTag').textContent = pocket.tag[lang];
  document.getElementById('pocketPersona').textContent = pocket.persona[lang];
  document.getElementById('statPop').textContent = pocket.pop;
  document.getElementById('statHH').textContent = pocket.hh;
  document.getElementById('statLit').textContent = pocket.lit;
  document.getElementById('m1ReachText').textContent = pocket.reach[lang];
  document.getElementById('m1Channels').innerHTML = pocket.channels[lang]
    .map((ch) => `<span class="chip">${ch}</span>`)
    .join('');
  document.getElementById('m1OppText').textContent = pocket.opportunity[lang];
  document.getElementById('m1NicheHighlight').textContent = pocket.niche[lang];

  const catLabel = getCatLabel(state.category);
  if (lang === 'gu') {
    document.getElementById('swotS').innerHTML = `<li>${pocket.shortName.gu} માટે યોગ્ય</li><li>${fin.scheme.name} રાહત વ્યાજ</li><li>લક્ષિત બજેટ: ${formatINR(fin.projectCost)}</li>`;
    document.getElementById('swotW').innerHTML = `<li>પ્રથમ વખત લોન દસ્તાવેજીકરણ</li><li>મોરેટોરિયમમાં મર્યાદિત મૂડી</li><li>શરૂઆતમાં મેન્યુઅલ માર્કેટિંગ</li>`;
    document.getElementById('swotO').innerHTML = `<li>${catLabel} માં સારી માંગ</li><li>APMCમાંથી ઓછા ભાવે ખરીદી</li><li>UPI / WhatsApp ઓર્ડર</li>`;
    document.getElementById('swotT').innerHTML = `<li>${pocket.threats[0].name.gu}</li><li>${pocket.threats[1].name.gu}</li><li>કાચા માલના ભાવમાં વધઘટ</li>`;
  } else if (lang === 'hi') {
    document.getElementById('swotS').innerHTML = `<li>${pocket.shortName.hi} के लिए उपयुक्त</li><li>${fin.scheme.name} रियायती ब्याज</li><li>लक्षित बजट: ${formatINR(fin.projectCost)}</li>`;
    document.getElementById('swotW').innerHTML = `<li>पहली बार औपचारिक ऋण दस्तावेज़</li><li>मोरेटोरियम में सीमित कार्यशील पूंजी</li><li>प्रारंभिक मैनुअल मार्केटिंग</li>`;
    document.getElementById('swotO').innerHTML = `<li>${catLabel} में अच्छी मांग</li><li>APMC से सस्ती थोक खरीद</li><li>UPI / WhatsApp ऑर्डर</li>`;
    document.getElementById('swotT').innerHTML = `<li>${pocket.threats[0].name.hi}</li><li>${pocket.threats[1].name.hi}</li><li>कच्चे माल की कीमतों में उतार-चढ़ाव</li>`;
  } else {
    document.getElementById('swotS').innerHTML = `<li>Strong fit for ${pocket.shortName.en} persona</li><li>${fin.scheme.name} concessional interest</li><li>Focused budget: ${formatINR(fin.projectCost)}</li>`;
    document.getElementById('swotW').innerHTML = `<li>First-time formal credit documentation</li><li>Limited working capital during moratorium</li><li>Manual marketing dependency initially</li>`;
    document.getElementById('swotO').innerHTML = `<li>Underserved niche in ${catLabel}</li><li>APMC wholesale sourcing lowers COGS</li><li>Digital UPI / WhatsApp repeat ordering</li>`;
    document.getElementById('swotT').innerHTML = `<li>${pocket.threats[0].name.en}</li><li>${pocket.threats[1].name.en}</li><li>Raw-material price volatility</li>`;
  }

  document.getElementById('threatsList').innerHTML = pocket.threats
    .map((th) => {
      const lvl = th.level === 'High' ? t('levelHigh') : th.level === 'Medium' ? t('levelMedium') : t('levelLow');
      return `
        <div class="threat-item">
          <div>
            <div class="threat-title">${th.name[lang]}</div>
            <div class="threat-note">${th.note[lang]}</div>
          </div>
          <span class="badge badge-${th.color}">${lvl}</span>
        </div>
      `;
    })
    .join('');

  document.getElementById('compCount').textContent = pocket.competitorCount;
  document.getElementById('compDensityBadge').textContent = pocket.densityLabel[lang];

  document.getElementById('pricingGrid').innerHTML = pocket.pricing
    .map((p) => `
      <div class="pricing-card">
        <div class="muted-note">${p.title[lang]}</div>
        <div class="pricing-val">${p.val[lang]}</div>
        <div class="muted-note">${p.note[lang]}</div>
      </div>
    `)
    .join('');

  // Tab 2: Financial Logic Cards
  const isA = fin.scheme.id === 'A';
  document.getElementById('logicCardA').classList.toggle('active', isA);
  document.getElementById('logicCardB').classList.toggle('active', !isA);
  document.getElementById('badgeLogicA').className = `logic-badge ${isA ? 'active' : ''}`;
  document.getElementById('badgeLogicA').textContent = isA ? t('activeRoute') : t('inactive');
  document.getElementById('badgeLogicB').className = `logic-badge ${!isA ? 'active' : ''}`;
  document.getElementById('badgeLogicB').textContent = !isA ? t('activeRoute') : t('inactive');

  document.getElementById('logicAList').innerHTML = lang === 'gu'
    ? `<li>• પ્રોજેક્ટ ખર્ચ: <strong>≤ ₹1.40 લાખ</strong></li><li>• લોન: <strong>90%</strong> (મહત્તમ: <strong>₹1.25 લાખ</strong>)</li><li>• વ્યાજ / મુદત: <strong>6.5%</strong> • <strong>3 વર્ષ</strong></li><li>• મોરેટોરિયમ: <strong>3 મહિના</strong></li>`
    : lang === 'hi'
      ? `<li>• प्रोजेक्ट लागत: <strong>≤ ₹1.40 लाख</strong></li><li>• ऋण: <strong>90%</strong> (अधिकतम: <strong>₹1.25 लाख</strong>)</li><li>• ब्याज / अवधि: <strong>6.5%</strong> • <strong>3 वर्ष</strong></li><li>• मोरेटोरियम: <strong>3 माह</strong></li>`
      : `<li>• Project Cost: <strong>≤ ₹1.40 Lakh</strong></li><li>• Loan Ratio: <strong>90%</strong> (Hard Cap: <strong>₹1.25 Lakh</strong>)</li><li>• Rate / Tenure: <strong>6.5% p.a.</strong> • <strong>3 Years</strong> (12 Qtrs)</li><li>• Moratorium: <strong>3 Months</strong> (1 Qtr interest-only)</li>`;

  document.getElementById('logicBList').innerHTML = lang === 'gu'
    ? `<li>• પ્રોજેક્ટ ખર્ચ: <strong>₹1.40L થી ₹50.00L</strong></li><li>• લોન: <strong>90%</strong> (મહત્તમ: <strong>₹45.00 લાખ</strong>)</li><li>• વ્યાજ / મુદત: <strong>8.0%</strong> • <strong>7 વર્ષ</strong></li><li>• મોરેટોરિયમ: <strong>6 મહિના</strong></li>`
    : lang === 'hi'
      ? `<li>• प्रोजेक्ट लागत: <strong>₹1.40L से ₹50.00L</strong></li><li>• ऋण: <strong>90%</strong> (अधिकतम: <strong>₹45.00 लाख</strong>)</li><li>• ब्याज / अवधि: <strong>8.0%</strong> • <strong>7 वर्ष</strong></li><li>• मोरेटोरियम: <strong>6 माह</strong></li>`
      : `<li>• Project Cost: <strong>&gt; ₹1.40 Lakh to ₹50.00 Lakh</strong></li><li>• Loan Ratio: <strong>90%</strong> (Hard Cap: <strong>₹45.00 Lakh</strong>)</li><li>• Rate / Tenure: <strong>8.0% p.a.</strong> • <strong>7 Years</strong> (28 Qtrs)</li><li>• Moratorium: <strong>6 Months</strong> (2 Qtrs interest-only)</li>`;

  document.getElementById('totalInterestVal').textContent = formatINR(fin.totalInterest);
  document.getElementById('totalPayableVal').textContent = formatINR(fin.totalPayable);
  document.getElementById('amortSummaryLabel').textContent =
    `${fin.scheme.totalQuarters} ${t('quarters')} (${fin.scheme.moratQuarters} ${t('moratorium')})`;

  document.getElementById('wcCatName').textContent = catLabel;
  const wcProfile = WORKING_CAPITAL_PROFILES[state.category] || WORKING_CAPITAL_PROFILES.default;
  const estMonthlyOpEx = Math.max(8000, Math.round(fin.projectCost * 0.08));
  document.getElementById('workingCapitalBreakdown').innerHTML = wcProfile
    .map((item) => `
      <div>
        <div class="wc-label-row">
          <span>${item.label[lang]}</span>
          <strong>${item.pct}% (${formatINR((estMonthlyOpEx * item.pct) / 100)})</strong>
        </div>
        <div class="wc-track"><div class="wc-fill" style="width:${item.pct}%"></div></div>
      </div>
    `)
    .join('');

  document.getElementById('amortTableBody').innerHTML = fin.schedule
    .map((row) => {
      const phaseLabel = row.phaseKey === 'Moratorium' ? t('moratorium') : t('repayment');
      return `
        <tr class="${row.phaseKey === 'Moratorium' ? 'row-morat' : ''}">
          <td><strong>Q${row.quarter}</strong></td>
          <td><span class="phase-pill ${row.phaseKey === 'Moratorium' ? 'phase-morat' : 'phase-repay'}">${phaseLabel}</span></td>
          <td class="num">${formatINR(row.opening)}</td>
          <td class="num text-rose">${formatINR(row.interest)}</td>
          <td class="num text-teal">${formatINR(row.principal)}</td>
          <td class="num"><strong>${formatINR(row.payment)}</strong></td>
          <td class="num muted-note">${formatINR(row.closing)}</td>
        </tr>
      `;
    })
    .join('');

  // Tab 3: Comparison
  document.getElementById('compareMarginText').textContent = formatINR(fin.margin);
  document.getElementById('comparisonGrid').innerHTML = Object.values(POCKETS)
    .map((p) => {
      const pScore = computeFeasibilityScore(p);
      const isSelected = p.id === state.pocketId;
      return `
        <div class="compare-card ${isSelected ? 'active' : ''}">
          <div class="compare-top">
            <div>
              <h4>${p.shortName[lang]}</h4>
              <div class="muted-note">${p.tag[lang]}</div>
            </div>
            <span class="score-pill">${pScore}/100</span>
          </div>
          <div class="compare-rows">
            <div class="compare-row"><span>${t('estPop')}</span><strong>${p.pop}</strong></div>
            <div class="compare-row"><span>${t('mappedComp')}</span><strong>${p.competitorCount} (${p.densityLabel[lang]})</strong></div>
            <div class="compare-row"><span>${t('projectCostLbl')}</span><strong>${formatINR(fin.projectCost)}</strong></div>
            <div class="compare-pitch-label">${t('bestPitchLabel')}</div>
            <div class="compare-pitch-val">${getCatLabel(p.pitchCategory)}</div>
          </div>
          <button type="button" onclick="selectPocket('${p.id}'); switchTab('feasibility');" class="btn btn-outline full-width">
            ${isSelected ? t('currentlyViewing') : `${t('switchTo')} ${p.shortName[lang]}`}
          </button>
        </div>
      `;
    })
    .join('');

  // Tab 4: Audit Log
  const nowStr = new Date().toLocaleString('en-IN');
  document.getElementById('printTimestamp').textContent = `${nowStr}`;
  document.getElementById('auditLog').innerHTML = `
    <div>[TIME] ${nowStr}</div>
    <div>[LOCATION] ${pocket.name[lang]}</div>
    <div>[INPUT] Margin=${formatINR(fin.margin)} → Cost=${formatINR(fin.projectCost)}</div>
    <div>[RULE] Logic ${fin.scheme.id}: ${fin.scheme.name} (${(fin.scheme.rate * 100).toFixed(1)}%, ${fin.scheme.years} ${t('yrs')})</div>
    <div>[CAP] Uncapped=${formatINR(fin.uncappedLoan)} | Cap=${formatINR(fin.scheme.cap)} | Final=${formatINR(fin.eligibleLoan)}</div>
    <div>[MORAT] ${fin.scheme.moratQuarters} ${t('qtrs')} | EMI=${formatINR(fin.quarterlyEmi)}</div>
  `;

  updateCharts(fin);
  if (window.lucide) lucide.createIcons();
}

function updateCharts(fin) {
  if (!window.Chart) return;
  const lang = state.lang;

  const compCtx = document.getElementById('competitorChart').getContext('2d');
  if (competitorChartInstance) competitorChartInstance.destroy();
  competitorChartInstance = new Chart(compCtx, {
    type: 'bar',
    data: {
      labels: [POCKETS.manjalpur.shortName[lang], POCKETS.tarsali.shortName[lang], POCKETS.makarpura.shortName[lang]],
      datasets: [{
        label: t('chartCompLabel'),
        data: [38, 21, 16],
        backgroundColor: [
          state.pocketId === 'manjalpur' ? '#4f46e5' : '#cbd5e1',
          state.pocketId === 'tarsali' ? '#4f46e5' : '#cbd5e1',
          state.pocketId === 'makarpura' ? '#4f46e5' : '#cbd5e1'
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { font: { size: 10 } } },
        x: { grid: { display: false }, ticks: { font: { size: 11, weight: 'bold' } } }
      }
    }
  });

  const repCtx = document.getElementById('repaymentChart').getContext('2d');
  if (repaymentChartInstance) repaymentChartInstance.destroy();
  repaymentChartInstance = new Chart(repCtx, {
    type: 'bar',
    data: {
      labels: fin.schedule.map((s) => `Q${s.quarter}`),
      datasets: [
        { label: t('chartPrincipal'), data: fin.schedule.map((s) => Math.round(s.principal)), backgroundColor: '#0d9488', borderRadius: 4 },
        { label: t('chartInterest'), data: fin.schedule.map((s) => Math.round(s.interest)), backgroundColor: '#6366f1', borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, grid: { display: false }, ticks: { font: { size: 10 } } },
        y: {
          stacked: true,
          grid: { color: '#f1f5f9' },
          ticks: { font: { size: 10 }, callback: (v) => '₹' + (v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v) }
        }
      },
      plugins: {
        legend: { position: 'top', labels: { boxWidth: 12, font: { size: 11 } } },
        tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${formatINR(ctx.raw)}` } }
      }
    }
  });
}

// ---------- EVENT LISTENERS & INIT ----------
window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('marginInput').addEventListener('input', (e) => {
    const v = Number(e.target.value) || 0;
    state.margin = v;
    document.getElementById('marginSlider').value = Math.min(600000, Math.max(5000, v));
    renderAll();
  });

  document.getElementById('marginSlider').addEventListener('input', (e) => {
    const v = Number(e.target.value);
    state.margin = v;
    document.getElementById('marginInput').value = v;
    renderAll();
  });

  document.getElementById('categorySelect').addEventListener('change', (e) => {
    state.category = e.target.value;
    renderAll();
  });

  ['chkHaat', 'chkB2B', 'chkExp'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderAll);
  });

  populateCategories();
  switchTab('feasibility');
  renderAll();
});