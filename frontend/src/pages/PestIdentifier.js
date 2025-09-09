import React, { useState, useEffect, useRef } from 'react';

// --- Helper Icons for the UI (No changes) ---
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-yellow-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 14.464A1 1 0 106.465 13.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd" /></svg>;
const DropletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>;
const WindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>;

// --- UI Text Translations ---
const translations = {
    english: {
        title: "Crop Health Clinic", subtitle: "Your AI-powered plant pathologist for farmers across India.",
        tabSymptom: "Diagnose by Symptom", tabExpert: "Ask an Expert (AI)",
        selectCrop: "Select Your Crop", selectSymptom: "Select a Common Symptom",
        locationLabel: "Your Location (City)", problemLabel: "Describe the Problem",
        severityLabel: "How severe is the problem?", uploadLabel: "Upload a Photo (Optional)",
        diagnoseBtn: "Diagnose Problem", diagnosingBtn: "Diagnosing...",
        expertBtn: "Get AI Diagnosis", expertBtnLoading: "Consulting AI Expert...",
        uploadBtn: "Upload Image", changeBtn: "Change Image",
        preventativeTip: "Preventative Tip for", errorGeneric: "Please fill all required fields.",
        resultProbableCause: "Probable Cause:", resultImmediateActions: "Immediate Actions:",
        resultLongTerm: "Long-Term Strategy:", resultOrganic: "Organic Advisory:",
        resultChemical: "Chemical Advisory:", organicSolution: "Organic Solution", chemicalSolution: "Chemical Solution",
        severityLevels: ["Low (A few plants affected)", "Medium (Visible in patches)", "High (Widespread across the field)"],
        otherOption: "Other (Describe below)"
    },
    hindi: {
        title: "फसल स्वास्थ्य क्लिनिक", subtitle: "भारत भर के किसानों के लिए आपका AI-संचालित संयंत्र रोगविज्ञानी।",
        tabSymptom: "लक्षण से निदान करें", tabExpert: "विशेषज्ञ से पूछें (AI)",
        selectCrop: "अपनी फसल चुनें", selectSymptom: "एक सामान्य लक्षण चुनें",
        locationLabel: "आपका स्थान (शहर)", problemLabel: "समस्या का वर्णन करें",
        severityLabel: "समस्या कितनी गंभीर है?", uploadLabel: "एक तस्वीर अपलोड करें (वैकल्पिक)",
        diagnoseBtn: "समस्या का निदान करें", diagnosingBtn: "निदान हो रहा है...",
        expertBtn: "AI निदान प्राप्त करें", expertBtnLoading: "AI विशेषज्ञ से परामर्श...",
        uploadBtn: "तस्वीर अपलोड करें", changeBtn: "तस्वीर बदलें",
        preventativeTip: "के लिए निवारक युक्ति", errorGeneric: "कृपया सभी आवश्यक फ़ील्ड भरें।",
        resultProbableCause: "संभावित कारण:", resultImmediateActions: "तत्काल कार्रवाई:",
        resultLongTerm: "दीर्घकालिक रणनीति:", resultOrganic: "जैविक सलाह:",
        resultChemical: "रासायनिक सलाह:", organicSolution: "जैविक समाधान", chemicalSolution: "रासायनिक समाधान",
        severityLevels: ["कम (कुछ पौधे प्रभावित)", "मध्यम (पैच में दिखाई दे रहा है)", "उच्च (पूरे खेत में फैला हुआ)"],
        otherOption: "अन्य (नीचे वर्णन करें)"
    },
    gujarati: {
        title: "પાક આરોગ્ય ક્લિનિક", subtitle: "ભારતભરના ખેડૂતો માટે તમારા AI-સંચાલિત વનસ્પતિ રોગવિજ્ઞાની.",
        tabSymptom: "લક્ષણ દ્વારા નિદાન કરો", tabExpert: "નિષ્ણાતને પૂછો (AI)",
        selectCrop: "તમારો પાક પસંદ કરો", selectSymptom: "સામાન્ય લક્ષણ પસંદ કરો",
        locationLabel: "તમારું સ્થાન (શહેર)", problemLabel: "સમસ્યાનું વર્ણન કરો",
        severityLabel: "સમસ્યા કેટલી ગંભીર છે?", uploadLabel: "ફોટો અપલોડ કરો (વૈકલ્પિક)",
        diagnoseBtn: "સમસ્યાનું નિદાન કરો", diagnosingBtn: "નિદાન થઈ રહ્યું છે...",
        expertBtn: "AI નિદાન મેળવો", expertBtnLoading: "AI નિષ્ણાતની સલાહ...",
        uploadBtn: "ફોટો અપલોડ કરો", changeBtn: "ફોટો બદલો",
        preventativeTip: "માટે નિવારક ટિપ", errorGeneric: "કૃપા કરીને બધી જરૂરી ફીલ્ડ્સ ભરો.",
        resultProbableCause: "સંભવિત કારણ:", resultImmediateActions: "તાત્કાલિક પગલાં:",
        resultLongTerm: "લાંબા ગાળાની વ્યૂહરચના:", resultOrganic: "ઓર્ગેનિક સલાહ:",
        resultChemical: "રાસાયણિક સલાહ:", organicSolution: "ઓર્ગેનિક ઉપાય", chemicalSolution: "રાસાયણિક ઉપાય",
        severityLevels: ["ઓછી (થોડા છોડ પ્રભાવિત)", "મધ્યમ (ચોક્કસ વિસ્તારોમાં દેખાય છે)", "વધુ (આખા ખેતરમાં ફેલાયેલ)"],
        otherOption: "અન્ય (નીચે વર્ણન કરો)"
    }
};

