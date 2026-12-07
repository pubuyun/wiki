<script setup lang="ts">
import { defineAsyncComponent } from "vue";
import DocumentCaption from "./DocumentCaption.vue";
import type { CaptionBody } from "~/utils/document-captions";
import { getDocumentImageDimensions } from "~/utils/document-image-dimensions";

const LightboxImageOverlay = defineAsyncComponent(
    () => import("./LightBox/LightboxImageOverlay.client.vue"),
);
const props = withDefaults(
    defineProps<{
        src: string[];
        alt?: string | string[];
        caption?: string | string[];
        captionBody?: CaptionBody;
        imageBackground?: string;
        width?: number | string;
        height?: number | string;
        maxHeight?: number | string;
    }>(),
    { imageBackground: "#fff" },
);

const images = computed(() =>
    props.src.map((src) => {
        const dimensions = getDocumentImageDimensions(src);
        return {
            src,
            width: props.width ?? dimensions?.[0],
            height: props.height ?? dimensions?.[1],
        };
    }),
);

const visible = ref(false);
const hasOpened = ref(false);
const index = ref(0);
let returnFocusTarget: HTMLElement | null = null;

const imageAlt = (imageIndex: number) =>
    Array.isArray(props.alt)
        ? (props.alt[imageIndex] ?? "")
        : (props.alt ?? "");

const imageCaption = (imageIndex: number) =>
    Array.isArray(props.caption)
        ? (props.caption[imageIndex] ?? "")
        : (props.caption ?? "");

const imageCaptionBody = (imageIndex: number) =>
    Array.isArray(props.captionBody)
        ? props.captionBody[imageIndex]
        : props.captionBody;

const open = (imageIndex = 0) => {
    if (!props.src.length) return;
    if (!visible.value && import.meta.client) {
        returnFocusTarget =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null;
    }
    hasOpened.value = true;
    index.value = Math.min(Math.max(imageIndex, 0), props.src.length - 1);
    visible.value = true;
};

const close = async () => {
    visible.value = false;
    const target = returnFocusTarget;
    returnFocusTarget = null;
    // Wait for the overlay and its scroll lock to update before restoring focus.
    await nextTick();
    if (!visible.value && target?.isConnected) {
        target.focus({ preventScroll: true });
    }
};

defineExpose({ open });
</script>

<template>
    <span class="contents">
        <span
            v-if="$slots.default && imageCaption(0)"
            role="figure"
            :aria-label="
                imageCaption(0)
                    .replace(/<[^>]+>/g, '')
                    .replace(/\*/g, '')
            "
            class="document-figure block max-w-full min-w-0"
        >
            <slot :open="open" />
            <DocumentCaption
                :text="imageCaption(0)"
                :body="imageCaptionBody(0)"
            />
        </span>
        <slot v-else :open="open">
            <figure
                v-for="(image, imageIndex) in images"
                :key="`${image.src}-${imageIndex}`"
                class="document-figure max-w-full min-w-0"
                :class="{
                    'mb-6':
                        imageCaption(imageIndex) && imageIndex < src.length - 1,
                }"
            >
                <button
                    type="button"
                    class="block max-w-full cursor-zoom-in rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-outline"
                    :class="{ 'w-full': !image.width }"
                    :aria-label="`Open image ${imageIndex + 1} of ${src.length}${imageAlt(imageIndex) ? `: ${imageAlt(imageIndex)}` : ''}`"
                    @click="open(imageIndex)"
                >
                    <img
                        :src="image.src"
                        :alt="imageAlt(imageIndex)"
                        :width="image.width"
                        :height="image.height"
                        :style="{
                            backgroundColor: imageBackground,
                            maxHeight:
                                maxHeight === undefined
                                    ? undefined
                                    : typeof maxHeight === 'number' ||
                                        /^\\d+$/.test(String(maxHeight))
                                      ? `${maxHeight}px`
                                      : maxHeight,
                        }"
                        class="block h-auto max-w-full rounded-2xl object-contain"
                        :class="{
                            'w-full': !image.width,
                            'aspect-square': !image.width || !image.height,
                        }"
                        decoding="async"
                        loading="lazy"
                    />
                </button>
                <DocumentCaption
                    v-if="imageCaption(imageIndex)"
                    as="figcaption"
                    :text="imageCaption(imageIndex)"
                    :body="imageCaptionBody(imageIndex)"
                />
            </figure>
        </slot>

        <LightboxImageOverlay
            v-if="hasOpened"
            :visible="visible"
            :src="src"
            :alt="alt"
            :index="index"
            :image-background="imageBackground"
            @hide="close"
            @update:index="index = $event"
        />
    </span>
</template>

<style scoped>
.document-figure {
    margin: 1.5rem 0;
}

.document-figure :deep(.image-panels) {
    margin-block: 0;
}
</style>
