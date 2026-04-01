"""
AI Model training script
Trains TF-IDF + Logistic Regression classifier and TF-IDF vectorizer
Run this script to generate or regenerate pre-trained models
"""
import os
import joblib
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import LabelEncoder
from ai.preprocessor import preprocess_text


# Training data - synthetic samples for each category
TRAINING_DATA = {
    'water': [
        'water supply problem in area affecting residents daily water shortage',
        'broken water pipeline causing water logging in streets',
        'no clean drinking water available in my locality',
        'water contamination making people sick disease outbreak',
        'water pump not working residents suffering without water',
        'water scarcity severe drought conditions affecting villages',
        'water meter charging excess bills without proper supply',
        'water leakage wasting municipal water resources daily',
        'water quality issue stinking foul smelling water pipes',
        'water distribution unfair some areas getting water others not',
        'tanker water supply inadequate irregular schedules',
        'water testing required water safety inspection needed',
        'water infrastructure collapse requiring urgent repairs',
        'water company negligence poor service quality complaints',
        'water crisis affecting healthcare and sanitation',
        'groundwater depletion underground wells drying',
        'water harvesting systems needed conservation',
        'water pressure low insufficient supply distance',
        'water overflow flooding streets sewage mixing',
        'water access rural areas remote villages',
        'water desalination plant pollution discharge',
        'water rights issue farming agriculture irrigation',
        'water treatment plant malfunctioning chemical imbalance',
        'water vendor monopoly unfair pricing',
        'water billing issue consumption meter reading wrong',
        'water maintenance schedule regular cleaning required',
        'water emergency disaster recovery plan needed',
        'water pollution industrial waste contamination',
        'water storage tank overflow insufficient capacity',
        'waterlogging stagnant water breeding mosquitoes',
        'water authority unresponsive complaint resolution',
        'water conservation campaign awareness program',
        'water festival pollution impact',
        'water sports facility water quality issue',
        'water body restoration cleanup initiative',
        'water disaster preparedness flooding risk',
        'water utilities corporation inefficiency',
        'water resource management oversight',
        'water access inequality distribution unfair',
        'water supply regularization scheduling notification',
        'water emergency duty roster maintenance staff',
        'water safety standard compliance violation',
        'water service complaint redressal mechanism',
        'water board meeting participation grievance hearing',
        'water law regulation enforcement compliance',
        'water subsidy benefit eligibility criteria',
        'water user group formation cooperation scheme',
        'water source protection groundwater recharge',
        'water quality monitoring testing laboratory',
        'water purification method treatment technology',
    ],
    'roads': [
        'pothole road damage causing accidents and vehicle damage',
        'broken road surface uneven asphalt pavement deterioration',
        'streetlight not working darkness poor visibility night safety',
        'traffic congestion poor road management vehicle jam',
        'road maintenance needed resurfacing required urgent repair',
        'accident prone road dangerous curves bad design',
        'public transport bus service unreliable irregular frequency',
        'traffic signal malfunction intersection accident risk',
        'road construction delay project stuck progress stopped',
        'sidewalk damage pedestrian safety issue hazard',
        'drain blockage water accumulation flooding',
        'road markings faded unclear directions confusion',
        'speeding vehicle rash driving accident risk',
        'truck ban violation heavy vehicle road damage',
        'road digging excavation cable laying pipeline',
        'traffic diversion route confusion inconvenience',
        'road accident fatality serious injury emergency',
        'vehicle parking illegal on road nuisance',
        'road safety audit inspection required dangerous',
        'public transport bus stop missing facility',
        'truck tracking system monitoring toll collection',
        'road expansion project land acquisition compensation',
        'cyclist motorcycle helmet safety rule enforcement',
        'road furniture sign post maintenance repair',
        'road vegetation tree cutting encroachment clearing',
        'road toll collection fee unfair pricing',
        'road accident statistics analysis data collection',
        'road network planning development strategy',
        'road quality standard specification compliance',
        'road construction safety worker protection',
        'road contractor performance evaluation monitoring',
        'road maintenance schedule preventive care routine',
        'road disaster recovery emergency response',
        'road closure notification communication alert',
        'road fund allocation budget spending transparency',
        'road project delay reason explanation accountability',
        'road asphalt quality bitumen thickness testing',
        'road drainage system design implementation',
        'road alignment geometry specification verification',
        'road safety barrier guardrail installation',
        'road furniture cost expense maintenance budget',
        'road construction worker injury accident',
        'road project environmental impact assessment',
        'road accessibility disabled person facility',
        'road weather condition monsoon flooding risk',
        'road material procurement quality testing',
        'road equipment machinery operation safety',
        'road inspection report finding recommendation',
        'road tender bid evaluation contract award',
        'road law regulation traffic rule enforcement',
        'road user complaint grievance redressal system',
    ],
    'electricity': [
        'power outage electricity cut off no power supply',
        'electricity bill high overcharging meter reading wrong',
        'power shortage voltage fluctuation unstable supply',
        'electrical fault wiring short circuit fire risk',
        'street light not working darkness poor visibility',
        'transformer breakdown power cut area affected',
        'meter malfunction faulty reading inaccurate reading',
        'electricity line damaged broken hanging wire',
        'power line leakage electric shock hazard danger',
        'electricity maintenance required repair urgent needed',
        'substation congestion overloading capacity issue',
        'electricity tariff increased price hike expensive',
        'connection application pending approval delayed',
        'meter installation required new connection process',
        'theft electricity steal meter tampering illegal',
        'power stability voltage regulation quality',
        'earthing installation safety protection',
        'electricity subsidy benefit eligibility criteria',
        'power distribution line maintenance schedule',
        'circuit breaker trip protection activation',
        'electricity infrastructure development expansion',
        'power generation capacity shortage deficit',
        'renewable energy solar wind farm development',
        'energy conservation efficiency program campaign',
        'electricity access rural area connectivity',
        'power quality harmonic distortion reduction',
        'demand side management load reduction',
        'electricity cooperative formation user participation',
        'power audit energy consumption analysis',
        'electricity emergency response disaster management',
        'line loss reduction technical commercial',
        'electricity safety code compliance standard',
        'power plant efficiency performance monitoring',
        'electricity transmission network upgrade',
        'distribution network redesign reconfiguration',
        'smart meter installation digitalization rollout',
        'electricity rate card transparency communication',
        'meter security anti-theft protection measure',
        'power supply regularization schedule notification',
        'electricity violation penalty fine enforcement',
        'high tension low tension network segregation',
        'underground cabling urban area installation',
        'overhead line clearance vegetation cutting',
        'electricity law regulation amendment proposal',
        'power sector reform restructuring privatization',
        'renewable purchase obligation compliance',
        'electricity trading market liberalization',
        'power plant decommissioning asset disposal',
        'electricity compensation loss claim settlement',
        'power outage compensation rebate mechanism',
        'blackout brown out rationing schedule',
    ],
    'sanitation': [
        'garbage not collected trash accumulation waste management issue',
        'dirty street filthy surroundings cleanup needed',
        'drain blockage stink foul smell sewage overflow',
        'toilet facility lacking poor sanitation hygiene',
        'wet waste dry waste segregation not done',
        'sweeper staff shortage inadequate cleaning',
        'sanitizer chemical supply unavailable disinfection',
        'dump yard far location waste transportation',
        'contamination pollution health hazard disease',
        'mosquito breeding stagnant water dengue risk',
        'waste segregation bin placement location',
        'recycling program awareness campaign',
        'compost pit construction biogas generation',
        'waste incineration facility plant operation',
        'landfill management closure restoration',
        'hazardous waste proper disposal protocol',
        'biomedical waste hospital disposal',
        'construction debris demolition waste handling',
        'industrial waste treatment facility',
        'e-waste electronic waste recycling center',
        'plastic ban enforcement strict implementation',
        'single use plastic awareness prohibition',
        'sanitation worker safety equipment provision',
        'manual scavenging prohibition enforcement',
        'sewage treatment plant capacity expansion',
        'septic tank maintenance emptying schedule',
        'latrine pit construction toilet cleaning',
        'open defecation elimination campaign',
        'hand washing hygiene promotion education',
        'food safety sanitation inspection restaurant',
        'market garden vegetable hygiene standard',
        'butcher shop animal waste disposal',
        'fishing harbor sanitation waste management',
        'public toilet maintenance repair operation',
        'urinal facility installation maintenance',
        'sanitation tax levy property identification',
        'waste collection truck vehicle maintenance',
        'sweeping tool equipment provide supply',
        'pest control insecticide spraying schedule',
        'rodent control rat poison trap installation',
        'stray animal cattle dog management',
        'animal waste droppings cleanup removal',
        'fecal sludge treatment faecal facility',
        'waste water reuse reclamation treatment',
        'grey water recycling plant irrigation',
        'rainwater harvesting collection storage',
        'watershed management conservation training',
        'drainage system cleaning river restoration',
        'flood control embankment maintenance',
        'pollution control monitoring assessment',
        'sanitation law regulation enforcement',
        'public health immunization disease prevention',
        'health worker training capacity building',
    ],
    'safety': [
        'crime assault robbery violence in area unsafe',
        'police station ineffective poor response time',
        'street crime theft pickpocket gang activity',
        'domestic violence women harassment abuse',
        'harassment sexual comment lewd behavior',
        'stalking threatening behavior intimidation',
        'fraud scam cheating financial loss',
        'vehicle theft car break-in security issue',
        'house burglary break-in robbery loss',
        'cybercrime online fraud phishing identity',
        'child safety abduction abuse exploitation',
        'emergency response ambulance fire service',
        'accident prevention safety awareness campaign',
        'disaster preparedness disaster management plan',
        'emergency contact number accessibility information',
        'women safety self-defense training program',
        'police patrol visibility presence inadequate',
        'CCTV camera surveillance monitoring installation',
        'street light darkness visibility poor safety',
        'traffic rule enforcement speed breaker',
        'drunk driving DUI detection enforcement',
        'helmet compulsion motorcycle safety rule',
        'seat belt enforcement vehicle safety',
        'fire safety building fire exit regulation',
        'electrical safety fire hazard prevention',
        'chemical safety hazardous material handling',
        'construction site safety worker protection',
        'machinery safety equipment guarding training',
        'occupational health safety workplace',
        'mine safety collapses accident prevention',
        'transport safety bus train accident',
        'maritime safety ship boat safety',
        'aviation safety air travel passenger protection',
        'crowd management event safety regulation',
        'school safety discipline violence prevention',
        'hospital safety infection control hygiene',
        'food safety poisoning outbreak prevention',
        'product safety consumer protection quality',
        'nuclear safety radiation protection facility',
        'dam safety spillway assessment inspection',
        'bridge safety structural integrity testing',
        'building safety earthquake resistance code',
        'flood safety warning system preparation',
        'landslide safety slope stabilization',
        'cyclone safety disaster preparedness training',
        'heat wave safety health protection measure',
        'cold wave safety hypothermia prevention',
        'pollution safety health impact monitoring',
        'animal safety pet dog cat protection',
        'wildlife safety human conflict resolution',
        'forest fire safety prevention detection',
        'public order maintenance peace riot control',
        'law enforcement regulation compliance',
        'justice delivery complaint mechanism fairness',
    ],
    'others': [
        'general complaint grievance administrative issue',
        'document application processing verification',
        'license permit registration certificate issuance',
        'property record title deed verification',
        'property tax assessment rate calculation',
        'land use zoning classification planning',
        'building permit construction approval delay',
        'structural defect cracks repair safety',
        'noise pollution loud sound disturbance',
        'air pollution vehicle emission quality',
        'environmental protection conservation area',
        'forest protection wildlife sanctuary management',
        'wetland protection breeding ground habitat',
        'education school college enrollment admission',
        'scholarship grant financial aid provision',
        'skill development training employment',
        'healthcare doctor hospital facility access',
        'medicine supply drug availability pharmacy',
        'vaccination immunization program',
        'disability assistance care support service',
        'elderly care home visit medical support',
        'child care daycare facility operation',
        'women empowerment SHG group formation',
        'youth employment self-employment scheme',
        'agricultural support crop insurance',
        'animal husbandry livestock veterinary care',
        'small business loan credit facility',
        'market facility vendor stall rental',
        'housing scheme public housing project',
        'slum rehabilitation resettlement scheme',
        'street vendor vending zone regulation',
        'beggary rehabilitation employment scheme',
        'migrant worker welfare support service',
        'refugee asylum seeker protection',
        'community center recreation facility',
        'sports facility gymnasium playground',
        'library reading room information access',
        'cultural program heritage preservation',
        'religious place maintenance worship facility',
        'ceremonial ground event venue space',
        'parking facility vehicle space availability',
        'public transport accessibility service',
        'pet animal registration microchipping',
        'consumer protection unfair trade practice',
        'competition regulation monopoly check',
        'tax compliance audit revenue collection',
        'insurance claim settlement dispute resolution',
        'employment regulation labor law',
        'wage payment minimum wage compliance',
        'worker compensation accident benefit',
        'grievance redressal system complaint resolution',
        'administration accountability transparency',
        'public participation consultation engagement',
        'information access RTI FOIA disclosure',
        'corruption prevention anti-corruption measure',
    ]
}