// --- Multi-language Pest Database ---
const pestDatabase = {
    english: {
        Cotton: {
            "Yellow spots on leaves": [{ name: "Cotton Rust", type: "Disease", image: "https://placehold.co/600x400/fef283/424242?text=Cotton+Rust", description: "Caused by a fungus, appearing as yellow to orange spots.", organic_solution: "Remove and destroy infected leaves. Improve air circulation.", chemical_solution: "Apply fungicides containing propiconazole." }],
            "White powdery growth": [{ name: "Powdery Mildew", type: "Disease", image: "https://placehold.co/600x400/f0f0f0/424242?text=Powdery+Mildew", description: "A fungal disease that appears as white, powdery spots on leaves.", organic_solution: "Spray a solution of baking soda or neem oil.", chemical_solution: "Use fungicides containing sulfur." }],
        },
    },
    hindi: {
        कपास: {
            "पत्तों पर पीले धब्बे": [{ name: "कपास का रस्ट", type: "रोग", image: "https://placehold.co/600x400/fef283/424242?text=कपास+रस्ट", description: "एक कवक के कारण होता है, जो पीले से नारंगी धब्बों के रूप में दिखाई देता है।", organic_solution: "संक्रमित पत्तियों को हटाकर नष्ट कर दें। हवा का संचार सुधारें।", chemical_solution: "प्रोपिकोनाज़ोल युक्त कवकनाशी लागू करें।" }],
            "सफ़ेद चूर्ण जैसा विकास": [{ name: "पाउडरी मिल्ड्यू", type: "रोग", image: "https://placehold.co/600x400/f0f0f0/424242?text=पाउडरी+मिल्ड्यू", description: "एक कवक रोग जो पत्तियों पर सफेद, चूर्ण जैसे धब्बों के रूप में दिखाई देता है।", organic_solution: "बेकिंग सोडा या नीम के तेल का घोल स्प्रे करें।", chemical_solution: "सल्फर युक्त कवकनाशी का प्रयोग करें।" }],
        },
    },
    gujarati: {
        કપાસ: {
            "પાંદડા પર પીળા ડાઘ": [{ name: "કપાસનો રસ્ટ", type: "રોગ", image: "https://placehold.co/600x400/fef283/424242?text=કપાસનો+રસ્ટ", description: "ફૂગના કારણે થાય છે, જે પીળાથી નારંગી રંગના ડાઘા તરીકે દેખાય છે.", organic_solution: "ચેપગ્રસ્ત પાંદડા દૂર કરો અને નાશ કરો. હવાની અવરજવર સુધારો.", chemical_solution: "પ્રોપિકોનાઝોલ ધરાવતી ફૂગનાશકોનો ઉપયોગ કરો." }],
            "સફેદ પાવડરી વૃદ્ધિ": [{ name: "પાવડરી મિલ્ડ્યુ", type: "રોગ", image: "https://placehold.co/600x400/f0f0f0/424242?text=પાવડરી+મિલ્ડ્યુ", description: "એક ફૂગજન્ય રોગ જે પાંદડા પર સફેદ, પાવડરી ડાઘા તરીકે દેખાય છે.", organic_solution: "ખાવાનો સોડા અથવા લીમડાના તેલના દ્રાવણનો છંટકાવ કરો.", chemical_solution: "સલ્ફર ધરાવતી ફૂગનાશકોનો ઉપયોગ કરો." }],
        },
    }
};

