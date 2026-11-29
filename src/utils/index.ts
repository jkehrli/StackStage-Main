// Turns a page name into its route: "StackAssessment" -> "/stackassessment".
// "index" is the landing page at "/". A query string is kept as written, so
// "DealHub?openDeal=3" stays readable as openDeal on the target page.
export function createPageUrl(pageName: string) {
    const [page, query] = pageName.split('?');
    if (page === 'index') return '/' + (query ? '?' + query : '');
    const path = '/' + page.toLowerCase().replace(/ /g, '-');
    return query ? path + '?' + query : path;
}
