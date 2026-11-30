import re
from typing import List, Dict, Tuple, Optional, Any

CATEGORY_RULES = {
    "Washing Machine": [
        "washing machine", "washer", "washing", "laundry", "drum", "spin cycle",
        "wash cycle", "top load", "front load", "oe error", "e20 error", "drain cycle",
        "salavai iyandhiram", "துணி துவைக்கும் இயந்திரம்", "துவைக்கும்", "துணி மெஷின்",
        "thuni machine", "thuni thovaikkum"
    ],
    "Refrigerator": [
        "refrigerator", "fridge", "freezer", "crisper", "defrost", "compressor",
        "ice maker", "cooling", "cool", "chiller", "kulirsadhanap petti", "பிரிட்ஜ்",
        "குளிர்சாதனப் பெட்டி", "fridge-la"
    ],
    "Air Conditioner": [
        "air conditioner", "ac", "a/c", "split ac", "window ac", "cooling", "indoor unit",
        "outdoor unit", "blower", "condenser", "kaatru padhanakki", "ஏசி",
        "காற்று பதனாக்கி", "evaporator coil"
    ],
    "Microwave Oven": [
        "microwave", "oven", "microwave oven", "magnetron", "turntable", "cavity",
        "waveguide", "mica sheet", "aduppu", "மைக்ரோவேவ்", "அடுப்பு"
    ],
    "Water Purifier": [
        "water purifier", "purifier", "ro", "uv", "water filter", "filter", "tds",
        "membrane", "thanneer suthigarippan", "தண்ணீர் சுத்திகரிப்பான்", "குடிநீர்",
        "pre-filter", "solenoid valve", "asov"
    ],
    "Electric Fan": [
        "electric fan", "fan", "ceiling fan", "table fan", "pedestal fan", "exhaust fan",
        "blades", "capacitor", "regulator", "visiri", "kaathaadi", "விசிறி", "காத்தாடி",
        "downrod"
    ]
}

SYMPTOM_RULES = {
    "Water draining failure": [
        "not draining", "water not draining", "drain", "water trapped", "standing water",
        "oe", "e20", "outflow", "தண்ணீர் வடியவில்லை", "வடியவில்லை", "drain aagala",
        "thanni pogala", "drainage"
    ],
    "Excessive vibration / banging": [
        "vibration", "vibrating", "banging", "thumping", "shaking", "unbalanced",
        "machine walking", "அதிர்வு", "ஆடுகிறது", "shake aaguthu", "kulunguthu"
    ],
    "Unusual noise / grinding / humming": [
        "noise", "loud noise", "grinding", "humming", "buzzing", "squeaking", "clicking",
        "rattling", "சத்தம்", "sound varuthu", "satham"
    ],
    "No cooling / warm temperature": [
        "not cooling", "no cooling", "warm", "not cold", "ice not forming", "room temperature",
        "குளிர்ச்சி இல்லை", "cooling aagala", "ice katti aagala", "jillu nu illa"
    ],
    "No heating / cold food": [
        "not heating", "no heat", "food cold", "cold", "zero heat", "சூடாகவில்லை",
        "heat aagala"
    ],
    "Water leakage / dripping": [
        "water dripping", "dripping", "leaking", "leakage", "water pooling", "puddle",
        "கசிவு", "தண்ணீர் ஒழுகுகிறது", "thanni leak", "leak aaguthu"
    ],
    "Sparking / electrical arcing": [
        "sparking", "sparks", "smoke", "burning smell", "spark", "தீப்பொறி", "புகை",
        "thee pori", "thee vaasanai"
    ],
    "Continuous water flow / wastage": [
        "water flows non-stop", "wastewater non-stop", "continuous flow", "overflowing",
        "rejection water non-stop", "தண்ணீர் நிக்காம போகுது"
    ],
    "Slow rotation / will not spin": [
        "slow speed", "spinning slow", "slow", "not spinning", "won't spin", "push with stick",
        "wobbling", "wobble", "மெதுவாக சுழல்கிறது", "சுழலவில்லை", "suthala", "speed illai"
    ],
    "Continuous compressor / motor run": [
        "running continuously", "won't stop", "motor running non-stop", "continuous run",
        "நிற்காமல் ஓடுகிறது", "stop aagala"
    ],
    "No power / dead unit": [
        "not turning on", "won't turn on", "dead", "no power", "mcb trip", "tripping",
        "ஆன் ஆகவில்லை", "power varala", "current varala"
    ]
}

