<script setup lang="ts">
import { Icon } from "@iconify/vue";
import Reference from "~/components/Reference.vue";

useSeoMeta({
    title: "Awards",
    description: "Awards and nominations for Expelliodor at iGEM 2026.",
});

interface Award {
    name: string;
    emblem: string;
    image?: string;
}

const awards: Award[] = [
    { name: "Best Model Nomination", emblem: "carbon:model-alt" },
    { name: "Best Inclusivity", emblem: "griddy-icons:hands-support" },
    { name: "Best iHP nomination", emblem: "mingcute:comment-line" },
];

const teamNote = useTemplateRef<HTMLElement>("teamNote");
const noteEntered = ref(false);
const noteRevealThreshold = 0.15;
let noteObserver: IntersectionObserver | undefined;

onMounted(() => {
    if (!teamNote.value || !window.IntersectionObserver) return;

    noteObserver = new IntersectionObserver(
        ([entry]) => {
            if (!entry || entry.intersectionRatio < noteRevealThreshold) return;
            noteEntered.value = true;
            noteObserver?.disconnect();
        },
        { threshold: noteRevealThreshold },
    );
    noteObserver.observe(teamNote.value);
});

onBeforeUnmount(() => noteObserver?.disconnect());

function moveMedal(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;

    const medal = event.currentTarget as HTMLElement;
    const { left, top, width, height } = medal.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * 2 - 1;
    const y = ((event.clientY - top) / height) * 2 - 1;

    medal.style.setProperty("--tilt-x", `${-y * 3}deg`);
    medal.style.setProperty("--tilt-y", `${x * 3}deg`);
    medal.style.setProperty("--shine-x", `${x * 25}%`);
    medal.style.setProperty("--shine-y", `${y * 25}%`);
}
</script>

<template>
    <article class="awards-page" aria-labelledby="awards-title">
        <div class="awards-frame">
            <header class="page-heading">
                <h1 id="awards-title" class="page-title">Awards</h1>
                <p class="page-context">Expelliodor <span>/</span> iGEM 2026</p>
            </header>

            <div class="showcase">
                <div class="showcase-light" aria-hidden="true"></div>
                <ul class="medal-list" role="list">
                    <li v-for="award in awards" :key="award.name" class="award">
                        <div
                            class="medal"
                            aria-hidden="true"
                            @pointermove="moveMedal"
                        >
                            <div class="medal-mount"></div>
                            <div class="medal-entry">
                                <div class="medal-rim">
                                    <div v-if="award.image" class="medal-image">
                                        <img :src="award.image" alt="" />
                                    </div>
                                    <div v-else class="medal-face">
                                        <div class="medal-etching"></div>
                                        <Icon
                                            :icon="award.emblem"
                                            class="medal-emblem"
                                        />
                                    </div>
                                    <div class="medal-flash"></div>
                                    <div class="medal-reflection"></div>
                                </div>
                            </div>
                        </div>
                        <h2 class="award-name">{{ award.name }}</h2>
                    </li>
                </ul>
            </div>

            <section
                ref="teamNote"
                class="team-note"
                :class="{ 'team-note-entered': noteEntered }"
                aria-labelledby="team-note-title"
            >
                <h2 id="team-note-title" class="note-title">
                    A note from the team
                </h2>
                <!-- Replace this paragraph and its reference when the team note is ready. -->
                <p class="note-body">
                    This space is reserved for a reflection from the team after
                    the iGEM 2026 ceremony. We want to remember the
                    conversations that changed how we worked, the people who
                    took time to ask careful questions, and the teammates who
                    returned to a problem long after the first answer seemed
                    good enough. There were moments when a small observation
                    sent us back to our notes and others when explaining an idea
                    to someone new helped us understand it ourselves. We will
                    use this space to thank the people who made those moments
                    possible and to share what we hope to carry into our next
                    project. For now, these are the memories we are gathering
                    together.<Reference
                        id="awards-cite-1"
                        destination="#awards-ref-1"
                        label="[1]"
                        class="note-citation"
                    />
                </p>
            </section>

            <section
                class="awards-references"
                aria-labelledby="awards-references-title"
            >
                <h2 id="awards-references-title">References</h2>
                <ol role="list">
                    <li id="awards-ref-1" tabindex="-1">
                        <span aria-hidden="true">[1]</span>
                        <NuxtLink to="https://example.com/" external>
                            Placeholder link
                        </NuxtLink>
                        <NuxtLink
                            to="#awards-cite-1"
                            class="citation-return"
                            aria-label="Back to citation 1"
                        >
                            &#8617;
                        </NuxtLink>
                    </li>
                </ol>
            </section>
        </div>
    </article>
</template>

<style scoped src="~/styles/awards.css"></style>
