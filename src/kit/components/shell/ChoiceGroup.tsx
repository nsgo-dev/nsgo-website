// A labeled row of choices in the phone menu, built on @ui-sdk/solid/radio.
import type { JSX } from '@solidjs/web';
import { For } from 'solid-js';
import { Radio, RadioGroup } from '@ui-sdk/solid/radio';
import KIcon from '../KIcon';
import type { Choice } from './choices';

export interface ChoiceGroupProps {
	name: string;
	label: string;
	items: Choice[];
	value: string;
	onSelect: (value: string) => void;
}

export function ChoiceGroup(props: ChoiceGroupProps): JSX.Element {
	const id = () => `choices-${props.name}`;

	return (
		<div class="choice-group" data-name={props.name}>
			<p class="choice-label" id={id()}>
				{props.label}
			</p>
			<RadioGroup
				class="choice-items"
				aria-labelledby={id()}
				value={props.value}
				onValueChange={(val) => {
					if (val) props.onSelect(val);
				}}
			>
				<For each={props.items}>
					{(item) => (
						<Radio value={item.value} data-kubai-trigger="">
							{item.icon ? (
								<KIcon name={item.icon} size={16} color={item.color} />
							) : (
								<span class="lang-tag" style={{ '--tag': item.color }}>
									{item.mark}
								</span>
							)}
							<span>{item.label}</span>
						</Radio>
					)}
				</For>
			</RadioGroup>
		</div>
	);
}

export default ChoiceGroup;
