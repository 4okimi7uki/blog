// The page title is the only <h1>, so headings in post bodies start at <h2>
export const demoteH1 = (html: string) => html.replace(/<(\/?)h1(?=[\s>])/gi, "<$1h2");
