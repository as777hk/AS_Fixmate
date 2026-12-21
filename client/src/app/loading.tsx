// Avoid a second full-page loading panel above server-rendered public routes.
// The route content is streamed directly, so this boundary stays visually neutral.
export default function Loading() {
  return null;
}
