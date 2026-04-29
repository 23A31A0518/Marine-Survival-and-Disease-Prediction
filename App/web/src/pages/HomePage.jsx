import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { Activity, Droplets, Fish, ShieldCheck, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import marineDiseases from '@/data/marine_diseases.json';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Helmet>
        <title>{`Marine Intelligence Home`}</title>
        <meta name="description" content="Marine Animal Survival and Disease Prediction System" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1683796523933-406d3ecc5dd9" 
            alt="Deep Ocean Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          className="absolute top-1/4 left-1/4 text-primary/30 z-0 animate-float"
          style={{ animationDelay: '0s' }}
        >
          <Fish size={64} />
        </motion.div>
        <motion.div 
          className="absolute bottom-1/3 right-1/4 text-accent/30 z-0 animate-float"
          style={{ animationDelay: '2s' }}
        >
          <Droplets size={48} />
        </motion.div>

        <div className="container relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
              Marine Ecosystem <br/>
              <span className="text-primary">Intelligence System</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Advanced prediction models for marine animal survival rates and disease outbreaks. Protect our oceans with data-driven insights.
            </p>
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full animate-glow"
              onClick={() => document.getElementById('prediction-section').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Models <ChevronRight className="ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mode Selection Section */}
      <section id="prediction-section" className="py-24 container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Select Prediction Model</h2>
          <p className="text-muted-foreground">Choose the type of analysis you want to perform</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card 
              className="cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-primary/50 shadow-lg hover:shadow-2xl bg-card/50 backdrop-blur-sm h-full flex flex-col justify-center py-8"
              onClick={() => navigate('/survival-prediction')}
            >
              <CardHeader className="text-center pb-4">
                <ShieldCheck className="w-16 h-16 mx-auto mb-6 text-primary" />
                <CardTitle className="text-3xl mb-2">Survival Prediction</CardTitle>
                <CardDescription className="text-base">Analyze environmental factors to predict species survival rates and habitat viability.</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="outline" className="mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Launch Model
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Card 
              className="cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-secondary/50 shadow-lg hover:shadow-2xl bg-card/50 backdrop-blur-sm h-full flex flex-col justify-center py-8"
              onClick={() => navigate('/disease-prediction')}
            >
              <CardHeader className="text-center pb-4">
                <Activity className="w-16 h-16 mx-auto mb-6 text-secondary" />
                <CardTitle className="text-3xl mb-2">Disease Prediction</CardTitle>
                <CardDescription className="text-base">Identify potential health risks, symptoms, and disease outbreaks in marine populations.</CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button variant="outline" className="mt-4 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
                  Launch Model
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Environmental Risk Factors Section */}
      <section className="py-24">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Environmental Risk Factors</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Key environmental parameters that affect marine species survival and disease susceptibility
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Droplets className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Water Temperature</h3>
              <p className="text-muted-foreground text-sm">
                Temperature fluctuations can stress marine organisms and increase disease susceptibility.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Oxygen Levels</h3>
              <p className="text-muted-foreground text-sm">
                Low dissolved oxygen can weaken immune systems and promote disease development.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Pollution</h3>
              <p className="text-muted-foreground text-sm">
                Chemical pollutants and plastic waste compromise marine health and ecosystem balance.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Fish className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Human Activity</h3>
              <p className="text-muted-foreground text-sm">
                Overfishing and habitat destruction directly impact marine species survival rates.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marine Diseases Information Section */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Common Marine Diseases</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Learn about prevalent diseases affecting marine species and their characteristic symptoms
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {marineDiseases.filter(disease => disease.id !== 'healthy').slice(0, 6).map((disease, index) => (
              <motion.div
                key={disease.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card className="h-full bg-card border-border shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <AlertTriangle className={`w-6 h-6 ${disease.color}`} />
                      <CardTitle className="text-lg">{disease.name}</CardTitle>
                    </div>
                    <CardDescription className="text-sm">{disease.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {disease.symptoms.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">Symptoms:</h4>
                        <div className="flex flex-wrap gap-1">
                          {disease.symptoms.map((symptom, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {symptom === 'spots' ? 'White/Black Spots' : 
                               symptom === 'lesions' ? 'Skin Lesions' : 
                               symptom === 'bleaching' ? 'Color Loss' : symptom}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">Habitats:</h4>
                      <div className="flex flex-wrap gap-1">
                        {disease.habitat.map((habitat, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {habitat === 'coral' ? 'Coral Reefs' : 'Open Sea'}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Affected Species:</h4>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {disease.affected_species.join(', ')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate('/disease-prediction')}
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
            >
              Use Disease Prediction Tool <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-primary/5">
        <div className="container px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <CheckCircle2 className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Protect Our Oceans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
              Use data-driven insights to identify threats and implement effective conservation strategies for marine ecosystems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate('/survival-prediction')}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Assess Survival Risk
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate('/disease-prediction')}
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground"
              >
                Check Disease Risk
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;