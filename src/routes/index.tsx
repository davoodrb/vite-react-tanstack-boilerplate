import { createFileRoute } from '@tanstack/react-router';

import { Badge } from '@/components/ui/badge';

export const Route = createFileRoute('/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="w-fit rounded-xl border-2 p-8 text-center">
        <span>Hello &quot;/&quot;!</span>
        <Badge className="ml-2">Edit src/routes/index.tsx</Badge>
      </div>
    </div>
  );
}
