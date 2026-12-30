const instruments = [
  {
    name: "Electrocardiogram (ECG / EKG)",
    category: "Diagnostic",
    clinicalPurpose: "Cardiac Electrical Activity",
    primarySignal: "Bioelectric Potential (mV)",
    components: "Ag/AgCl Electrodes, Differential Amplifier, Bandpass Filter (0.5–40 Hz)",
    riskClass: "Class IIa Device",
    image: "ecg.png",
    pageUrl: "ecg.html",
    shortDesc: "Records the electrical activity of the heart over time using electrodes placed on the skin."
  },
  {
    name: "Hemodialysis Machine",
    category: "Life Support",
    clinicalPurpose: "Renal Replacement Therapy",
    primarySignal: "Fluid Flow & Hydrostatic Pressure",
    components: "Dialyzer (Artificial Kidney), Peristaltic Pump, Heparin Pump, Air Detector",
    riskClass: "Class IIb / III Device",
    image: "hemodialysis-evolution.png",
    pageUrl: "hemodialysis.html",
    shortDesc: "Filters waste products and excess water from blood when kidneys can no longer perform the function."
  },
  {
    name: "Pulse Oximeter",
    category: "Monitoring",
    clinicalPurpose: "SpO2 & Pulse Rate Monitoring",
    primarySignal: "Optical Absorption (660nm & 940nm)",
    components: "Red/Infrared LEDs, Photodiode, Microcontroller",
    riskClass: "Class IIa Device",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Non-invasively measures oxygen saturation level (SpO2) of arterial blood.",
    fullDesc: "Operates on photoplethysmography (PPG). It passes red (660nm) and infrared (940nm) light through a vascular bed (e.g., fingertip). Oxygenated hemoglobin absorbs more infrared light, while deoxygenated hemoglobin absorbs more red light. The ratio of light absorption determines blood oxygen levels.",
    youtubeEmbed: "https://www.youtube.com/embed/YI3-T-q5zN8"
  }
];
