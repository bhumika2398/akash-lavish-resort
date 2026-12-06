import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="dark-section grid min-h-[80svh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="label text-accent">404</p>
        <h1 className="mt-5 text-h2">This path leads into the trees.</h1>
        <ButtonLink href="/" className="mt-10">Back Home</ButtonLink>
      </div>
    </section>
  );
}
