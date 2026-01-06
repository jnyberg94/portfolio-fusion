<script>
	import { onMount, onDestroy } from 'svelte';
	import { copyEmail } from './utils/copyEmail';
	import { toggleDesktop, toggleMobile, desktopState, mobileState } from '$lib/stores/sidebarState';
	import { setViewportHeight } from '$lib/utils/viewport';
	import { browser } from '$app/environment';
	import { resourceCount } from '$lib/stores/resourceState';
	import { page } from '$app/stores';
	import { afterNavigate } from '$app/navigation';
	import SuccessChip from './successChip.svelte';

	let time = $state('');
	let abbreviation = $state('');
	let interval;
	let copiedChip = $state(false);

	let scrollY = 0;

	function updateTime() {
		const now = new Date();

		const formatted = new Intl.DateTimeFormat('en-US', {
			timeZone: 'America/Denver',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			hour12: true
		}).format(now);

		time = formatted;

		const tzString = now.toLocaleTimeString('en-US', {
			timeZone: 'America/Denver',
			timeZoneName: 'short'
		});

		abbreviation = tzString.split(' ').pop() || '';
	}

	$effect(() => {
		//double check this works!
		if (browser) {
			if ($mobileState) {
				scrollY = window.scrollY;

				document.body.classList.add('scroll-lock');
				document.body.style.top = `-${scrollY}px`;
			} else {
				document.body.classList.remove('scroll-lock');

				document.body.style.top = '';
				window.scrollTo(0, scrollY);
			}
		}
	});

	afterNavigate(() => {
		if ($mobileState) {
			toggleMobile(false);
		}
	});

	async function handleCopyEmail() {
		const result = await copyEmail();
		if (result.success) {
			copiedChip = true;
			setTimeout(() => (copiedChip = false), 2000);
		}
	}

	onMount(() => {
		updateTime();
		interval = setInterval(updateTime, 1000);
		window.addEventListener('resize', setViewportHeight);
	});

	onDestroy(() => {
		clearInterval(interval);
	});
</script>

<aside class="sidebar" class:slide-in={$mobileState}>
	<div class="sidebar-cont" class:sidebar-collapsed={!$desktopState}>
		<div class="upper">
			<div class="top-cont">
				<a href="/" class="logo-cont label">
					<img src="/icons/logo.svg" alt="logo" class="logo icon" />
					<h3 class="logo-text">Kole Jain</h3>
				</a>
				<button class="icon-hide" onclick={toggleMobile}>
					<img src="/icons/sidebar.svg" alt="sidebar" class="icon side-icon" />
				</button>
			</div>

			<button onclick={toggleDesktop} class="collapse-cont label">
				<img
					src="/icons/chevrons-left.svg"
					alt="arrows"
					class="icon arrow"
					class:arrow-flipped={!$desktopState}
				/>
				<h4 class="collapse">Collapse</h4>
			</button>

			<div class="links-cont">
				<a
					href="/"
					rel="noopener noreferrer"
					class="hover link label"
					class:active={$page.url.pathname === '/'}
				>
					<img src="/icons/home.svg" alt="home icon" class="icon" />
					<h4 class="link-text">Home</h4>
				</a>

				<a
					href="/resources"
					rel="noopener noreferrer"
					class="hover link label"
					class:active={$page.url.pathname === '/resources'}
				>
					<img src="/icons/download.svg" alt="download icon" class="icon" />
					<h4 class="link-text">Resources</h4>
					<div class="count-cont">
						<h5 class="count bold">{$resourceCount}</h5>
					</div>
				</a>

				<a
					href="/submit"
					rel="noopener noreferrer"
					class="hover link label"
					class:active={$page.url.pathname === '/submit'}
				>
					<img src="/icons/file-text.svg" alt="file icon" class="icon" />
					<h4 class="link-text">Submit</h4>
				</a>

				<div class="stash-cont">
					<a
						href="/stash"
						rel="noopener noreferrer"
						class="hover link label"
						class:active={$page.url.pathname === '/stash'}
					>
						<img src="/images/stash/mini-icon.webp" alt="file icon" class="stash-icon" />
					</a>
					<a
						href="/stash"
						rel="noopener noreferrer"
						class="stash-link"
						class:active={$page.url.pathname === '/stash'}
					>
						<!-- <img src="/images/stash/sidebar-preview.webp" alt="stash preview" class="" /> -->
						<h3 class="stash-top-text light">Stash Inspiration</h3>
						<h6 class="stash-subtext">Save instantly. Find effortlessly.</h6>
					</a>
				</div>
			</div>
		</div>

		<div class="lower">
			<div class="socials-cont">
				<a
					class="hover label"
					href="https://youtube.com/@kolejain"
					target="_blank"
					rel="noopener noreferrer"
				>
					<img src="/icons/youtube.svg" alt="youtube icon" class="icon" />
					<h4 class="link-text">Youtube</h4>
				</a>

				<a
					class="hover label"
					href="https://instagram.com/uiuxdailytips"
					target="_blank"
					rel="noopener noreferrer"
				>
					<img src="/icons/instagram.svg" alt="instagram icon" class="icon" />
					<h4 class="link-text">Instagram</h4>
				</a>

				<a
					class="hover label"
					href="https://linkedin.com/in/kolejain"
					target="_blank"
					rel="noopener noreferrer"
				>
					<img src="/icons/linkedin.svg" alt="linkedin icon" class="icon" />
					<h4 class="link-text">LinkedIn</h4>
				</a>
			</div>

			<button onclick={handleCopyEmail} class="email-cont hover label">
				<img src="/icons/copy copy.svg" alt="copy icon" class="icon" />
				<h4 class="link-text email">hello@kolejain.com</h4>
			</button>

			<div class="time-cont" class:time-collapsed={!$desktopState}>
				<div class="slide-cont" class:copied-active={copiedChip}>
					<h4 class="time">{time} {abbreviation}</h4>
					<div class="success-chip-cont">
						<SuccessChip>
							<h4>Copied!</h4>
						</SuccessChip>
					</div>
				</div>
			</div>
		</div>
	</div>
