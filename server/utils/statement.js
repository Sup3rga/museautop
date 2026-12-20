// Quoted text is matched first so that its `:` and `?` are never read as placeholders.
const TOKENS = /('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`[^`]*`)|:([a-z0-9_]+)|\?|:/gi;

// The server writes larger numbers in scientific notation, which would alter the value.
const EXPONENT_NOTATION_FROM = 1e15;

// Digit-only values are bound as numbers: stored password hashes depend on it.
function toBoundValue(value){
    if(value === undefined || value === null) return null;
    if(!/^\d+$/.test(value)) return value.toString();
    const number = parseFloat(value);
    if(number >= EXPONENT_NOTATION_FROM) return String(number);
    return number;
}

function readNamed(params, name){
    if(!(name in params)){
        throw new Error("arguments [ " + name + " ] is not given !");
    }
    return toBoundValue(params[name]);
}

function readPositional(params, index){
    if(!(index in params)){
        throw new Error("variable bounds do not match with given arguments !");
    }
    return toBoundValue(params[index]);
}

// Turns `:name` and `?` into driver placeholders; values never enter the SQL text.
function buildStatement(template, params = {}){
    const values = [];
    let askIndex = 0;
    const sql = template.replace(TOKENS, (token, quoted, name) => {
        if(quoted) return quoted;
        if(token === ':') return '';
        if(name) {
            values.push(readNamed(params, name));
        } else {
            values.push(readPositional(params, askIndex++));
        }
        return '?';
    });
    return {sql, values};
}

module.exports = buildStatement;
