'use client'
import { Button } from "@/components/ui/button";


export default function Home() {
  return (
    <div className="flex flex-col gap-4">
      <Button variant="default" size="lg">Test</Button> 
      <h2 className="bg-red-500 text-5xl">Merhaba</h2>

      <h3 className="bg-blue-500 text-primary-foreground font-extrablack p-2">Merhaba</h3>
    </div>
  );
}
