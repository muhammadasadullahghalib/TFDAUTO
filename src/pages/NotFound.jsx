export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="section-subtitle">404</p>
      <h1 className="section-title mt-3">Page not found</h1>
      <p className="mt-4 max-w-md text-sm text-mist">
        The page you are looking for does not exist yet. Please use the
        navigation to continue exploring.
      </p>
    </section>
  );
}
