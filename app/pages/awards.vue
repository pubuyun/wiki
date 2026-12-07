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
    gold?: boolean;
}

const awards: Award[] = [
    { name: "Best Model Nomination", emblem: "carbon:model-alt" },
    {
        name: "Best Inclusivity",
        emblem: "griddy-icons:hands-support",
        gold: true,
    },
    { name: "Best iHP nomination", emblem: "mingcute:comment-line" },
    { name: "Best Village Project Nomination", emblem: "lucide:map-pin" },
    { name: "Gold Medal", emblem: "lucide:trophy", gold: true },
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

    medal.style.setProperty("--tilt-x", `${-y * 7}deg`);
    medal.style.setProperty("--tilt-y", `${x * 7}deg`);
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
                    <li
                        v-for="(award, index) in awards"
                        :key="award.name"
                        class="award"
                        :class="{ 'award--gold': award.gold }"
                        :style="{ '--medal-delay': `${440 + index * 110}ms` }"
                    >
                        <div
                            class="medal"
                            aria-hidden="true"
                            @pointermove="moveMedal"
                        >
                            <div class="medal-ribbon"></div>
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
                    Concluding Remarks
                </h2>
                <div class="note-copy">
                    <div class="note-body">
                        <p>
                            As the final applause faded at the iGEM Grand
                            Jamboree, we felt a mixture of relief, pride, and
                            gratitude. The closing ceremony marked the
                            culmination of months of preparation, collaboration,
                            and perseverance. It was a moment of shared
                            reflection on the many small decisions that had
                            shaped the project, and on the patience it had taken
                            to see them through. After weeks of checking the
                            wiki, reviewing the slides, and asking who was still
                            awake, we were finally able to take in the occasion
                            without thinking about what needed to happen next.
                        </p>
                        <p>
                            Reaching the Jamboree required more patience than we
                            had anticipated. Throughout the season, we repeated
                            experiments, revised plans, and reconsidered
                            explanations that had seemed clear until we shared
                            them with someone outside the team. Progress was
                            sometimes difficult to see, particularly on evenings
                            when we spent more time deciding what to do than
                            doing it. These experiences underscored the
                            importance of patience and mutual support. We came
                            to appreciate how much of our progress depended on
                            teammates who were willing to stay and work through
                            a problem together. We wanted each section of the
                            wiki to make sense on its own, wherever a reader
                            happened to begin.
                        </p>
                        <p>
                            We are sincerely grateful to iGEM for giving us the
                            opportunity to present our project. Sharing our work
                            with people who were encountering it for the first
                            time gave us a fresh perspective on decisions we had
                            come to take for granted. It also gave us the
                            opportunity to hear our teammates explain their
                            contributions in their own words. Together, these
                            conversations gave us a fuller appreciation of the
                            thought and care behind each part of the project,
                            including the work we had previously encountered
                            only in a shared document.
                        </p>
                        <p>
                            That evening, we raised a glass to the finale. After
                            a season of carefully defining the scope of our
                            conclusions, we agreed that this one could stand on
                            its own. Dinner gave us an opportunity to reflect on
                            what we had accomplished together and to enjoy a
                            project discussion that could run considerably
                            longer than the presentation.
                        </p>
                        <p>
                            Some of our clearest answers to questions from the
                            judging session came to us several hours after they
                            could have been of any use. We had hoped the rubric
                            would give everyone a common language. It certainly
                            gave everyone the same words. Throughout the season,
                            we had tried to make the reasoning behind our
                            conclusions easy for someone else to follow. By the
                            end, we found ourselves wishing the habit were a
                            little more contagious.
                        </p>
                        <p class="note-credit">
                            <em>For Your Consideration</em>
                            <Reference
                                id="awards-cite-1"
                                destination="#awards-ref-1"
                                label="1"
                                class="note-citation"
                                role="doc-noteref"
                            />
                        </p>
                    </div>

                    <section
                        class="note-footnotes"
                        aria-labelledby="awards-footnotes-title"
                    >
                        <h3 id="awards-footnotes-title">Footnotes</h3>
                        <ol>
                            <li id="awards-ref-1" tabindex="-1">
                                <NuxtLink
                                    to="https://gptzero.me/share/s/0527375a-fb7f-478a-bb7d-26f8a2f54e61"
                                    external
                                >
                                    Written entirely by GPT-6.2 Astra.
                                </NuxtLink>
                                <NuxtLink
                                    to="#awards-cite-1"
                                    class="citation-return"
                                    aria-label="Back to footnote 1 in the attribution"
                                >
                                    &#8617;
                                </NuxtLink>
                            </li>
                        </ol>
                    </section>
                </div>
            </section>
        </div>
    </article>
</template>

<style scoped src="~/styles/awards.css"></style>
