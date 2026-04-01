"""
Petition classifier using TF-IDF and Logistic Regression
Classifies petitions into 6 categories and assigns to appropriate departments
"""
import os
import joblib
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from .preprocessor import preprocess_text


class PetitionClassifier:
    """Classify petitions into categories"""
    
    CATEGORIES = ['water', 'roads', 'electricity', 'sanitation', 'safety', 'others']
    
    CATEGORY_DEPARTMENT_MAP = {
        'water': 1,
        'roads': 2,
        'electricity': 3,
        'sanitation': 4,
        'safety': 5,
        'others': 6
    }
    
    def __init__(self):
        self.model_path = os.path.join(os.path.dirname(__file__), 'models', 'classifier.pkl')
        self.model = None
        self.tfidf = None
        self.classifier = None
        self.load_model()
    
    def load_model(self):
        """Load pre-trained model"""
        if os.path.exists(self.model_path):
            try:
                self.model = joblib.load(self.model_path)
                print("✓ Classifier model loaded successfully")
            except Exception as e:
                print(f"Warning: Could not load classifier model: {e}")
                self.model = None
        else:
            print(f"Warning: Model file not found at {self.model_path}")
            self.model = None
    
    def classify(self, text):
        """
        Classify petition text
        Returns: (category, department_id, confidence_score)
        """
        if not text or not isinstance(text, str):
            return ('others', self.CATEGORY_DEPARTMENT_MAP['others'], 0.0)
        
        if not self.model:
            # Return default if model not loaded
            return ('others', self.CATEGORY_DEPARTMENT_MAP['others'], 0.0)
        
        try:
            # Preprocess text
            processed_text = preprocess_text(text)
            
            if not processed_text:
                return ('others', self.CATEGORY_DEPARTMENT_MAP['others'], 0.0)
            
            # Predict
            prediction = self.model.predict([processed_text])[0]
            probabilities = self.model.predict_proba([processed_text])[0]
            confidence = float(np.max(probabilities))
            
            # Ensure prediction is valid
            if prediction not in self.CATEGORIES:
                prediction = 'others'
            
            department_id = self.CATEGORY_DEPARTMENT_MAP[prediction]
            
            return (prediction, department_id, confidence)
        
        except Exception as e:
            print(f"Classification error: {str(e)}")
            return ('others', self.CATEGORY_DEPARTMENT_MAP['others'], 0.0)


# Global classifier instance
classifier = PetitionClassifier()


def classify_petition(text):
    """Wrapper function for petition classification"""
    return classifier.classify(text)
