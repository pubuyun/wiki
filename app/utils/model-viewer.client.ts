import meshoptDecoderUrl from "meshoptimizer/meshopt_decoder.js?url&no-inline";
import { joinURL } from "ufo";

export async function loadModelViewer(baseURL: string) {
    const viewerGlobal = self as typeof self & {
        ModelViewerElement?: {
            dracoDecoderLocation?: string;
            ktx2TranscoderLocation?: string;
            meshoptDecoderLocation?: string;
        };
    };

    // Model Viewer reads these options when each element is constructed.
    // Set them before the import registers and upgrades existing elements.
    Object.assign((viewerGlobal.ModelViewerElement ??= {}), {
        dracoDecoderLocation: joinURL(baseURL, "model-viewer/draco/"),
        // The site's models do not use KTX2. Keep the URL local to override the CDN default.
        ktx2TranscoderLocation: joinURL(baseURL, "model-viewer/basis/"),
        meshoptDecoderLocation: meshoptDecoderUrl,
    });

    await import("@google/model-viewer");
}
