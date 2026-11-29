export async function queryInterviewPages(event, includeBody) {
    const pages = await queryCollection(event, "content")
        .orWhere((query) =>
            query
                .where("path", "LIKE", "/human-practices/transcript/%")
                .where("path", "LIKE", "/sustainability/interviews/%"),
        )
        .select(
            "stem",
            "path",
            "title",
            "meta",
            ...(includeBody ? ["body"] : []),
        )
        .all();
    if (!pages.length) {
        throw new Error(
            "No interview pages found; refusing to publish an empty interview resource",
        );
    }
    return pages;
}

export function interviewMap(pages) {
    return Object.fromEntries(
        pages.filter((page) => page.stem).map((page) => [page.stem, page]),
    );
}
