export default function KoyotePageTransition({ children }: { children: React.ReactNode }) {
  return <div className="koyote-page-enter relative min-h-screen w-full">{children}</div>;
}