// --- Multi-language Preventative Advisory Data ---
const preventativeAdvisory = {
    english: { Cotton: "Monitor for bollworms and whiteflies, especially during humid weather." },
    hindi: { कपास: "बॉलवर्म और सफेद मक्खियों के लिए निगरानी करें, खासकर आर्द्र मौसम के दौरान।" },
    gujarati: { કપાસ: "બોલવર્મ અને સફેદ માખીઓ માટે દેખરેખ રાખો, ખાસ કરીને ભેજવાળા હવામાનમાં।" }
};

// --- FIX: Multi-language Mock API Responses ---
const mockApiResponses = {
    english: (crop, query, location) => ({
        diagnosis: { name: `AI Analysis for ${crop}`, confidence: "High (85%)", probable_cause: `Based on your description of "**${query}**" and weather in **${location}**, the likely issue is a common fungal infection. High humidity contributes to its spread.`, chemical_advisory: `Apply a fungicide containing **Mancozeb** or **Propiconazole**. **Warning:** Always follow safety precautions.` },
        weather: { temp: 31, humidity: 82, windSpeed: 2.5 }
    }),
    hindi: (crop, query, location) => ({
        diagnosis: { name: `${crop} के लिए AI विश्लेषण`, confidence: "उच्च (85%)", probable_cause: `आपके "**${query}**" के विवरण और **${location}** में मौसम के आधार पर, संभावित मुद्दा एक आम फंगल संक्रमण है। उच्च आर्द्रता इसके प्रसार में योगदान करती है।`, chemical_advisory: `**मैनकोजेब** या **प्रोपीकोनाजोल** युक्त कवकनाशी का प्रयोग करें। **चेतावनी:** हमेशा सुरक्षा सावधानियों का पालन करें।` },
        weather: { temp: 31, humidity: 82, windSpeed: 2.5 }
    }),
    gujarati: (crop, query, location) => ({
        diagnosis: { name: `${crop} માટે AI વિશ્લેષણ`, confidence: "ઉચ્ચ (85%)", probable_cause: `તમારા "**${query}**" ના વર્ણન અને **${location}** ના હવામાનને આધારે, સંભવિત સમસ્યા એક સામાન્ય ફંગલ ચેપ છે. ઉચ્ચ ભેજ તેના ફેલાવામાં ફાળો આપે છે.`, chemical_advisory: `**મેન્કોઝેબ** અથવા **પ્રોપીકોનાઝોલ** ધરાવતી ફૂગનાશકનો ઉપયોગ કરો. **ચેતવણી:** હંમેશા સુરક્ષા સાવચેતીઓનું પાલન કરો.` },
        weather: { temp: 31, humidity: 82, windSpeed: 2.5 }
    })
};

