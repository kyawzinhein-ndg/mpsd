import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { IoHome } from 'react-icons/io5';

export default function HomePage() {
  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 border-b bg-background/90 p-4 backdrop-blur-lg">
        <h1 className="text-xl font-bold">Home</h1>
      </header>
      <div className="flex flex-1 items-center justify-center p-8">
        <Card className="text-center">
          <CardHeader>
            <IoHome className="mx-auto h-12 w-12 text-muted-foreground" />
            <CardTitle>Welcome Home</CardTitle>
            <CardDescription>This is the main dashboard.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}