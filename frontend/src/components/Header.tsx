import { Button } from "@/components/ui/button";
import { BookOpen, Brain, Sparkles } from "lucide-react";
import SettingsModal from "./SettingsModal";
import ApiKeyStatus from "./ApiKeyStatus";
const Header = () => {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">QuickPrep</span>
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">Transform content into learning resources</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ApiKeyStatus />
            <SettingsModal />
            <Button variant="ghost" size="sm">
              <BookOpen className="h-4 w-4" />
              My Library
            </Button>
            <Button variant="gradient" size="sm" className="bg-gradient-to-r from-primary to-purple-600 text-white hover:brightness-95">
              <Sparkles className="h-4 w-4 mr-2" />
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
export default Header;