def train_classifier():
    """Train and save petition classifier model"""
    print("Starting classifier training...")
    
    # Prepare training data
    texts = []
    labels = []
    
    for category, samples in TRAINING_DATA.items():
        # Preprocess samples
        for sample in samples:
            processed = preprocess_text(sample)
            if processed:  # Only add non-empty
                texts.append(processed)
                labels.append(category)
    
    print(f"Training data prepared: {len(texts)} samples, {len(set(labels))} categories")
    
    # Create and train pipeline
    pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(max_features=5000, ngram_range=(1, 2), min_df=1, max_df=0.9)),
        ('classifier', LogisticRegression(max_iter=200, random_state=42))
    ])
    
    pipeline.fit(texts, labels)
    
    # Save model
    model_dir = os.path.join(os.path.dirname(__file__), 'ai', 'models')
    os.makedirs(model_dir, exist_ok=True)
    
    model_path = os.path.join(model_dir, 'classifier.pkl')
    joblib.dump(pipeline, model_path)
    
    print(f"✓ Classifier model saved to {model_path}")
    print(f"✓ Model can classify into {len(set(labels))} categories")
    
    return pipeline


def train_tfidf_vectorizer():
    """Train and save TF-IDF vectorizer for duplicate detection"""
    print("\nStarting TF-IDF vectorizer training...")
    
    # Prepare training data
    texts = []
    
    for category, samples in TRAINING_DATA.items():
        for sample in samples:
            processed = preprocess_text(sample)
            if processed:
                texts.append(processed)
    
    print(f"Vectorizer training data: {len(texts)} documents")
    
    # Create and fit vectorizer
    vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2), min_df=1, max_df=0.9)
    vectorizer.fit(texts)
    
    # Save vectorizer
    model_dir = os.path.join(os.path.dirname(__file__), 'ai', 'models')
    os.makedirs(model_dir, exist_ok=True)
    
    vectorizer_path = os.path.join(model_dir, 'tfidf_vectorizer.pkl')
    joblib.dump(vectorizer, vectorizer_path)
    
    print(f"✓ TF-IDF vectorizer saved to {vectorizer_path}")
    print(f"✓ Vocabulary size: {len(vectorizer.get_feature_names_out())}")
    
    return vectorizer


def main():
    """Train all models"""
    print("=" * 60)
    print("AI MODEL TRAINING")
    print("=" * 60)
    
    try:
        classifier_model = train_classifier()
        vectorizer_model = train_tfidf_vectorizer()
        
        print("\n" + "=" * 60)
        print("✓ ALL MODELS TRAINED SUCCESSFULLY")
        print("=" * 60)
        
        # Test classifier
        print("\n📊 TESTING CLASSIFIER:")
        test_texts = [
            "Water supply problem affecting the area",
            "Road has potholes and is very dangerous",
            "Electricity bill is too high",
            "Garbage is not being collected",
            "Crime in the area is increasing",
        ]
        
        for text in test_texts:
            processed = preprocess_text(text)
            prediction = classifier_model.predict([processed])[0]
            confidence = classifier_model.predict_proba([processed])[0].max()
            print(f"  '{text[:40]}...' → {prediction} ({confidence:.2%})")
        
    except Exception as e:
        print(f"✗ Error during training: {str(e)}")
        import traceback
        traceback.print_exc()


if __name__ == '__main__':
    main()
