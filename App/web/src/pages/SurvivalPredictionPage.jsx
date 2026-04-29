import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import survivalRisks from '@/data/survival_risks.json';

const SurvivalPredictionPage = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    temp: '',
    pollution: 50,
    plastic: false,
    coral: '',
    oxygen: '',
    fishing: ''
  });

  const handlePredict = (e) => {
    e.preventDefault();
    
    const { pollution, plastic, coral, fishing, oxygen } = formData;
    const pollutionNum = parseInt(pollution);
    const oxygenNum = parseFloat(oxygen);
    
    let bestMatch = null;
    let bestScore = 0;
    
    // Score each risk level based on matching criteria
    survivalRisks.forEach(risk => {
      let score = 0;
      const criteria = risk.criteria;
      
      // Pollution check
      if (criteria.pollution_min && pollutionNum >= criteria.pollution_min) score += 2;
      if (criteria.pollution_max && pollutionNum <= criteria.pollution_max) score += 1;
      
      // Plastic presence
      if (plastic === criteria.plastic) score += 2;
      
      // Coral condition
      if (coral === criteria.coral_condition) score += 3;
      
      // Fishing level
      if (fishing === criteria.fishing_level) score += 2;
      
      // Oxygen levels
      if (criteria.oxygen_max && oxygenNum <= criteria.oxygen_max) score += 2;
      if (criteria.oxygen_min && oxygenNum >= criteria.oxygen_min) score += 1;
      
      if (score > bestScore) {
        bestScore = score;
        bestMatch = risk;
      }
    });
    
    if (bestMatch) {
      const iconMap = {
        AlertTriangle: <AlertTriangle className={`w-8 h-8 ${bestMatch.color}`} />,
        CheckCircle2: <CheckCircle2 className={`w-8 h-8 ${bestMatch.color}`} />
      };
      
      setResult({
        level: bestMatch.level,
        desc: bestMatch.description,
        color: bestMatch.color,
        bg: bestMatch.bg,
        border: bestMatch.border,
        icon: iconMap[bestMatch.icon] || <ShieldCheck className={`w-8 h-8 ${bestMatch.color}`} />
      });
    } else {
      // Default to low risk
      const lowRisk = survivalRisks.find(r => r.id === 'low_risk');
      setResult({
        level: lowRisk.level,
        desc: lowRisk.description,
        color: lowRisk.color,
        bg: lowRisk.bg,
        border: lowRisk.border,
        icon: <CheckCircle2 className={`w-8 h-8 ${lowRisk.color}`} />
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4">
      <Helmet>
        <title>{`Survival Prediction | Marine Intelligence`}</title>
      </Helmet>

      <div className="container max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-8">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <ShieldCheck className="text-primary w-10 h-10" />
            Survival Prediction Model
          </h1>
          <p className="text-muted-foreground mt-2">Enter environmental parameters to assess the survival risk of marine species in the area.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="bg-card border-border shadow-lg">
              <CardHeader>
                <CardTitle>Environmental Data</CardTitle>
                <CardDescription>Input current habitat conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePredict} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="temp">Water Temperature (°C)</Label>
                    <Input id="temp" type="number" step="0.1" required value={formData.temp} onChange={(e) => setFormData({...formData, temp: e.target.value})} className="bg-input" placeholder="e.g. 24.5" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="oxygen">Oxygen Level (mg/L)</Label>
                    <Input id="oxygen" type="number" step="0.1" required value={formData.oxygen} onChange={(e) => setFormData({...formData, oxygen: e.target.value})} className="bg-input" placeholder="e.g. 6.5" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pollution">Pollution Level (0-100)</Label>
                    <Input id="pollution" type="number" min="0" max="100" required value={formData.pollution} onChange={(e) => setFormData({...formData, pollution: parseInt(e.target.value) || 0})} className="bg-input" placeholder="e.g. 50" />
                  </div>

                  <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-background/50">
                    <Label htmlFor="plastic" className="cursor-pointer">Plastic Waste Presence</Label>
                    <Switch id="plastic" checked={formData.plastic} onCheckedChange={(checked) => setFormData({...formData, plastic: checked})} />
                  </div>

                  <div className="space-y-2">
                    <Label>Coral Reef Condition</Label>
                    <Select required onValueChange={(val) => setFormData({...formData, coral: val})}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="healthy">Healthy</SelectItem>
                        <SelectItem value="degraded">Degraded</SelectItem>
                        <SelectItem value="destroyed">Destroyed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Fishing Activity</Label>
                    <Select required onValueChange={(val) => setFormData({...formData, fishing: val})}>
                      <SelectTrigger className="bg-input">
                        <SelectValue placeholder="Select activity level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Run Prediction
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <Card className="bg-card border-border shadow-lg h-full flex flex-col">
              <CardHeader>
                <CardTitle>Prediction Results</CardTitle>
                <CardDescription>Real-time risk assessment</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center p-6">
                {result ? (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    className={`w-full p-6 rounded-xl border-2 ${result.border} ${result.bg} flex flex-col items-center text-center space-y-4`}
                  >
                    {result.icon}
                    <h3 className={`text-2xl font-bold ${result.color}`}>{result.level}</h3>
                    <p className="text-muted-foreground">{result.desc}</p>
                    
                    {/* Risk Factors */}
                    {(() => {
                      const riskData = survivalRisks.find(r => r.level === result.level);
                      if (riskData) {
                        return (
                          <div className="w-full mt-6 space-y-4">
                            <div className="border-t border-border/50 pt-4">
                              <h4 className="text-lg font-semibold mb-3 text-foreground">Contributing Risk Factors</h4>
                              
                              <div className="space-y-3 text-sm">
                                {riskData.criteria.pollution_min && (
                                  <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Pollution Level:</span>
                                    <span className="font-medium">≥ {riskData.criteria.pollution_min}%</span>
                                  </div>
                                )}
                                
                                {riskData.criteria.pollution_max && (
                                  <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Pollution Level:</span>
                                    <span className="font-medium">≤ {riskData.criteria.pollution_max}%</span>
                                  </div>
                                )}
                                
                                <div className="flex justify-between items-center">
                                  <span className="text-muted-foreground">Plastic Waste:</span>
                                  <span className="font-medium">{riskData.criteria.plastic ? 'Present' : 'Absent'}</span>
                                </div>
                                
                                <div className="flex justify-between items-center">
                                  <span className="text-muted-foreground">Coral Condition:</span>
                                  <span className="font-medium capitalize">{riskData.criteria.coral_condition}</span>
                                </div>
                                
                                <div className="flex justify-between items-center">
                                  <span className="text-muted-foreground">Fishing Activity:</span>
                                  <span className="font-medium capitalize">{riskData.criteria.fishing_level}</span>
                                </div>
                                
                                {riskData.criteria.oxygen_max && (
                                  <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Oxygen Level:</span>
                                    <span className="font-medium">≤ {riskData.criteria.oxygen_max} mg/L</span>
                                  </div>
                                )}
                                
                                {riskData.criteria.oxygen_min && (
                                  <div className="flex justify-between items-center">
                                    <span className="text-muted-foreground">Oxygen Level:</span>
                                    <span className="font-medium">≥ {riskData.criteria.oxygen_min} mg/L</span>
                                  </div>
                                )}
                              </div>
                              
                              <div className="mt-4 p-3 bg-background/30 rounded-lg">
                                <p className="text-xs text-muted-foreground">
                                  This assessment is based on environmental parameters that typically indicate {result.level.toLowerCase()} 
                                  conditions for marine species survival. Consider implementing conservation measures to improve these factors.
                                </p>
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
                    <ShieldCheck className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>Fill out the form and run the prediction to see results here.</p>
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

export default SurvivalPredictionPage;