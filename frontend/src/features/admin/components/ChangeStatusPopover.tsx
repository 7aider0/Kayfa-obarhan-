"use client";

import { useTheoremContext } from "@/app/context/TheoremContext";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { StatusTheoremType } from "@/features/user/types";
import { StatusTheorem } from "@/shared/constants";
import { faCircleCheck } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { toast } from "sonner";

export function ChangeStatusPopover({
  children,
  currentStatus,
  theoremId,
}: {
  children: React.ReactNode;
  currentStatus: string;
  theoremId: string;
}) {
  const { updateStatus } = useTheoremContext();

  const [open, setOpen] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState<StatusTheoremType>(
    StatusTheorem.find((el) => el !== currentStatus) ?? StatusTheorem[0],
  );

  const handleApply = () => {
    updateStatus(theoremId, selectedStatus);
    toast(
      <div className="flex items-center gap-2">
        <FontAwesomeIcon icon={faCircleCheck} />
        Theorem status updated.
      </div>,
    );
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>

      <PopoverContent className="w-80 p-5">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="leading-none font-medium text-base">
              Update Status
            </h4>
            <p className="text-sm text-muted-foreground">
              Choose a new status for this theorem. Your changes will apply once
              you confirm.
            </p>
          </div>

          <RadioGroup
            value={selectedStatus}
            onValueChange={(value) =>
              setSelectedStatus(value as StatusTheoremType)
            }
            className="w-full"
          >
            {StatusTheorem.map((el) => {
              const isDisabled = el === currentStatus;

              return (
                <Field
                  key={el}
                  orientation="horizontal"
                  data-disabled={isDisabled}
                  className="flex items-center gap-2"
                >
                  <RadioGroupItem value={el} id={el} disabled={isDisabled} />
                  <FieldLabel htmlFor={el} className="font-normal">
                    {el}
                  </FieldLabel>
                </Field>
              );
            })}
          </RadioGroup>

          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>

            <Button
              size="sm"
              disabled={selectedStatus === currentStatus}
              onClick={handleApply}
            >
              Apply
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
