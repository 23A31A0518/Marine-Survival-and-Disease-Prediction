import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, Stethoscope } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import marineDiseases from '@/data/marine_diseases.json';

const DiseasePredictionPage = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    temp: '',
    salinity: '',
    pollution: 50,
    oxygen: '',
    habitat: '',
    symptoms: {
      spots: false,
      lesions: false,
      bleaching: false
    }
  });

  const handleSymptomChange = (symptom, checked) => {
    setFormData(prev => ({
      ...prev,
      symptoms: {
        ...prev.symptoms,
        [symptom]: checked
      }
    }));
  };

  const handlePredict = (e) => {
    e.preventDefault();
    
    const { symptoms, habitat, temp, pollution, oxygen } = formData;
    const tempNum = parseFloat(temp);
    const pollutionNum = parseInt(pollution);
    const oxygenNum = parseFloat(oxygen);
    
    // Active symptoms
    const activeSymptoms = Object.keys(symptoms).filter(key => symptoms[key]);
    
    let bestMatch = null;
    let bestScore = 0;
    
    // Score each disease based on matching criteria
    marineDiseases.forEach(disease => {
      let score = 0;
      
      // Habitat match
      if (disease.habitat.includes(habitat)) score += 2;
      
      // Symptoms match
      const symptomMatches = activeSymptoms.filter(symptom => disease.symptoms.includes(symptom)).length;
      score += symptomMatches * 3;
      
      // Environmental factors
      const env = disease.environmental_factors;
      if (tempNum >= env.temp_range[0] && tempNum <= env.temp_range[1]) score += 1;
      if (pollutionNum >= env.pollution_threshold) score += 1;
      if (oxygenNum < env.oxygen_min) score += 1;
      
      // If no symptoms and it's the healthy option, give it a base score
      if (activeSymptoms.length === 0 && disease.id === 'healthy') score += 5;
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = disease;
      }
    });
    
    if (bestMatch) {
      setResult({
        disease: bestMatch.name,
        desc: bestMatch.description,
        color: bestMatch.color,
        bg: bestMatch.bg,
        border: bestMatch.border
      });
    } else {
      // Fallback to healthy
      const healthy = marineDiseases.find(d => d.id === 'healthy');
      setResult({
        disease: healthy.name,
        desc: healthy.description,
        color: healthy.color,
        bg: healthy.bg,
        border: healthy.border
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4">
      <Helmet>
        <title>{`Disease Prediction | Marine Intelligence`}</title>
      </Helmet>

      <div className="container max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <Activity className="text-secondary w-10 h-10" />
            Disease Prediction Model
          </h1>
          <p className="text-muted-foreground mt-2">Analyze health metrics and environmental data to predict potential marine diseases.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="bg-card border-border shadow-lg">
              <CardHeader>
                <CardTitle>Health & Environment Data</CardTitle>
                <CardDescription>Input current metrics and observed symptoms</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePredict} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="temp">Water Temp (°C)</Label>
                      <Input id="temp" type="number" step="0.1" required value={formData.temp} onChange={(e) => setFormData({...formData, temp: e.target.value})} className="bg-input" placeholder="e.g. 28.5" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="salinity">Salinity (ppt)</Label>
                      <Input id="salinity" type="number" step="0.1" required value={formData.salinity} onChange={(e) => setFormData({...formData, salinity: e.target.value})} className="bg-input" placeholder="e.g. 35" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="oxygen">Oxygen Level (mg/L)</Label>
                    <Input id="oxygen" type="number" step="0.1" required value={formData.oxygen} onChange={(e) => setFormData({...formData, oxygen: e.target.value})} className="bg-input" placeholder="e.g. 5.0" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pollution">Pollution Level (0-100)</Label>
                    <Input id="pollution" type="number" min="0" max="100" required value={formData.pollution} onChange={(e) => setFormData({...formData, pollution: parseInt(e.target.value) || 0})} className="bg-input" placeholder="e.g. 50" />
                  </div>

                  <div className="space-y-2">
                    <Label>Habitat Condition</Label>
                    <Select required onValueChange={(val) => setFormData({...formData, habitat: val})}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="Select habitat" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="coral">Coral Reef</SelectItem>
                        <SelectItem value="open_sea">Open Sea</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-border">
                    <Label className="text-base">Visible Symptoms</Label>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="spots" checked={formData.symptoms.spots} onCheckedChange={(c) => handleSymptomChange('spots', c)} />
                      <label htmlFor="spots" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">White/Black Spots</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="lesions" checked={formData.symptoms.lesions} onCheckedChange={(c) => handleSymptomChange('lesions', c)} />
                      <label htmlFor="lesions" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Skin Lesions / Tumors</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="bleaching" checked={formData.symptoms.bleaching} onCheckedChange={(c) => handleSymptomChange('bleaching', c)} />
                      <label htmlFor="bleaching" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Color Loss / Bleaching</label>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    Run Diagnosis
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <Card className="bg-card border-border shadow-lg h-full flex flex-col">
              <CardHeader>
                <CardTitle>Diagnosis Results</CardTitle>
                <CardDescription>Predicted disease based on symptoms</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center p-6">
                {result ? (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    className={`w-full p-6 rounded-xl border-2 ${result.border} ${result.bg} flex flex-col items-center text-center space-y-4`}
                  >
                    <Stethoscope className={`w-12 h-12 ${result.color}`} />
                    <h3 className={`text-2xl font-bold ${result.color}`}>{result.disease}</h3>
                    <p className="text-muted-foreground">{result.desc}</p>
                    
                    {/* Disease Details */}
                    {(() => {
                      const diseaseData = marineDiseases.find(d => d.name === result.disease);
                      if (diseaseData) {
                        return (
                          <div className="w-full mt-6 space-y-4">
                            <div className="border-t border-border/50 pt-4">
                              <h4 className="text-lg font-semibold mb-3 text-foreground">Disease Characteristics</h4>
                              
                              {diseaseData.symptoms.length > 0 && (
                                <div className="mb-3">
                                  <h5 className="text-sm font-medium text-muted-foreground mb-2">Common Symptoms:</h5>
                                  <div className="flex flex-wrap gap-2 justify-center">
                                    {diseaseData.symptoms.map((symptom, index) => (
                                      <span key={index} className="px-3 py-1 bg-background/50 rounded-full text-xs font-medium border border-border/30">
                                        {symptom === 'spots' ? 'White/Black Spots' : 
                                         symptom === 'lesions' ? 'Skin Lesions/Tumors' : 
                                         symptom === 'bleaching' ? 'Color Loss/Bleaching' : symptom}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                              
                              <div className="mb-3">
                                <h5 className="text-sm font-medium text-muted-foreground mb-2">Typical Habitats:</h5>
                                <div className="flex flex-wrap gap-2 justify-center">
                                  {diseaseData.habitat.map((habitat, index) => (
                                    <span key={index} className="px-3 py-1 bg-background/50 rounded-full text-xs font-medium border border-border/30">
                                      {habitat === 'coral' ? 'Coral Reefs' : 'Open Sea'}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              
                              <div className="mb-3">
                                <h5 className="text-sm font-medium text-muted-foreground mb-2">Affected Species:</h5>
                                <p className="text-sm text-foreground">{diseaseData.affected_species.join(', ')}</p>
                              </div>
                              
                              <div>
                                <h5 className="text-sm font-medium text-muted-foreground mb-2">Environmental Triggers:</h5>
                                <div className="text-xs text-muted-foreground space-y-1">
                                  <p>Temperature: {diseaseData.environmental_factors.temp_range[0]}°C - {diseaseData.environmental_factors.temp_range[1]}°C</p>
                                  <p>Pollution Threshold: {diseaseData.environmental_factors.pollution_threshold}%</p>
                                  <p>Oxygen Minimum: {diseaseData.environmental_factors.oxygen_min} mg/L</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    })()}
                  </motion.div>
                ) : (
                  <div className="text-center text-muted-foreground p-8 border-2 border-dashed border-border rounded-xl w-full">
                    <Activity className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Fill out the form and run the diagnosis to see results here.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DiseasePredictionPage;