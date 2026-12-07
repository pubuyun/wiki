import { citationLink, referenceDestination } from "~/utils/content-references";
import { normalizeContentPath } from "~/utils/content-pages";
import type { ContentCollectionItem } from "@nuxt/content";
import { readStaticContent } from "./useStaticContent";

type ReferencePage = Pick<
    ContentCollectionItem,
    "path" | "title" | "hasReference" | "referenceIds" | "citationOccurrences"
>;

export async function useCategoryReferences() {
    const route = useRoute();
    const categoryPath = computed(
        () => `/${route.path.split("/").filter(Boolean)[0] ?? ""}`,
    );
    const key = computed(() => `category-references-${categoryPath.value}`);
    const { data: pages } = await useAsyncData(key, () => {
        if (import.meta.client && import.meta.env.WIKI_STATIC_CONTENT) {
            return readStaticContent<ReferencePage[]>(key.value);
        }
        return queryCollection("content")
            .orWhere((query) =>
                query
                    .where("path", "=", categoryPath.value)
                    .where("path", "LIKE", `${categoryPath.value}/%`),
            )
            .select(
                "path",
                "title",
                "hasReference",
                "referenceIds",
                "citationOccurrences",
            )
            .order("path", "ASC")
            .all();
    });

    function referenceLink(id: string, occurrence?: number) {
        const destination = referenceDestination(pages.value ?? [], id);
        const [path, hash] = destination.split("#", 2);
        const sourcePath = normalizeContentPath(route.path);
        const source = citationLink(sourcePath, id, occurrence);
        return `${path}?from=${encodeURIComponent(source)}#${hash}`;
    }

    function citationLinks(id: string) {
        const categoryPages = pages.value ?? [];
        return categoryPages.flatMap((page) => {
            const count = page.citationOccurrences.filter(
                (citation) => citation === id,
            ).length;
            if (!count) return [];

            const pathParts = page.path.split("/").filter(Boolean);
            const pageLabel = [
                ...pathParts.slice(1, -1).map((part, index) => {
                    const parentPath = `/${pathParts.slice(0, index + 2).join("/")}`;
                    return (
                        categoryPages.find(
                            (parent) => parent.path === parentPath,
                        )?.title ||
                        part
                            .replace(/-/g, " ")
                            .replace(/\b\w/g, (letter) => letter.toUpperCase())
                    );
                }),
                page.title || page.path,
            ].join(" / ");

            return Array.from({ length: count }, (_, index) => ({
                to: citationLink(page.path, id, index + 1),
                label:
                    count > 1
                        ? `${pageLabel} (${index + 1} of ${count})`
                        : pageLabel,
            }));
        });
    }

    return { referenceLink, citationLinks };
}
