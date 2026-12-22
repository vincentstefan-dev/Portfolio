export default function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  return <div className="koyote-page-enter relative z-30 min-h-svh">{children}</div>;
}
