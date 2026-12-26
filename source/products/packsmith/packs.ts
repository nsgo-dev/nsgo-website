// The ready-made packs and the addons in them, copied from nsgo-dev/packsmith's
// internal/catalog/catalog.json. Copy them again when the catalog changes.

export type Word = { en: string; zh: string };

export interface Pack {
	id: string;
	name: Word;
	text: Word;
	addons: string[];
}

export interface Addon {
	name: string;
	text: Word;
	/** Its author's repository on GitHub. */
	repo: string;
}

/** In the order of the app's shelf. */
export const packs: Pack[] = [
	{
		id: 'light',
		name: { en: 'Light', zh: '轻量' },
		text: { en: 'Quests on the map, action bars and nameplates', zh: '任务标记、动作条和姓名板' },
		addons: ['questie', 'bartender4', 'plater'],
	},
	{
		id: 'full',
		name: { en: 'Full interface', zh: '全套界面' },
		text: { en: 'A new look for the whole interface, with quests and boss timers', zh: '全新的整套界面，附带任务标记和首领计时' },
		addons: ['ellesmereui', 'questie', 'bigwigs', 'littlewigs'],
	},
	{
		id: 'elvui-pack',
		name: { en: 'ElvUI', zh: 'ElvUI' },
		text: { en: 'The best known full interface, with quests and boss timers', zh: '最知名的整套界面，附带任务标记和首领计时' },
		addons: ['elvui', 'questie', 'bigwigs', 'littlewigs'],
	},
	{
		id: 'blizzard',
		name: { en: 'Enhanced default', zh: '原版增强' },
		text: { en: 'The game\'s own interface, made better', zh: '保留游戏自带的界面，补上不足' },
		addons: ['betterblizzframes', 'betterblizzplates', 'tullarange', 'editmodeexpanded', 'blizzmove', 'basicchatmods'],
	},
	{
		id: 'leveling',
		name: { en: 'Leveling', zh: '升级' },
		text: { en: 'Quests, routes, rare monsters and gear on the way up', zh: '任务、赶路、稀有怪物和装备比较' },
		addons: ['questie', 'quickquest', 'shortest-path-forever', 'silverdragon', 'whats-training', 'pawn', 'gathermate2', 'vendorpriceplus', 'betterforeverxp'],
	},
	{
		id: 'dungeon',
		name: { en: 'Dungeons', zh: '地下城' },
		text: { en: 'Boss timers, threat, a dungeon guide and a better group finder', zh: '首领计时、仇恨、地下城手册和组队查找' },
		addons: ['bigwigs', 'littlewigs', 'threatclassic2', 'adventure-guide-forever', 'betterlfg', 'skada'],
	},
	{
		id: 'raid',
		name: { en: 'Raids', zh: '团队副本' },
		text: { en: 'Raid frames, boss timers, damage and loot', zh: '团队框架、首领计时、伤害统计和装备分配' },
		addons: ['cell', 'bigwigs', 'threatclassic2', 'skada', 'gargul', 'buffreminder'],
	},
	{
		id: 'tank',
		name: { en: 'Tank', zh: '坦克' },
		text: { en: 'Threat on every nameplate, casts and boss timers', zh: '姓名板仇恨、施法条和首领计时' },
		addons: ['threat-plates', 'threatclassic2', 'quartz', 'mini-overshields', 'bigwigs', 'littlewigs'],
	},
	{
		id: 'healer',
		name: { en: 'Healer', zh: '治疗' },
		text: { en: 'Raid frames, click casting, quick dispels and boss timers', zh: '团队框架、点击施法、快速驱散和首领计时' },
		addons: ['grid2', 'clicked', 'decursive', 'buffreminder', 'bigwigs', 'littlewigs'],
	},
	{
		id: 'damage',
		name: { en: 'Damage', zh: '输出' },
		text: { en: 'Damage meter, cooldowns, procs and casts', zh: '伤害统计、技能冷却、触发提示和施法条' },
		addons: ['skada', 'tellmewhen', 'spell-activation-overlay', 'quartz', 'plater', 'does-it-die', 'tullarange', 'battletextforever'],
	},
	{
		id: 'pvp',
		name: { en: 'Battlegrounds', zh: '战场' },
		text: { en: 'Battleground timers and clearer enemies', zh: '战场计时，更清楚的敌方血条和施法' },
		addons: ['capping', 'betterblizzframes', 'betterblizzplates', 'quartz', 'battletextforever'],
	},
	{
		id: 'professions',
		name: { en: 'Professions', zh: '专业技能' },
		text: { en: 'Gathering routes, crafting queues and fishing', zh: '采集路线、排队制造和钓鱼' },
		addons: ['gathermate2', 'routes', 'gatheringtracker', 'skillet', 'skillup-forever', 'molinari', 'angleur'],
	},
	{
		id: 'gold',
		name: { en: 'Gold', zh: '金币' },
		text: { en: 'Auction prices, mail and selling the junk', zh: '拍卖价格、批量邮件和清理垃圾' },
		addons: ['auctiondb', 'auctionagent', 'postal', 'vendorpriceplus', 'bulkbuy', 'dejunk', 'bagsync'],
	},
	{
		id: 'everyday',
		name: { en: 'Everyday', zh: '日常便利' },
		text: { en: 'Sorted bags, mail, whispers and no chat spam', zh: '背包分类、邮件、密语和屏蔽广告' },
		addons: ['betterbags', 'postal', 'vendorpriceplus', 'whispermessenger', 'badboy', 'blizzmove', 'simple-item-levels', 'plumber'],
	},
	{
		id: 'immersion-pack',
		name: { en: 'Immersion', zh: '沉浸剧情' },
		text: { en: 'Quests like a book, and a quieter screen', zh: '书页般的任务对话，更清爽的画面' },
		addons: ['dialogueui', 'waypointui', 'highfidelityworldmap', 'glass', 'total-rp-3'],
	},
	{
		id: 'collector',
		name: { en: 'Collector', zh: '收藏' },
		text: { en: 'Rare monsters, mounts, recipes and looks', zh: '稀有怪物、坐骑、配方和外观' },
		addons: ['allthethings', 'silverdragon', 'handynotes', 'litemount', 'appearancetooltip', 'alreadyknown'],
	},
	{
		id: 'controller',
		name: { en: 'Controller', zh: '手柄' },
		text: { en: 'Play with a controller, quests included', zh: '用手柄玩，任务对话也能操作' },
		addons: ['consoleport', 'immersion', 'quickquest', 'questie', 'betterbags'],
	},
];