</aside>

<style>
	.sidebar {
		position: fixed;
		top: 0;
		height: calc(100vh - 40px);
		width: min-content;
		margin: var(--outer-margin);
		z-index: 4;
	}

	.sidebar-cont {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		height: 100%;
		width: 192px;
		/* background-color: var(--bg-2); */
		/* border: 1px solid var(--stroke); */
		border-radius: var(--md);
		padding: var(--outer-margin) 0px;
		overflow: hidden;
		transition: width 1s var(--transition);
	}

	.sidebar-collapsed {
		width: 39px;
	}

	.links-cont {
		display: flex;
		flex-direction: column;
		gap: var(--xxs);
	}

	.label {
		display: flex;
		flex-direction: row;
		align-items: center;
		transition: background-color 0.4s;
		border-radius: var(--xs);
		padding: 6px var(--xs);
		overflow: hidden;
	}

	.hover:hover {
		background-color: var(--bg-3);
	}

	.active {
		background-color: var(--bg-3);
	}

	button {
		width: 100%;
	}

	.icon {
		margin-right: var(--sm);
	}

	.stash-cont {
		position: relative;
		margin-top: var(--xs);
		width: 100%;
		height: 150px;
		transition: height 1s var(--transition);
	}

	.sidebar-collapsed .stash-cont {
		height: 39px;
	}

	.stash-cont > .link {
		position: absolute;
		top: 0;
		left: 0;
		opacity: 0;
		transform: scale(0);
		transform-origin: top left;
		transition:
			transform 1s var(--transition),
			opacity 1s var(--transition);
		/* padding: 10px; */
	}

	.sidebar-collapsed .stash-cont > .link {
		opacity: 1;
		transform: scale(1);
	}

	.stash-icon {
		width: 21px;
		height: 21px;
	}

	/* Full preview link - visible when expanded */
	.stash-link {
		position: absolute;
		top: 0;
		left: 0;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 2px;
		background-image: url('/images/stash/sidebar-preview.webp');
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		width: 192px;
		height: 150px;
		text-decoration: none;
		color: white;
		padding: 10px;
		border-radius: var(--sm);
		opacity: 1;
		transform: scale(1);
		transform-origin: top left;
		transition:
			transform 1s var(--transition),
			opacity 1s var(--transition);
	}

	.sidebar-collapsed .stash-link {
		opacity: 0;
		transform: scale(0);
		pointer-events: none; /* Prevent clicking when hidden */
	}

	.stash-link > h6 {
		color: #ffffffb3;
	}

	.top-cont {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: space-between;
	}

	.logo-text {
		font-weight: 800;
		white-space: nowrap;
		margin-top: 3px;
	}

	.icon-hide {
		display: none;
		margin-right: var(--md);
	}

	.collapse,
	.time {
		color: var(--subtext);
	}

	.arrow {
		transform: rotate(0deg);
		transition: transform 0.6s;
	}

	.arrow-flipped {
		transform: rotate(180deg);
	}

	.time {
		text-align: center;
		white-space: nowrap;
	}

	.time-cont {
		position: relative;
		height: var(--xl);
		opacity: 100%;
		transition: opacity 0.1s;
		overflow: hidden;
	}

	.slide-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--md);
		transform: translateY(0);
		transition: transform 0.4s;
	}

	.copied-active {
		transform: translateY(-55%);
	}

	.time-collapsed {
		opacity: 0%;
	}

	.collapse-cont {
		margin-bottom: var(--md);
	}

	.socials-cont {
		margin-bottom: var(--xxl);
	}

	.email-cont {
		margin-bottom: var(--sm);
	}

	.count-cont {
		background-color: var(--success-bg);
		margin-left: var(--sm);
		padding: var(--xxs) 6px;
		border-radius: var(--xxs);
	}

	.count {
		color: var(--success);
		font-size: 10px;
	}

	.side-icon {
		margin: 0;
	}

	.email {
		color: #000000;
	}

	@media screen and (max-width: 930px) {
		.sidebar {
			z-index: 7;
			height: calc(var(--vh, 1vh) * 100 - 40px);
			margin-left: 0;
			transform: translateX(-248px);
			transition: transform 1s var(--transition);
			background-color: var(--bg-1);
			padding: var(--xs) var(--sm);
			border-radius: var(--md);
			/* height 0.6s; */
		}

		.slide-in {
			transform: translateX(0px);
		}

		.top-cont {
			margin-bottom: var(--md);
		}

		.collapse-cont {
			display: none;
		}

		.icon-hide {
			display: block;
			width: fit-content;
		}
	}
</style>
