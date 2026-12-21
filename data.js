const instruments = [
  {
    name: "Electrocardiogram (ECG / EKG)",
    category: "Diagnostic",
    clinicalPurpose: "Cardiac Electrical Activity",
    primarySignal: "Bioelectric Potential (mV)",
    components: "Ag/AgCl Electrodes, Differential Amplifier, Bandpass Filter (0.5–40 Hz)",
    riskClass: "Class IIa Device",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Records the electrical activity of the heart over time using electrodes placed on the skin.",
    fullDesc: "The ECG machine detects the minute electrical changes (~0.5–2 mV) on the skin arising from the heart muscle's depolarization and repolarization during each heartbeat. Instrumentation stages include Ag/AgCl electrodes (to minimize skin-electrode impedance and motion artifacts), a high-CMRR instrumentation amplifier, and a 0.5–40 Hz bandpass filter to remove breathing baseline drift and 50 Hz power-line interference. A standard 12-lead ECG uses 10 physical electrodes (4 limb + 6 precordial chest leads) to triangulate 12 electrical views of the heart. Common clinical issues include lead detachment, AC mains interference, baseline wander, and electrode reversal.",
    youtubeEmbed: "https://www.youtube.com/embed/xIZQRjkwV9U",
    demoVideo: "kpbiobizz_ecg_demo.mp4",
    proofImage: "ecg.png",
    sourceCode: "ecg_video.m",
    matlabNotes: "Built from scratch in MATLAB Online using pure FFT bandpass filtering (0.5–40 Hz) and threshold-based R-peak detection (zero Signal Processing Toolbox dependencies). Exported via Motion JPEG AVI for Linux compatibility, then converted to MP4 for web playback."
  },
  {
    name: "Hemodialysis Machine",
    category: "Life Support",
    clinicalPurpose: "Renal Replacement Therapy",
    primarySignal: "Fluid Flow & Hydrostatic Pressure",
    components: "Dialyzer (Artificial Kidney), Peristaltic Pump, Heparin Pump, Air Detector",
    riskClass: "Class IIb / III Device",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80",
    shortDesc: "Filters waste products and excess water from blood when kidneys can no longer perform the function.",
    fullDesc: "Blood drawn from the patient passes through a semi-permeable dialyzer membrane. Counter-current flow of blood and dialysate fluid optimizes the concentration gradient, removing urea, creatinine, and free water via diffusion and ultrafiltration before returning safe blood to the patient.",
    youtubeEmbed: "https://www.youtube.com/embed/f3P4p42qU3c"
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
