import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

const MOBILE_BREAKPOINT = 930

//is sidebar expanded?
export const desktopState = writable(true)
export const mobileState = writable(false)

export function toggleDesktop() {
    desktopState.update(open => !open)
    //desktopState.subscribe(value => console.log(value))
}

export function toggleMobile() {
    mobileState.update(open => !open)
    //mobileState.subscribe(value => console.log(value))
}

if (browser) {
    function handleResize() {
        if (browser && window.innerWidth < MOBILE_BREAKPOINT) {
            desktopState.set(true)
        }
    }
    window.addEventListener('resize', handleResize);
}