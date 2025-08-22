import React, { useState, useEffect } from 'react';

// --- Helper Icons for the UI ---
const UploadIcon = () => <svg xmlns="http://www.w.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;


// --- Mock Database for Pests & Diseases (Expanded) ---
const pestDatabase = {
    Cotton: {
        "Yellow spots on leaves": [{ name: "Cotton Rust", type: "Disease", image: "https://placehold.co/600x400/fef283/424242?text=Cotton+Rust", description: "Caused by a fungus, this disease presents as small, yellow-to-orange pustules on the leaves, which can lead to defoliation.", organic_solution: "Remove and destroy infected leaves. Improve air circulation. Spray with a neem oil solution.", chemical_solution: "Apply fungicides containing propiconazole or myclobutanil as per manufacturer's instructions." }],
        "White powdery growth": [{ name: "Powdery Mildew", type: "Disease", image: "https://placehold.co/600x400/f0f0f0/424242?text=Powdery+Mildew", description: "A fungal disease that appears as white, powdery spots on leaves and stems, hindering photosynthesis.", organic_solution: "Spray a solution of baking soda (1 tbsp) and horticultural oil (1 tsp) in 1 gallon of water.", chemical_solution: "Use fungicides containing sulfur or potassium bicarbonate." }],
        "Holes in leaves and bolls": [{ name: "Bollworm", type: "Pest", image: "https://placehold.co/600x400/e4d4c8/424242?text=Bollworm", description: "Larvae of a moth that bore into cotton bolls, causing significant damage to the crop yield and quality.", organic_solution: "Introduce natural predators like Trichogramma wasps. Use pheromone traps to catch adult moths.", chemical_solution: "Apply insecticides containing emamectin benzoate or spinosad." }]
    },
    Wheat: {
        "Yellow spots on leaves": [{ name: "Wheat Rust", type: "Disease", image: "https://placehold.co/600x400/f59e0b/424242?text=Wheat+Rust", description: "A fungal disease causing yellowish-orange pustules on leaves, leading to reduced grain yield.", organic_solution: "Plant rust-resistant varieties. Avoid excessive nitrogen fertilization.", chemical_solution: "Apply fungicides like tebuconazole at the first sign of infection." }],
        "White powdery growth": [{ name: "Powdery Mildew", type: "Disease", image: "https://placehold.co/600x400/f0f0f0/424242?text=Powdery+Mildew", description: "Similar to cotton, this appears as white powdery patches on wheat leaves, especially in humid conditions.", organic_solution: "Ensure good air circulation by not planting too densely. Use neem oil sprays.", chemical_solution: "Fungicides based on sulfur are effective." }]
    },
    Rice: {
        "Brown spots on leaves": [{ name: "Brown Spot", type: "Disease", image: "https://placehold.co/600x400/8d6e63/ffffff?text=Brown+Spot", description: "A fungal disease causing small, circular brown spots on leaves and glumes, affecting grain quality.", organic_solution: "Use disease-free seeds. Improve soil fertility with balanced nutrients.", chemical_solution: "Spray fungicides like mancozeb or propiconazole." }],
        "Stunted growth and yellow leaves": [{ name: "Stem Borer", type: "Pest", image: "https://placehold.co/600x400/fbc02d/424242?text=Stem+Borer", description: "Larvae bore into the stem, causing 'dead hearts' (dead central shoot) in young plants and 'white ears' in mature plants.", organic_solution: "Use pheromone traps. Encourage natural enemies like spiders and dragonflies.", chemical_solution: "Apply insecticides like fipronil or chlorantraniliprole granules in the soil." }]
    },
    Maize: {
        "Large, irregular holes in leaves": [{ name: "Fall Armyworm", type: "Pest", image: "https://placehold.co/600x400/78909c/ffffff?text=Fall+Armyworm", description: "A highly destructive pest that feeds on leaves, whorls, and ears of maize plants, causing significant yield loss.", organic_solution: "Apply sand or ash into the whorl to desiccate the larvae. Spray with neem-based biopesticides.", chemical_solution: "Use insecticides containing spinetoram or emamectin benzoate." }]
    }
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


const PestIdentifier = () => {
    const [activeTab, setActiveTab] = useState('symptom');
    const [selectedCrop, setSelectedCrop] = useState('');
    const [symptoms, setSymptoms] = useState([]);
    const [selectedSymptom, setSelectedSymptom] = useState('');
    const [customSymptom, setCustomSymptom] = useState('');
    const [expertQuery, setExpertQuery] = useState('');
    const [uploadedImage, setUploadedImage] = useState(null);
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = React.useRef(null);

    useEffect(() => {
        if (selectedCrop && pestDatabase[selectedCrop]) {
            setSymptoms(Object.keys(pestDatabase[selectedCrop]));
        } else {
            setSymptoms([]);
        }
        setSelectedSymptom('');
        setCustomSymptom('');
        setResults([]);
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

    const handleAskExpert = (e) => {
        e.preventDefault();
        if (!selectedCrop || !expertQuery) {
            setError('Please select a crop and describe your problem in detail.');
            return;
        }
        setIsLoading(true);
        setError('');
        setResults([]);
        
        // Simulate a call to Groq API with text and image context
        setTimeout(() => {
            const mockApiResponse = {
                name: "AI Expert Analysis",
                type: "Analysis",
                image: uploadedImage ? URL.createObjectURL(uploadedImage) : `https://placehold.co/600x400/1e40af/ffffff?text=AI+Analysis`,
                confidence: "85% Confidence",
                probable_cause: "Based on the image and your description of '" + expertQuery + "', the issue is likely **Bacterial Leaf Blight**.",
                immediate_actions: "Immediately remove and burn affected leaves to prevent further spread. Avoid overhead watering to keep foliage dry.",
                long_term_strategy: "Ensure proper field drainage and crop rotation for the next season. Using disease-resistant varieties of " + selectedCrop + " is highly recommended.",
                chemical_advisory: "A copper-based fungicide (like Copper Oxychloride) can be effective. Spray every 10-14 days during high-humidity periods. Always follow the label's safety instructions."
            };
            setResults([mockApiResponse]);
            setIsLoading(false);
        }, 2500);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-center mb-6">
                <h1 className="text-4xl font-extrabold text-gray-800">Pest & Disease Identifier</h1>
                <p className="mt-2 text-lg text-gray-600">Your digital first-aid for crop problems.</p>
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
                        <div>
                            <label htmlFor="crop-expert" className="block text-sm font-medium text-gray-700">1. Select Your Crop</label>
                            <select id="crop-expert" value={selectedCrop} onChange={(e) => { setSelectedCrop(e.target.value); setResults([]); }} className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm">
                                <option value="">Select Crop</option>
                                {Object.keys(pestDatabase).map(crop => <option key={crop} value={crop}>{crop}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="expert-query" className="block text-sm font-medium text-gray-700">2. Describe the Problem in Detail</label>
                            <textarea id="expert-query" value={expertQuery} onChange={(e) => setExpertQuery(e.target.value)} rows="4" placeholder="e.g., The lower leaves of my cotton plants are turning yellow and have small brown spots. The growth seems stunted..." className="mt-1 block w-full p-2 border-gray-300 rounded-md shadow-sm"></textarea>
                        </div>
                        <div>
                             <label className="block text-sm font-medium text-gray-700">3. Upload a Photo (Optional)</label>
                             <div className="mt-1 flex items-center">
                                <button type="button" onClick={() => fileInputRef.current.click()} className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    <UploadIcon />
                                    {uploadedImage ? 'Change Image' : 'Upload Image'}
                                </button>
                                <input type="file" ref={fileInputRef} onChange={(e) => setUploadedImage(e.target.files[0])} accept="image/*" className="hidden"/>
                                {uploadedImage && <div className="ml-4 flex items-center text-sm text-gray-600"><CheckCircleIcon /> {uploadedImage.name}</div>}
                             </div>
                        </div>
                        <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400">
                            {isLoading ? 'Consulting Expert...' : 'Get AI Diagnosis'}
                        </button>
                    </form>
                )}

                {error && <p className="text-red-500 text-center mt-4">{error}</p>}

                <div className="mt-8 space-y-6">
                    {isLoading && <ResultSkeleton />}
                    {results.map((result, index) => (
                        <div key={index} className="bg-white border rounded-lg overflow-hidden animate-fade-in-up">
                            <img src={result.image} alt={result.name} className="w-full h-56 object-cover bg-gray-100" />
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-2 ${result.type === 'Pest' ? 'bg-red-100 text-red-800' : result.type === 'Disease' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{result.type}</span>
                                    {result.confidence && <span className="text-sm font-bold text-gray-700">{result.confidence}</span>}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-800 mt-1">{result.name}</h3>
                                
                                {result.probable_cause ? (
                                    <div className="mt-4 space-y-4">
                                        <div><h4 className="font-bold text-gray-800">Probable Cause:</h4><p className="text-gray-600" dangerouslySetInnerHTML={{ __html: result.probable_cause }}></p></div>
                                        <div><h4 className="font-bold text-gray-800">Immediate Actions:</h4><p className="text-gray-600">{result.immediate_actions}</p></div>
                                        <div><h4 className="font-bold text-gray-800">Long-Term Strategy:</h4><p className="text-gray-600">{result.long_term_strategy}</p></div>
                                        <div><h4 className="font-bold text-red-700">Chemical Advisory:</h4><p className="text-gray-600">{result.chemical_advisory}</p></div>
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
    );
};

export default PestIdentifier;
