export function trackEvent(name, category, label) {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
		window.gtag('event', name, {
			event_category: category,
			event_label: label
		});
	} else {
		console.warn('Google Analytics not loaded yet.');
	}
}