STOP_WORDS = {
    "a", "an", "the", "and", "or", "but", "is", "are", "was", "were", "it", "its",
    "in", "on", "at", "to", "for", "with", "my", "our", "your", "this", "that",
    "machine", "appliance", "please", "help", "problem", "issue", "ennoda",
    "irukku", "aana", "la", "nu", "inga", "dhaan", "romba", "oru"
}


def analyze_query(query: str) -> Dict[str, Any]:
    query_lower = query.lower()
    
    # 1. Detect Category
    detected_category = None
    for category, keywords in CATEGORY_RULES.items():
        for kw in keywords:
            # Word boundary or direct substring match
            pattern = r'\b' + re.escape(kw) + r'\b' if len(kw) <= 4 else re.escape(kw)
            if re.search(pattern, query_lower):
                detected_category = category
                break
        if detected_category:
            break

    # 2. Detect Symptoms
    detected_symptoms = []
    for symptom_name, triggers in SYMPTOM_RULES.items():
        for trigger in triggers:
            pattern = r'\b' + re.escape(trigger) + r'\b' if len(trigger) <= 4 else re.escape(trigger)
            if re.search(pattern, query_lower):
                if symptom_name not in detected_symptoms:
                    detected_symptoms.append(symptom_name)
                break

    # 3. Extract Keywords
    tokens = re.findall(r'[\w\u0B80-\u0BFF]+', query_lower)
    extracted_keywords = [
        t for t in tokens if len(t) > 2 and t not in STOP_WORDS
    ]

    return {
        "detected_category": detected_category,
        "detected_symptoms": detected_symptoms,
        "extracted_keywords": extracted_keywords
    }


def score_and_rank_repairs(query: str, repairs: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    analysis = analyze_query(query)
    detected_cat = analysis["detected_category"]
    detected_syms = analysis["detected_symptoms"]
    keywords = analysis["extracted_keywords"]
    query_lower = query.lower()

    ranked_results = []

    for repair in repairs:
        score = 0.0
        reasons = []

        rep_cat = repair.get("appliance_category", "")
        rep_name = repair.get("appliance_name", "").lower()
        rep_problem = repair.get("reported_problem", "").lower()
        rep_diagnosis = repair.get("possible_diagnosis", "").lower()
        rep_symptoms = [s.lower() for s in repair.get("symptoms", [])]

        # Category match
        if detected_cat and detected_cat == rep_cat:
            score += 35.0
            reasons.append(f"Matched appliance category: {rep_cat}")

        # Symptom matches
        for sym in detected_syms:
            triggers = SYMPTOM_RULES.get(sym, [])
            matched_trigger = False
            for trig in triggers:
                if trig in rep_problem or any(trig in s for s in rep_symptoms):
                    score += 25.0
                    reasons.append(f"Matched symptom: {sym}")
                    matched_trigger = True
                    break
            if not matched_trigger and sym.lower() in rep_problem:
                score += 15.0
                reasons.append(f"Matched symptom pattern: {sym}")

        # Keyword matches
        matched_kw_count = 0
        for kw in keywords:
            kw_matched = False
            if kw in rep_problem:
                score += 10.0
                kw_matched = True
            if kw in rep_diagnosis:
                score += 8.0
                kw_matched = True
            if any(kw in s for s in rep_symptoms):
                score += 6.0
                kw_matched = True
            if kw_matched:
                matched_kw_count += 1

        if matched_kw_count > 0:
            reasons.append(f"Matched {matched_kw_count} descriptive keyword(s)")

        # Direct phrase match in problem
        if len(query_lower) >= 10 and query_lower in rep_problem:
            score += 30.0
            reasons.append("High direct phrase similarity to reported problem")

        if score > 0:
            ranked_results.append({
                "repair": repair,
                "score": round(score, 1),
                "match_reasons": reasons
            })

    # Sort descending by score
    ranked_results.sort(key=lambda x: x["score"], reverse=True)
    return ranked_results


def generate_spoken_response(query: str, analysis: Dict[str, Any], top_results: List[Dict[str, Any]]) -> str:
    if not top_results:
        cat_str = f" for {analysis['detected_category']}" if analysis.get("detected_category") else ""
        return f"No exact repair records found{cat_str}. Please verify power and water supplies, or contribute this repair procedure to help our community."

    best = top_results[0]["repair"]
    diagnosis = best.get("possible_diagnosis", "diagnostic check required")
    steps = best.get("repair_steps", [])
    first_step = steps[0] if steps else "Inspect the appliance carefully."
    
    # Construct concise, clear spoken response for technicians/users
    appliance = best.get("appliance_name", "appliance")
    return f"Probable diagnosis for this {appliance}: {diagnosis}. First step: {first_step}"
