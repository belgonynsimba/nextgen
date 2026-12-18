import Button from "../components/ui/Button";

const NotFound = () => (
  <section className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
    <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">404</p>
    <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-900">Page not found</h1>
    <p className="mt-4 text-lg text-gray-600">
      Sorry, we couldn&apos;t find the page you&apos;re looking for.
    </p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <Button to="/">Back to Home</Button>
      <Button to="/apply" variant="outline">
        How to Apply
      </Button>
    </div>
  </section>
);

export default NotFound;
