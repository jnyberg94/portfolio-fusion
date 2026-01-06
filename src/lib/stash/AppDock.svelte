<script>
	let labelVisible = $state(false);
</script>

<div class="app-dock-outer">
	<div class="stash-label" class:active={labelVisible}>
		<h3 class="light">Stash</h3>
	</div>
	<div class="app-dock-cont">
		<div class="app"></div>
		<div class="app"></div>
		<!-- svelte-ignore a11y_mouse_events_have_key_events -->
		<img
			class="stash-app"
			onmouseenter={() => (labelVisible = true)}
			onmouseleave={() => (labelVisible = false)}
			src="/images/stash/stash-icon.webp"
			alt="stash icon"
		/>
		<div class="app"></div>
		<div class="app"></div>
	</div>
</div>

<style>
	.app-dock-outer {
		position: relative;
		margin-top: var(--lg);
	}

	.app-dock-cont {
		position: relative;
		display: flex;
		flex-direction: row;
		gap: 20px;
		padding: var(--md) var(--lg);
		background-color: var(--bg-2);
		border: var(--stroke-thin);
		border-radius: var(--xl);
		z-index: 2;
	}

	.app {
		width: 70px;
		height: 70px;
		border-radius: var(--md);
		border: var(--stroke-thin);
		background-color: var(--bg-1);
		box-shadow: 0 var(--xxs) var(--sm) rgba(0, 0, 0, 0.06);
	}

	.stash-app {
		width: 70px;
		height: 70px;
		border-radius: var(--md);
		box-shadow: 0 var(--xxs) var(--sm) rgba(42, 44, 178, 0.42);
	}

	.stash-label {
		position: absolute;
		background-color: var(--bg-2);
		border: var(--stroke-thin);
		padding: var(--xxs) var(--md);
		border-radius: var(--xs);
		top: 0;
		left: 50%;
		transform: translate(-50%, 0%);
		z-index: 1;
		transition: transform 0.5s;
		height: min-content;
	}

	.stash-label.active {
		transform: translate(-50%, -130%);
	}
</style>