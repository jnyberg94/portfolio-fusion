<script>
	let { feature } = $props();
</script>

<div class="feature-cont" style="grid-area: {feature.gridArea}">
	<h1 class="small heading">{feature.heading}</h1>
	<h4 class="text-box light">{feature.text}</h4>
	<img class="feature-image {feature.imageClass}" src={feature.image} alt={feature.heading} />
</div>

<style>
	.small.heading {
		position: relative;
		margin-bottom: var(--sm);
		z-index: 2;
	}

	.text-box {
		position: relative;
		max-width: 350px;
		z-index: 2;
	}

	.feature-image {
		width: 100%;
	}

	.search-image {
		position: relative;
		margin: -20% 0px -5% -5%;
		z-index: 1;
	}

	.blazing-image {
		position: relative;
		margin: -10% 0px 0px -10%;
	}

	.privacy-image {
		position: relative;
		width: 75%;
		margin: -3% 0% -10% 0%;
		z-index: 1;
	}

	@media screen and (max-width: 700px) {
		.search-image {
			margin: -25% 0px -20% -45%;
			width: 180%;
		}

		.blazing-image {
			margin: -13% 0px 0px -12%;
			width: 130%;
		}

		.privacy-image {
			width: 100%;
			margin-top: -4%;
			margin-bottom: -10%;
		}
	}
</style>
