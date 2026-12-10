// Animates the gallery toolbar's Kubai theme icons on hover, focus, or tap,
// matching KIcon.tsx on the main site.

import { animate, bindTrigger } from 'kubai-icons/runtime';
import monitor from 'kubai-icons/icons/monitor';
import moon from 'kubai-icons/icons/moon';
import sun from 'kubai-icons/icons/sun';

const icons = { monitor, sun, moon };

for (const svg of document.querySelectorAll('svg[data-kubai]')) {
  const icon = icons[svg.dataset.kubai];
  if (!icon || svg.dataset.kubaiReady !== undefined) continue;
  svg.dataset.kubaiReady = '';
  const controller = animate(svg, icon);
  const trigger = svg.closest('[data-kubai-trigger]') ?? svg;
  bindTrigger(trigger, controller, icon);
}
