import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

const NotFound = () => (
  <div className="flex min-h-screen flex-col bg-background px-6 py-6">
    <Link to="/" aria-label="OlympiadOS home">
      <Logo className="text-lg" />
    </Link>
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
      <h1 className="text-4xl">This page doesn't exist</h1>
      <p className="mt-3 text-muted-foreground">
        The link may be old, or the address may have a typo.
      </p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link to="/">Go to the home page</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/dashboard">Open practice</Link>
        </Button>
      </div>
    </div>
  </div>
);

export default NotFound;
