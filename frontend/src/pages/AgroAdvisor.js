import React, { useState } from 'react';

// --- Language Translations for UI and Mock Responses ---
const translations = {
    english: {
        title: "AgroAdvisor",
        subtitle: "Your Personal AI Farming Strategist",
        soilLabel: "Soil Type",
        soilOptions: ["Select Soil Type", "Alluvial Soil", "Black Soil", "Red Soil", "Laterite Soil"],
        locationLabel: "Location (e.g., Anand, Gujarat)",
        budgetLabel: "Budget (per acre in ₹)",
        seasonLabel: "Farming Season",
        seasonOptions: ["Select Season", "Kharif (June - Nov)", "Rabi (Nov - Apr)", "Zaid (Mar - June)"],
        buttonText: "Generate Plan",
        loadingText: "Generating Your Custom Plan...",
        analyzingText: "Analyzing data and building your strategy...",
        errorText: "Please fill out all fields to generate a plan.",
        generatePlan: (data) => `
### **Customized Agro Plan for Your Farm in ${data.location}**
Based on your inputs of **${data.soil} soil**, a budget of **₹${parseInt(data.budget).toLocaleString('en-IN')}**, and the **${data.season} season**, here is a comprehensive strategy.
---
#### **1. Optimal Crop Recommendation**
**Primary Recommendation: High-Yield Cotton (BT Variety)**
* **Why?** ${data.soil} soil in ${data.location} is highly suitable for cotton. The ${data.season} season provides the ideal climate. Your budget covers high-quality seeds and initial fertilizers, offering a high potential return.
---
#### **2. Profitability Analysis (Estimated)**
* **Estimated Cost:** ₹${(parseInt(data.budget) * 0.8).toLocaleString('en-IN')}
* **Potential Yield:** 12-15 Quintals per acre.
* **Estimated Net Profit:** **₹50,000 - ₹75,000 per acre.**
---
#### **3. Fertilizer and Cultivation Plan**
* **Basal Dose (at sowing):** DAP (50kg/acre) and Potash (25kg/acre).
* **Top Dressing (30-45 days):** Urea (45kg/acre).
* **Pest Management:** Use recommended pesticides for common issues in the ${data.season} season.
---
#### **4. Market & Sales Strategy**
* **Local APMC Markets:** Monitor daily rates in or near ${data.location}.
* **Industrial Buyers:** Directly contact ginning mills to potentially get a 5-10% higher price.
* **Export Houses:** Sell to larger export houses in major hubs like Ahmedabad and Mumbai.
---
***Disclaimer:** This is an AI-generated plan. Market conditions can change. Consult local agricultural experts.*
`
    },
    hindi: {
        title: "एग्रो सलाहकार",
        subtitle: "आपका व्यक्तिगत AI कृषि रणनीतिकार",
        soilLabel: "मिट्टी का प्रकार",
        soilOptions: ["मिट्टी का प्रकार चुनें", "जलोढ़ मिट्टी", "काली मिट्टी", "लाल मिट्टी", "लैटेराइट मिट्टी"],
        locationLabel: "स्थान (जैसे, आणंद, गुजरात)",
        budgetLabel: "बजट (प्रति एकड़ ₹ में)",
        seasonLabel: "खेती का मौसम",
        seasonOptions: ["मौसम चुनें", "खरीफ (जून - नवंबर)", "रबी (नवंबर - अप्रैल)", "जायद (मार्च - जून)"],
        buttonText: "योजना बनाएं",
        loadingText: "आपकी कस्टम योजना बनायी जा रही है...",
        analyzingText: "डेटा का विश्लेषण और आपकी रणनीति का निर्माण...",
        errorText: "कृपया योजना बनाने के लिए सभी फ़ील्ड भरें।",
        generatePlan: (data) => `
### **${data.location} में आपके खेत के लिए अनुकूलित कृषि योजना**
**${data.soil} मिट्टी**, **₹${parseInt(data.budget).toLocaleString('en-IN')}** के बजट, और **${data.season} मौसम** के आपके इनपुट के आधार पर, यहाँ आपकी लाभप्रदता को अधिकतम करने के लिए एक व्यापक रणनीति है।
---
#### **1. શ્રેષ્ઠ પાકની ભલામણ**
**मुख्य सिफारिश: उच्च उपज वाला कपास (बीटी किस्म)**
* **क्यों?** ${data.location} क्षेत्र में ${data.soil} मिट्टी कपास की खेती के लिए अत्यधिक उपयुक्त है। ${data.season} मौसम आदर्श जलवायु प्रदान करता है। आपका बजट उच्च गुणवत्ता वाले बीज और प्रारंभिक उर्वरकों की लागत को कवर करता है, जो निवेश पर उच्च संभावित रिटर्न प्रदान करता है।
---
#### **2. लाभप्रदता विश्लेषण (अनुमानित)**
* **अनुमानित लागत:** ₹${(parseInt(data.budget) * 0.8).toLocaleString('en-IN')}
* **संभावित उपज:** 12-15 क्विंटल प्रति एकड़।
* **अनुमानित शुद्ध लाभ:** **₹50,000 - ₹75,000 प्रति एकड़।**
---
#### **3. उर्वरक और खेती योजना**
* **बुनियादी खुराक (बुवाई के समय):** डीएपी (50 किग्रा/एकड़) और पोटाश (25 किग्रा/एकड़)।
* **टॉप ड्रेसिंग (30-45 दिन):** यूरिया (45 किग्रा/एकड़)।
* **कीट प्रबंधन:** ${data.season} मौसम में आम समस्याओं के लिए अनुशंसित कीटनाशकों का प्रयोग करें।
---
#### **4. बाजार और बिक्री रणनीति**
* **स्थानीय APMC बाजार:** ${data.location} के पास के बाजारों में दैनिक दरों की निगरानी करें।
* **औद्योगिक खरीदार:** सीधे जिनिंग मिलों से संपर्क करें ताकि 5-10% अधिक कीमत मिल सके।
* **निर्यात घराने:** अहमदाबाद और मुंबई जैसे प्रमुख केंद्रों में बड़े निर्यात घरानों को बेचें।
---
***अस्वीकरण:** यह एक AI-जनित योजना है। बाजार की स्थितियां बदल सकती हैं। स्थानीय कृषि विशेषज्ञों से सलाह लें।*
`
    },
    gujarati: {
        title: "એગ્રો સલાહકાર",
        subtitle: "તમારા અંગત AI ખેતી વ્યૂહરચનાકાર",
        soilLabel: "જમીનનો પ્રકાર",
        soilOptions: ["જમીનનો પ્રકાર પસંદ કરો", "કાંપવાળી જમીન", "કાળી જમીન", "લાલ જમીન", "પડખાઉ જમીન"],
        locationLabel: "સ્થળ (દા.ત., આણંદ, ગુજરાત)",
        budgetLabel: "બજેટ (એકર દીઠ ₹ માં)",
        seasonLabel: "ખેતીની મોસમ",
        seasonOptions: ["મોસમ પસંદ કરો", "ખરીફ (જૂન - નવેમ્બર)", "રવિ (નવેમ્બર - એપ્રિલ)", "ઝૈદ (માર્ચ - જૂન)"],
        buttonText: "યોજના બનાવો",
        loadingText: "તમારી કસ્ટમ યોજના બનાવી રહી છે...",
        analyzingText: "ડેટાનું વિશ્લેષણ અને તમારી વ્યૂહરચનાનું નિર્માણ...",
        errorText: "યોજના બનાવવા માટે કૃપા કરીને બધી વિગતો ભરો.",
        generatePlan: (data) => `
### **${data.location} માં તમારા ફાર્મ માટે કસ્ટમાઇઝ્ડ એગ્રો પ્લાન**
**${data.soil} જમીન**, **₹${parseInt(data.budget).toLocaleString('en-IN')}** નું બજેટ, અને **${data.season} મોસમ** ના તમારા ઇનપુટ્સ પર આધારિત, અહીં તમારી નફાકારકતાને મહત્તમ કરવા માટે એક વ્યાપક વ્યૂહરચના છે.
---
#### **1. શ્રેષ્ઠ પાકની ભલામણ**
**મુખ્ય ભલામણ: ઉચ્ચ-ઉપજ કપાસ (બીટી વેરાયટી)**
* **શા માટે?** ${data.location} વિસ્તારમાં ${data.soil} જમીન કપાસની ખેતી માટે અત્યંત યોગ્ય છે. ${data.season} મોસમ આદર્શ વાતાવરણ પૂરું પાડે છે. તમારું બજેટ ઉચ્ચ-ગુણવત્તાવાળા બિયારણ અને પ્રારંભિક ખાતરોના ખર્ચને આવરી લે છે, જે રોકાણ પર ઉચ્ચ સંભવિત વળતર આપે છે.
---
#### **2. નફાકારકતા વિશ્લેષણ (અંદાજિત)**
* **અંદાજિત ખર્ચ:** ₹${(parseInt(data.budget) * 0.8).toLocaleString('en-IN')}
* **સંભવિત ઉપજ:** 12-15 ક્વિન્ટલ પ્રતિ એકર.
* **અંદાજિત ચોખ્ખો નફો:** **₹50,000 - ₹75,000 પ્રતિ એકર.**
---
#### **3. ખાતર અને ખેતી યોજના**
* **પાયાનો ડોઝ (વાવણી વખતે):** ડીએપી (50 કિગ્રા/એકર) અને પોટાશ (25 કિગ્રા/એકર).
* **ટોપ ડ્રેસિંગ (30-45 દિવસ):** યુરિયા (45 કિગ્રા/એકર).
* **જંતુ સંચાલન:** ${data.season} મોસમમાં સામાન્ય સમસ્યાઓ માટે ભલામણ કરેલ જંતુનાશકોનો ઉપયોગ કરો.
---
#### **4. બજાર અને વેચાણ વ્યૂહરચના**
* **સ્થાનિક APMC બજારો:** ${data.location} નજીકના બજારોમાં દૈનિક દરો પર નજર રાખો.
* **ઔદ્યોગિક ખરીદદારો:** 5-10% વધુ ભાવ મેળવવા માટે સીધા જિનિંગ મિલોનો સંપર્ક કરો.
* **નિકાસ ગૃહો:** અમદાવાદ અને મુંબઈ જેવા મુખ્ય કેન્દ્રોમાં મોટા નિકાસ ગૃહોને વેચાણ કરો.
---
***અસ્વીકરણ:** આ એક AI-જનરેટેડ યોજના છે. બજારની પરિસ્થિતિઓ બદલાઈ શકે છે. સ્થાનિક કૃષિ નિષ્ણાતોની સલાહ લો.*
`
    },
    marathi: {
        title: "अ‍ॅग्रो सल्लागार",
        subtitle: "तुमचा वैयक्तिक AI शेती धोरणकार",
        soilLabel: "मातीचा प्रकार",
        soilOptions: ["मातीचा प्रकार निवडा", "गाळाची माती", "काळी माती", "लाल माती", "जांभी माती"],
        locationLabel: "स्थान (उदा. पुणे, महाराष्ट्र)",
        budgetLabel: "बजेट (प्रति एकर ₹ मध्ये)",
        seasonLabel: "शेतीचा हंगाम",
        seasonOptions: ["हंगाम निवडा", "खरीप (जून - नोव्हेंबर)", "रब्बी (नोव्हेंबर - एप्रिल)", "उन्हाळी (मार्च - जून)"],
        buttonText: "योजना तयार करा",
        loadingText: "तुमची सानुकूल योजना तयार करत आहे...",
        analyzingText: "डेटाचे विश्लेषण करत आहे आणि तुमची रणनीती तयार करत आहे...",
        errorText: "कृपया योजना तयार करण्यासाठी सर्व फील्ड भरा.",
        generatePlan: (data) => `
### **${data.location} मधील तुमच्या शेतासाठी सानुकूल कृषी योजना**
**${data.soil} माती**, **₹${parseInt(data.budget).toLocaleString('en-IN')}** चे बजेट आणि **${data.season} हंगाम** या तुमच्या माहितीच्या आधारे, तुमच्या फायद्यासाठी येथे एक सर्वसमावेशक योजना आहे.
---
#### **१. सर्वोत्तम पीक शिफारस**
**मुख्य शिफारस: उच्च-उत्पन्न कापूस (बीटी वाण)**
* **का?** ${data.location} भागातील ${data.soil} माती कापूस लागवडीसाठी अत्यंत योग्य आहे. ${data.season} हंगामात योग्य हवामान असते. तुमचे बजेट उच्च-गुणवत्तेचे बियाणे आणि सुरुवातीच्या खतांचा खर्च भागवू शकते, ज्यामुळे गुंतवणुकीवर चांगला परतावा मिळतो.
---
#### **२. नफा विश्लेषण (अंदाजे)**
* **अंदाजित खर्च:** ₹${(parseInt(data.budget) * 0.8).toLocaleString('en-IN')}
* **संभाव्य उत्पन्न:** १२-१५ क्विंटल प्रति एकर.
* **अंदाजित निव्वळ नफा:** **₹५०,००० - ₹७५,००० प्रति एकर.**
---
#### **३. खत आणि लागवड योजना**
* **पायाभूत डोस (पेरणीच्या वेळी):** डीएपी (५० किलो/एकर) आणि पोटॅश (२५ किलो/एकर).
* **वरखत (३०-४५ दिवसांनी):** युरिया (४५ किलो/एकर).
* **कीड व्यवस्थापन:** ${data.season} हंगामातील सामान्य समस्यांसाठी शिफारस केलेल्या कीटकनाशकांचा वापर करा.
---
#### **४. बाजार आणि विक्री धोरण**
* **स्थानिक APMC बाजार:** ${data.location} जवळील बाजारातील दैनंदिन दरांवर लक्ष ठेवा.
* **औद्योगिक खरेदीदार:** ५-१०% जास्त दर मिळवण्यासाठी थेट जिनिंग मिलशी संपर्क साधा.
* **निर्यातदार:** पुणे आणि मुंबईसारख्या मोठ्या केंद्रांमधील मोठ्या निर्यातदारांना विक्री करा.
---
***अस्वीकरण:** ही एक AI-व्युत्पन्न योजना आहे. बाजाराची परिस्थिती बदलू शकते. स्थानिक कृषी तज्ञांचा सल्ला घ्या.*
`
    }
};

