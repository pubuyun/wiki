<template>
    <ContentComponentsLightboxImage
        :src="[refinedSrc]"
        :alt="props.alt"
        :caption="props.title"
        :caption-body="props.captionBody"
    >
        <template #default="{ open }">
            <button
                v-if="props.alt"
                type="button"
                class="block w-full cursor-zoom-in rounded-lg bg-secondary p-0 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-outline"
                :class="{
                    'my-8': !props.title,
                    'border border-outline shadow-sm': !props.noBorder,
                }"
                :aria-label="`Open enlarged image: ${props.alt}`"
                @click="open(0)"
            >
                <component
                    :is="ImageComponent"
                    :src="refinedSrc"
                    :alt="props.alt"
                    :width="width"
                    :height="height"
                    class="h-auto w-full rounded-lg object-contain"
                    :class="{ 'aspect-square': !width || !height }"
                    decoding="async"
                    loading="lazy"
                />
            </button>
            <component
                :is="ImageComponent"
                v-else
                :src="refinedSrc"
                alt=""
                :width="width"
                :height="height"
                class="h-auto w-full rounded-lg bg-secondary object-contain"
                :class="{
                    'aspect-square': !width || !height,
                    'my-8': !props.title,
                    'border border-outline shadow-sm': !props.noBorder,
                }"
                decoding="async"
                loading="lazy"
            />
        </template>
    </ContentComponentsLightboxImage>
</template>

<script setup lang="ts">
import { withTrailingSlash, withLeadingSlash, joinURL } from "ufo";
import { useRuntimeConfig, computed } from "#imports";
import { getDocumentImageDimensions } from "~/utils/document-image-dimensions";

import ImageComponent from "#build/mdc-image-component.mjs";
import type { PropType } from "vue";
import type { MinimarkTree } from "minimark";

const props = defineProps({
    src: {
        type: String,
        default: "",
    },
    alt: {
        type: String,
        default: "",
    },
    title: {
        type: String,
        default: "",
    },
    noBorder: {
        type: Boolean,
        default: false,
    },
    captionBody: {
        type: Object as PropType<MinimarkTree>,
        default: undefined,
    },
    width: {
        type: [String, Number],
        default: undefined,
    },
    height: {
        type: [String, Number],
        default: undefined,
    },
});

const dimensions = computed(() => getDocumentImageDimensions(props.src));
const width = computed(() => props.width ?? dimensions.value?.[0]);
const height = computed(() => props.height ?? dimensions.value?.[1]);

const refinedSrc = computed(() => {
    if (props.src?.startsWith("/") && !props.src.startsWith("//")) {
        const _base = withLeadingSlash(
            withTrailingSlash(useRuntimeConfig().app.baseURL),
        );
        if (_base !== "/" && !props.src.startsWith(_base)) {
            return joinURL(_base, props.src);
        }
    }
    return props.src;
});
</script>
