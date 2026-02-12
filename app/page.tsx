import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] bg-background text-foreground p-4 text-center">
      <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
        Mortgage Optimizer
      </h1>
      <p className="max-w-xl text-lg text-muted-foreground mb-8">
        Make smarter financial decisions. Compare paying off your mortgage vs. investing the difference.
        Visualize your net worth over time.
      </p>
      <div className="flex gap-4">
        <Link href="/signup">
          <Button size="lg">Get Started</Button>
        </Link>
        <Link href="/login">
          <Button variant="outline" size="lg">I already have an account</Button>
        </Link>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl text-left">
        <div className="p-6 border rounded-lg shadow-sm">
          <h3 className="font-bold text-xl mb-2">Detailed Simulations</h3>
          <p className="text-muted-foreground">Calculate monthly payments, interest, and amortization with precision.</p>
        </div>
        <div className="p-6 border rounded-lg shadow-sm">
          <h3 className="font-bold text-xl mb-2">Compare Strategies</h3>
          <p className="text-muted-foreground">See the long-term impact of extra payments vs. stock market investments.</p>
        </div>
        <div className="p-6 border rounded-lg shadow-sm">
          <h3 className="font-bold text-xl mb-2">Visualize Net Worth</h3>
          <p className="text-muted-foreground">Interactive charts show how your wealth grows under different scenarios.</p>
        </div>
      </div>
    </div>
  );
}
