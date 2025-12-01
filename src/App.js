import React, { useState } from 'react';
import { Droplet, AlertTriangle, TrendingUp, Activity, Download, Eye, CheckCircle, MapPin, Calendar, Zap, BarChart3, Thermometer } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const SmartIrrigationDashboard = () => {
  const [selectedField, setSelectedField] = useState(null);
  const [hoveredField, setHoveredField] = useState(null);

  const fields = [
    { id: 1, name: 'North Field A', ndvi: 0.72, stress: 'Low', moisture: 68, x: 20, y: 15, width: 25, height: 20, color: '#10b981', crop: 'Wheat' },
    { id: 2, name: 'North Field B', ndvi: 0.45, stress: 'High', moisture: 32, x: 50, y: 15, width: 30, height: 20, color: '#ef4444', crop: 'Corn' },
    { id: 3, name: 'South Field A', ndvi: 0.58, stress: 'Medium', moisture: 52, x: 15, y: 45, width: 28, height: 25, color: '#f59e0b', crop: 'Soybeans' },
    { id: 4, name: 'South Field B', ndvi: 0.68, stress: 'Low', moisture: 65, x: 48, y: 50, width: 32, height: 22, color: '#10b981', crop: 'Wheat' },
    { id: 5, name: 'East Orchard', ndvi: 0.52, stress: 'Medium', moisture: 48, x: 75, y: 30, width: 20, height: 35, color: '#f59e0b', crop: 'Citrus' },
  ];

  const alerts = [
    { id: 1, field: 'North Field B', severity: 'high', message: 'Critical stress detected - immediate irrigation required', crop: 'Corn' },
    { id: 2, field: 'South Field A', severity: 'medium', message: 'Moderate stress - schedule irrigation within 24h', crop: 'Soybeans' },
  ];

  const stats = [
    { label: 'Avg Soil Moisture', value: '53%', icon: Droplet, color: 'bg-blue-500', bgColor: 'bg-blue-50', trend: '-8%', trendUp: false },
    { label: 'High Stress Areas', value: '23%', icon: AlertTriangle, color: 'bg-red-500', bgColor: 'bg-red-50', trend: '+5%', trendUp: true },
    { label: 'Water Saved (Month)', value: '12,400L', icon: TrendingUp, color: 'bg-green-500', bgColor: 'bg-green-50', trend: '+18%', trendUp: true },
    { label: 'Fields Monitored', value: '5', icon: Activity, color: 'bg-purple-500', bgColor: 'bg-purple-50', trend: '0%', trendUp: null },
  ];

  const historicalData = [
    { date: 'Week 1', ndvi: 0.62, moisture: 58, irrigation: 1200 },
    { date: 'Week 2', ndvi: 0.65, moisture: 62, irrigation: 1000 },
    { date: 'Week 3', ndvi: 0.58, moisture: 52, irrigation: 1500 },
    { date: 'Week 4', ndvi: 0.68, moisture: 65, irrigation: 900 },
    { date: 'Week 5', ndvi: 0.72, moisture: 68, irrigation: 800 },
  ];

  const weatherData = [
    { day: 'Mon', temp: 28, humidity: 65 },
    { day: 'Tue', temp: 30, humidity: 60 },
    { day: 'Wed', temp: 32, humidity: 55 },
    { day: 'Thu', temp: 29, humidity: 70 },
    { day: 'Fri', temp: 27, humidity: 75 },
    { day: 'Sat', temp: 26, humidity: 80 },
    { day: 'Sun', temp: 28, humidity: 68 },
  ];

  const getStressColor = (stress) => {
    switch(stress) {
      case 'High': return 'text-red-600 bg-red-100 border-red-300';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 border-yellow-300';
      case 'Low': return 'text-green-600 bg-green-100 border-green-300';
      default: return 'text-gray-600 bg-gray-100 border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-6 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-green-500 p-3 rounded-xl shadow-md">
              <Droplet className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                Smart Irrigation Dashboard
                <span className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full font-semibold">AI-POWERED</span>
              </h1>
              <p className="text-gray-600 mt-1 flex items-center gap-2">
                <Zap size={16} className="text-yellow-500" />
                Real-time Crop Monitoring & Optimization
              </p>
            </div>
          </div>
          <div className="text-right bg-gradient-to-br from-gray-50 to-gray-100 px-4 py-3 rounded-xl">
            <p className="text-xs text-gray-500 flex items-center justify-end gap-1">
              <Calendar size={14} />
              Last Updated
            </p>
            <p className="text-lg font-bold text-gray-800">Today, 2:45 PM</p>
            <p className="text-xs text-green-600 font-semibold mt-1">● Live Data</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-lg p-5 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <stat.icon className="text-gray-700" size={24} />
              </div>
              <div className={`px-2 py-1 rounded-lg text-xs font-bold ${
                stat.trendUp === true ? 'bg-red-100 text-red-600' : 
                stat.trendUp === false ? 'bg-green-100 text-green-600' : 
                'bg-gray-100 text-gray-600'
              }`}>
                {stat.trend}
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
            <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
            <div className="mt-3 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full ${stat.color} rounded-full`} style={{width: '70%'}}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Field Map & Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Field Map */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <MapPin className="text-blue-600" size={22} />
                  Field Overview Map
                </h2>
                <p className="text-sm text-gray-500 mt-1">Real-time NDVI & stress monitoring</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-xs bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition shadow-md">
                  NDVI View
                </button>
                <button className="px-4 py-2 text-xs bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition">
                  SAVI View
                </button>
              </div>
            </div>

            {/* Map Container */}
            <div className="relative bg-gradient-to-br from-amber-100 via-green-100 to-emerald-200 rounded-xl h-96 border-2 border-gray-200 overflow-hidden shadow-inner">
              {/* Grid overlay for realism */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }}></div>

              {/* Legend */}
              <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-4 text-xs z-10 border border-gray-200">
                <p className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <BarChart3 size={16} />
                  Stress Level
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-500 rounded shadow-sm"></div>
                    <span className="text-gray-700">Low (NDVI &gt; 0.6)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-yellow-500 rounded shadow-sm"></div>
                    <span className="text-gray-700">Medium (0.5-0.6)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-red-500 rounded shadow-sm"></div>
                    <span className="text-gray-700">High (&lt; 0.5)</span>
                  </div>
                </div>
              </div>

              {/* Compass */}
              <div className="absolute bottom-4 left-4 bg-white rounded-full shadow-md p-2 w-12 h-12 flex items-center justify-center text-xs font-bold text-gray-700 border-2 border-gray-300">
                N
              </div>

              {/* Fields */}
              {fields.map((field) => (
                <div
                  key={field.id}
                  className="absolute cursor-pointer transition-all duration-300 group"
                  style={{
                    left: `${field.x}%`,
                    top: `${field.y}%`,
                    width: `${field.width}%`,
                    height: `${field.height}%`,
                    backgroundColor: field.color,
                    opacity: hoveredField?.id === field.id ? 0.9 : 0.7,
                    border: selectedField?.id === field.id ? '4px solid #1f2937' : '2px solid rgba(255,255,255,0.6)',
                    transform: hoveredField?.id === field.id ? 'scale(1.02)' : 'scale(1)',
                    boxShadow: selectedField?.id === field.id ? '0 8px 16px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.2)',
                  }}
                  onClick={() => setSelectedField(field)}
                  onMouseEnter={() => setHoveredField(field)}
                  onMouseLeave={() => setHoveredField(null)}
                >
                  <MapPin className="absolute top-2 left-2 text-white drop-shadow-lg" size={20} />
                  
                  {/* Hover Tooltip */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="bg-white bg-opacity-95 px-4 py-3 rounded-xl shadow-2xl border-2 border-gray-200 backdrop-blur-sm">
                      <p className="font-bold text-gray-800 text-sm mb-1">{field.name}</p>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                        <span className="text-gray-500">Crop:</span>
                        <span className="font-semibold text-gray-700">{field.crop}</span>
                        <span className="text-gray-500">NDVI:</span>
                        <span className="font-semibold text-gray-700">{field.ndvi}</span>
                        <span className="text-gray-500">Moisture:</span>
                        <span className="font-semibold text-gray-700">{field.moisture}%</span>
                        <span className="text-gray-500">Status:</span>
                        <span className={`font-semibold ${
                          field.stress === 'High' ? 'text-red-600' :
                          field.stress === 'Medium' ? 'text-yellow-600' : 'text-green-600'
                        }`}>{field.stress}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                <Eye size={18} />
                View Field Details
              </button>
              <button className="bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                <CheckCircle size={18} />
                Apply Recommendations
              </button>
              <button className="bg-gradient-to-r from-gray-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-gray-700 hover:to-gray-800 transition shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                <Download size={18} />
                Download Report
              </button>
            </div>
          </div>

          {/* Analytics Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* NDVI Trend */}
            <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-200">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <TrendingUp className="text-green-600" size={18} />
                NDVI Trend (5 Weeks)
              </h3>
              <ResponsiveContainer width="100%" height={150}>
                <AreaChart data={historicalData}>
                  <defs>
                    <linearGradient id="ndviGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{fontSize: 10}} stroke="#6b7280" />
                  <YAxis tick={{fontSize: 10}} stroke="#6b7280" domain={[0.4, 0.8]} />
                  <Tooltip contentStyle={{fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb'}} />
                  <Area type="monotone" dataKey="ndvi" stroke="#10b981" strokeWidth={2} fill="url(#ndviGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Weather Forecast */}
            <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-200">
              <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Thermometer className="text-orange-600" size={18} />
                7-Day Weather
              </h3>
              <ResponsiveContainer width="100%" height={150}>
                <BarChart data={weatherData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" tick={{fontSize: 10}} stroke="#6b7280" />
                  <YAxis tick={{fontSize: 10}} stroke="#6b7280" />
                  <Tooltip contentStyle={{fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb'}} />
                  <Bar dataKey="temp" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Alerts */}
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertTriangle className="text-orange-600" size={22} />
              Active Alerts
              <span className="ml-auto text-xs bg-red-500 text-white px-2 py-1 rounded-full">{alerts.length}</span>
            </h3>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border-l-4 transition-all hover:shadow-md cursor-pointer ${
                    alert.severity === 'high' 
                      ? 'bg-gradient-to-r from-red-50 to-red-100 border-red-500' 
                      : 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-500'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-bold text-sm text-gray-800">{alert.field}</p>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      alert.severity === 'high' ? 'bg-red-500 text-white' : 'bg-yellow-500 text-white'
                    }`}>
                      {alert.severity.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{alert.message}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Activity size={12} />
                    <span>{alert.crop}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Droplet className="text-blue-600" size={22} />
              AI Recommendations
              <Zap size={16} className="text-yellow-500 ml-1" />
            </h3>
            <div className="space-y-3">
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl border-2 border-red-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-sm text-gray-800">North Field B</p>
                    <p className="text-xs text-gray-600 mt-1">Immediate irrigation needed</p>
                  </div>
                  <span className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-full font-bold shadow-sm">
                    URGENT
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-red-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Recommended Water</p>
                    <p className="text-2xl font-bold text-blue-700">2,400L</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Confidence</p>
                    <p className="text-lg font-bold text-green-600">96%</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-xl border-2 border-yellow-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-sm text-gray-800">South Field A</p>
                    <p className="text-xs text-gray-600 mt-1">Schedule within 24 hours</p>
                  </div>
                  <span className="text-xs bg-yellow-600 text-white px-3 py-1.5 rounded-full font-bold shadow-sm">
                    MODERATE
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-yellow-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Recommended Water</p>
                    <p className="text-2xl font-bold text-blue-700">1,800L</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Confidence</p>
                    <p className="text-lg font-bold text-green-600">92%</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border-2 border-green-200 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-sm text-gray-800">East Orchard</p>
                    <p className="text-xs text-gray-600 mt-1">Irrigation in 2-3 days</p>
                  </div>
                  <span className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-full font-bold shadow-sm">
                    LOW
                  </span>
                </div>
                <div className="mt-3 pt-3 border-t border-green-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Recommended Water</p>
                    <p className="text-2xl font-bold text-blue-700">1,200L</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">Confidence</p>
                    <p className="text-lg font-bold text-green-600">89%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Field Details */}
          {selectedField && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl shadow-lg p-5 border-2 border-blue-200">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="text-blue-600" size={20} />
                Selected Field
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-2xl font-bold text-gray-800 mb-2">{selectedField.name}</p>
                  <p className="text-sm text-gray-600 mb-3">{selectedField.crop}</p>
                  <div className={`inline-block px-4 py-2 rounded-xl text-sm font-bold border-2 ${getStressColor(selectedField.stress)}`}>
                    {selectedField.stress} Stress Level
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t-2 border-blue-200">
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <p className="text-xs text-gray-500 mb-1">NDVI Index</p>
                    <p className="text-2xl font-bold text-gray-800">{selectedField.ndvi}</p>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-500 rounded-full" style={{width: `${selectedField.ndvi * 100}%`}}></div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg p-3 shadow-sm">
                    <p className="text-xs text-gray-500 mb-1">Soil Moisture</p>
                    <p className="text-2xl font-bold text-gray-800">{selectedField.moisture}%</p>
                    <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{width: `${selectedField.moisture}%`}}></div>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition shadow-md flex items-center justify-center gap-2">
                  <Eye size={18} />
                  View Detailed Analysis
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartIrrigationDashboard;