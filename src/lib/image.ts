// microCMS images are served through imgix, which resizes and converts via query params
// https://document.microcms.io/image-api/introduction
type ImageParams = Record<string, string | number>;

export const imageUrl = (src: string, params: ImageParams) => {
  const url = new URL(src);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, String(value));
  return url.toString();
};

export const imageSrcSet = (src: string, widths: number[], params: ImageParams = {}) =>
  widths.map((w) => `${imageUrl(src, { ...params, w })} ${w}w`).join(", ");
