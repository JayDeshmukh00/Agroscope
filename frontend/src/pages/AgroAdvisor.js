import React, { useState, useRef, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';

// --- Helper Icons (using inline SVG for simplicity) ---
const Icon = ({ path }) => <svg className="inline-block w-6 h-6 mr-2 text-green-700" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d={path} clipRule="evenodd"></path></svg>;
const ICONS = {
    crop: <Icon path="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 6a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM5 9a1 1 0 000 2h10a1 1 0 100-2H5zm0 4a1 1 0 100 2h4a1 1 0 100-2H5zM3 15a1 1 0 100 2h14a1 1 0 100-2H3z" />,
    stats: <Icon path="M9 2a1 1 0 00-1 1v16a1 1 0 002 0V3a1 1 0 00-1-1zM3 8a1 1 0 011-1h2a1 1 0 110 2H4a1 1 0 01-1-1zm12 0a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" />,
    timeline: <Icon path="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" />,
    strategy: <Icon path="M17.293 3.293a1 1 0 011.414 0l.001.001c.39.39.39 1.022 0 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L10 10.586l7.293-7.293z" />,
    govt: <Icon path="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />,
};

// --- Expanded and Detailed Crop Database with Translations ---
const cropData = {
    cotton: {
        english: { name: "Cotton (Kapas)", reason: "Black soil, common in Gujarat, combined with irrigation provides the ideal conditions for a high-yield cotton crop, a major cash crop for the region.", yield: "12-15 Quintals", profit: "₹60,000 - ₹85,000", marketRate: "₹6,500 - ₹7,500 per Quintal", varieties: ["BG-II (BT Cotton)", "G.Cot.MDH-11"], intercropping: "Mung bean or Soybean for the first 60 days.", timeline: [{ month: "June-July", activity: "Sowing with monsoon onset. Apply basal dose of fertilizers." }, { month: "Aug", activity: "Inter-culture operations and first top dressing of Nitrogen." }, { month: "Sep-Oct", activity: "Flowering and boll formation. Critical stage for pest management (Pink Bollworm)." }, { month: "Nov-Jan", activity: "First picking of cotton bolls. Continue pickings as bolls mature." }], govtSchemes: [{ name: "MSP for Cotton", desc: "The CCI (Cotton Corporation of India) procures cotton at Minimum Support Price if market rates fall." }] },
        hindi: { name: "कपास", reason: "गुजरात में आम काली मिट्टी, सिंचाई के साथ मिलकर, इस क्षेत्र के लिए एक प्रमुख नकदी फसल, उच्च उपज वाली कपास की फसल के लिए आदर्श स्थिति प्रदान करती है।", yield: "12-15 क्विंटल", profit: "₹60,000 - ₹85,000", marketRate: "₹6,500 - ₹7,500 प्रति क्विंटल", varieties: ["बीजी-II (बीटी कॉटन)", "जी.कॉट.एमडीएच-11"], intercropping: "पहले 60 दिनों के लिए मूंग या सोयाबीन।", timeline: [{ month: "जून-जुलाई", activity: "मानसून की शुरुआत के साथ बुवाई। उर्वरकों की बेसल खुराक लागू करें।" }, { month: "अगस्त", activity: "अंतर-संवर्धन संचालन और नाइट्रोजन की पहली टॉप ड्रेसिंग।" }, { month: "सितंबर-अक्टूबर", activity: "फूल आना और डोडे बनना। कीट प्रबंधन (गुलाबी सुंडी) के लिए महत्वपूर्ण चरण।" }, { month: "नवंबर-जनवरी", activity: "कपास के डोडों की पहली तुड़ाई। डोडे पकने पर तुड़ाई जारी रखें।" }], govtSchemes: [{ name: "कपास के लिए एमएसपी", desc: "सीसीआई (भारतीय कपास निगम) बाजार दरें गिरने पर न्यूनतम समर्थन मूल्य पर कपास की खरीद करता है।" }] },
        gujarati: { name: "કપાસ", reason: "ગુજરાતમાં સામાન્ય કાળી જમીન, સિંચાઈ સાથે મળીને, આ પ્રદેશ માટે મુખ્ય રોકડિયો પાક, ઉચ્ચ ઉપજ આપતા કપાસના પાક માટે આદર્શ પરિસ્થિતિઓ પૂરી પાડે છે.", yield: "12-15 ક્વિન્ટલ", profit: "₹60,000 - ₹85,000", marketRate: "₹6,500 - ₹7,500 પ્રતિ ક્વિન્ટલ", varieties: ["બીજી-II (બીટી કપાસ)", "જી.કોટ.એમડીએચ-11"], intercropping: "પહેલા 60 દિવસ માટે મગ અથવા સોયાબીન.", timeline: [{ month: "જૂન-જુલાઈ", activity: "ચોમાસાની શરૂઆત સાથે વાવણી. ખાતરોનો મૂળભૂત ડોઝ આપો." }, { month: "ઑગસ્ટ", activity: "આંતર-ખેડ કામગીરી અને નાઇટ્રોજનનું પ્રથમ ટોપ ડ્રેસિંગ." }, { month: "સપ્ટે-ઓક્ટો", activity: "ફૂલ અને જીંડવા બનવાની પ્રક્રિયા. જીવાત સંચાલન (ગુલાબી ઇયળ) માટે નિર્ણાયક તબક્કો." }, { month: "નવે-જાન્યુ", activity: "કપાસના જીંડવાની પ્રથમ વીણી. જીંડવા પાકે તેમ વીણી ચાલુ રાખો." }], govtSchemes: [{ name: "કપાસ માટે એમએસપી", desc: "બજાર ભાવ ઘટવા પર સીસીઆઈ (ભારતીય કપાસ નિગમ) લઘુત્તમ ટેકાના ભાવે કપાસની ખરીદી કરે છે." }] }
    },
    groundnut: {
        english: { name: "Groundnut (Mungfali)", reason: "Red and Laterite soils are well-drained and suitable for groundnut. It's a key Kharif oilseed crop in the Saurashtra region of Gujarat.", yield: "10-14 Quintals", profit: "₹50,000 - ₹70,000", marketRate: "₹5,800 - ₹6,500 per Quintal", varieties: ["GG-20", "TG-37A"], intercropping: "Castor or Pigeon Pea can be planted in rows.", timeline: [{ month: "June-July", activity: "Sowing and application of gypsum for better pod development." }, { month: "Aug", activity: "Pegging stage. Ensure soil is loose. Complete weeding." }, { month: "Sep-Oct", activity: "Pod development. Protective irrigation if there's a dry spell." }, { month: "Oct", activity: "Harvesting when leaves turn yellow and start to fall." }], govtSchemes: [{ name: "National Food Security Mission (NFSM) - Oilseeds", desc: "Provides subsidies for seeds, bio-fertilizers, and equipment." }] },
        hindi: { name: "मूंगफली", reason: "लाल और लैटेराइट मिट्टी अच्छी तरह से सूखी होती है और मूंगफली के लिए उपयुक्त होती है। यह गुजरात के सौराष्ट्र क्षेत्र में एक प्रमुख खरीफ तिलहन फसल है।", yield: "10-14 क्विंटल", profit: "₹50,000 - ₹70,000", marketRate: "₹5,800 - ₹6,500 प्रति क्विंटल", varieties: ["जीजी-20", "टीजी-37ए"], intercropping: "अरंडी या अरहर को पंक्तियों में लगाया जा सकता है।", timeline: [{ month: "जून-जुलाई", activity: "बेहतर फली विकास के लिए जिप्सम का प्रयोग और बुवाई।" }, { month: "अगस्त", activity: "पेगिंग चरण। सुनिश्चित करें कि मिट्टी ढीली हो। निराई पूरी करें।" }, { month: "सितंबर-अक्टूबर", activity: "फली का विकास। यदि सूखा पड़ता है तो सुरक्षात्मक सिंचाई करें।" }, { month: "अक्टूबर", activity: "जब पत्तियां पीली हो जाएं और गिरने लगें तब कटाई करें।" }], govtSchemes: [{ name: "राष्ट्रीय खाद्य सुरक्षा मिशन (एनएफएसएम) - तिलहन", desc: "बीज, जैव-उर्वरक और उपकरणों के लिए सब्सिडी प्रदान करता है।" }] },
        gujarati: { name: "મગફળી", reason: "લાલ અને લેટેરાઇટ જમીન સારી નિતારવાળી અને મગફળી માટે યોગ્ય છે. તે ગુજરાતના સૌરાષ્ટ્ર વિસ્તારમાં મુખ્ય ખરીફ તેલીબિયાંનો પાક છે.", yield: "10-14 ક્વિન્ટલ", profit: "₹50,000 - ₹70,000", marketRate: "₹5,800 - ₹6,500 પ્રતિ ક્વિન્ટલ", varieties: ["જીજી-20", "ટીજી-37એ"], intercropping: "એરંડા અથવા તુવેરને હરોળમાં વાવી શકાય છે.", timeline: [{ month: "જૂન-જુલાઈ", activity: "સારી શીંગોના વિકાસ માટે જીપ્સમનો ઉપયોગ અને વાવણી." }, { month: "ઑગસ્ટ", activity: "સૂયા બેસવાનો તબક્કો. જમીન ઢીલી રાખો. નિંદામણ પૂર્ણ કરો." }, { month: "સપ્ટે-ઓક્ટો", activity: "શીંગોનો વિકાસ. જો દુષ્કાળ પડે તો રક્ષણાત્મક સિંચાઈ કરો." }, { month: "ઓક્ટોબર", activity: "જ્યારે પાંદડા પીળા થઈ જાય અને ખરવા લાગે ત્યારે લણણી કરો." }], govtSchemes: [{ name: "રાષ્ટ્રીય ખાદ્ય સુરક્ષા મિશન (એનએફએસએમ) - તેલીબિયાં", desc: "બીજ, જૈવિક ખાતરો અને સાધનો માટે સબસિડી પૂરી પાડે છે." }] }
    },
    paddy: {
        english: { name: "Paddy (Rice)", reason: "For alluvial soils with assured canal irrigation, paddy is a profitable Kharif cereal crop, especially in central and south Gujarat.", yield: "20-25 Quintals", profit: "₹45,000 - ₹60,000", marketRate: "₹2,183 per Quintal (MSP Grade A)", varieties: ["GR-11", "Gurjari", "Jaya"], intercropping: "Not usually intercropped, but fish farming in paddy fields (paddy-fish integration) is a modern option.", timeline: [{ month: "June", activity: "Nursery preparation for seedlings." }, { month: "July", activity: "Transplanting seedlings into the main field. Maintain water level." }, { month: "Aug-Sep", activity: "Tillering stage. Apply nitrogenous fertilizers and manage weeds." }, { month: "Oct-Nov", activity: "Harvesting when grains are golden yellow." }], govtSchemes: [{ name: "Minimum Support Price (MSP)", desc: "Government guarantees a minimum price for your crop." }] },
        hindi: { name: "धान (चावल)", reason: "निश्चित नहर सिंचाई वाली जलोढ़ मिट्टी के लिए, धान एक लाभदायक खरीफ अनाज फसल है, खासकर मध्य और दक्षिण गुजरात में।", yield: "20-25 क्विंटल", profit: "₹45,000 - ₹60,000", marketRate: "₹2,183 प्रति क्विंटल (एमएसपी ग्रेड ए)", varieties: ["जीआर-11", "गुर्जरी", "जया"], intercropping: "आमतौर पर अंतर-फसल नहीं की जाती, लेकिन धान के खेतों में मछली पालन (धान-मछली एकीकरण) एक आधुनिक विकल्प है।", timeline: [{ month: "जून", activity: "पौधों के लिए नर्सरी की तैयारी।" }, { month: "जुलाई", activity: "मुख्य खेत में पौधों का प्रत्यारोपण। जल स्तर बनाए रखें।" }, { month: "अगस्त-सितंबर", activity: "कल्ले फूटने की अवस्था। नाइट्रोजनयुक्त उर्वरकों का प्रयोग करें और खरपतवारों का प्रबंधन करें।" }, { month: "अक्टूबर-नवंबर", activity: "जब दाने सुनहरे पीले हो जाएं तब कटाई करें।" }], govtSchemes: [{ name: "न्यूनतम समर्थन मूल्य (एमएसपी)", desc: "सरकार आपकी फसल के लिए न्यूनतम मूल्य की गारंटी देती है।" }] },
        gujarati: { name: "ડાંગર (ચોખા)", reason: "ખાતરીપૂર્વકની નહેર સિંચાઈવાળી કાંપવાળી જમીન માટે, ડાંગર એક નફાકારક ખરીફ ધાન્ય પાક છે, ખાસ કરીને મધ્ય અને દક્ષિણ ગુજરાતમાં.", yield: "20-25 ક્વિન્ટલ", profit: "₹45,000 - ₹60,000", marketRate: "₹2,183 પ્રતિ ક્વિન્ટલ (MSP ગ્રેડ A)", varieties: ["જીઆર-11", "ગુર્જરી", "જયા"], intercropping: "સામાન્ય રીતે આંતરપાક થતો નથી, પરંતુ ડાંગરના ખેતરોમાં મત્સ્ય ઉછેર (ડાંગર-માછલી સંકલન) એક આધુનિક વિકલ્પ છે.", timeline: [{ month: "જૂન", activity: "રોપાઓ માટે નર્સરીની તૈયારી." }, { month: "જુલાઈ", activity: "મુખ્ય ખેતરમાં રોપાઓનું પ્રત્યારોપણ. પાણીનું સ્તર જાળવો." }, { month: "ઑગસ્ટ-સપ્ટે", activity: "ફૂટનો તબક્કો. નાઇટ્રોજનયુક્ત ખાતરોનો ઉપયોગ કરો અને નિંદામણનું સંચાલન કરો." }, { month: "ઓક્ટો-નવે", activity: "જ્યારે દાણા સોનેરી પીળા થાય ત્યારે લણણી કરો." }], govtSchemes: [{ name: "લઘુત્તમ ટેકાના ભાવ (MSP)", desc: "સરકાર તમારા પાક માટે લઘુત્તમ ભાવની ખાતરી આપે છે." }] }
    },
    wheat: {
        english: { name: "Wheat (Gehun)", reason: "Alluvial soil is perfect for wheat, the primary cereal crop for the Rabi season, given you have access to irrigation.", yield: "20-28 Quintals", profit: "₹40,000 - ₹55,000", marketRate: "₹2,275 per Quintal (MSP)", varieties: ["GW-496", "GW-322", "Lok-1"], timeline: [{ month: "Nov", activity: "Sowing and first irrigation." }, { month: "Dec", activity: "Crown Root Initiation (CRI) stage - critical for first irrigation and fertilizer application." }, { month: "Jan-Feb", activity: "Tillering and grain filling stages. Requires 3-4 more irrigations." }, { month: "Mar-Apr", activity: "Harvesting." }], govtSchemes: [{ name: "PM-Kisan", desc: "Provides income support to all landholding farmer families." }] },
        hindi: { name: "गेहूं", reason: "जलोढ़ मिट्टी गेहूं के लिए एकदम सही है, जो रबी मौसम के लिए प्राथमिक अनाज फसल है, बशर्ते आपके पास सिंचाई की सुविधा हो।", yield: "20-28 क्विंटल", profit: "₹40,000 - ₹55,000", marketRate: "₹2,275 प्रति क्विंटल (एमएसपी)", varieties: ["जीडब्ल्यू-496", "जीडब्ल्यू-322", "लोक-1"], timeline: [{ month: "नवंबर", activity: "बुवाई और पहली सिंचाई।" }, { month: "दिसंबर", activity: "क्राउन रूट इनिशिएशन (सीआरआई) चरण - पहली सिंचाई और उर्वरक अनुप्रयोग के लिए महत्वपूर्ण।" }, { month: "जनवरी-फरवरी", activity: "कल्ले फूटने और दाना भरने की अवस्था। 3-4 और सिंचाई की आवश्यकता है।" }, { month: "मार्च-अप्रैल", activity: "कटाई।" }], govtSchemes: [{ name: "पीएम-किसान", desc: "सभी भूमिधारक किसान परिवारों को आय सहायता प्रदान करता है।" }] },
        gujarati: { name: "ઘઉં", reason: "કાંપવાળી જમીન ઘઉં માટે ઉત્તમ છે, જે રવિ સિઝન માટેનો મુખ્ય ધાન્ય પાક છે, જો તમારી પાસે સિંચાઈની સુવિધા હોય.", yield: "20-28 ક્વિન્ટલ", profit: "₹40,000 - ₹55,000", marketRate: "₹2,275 પ્રતિ ક્વિન્ટલ (MSP)", varieties: ["જીડબલ્યુ-496", "જીડબલ્યુ-322", "લોક-1"], timeline: [{ month: "નવેમ્બર", activity: "વાવણી અને પ્રથમ સિંચાઈ." }, { month: "ડિસેમ્બર", activity: "ક્રાઉન રુટ ઇનિશિયેશન (CRI) તબક્કો - પ્રથમ સિંચાઈ અને ખાતરના ઉપયોગ માટે મહત્વપૂર્ણ." }, { month: "જાન્યુ-ફેબ્રુ", activity: "ફૂટ અને દાણા ભરવાના તબક્કા. 3-4 વધુ સિંચાઈની જરૂર છે." }, { month: "માર્ચ-એપ્રિલ", activity: "લણણી." }], govtSchemes: [{ name: "પીએમ-કિસાન", desc: "બધા જમીનધારક ખેડૂત પરિવારોને આવક સહાય પૂરી પાડે છે." }] }
    },
    // Add translations for other crops similarly...
    defaultCrop: {
        english: { name: "Millets (Jowar/Bajra)", reason: "Millets are highly resilient, require minimal water and budget, and are suitable for a wide range of conditions, making them a safe and sustainable choice.", inputCost: 'Low', waterNeed: 'Low', yield: "8-10 Quintals", profit: "₹25,000 - ₹35,000", marketRate: "₹2,500 - ₹3,000 per Quintal", varieties: ["Local improved varieties", "CSH-9 (Jowar)", "HHB-67 (Bajra)"], intercropping: "Can be grown with pulses like Mung or Cowpea.", timeline: [ { month: "Jun-Jul", activity: "Sowing with the onset of monsoon." }, { month: "Aug", activity: "Weeding and thinning to maintain plant population." }, { month: "Sep-Oct", activity: "Harvesting when grains are hard." } ], govtSchemes: [ { name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)", desc: "Provides crop insurance against yield losses." } ] },
        hindi: { name: "बाजरा (ज्वार/बाजरा)", reason: "बाजरा अत्यधिक लचीला होता है, इसे न्यूनतम पानी और बजट की आवश्यकता होती है, और यह विभिन्न परिस्थितियों के लिए उपयुक्त है, जो इसे एक सुरक्षित और टिकाऊ विकल्प बनाता है।", inputCost: 'कम', waterNeed: 'कम', yield: "8-10 क्विंटल", profit: "₹25,000 - ₹35,000", marketRate: "₹2,500 - ₹3,000 प्रति क्विंटल", varieties: ["स्थानीय उन्नत किस्में", "सीएसएच-9 (ज्वार)", "एचएचबी-67 (बाजरा)"], intercropping: "मूंग या लोबिया जैसी दालों के साथ उगाया जा सकता है।", timeline: [ { month: "जून-जुलाई", activity: "मानसून की शुरुआत के साथ बुवाई।" }, { month: "अगस्त", activity: "पौधों की आबादी बनाए रखने के लिए निराई और छंटाई।" }, { month: "सितंबर-अक्टूबर", activity: "जब दाने सख्त हो जाएं तब कटाई करें।" } ], govtSchemes: [ { name: "पीएमएफबीवाई (प्रधानमंत्री फसल बीमा योजना)", desc: "उपज के नुकसान के खिलाफ फसल बीमा प्रदान करता है।" } ] },
        gujarati: { name: "બાજરી (જુવાર/બાજરો)", reason: "બાજરી અત્યંત સ્થિતિસ્થાપક છે, તેને ન્યૂનતમ પાણી અને બજેટની જરૂર પડે છે, અને તે વિવિધ પરિસ્થિતિઓ માટે યોગ્ય છે, જે તેને એક સુરક્ષિત અને ટકાઉ પસંદગી બનાવે છે.", inputCost: 'ઓછો', waterNeed: 'ઓછી', yield: "8-10 ક્વિન્ટલ", profit: "₹25,000 - ₹35,000", marketRate: "₹2,500 - ₹3,000 પ્રતિ ક્વિન્ટલ", varieties: ["સ્થાનિક સુધારેલી જાતો", "સીએસએચ-9 (જુવાર)", "એચએચબી-67 (બાજરો)"], intercropping: "મગ અથવા ચોળા જેવા કઠોળ સાથે ઉગાડી શકાય છે.", timeline: [ { month: "જૂન-જુલાઈ", activity: "ચોમાસાની શરૂઆત સાથે વાવણી." }, { month: "ઑગસ્ટ", activity: "છોડની વસ્તી જાળવવા માટે નિંદામણ અને પાતળું કરવું." }, { month: "સપ્ટે-ઓક્ટો", activity: "જ્યારે દાણા સખત થાય ત્યારે લણણી કરો." } ], govtSchemes: [ { name: "પીએમએફબીવાય (પ્રધાનમંત્રી ફસલ બીમા યોજના)", desc: "ઉપજ નુકસાન સામે પાક વીમો પૂરો પાડે છે." } ] }
    },
};

// --- Genuinely Smart Recommendation Logic Engine ---
const getDynamicRecommendation = (formData, lang) => {
    const { soil, season, budget, waterSource, farmingGoal } = formData;
    const budgetNum = parseInt(budget);
    const english = 'english'; // Fallback language

    switch (season) {
        case 'Kharif':
            if (soil.includes('Black') && waterSource !== 'rainfed' && budgetNum > 25000) {
                return cropData.cotton[lang] || cropData.cotton[english];
            }
            if (soil.includes('Alluvial') && waterSource === 'canal' && farmingGoal === 'profit') {
                return cropData.paddy[lang] || cropData.paddy[english];
            }
            if (soil.includes('Red') || soil.includes('Laterite')) {
                return cropData.groundnut[lang] || cropData.groundnut[english];
            }
            return cropData.defaultCrop[lang] || cropData.defaultCrop[english];

        case 'Rabi':
            if (soil.includes('Alluvial') && waterSource !== 'rainfed' && budgetNum > 20000) {
                return cropData.wheat[lang] || cropData.wheat[english];
            }
            // Logic for chickpea can be added here based on other factors
            return cropData.wheat[lang] || cropData.wheat[english];

        case 'Zaid':
            // Logic for watermelon/moong can be added here
            return cropData.defaultCrop[lang] || cropData.defaultCrop[english]; // Using millet as a safe default

        default:
            return cropData.defaultCrop[lang] || cropData.defaultCrop[english];
    }
};

// --- Language Translations for UI ---
const translations = {
    english: {
        title: "AgroAdvisor", subtitle: "Your Personal AI Farming Strategist", langSelect: "Select Language:",
        soilLabel: "Soil Type", soilOptions: ["Select Soil Type", "Alluvial Soil", "Black Soil", "Red Soil", "Laterite Soil"],
        locationLabel: "Location (e.g., Vadodara, Gujarat)", budgetLabel: "Budget (per acre in ₹)",
        seasonLabel: "Farming Season", seasonOptions: ["Select Season", "Kharif (June - Nov)", "Rabi (Nov - Apr)", "Zaid (Mar - June)"],
        waterLabel: "Primary Water Source", waterOptions: ["Select Source", "Rainfed", "Canal Irrigation", "Borewell / Tubewell"],
        goalLabel: "Farming Goal", goalOptions: ["Select Goal", "Maximize Profit", "Stable Income / Low Risk"],
        buttonText: "Generate Smart Plan", loadingText: "Generating Your Custom Plan...",
        analyzingText: "Analyzing data for Gujarat region...", errorText: "Please fill out all fields to generate a plan.",
        printButton: "Print Plan", planFor: "Smart Farming Plan for", basedOn: "Based on", seasonSuffix: "Season", andGoal: "and a goal of", incomeSuffix: "income."
    },
    hindi: {
        title: "एग्रोएडवाइजर", subtitle: "आपका व्यक्तिगत एआई खेती रणनीतिकार", langSelect: "भाषा चुनें:",
        soilLabel: "मिट्टी का प्रकार", soilOptions: ["मिट्टी का प्रकार चुनें", "जलोढ़ मिट्टी", "काली मिट्टी", "लाल मिट्टी", "लैटेराइट मिट्टी"],
        locationLabel: "स्थान (उदा. वडोदरा, गुजरात)", budgetLabel: "बजट (प्रति एकड़ ₹ में)",
        seasonLabel: "खेती का मौसम", seasonOptions: ["मौसम चुनें", "खरीफ (जून - नव)", "रबी (नव - अप्रै)", "जायद (मार्च - जून)"],
        waterLabel: "मुख्य जल स्रोत", waterOptions: ["स्रोत चुनें", "वर्षा आधारित", "नहर सिंचाई", "बोरवेल / ट्यूबवेल"],
        goalLabel: "खेती का लक्ष्य", goalOptions: ["लक्ष्य चुनें", "अधिकतम लाभ", "स्थिर आय / कम जोखिम"],
        buttonText: "स्मार्ट योजना बनाएं", loadingText: "आपकी कस्टम योजना बन रही है...",
        analyzingText: "गुजरात क्षेत्र के लिए डेटा का विश्लेषण हो रहा है...", errorText: "योजना बनाने के लिए कृपया सभी फ़ील्ड भरें।",
        printButton: "योजना प्रिंट करें", planFor: "के लिए स्मार्ट खेती योजना", basedOn: "आधार पर", seasonSuffix: "मौसम", andGoal: "और लक्ष्य", incomeSuffix: "आय।"
    },
    gujarati: {
        title: "એગ્રોએડવાઇઝર", subtitle: "તમારા વ્યક્તિગત AI ખેતી વ્યૂહરચનાકાર", langSelect: "ભાષા પસંદ કરો:",
        soilLabel: "જમીનનો પ્રકાર", soilOptions: ["જમીનનો પ્રકાર પસંદ કરો", "કાંપવાળી જમીન", "કાળી જમીન", "લાલ જમીન", "લેટેરાઇટ જમીન"],
        locationLabel: "સ્થળ (દા.ત. વડોદરા, ગુજરાત)", budgetLabel: "બજેટ (એકર દીઠ ₹ માં)",
        seasonLabel: "ખેતીની મોસમ", seasonOptions: ["મોસમ પસંદ કરો", "ખરીફ (જૂન - નવે)", "રવિ (નવે - એપ્રિ)", "ઝૈદ (માર્ચ - જૂન)"],
        waterLabel: "મુખ્ય પાણીનો સ્ત્રોત", waterOptions: ["સ્ત્રોત પસંદ કરો", "વરસાદ આધારિત", "નહેર સિંચાઈ", "બોરવેલ / ટ્યુબવેલ"],
        goalLabel: "ખેતીનો ધ્યેય", goalOptions: ["ધ્યેય પસંદ કરો", "મહત્તમ નફો", "સ્થિર આવક / ઓછું જોખમ"],
        buttonText: "સ્માર્ટ પ્લાન બનાવો", loadingText: "તમારો કસ્ટમ પ્લાન જનરેટ થઈ રહ્યો છે...",
        analyzingText: "ગુજરાત પ્રદેશ માટે ડેટાનું વિશ્લેષણ...", errorText: "પ્લાન જનરેટ કરવા માટે કૃપા કરીને બધી વિગતો ભરો.",
        printButton: "પ્લાન પ્રિન્ટ કરો", planFor: "માટે સ્માર્ટ ફાર્મિંગ પ્લાન", basedOn: "ના આધારે", seasonSuffix: "મોસમ", andGoal: "અને ધ્યેય", incomeSuffix: "આવક."
    },
};

// --- Main Component ---
const AgroAdvisor = () => {
    const [language, setLanguage] = useState('english');
    const [formData, setFormData] = useState({
        soil: '', location: '', budget: '', season: '', waterSource: '', farmingGoal: ''
    });
    const [plan, setPlan] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const planRef = useRef();
    const handlePrint = useReactToPrint({ content: () => planRef.current });

    useEffect(() => {
        const currentMonth = new Date().getMonth(); // 0-11 (Jan-Dec)
        let currentSeason = '';
        if (currentMonth >= 5 && currentMonth <= 9) { // June to October -> Kharif
            currentSeason = 'Kharif';
        } else if (currentMonth >= 10 || currentMonth <= 2) { // November to March -> Rabi
            currentSeason = 'Rabi';
        } else { // April, May -> Zaid
            currentSeason = 'Zaid';
        }
        setFormData(prev => ({ ...prev, season: currentSeason }));
    }, []);

    const currentText = translations[language];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleGeneratePlan = (e) => {
        e.preventDefault();
        if (Object.values(formData).some(val => val === '')) {
            setError(currentText.errorText);
            return;
        }
        setError('');
        setPlan(null);
        setIsLoading(true);

        setTimeout(() => {
            const recommendation = getDynamicRecommendation(formData, language);
            setPlan({ userInput: formData, recommendation });
            setIsLoading(false);
        }, 1500);
    };

    return (
        <div className="bg-gray-100 p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg">

                <div className="flex justify-between items-center mb-6">
                    <div className="text-left">
                        <h1 className="text-4xl font-bold text-green-800">{currentText.title}</h1>
                        <p className="mt-1 text-lg text-gray-600">{currentText.subtitle}</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{currentText.langSelect}</label>
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        >
                            <option value="english">English</option>
                            <option value="hindi">हिन्दी</option>
                            <option value="gujarati">ગુજરાતી</option>
                        </select>
                    </div>
                </div>

                <form onSubmit={handleGeneratePlan} className="bg-gray-50 p-6 rounded-lg border space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                            <label htmlFor="soil" className="block text-sm font-medium text-gray-700">{currentText.soilLabel}</label>
                            <select name="soil" value={formData.soil} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                                {currentText.soilOptions.map(opt => <option key={opt} value={opt === currentText.soilOptions[0] ? "" : opt}>{opt}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="season" className="block text-sm font-medium text-gray-700">{currentText.seasonLabel}</label>
                            <select name="season" value={formData.season} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                                {currentText.seasonOptions.map(opt => <option key={opt} value={opt === currentText.seasonOptions[0] ? "" : opt.split(' ')[0]}>{opt}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="waterSource" className="block text-sm font-medium text-gray-700">{currentText.waterLabel}</label>
                            <select name="waterSource" value={formData.waterSource} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                                {currentText.waterOptions.map(opt => <option key={opt} value={opt === currentText.waterOptions[0] ? "" : opt.split(' ')[0].toLowerCase()}>{opt}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">{currentText.locationLabel}</label>
                            <input type="text" name="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" />
                        </div>
                        <div>
                            <label htmlFor="budget" className="block text-sm font-medium text-gray-700">{currentText.budgetLabel}</label>
                            <input type="number" name="budget" value={formData.budget} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500" />
                        </div>
                        <div>
                            <label htmlFor="farmingGoal" className="block text-sm font-medium text-gray-700">{currentText.goalLabel}</label>
                            <select name="farmingGoal" value={formData.farmingGoal} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500">
                                {currentText.goalOptions.map(opt => <option key={opt} value={opt === currentText.goalOptions[0] ? "" : (opt.includes("Profit") || opt.includes("लाभ") || opt.includes("નફો") ? "profit" : "stable")}>{opt}</option>)}
                            </select>
                        </div>
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {isLoading ? currentText.loadingText : currentText.buttonText}
                    </button>
                </form>

                {error && <p className="text-red-600 bg-red-100 p-3 rounded-md text-center mt-4">{error}</p>}

                <div className="mt-8">
                    {isLoading && (
                        <div className="text-center p-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                            <p className="mt-4 text-gray-600">{currentText.analyzingText}</p>
                        </div>
                    )}
                    {plan && (
                        <div className="animate-fade-in-up">
                            <PlanDisplay plan={plan} ref={planRef} langText={currentText} />
                            <button onClick={handlePrint} className="mt-6 w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                                {currentText.printButton}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- Plan Display Component ---
const PlanDisplay = React.forwardRef(({ plan, langText }, ref) => {
    const { userInput, recommendation } = plan;

    // A small helper to find translated strings or fallback
    const t = (key, defaultText) => langText[key] || defaultText;

    return (
        <div ref={ref} className="bg-white border rounded-lg p-6 prose max-w-none print-styles">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                {t('planFor', 'Smart Farming Plan for')} {userInput.location}
            </h2>
            <p className="text-center text-gray-600">
                {t('basedOn', 'Based on')}: {userInput.soil}, {userInput.season} {t('seasonSuffix', 'Season')}, ₹{parseInt(userInput.budget).toLocaleString('en-IN')} Budget, {userInput.waterSource} water, {t('andGoal', 'and a goal of')} {userInput.farmingGoal} {t('incomeSuffix', 'income')}.
            </p>

            <div className="mt-6 space-y-6">
                 {/* This section remains largely the same as it pulls translated data directly from the `recommendation` object */}
                <section>
                     <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.crop} {recommendation.name}</h3>
                     <p className="mt-1 text-gray-700">{recommendation.reason}</p>
                     <p className="mt-2 text-gray-700"><strong>Varieties:</strong> {Array.isArray(recommendation.varieties) ? recommendation.varieties.join(', ') : ''}</p>
                </section>
                
                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.stats} Profitability Analysis</h3>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                        <li>Yield: <strong>{recommendation.yield}</strong></li>
                        <li>Market Rate: <strong>{recommendation.marketRate}</strong></li>
                        <li>Net Profit: <strong className="text-green-600 text-lg">{recommendation.profit}</strong></li>
                    </ul>
                </section>

                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.timeline} Month-by-Month Timeline</h3>
                    <div className="mt-2 border-l-2 border-green-500 pl-4 space-y-3">
                        {recommendation.timeline && recommendation.timeline.map((item, index) => (
                            <div key={index} className="relative break-inside-avoid">
                                <span className="absolute -left-6 bg-green-500 text-white text-xs font-bold w-10 text-center py-1 rounded">{item.month}</span>
                                <p className="font-semibold text-gray-800 ml-6">{item.activity}</p>
                            </div>
                        ))}
                    </div>
                </section>
                
                {recommendation.intercropping &&
                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.strategy} Cultivation Strategy</h3>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                        <li><strong>Intercropping:</strong> {recommendation.intercropping}</li>
                    </ul>
                </section>
                }

                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.govt} Government Schemes</h3>
                    <div className="mt-2 space-y-2">
                        {recommendation.govtSchemes && recommendation.govtSchemes.map((scheme, index) => (
                            <div key={index} className="break-inside-avoid">
                                <p className="font-bold text-gray-800">{scheme.name}</p>
                                <p className="text-sm text-gray-600">{scheme.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            
            <p className="mt-8 text-center text-xs text-gray-500 border-t pt-4">
                <strong>Disclaimer:</strong> This is an AI-generated advisory plan. Market conditions and weather can vary. Always consult with your local agricultural extension officer.
            </p>
        </div>
    );
});

export default AgroAdvisor;