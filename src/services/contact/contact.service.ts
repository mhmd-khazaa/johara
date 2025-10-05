import { _axios } from "../../config/api/http-config";
import type { ContactPayload, ContactResponse } from "../../types/contact";

export const _ContactApi = {
  create: async (payload: ContactPayload): Promise<ContactResponse> => {
    const form = new FormData();
    (Object.entries(payload) as [keyof ContactPayload, string][]).forEach(
      ([k, v]) => form.append(k, v ?? "")
    );

    const { data } = await _axios.post<ContactResponse>("/contact-us", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return data;
  },
};
