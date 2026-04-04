"""region_service.py — Region-Aware Threat Intelligence"""

REGION_PROFILES = {
    "INDIA": {
        "threats": ["Political Voice Cloning", "Religious Misinformation", "Financial Scam Deepfakes"],
        "severity": "HIGH",
        "context": "South Asia has seen a surge in voice-cloned political speeches and fabricated video statements targeting elections and communal tensions.",
        "known_vectors": ["WhatsApp viral deepfakes", "Hindi/Tamil dubbed synthetics", "Fake politician statements"],
        "alert_level": "ELEVATED"
    },
    "US": {
        "threats": ["Financial Fraud Impersonation", "Identity Theft Deepfakes", "Election Disinformation"],
        "severity": "HIGH",
        "context": "The United States faces systemic synthetic media threats targeting financial systems and political discourse.",
        "known_vectors": ["Executive impersonation fraud", "Synthetic news anchors", "Robocall voice clones"],
        "alert_level": "CRITICAL"
    },
    "UNITED STATES": {
        "threats": ["Financial Fraud Impersonation", "Identity Theft Deepfakes", "Election Disinformation"],
        "severity": "HIGH",
        "context": "The United States faces systemic synthetic media threats targeting financial systems and political discourse.",
        "known_vectors": ["Executive impersonation fraud", "Synthetic news anchors", "Robocall voice clones"],
        "alert_level": "CRITICAL"
    },
    "RUSSIA": {
        "threats": ["State-Sponsored War Propaganda", "Synthetic Military Footage", "Geopolitical Disinformation"],
        "severity": "CRITICAL",
        "context": "State-level synthetic media production targeting international perception of military conflicts.",
        "known_vectors": ["Fabricated combat footage", "Fake surrender videos", "AI-generated speeches"],
        "alert_level": "CRITICAL"
    },
    "CHINA": {
        "threats": ["Coordinated Inauthentic Behavior", "Geopolitical Narrative Control", "Synthetic News"],
        "severity": "HIGH",
        "context": "Large-scale synthetic media operations targeting Taiwan, Hong Kong, and international narratives.",
        "known_vectors": ["AI news anchors (state media)", "Synthetic social commentary", "Fabricated protests"],
        "alert_level": "HIGH"
    },
    "PAKISTAN": {
        "threats": ["Military Disinformation", "Political Deepfakes", "Cross-border Propaganda"],
        "severity": "HIGH",
        "context": "Synthetic media used in political destabilization and cross-border information warfare.",
        "known_vectors": ["Fake military announcements", "Cloned political speeches", "Fabricated protest footage"],
        "alert_level": "ELEVATED"
    },
    "UNITED KINGDOM": {
        "threats": ["Financial Deepfake Fraud", "Synthetic Celebrity Scams", "Political Misinformation"],
        "severity": "MEDIUM",
        "context": "UK faces growing deepfake-enabled financial fraud and synthetic celebrity endorsements.",
        "known_vectors": ["CEO fraud calls", "Fake celebrity crypto ads", "Synthetic political ads"],
        "alert_level": "MODERATE"
    },
    "GERMANY": {
        "threats": ["Election Interference", "Synthetic Political Media", "Corporate Espionage Deepfakes"],
        "severity": "MEDIUM",
        "context": "European synthetic media threats focused on Bundestag election cycles and corporate fraud.",
        "known_vectors": ["Fake political endorsements", "Synthetic executive fraud"],
        "alert_level": "MODERATE"
    },
    "UKRAINE": {
        "threats": ["Active Warfare Synthetic Media", "Fake Surrender Footage", "Morale Manipulation"],
        "severity": "CRITICAL",
        "context": "Active warzone — synthetic media used as a weapon to spread fake military orders and surrender footage.",
        "known_vectors": ["Zelensky deepfakes", "Fake commander speeches", "Fabricated atrocity videos"],
        "alert_level": "CRITICAL"
    },
    "IRAN": {
        "threats": ["State Propaganda", "Nuclear Program Disinformation", "Protest Suppression Media"],
        "severity": "HIGH",
        "context": "State-controlled synthetic media targeting domestic dissent and international nuclear negotiations.",
        "known_vectors": ["Fabricated protest violence", "Fake official statements", "Synthetic opposition smear"],
        "alert_level": "HIGH"
    },
    "ISRAEL": {
        "threats": ["Conflict Disinformation", "Synthetic Atrocity Footage", "Geopolitical Narrative War"],
        "severity": "CRITICAL",
        "context": "Active conflict zone with high-volume synthetic media targeting international opinion.",
        "known_vectors": ["Fabricated combat footage", "Fake civilian casualty videos", "Cloned military speeches"],
        "alert_level": "CRITICAL"
    },
    "NORTH KOREA": {
        "threats": ["State Propaganda Machine", "Fake Military Demonstrations", "Defector Deepfakes"],
        "severity": "CRITICAL",
        "context": "Highly controlled synthetic media ecosystem used for domestic propaganda and international intimidation.",
        "known_vectors": ["Fake missile test footage", "Synthetic leadership speeches", "Defector discrediting media"],
        "alert_level": "CRITICAL"
    },
    "BRAZIL": {
        "threats": ["Election Deepfakes", "Political Smear Campaigns", "Financial Scam Synthetics"],
        "severity": "MEDIUM",
        "context": "Rising synthetic media in electoral cycles targeting Lula and Bolsonaro voter bases.",
        "known_vectors": ["WhatsApp political deepfakes", "Synthetic campaign ads", "Fake judicial audio"],
        "alert_level": "MODERATE"
    },
    "GLOBAL": {
        "threats": ["General Synthetic Media", "Cross-Border Disinformation", "AI-Generated Content Flood"],
        "severity": "MEDIUM",
        "context": "Global threat landscape shows increasing synthetic media volume across all sectors.",
        "known_vectors": ["Social media deepfakes", "Synthetic news", "AI-cloned voices"],
        "alert_level": "MODERATE"
    }
}


def get_region_profile(country: str) -> dict:
    """Return threat profile for a given country."""
    key = country.upper().strip()
    profile = REGION_PROFILES.get(key, REGION_PROFILES["GLOBAL"])
    return {
        "country": country,
        "threats": profile["threats"],
        "severity": profile["severity"],
        "context": profile["context"],
        "known_vectors": profile["known_vectors"],
        "alert_level": profile["alert_level"]
    }
