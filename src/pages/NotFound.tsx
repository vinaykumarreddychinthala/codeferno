import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F6F4EF] dark:bg-[#090B10] px-4 transition-colors duration-300">
      <div className="text-center space-y-5 max-w-md">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
          Error 404
        </span>
        <h1 className="text-5xl font-extrabold tracking-tight text-[#111317] dark:text-white">
          Page not found
        </h1>
        <p className="text-sm sm:text-base text-[#5A606D] dark:text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or was moved.
        </p>
        <Link to="/" className="inline-block pt-2">
          <Button className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-6 h-11 font-semibold">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
