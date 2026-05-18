import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Particles } from "@/components/ui/particles";
import {
  ArrowRightIcon,
  Code2Icon,
  LayoutDashboardIcon,
  MessageSquare,
  ShieldIcon,
  FolderOpenIcon,
  PlugIcon,
} from "lucide-react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";

export const metadata = {
  title: "Trueback - Feedback Infrastructure for Developers",
  description:
    "Add a feedback widget to your app in minutes. Collect, organize, and act on user feedback - all in one place.",
};

export default function Landing() {
  return (
    <div className="w-full flex flex-col gap-20 px-[5%] relative">
      <Particles className="absolute inset-0 -z-10" />

      <section className="max-w-7xl min-h-screen w-full flex flex-col justify-center items-center gap-10 mx-auto">
        <Badge
          variant="outline"
          className="h-auto px-2 py-2 gap-2 text-sm bg-radial from-trasnparent to-secondary group"
        >
          <Badge>Beta</Badge>Learning Project
          <ArrowRightIcon className="group-hover:translate-x-1 transition-all" />
        </Badge>

        <h1 className="text-4xl md:text-6xl lg:text-7xl text-balance text-center font-semibold">
          Feedback infrastructure <br /> for{" "}
          <span className="bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            modern apps
          </span>
        </h1>

        <p className="max-w-xl text-muted-foreground text-center text-lg">
          Add users feedback to any app in minutes. Collect, organize, and act
          on user feedback - all in one place.
        </p>

        <div className="flex gap-4">
          <Link href="/login">
            <Button size="lg" className="min-w-40">
              Start free <ArrowRightIcon />
            </Button>
          </Link>

          <Link
            href="https://github.com/kishanraj-singh/trueback"
            target="_blank"
          >
            <Button size="lg" variant="outline" className="min-w-40">
              <FaGithub />
              View on Github
            </Button>
          </Link>
        </div>
      </section>

      <section id="features" className="max-w-7xl w-full mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">
            Everything you need
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful features built with developers in mind
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-secondary/50 transition-all group"
              >
                <div className="mb-4 inline-block p-3 bg-secondary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="how-its-works" className="max-w-7xl w-full mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">
            How it works
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Get started in three simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold mb-2">Create Project</h3>
            <p className="text-muted-foreground">
              Sign up and create a new project to get your unique API key
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold mb-2">Integrate Widget</h3>
            <p className="text-muted-foreground">
              Add the feedback widget to your app using your API key
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-linear-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold mb-2">Collect Feedbacks</h3>
            <p className="text-muted-foreground">
              Call open() anywhere in your app to open the feedback modal
            </p>
          </div>
        </div>
      </section>

      <section id="benefits" className="max-w-7xl w-full mx-auto">
        <div className="rounded-lg border border-border p-8 md:p-12 bg-secondary/30">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold mb-6">
                Why Trueback?
              </h2>

              <ul className="space-y-4">
                <li className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center text-sm mt-0.5 shrink-0">
                    ✓
                  </span>
                  <span>No complex setup or configuration needed</span>
                </li>

                <li className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center text-sm mt-0.5 shrink-0">
                    ✓
                  </span>
                  <span>Fully TypeScript support</span>
                </li>

                <li className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center text-sm mt-0.5 shrink-0">
                    ✓
                  </span>
                  <span>Completely free to use</span>
                </li>

                <li className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center text-sm mt-0.5 shrink-0">
                    ✓
                  </span>
                  <span>No UI library required</span>
                </li>

                <li className="flex gap-3 items-start">
                  <span className="w-6 h-6 rounded-full bg-green-500/20 text-green-600 flex items-center justify-center text-sm mt-0.5 shrink-0">
                    ✓
                  </span>
                  <span>Rate limiting prevents spam and abuse</span>
                </li>
              </ul>
            </div>

            <div className="bg-primary/5 rounded-lg p-6 border border-primary/20">
              <div className="space-y-4">
                <div className="p-4 bg-background rounded border border-border">
                  <p className="text-sm font-mono text-muted-foreground">
                    {"// Import SDK"}
                  </p>
                  <p className="text-sm font-mono">
                    {`import Trueback from "trueback-sdk"`}
                  </p>
                </div>

                <div className="p-4 bg-background rounded border border-border">
                  <p className="text-sm font-mono text-muted-foreground">
                    {"// Initialize feedback"}
                  </p>
                  <p className="text-sm font-mono">{`const {open} = new Trueback({apiKey: "YOUR_API_KEY"})`}</p>
                </div>

                <div className="p-4 bg-background rounded border border-border">
                  <p className="text-sm font-mono text-muted-foreground">
                    {"// Use Anywhere"}
                  </p>
                  <p className="text-sm font-mono">
                    {"<button onClick={open}>Feedback</button>"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl w-full mx-auto py-20">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Ready to hear from your users?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Start collecting feedback today. It takes less than a minute to get
            started.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="min-w-48">
                Get Started Free <ArrowRightIcon />
              </Button>
            </Link>

            <Link
              href="https://github.com/kishanraj-singh/trueback"
              target="_blank"
            >
              <Button size="lg" variant="outline" className="min-w-48">
                <FaGithub />
                View on Github
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    icon: MessageSquare,
    title: "Feedback Widget",
    description: "Add a clean modal your users can open anytime.",
  },
  {
    icon: LayoutDashboardIcon,
    title: "Organized Dashboard",
    description: "View and manage your all feedbacks in one place.",
  },
  {
    icon: Code2Icon,
    title: "TypeScript SDK",
    description: "Fully typed. Works with Next.js and React.",
  },
  {
    icon: ShieldIcon,
    title: "Rate Limited",
    description: "Built-in rate limiting prevents spam and abuse.",
  },
  {
    icon: FolderOpenIcon,
    title: "Multiple Projects",
    description: "One account for multiple projects.",
  },
  {
    icon: PlugIcon,
    title: "Easy Integration",
    description: "Two lines of code. That's it.",
  },
];
