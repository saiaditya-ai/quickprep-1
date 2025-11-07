import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowRight,
  Video,
  FileText,
  Headphones,
  Brain,
  Target,
  BookOpen,
  Zap,
} from "lucide-react";

const HeroSection = () => {
  const features = [
    {
      title: "Smart Summaries",
      description: "Get concise, structured summaries from any content",
      icon: FileText,
    },
    {
      title: "Interactive Quizzes",
      description: "Generate MCQs, true/false, and fill-in-the-blank questions",
      icon: Target,
    },
    {
      title: "Digital Flashcards",
      description: "Create memorable flashcards for effective studying",
      icon: BookOpen,
    },
    {
      title: "Mind Maps",
      description: "Visualize concepts with hierarchical mind maps",
      icon: Brain,
    },
  ];

  return (
    <section className="relative overflow-hidden py-24">
      {/* Decorative blurred gradients */}
      <div className="absolute -left-36 -top-24 w-96 h-96 rounded-full bg-gradient-to-br from-primary/40 to-purple-400/30 blur-3xl pointer-events-none" />
      <div className="absolute -right-40 -bottom-24 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-pink-300/30 to-yellow-200/20 blur-3xl pointer-events-none" />

      <div className="relative container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm bg-background/60 text-muted-foreground backdrop-blur-sm">
            <Zap className="h-4 w-4 text-primary" /> AI-powered study companion
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Transform Any Content Into
            <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent"> Learning Resources</span>
          </h1>

          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload videos, audio, or text and instantly generate summaries, quizzes, flashcards, and mind maps with QuickPrep.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="gradient"
              size="lg"
              className="text-lg px-8 bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg hover:shadow-xl transition-all"
            >
              Start Learning Now
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 backdrop-blur bg-background/70">
              Watch Demo
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-white/70 dark:bg-card/60 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border/60"
              >
                <div className="mb-3 inline-flex items-center justify-center rounded-xl bg-primary/10 p-3 text-primary w-12 h-12">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-muted-foreground">
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-2 text-sm backdrop-blur">
            <Video className="h-4 w-4" /> Video
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-2 text-sm backdrop-blur">
            <Headphones className="h-4 w-4" /> Audio
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-4 py-2 text-sm backdrop-blur">
            <FileText className="h-4 w-4" /> Documents
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;