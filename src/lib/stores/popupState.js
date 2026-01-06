import { writable, derived } from 'svelte/store';

//is the popup open?
export const popupState = writable(false)

export function togglePopup() {
    popupState.update(open => !open)
}