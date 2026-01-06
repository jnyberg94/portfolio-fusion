import { writable } from 'svelte/store';
import { browser } from '$app/environment';

function createScreenStore() {
	const { subscribe, set } = writable(false);

	if (browser) {
		const checkScreenSize = () => {
			set(window.innerWidth < 700);
		};

		checkScreenSize();
		window.addEventListener('resize', checkScreenSize);
	}

	return { subscribe };
}

export const mobileScreen = createScreenStore();