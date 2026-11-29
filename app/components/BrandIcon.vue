<template>
    <div class="relative aspect-[200/201] h-full shrink-0">
        <img
            src="https://static.igem.wiki/teams/6133/wiki/general/logo.webp"
            alt="Logo"
            width="200"
            height="201"
            class="relative h-full w-full"
        />
        <span class="brand-decoration absolute" aria-hidden="true">
            <span class="brand-eye brand-eye-left"></span>
            <span class="brand-eye brand-eye-right"></span>
        </span>
    </div>
</template>

<style scoped>
@keyframes float {
    50% {
        translate: 8% -14%;
    }
}

.brand-decoration {
    top: 10%;
    right: 8%;
    width: 34%;
    aspect-ratio: 1;
    border-radius: 60% 40% 45% 55% / 55% 45% 55% 45%;
    transform: rotate(-18deg);
    background: currentColor;
    color: var(--color-accent);
}

@media (prefers-reduced-motion: no-preference) {
    .brand-decoration {
        animation: float 6s ease-in-out infinite;
    }
}

.brand-eye {
    position: absolute;
    width: 1.4%;
    height: 7%;
    border-radius: 9999px;
    background: white;
}

.brand-eye-left {
    left: 58%;
    top: 39%;
}

.brand-eye-right {
    left: 69%;
    top: 36%;
}
</style>
