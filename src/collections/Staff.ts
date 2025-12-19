import type { CollectionConfig } from "payload";

import { anyone } from "../access/anyone";
import { authenticated } from "../access/authenticated";

export const Staff: CollectionConfig = {
  slug: "staff",
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: "name",
  },
  fields: [
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      filterOptions: { mimeType: { contains: "image" } },
    },
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "position",
      type: "text",
      required: true,
    },
    {
      name: "team",
      type: "select",
      required: true,
      options: [
        { label: "Executive", value: "executive" },
        { label: "Clinical", value: "clinical" },
        { label: "Medical", value: "medical" },
        { label: "Admissions", value: "admissions" },
        { label: "Nursing", value: "nursing" },
        { label: "Client Services", value: "client-services" },
        { label: "Operations", value: "operations" },
        { label: "Specialists", value: "specialists" },
        { label: "Culinary/Chef", value: "culinary-chef" },
        { label: "Administration", value: "administration" },
        { label: "Housekeeping", value: "housekeeping" },
      ],
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "hasOwnPage",
      type: "checkbox",
      defaultValue: false,
    },
  ],
};
