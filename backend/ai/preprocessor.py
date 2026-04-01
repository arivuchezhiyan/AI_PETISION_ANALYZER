"""
Text preprocessing utilities for petition analysis
"""
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
import string
import re

# Download required NLTK data if not already available
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords')


class TextPreprocessor:
    """Text preprocessing for petition analysis"""
    
    def __init__(self):
        self.stemmer = PorterStemmer()
        self.stop_words = set(stopwords.words('english'))
    
    def preprocess_text(self, text):
        """
        Preprocess text for ML models
        Steps:
        1. Lowercase
        2. Remove URLs, emails, special characters
        3. Remove punctuation
        4. Tokenize
        5. Remove stopwords
        6. Stemming
        """
        if not text or not isinstance(text, str):
            return ""
        
        # Convert to lowercase
        text = text.lower()
        
        # Remove URLs
        text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
        
        # Remove email addresses
        text = re.sub(r'\S+@\S+', '', text)
        
        # Remove special characters and digits, keep only letters and spaces
        text = re.sub(r'[^a-zA-Z\s]', '', text)
        
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text).strip()
        
        # Tokenize
        tokens = nltk.word_tokenize(text)
        
        # Remove stopwords and apply stemming
        tokens = [
            self.stemmer.stem(token)
            for token in tokens
            if token not in self.stop_words and len(token) > 2
        ]
        
        # Join back to string
        processed_text = ' '.join(tokens)
        
        return processed_text
    
    def preprocess_batch(self, texts):
        """Preprocess multiple texts"""
        return [self.preprocess_text(text) for text in texts]


# Global preprocessor instance
preprocessor = TextPreprocessor()


def preprocess_text(text):
    """Wrapper function for text preprocessing"""
    return preprocessor.preprocess_text(text)
