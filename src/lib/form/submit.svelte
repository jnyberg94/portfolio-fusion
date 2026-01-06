<script>
    let { disable = false, placeholder, submitAction, subtext } = $props();
</script>

<div class="button-wrapper">
    <input
        disabled={disable}
        onclick={submitAction}
        class:disabled={disable}
        class="button"
        type="submit"
        value={placeholder}
    />
    <h4 class="subtext">{subtext}</h4>
</div>

<style>
    .button-wrapper {
        position: relative;
        width: fit-content;
    }
    
    .button-wrapper::before {
        content: '';
        position: absolute;
        inset: 0px;
        background: linear-gradient(to right, #7c36df4f, #f7c8484f);
        filter: blur(30px);
        border-radius: 10px;
        z-index: -1;
        pointer-events: none;
    }
    
    .button {
        position: relative;
        width: 220px;
        height: 45px;
        border: none;
        background-color: var(--button);
        border-radius: 10px;
        color: white;
        cursor: pointer;
    }
    
    .disabled {
        background-color: var(--stroke);
        color: var(--subtext);
    }

    .subtext {
        margin-top: var(--sm);
        text-align: center;
    }
</style>
