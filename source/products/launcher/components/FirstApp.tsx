// The window of the app the blank template makes, working as that app does:
// its title, its count and its button (code/app.go).
import type { JSX } from '@solidjs/web';
import { createSignal } from 'solid-js';

export interface FirstAppProps {
	title: string;
	/** Takes the button, to move the focus there. */
	button?: (el: HTMLButtonElement) => void;
}

export function FirstApp(props: FirstAppProps): JSX.Element {
	const [count, setCount] = createSignal(0);
	return (
		<div class="lnch-app" lang="en">
			<div class="lnch-app__bar home-code-dots" aria-hidden="true">
				<span />
				<span />
				<span />
			</div>
			<div class="lnch-app__body">
				<strong>{props.title}</strong>
				<span role="status">{count() === 1 ? 'Pressed 1 time' : `Pressed ${count()} times`}</span>
				<button type="button" ref={(el) => props.button?.(el)} onClick={() => setCount((n) => n + 1)}>
					Press me
				</button>
			</div>
		</div>
	);
}

export default FirstApp;
