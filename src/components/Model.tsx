import React from "react";
import { Dialog, DialogContent } from "./ui/dialog";

interface ModelProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  size?: string;
  children: React.ReactNode;
}

const Model: React.FC<ModelProps> = ({
  open,
  setOpen,
  size = "md:w-[920px]",
  children,
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className={`${size} max-w-[95vw] p-0 relative`}>
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default Model;

