import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-slate-900 text-white min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold mb-3">This page is not built yet</h1>
        <p className="text-slate-300 mb-8">
          The link you followed points to a page that does not exist in this demo.
        </p>
        <Link to="/">
          <Button className="gradient-button text-white px-6 py-2 rounded-lg font-medium">
            Back to home
          </Button>
        </Link>
      </div>
    </div>
  );
}
