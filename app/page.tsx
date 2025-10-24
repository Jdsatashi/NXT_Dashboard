import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-teal-500">
        COMEPASS
      </h1>
      <Button
        variant="destructive"
        className="p-10 text-xl font-bold rounded-full"
      >
        My button
      </Button>
    </div>
  );
}
