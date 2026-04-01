"""
Tests for AI models
"""
import pytest
from ai.preprocessor import preprocess_text, TextPreprocessor
from ai.classifier import classify_petition
from ai.urgency_detector import detect_urgency, get_urgency_score
from ai.duplicate_checker import DuplicateChecker


def test_text_preprocessing():
    """Test text preprocessing"""
    text = "The WATER SUPPLY is broken and needs immediate REPAIR!!!"
    processed = preprocess_text(text)
    
    # Should be lowercase and punctuation removed
    assert 'water' in processed
    assert 'supply' in processed
    assert '!!!' not in processed


def test_text_preprocessing_stopwords():
    """Test stopword removal in preprocessing"""
    text = "the quick brown fox jumps over the lazy dog"
    processed = preprocess_text(text)
    
    # Common stopwords should be removed
    assert 'the' not in processed
    assert 'over' not in processed


def test_urgency_detector_high():
    """Test high urgency detection"""
    text = "There was a fatal accident on the road"
    urgency = detect_urgency(text)
    
    assert urgency == 'high'


def test_urgency_detector_medium():
    """Test medium urgency detection"""
    text = "The road has some problems that need to be fixed"
    urgency = detect_urgency(text)
    
    assert urgency in ['medium', 'low']  # Depends on keyword count


def test_urgency_detector_low():
    """Test low urgency detection"""
    text = "General complaint about the area"
    urgency = detect_urgency(text)
    
    assert urgency == 'low'


def test_urgency_score():
    """Test urgency scoring"""
    low_score = get_urgency_score("normal complaint")
    high_score = get_urgency_score("emergency critical situation")
    
    assert high_score > low_score


def test_duplicate_checker_initialization():
    """Test duplicate checker initialization"""
    checker = DuplicateChecker()
    assert checker is not None


def test_duplicate_checker_empty_list():
    """Test duplicate checker with empty petitions"""
    checker = DuplicateChecker()
    is_dup, similarity, dup_id = checker.check_duplicate("test", [])
    
    assert is_dup == False
    assert similarity == 0.0


if __name__ == '__main__':
    pytest.main([__file__])
