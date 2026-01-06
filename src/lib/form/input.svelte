<script>
	let { value = $bindable(), label, placeholder, subtext, inputElement = $bindable() } = $props();

	function focusOnMount(node) {
		if (autofocus) {
			setTimeout(() => node.focus(), 50);
		}
	}
</script>

<div class="input-cont">
	<label for="email">{label}</label>
	<input bind:value bind:this={inputElement} id="input" type="text" {placeholder} />
	{#if subtext}
		<h4 class="subtext">{subtext}</h4>
	{/if}
</div>

<style>
	.input-cont {
		display: flex;
		flex-direction: column;
		width: 100%;
		min-width: 250px;
	}

	label {
		margin-left: var(--xxs);
		margin-bottom: var(--xs);
	}

	#input {
		border: 1px solid var(--stroke);
		padding-left: var(--md);
		border-radius: 10px;
		color: var(--subtext);
		height: 45px;
		background-color: var(--bg-2);
		transition: border 0.4s;
	}

	#input:focus {
		border: 1px solid var(--subtext);
		outline: none;
	}

	#input:hover {
		border: 1px solid var(--subtext);
	}

	.subtext {
		color: var(--subtext);
		margin-left: var(--xxs);
	}
</style>
