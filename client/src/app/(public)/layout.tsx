export default function PublicLayout({ children }: { children: React.ReactNode }) {
  // The shared FixMate shell supplies the public header and footer.
  // Keep the route component in the viewport so each URL has server-rendered content.
  return <>{children}</>;
}
