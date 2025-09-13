import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Leaf, 
  Droplets, 
  Sun, 
  Thermometer, 
  AlertTriangle, 
  TrendingUp, 
  MapPin, 
  Calendar,
  Activity,
  BarChart3,
  Zap,
  Wifi,
  Camera,
  Sprout,
  Target,
  DollarSign
} from 'lucide-react';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  condition: string;
}

interface SoilData {
  ph: number;
  moisture: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  organicMatter: number;
}

interface CropHealth {
  overallScore: number;
  ndviValue: number;
  diseaseRisk: string;
  stressLevel: string;
  recommendations: string[];
}

interface IoTSensor {
  id: string;
  type: string;
  value: number;
  unit: string;
  status: 'online' | 'offline' | 'warning';
  lastUpdate: string;
}

export default function AgroVisionDashboard() {
  const [selectedField, setSelectedField] = useState('field-001');
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 24,
    humidity: 65,
    rainfall: 12,
    windSpeed: 8,
    condition: 'Partly Cloudy'
  });

  const [soilData, setSoilData] = useState<SoilData>({
    ph: 6.8,
    moisture: 42,
    nitrogen: 28,
    phosphorus: 18,
    potassium: 165,
    organicMatter: 3.2
  });

  const [cropHealth, setCropHealth] = useState<CropHealth>({
    overallScore: 87,
    ndviValue: 0.72,
    diseaseRisk: 'Low',
    stressLevel: 'Minimal',
    recommendations: [
      'Maintain current irrigation schedule',
      'Monitor for early blight symptoms',
      'Consider nitrogen side-dress in 2 weeks'
    ]
  });

  const [iotSensors, setIoTSensors] = useState<IoTSensor[]>([
    { id: 'temp-001', type: 'Temperature', value: 24.2, unit: '°C', status: 'online', lastUpdate: '2 min ago' },
    { id: 'moist-001', type: 'Soil Moisture', value: 42, unit: '%', status: 'online', lastUpdate: '1 min ago' },
    { id: 'ph-001', type: 'pH Sensor', value: 6.8, unit: 'pH', status: 'online', lastUpdate: '5 min ago' },
    { id: 'light-001', type: 'Light Intensity', value: 850, unit: 'lux', status: 'warning', lastUpdate: '3 min ago' },
    { id: 'wind-001', type: 'Wind Speed', value: 8.2, unit: 'm/s', status: 'online', lastUpdate: '1 min ago' },
    { id: 'rain-001', type: 'Rain Gauge', value: 0.5, unit: 'mm/h', status: 'offline', lastUpdate: '15 min ago' }
  ]);

  const [yieldPrediction, setYieldPrediction] = useState({
    predicted: 8750,
    confidence: 92,
    factors: [
      { name: 'Weather Conditions', impact: 85, trend: 'positive' },
      { name: 'Soil Health', impact: 78, trend: 'stable' },
      { name: 'Crop Management', impact: 92, trend: 'positive' },
      { name: 'Disease Pressure', impact: 15, trend: 'negative' }
    ]
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'offline': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              AgroVision AI Dashboard
            </h1>
            <p className="text-lg text-gray-600 mt-2">Intelligent Agricultural Management Platform</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={selectedField} onValueChange={setSelectedField}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select Field" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="field-001">North Field (Corn)</SelectItem>
                <SelectItem value="field-002">South Field (Wheat)</SelectItem>
                <SelectItem value="field-003">East Field (Soybean)</SelectItem>
              </SelectContent>
            </Select>
            
            <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
              <Camera className="w-4 h-4 mr-2" />
              Analyze Image
            </Button>
          </div>
        </div>

        {/* Real-time Alerts */}
        <div className="grid gap-4">
          <Alert className="border-yellow-200 bg-yellow-50">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertTitle className="text-yellow-800">Weather Alert</AlertTitle>
            <AlertDescription className="text-yellow-700">
              Heavy rainfall expected in 6 hours. Consider adjusting irrigation schedule.
            </AlertDescription>
          </Alert>
        </div>

        {/* Key Metrics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Crop Health Score</CardTitle>
              <Leaf className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{cropHealth.overallScore}%</div>
              <p className="text-xs opacity-90">
                NDVI: {cropHealth.ndviValue} • {cropHealth.stressLevel} stress
              </p>
              <Progress value={cropHealth.overallScore} className="mt-2 bg-green-400" />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Soil Moisture</CardTitle>
              <Droplets className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{soilData.moisture}%</div>
              <p className="text-xs opacity-90">
                Optimal range: 35-45%
              </p>
              <Progress value={soilData.moisture} className="mt-2 bg-blue-400" />
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Temperature</CardTitle>
              <Thermometer className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{weatherData.temperature}°C</div>
              <p className="text-xs opacity-90">
                {weatherData.condition}
              </p>
              <div className="flex items-center mt-2 space-x-2">
                <Sun className="h-3 w-3" />
                <span className="text-xs">Humidity: {weatherData.humidity}%</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-indigo-600 text-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Yield Prediction</CardTitle>
              <Target className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{yieldPrediction.predicted.toLocaleString()} kg/ha</div>
              <p className="text-xs opacity-90">
                Confidence: {yieldPrediction.confidence}%
              </p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-3 w-3 mr-1" />
                <span className="text-xs">+12% vs last season</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-fit">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="monitoring">IoT Monitoring</TabsTrigger>
            <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Weather & Environmental */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sun className="w-5 h-5 mr-2 text-yellow-500" />
                    Weather & Environment
                  </CardTitle>
                  <CardDescription>Current conditions and forecast</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Temperature</Label>
                      <div className="text-2xl font-bold text-orange-600">{weatherData.temperature}°C</div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Humidity</Label>
                      <div className="text-2xl font-bold text-blue-600">{weatherData.humidity}%</div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Rainfall (24h)</Label>
                      <div className="text-2xl font-bold text-blue-500">{weatherData.rainfall}mm</div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Wind Speed</Label>
                      <div className="text-2xl font-bold text-gray-600">{weatherData.windSpeed} m/s</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Soil Analysis */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sprout className="w-5 h-5 mr-2 text-green-500" />
                    Soil Analysis
                  </CardTitle>
                  <CardDescription>Current soil conditions and nutrients</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">pH Level</Label>
                      <div className="text-2xl font-bold text-green-600">{soilData.ph}</div>
                      <Progress value={(soilData.ph / 14) * 100} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Organic Matter</Label>
                      <div className="text-2xl font-bold text-brown-600">{soilData.organicMatter}%</div>
                      <Progress value={soilData.organicMatter * 10} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Nitrogen (ppm)</Label>
                      <div className="text-xl font-bold text-blue-600">{soilData.nitrogen}</div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-600">Phosphorus (ppm)</Label>
                      <div className="text-xl font-bold text-purple-600">{soilData.phosphorus}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Crop Health Analysis */}
              <Card className="border-0 shadow-lg lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-green-500" />
                    Crop Health Analysis
                  </CardTitle>
                  <CardDescription>AI-powered crop health assessment</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className={`text-4xl font-bold ${getHealthColor(cropHealth.overallScore)}`}>
                          {cropHealth.overallScore}%
                        </div>
                        <Label className="text-sm text-gray-600">Overall Health Score</Label>
                      </div>
                      <Progress value={cropHealth.overallScore} className="h-3" />
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <Label className="text-sm">NDVI Value</Label>
                        <span className="font-bold text-green-600">{cropHealth.ndviValue}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <Label className="text-sm">Disease Risk</Label>
                        <Badge className={getRiskColor(cropHealth.diseaseRisk)}>
                          {cropHealth.diseaseRisk}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <Label className="text-sm">Stress Level</Label>
                        <Badge className={getRiskColor(cropHealth.stressLevel)}>
                          {cropHealth.stressLevel}
                        </Badge>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Key Recommendations</Label>
                      <ul className="space-y-1 text-sm text-gray-600">
                        {cropHealth.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start">
                            <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* IoT Monitoring Tab */}
          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wifi className="w-5 h-5 mr-2 text-blue-500" />
                    IoT Sensor Network
                  </CardTitle>
                  <CardDescription>Real-time sensor data from field devices</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {iotSensors.map((sensor) => (
                      <div key={sensor.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(sensor.status)}`}></div>
                          <div>
                            <div className="font-medium">{sensor.type}</div>
                            <div className="text-sm text-gray-500">ID: {sensor.id}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{sensor.value} {sensor.unit}</div>
                          <div className="text-sm text-gray-500">{sensor.lastUpdate}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Online Sensors</span>
                      <Badge className="bg-green-100 text-green-800">
                        {iotSensors.filter(s => s.status === 'online').length}/{iotSensors.length}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Data Quality</span>
                      <Badge className="bg-blue-100 text-blue-800">98.5%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Network Uptime</span>
                      <Badge className="bg-green-100 text-green-800">99.2%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Last Sync</span>
                      <span className="text-sm text-gray-600">2 min ago</span>
                    </div>
                  </div>
                  
                  <Button className="w-full" variant="outline">
                    <Activity className="w-4 h-4 mr-2" />
                    View Detailed Logs
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Yield Prediction */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-purple-500" />
                    Yield Prediction Model
                  </CardTitle>
                  <CardDescription>AI-powered yield forecasting</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center space-y-2">
                    <div className="text-3xl font-bold text-purple-600">
                      {yieldPrediction.predicted.toLocaleString()} kg/ha
                    </div>
                    <div className="text-sm text-gray-600">
                      Predicted Yield (Confidence: {yieldPrediction.confidence}%)
                    </div>
                    <Progress value={yieldPrediction.confidence} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Influencing Factors</Label>
                    {yieldPrediction.factors.map((factor, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{factor.name}</span>
                          <span className={factor.trend === 'positive' ? 'text-green-600' : factor.trend === 'negative' ? 'text-red-600' : 'text-gray-600'}>
                            {factor.impact}% impact
                          </span>
                        </div>
                        <Progress value={factor.impact} className="h-1" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Disease Detection */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Camera className="w-5 h-5 mr-2 text-red-500" />
                    Disease Detection
                  </CardTitle>
                  <CardDescription>Computer vision analysis results</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center space-y-2">
                    <div className="text-2xl font-bold text-green-600">No Diseases Detected</div>
                    <div className="text-sm text-gray-600">Last scan: 2 hours ago</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="text-sm font-medium">Healthy Vegetation</span>
                      <Badge className="bg-green-100 text-green-800">95.2%</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                      <span className="text-sm font-medium">Nutrient Stress</span>
                      <Badge className="bg-yellow-100 text-yellow-800">3.1%</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                      <span className="text-sm font-medium">Disease Symptoms</span>
                      <Badge className="bg-red-100 text-red-800">1.7%</Badge>
                    </div>
                  </div>
                  
                  <Button className="w-full">
                    <Camera className="w-4 h-4 mr-2" />
                    Capture New Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Fertilizer Recommendations */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sprout className="w-5 h-5 mr-2 text-green-500" />
                    Fertilizer Recommendations
                  </CardTitle>
                  <CardDescription>Optimized nutrient management plan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Nitrogen (N)</span>
                        <Badge className="bg-blue-100 text-blue-800">120 kg/ha</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Apply urea in split doses: 60% pre-plant, 40% side-dress</div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Phosphorus (P)</span>
                        <Badge className="bg-purple-100 text-purple-800">45 kg/ha</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Apply triple superphosphate at planting</div>
                    </div>
                    
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">Potassium (K)</span>
                        <Badge className="bg-orange-100 text-orange-800">80 kg/ha</Badge>
                      </div>
                      <div className="text-sm text-gray-600">Apply muriate of potash before planting</div>
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Estimated Cost</span>
                      <span className="text-lg font-bold text-green-600">$245/ha</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Irrigation Schedule */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Droplets className="w-5 h-5 mr-2 text-blue-500" />
                    Irrigation Schedule
                  </CardTitle>
                  <CardDescription>Smart water management recommendations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div>
                        <div className="font-medium">Next Irrigation</div>
                        <div className="text-sm text-gray-600">Tomorrow, 6:00 AM</div>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">25mm</Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Weekly Schedule</Label>
                      <div className="grid grid-cols-7 gap-1 text-xs">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                          <div key={day} className={`p-2 text-center rounded ${index === 1 ? 'bg-blue-500 text-white' : index === 4 ? 'bg-blue-200' : 'bg-gray-100'}`}>
                            <div>{day}</div>
                            <div className="mt-1">
                              {index === 1 ? '25mm' : index === 4 ? '20mm' : '-'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-3 border-t space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Water Efficiency</span>
                      <span className="font-medium text-green-600">92%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Weekly Usage</span>
                      <span className="font-medium">45mm</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Performance Summary */}
              <Card className="lg:col-span-2 border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-indigo-500" />
                    Performance Summary
                  </CardTitle>
                  <CardDescription>Season performance metrics and trends</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-green-600">8,750</div>
                      <div className="text-xs text-gray-600">Predicted Yield (kg/ha)</div>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-blue-600">87%</div>
                      <div className="text-xs text-gray-600">Health Score</div>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-purple-600">92%</div>
                      <div className="text-xs text-gray-600">Water Efficiency</div>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-orange-600">$245</div>
                      <div className="text-xs text-gray-600">Cost per Hectare</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Monthly Trends</Label>
                    <div className="h-32 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg flex items-end justify-center">
                      <div className="text-sm text-gray-600">Chart visualization would go here</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <Camera className="w-4 h-4 mr-2" />
                    Capture Field Image
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <MapPin className="w-4 h-4 mr-2" />
                    Update Field Location
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Task
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Cost Analysis
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}