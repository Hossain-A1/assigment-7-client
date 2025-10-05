import React from "react";
import { Loader2 } from "lucide-react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center h-full w-full py-10">
      <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      <span className="ml-3 text-indigo-600 font-medium">Loading...</span>
    </div>
  );
};

export default Loading;
