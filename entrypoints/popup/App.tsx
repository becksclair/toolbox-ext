import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="w-full min-h-screen bg-background text-foreground p-4">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Media Toolbox</CardTitle>
            <CardDescription>
              Tailwind CSS v4 + shadcn/ui Setup
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p>✓ Tailwind CSS v4 configured</p>
              <p>✓ shadcn/ui components ready</p>
              <p>✓ CSS variables theming enabled</p>
            </div>

            <div className="space-y-2">
              <Button
                onClick={() => setCount((count) => count + 1)}
                className="w-full"
              >
                Counter: {count}
              </Button>
              <Button
                variant="secondary"
                onClick={() => setCount(0)}
                className="w-full"
              >
                Reset
              </Button>
            </div>

            <div className="text-xs text-center text-muted-foreground border-t border-border pt-2 mt-4">
              Ready for development
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
