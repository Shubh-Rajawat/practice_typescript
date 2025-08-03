// import useToast from "@/hooks/useToast";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type MessageType = "error" | "success" | "info" | "warning";

export default function toastMessage(type: MessageType = "error", error?: any) {
  try {
    let errorMessage = "An error occurred";

    if (typeof error === "string") {
      errorMessage = error;
    } else if (error instanceof AxiosError) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        errorMessage = error.response.data.message;
      } else if (
        error.response &&
        error.response.data &&
        error.response.data.error
      ) {
        errorMessage = error.response.data.error;
      }
    } else if (error?.message) {
      errorMessage = error.message;
    } else if (error) {
      errorMessage = error;
    }
    return (
      type &&
      toast[type](errorMessage, {
        position: "bottom-right",
        autoClose: 10000,
      })
    );
  } catch (error) {
    console.log(error);
  }
}
