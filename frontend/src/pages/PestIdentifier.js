import React, { useState, useEffect, useRef } from 'react';

// --- Helper Icons for the UI ---
const UploadIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const AlertTriangleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-yellow-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 14.464A1 1 0 106.465 13.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" clipRule="evenodd" /></svg>;
const DropletIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-blue-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>;
const WindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>;


// --- Mock Database for Pests & Diseases (for Symptom Checker) ---
const pestDatabase = {
    Cotton: {
        "Yellow spots on leaves": [{ name: "Cotton Rust", type: "Disease", image: "https://placehold.co/600x400/fef283/424242?text=Cotton+Rust", description: "Caused by a fungus...", organic_solution: "Remove and destroy infected leaves...", chemical_solution: "Apply fungicides containing propiconazole..." }],
        "White powdery growth": [{ name: "Powdery Mildew", type: "Disease", image: "https://placehold.co/600x400/f0f0f0/424242?text=Powdery+Mildew", description: "A fungal disease that appears as white, powdery spots...", organic_solution: "Spray a solution of baking soda...", chemical_solution: "Use fungicides containing sulfur..." }],
        "Holes in leaves and bolls": [{ name: "Bollworm", type: "Pest", image: "https://placehold.co/600x400/e4d4c8/424242?text=Bollworm", description: "Larvae of a moth that bore into cotton bolls...", organic_solution: "Introduce natural predators like Trichogramma wasps...", chemical_solution: "Apply insecticides containing emamectin benzoate..." }]
    },
    Wheat: { "Yellow spots on leaves": [{ name: "Wheat Rust", type: "Disease", image: "https://placehold.co/600x400/f59e0b/424242?text=Wheat+Rust", description: "A fungal disease causing yellowish-orange pustules...", organic_solution: "Plant rust-resistant varieties...", chemical_solution: "Apply fungicides like tebuconazole..." }],},
    Rice: { "Brown spots on leaves": [{ name: "Brown Spot", type: "Disease", image: "https://placehold.co/600x400/8d6e63/ffffff?text=Brown+Spot", description: "A fungal disease causing small, circular brown spots...", organic_solution: "Use disease-free seeds...", chemical_solution: "Spray fungicides like mancozeb..." }],},
    Maize: { "Large, irregular holes in leaves": [{ name: "Fall Armyworm", type: "Pest", image: "https://placehold.co/600x400/78909c/ffffff?text=Fall+Armyworm", description: "A highly destructive pest that feeds on leaves...", organic_solution: "Apply sand or ash into the whorl...", chemical_solution: "Use insecticides containing spinetoram..." }] }
};

// --- Preventative Advisory Data ---
const preventativeAdvisory = {
    Cotton: "Monitor for bollworms and whiteflies, especially during humid weather. Ensure good drainage to prevent root rot.",
    Wheat: "Plant rust-resistant varieties. Proper seed treatment before sowing is crucial to prevent fungal diseases.",
    Rice: "Maintain optimal water levels to manage weeds and certain pests. Monitor for stem borer activity using pheromone traps.",
    Maize: "Regularly scout for Fall Armyworm in the central whorl of the plant, especially in young crops. Early detection is key."
};

// --- Helper to get auth token from localStorage ---
const getAuthToken = () => {
    return localStorage.getItem('token');
};

// --- Loading Skeleton Component ---
const ResultSkeleton = () => (
    <div className="bg-white border rounded-lg overflow-hidden animate-pulse">
        <div className="w-full h-56 bg-gray-200"></div>
        <div className="p-6">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
            <div className="h-8 bg-gray-300 rounded w-1/2 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <div className="h-5 bg-gray-300 rounded w-1/3 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                </div>
                <div>
                    <div className="h-5 bg-gray-300 rounded w-1/3 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                </div>
            </div>
        </div>
    </div>
);