export const addons: Record<string, Addon> = {
	'questie': { name: 'Questie', text: { en: 'Shows quests on the map and tracks them', zh: '在地图上标出任务并追踪进度' }, repo: 'Questie/Questie' },
	'bartender4': { name: 'Bartender4', text: { en: 'Action bars you can arrange freely', zh: '自由布置的动作条' }, repo: 'Nevcairiel/Bartender4' },
	'plater': { name: 'Plater', text: { en: 'Nameplates you can customize in detail', zh: '可深度自定义的姓名板' }, repo: 'Tercioo/Plater-Nameplates' },
	'ellesmereui': { name: 'EllesmereUI', text: { en: 'Unit frames, action bars, nameplates, minimap', zh: '头像框、动作条、姓名板、小地图' }, repo: 'EllesmereGaming/EllesmereUI' },
	'bigwigs': { name: 'BigWigs', text: { en: 'Boss warnings and timers', zh: '首领预警与计时' }, repo: 'BigWigsMods/BigWigs' },
	'littlewigs': { name: 'LittleWigs', text: { en: 'Dungeon bosses for BigWigs', zh: 'BigWigs 的地下城首领模块' }, repo: 'BigWigsMods/LittleWigs' },
	'elvui': { name: 'ElvUI', text: { en: 'The best known full interface: bars, frames, bags and more', zh: '最知名的整套界面，连背包也换' }, repo: 'tukui-org/ElvUI' },
	'betterblizzframes': { name: 'BetterBlizzFrames', text: { en: 'Improves the game\'s own unit frames', zh: '增强默认头像框' }, repo: 'Bodify/BetterBlizzFrames' },
	'betterblizzplates': { name: 'BetterBlizzPlates', text: { en: 'Improves the game\'s own nameplates', zh: '增强默认姓名板' }, repo: 'Bodify/BetterBlizzPlates' },
	'tullarange': { name: 'tullaRange', text: { en: 'Colors buttons when the target is out of range', zh: '目标超出距离时按钮变色' }, repo: 'tullamods/tullaRange' },
	'editmodeexpanded': { name: 'Edit Mode Expanded', text: { en: 'More things to move in Edit Mode', zh: '扩展游戏自带的编辑模式' }, repo: 'teelolws/EditModeExpanded' },
	'blizzmove': { name: 'BlizzMove', text: { en: 'Drag the game\'s windows anywhere', zh: '自由拖动游戏窗口' }, repo: 'Kiatra/BlizzMove' },
	'basicchatmods': { name: 'BasicChatMods', text: { en: 'Small improvements to the chat window', zh: '聊天窗口小增强' }, repo: 'funkydude/BasicChatMods' },
	'quickquest': { name: 'QuickQuest', text: { en: 'Accepts and turns in quests automatically', zh: '自动接取和交付任务' }, repo: 'p3lim-wow/QuickQuest' },
	'shortest-path-forever': { name: 'Shortest Path Forever', text: { en: 'Finds the fastest route to a place', zh: '规划最快的赶路路线' }, repo: 'cjber/shortest-path-forever' },
	'silverdragon': { name: 'SilverDragon', text: { en: 'Alerts you when a rare creature is near', zh: '附近有稀有怪物时提醒' }, repo: 'kemayo/wow-silverdragon' },
	'whats-training': { name: 'What\'s Training?', text: { en: 'Lists the spells your trainer can teach you', zh: '查看训练师能教的技能' }, repo: 'fusionpit/WhatsTraining' },
	'pawn': { name: 'Pawn', text: { en: 'Shows whether an item is an upgrade', zh: '判断装备是否提升' }, repo: 'VgerMods/Pawn' },
	'gathermate2': { name: 'GatherMate2', text: { en: 'Remembers herbs and ore on the map', zh: '在地图上记录草药和矿点' }, repo: 'Nevcairiel/GatherMate2' },
	'vendorpriceplus': { name: 'VendorPricePlus', text: { en: 'Vendor price on every item', zh: '显示物品的商店售价' }, repo: 'DustinChecketts/VendorPricePlus' },
	'betterforeverxp': { name: 'BetterForeverXP', text: { en: 'A slim experience bar', zh: '纤细的经验条' }, repo: 'Dezolve/BetterForeverXP' },
	'threatclassic2': { name: 'ThreatClassic2', text: { en: 'Shows who has threat', zh: '仇恨监控' }, repo: 'dfherr/ThreatClassic2' },
	'adventure-guide-forever': { name: 'Adventure Guide Forever', text: { en: 'Dungeon and boss guide', zh: '地下城与首领手册' }, repo: 'cjber/adventure-guide-forever' },
	'betterlfg': { name: 'BetterLFG', text: { en: 'A clearer group finder', zh: '更清晰的组队查找界面' }, repo: 'FlorianRedl/BetterLFG' },
	'skada': { name: 'Skada', text: { en: 'Light damage and healing meter', zh: '轻量的伤害和治疗统计' }, repo: 'zarnivoop/skada' },
	'cell': { name: 'Cell (Fan Update)', text: { en: 'Clean raid frames with click-casting and many indicators', zh: '简洁的团队框架，自带点击施法和大量指示器' }, repo: 'MiliChang/Cell-Fan-Update' },
	'gargul': { name: 'Gargul', text: { en: 'Loot distribution for raid leaders', zh: '团长装备分配工具' }, repo: 'papa-smurf/Gargul' },
	'buffreminder': { name: 'BuffReminder', text: { en: 'Reminds you of missing buffs', zh: '提醒缺少的增益' }, repo: 'opcow/BuffReminder' },
	'threat-plates': { name: 'Threat Plates', text: { en: 'Nameplates colored by threat', zh: '按仇恨变色的姓名板' }, repo: 'Backupiseasy/ThreatPlates' },
	'quartz': { name: 'Quartz', text: { en: 'A clearer cast bar', zh: '更清晰的施法条' }, repo: 'Nevcairiel/Quartz' },
	'mini-overshields': { name: 'Mini Overshields', text: { en: 'Shows shields above full health', zh: '显示超出血量的护盾' }, repo: 'Verubato/mini-overshields' },
	'grid2': { name: 'Grid2', text: { en: 'Compact party and raid frames', zh: '紧凑的小队和团队框架' }, repo: 'michaelnpsp/Grid2' },
	'clicked': { name: 'Clicked', text: { en: 'Click casting and key bindings', zh: '点击施法与按键绑定' }, repo: 'Snakybo/Clicked' },
	'decursive': { name: 'Decursive', text: { en: 'One-click curse, poison and disease removal', zh: '一键驱散诅咒、中毒和疾病' }, repo: '2072/Decursive' },
	'tellmewhen': { name: 'TellMeWhen', text: { en: 'Icons for cooldowns and buffs', zh: '技能冷却与增益提示图标' }, repo: 'ascott18/TellMeWhen' },
	'spell-activation-overlay': { name: 'SpellActivationOverlay', text: { en: 'Flashes when an ability becomes ready', zh: '技能触发时的屏幕提示' }, repo: 'ennvina/spellactivationoverlay' },
	'does-it-die': { name: 'Does It Die', text: { en: 'Marks the damage your DoTs will still do on the target\'s health', zh: '在目标血条上标出持续伤害还能打掉多少' }, repo: 'swirllyman/DoesItDie' },
	'battletextforever': { name: 'BattleTextForever', text: { en: 'Scrolling combat text', zh: '滚动战斗文字' }, repo: 'severd8/battletextforever' },
	'capping': { name: 'Capping', text: { en: 'Timers for battlegrounds', zh: '战场计时' }, repo: 'BigWigsMods/Capping' },
	'routes': { name: 'Routes', text: { en: 'Draws gathering routes on the map', zh: '在地图上画出采集路线' }, repo: 'Nevcairiel/Routes' },
	'gatheringtracker': { name: 'Gathering Tracker', text: { en: 'Counts what you gather and what it is worth', zh: '统计采集数量和价值' }, repo: 'Noshei/GatheringTracker' },
	'skillet': { name: 'Skillet', text: { en: 'A better crafting window with a queue', zh: '更好的制造窗口，支持排队制作' }, repo: 'b-morgan/Skillet' },
	'skillup-forever': { name: 'SkillUp Forever', text: { en: 'Shows which recipes still raise your skill', zh: '显示还能提升专业技能的配方' }, repo: 'cjber/skillup-forever' },
	'molinari': { name: 'Molinari', text: { en: 'One click to disenchant, mill, prospect and pick locks', zh: '一键分解、研磨、选矿和开锁' }, repo: 'p3lim-wow/Molinari' },
	'angleur': { name: 'Angleur', text: { en: 'Makes fishing easier', zh: '让钓鱼更轻松' }, repo: 'LegolandoBloom/Angleur' },
	'auctiondb': { name: 'AuctionDB', text: { en: 'Price history for auction house items', zh: '拍卖行物品的价格历史' }, repo: 'mooreatv/AuctionDB' },
	'auctionagent': { name: 'AuctionAgent', text: { en: 'Tells you whether to auction an item or vendor it', zh: '判断物品该拍卖还是卖店' }, repo: 'marccram/AuctionAgent' },
	'postal': { name: 'Postal (Community Edition)', text: { en: 'Opens and sends mail in bulk', zh: '批量收发邮件' }, repo: 'paradosi/postal-community-edition' },
	'bulkbuy': { name: 'BulkBuy', text: { en: 'Buys more than one stack at a time', zh: '一次购买多组商品' }, repo: 'Choonster-WoW-AddOns/BulkBuy' },
	'dejunk': { name: 'Dejunk', text: { en: 'Sells and destroys junk by your rules', zh: '按你的规则出售和销毁垃圾' }, repo: 'moody/Dejunk' },
	'bagsync': { name: 'BagSync', text: { en: 'Finds items across all your characters', zh: '查找所有角色的物品' }, repo: 'Xruptor/BagSync' },
	'betterbags': { name: 'BetterBags', text: { en: 'One bag sorted into categories', zh: '自动分类的整合背包' }, repo: 'Cidan/BetterBags' },
	'whispermessenger': { name: 'WhisperMessenger', text: { en: 'Whispers in a messenger window', zh: '像聊天软件一样显示密语' }, repo: 'F0rty-Tw0/WhisperMessenger' },
	'badboy': { name: 'BadBoy', text: { en: 'Blocks chat spam', zh: '屏蔽聊天广告' }, repo: 'funkydude/BadBoy' },
	'simple-item-levels': { name: 'Simple Item Levels', text: { en: 'Item levels on equipment icons', zh: '在装备图标上显示物品等级' }, repo: 'kemayo/wow-simpleitemlevel' },
	'plumber': { name: 'Plumber', text: { en: 'Many small improvements to the interface', zh: '一系列界面小改进' }, repo: 'Peterodox/Plumber' },
	'dialogueui': { name: 'Dialogue UI', text: { en: 'Readable, book-like quest dialogue', zh: '像书页一样的任务对话界面' }, repo: 'Peterodox/YUI-Dialogue' },
	'waypointui': { name: 'Waypoint UI', text: { en: 'Shows your destination in the world itself', zh: '在游戏世界里直接标出目的地' }, repo: 'Adaptvx/Waypoint-UI' },
	'highfidelityworldmap': { name: 'High Fidelity World Map', text: { en: 'Sharper world map', zh: '更清晰的世界地图' }, repo: 'Sectimus/HighFidelityWorldMap' },
	'glass': { name: 'Glass', text: { en: 'Minimal, fading chat', zh: '会自动淡出的极简聊天窗口' }, repo: 'mixxorz/Glass' },
	'total-rp-3': { name: 'Total RP 3', text: { en: 'Character profiles for roleplayers', zh: '角色扮演资料卡' }, repo: 'Total-RP/Total-RP-3' },
	'allthethings': { name: 'All The Things', text: { en: 'Tracks what you have not collected yet', zh: '收藏与完成度追踪' }, repo: 'ATTWoWAddon/AllTheThings' },
	'handynotes': { name: 'HandyNotes', text: { en: 'Your own notes on the map', zh: '在地图上做标记' }, repo: 'Nevcairiel/HandyNotes' },
	'litemount': { name: 'LiteMount', text: { en: 'The best mount for the place on one key', zh: '一键召唤适合当前地点的坐骑' }, repo: 'xod-wow/LiteMount' },
	'appearancetooltip': { name: 'Appearance Tooltip', text: { en: 'Shows an item on your character', zh: '在提示里预览物品外观' }, repo: 'kemayo/wow-appearancetooltip' },
	'alreadyknown': { name: 'AlreadyKnown', text: { en: 'Tints recipes you already know', zh: '给已学会的配方标上颜色' }, repo: 'ahakola/AlreadyKnown' },
	'consoleport': { name: 'ConsolePort', text: { en: 'Play with a gamepad', zh: '手柄操作支持' }, repo: 'seblindfors/ConsolePort' },
	'immersion': { name: 'Immersion', text: { en: 'A storybook view for quest dialogue', zh: '沉浸式任务对话界面' }, repo: 'seblindfors/Immersion' },
};

/** The pairs among them that do the same job. */
export const clashes: [string, string][] = [
	['bartender4', 'ellesmereui'],
	['bartender4', 'elvui'],
	['basicchatmods', 'glass'],
	['betterbags', 'ellesmereui'],
	['betterbags', 'elvui'],
	['betterblizzframes', 'ellesmereui'],
	['betterblizzplates', 'ellesmereui'],
	['betterblizzplates', 'plater'],
	['betterblizzplates', 'threat-plates'],
	['cell', 'grid2'],
	['dialogueui', 'immersion'],
	['editmodeexpanded', 'ellesmereui'],
	['ellesmereui', 'elvui'],
	['ellesmereui', 'plater'],
	['ellesmereui', 'tellmewhen'],
	['elvui', 'glass'],
	['elvui', 'plater'],
	['elvui', 'threat-plates'],
	['plater', 'threat-plates'],
];
