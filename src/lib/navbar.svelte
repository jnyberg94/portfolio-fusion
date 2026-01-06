<script>
	import { toggleMobile } from '$lib/stores/sidebarState';
	import { setViewportHeight } from '$lib/utils/viewport.js';
	import { copyEmail } from './utils/copyEmail';

	let copiedChip = $state(false);

	async function handleCopyEmail() {
		const result = await copyEmail();
		if (result.success) {
			copiedChip = true;
			setTimeout(() => (copiedChip = false), 2000);
		}
	}
</script>

<div class="navbar">
	<button
		class="icon-cont"
		onclick={() => {
			toggleMobile();
			setViewportHeight();
		}}
	>
		<img src="/icons/sidebar.svg" alt="sidebar" class="icon" />
	</button>
	<a href="/">
		<div class="logo-cont">
			<img src="/icons/logo.svg" alt="logo" class="icon" />
			<h3 class="logo-text bold nowrap">Kole Jain</h3>
		</div>
	</a>
	<button onclick={handleCopyEmail} class="icon-cont">
		<img class:inactive={copiedChip} src="/icons/mail.svg" alt="mail" class="icon" />
		<div class:active={copiedChip} class="copied-cont">
			<img src="/icons/check.svg" alt="check" class="check" />
		</div>
	</button>
</div>

<style>
	.navbar {
		position: fixed;
		top: 0;
		width: calc(100% - 33px);
		display: none;
		flex-direction: row;
		justify-content: space-between;
		background-color: var(--bg-1);
		padding: calc(var(--side-margin) * 1.5) var(--side-margin);
		z-index: 3;
	}

	.logo-cont {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	.logo-text {
		font-weight: 800;
		white-space: nowrap;
		margin-top: 3px;
		margin-left: var(--xs);
	}

	.icon-cont {
		display: grid;
	}

	.icon, .copied-cont {
		grid-area: 1 / 1;
	}

	.copied-cont {
		display: none;
		align-items: center;
		justify-content: center;
		background-color: var(--success);
		border-radius: 1000px;
		height: 20px;
		width: 20px;
	}

	.active {
		display: flex;
	}

	.inactive {
		display: none;
	}

	@media screen and (max-width: 930px) {
		.navbar {
			display: flex;
		}
	}
</style>
