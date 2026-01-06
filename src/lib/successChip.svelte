<script>
    let { children, closeChip } = $props()
</script>

<div class="success-chip">
    <div class="check-cont">
        <img src="/icons/check.svg" alt="check" class="check">
    </div>
    {@render children?.()}
    <button onclick={closeChip}>
        <img src="/icons/x-bright.svg" alt="close" class="icon">
    </button>
</div>


<style>
    .success-chip {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: var(--sm);
        background-color: var(--button);
        padding: 5px;
        padding-right: var(--xs);
        border-radius: var(--xs);
        color: white;
        width: max-content;
        z-index: 1;
    }

    .check-cont {
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--success);
        border-radius: 1000px;
        width: 18px;
        aspect-ratio: 1;
    }

    .check {
        width: 10px;
        aspect-ratio: 1;
    }

    .icon {
        width: var(--md);
    }

</style>