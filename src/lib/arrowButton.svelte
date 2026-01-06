<script>
	let { arrowType, active, onclick } = $props();
</script>

<button class="arrow-cont {arrowType}" class:active {onclick}>
	<img class="arrow" src="/icons/arrow-left.svg" alt="arrow-left" />
</button>

<style>
	.arrow-cont {
		position: absolute;
		top: 48%;
		background-color: var(--bg-2);
		border: 1px solid var(--stroke);
		padding: var(--xs) var(--sm);
		border-radius: 100px;
		transition:
			transform 0.4s,
			background-color 0.4s;
	}

	.arrow-cont:hover {
		background-color: var(--bg-2);
	}

	.left {
		left: 0;
		transform: translate(-50%, -50%) scale(0);
	}

	.right {
		right: 0;
		transform: translate(50%, -50%) scale(0) rotate(180deg);
	}

	.arrow {
		width: 28px;
		vertical-align: middle;
	}

	.left.active {
		transform: translate(-50%, -50%) scale(1);
	}

	.right.active {
		transform: translate(50%, -50%) scale(1) rotate(180deg);
	}

	.left.active.desktop-modified {
		transform: translate(50%, -50%) scale(1);
	}

	.right.active.desktop-modified {
		transform: translate(-50%, -50%) scale(1) rotate(180deg); 
	}

	@media screen and (max-width: 1600px) {
		.right.active.mobile-modified {
			transform: translate(-50%, -50%) scale(1) rotate(180deg);
		}
	}

	@media screen and (max-width: 750px) {
		.arrow-cont {
			display: none;
		}
	}
</style>
