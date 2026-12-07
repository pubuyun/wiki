import documentImageDimensions from "~/data/document-image-dimensions.json";

const dimensions = documentImageDimensions as Record<
    string,
    [width: number, height: number] | undefined
>;

export function getDocumentImageDimensions(src: string) {
    return Object.hasOwn(dimensions, src) ? dimensions[src] : undefined;
}
