<script>
    let {value = $bindable(), content} = $props()

</script>

<div class="checkbox-cont">
	<input bind:checked={value} type="checkbox" id="consent" />
	<label for="consent" class="consent-text">
        {@html content}
    </label>
</div>

<style>
    .checkbox-cont {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: var(--sm);
	}

    #consent {
		height: var(--md);
		width: var(--md);
		-webkit-appearance: none;
		-moz-appearance: none;
		appearance: none;
		border: 1px solid var(--stroke);
		border-radius: var(--xxs);
        flex-shrink: 0;
		cursor: pointer;
		transition:
			border 0.4s,
			background-color 0.4s;
	}

	#consent:hover {
		border: 1px solid var(--subtext);
	}

	#consent:checked {
		background-color: var(--button);
		border: 1px solid var(--button);
		background-image: url('/icons/check.svg');
		background-size: 80%;
		background-repeat: no-repeat;
		background-position: center;
	}

	.consent-text {
		color: var(--subtext);
	}
</style>