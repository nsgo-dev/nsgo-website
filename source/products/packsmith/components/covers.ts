// The pack covers this page may show, from nsgo-dev/packsmith's assets/art/.
// Covers with the logo of an addon in them belong to its author, so those packs
// are plain books here: Light and Leveling (Questie), Full interface
// (EllesmereUI), ElvUI and Dungeons (BigWigs). Controller is plain for the
// button symbols of a console behind its drawing.
import blizzard_light from '../assets/covers/blizzard-cover-light.svg?no-inline';
import blizzard_dark from '../assets/covers/blizzard-cover-dark.svg?no-inline';
import raid_light from '../assets/covers/raid-cover-light.svg?no-inline';
import raid_dark from '../assets/covers/raid-cover-dark.svg?no-inline';
import tank_light from '../assets/covers/tank-cover-light.svg?no-inline';
import tank_dark from '../assets/covers/tank-cover-dark.svg?no-inline';
import healer_light from '../assets/covers/healer-cover-light.svg?no-inline';
import healer_dark from '../assets/covers/healer-cover-dark.svg?no-inline';
import damage_light from '../assets/covers/damage-cover-light.svg?no-inline';
import damage_dark from '../assets/covers/damage-cover-dark.svg?no-inline';
import pvp_light from '../assets/covers/pvp-cover-light.svg?no-inline';
import pvp_dark from '../assets/covers/pvp-cover-dark.svg?no-inline';
import professions_light from '../assets/covers/professions-cover-light.svg?no-inline';
import professions_dark from '../assets/covers/professions-cover-dark.svg?no-inline';
import gold_light from '../assets/covers/gold-cover-light.svg?no-inline';
import gold_dark from '../assets/covers/gold-cover-dark.svg?no-inline';
import everyday_light from '../assets/covers/everyday-cover-light.svg?no-inline';
import everyday_dark from '../assets/covers/everyday-cover-dark.svg?no-inline';
import immersion_light from '../assets/covers/immersion-pack-cover-light.svg?no-inline';
import immersion_dark from '../assets/covers/immersion-pack-cover-dark.svg?no-inline';
import collector_light from '../assets/covers/collector-cover-light.svg?no-inline';
import collector_dark from '../assets/covers/collector-cover-dark.svg?no-inline';

export const covers: Record<string, { light: string; dark: string } | undefined> = {
	blizzard: { light: blizzard_light, dark: blizzard_dark },
	raid: { light: raid_light, dark: raid_dark },
	tank: { light: tank_light, dark: tank_dark },
	healer: { light: healer_light, dark: healer_dark },
	damage: { light: damage_light, dark: damage_dark },
	pvp: { light: pvp_light, dark: pvp_dark },
	professions: { light: professions_light, dark: professions_dark },
	gold: { light: gold_light, dark: gold_dark },
	everyday: { light: everyday_light, dark: everyday_dark },
	'immersion-pack': { light: immersion_light, dark: immersion_dark },
	collector: { light: collector_light, dark: collector_dark },
};

/** The cloth each book is bound in, dark enough for white words. */
export const cloth: Record<string, string> = {
	light: '#8a6400',
	full: '#0f766e',
	'elvui-pack': '#2b5fae',
	blizzard: '#47688c',
	leveling: '#2f7a4f',
	dungeon: '#a63d1e',
	raid: '#6a4a9e',
	tank: '#34597d',
	healer: '#b93852',
	damage: '#b8500c',
	pvp: '#7d3040',
	professions: '#5c6b22',
	gold: '#87691a',
	everyday: '#1f7468',
	'immersion-pack': '#74452b',
	collector: '#4a529e',
	controller: '#4b4b55',
};