// --- Loading Skeleton Component (No changes) ---
const ResultSkeleton = () => ( <div className="bg-white border rounded-lg overflow-hidden animate-pulse"><div className="w-full h-56 bg-gray-200"></div><div className="p-6"><div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div><div className="h-8 bg-gray-300 rounded w-1/2 mb-4"></div><div className="h-4 bg-gray-200 rounded w-full mb-2"></div><div className="h-4 bg-gray-200 rounded w-5/6"></div><div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6"><div><div className="h-5 bg-gray-300 rounded w-1/3 mb-2"></div><div className="h-4 bg-gray-200 rounded w-full"></div></div><div><div className="h-5 bg-gray-300 rounded w-1/3 mb-2"></div><div className="h-4 bg-gray-200 rounded w-full"></div></div></div></div></div>);

// --- Main Component ---
const PestIdentifier = () => {
    const [language, setLanguage] = useState('english');
    const [activeTab, setActiveTab] = useState('expert');
    const [selectedCrop, setSelectedCrop] = useState('');
    const [symptoms, setSymptoms] = useState([]);
    const [selectedSymptom, setSelectedSymptom] = useState('');
    const [customSymptom, setCustomSymptom] = useState('');
    const [location, setLocation] = useState('');
    const [expertQuery, setExpertQuery] = useState('');
    const [severity, setSeverity] = useState('low');
    const [uploadedImage, setUploadedImage] = useState(null);
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);

    const currentText = translations[language];
    const currentPestDB = pestDatabase[language];
    const currentAdvisory = preventativeAdvisory[language];

    useEffect(() => {
        if (selectedCrop && currentPestDB[selectedCrop]) {
            setSymptoms(Object.keys(currentPestDB[selectedCrop]));
        } else {
            setSymptoms([]);
        }
        setSelectedSymptom(''); setCustomSymptom(''); setExpertQuery('');
        setResults([]); setUploadedImage(null); setError('');
    }, [selectedCrop, language, currentPestDB]);

    const handleDiagnoseBySymptom = (e) => {
        e.preventDefault();
        const symptomToDiagnose = selectedSymptom === currentText.otherOption ? customSymptom : selectedSymptom;
        if (!selectedCrop || !symptomToDiagnose) {
            setError(currentText.errorGeneric);
            return;
        }
        setIsLoading(true);
        setError('');
        setResults([]);
        setTimeout(() => {
            if (currentPestDB[selectedCrop] && currentPestDB[selectedCrop][symptomToDiagnose]) {
                setResults(currentPestDB[selectedCrop][symptomToDiagnose]);
            } else {
                setResults([{ name: "Diagnosis Unclear", type: "Info", image: "https://placehold.co/600x400/e0e0e0/424242?text=Not+Found", description: `We could not find a match for "${symptomToDiagnose}" for ${selectedCrop}.`, organic_solution: "N/A", chemical_solution: "N/A" }]);
            }
            setIsLoading(false);
        }, 1500);
    };

    const handleAskExpert = async (e) => {
        e.preventDefault();
        if (!selectedCrop || !expertQuery || !location) {
            setError(currentText.errorGeneric);
            return;
        }
        setIsLoading(true);
        setError('');
        setResults([]);
        
        setTimeout(() => {
            // FIX: Use the multi-language mock response generator
            const mockAIResponse = mockApiResponses[language](selectedCrop, expertQuery, location);

            const aiResponse = {
                ...mockAIResponse.diagnosis,
                weather: mockAIResponse.weather,
                image: uploadedImage ? URL.createObjectURL(uploadedImage) : `https://placehold.co/600x400/1e40af/ffffff?text=AI+Analysis`,
                type: "Analysis"
            };

            setResults([aiResponse]);
            setIsLoading(false);
        }, 2000);
    };

    const renderHTML = (content) => {
        if (typeof content !== 'string') return { __html: '' };
        return { __html: content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') };
    };

    return (
        <div className="bg-gray-100 p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-start mb-6">
                    <div className="text-left">
                        <h1 className="text-4xl font-bold text-green-800">{currentText.title}</h1>
                        <p className="mt-1 text-lg text-gray-600">{currentText.subtitle}</p>
                    </div>
                    <div>
                         <select value={language} onChange={(e) => setLanguage(e.target.value)} className="p-2 border-gray-300 rounded-md shadow-sm">
                            <option value="english">English</option>
                            <option value="hindi">हिन्दी</option>
                            <option value="gujarati">ગુજરાતી</option>
                        </select>
                    </div>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="flex border-b mb-6">
                        <button onClick={() => setActiveTab('symptom')} className={`py-2 px-4 font-semibold ${activeTab === 'symptom' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}>{currentText.tabSymptom}</button>
                        <button onClick={() => setActiveTab('expert')} className={`py-2 px-4 font-semibold ${activeTab === 'expert' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}>{currentText.tabExpert}</button>
                    </div>

                    {activeTab === 'symptom' && (
                         <form onSubmit={handleDiagnoseBySymptom} className="bg-gray-50 p-6 rounded-lg border space-y-4 animate-fade-in-up">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{currentText.selectCrop}</label>
                                <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                    <option value="">{currentText.selectCrop}</option>
                                    {Object.keys(currentPestDB).map(crop => <option key={crop} value={crop}>{crop}</option>)}
                                </select>
                            </div>
                            {selectedCrop && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">{currentText.selectSymptom}</label>
                                    <select value={selectedSymptom} onChange={(e) => setSelectedSymptom(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                        <option value="">{currentText.selectSymptom}</option>
                                        {symptoms.map(symptom => <option key={symptom} value={symptom}>{symptom}</option>)}
                                        <option value={currentText.otherOption}>{currentText.otherOption}</option>
                                    </select>
                                </div>
                            )}
                            {selectedSymptom === currentText.otherOption && (
                                <div><input type="text" value={customSymptom} onChange={(e) => setCustomSymptom(e.target.value)} placeholder="..." className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" /></div>
                            )}
                            <button type="submit" disabled={isLoading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400">
                                {isLoading ? currentText.diagnosingBtn : currentText.diagnoseBtn}
                            </button>
                        </form>
                    )}

                    {activeTab === 'expert' && (
                        <form onSubmit={handleAskExpert} className="bg-gray-50 p-6 rounded-lg border space-y-4 animate-fade-in-up">
                            {selectedCrop && currentAdvisory[selectedCrop] && (
                                <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700">
                                    <h4 className="font-bold flex items-center"><AlertTriangleIcon /> {currentText.preventativeTip} {selectedCrop}</h4>
                                    <p className="text-sm">{currentAdvisory[selectedCrop]}</p>
                                </div>
                            )}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">{currentText.selectCrop}</label>
                                    <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                        <option value="">{currentText.selectCrop}</option>
                                        {Object.keys(currentAdvisory).map(crop => <option key={crop} value={crop}>{crop}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">{currentText.locationLabel}</label>
                                    <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">{currentText.problemLabel}</label>
                                <textarea value={expertQuery} onChange={(e) => setExpertQuery(e.target.value)} rows="4" className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm"></textarea>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700">{currentText.severityLabel}</label>
                                <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                    <option value="low">{currentText.severityLevels[0]}</option>
                                    <option value="medium">{currentText.severityLevels[1]}</option>
                                    <option value="high">{currentText.severityLevels[2]}</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">{currentText.uploadLabel}</label>
                                <div className="mt-1 flex items-center">
                                    <button type="button" onClick={() => fileInputRef.current.click()} className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                        <UploadIcon /> {uploadedImage ? currentText.changeBtn : currentText.uploadBtn}
                                    </button>
                                    <input type="file" ref={fileInputRef} onChange={(e) => setUploadedImage(e.target.files[0])} accept="image/*" className="hidden"/>
                                    {uploadedImage && <div className="ml-4 flex items-center text-sm text-gray-600"><CheckCircleIcon /> {uploadedImage.name}</div>}
                                </div>
                            </div>
                            
                            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
                                {isLoading ? currentText.expertBtnLoading : currentText.expertBtn}
                            </button>
                        </form>
                    )}

                    {error && <p className="text-red-600 bg-red-100 p-3 rounded-md text-center mt-4">{error}</p>}

                    <div className="mt-8 space-y-6">
                        {isLoading && <ResultSkeleton />}
                        {results.map((result, index) => (
                            <div key={index} className="bg-white border rounded-lg overflow-hidden animate-fade-in-up">
                                <img src={result.image} alt={result.name || 'Diagnosis'} className="w-full h-56 object-cover bg-gray-100" />
                                <div className="p-6">
                                    <div className="flex justify-between items-start">
                                        <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-2 ${result.type === 'Pest' || result.type === 'कीट' || result.type === 'જીવાત' ? 'bg-red-100 text-red-800' : result.type === 'Disease' || result.type === 'रोग' || result.type === 'રોગ' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{result.type}</span>
                                        {result.confidence && <span className="text-sm font-bold text-gray-700">{result.confidence}</span>}
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800 mt-1">{result.name}</h3>
                                    
                                    {result.weather && (
                                        <div className="mt-2 p-3 bg-blue-50 rounded-md flex items-center justify-around text-sm text-gray-700">
                                            <div className="flex items-center" title="Temperature"><SunIcon /> {result.weather.temp}°C</div>
                                            <div className="flex items-center" title="Humidity"><DropletIcon /> {result.weather.humidity}%</div>
                                            <div className="flex items-center" title="Wind Speed"><WindIcon /> {result.weather.windSpeed} m/s</div>
                                        </div>
                                    )}

                                    {result.probable_cause ? (
                                        <div className="mt-4 space-y-4 prose max-w-none">
                                            <div><h4 className="font-bold text-gray-800">{currentText.resultProbableCause}</h4><p className="text-gray-600" dangerouslySetInnerHTML={renderHTML(result.probable_cause)}></p></div>
                                            {result.immediate_actions && <div><h4 className="font-bold text-gray-800">{currentText.resultImmediateActions}</h4><p className="text-gray-600">{result.immediate_actions}</p></div>}
                                            {result.long_term_strategy && <div><h4 className="font-bold text-gray-800">{currentText.resultLongTerm}</h4><p className="text-gray-600">{result.long_term_strategy}</p></div>}
                                            {result.organic_advisory && <div><h4 className="font-bold text-green-700">{currentText.resultOrganic}</h4><p className="text-gray-600">{result.organic_advisory}</p></div>}
                                            {result.chemical_advisory && <div><h4 className="font-bold text-red-700">{currentText.resultChemical}</h4><p className="text-gray-600" dangerouslySetInnerHTML={renderHTML(result.chemical_advisory)}></p></div>}
                                        </div>
                                    ) : (
                                        <>
                                            <p className="mt-2 text-gray-600">{result.description}</p>
                                            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div><h4 className="font-bold text-green-700">{currentText.organicSolution}</h4><p className="text-gray-600">{result.organic_solution}</p></div>
                                                <div><h4 className="font-bold text-red-700">{currentText.chemicalSolution}</h4><p className="text-gray-600">{result.chemical_solution}</p></div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PestIdentifier;