"""
Duplicate petition checker using TF-IDF cosine similarity
"""
import os
import joblib
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from datetime import datetime, timedelta
from .preprocessor import preprocess_text


class DuplicateChecker:
    """Check for duplicate petitions"""
    
    SIMILARITY_THRESHOLD = 0.85
    DAYS_TO_CHECK = 30
    
    def __init__(self):
        self.model_path = os.path.join(os.path.dirname(__file__), 'models', 'tfidf_vectorizer.pkl')
        self.vectorizer = None
        self.load_vectorizer()
    
    def load_vectorizer(self):
        """Load TF-IDF vectorizer"""
        if os.path.exists(self.model_path):
            try:
                self.vectorizer = joblib.load(self.model_path)
                print("✓ TF-IDF vectorizer loaded successfully")
            except Exception as e:
                print(f"Warning: Could not load vectorizer: {e}")
                self.vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2))
        else:
            # Create if not exists
            self.vectorizer = TfidfVectorizer(max_features=5000, ngram_range=(1, 2))
    
    def check_duplicate(self, text, existing_petitions):
        """
        Check if text is duplicate of existing petitions
        Args:
            text: New petition text
            existing_petitions: List of tuples (petition_id, petition_text)
        Returns: (is_duplicate, similarity_score, most_similar_petition_id)
        """
        if not text or not existing_petitions:
            return (False, 0.0, None)
        
        try:
            # Preprocess new text
            processed_text = preprocess_text(text)
            
            if not processed_text:
                return (False, 0.0, None)
            
            # If vectorizer not available, use simple comparison
            if not self.vectorizer:
                return (False, 0.0, None)
            
            # Vectorize texts
            texts = [processed_text] + [pet[1] for pet in existing_petitions]
            try:
                vectors = self.vectorizer.fit_transform(texts)
            except:
                # Fallback if vectorizer needs fitting
                vectors = self.vectorizer.fit_transform(texts)
            
            # Calculate cosine similarity
            new_vector = vectors[0]
            similarities = []
            
            for i in range(1, len(vectors)):
                # Cosine similarity
                similarity = float(
                    new_vector.multiply(vectors[i]).sum() / 
                    (np.sqrt(new_vector.multiply(new_vector).sum()) * 
                     np.sqrt(vectors[i].multiply(vectors[i]).sum()) + 1e-10)
                )
                similarities.append((existing_petitions[i-1][0], similarity))
            
            if not similarities:
                return (False, 0.0, None)
            
            # Find maximum similarity
            most_similar = max(similarities, key=lambda x: x[1])
            max_similarity = most_similar[1]
            
            # Check if duplicate
            is_duplicate = max_similarity >= self.SIMILARITY_THRESHOLD
            
            return (is_duplicate, max_similarity, most_similar[0] if is_duplicate else None)
        
        except Exception as e:
            print(f"Duplicate check error: {str(e)}")
            return (False, 0.0, None)
    
    def check_user_duplicates(self, text, user_petitions_from_db):
        """
        Check for duplicates in user's recent petitions
        Args:
            text: New petition text
            user_petitions_from_db: List of Petition objects from last 30 days
        Returns: (is_duplicate, max_similarity, similar_petition_dict)
        """
        if not user_petitions_from_db:
            return (False, 0.0, None)
        
        # Extract text from petition objects
        existing = [(p.petition_id, p.description) for p in user_petitions_from_db]
        
        is_dup, similarity, dup_id = self.check_duplicate(text, existing)
        
        similar_petition_dict = None
        if is_dup:
            similar_petition = next((p for p in user_petitions_from_db if p.petition_id == dup_id), None)
            if similar_petition:
                similar_petition_dict = {
                    'petition_id': similar_petition.petition_id,
                    'title': similar_petition.title,
                    'created_at': similar_petition.created_at.isoformat() if similar_petition.created_at else None,
                    'status': similar_petition.status
                }
        
        return (is_dup, similarity, similar_petition_dict)


# Global checker instance
checker = DuplicateChecker()


def check_duplicate(text, existing_petitions):
    """Wrapper function for duplicate checking"""
    return checker.check_duplicate(text, existing_petitions)


def check_user_duplicates(text, user_petitions):
    """Check user's petition duplicates"""
    return checker.check_user_duplicates(text, user_petitions)
