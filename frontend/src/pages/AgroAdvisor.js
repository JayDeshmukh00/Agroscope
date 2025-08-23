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

// --- Expanded and Detailed Crop Database ---
const cropData = {
    cotton: {
        english: {
            name: "Cotton (Kapas)",
            reason: "Black soil, common in Gujarat, combined with irrigation provides the ideal conditions for a high-yield cotton crop, a major cash crop for the region.",
            yield: "12-15 Quintals", profit: "₹60,000 - ₹85,000", marketRate: "₹6,500 - ₹7,500 per Quintal",
            varieties: ["BG-II (BT Cotton)", "G.Cot.MDH-11"],
            intercropping: "Mung bean or Soybean for the first 60 days.",
            timeline: [
                { month: "June-July", activity: "Sowing with monsoon onset. Apply basal dose of fertilizers." },
                { month: "Aug", activity: "Inter-culture operations and first top dressing of Nitrogen." },
                { month: "Sep-Oct", activity: "Flowering and boll formation. Critical stage for pest management (Pink Bollworm)." },
                { month: "Nov-Jan", activity: "First picking of cotton bolls. Continue pickings as bolls mature." }
            ],
            govtSchemes: [{ name: "MSP for Cotton", desc: "The CCI (Cotton Corporation of India) procures cotton at Minimum Support Price if market rates fall." }]
        }
    },
    groundnut: {
        english: {
            name: "Groundnut (Mungfali)",
            reason: "Red and Laterite soils are well-drained and suitable for groundnut. It's a key Kharif oilseed crop in the Saurashtra region of Gujarat.",
            yield: "10-14 Quintals", profit: "₹50,000 - ₹70,000", marketRate: "₹5,800 - ₹6,500 per Quintal",
            varieties: ["GG-20", "TG-37A"],
            intercropping: "Castor or Pigeon Pea can be planted in rows.",
            timeline: [
                { month: "June-July", activity: "Sowing and application of gypsum for better pod development." },
                { month: "Aug", activity: "Pegging stage. Ensure soil is loose. Complete weeding." },
                { month: "Sep-Oct", activity: "Pod development. Protective irrigation if there's a dry spell." },
                { month: "Oct", activity: "Harvesting when leaves turn yellow and start to fall." }
            ],
            govtSchemes: [{ name: "National Food Security Mission (NFSM) - Oilseeds", desc: "Provides subsidies for seeds, bio-fertilizers, and equipment." }]
        }
    },
    paddy: {
        english: {
            name: "Paddy (Rice)",
            reason: "For alluvial soils with assured canal irrigation, paddy is a profitable Kharif cereal crop, especially in central and south Gujarat.",
            yield: "20-25 Quintals", profit: "₹45,000 - ₹60,000", marketRate: "₹2,183 per Quintal (MSP Grade A)",
            varieties: ["GR-11", "Gurjari", "Jaya"],
            intercropping: "Not usually intercropped, but fish farming in paddy fields (paddy-fish integration) is a modern option.",
            timeline: [
                { month: "June", activity: "Nursery preparation for seedlings." },
                { month: "July", activity: "Transplanting seedlings into the main field. Maintain water level." },
                { month: "Aug-Sep", activity: "Tillering stage. Apply nitrogenous fertilizers and manage weeds." },
                { month: "Oct-Nov", activity: "Harvesting when grains are golden yellow." }
            ],
            govtSchemes: [{ name: "Minimum Support Price (MSP)", desc: "Government guarantees a minimum price for your crop." }]
        }
    },
    wheat: {
        english: {
            name: "Wheat (Gehun)",
            reason: "Alluvial soil is perfect for wheat, the primary cereal crop for the Rabi season, given you have access to irrigation.",
            yield: "20-28 Quintals", profit: "₹40,000 - ₹55,000", marketRate: "₹2,275 per Quintal (MSP)",
            varieties: ["GW-496", "GW-322", "Lok-1"],
            timeline: [
                { month: "Nov", activity: "Sowing and first irrigation." },
                { month: "Dec", activity: "Crown Root Initiation (CRI) stage - critical for first irrigation and fertilizer application." },
                { month: "Jan-Feb", activity: "Tillering and grain filling stages. Requires 3-4 more irrigations." },
                { month: "Mar-Apr", activity: "Harvesting." }
            ],
            govtSchemes: [{ name: "PM-Kisan", desc: "Provides income support to all landholding farmer families." }]
        }
    },
    chickpea: {
        english: {
            name: "Chickpea / Gram (Desi Variety)",
            reason: "An excellent choice for the Rabi season in rainfed or limited irrigation conditions. It fixes nitrogen, improving soil health, and ensures a stable income.",
            inputCost: 'Low', waterNeed: 'Low',
            yield: "8-10 Quintals", profit: "₹40,000 - ₹55,000", marketRate: "₹5,000 - ₹5,500 per Quintal (MSP)",
            varieties: ["JG-11", "JG-130", "Phule Vikram"],
            intercropping: "Can be intercropped with mustard or linseed for additional income.",
            timeline: [
                { month: "Oct-Nov", activity: "Sowing after monsoon, application of DAP and sulphur." },
                { month: "Dec", activity: "Weed control (one hand weeding is usually sufficient)." },
                { month: "Jan", activity: "Critical irrigation at flowering and pod formation stage, if available." },
                { month: "Feb-Mar", activity: "Monitor for pod borer pest and harvest when plants turn yellowish-brown." }
            ],
            govtSchemes: [
                { name: "Minimum Support Price (MSP)", desc: "Government guarantees a minimum price for your crop to protect against market fluctuations." },
                { name: "National Food Security Mission (NFSM)", desc: "Provides subsidies on seeds and other inputs for pulse crops." }
            ]
        }
    },
    watermelon: {
        english: {
            name: "Watermelon (Tarbuj)",
            reason: "A high-profit cash crop for the Zaid season if you have irrigation. It grows well in sandy loam soils found in riverbed areas.",
            yield: "8-10 Tonnes", profit: "₹70,000 - ₹1,00,000", marketRate: "₹8 - ₹12 per Kg",
            varieties: ["Sugar Baby", "Augusta"],
            timeline: [
                { month: "Jan-Feb", activity: "Sowing seeds. Field preparation with lots of organic manure." },
                { month: "Mar-Apr", activity: "Vine development and flowering. Regular irrigation and fertilization are key." },
                { month: "Apr-May", activity: "Fruit development. Stop irrigation 1 week before harvesting for better sweetness." }
            ],
            govtSchemes: [{ name: "Micro Irrigation Fund (MIF)", desc: "Provides subsidies for installing drip irrigation, which is highly recommended for this crop." }]
        }
    },
    moong: {
        english: {
            name: "Green Gram (Moong)",
            reason: "A short-duration pulse crop, perfect for the Zaid season. It requires less water and enriches the soil with nitrogen for the next Kharif crop.",
            yield: "4-5 Quintals", profit: "₹25,000 - ₹35,000", marketRate: "₹8,558 per Quintal (MSP)",
            varieties: ["GM-4", "Meha"],
            timeline: [
                { month: "Mar", activity: "Sowing after the Rabi crop is harvested." },
                { month: "Apr", activity: "Flowering and pod formation. One or two irrigations may be needed." },
                { month: "May-June", activity: "Harvesting. Usually takes only 60-70 days to mature." }
            ],
            govtSchemes: [{ name: "National Food Security Mission (NFSM) - Pulses", desc: "Promotes pulse production through subsidies and support." }]
        }
    },
    defaultCrop: {
        english: { name: "Millets (Jowar/Bajra)", reason: "Millets are highly resilient, require minimal water and budget, and are suitable for a wide range of conditions, making them a safe and sustainable choice.", inputCost: 'Low', waterNeed: 'Low', yield: "8-10 Quintals", profit: "₹25,000 - ₹35,000", marketRate: "₹2,500 - ₹3,000 per Quintal", varieties: ["Local improved varieties", "CSH-9 (Jowar)", "HHB-67 (Bajra)"], intercropping: "Can be grown with pulses like Mung or Cowpea.", timeline: [ { month: "Jun-Jul", activity: "Sowing with the onset of monsoon." }, { month: "Aug", activity: "Weeding and thinning to maintain plant population." }, { month: "Sep-Oct", activity: "Harvesting when grains are hard." } ], govtSchemes: [ { name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)", desc: "Provides crop insurance against yield losses." } ] }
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
            return cropData.defaultCrop[lang] || cropData.defaultCrop[english]; // Millets are a valid Kharif fallback

        case 'Rabi':
            if (soil.includes('Alluvial') && waterSource !== 'rainfed' && budgetNum > 20000) {
                return cropData.wheat[lang] || cropData.wheat[english];
            }
            if (waterSource === 'rainfed' || farmingGoal === 'stable') {
                return cropData.chickpea[lang] || cropData.chickpea[english];
            }
            return cropData.wheat[lang] || cropData.wheat[english]; // Wheat is a strong Rabi default

        case 'Zaid':
            if (waterSource !== 'rainfed' && farmingGoal === 'profit') {
                return cropData.watermelon[lang] || cropData.watermelon[english];
            }
            return cropData.moong[lang] || cropData.moong[english];

        default:
            return cropData.defaultCrop[lang] || cropData.defaultCrop[english];
    }
};

// --- Language Translations for UI ---
const translations = {
    english: {
        title: "AgroAdvisor", subtitle: "Your Personal AI Farming Strategist",
        soilLabel: "Soil Type", soilOptions: ["Select Soil Type", "Alluvial Soil", "Black Soil", "Red Soil", "Laterite Soil"],
        locationLabel: "Location (e.g., Vadodara, Gujarat)", budgetLabel: "Budget (per acre in ₹)",
        seasonLabel: "Farming Season", seasonOptions: ["Select Season", "Kharif (June - Nov)", "Rabi (Nov - Apr)", "Zaid (Mar - June)"],
        waterLabel: "Primary Water Source", waterOptions: ["Select Source", "Rainfed", "Canal Irrigation", "Borewell / Tubewell"],
        goalLabel: "Farming Goal", goalOptions: ["Select Goal", "Maximize Profit", "Stable Income / Low Risk"],
        buttonText: "Generate Smart Plan", loadingText: "Generating Your Custom Plan...",
        analyzingText: "Analyzing data for Gujarat region...", errorText: "Please fill out all fields to generate a plan.",
        printButton: "Print Plan"
    },
};

// --- Main Component ---
const AgroAdvisor = () => {
    const [language] = useState('english');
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
                <div className="text-center mb-6">
                    <h1 className="text-4xl font-bold text-green-800">{currentText.title}</h1>
                    <p className="mt-2 text-lg text-gray-600">{currentText.subtitle}</p>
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
                                 {currentText.goalOptions.map(opt => <option key={opt} value={opt === currentText.goalOptions[0] ? "" : (opt.includes("Profit") ? "profit" : "stable")}>{opt}</option>)}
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
                            <PlanDisplay plan={plan} ref={planRef} />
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

// --- THIS IS THE CRUCIAL COMPONENT THAT WAS MISSING ---
const PlanDisplay = React.forwardRef(({ plan }, ref) => {
    const { userInput, recommendation } = plan;
    return (
        <div ref={ref} className="bg-white border rounded-lg p-6 prose max-w-none print-styles">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
                Smart Farming Plan for {userInput.location}
            </h2>
            <p className="text-center text-gray-600">
                Based on: {userInput.soil}, {userInput.season} Season, ₹{parseInt(userInput.budget).toLocaleString('en-IN')} Budget, {userInput.waterSource} water, and a goal of {userInput.farmingGoal} income.
            </p>

            <div className="mt-6 space-y-6">
                {/* Crop Recommendation */}
                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.crop} Optimal Crop Recommendation</h3>
                    <p className="text-xl font-bold mt-2">{recommendation.name}</p>
                    <p className="mt-1 text-gray-700"><strong>Why this crop?</strong> {recommendation.reason}</p>
                    <p className="mt-2 text-gray-700"><strong>Recommended Varieties:</strong> {recommendation.varieties.join(', ')}</p>
                </section>
                
                {/* Profitability Analysis */}
                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.stats} Profitability Analysis (Per Acre Estimate)</h3>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                        <li>Potential Yield: <strong>{recommendation.yield}</strong></li>
                        <li>Current Market Rate: <strong>{recommendation.marketRate}</strong></li>
                        <li>Estimated Net Profit: <strong className="text-green-600 text-lg">{recommendation.profit}</strong></li>
                    </ul>
                </section>

                {/* Month-by-Month Timeline */}
                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.timeline} Month-by-Month Activity Timeline</h3>
                    <div className="mt-2 border-l-2 border-green-500 pl-4 space-y-3">
                        {recommendation.timeline.map((item, index) => (
                            <div key={index} className="relative break-inside-avoid">
                                <span className="absolute -left-6 bg-green-500 text-white text-xs font-bold w-10 text-center py-1 rounded">{item.month}</span>
                                <p className="font-semibold text-gray-800 ml-6">{item.activity}</p>
                            </div>
                        ))}
                    </div>
                </section>
                
                {/* Strategy */}
                 <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.strategy} Cultivation Strategy</h3>
                     <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                        <li><strong>Intercropping:</strong> {recommendation.intercropping}</li>
                        <li><strong>Pest Management:</strong> Follow Integrated Pest Management (IPM) practices. Monitor for common pests and use biopesticides first.</li>
                        <li><strong>Market Strategy:</strong> Sell produce at the local APMC. Explore contracts with local processing units (e.g., sugar mills, dal mills) for assured prices.</li>
                    </ul>
                </section>

                {/* Government Schemes */}
                <section>
                    <h3 className="flex items-center text-2xl font-semibold text-green-800 border-b pb-2">{ICONS.govt} Helpful Government Schemes</h3>
                    <div className="mt-2 space-y-2">
                         {recommendation.govtSchemes.map((scheme, index) => (
                            <div key={index} className="break-inside-avoid">
                                <p className="font-bold text-gray-800">{scheme.name}</p>
                                <p className="text-sm text-gray-600">{scheme.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
            
            <p className="mt-8 text-center text-xs text-gray-500 border-t pt-4">
                <strong>Disclaimer:</strong> This is an AI-generated advisory plan. Market conditions, weather, and pest incidence can vary. Always consult with your local Krishi Vigyan Kendra (KVK) or agricultural extension officer for final decisions.
            </p>
        </div>
    );
});

export default AgroAdvisor;