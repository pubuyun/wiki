<template>
    <Reference
        :id="citationAnchor(id, occurrence)"
        :destination="referenceLink(id, occurrence)"
        :label="label || id"
    />
</template>

<script setup lang="ts">
import Reference from "./Reference.vue";
import { citationAnchor } from "~/utils/content-references";

defineProps<{
    id: string;
    label?: string;
    occurrence?: number;
}>();

const { referenceLink } = await useCategoryReferences();
</script>
