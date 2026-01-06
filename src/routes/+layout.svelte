<script>
	import '../app.css';
	import { invalidate } from '$app/navigation';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import { desktopState, mobileState, toggleMobile } from '$lib/stores/sidebarState';
	import { popupState, togglePopup } from '$lib/stores/popupState';
	import { resourceCount } from '$lib/stores/resourceState';
	import { mobileScreen } from '$lib/stores/screenSize';
	import { checkVerification } from '$lib/stores/verification';
	import { page } from '$app/stores';
	import Sidebar from '$lib/sidebar.svelte';
	import Navbar from '$lib/navbar.svelte';
	import Footer from '$lib/footer.svelte';

	let { data, children } = $props();

	function determineState() {
		$popupState ? togglePopup : toggleMobile;
	}

	export const snapshot = {
		capture: () => {
			return {
				scrollY: window.scrollY
			};
		},
		restore: (data) => {
			if (data.scrollY) {
				window.scrollTo(0, data.scrollY);
			}
		}
	};

	$effect(() => {
		if (data.resourceCount !== undefined) {
			resourceCount.set(data.resourceCount);
		}
	});

	injectAnalytics({ mode: dev ? 'development' : 'production' });

	afterNavigate((navigation) => {
		window.gtag?.('config', 'G-V35N17XQC9', {
			page_path: window.location.pathname + window.location.search
		});
	});

	onMount(()=>{
		checkVerification($page.url.pathname.slice(1))
		console.log('page name', $page.url.pathname.slice(1))
	})
</script>

<div class="layout" class:layout-collapsed={!$desktopState} class:mobile={$mobileScreen}>
	<Sidebar {resourceCount} />

	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<div
		class="overlay"
		onclick={$popupState ? togglePopup : toggleMobile}
		class:sidebar-active={$mobileState}
		class:popup-active={$popupState}
		role="button"
		aria-label="Close sidebar"
		tabindex="0"
	></div>

	<div class="content-wrapper">
		<div class="content" class:mobile={$mobileScreen}>
			<Navbar />

			{@render children?.()}

			<Footer />
		</div>
	</div>
</div>

<style>
	.layout {
		display: grid;
		grid-template-columns: 232px 1fr;
		transition: grid-template-columns 1s var(--transition);
		overflow-x: hidden;
		background-color: var(--bg-2);
		width: 100%;
	}

	.layout-collapsed {
		grid-template-columns: 79px 1fr;
	}

	.content-wrapper {
		position: relative;
		grid-column-start: 2;
		height: calc(100vh - var(--xs));
		border: var(--stroke-thin);
		border-top-left-radius: var(--md);
		overflow: hidden;
		width: 100%;
		background-color: var(--bg-1);
		margin-top: var(--xs);
		margin-right: var(--outer-margin);
	}

	.layout.mobile .content-wrapper {
		height: auto;
		min-height: 100vh;

	}

	.content {
		height: 100%;
		overflow-y: scroll;
		overflow-x: hidden;
		width: 100%;
	}

	.content.mobile {
		height: auto;
		overflow-y: visible;
	}

	.overlay {
		position: fixed;
		pointer-events: none;
		left: 0;
		top: 0;
		width: 100vw;
		height: 100vh;
		opacity: 0;
		background-color: #000000b2;
		z-index: 4;
		transition: opacity 1s;
	}

	.sidebar-active {
		pointer-events: all;
		display: block;
		opacity: 1;
	}

	.popup-active {
		pointer-events: all;
		display: block;
		opacity: 1;
		z-index: 5; /*above sidebar*/
	}

	@media screen and (max-width: 930px) {
		.layout {
			grid-template-columns: 1fr;
			padding: 0px var(--outer-margin);
			background-color: var(--bg-1);
		}

		.content-wrapper {
			border-top-left-radius: 0;
			grid-column-start: 1;
			margin-top: 0px;
		}

		.overlay {
			z-index: 5;
		}
	}
</style>
