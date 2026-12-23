import { GetStartedButton } from "@/features/home/HomeShared";

export function CTA() {
  return (
    <section className="bg-blue-600 px-5 text-center text-white">
      <h2>Give your business a digital home</h2>
      <div className="mt-7"><GetStartedButton /></div>
    </section>
  );
}
