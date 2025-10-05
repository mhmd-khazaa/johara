import { useMutation } from "@tanstack/react-query";
import type { ContactPayload } from "../../types/contact";
import { _ContactApi } from "../../services/contact/contact.service";
// import {
//   _ContactApi,
//   type ContactPayload,
// } from "@/services/contact/contact.service";

export const useCreateContact = () => {
  return useMutation({
    mutationFn: (payload: ContactPayload) => _ContactApi.create(payload),
  });
};
