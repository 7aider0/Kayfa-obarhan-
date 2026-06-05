import { type ColumnDef } from "@tanstack/react-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { ArrowUpDown, MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import type { TheoremType } from "@/features/user/types";
import { toast } from "sonner";
import { getCategoryBadgeColors, getStatusColors } from "@/shared/constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faPencil } from "@fortawesome/free-solid-svg-icons";
import { faCopy, faEye, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { Link } from "react-router-dom";
import { DeleteAlertDialog } from "@/features/admin/components/DeleteAlertDialog";
import { ChangeStatusPopover } from "@/features/admin/components/ChangeStatusPopover";
import { useThemeContext } from "@/app/context/ThemeContext";

export const useTheoremsColumns = (): ColumnDef<TheoremType>[] => {
  const { theme } = useThemeContext();

  const statusColors = getStatusColors(theme);
  const categoryColors = getCategoryBadgeColors(theme);
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    },
    {
      accessorKey: "title",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Theorem
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div>
          <h3 className="font-medium">{row.original.title}</h3>
          <p className="text-gray-500/90 font-medium">
            {row.original.description?.length > 25
              ? `${row.original.description.slice(0, 25)}...`
              : row.original.description}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => {
        const color = categoryColors[row.original.category];
        return (
          <span
            className="py-px px-2.5 text-sm font-medium rounded-full"
            style={{
              backgroundColor: color.bg,
              color: color.text,
            }}
          >
            {row.original.category}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const color = statusColors[row.original.status || "Published"];
        return (
          <span
            className="py-px px-2.5 text-sm font-medium rounded-full flex items-center gap-1 w-fit"
            style={{
              backgroundColor: color.bg,
              color: color.text,
            }}
          >
            <FontAwesomeIcon icon={faCircle} className="text-[6px]" />
            {row.original.status}
          </span>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Created At
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const date = new Date(row.original.createdAt);
        return (
          <span className="text-gray-500/85 font-medium">
            {new Intl.DateTimeFormat("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }).format(date)}
          </span>
        );
      },
    },
    {
      accessorKey: "classes",
      header: "Classes",
      cell: ({ row }) => {
        return (
          <div>
            {row.original.classes?.map((el) => (
              <span className="py-px px-2.5 text-sm font-medium rounded-full flex items-center gap-1 w-fit bg-input my-1">
                {el.label}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        return (
          <div className="text-gray-500/80 flex items-center gap-5">
            <Link
              className="cursor-pointer"
              to={`/admin/createTheorem/?action=update&data=${encodeURIComponent(JSON.stringify({ id: row.original.id }))} `}
            >
              <FontAwesomeIcon icon={faPencil} />
            </Link>
            <button
              className="cursor-pointer"
              onClick={() => {
                navigator.clipboard.writeText(row.original.id);
                toast.success(`Copied: ${row.original.id.slice(0, 12)}...`);
              }}
            >
              <FontAwesomeIcon icon={faCopy} />
            </button>
            <ChangeStatusPopover
              theoremId={row.original.id}
              currentStatus={row.original.status || "Published"}
            >
              <button className="cursor-pointer">
                <FontAwesomeIcon icon={faEye} />
              </button>
            </ChangeStatusPopover>
            <DeleteAlertDialog theoremId={row.original.id} type="theorem">
              <button className="cursor-pointer hover:text-[#ef4444]">
                <FontAwesomeIcon icon={faTrashCan} />
              </button>
            </DeleteAlertDialog>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0 cursor-pointer">
                  <span className="sr-only">Open menu</span>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className=" w-fit">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem className="cursor-pointer font-medium">
                  <Link to={`/admin/theorems/${row.original.id}`}>
                    Show Theorem
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer font-medium"></DropdownMenuItem>
                <DropdownMenuSeparator />
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];
};
