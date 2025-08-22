import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- ICONS (can be moved to a separate file later) ---
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const SunsetIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10V3M12 21v-2M4.22 18.36l1.42-1.42M18.36 5.78l-1.42 1.42M3 12h2M19 12h2M5.64 5.78l-1.42-1.42M19.78 18.36l-1.42-1.42M12 17a5 5 0 000-10V7a1 1 0 00-1-1H7a1 1 0 00-1 1v2a5 5 0 000 10v2a1 1 0 001 1h4a1 1 0 001-1v-2z" /></svg>;


// --- Redesigned and Dynamic Weather Component ---
const Weather = () => {
    const [forecast, setForecast] = useState([]);
    const [selectedDay, setSelectedDay] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // This mock data now includes more details for a richer UI
        const mockForecast = [
            { dt: 1724313600, main: { temp: 27, feels_like: 30, humidity: 78 }, weather: [{ description: 'light rain', icon: '10d' }], wind: { speed: 25 }, sys: { sunrise: 1724287200, sunset: 1724332800 } },
            { dt: 1724400000, main: { temp: 29, feels_like: 32, humidity: 75 }, weather: [{ description: 'moderate rain', icon: '10d' }], wind: { speed: 22 }, sys: { sunrise: 1724373600, sunset: 1724419200 } },
            { dt: 1724486400, main: { temp: 30, feels_like: 34, humidity: 72 }, weather: [{ description: 'scattered clouds', icon: '03d' }], wind: { speed: 21 }, sys: { sunrise: 1724460000, sunset: 1724505600 } },
            { dt: 1724572800, main: { temp: 31, feels_like: 35, humidity: 66 }, weather: [{ description: 'clear sky', icon: '01d' }], wind: { speed: 17 }, sys: { sunrise: 1724546400, sunset: 1724592000 } },
            { dt: 1724659200, main: { temp: 28, feels_like: 31, humidity: 80 }, weather: [{ description: 'heavy rain', icon: '09d' }], wind: { speed: 19 }, sys: { sunrise: 1724632800, sunset: 1724678400 } },
        ];
        setForecast(mockForecast);
        setSelectedDay(mockForecast[0]); // Set today as the default selected day
        setLoading(false);
    }, []);

    const getDay = (dt, format = 'long') => new Date(dt * 1000).toLocaleDateString('en-US', { weekday: format });
    const getTime = (dt) => new Date(dt * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    if (loading) return <div className="p-6 bg-white rounded-lg shadow-md text-center">Loading Weather...</div>;
    if (error) return <div className="p-6 bg-red-100 text-red-700 rounded-lg shadow-md text-center">{error}</div>;

    return (
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Weather Forecast for Vadodara</h2>
            
            {/* Main Display for Selected Day */}
            {selectedDay && (
                <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-lg p-6 mb-6 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left">
                    <div className="flex-1">
                        <p className="text-2xl font-bold text-gray-700">{getDay(selectedDay.dt, 'long')}</p>
                        <p className="text-5xl font-extrabold text-gray-900 my-2">{Math.round(selectedDay.main.temp)}°C</p>
                        <p className="text-lg text-gray-600 capitalize">{selectedDay.weather[0].description}</p>
                        <p className="text-sm text-gray-500">Feels like {Math.round(selectedDay.main.feels_like)}°C</p>
                    </div>
                    <div className="flex-shrink-0 my-4 sm:my-0">
                        <img src={`http://openweathermap.org/img/wn/${selectedDay.weather[0].icon}@4x.png`} alt={selectedDay.weather[0].description} className="w-32 h-32"/>
                    </div>
                    <div className="flex-1 space-y-3 text-gray-700">
                        <div className="flex items-center justify-center sm:justify-start space-x-2"><SunIcon /><p>Sunrise: {getTime(selectedDay.sys.sunrise)}</p></div>
                        <div className="flex items-center justify-center sm:justify-start space-x-2"><SunsetIcon /><p>Sunset: {getTime(selectedDay.sys.sunset)}</p></div>
                        <p>Humidity: {selectedDay.main.humidity}%</p>
                        <p>Wind: {Math.round(selectedDay.wind.speed)} km/h</p>
                    </div>
                </div>
            )}

            {/* 5-Day Forecast Selection Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                {forecast.map((day) => (
                    <button 
                        key={day.dt} 
                        onClick={() => setSelectedDay(day)}
                        className={`p-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 ${selectedDay && selectedDay.dt === day.dt ? 'bg-green-600 text-white shadow-lg' : 'bg-gray-100 hover:bg-gray-200'}`}
                    >
                        <p className="font-semibold">{getDay(day.dt, 'short')}</p>
                        <img src={`http://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`} alt={day.weather[0].description} className="mx-auto w-12 h-12"/>
                        <p className="text-lg font-bold">{Math.round(day.main.temp)}°C</p>
                    </button>
                ))}
            </div>
        </div>
    );
};


// --- MarketRates Component (No changes needed here) ---
const MarketRates = () => {
    const [marketData, setMarketData] = useState([]);
    const [selectedRegion, setSelectedRegion] = useState('');
    const [selectedCrop, setSelectedCrop] = useState('');
    const [priceResult, setPriceResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const mockApiData = [
        { id: 'v1', market: 'Vadodara', crop: 'Cotton', minPrice: 7050, maxPrice: 7550 },
        { id: 'v2', market: 'Vadodara', crop: 'Wheat', minPrice: 2230, maxPrice: 2410 },
        { id: 'v3', market: 'Vadodara', crop: 'Paddy', minPrice: 1880, maxPrice: 2050 },
        { id: 'a1', market: 'Ahmedabad', crop: 'Cotton', minPrice: 7120, maxPrice: 7600 },
        { id: 'a2', market: 'Ahmedabad', crop: 'Groundnut', minPrice: 5850, maxPrice: 6300 },
        { id: 'a3', market: 'Ahmedabad', crop: 'Cumin', minPrice: 12500, maxPrice: 13800 },
        { id: 's1', market: 'Surat', crop: 'Sugarcane', minPrice: 310, maxPrice: 355 },
        { id: 's2', market: 'Surat', crop: 'Paddy', minPrice: 1860, maxPrice: 2070 },
        { id: 's3', market: 'Surat', crop: 'Banana', minPrice: 950, maxPrice: 1250 },
        { id: 'r1', market: 'Rajkot', crop: 'Cotton', minPrice: 7200, maxPrice: 7700 },
        { id: 'r2', market: 'Rajkot', crop: 'Groundnut', minPrice: 6000, maxPrice: 6500 },
    ];
    
    useEffect(() => {
        setMarketData(mockApiData);
    }, []);

    const handleGetPrice = (e) => {
        e.preventDefault();
        if (!selectedRegion || !selectedCrop) {
            setError('Please select both a region and a crop.');
            setPriceResult(null);
            return;
        }
        
        setIsLoading(true);
        setError('');
        setPriceResult(null);

        setTimeout(() => {
            const result = marketData.find(
                item => item.market === selectedRegion && item.crop === selectedCrop
            );
            setPriceResult(result || 'not_found');
            setIsLoading(false);
        }, 800);
    };
    
    const regions = [...new Set(marketData.map(item => item.market))];
    const crops = [...new Set(marketData.map(item => item.crop))];

    return (
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mt-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Check Live Crop Market Rates (per Quintal)</h2>
            <form onSubmit={handleGetPrice} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div>
                    <label htmlFor="region" className="block text-sm font-medium text-gray-700">Region/Market</label>
                    <select id="region" value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                        <option value="">Select Region</option>
                        {regions.map(region => <option key={region} value={region}>{region}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="crop" className="block text-sm font-medium text-gray-700">Crop Type</label>
                    <select id="crop" value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                        <option value="">Select Crop</option>
                        {crops.map(crop => <option key={crop} value={crop}>{crop}</option>)}
                    </select>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400" disabled={isLoading}>
                    {isLoading ? 'Searching...' : 'Get Price'}
                </button>
            </form>
            <div className="mt-6 min-h-[100px]">
                {error && <p className="text-center text-red-500 font-medium pt-4">{error}</p>}
                {priceResult && (
                    <div className="bg-green-50 p-6 rounded-lg text-center transition-all duration-300 ease-in-out">
                        {priceResult === 'not_found' ? (
                            <p className="text-lg text-gray-700">No data available for <strong>{selectedCrop}</strong> in <strong>{selectedRegion}</strong>.</p>
                        ) : (
                            <>
                                <h3 className="text-xl font-semibold text-gray-800">{priceResult.crop} in {priceResult.market}</h3>
                                <div className="flex justify-center items-baseline space-x-6 mt-2">
                                    <p className="text-lg">Min Price: <span className="font-bold text-red-600 text-2xl">₹{priceResult.minPrice.toLocaleString('en-IN')}</span></p>
                                    <p className="text-lg">Max Price: <span className="font-bold text-green-700 text-2xl">₹{priceResult.maxPrice.toLocaleString('en-IN')}</span></p>
                                </div>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// Main Dashboard component that renders the other two
const Dashboard = () => {
    return (
        <div>
            <Weather />
            <MarketRates />
        </div>
    );
};

export default Dashboard;
