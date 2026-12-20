const HEADING_BOUNDARY = /(?=<h[23][\s>])/i;
const DANGEROUS_ELEMENTS = /<(script|style|object|embed)\b[\s\S]*?(<\/\1\s*>|$)/gi;
const EVENT_HANDLERS = /[\s/]on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;
const SCRIPT_URLS = /(href|src)\s*=\s*(["']?)\s*javascript:[^"'\s>]*\2/gi;

const sanitizeHtml = (html)=>{
    return html
        .replace(DANGEROUS_ELEMENTS, '')
        .replace(EVENT_HANDLERS, '')
        .replace(SCRIPT_URLS, '$1="#"');
}

const splitIntoSections = (content)=>{
    return sanitizeHtml(content || '')
        .split(HEADING_BOUNDARY)
        .filter((html)=> html.trim() !== '')
        .map((html, index)=> ({id: `section-${index + 1}`, html}));
}

module.exports = {splitIntoSections};
