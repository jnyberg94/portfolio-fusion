<script>
    let year = new Date().getFullYear();

</script>


<div class="footer">
    <div class="footer-cont">
        <h3 class="text light">made with</h3>
        <img src="/icons/heart.svg" alt="heart" class="icon">
        <h3 class="text light">and</h3>
        <img src="/icons/coffee.svg" alt="coffee">
        <h3 class="text light">—</h3>
        <h4 class="text light">{year}</h4>
    </div>
</div>

<style>

    .footer {
        display: flex;
        height: var(--xxxl);
        flex-direction: column;
        justify-content: top;
        align-items: center;
    }

    .footer-cont {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 2px;
    }

    .text {
        color: var(--subtext);
        font-family: "DM Sans"
    }


</style>