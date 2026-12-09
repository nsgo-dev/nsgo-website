// Kit UI icon component.
import type { JSX } from '@solidjs/web';
import { kitIconPaths, type KitIconName } from './icon-paths';

export { kitIconPaths, type KitIconName };

export function KitIcon(props: { name: KitIconName; size?: string; class?: string }): JSX.Element {
	return (
		<svg
			aria-hidden="true"
			class={props.class}
			width="16"
			height="16"
			viewBox="0 0 24 24"
			fill="currentColor"
			style={{ width: props.size ?? '1em', height: props.size ?? '1em', flex: 'none' }}
			innerHTML={kitIconPaths[props.name]}
		/>
	);
}
