%% KPBioBizz Video Generator (Zero-Toolbox + Watermark Version)
clear; clc; close all;

fs = 500;
tBeat = linspace(0, 1, fs);
% Build a realistic P-QRS-T heartbeat using Gaussian waves
singleBeat = 0.12*exp(-((tBeat-0.20)/0.025).^2) ...   % P wave
    - 0.15*exp(-((tBeat-0.36)/0.012).^2) ...   % Q wave
    + 1.15*exp(-((tBeat-0.38)/0.015).^2) ...   % R wave
    - 0.28*exp(-((tBeat-0.41)/0.012).^2) ...   % S wave
    + 0.30*exp(-((tBeat-0.62)/0.045).^2);      % T wave

ecgClean = repmat(singleBeat, 1, 6);
t = (0:length(ecgClean)-1) / fs;

% Add realistic 50 Hz powerline noise + breathing baseline drift
ecgNoisy = ecgClean + 0.25*sin(2*pi*50*t) + 0.40*sin(2*pi*0.5*t) + 0.08*randn(size(t));

% Zero-toolbox Bandpass Filter (0.5 Hz - 40 Hz) using built-in FFT
N = length(ecgNoisy);
f = (0:N-1) * (fs/N);
Y = fft(ecgNoisy);
mask = (f >= 0.5 & f <= 40) | (f >= fs-40 & f <= fs-0.5);
ecgFiltered = real(ifft(Y .* mask));

% Simple R-peak detection (no toolbox needed)
peakIdx = find(ecgFiltered > 0.6 & ...
    ecgFiltered >= [ecgFiltered(1), ecgFiltered(1:end-1)] & ...
    ecgFiltered >  [ecgFiltered(2:end), ecgFiltered(end)]);
locs = t(peakIdx);
peaks = ecgFiltered(peakIdx);

% Setup VideoWriter (AVI works on MATLAB Online Linux)
v = VideoWriter('kpbiobizz_ecg_demo.avi', 'Motion JPEG AVI');
v.FrameRate = 30;
open(v);

% Hidden figure renders smoothly in MATLAB Online
fig = figure('Visible', 'off', 'Color', [0.06 0.10 0.16], 'Position', [100 100 960 540]);

% Top plot: Raw Noisy ECG
ax1 = subplot(2,1,1);
hNoisy = animatedline('Color', [1 0.45 0.25], 'LineWidth', 1.3);
ax1.Color = [0.09 0.14 0.22]; ax1.XColor = 'w'; ax1.YColor = 'w';
xlim([0 6]); ylim([-1.2 1.8]); grid on;
title('RAW INPUT: Heartbeat Buried in 50 Hz Power-Line & Breathing Noise', 'Color', 'w');
ylabel('mV', 'Color', 'w');

% Bottom plot: Filtered ECG + R-Peaks
ax2 = subplot(2,1,2);
hClean = animatedline('Color', [0.18 0.85 0.75], 'LineWidth', 1.8);
hold on;
ax2.Color = [0.09 0.14 0.22]; ax2.XColor = 'w'; ax2.YColor = 'w';
xlim([0 6]); ylim([-0.8 1.5]); grid on;
title('BANDPASS FILTERED (0.5 - 40 Hz): Clean P-QRS-T & Live R-Peak Detection', 'Color', 'w');
xlabel('Time (seconds)', 'Color', 'w'); ylabel('mV', 'Color', 'w');

% Subtle center watermark inside the bottom plot
text(3, 0.35, 'KPBioBizz', 'Color', [1 1 1 0.12], ...
    'FontSize', 28, 'FontWeight', 'bold', 'HorizontalAlignment', 'center');

% Permanent bottom-right corner watermark
annotation('textbox', [0.68, 0.01, 0.30, 0.05], ...
    'String', 'Built by Pradhiba K | KPBioBizz', ...
    'Color', [0.65 0.78 0.85], ...
    'FontSize', 10, ...
    'FontWeight', 'bold', ...
    'EdgeColor', 'none', ...
    'HorizontalAlignment', 'right');

% Animate in chunks and capture frames
step = 20;
for k = 1:step:length(t)
    idx = k:min(k+step-1, length(t));
    addpoints(hNoisy, t(idx), ecgNoisy(idx));
    addpoints(hClean, t(idx), ecgFiltered(idx));

    passedPeaks = locs <= t(idx(end)) & locs > t(max(1, k-step));
    if any(passedPeaks)
        plot(ax2, locs(passedPeaks), peaks(passedPeaks), 'rv', 'MarkerFaceColor', 'r', 'MarkerSize', 8);
    end

    drawnow;
    writeVideo(v, getframe(fig));
end

close(v);
disp('Done! Saved kpbiobizz_ecg_demo.avi in your current folder.');