const AgroAdvisor = () => {
    const [language, setLanguage] = useState('english');
    const [formData, setFormData] = useState({
        soil: '', location: '', budget: '', season: ''
    });
    const [plan, setPlan] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    
    const currentText = translations[language];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleLanguageChange = (e) => {
        setLanguage(e.target.value);
        // Reset form and results when language changes
        setFormData({ soil: '', location: '', budget: '', season: '' });
        setPlan('');
        setError('');
    };

    const handleGeneratePlan = (e) => {
        e.preventDefault();
        setError('');
        setPlan('');
        setIsLoading(true);

        setTimeout(() => {
            const { soil, location, budget, season } = formData;
            if (!soil || !location || !budget || !season) {
                setError(currentText.errorText);
                setIsLoading(false);
                return;
            }
            const mockApiResponse = currentText.generatePlan(formData);
            setPlan(mockApiResponse);
            setIsLoading(false);
        }, 2500);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-center mb-6">
                <h1 className="text-4xl font-extrabold text-gray-800">{currentText.title}</h1>
                <p className="mt-2 text-lg text-gray-600">{currentText.subtitle}</p>
            </div>

            <div className="max-w-2xl mx-auto">
                <div className="mb-4">
                    <label htmlFor="language" className="block text-sm font-medium text-gray-700">Select Language</label>
                    <select id="language" value={language} onChange={handleLanguageChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                        <option value="english">English</option>
                        <option value="hindi">हिन्दी (Hindi)</option>
                        <option value="gujarati">ગુજરાતી (Gujarati)</option>
                        <option value="marathi">मराठी (Marathi)</option>
                    </select>
                </div>

                <form onSubmit={handleGeneratePlan} className="bg-gray-50 p-6 rounded-lg border space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="soil" className="block text-sm font-medium text-gray-700">{currentText.soilLabel}</label>
                            <select name="soil" id="soil" value={formData.soil} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                {currentText.soilOptions.map(opt => <option key={opt} value={opt === currentText.soilOptions[0] ? "" : opt}>{opt}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700">{currentText.locationLabel}</label>
                            <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                            <label htmlFor="budget" className="block text-sm font-medium text-gray-700">{currentText.budgetLabel}</label>
                            <input type="number" name="budget" id="budget" value={formData.budget} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                            <label htmlFor="season" className="block text-sm font-medium text-gray-700">{currentText.seasonLabel}</label>
                            <select name="season" id="season" value={formData.season} onChange={handleChange} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                {currentText.seasonOptions.map(opt => <option key={opt} value={opt === currentText.seasonOptions[0] ? "" : opt.split(' ')[0]}>{opt}</option>)}
                            </select>
                        </div>
                    </div>
                    <button type="submit" disabled={isLoading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400">
                        {isLoading ? currentText.loadingText : currentText.buttonText}
                    </button>
                </form>

                {error && <p className="text-red-500 text-center mt-4">{error}</p>}

                <div className="mt-8">
                    {isLoading && (
                        <div className="text-center p-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                            <p className="mt-4 text-gray-600">{currentText.analyzingText}</p>
                        </div>
                    )}
                    {plan && (
                        <div className="bg-white border rounded-lg p-6 animate-fade-in-up prose max-w-none">
                            {plan.split('---').map((section, index) => (
                                <div key={index} className="border-b last:border-b-0 py-4">
                                    {section.split('\n').map((line, lineIndex) => {
                                        if (line.startsWith('### **')) return <h2 key={lineIndex} className="text-2xl font-bold text-gray-800">{line.replace(/### \*\*/g, '').replace(/\*\*/g, '')}</h2>;
                                        if (line.startsWith('#### **')) return <h3 key={lineIndex} className="text-xl font-semibold text-green-700 mt-4">{line.replace(/#### \*\*/g, '').replace(/\*\*/g, '')}</h3>;
                                        if (line.startsWith('* **')) return <p key={lineIndex}><strong className="font-semibold">{line.split('**')[1]}</strong>{line.split('**')[2]}</p>;
                                        return <p key={lineIndex} className="text-gray-700">{line}</p>;
                                    })}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AgroAdvisor;
