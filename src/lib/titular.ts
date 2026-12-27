// Guía tipográfica de HPE: titulares de menos de 50 caracteres (con espacios) en Graphik XX Condensed Bold, mayúsculas;
// de 50 en adelante, en Graphik Medium. Se decide por idioma, porque cambia el largo.
export const claseTitular = (titulo: string) => (titulo.length < 50 ? "titular-display" : "");
