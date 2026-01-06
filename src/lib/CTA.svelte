<script>
	import { copyEmail } from "./utils/copyEmail";
</script>

<div class="cta wrapper">
	<h2 class="heading bold">Have a project or role in mind?</h2>
	<h3 class="subheading light">
		I'm always open to chat - let's build <br /> something incredible
	</h3>
	<div class="email-buttons">
		<a href="mailto:hello@kolejain.com">
			<div class="compose-btn btn">
				<img src="/icons/edit.svg" alt="edit" class="icon" />
				<h3 class="light">Compose</h3>
			</div>
		</a>

		<button onclick={copyEmail}>
			<div class="copy-btn btn">
				<img src="/icons/copy copy.svg" alt="copy" class="icon" />
				<h3 class="black light">Copy</h3>
			</div>
		</button>
	</div>
</div>

<style>
	.cta {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: 80vh;
	}

	.heading {
		text-align: center;
	}

	.subheading {
		text-align: center;
		margin: var(--sm) 0px var(--xl) 0px;
	}

	.email-buttons {
		display: flex;
		flex-direction: row;
		border-radius: var(--xs);
	}

	.btn {
		display: flex;
		padding: var(--sm);
		flex-direction: row;
		align-items: center;
		border: 1px solid var(--stroke);
		background-color: var(--bg-1);
		transition: background-color 0.4s;
	}

	.btn:hover {
		background-color: var(--bg-2);
	}

	.compose-btn {
		border-top-left-radius: var(--xs);
		border-bottom-left-radius: var(--xs);
	}

	.copy-btn {
		border-top-right-radius: var(--xs);
		border-bottom-right-radius: var(--xs);
		margin-left: -1px;
	}

	.icon {
		margin-right: 6px;
	}

	.black {
		color: #000000;
	}

	@media screen and (max-width: 750px) {

		.cta {
			height: 60vh;
		}
	}
</style>