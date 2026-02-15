
export async function generateMetadata() {
  return {
    title: "Dashboard",
    description: "Dashboard",
  }
}

export default function DashboardRoute() {

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background">
      <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
    </main>
  );
}
