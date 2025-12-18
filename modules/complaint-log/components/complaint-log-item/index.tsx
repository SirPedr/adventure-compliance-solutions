import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ComplaintLogEntry } from "@/consts/schema";
import { ChevronsUpDown } from "lucide-react";
import { useState } from "react";

type Props = {
  complaint: ComplaintLogEntry;
};

export const ComplaintLogItem = ({ complaint }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="bg-card p-3 transition-all duration-200 hover:shadow-md"
    >
      <CollapsibleTrigger className="mb-2 flex items-center gap-2 w-full overflow-auto group transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]">
        <div className="text-left flex-1">
          <strong className="block transition-colors duration-200 group-hover:text-primary">
            {complaint.title}
          </strong>{" "}
          <Badge className="mt-2 text-left transition-all duration-200 group-hover:shadow-sm">
            {complaint.tag}
          </Badge>
        </div>
        <ChevronsUpDown
          className={`w-4 transition-transform duration-300 ease-out ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="transition-all duration-300 ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
        <div className="animate-in slide-in-from-top-2 duration-300">
          {complaint.summary}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
};
