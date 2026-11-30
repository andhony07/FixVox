"""Keyword search and ranking for FixVox.

The goal is intentionally simple and explainable for a hackathon demo:
- ignore common stopwords,
- normalize word endings (plural / -ing / -y),
- score title matches highest, then keywords, then category,
- add a small bonus for phrase matches and full title coverage.
"""

from __future__ import annotations

import re

from .models import Repair, list_repairs

STOPWORDS = {
    "a", "about", "after", "again", "against", "all", "also", "am", "an", "and",
    "any", "are", "aren", "as", "at", "be", "because", "been", "before", "being",
    "between", "both", "but", "by", "can", "could", "couldn", "did", "do", "does",
    "doesn", "doing", "don", "down", "during", "each", "few", "fix", "fixing",
    "for", "from", "get", "got", "had", "hadn", "has", "hasn", "have", "haven",
    "he", "her", "here", "hers", "him", "his", "how", "i", "if", "in", "into",
    "is", "isn", "it", "its", "just", "let", "me", "might", "more", "most", "must",
    "my", "need", "no", "not", "now", "of", "off", "on", "only", "or", "other",
    "our", "out", "over", "own", "please", "problem", "repair", "repairs", "s",
    "same", "she", "should", "shouldn", "so", "some", "such", "t", "than", "that",
    "the", "their", "them", "then", "there", "these", "they", "this", "those",
    "through", "to", "too", "under", "until", "up", "us", "very", "want", "was",
    "wasn", "we", "were", "weren", "what", "when", "where", "which", "while",
    "who", "why", "will", "with", "within", "without", "won", "would", "wouldn",
    "yes", "you", "your",
}

TOKEN_RE = re.compile(r"[a-z0-9]+")


def _stem(token: str) -> str:
    """Tiny stemmer so 'wobbles', 'wobbling' and 'wobbly' meet in the middle."""
    if len(token) <= 3:
        return token

    if token.endswith("ies") and len(token) > 4:
        token = token[:-3] + "y"
    elif token.endswith("es") and len(token) > 4:
        base = token[:-2]
        if base.endswith(("s", "x", "z", "ch", "sh")):
            token = base
        else:
            token = token[:-1]
    elif token.endswith("s") and not token.endswith("ss"):
        token = token[:-1]

    if token.endswith("ing") and len(token) > 5:
        token = token[:-3]
        if len(token) > 3 and token[-1] == token[-2]:
            token = token[:-1]

    if token.endswith("y") and len(token) > 4 and token[-2] not in "aeiou":
        token = token[:-1]

    return token


def _tokens(text: str) -> list[str]:
    """Tokenize, lowercase, drop stopwords, stem, and remove duplicates."""
    seen: set[str] = set()
    tokens: list[str] = []
    for raw in TOKEN_RE.findall(text.lower()):
        if raw in STOPWORDS:
            continue
        stemmed = _stem(raw)
        if stemmed in STOPWORDS or stemmed in seen:
            continue
        seen.add(stemmed)
        tokens.append(stemmed)
    return tokens


def _score_repair(repair: Repair, query_tokens: list[str]) -> int:
    title_tokens = set(_tokens(repair.title))
    keyword_tokens = set(_tokens(repair.problem_keywords.replace(",", " ")))
    category_tokens = set(_tokens(repair.category))

    title_hits = set(query_tokens) & title_tokens
    keyword_hits = set(query_tokens) & keyword_tokens
    category_hits = set(query_tokens) & category_tokens

    score = len(title_hits) * 5 + len(keyword_hits) * 3 + len(category_hits) * 2

    title_phrase = " ".join(_tokens(repair.title))
    query_phrase = " ".join(query_tokens)
    if query_phrase and query_phrase in title_phrase:
        score += 4
    if query_tokens and set(query_tokens).issubset(title_tokens):
        score += 2

    return score


def search_repairs(query: str) -> list[tuple[Repair, int]]:
    """Return matching repairs ordered by descending score."""
    query_tokens = _tokens(query)
    if not query_tokens:
        return []

    ranked: list[tuple[Repair, int]] = []
    for repair in list_repairs():
        score = _score_repair(repair, query_tokens)
        if score > 0:
            ranked.append((repair, score))

    ranked.sort(key=lambda item: (-item[1], item[0].title.lower()))
    return ranked
