"""
Urgency detector for petitions
Identifies urgent keywords and assigns urgency levels
"""
import re


class UrgencyDetector:
    """Detect urgency level of petitions"""
    
    HIGH_URGENCY_KEYWORDS = {
        'death', 'dead', 'dying', 'fatal', 'killed', 'murder',
        'accident', 'crash', 'collision', 'injured',
        'fire', 'burning', 'burn', 'explosion', 'explosive',
        'flood', 'drowning', 'drown', 'submerged',
        'dangerous', 'danger', 'hazard', 'hazardous',
        'emergency', 'emergency', 'critical', 'critically',
        'immediate', 'immediately', 'urgent', 'urgently',
        'severe', 'severely', 'extreme', 'extremely',
        'bleeding', 'hemorrhage', 'fracture', 'broken',
        'poison', 'poisoned', 'toxic', 'toxin',
        'attack', 'assault', 'violence', 'violent',
        'life', 'threatening', 'threaten', 'threat'
    }
    
    MEDIUM_URGENCY_KEYWORDS = {
        'problem', 'issue', 'concern', 'worry',
        'difficult', 'difficulty', 'challenging', 'challenge',
        'serious', 'seriously', 'important', 'important',
        'urgent', 'soon', 'quickly', 'quick',
        'broken', 'damage', 'damage', 'damaged',
        'complaint', 'complain', 'upset', 'frustrated',
        'need', 'needed', 'required', 'requiring',
        'multiple', 'many', 'numerous', 'several'
    }
    
    def __init__(self):
        pass
    
    def detect_urgency(self, text):
        """
        Detect urgency level of petition
        Returns: urgency_level (high, medium, low)
        """
        if not text or not isinstance(text, str):
            return 'low'
        
        text_lower = text.lower()
        
        # Count high urgency keyword matches
        high_matches = sum(1 for keyword in self.HIGH_URGENCY_KEYWORDS 
                          if keyword in text_lower)
        
        # Count medium urgency keyword matches
        medium_matches = sum(1 for keyword in self.MEDIUM_URGENCY_KEYWORDS 
                            if keyword in text_lower)
        
        # Determine urgency level
        if high_matches >= 2:
            return 'high'
        elif high_matches >= 1:
            return 'high'
        elif medium_matches >= 3:
            return 'medium'
        elif medium_matches >= 1:
            return 'medium'
        else:
            return 'low'
    
    def get_urgency_score(self, text):
        """Get urgency as float score (0.0 to 1.0)"""
        urgency_level = self.detect_urgency(text)
        
        urgency_scores = {
            'low': 0.33,
            'medium': 0.66,
            'high': 1.0
        }
        
        return urgency_scores.get(urgency_level, 0.0)


# Global detector instance
detector = UrgencyDetector()


def detect_urgency(text):
    """Wrapper function for urgency detection"""
    return detector.detect_urgency(text)


def get_urgency_score(text):
    """Get urgency score"""
    return detector.get_urgency_score(text)