// --- Main Component ---
const PestIdentifier = () => {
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

    useEffect(() => {
        if (selectedCrop && pestDatabase[selectedCrop]) {
            setSymptoms(Object.keys(pestDatabase[selectedCrop]));
        } else {
            setSymptoms([]);
        }
        setSelectedSymptom(''); setCustomSymptom(''); setExpertQuery('');
        setResults([]); setUploadedImage(null); setError('');
    }, [selectedCrop]);

    const handleDiagnoseBySymptom = (e) => {
        e.preventDefault();
        const symptomToDiagnose = selectedSymptom === 'Other' ? customSymptom : selectedSymptom;
        if (!selectedCrop || !symptomToDiagnose) {
            setError('Please select a crop and describe the symptom.');
            return;
        }
        setIsLoading(true);
        setError('');
        setResults([]);
        setTimeout(() => {
            if (pestDatabase[selectedCrop] && pestDatabase[selectedCrop][symptomToDiagnose]) {
                setResults(pestDatabase[selectedCrop][symptomToDiagnose]);
            } else {
                setResults([{ name: "Diagnosis Unclear", type: "Info", image: "https://placehold.co/600x400/e0e0e0/424242?text=Not+Found", description: `We could not find a specific match for "${symptomToDiagnose}" for ${selectedCrop}. Try our "Ask an Expert" feature for a detailed analysis.`, organic_solution: "Ensure proper irrigation and soil health.", chemical_solution: "Consult a local agricultural extension office before applying chemicals." }]);
            }
            setIsLoading(false);
        }, 1500);
    };

    const handleAskExpert = async (e) => {
        e.preventDefault();
        if (!selectedCrop || !expertQuery || !location) {
            setError('Please select a crop, describe the problem, and provide your location.');
            return;
        }
        setIsLoading(true);
        setError('');
        setResults([]);

        try {
            const token = getAuthToken();
            if (!token) {
                setError('Authentication error. Please log in again.');
                setIsLoading(false);
                return;
            }

            const response = await fetch(`${process.env.REACT_APP_API_URL}/api/diagnose`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token,
                },
                body: JSON.stringify({
                    crop: selectedCrop,
                    query: expertQuery,
                    severity: severity,
                    location: location,
                    image: uploadedImage ? true : false,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'An unknown error occurred.');
            }

            const aiResponse = {
                ...data.diagnosis, // The AI diagnosis is nested in the 'diagnosis' key
                weather: data.weather, // The weather data is in the 'weather' key
                image: uploadedImage ? URL.createObjectURL(uploadedImage) : `https://placehold.co/600x400/1e40af/ffffff?text=AI+Analysis`,
                type: "Analysis"
            };
            
            setResults([aiResponse]);

        } catch (apiError) {
            setError(`Error: ${apiError.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    // Helper function to safely render HTML content
    const renderHTML = (content) => {
        if (typeof content !== 'string') {
            return { __html: '' };
        }
        return { __html: content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') };
    };

    return (
        <div className="bg-gray-100 p-4 md:p-8 font-sans">
             <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg">
                <div className="text-center mb-6">
                    <h1 className="text-4xl font-bold text-green-800">Crop Health Clinic</h1>
                    <p className="mt-2 text-lg text-gray-600">Your AI-powered plant pathologist for farmers across India.</p>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="flex border-b mb-6">
                        <button onClick={() => setActiveTab('symptom')} className={`py-2 px-4 font-semibold ${activeTab === 'symptom' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}>Diagnose by Symptom</button>
                        <button onClick={() => setActiveTab('expert')} className={`py-2 px-4 font-semibold ${activeTab === 'expert' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}>Ask an Expert (AI)</button>
                    </div>

                    {activeTab === 'symptom' && (
                         <form onSubmit={handleDiagnoseBySymptom} className="bg-gray-50 p-6 rounded-lg border space-y-4 animate-fade-in-up">
                            <div>
                                <label htmlFor="crop-symptom" className="block text-sm font-medium text-gray-700">1. Select Your Crop</label>
                                <select id="crop-symptom" value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                    <option value="">Select Crop</option>
                                    {Object.keys(pestDatabase).map(crop => <option key={crop} value={crop}>{crop}</option>)}
                                </select>
                            </div>
                            {selectedCrop && (
                                <div>
                                    <label htmlFor="symptom" className="block text-sm font-medium text-gray-700">2. Select a Common Symptom</label>
                                    <select id="symptom" value={selectedSymptom} onChange={(e) => setSelectedSymptom(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                        <option value="">Select a symptom</option>
                                        {symptoms.map(symptom => <option key={symptom} value={symptom}>{symptom}</option>)}
                                        <option value="Other">Other (Describe below)</option>
                                    </select>
                                </div>
                            )}
                            {selectedSymptom === 'Other' && (
                                <div>
                                    <input type="text" value={customSymptom} onChange={(e) => setCustomSymptom(e.target.value)} placeholder="e.g., Small black insects on the stem" className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" />
                                </div>
                            )}
                            <button type="submit" disabled={isLoading} className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400">
                                {isLoading ? 'Diagnosing...' : 'Diagnose Problem'}
                            </button>
                        </form>
                    )}

                    {activeTab === 'expert' && (
                        <form onSubmit={handleAskExpert} className="bg-gray-50 p-6 rounded-lg border space-y-4 animate-fade-in-up">
                            {selectedCrop && preventativeAdvisory[selectedCrop] && (
                                <div className="p-3 bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700">
                                    <h4 className="font-bold flex items-center"><AlertTriangleIcon /> Preventative Tip for {selectedCrop}</h4>
                                    <p className="text-sm">{preventativeAdvisory[selectedCrop]}</p>
                                </div>
                            )}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="crop-expert" className="block text-sm font-medium text-gray-700">1. Select Your Crop</label>
                                    <select id="crop-expert" value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                        <option value="">Select Crop</option>
                                        {Object.keys(pestDatabase).map(crop => <option key={crop} value={crop}>{crop}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="location" className="block text-sm font-medium text-gray-700">2. Your Location (City)</label>
                                    <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g., Nashik" className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="expert-query" className="block text-sm font-medium text-gray-700">3. Describe the Problem</label>
                                <textarea id="expert-query" value={expertQuery} onChange={(e) => setExpertQuery(e.target.value)} rows="4" placeholder="e.g., The lower leaves of my cotton plants have white powdery spots..." className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm"></textarea>
                            </div>
                            
                            <div>
                                <label htmlFor="severity" className="block text-sm font-medium text-gray-700">4. How severe is the problem?</label>
                                <select id="severity" value={severity} onChange={(e) => setSeverity(e.target.value)} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                    <option value="low">Low (A few plants affected)</option>
                                    <option value="medium">Medium (Visible in patches)</option>
                                    <option value="high">High (Widespread across the field)</option>
                                </select>
                            </div>

                            <div>
                                 <label className="block text-sm font-medium text-gray-700">5. Upload a Photo (Optional)</label>
                                 <div className="mt-1 flex items-center">
                                    <button type="button" onClick={() => fileInputRef.current.click()} className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                        <UploadIcon /> {uploadedImage ? 'Change Image' : 'Upload Image'}
                                    </button>
                                    <input type="file" ref={fileInputRef} onChange={(e) => setUploadedImage(e.target.files[0])} accept="image/*" className="hidden"/>
                                    {uploadedImage && <div className="ml-4 flex items-center text-sm text-gray-600"><CheckCircleIcon /> {uploadedImage.name}</div>}
                                 </div>
                            </div>
                            
                            <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
                                {isLoading ? 'Consulting AI Expert...' : 'Get AI Diagnosis'}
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
                                        <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-2 ${result.type === 'Pest' ? 'bg-red-100 text-red-800' : result.type === 'Disease' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{result.type}</span>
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

                                    {/* FIX: Check for result.probable_cause before rendering */}
                                    {result.probable_cause ? (
                                        <div className="mt-4 space-y-4 prose max-w-none">
                                            {result.probable_cause && <div><h4 className="font-bold text-gray-800">Probable Cause:</h4><p className="text-gray-600" dangerouslySetInnerHTML={renderHTML(result.probable_cause)}></p></div>}
                                            {result.immediate_actions && <div><h4 className="font-bold text-gray-800">Immediate Actions:</h4><p className="text-gray-600">{result.immediate_actions}</p></div>}
                                            {result.long_term_strategy && <div><h4 className="font-bold text-gray-800">Long-Term Strategy:</h4><p className="text-gray-600">{result.long_term_strategy}</p></div>}
                                            {result.organic_advisory && <div><h4 className="font-bold text-green-700">Organic Advisory:</h4><p className="text-gray-600">{result.organic_advisory}</p></div>}
                                            {result.chemical_advisory && <div><h4 className="font-bold text-red-700">Chemical Advisory:</h4><p className="text-gray-600" dangerouslySetInnerHTML={renderHTML(result.chemical_advisory)}></p></div>}
                                        </div>
                                    ) : (
                                        <>
                                            <p className="mt-2 text-gray-600">{result.description}</p>
                                            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div><h4 className="font-bold text-green-700">Organic Solution</h4><p className="text-gray-600">{result.organic_solution}</p></div>
                                                <div><h4 className="font-bold text-red-700">Chemical Solution</h4><p className="text-gray-600">{result.chemical_solution}</p></div>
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
