import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

import { useDeleteEndpoint } from "../hooks/use-delete.hook";

import { Endpoint } from "@/types/endpoints.types";

import { useState } from "react";
import DeleteEndpointDialog from "@/components/ui/DeleteEndpointDialog";

import Toast from "@/components/ui/Toast";
import type { ToastVariant } from "@/types/toast.types";

const DeleteBtn = ({
  id,
}: {
  id: string;
  firstEndpoint: Endpoint | undefined;
}) => {
  const deleteEndpointMutation = useDeleteEndpoint();

  const [openDialog, setOpenDialog] = useState(false);

  const [toast, setToast] = useState<{
    title: string;
    message: string;
    variant: ToastVariant;
  } | null>();

  const handleDelete = () => {
    deleteEndpointMutation.mutate(id, {
      onSuccess: () => {
        setToast({
          title: "Endpoint deleted!",
          message: "Your endpoint was successfully deleted.",
          variant: "success",
        });
      },
      onError: () => {
        setToast({
          title: "Something went wrong",
          message: "We couldn't delete this endpoint. Please try again.",
          variant: "error",
        });
      },
    });
    setOpenDialog(false);
  };

  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpenDialog(!openDialog);
        }}
        className="text-button-primary hover:text-button-primary-hover active:text-button-primary-active cursor-pointer"
      >
        <FontAwesomeIcon icon={faTrashCan} />
      </button>
      {openDialog && (
        <DeleteEndpointDialog
          setOpen={setOpenDialog}
          onConfirm={handleDelete}
        />
      )}

      {toast && (
        <Toast
          title={toast.title}
          message={toast.message}
          variant={toast.variant}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default DeleteBtn;
